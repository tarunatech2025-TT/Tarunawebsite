import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { promisify } from 'util';
import { AppError } from '../../../common/errors/AppError.js';
import { resendService } from '../../../common/email/resendService.js';
import { buildPartialPatch } from '../../../common/utils/patchHelper.js';
import { resumeUploadDir } from '../../../common/middleware/uploadMiddleware.js';
import { careersRepository } from '../repositories/careersRepository.js';

const gzipAsync = promisify(zlib.gzip);
const gunzipAsync = promisify(zlib.gunzip);

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const REVIEWED_STATUSES = new Set(['reviewed', 'shortlisted', 'rejected']);

async function safeUnlinkResume(resumePath) {
  if (!resumePath) return;
  const filename = path.basename(resumePath);
  const fullPath = path.join(resumeUploadDir, filename);
  try {
    await fs.promises.unlink(fullPath);
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.error('Resume unlink error:', err.message);
    }
  }
}

export const careersService = {
  async getPublicPageData() {
    const [settings, jobs] = await Promise.all([
      careersRepository.getSettings(),
      careersRepository.getPublicJobs(),
    ]);
    return { settings, jobs };
  },

  async getAdminData() {
    const [settings, jobs, applications] = await Promise.all([
      careersRepository.getSettings(),
      careersRepository.getAllJobs(),
      careersRepository.getAllApplications(),
    ]);
    return { settings, jobs, applications };
  },

  patchSettings(body) {
    return careersRepository.patchSettings(buildPartialPatch(body, ['careersHeroBgVideoUrl']));
  },

  createJob(body) {
    if (!body.title?.trim() || !body.description?.trim()) {
      throw new AppError('Job title and description are required.', 400);
    }
    const payload = { ...body };
    delete payload.id;
    delete payload.createdAt;
    return careersRepository.createJob(payload);
  },

  updateJob(id, body) {
    const payload = { ...body };
    delete payload.id;
    delete payload.createdAt;
    return careersRepository.updateJob(Number(id), payload);
  },

  async removeJob(id) {
    await careersRepository.removeJob(Number(id));
    return { success: true };
  },

  async submitApplication(body, file) {
    const { jobId, jobTitle, fullName, email, phone, experience, portfolioUrl, coverLetter } = body;
    if (!fullName?.trim() || !email?.trim() || !phone?.trim() || !jobTitle?.trim()) {
      throw new AppError('Full name, email, phone, and role are required.', 400);
    }
    if (!file || !file.buffer) {
      throw new AppError('Please upload your resume as a PDF file (max 10 MB).', 400);
    }
    if (file.buffer.length > 10 * 1024 * 1024) {
      throw new AppError('Resume file exceeds the 10 MB maximum limit.', 400);
    }

    // Verify PDF magic header (%PDF-)
    const header = file.buffer.subarray(0, 5).toString('ascii');
    if (header !== '%PDF-') {
      throw new AppError('Uploaded file is not a valid PDF document.', 400);
    }

    const originalSize = file.buffer.length;
    const compressedBuffer = await gzipAsync(file.buffer, { level: 9 });
    const useCompressed = compressedBuffer.length < originalSize;
    const finalBuffer = useCompressed ? compressedBuffer : file.buffer;

    const ext = path.extname(file.originalname || '.pdf').toLowerCase() || '.pdf';
    const baseName = path
      .basename(file.originalname || 'resume', ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 50);
    const filename = `${Date.now()}_${baseName}${ext}${useCompressed ? '.gz' : ''}`;
    const destPath = path.join(resumeUploadDir, filename);

    await fs.promises.writeFile(destPath, finalBuffer);

    const created = await careersRepository.createApplication({
      jobId: jobId ? Number(jobId) : null,
      jobTitle: jobTitle.trim(),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      experience: experience?.trim() || '',
      portfolioUrl: portfolioUrl?.trim() || '',
      coverLetter: coverLetter?.trim() || '',
      resumePath: `/uploads/resume/${filename}`,
      resumeOriginalName: file.originalname || `${baseName}.pdf`,
      resumeSizeBytes: originalSize,
      resumeCompressedBytes: finalBuffer.length,
      isCompressed: useCompressed,
      status: 'new',
    });

    resendService.notifyCareerApplication(created, file.buffer);
    return created;
  },

  async updateApplicationStatus(id, status) {
    const appId = Number(id);
    const existing = await careersRepository.getApplicationById(appId);
    if (!existing) {
      throw new AppError('Application not found.', 404);
    }

    const patch = { status };
    if (REVIEWED_STATUSES.has(status)) {
      const reviewedAt = existing.reviewedAt || new Date();
      patch.reviewedAt = reviewedAt;
      patch.resumeExpiresAt = existing.resumeExpiresAt || new Date(reviewedAt.getTime() + THIRTY_DAYS_MS);
    }

    return careersRepository.updateApplication(appId, patch);
  },

  async deleteApplicationResume(id) {
    const appId = Number(id);
    const existing = await careersRepository.getApplicationById(appId);
    if (!existing) {
      throw new AppError('Application not found.', 404);
    }
    await safeUnlinkResume(existing.resumePath);
    return careersRepository.updateApplication(appId, {
      resumePath: '',
      resumeDeletedAt: new Date(),
    });
  },

  async removeApplication(id) {
    const appId = Number(id);
    const existing = await careersRepository.getApplicationById(appId);
    if (existing?.resumePath) {
      await safeUnlinkResume(existing.resumePath);
    }
    await careersRepository.removeApplication(appId);
    return { success: true };
  },

  async getResumePdfBuffer(id) {
    const existing = await careersRepository.getApplicationById(Number(id));
    if (!existing || !existing.resumePath) {
      throw new AppError('Resume file is no longer available or has expired.', 404);
    }
    const filename = path.basename(existing.resumePath);
    const fullPath = path.join(resumeUploadDir, filename);
    let raw;
    try {
      raw = await fs.promises.readFile(fullPath);
    } catch {
      throw new AppError('Resume file not found on disk.', 404);
    }

    const pdfBuffer = existing.isCompressed || filename.endsWith('.gz') ? await gunzipAsync(raw) : raw;
    return {
      buffer: pdfBuffer,
      filename: existing.resumeOriginalName || 'resume.pdf',
    };
  },

  async cleanupExpiredResumes() {
    try {
      const expired = await careersRepository.findExpiredResumes(new Date());
      for (const app of expired) {
        await safeUnlinkResume(app.resumePath);
        await careersRepository.updateApplication(app.id, {
          resumePath: '',
          resumeDeletedAt: new Date(),
        });
      }
      if (expired.length > 0) {
        console.log(`[Careers] Auto-deleted ${expired.length} expired resume(s) (30 days post-review).`);
      }
      return expired.length;
    } catch (err) {
      console.error('[Careers] Resume cleanup warning:', err.message);
      return 0;
    }
  },
};
