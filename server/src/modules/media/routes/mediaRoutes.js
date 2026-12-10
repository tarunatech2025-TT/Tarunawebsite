import fs from 'fs';
import path from 'path';
import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { uploadSingleMedia } from '../../../common/middleware/uploadMiddleware.js';
import { AppError } from '../../../common/errors/AppError.js';

const router = Router();
const uploadsDir = path.resolve('uploads');

function deleteOldUpload(previousUrl, newFilename) {
  if (!previousUrl || typeof previousUrl !== 'string') return;
  if (!previousUrl.startsWith('/uploads/')) return;
  const oldFilename = path.basename(previousUrl);
  if (!oldFilename || oldFilename === newFilename) return;

  const targetPath = path.resolve(uploadsDir, oldFilename);
  if (!targetPath.startsWith(uploadsDir + path.sep)) return;

  if (fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath);
  }
}

router.post('/admin/upload', requireAuth, uploadSingleMedia, (req, res, next) => {
  if (!req.file) return next(new AppError('No file uploaded', 400));

  try {
    deleteOldUpload(req.body?.previousUrl, req.file.filename);
  } catch (err) {
    console.warn('Could not delete previous uploaded file:', err.message);
  }

  res.json({
    url: `/uploads/${req.file.filename}`,
    filename: req.file.filename,
    mimetype: req.file.mimetype,
  });
});

export default router;
