import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { AppError } from '../errors/AppError.js';

const uploadDir = path.resolve('uploads');
export const resumeUploadDir = path.resolve('uploads', 'resume');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
if (!fs.existsSync(resumeUploadDir)) {
  fs.mkdirSync(resumeUploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const safeBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    cb(null, `${Date.now()}_${safeBase}${ext}`);
  },
});

export const uploadSingleMedia = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 },
}).single('file');

const resumeMulter = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB max
  fileFilter: (_req, file, cb) => {
    const isPdfMime = file.mimetype === 'application/pdf';
    const isPdfExt = path.extname(file.originalname || '').toLowerCase() === '.pdf';
    if (!isPdfMime && !isPdfExt) {
      cb(new AppError('Only PDF resume files are allowed.', 400));
      return;
    }
    cb(null, true);
  },
}).single('resume');

export function uploadResumePdf(req, res, next) {
  resumeMulter(req, res, (err) => {
    if (!err) return next();
    if (err.code === 'LIMIT_FILE_SIZE') {
      return next(new AppError('Resume file exceeds the 10 MB maximum limit.', 400));
    }
    return next(err);
  });
}
