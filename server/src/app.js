import express from 'express';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { corsMiddleware } from './config/cors.js';
import { errorHandler } from './common/errors/AppError.js';
import { realtimeSyncMiddleware } from './realtime/socket.js';
import authRoutes from './modules/auth/routes/authRoutes.js';
import brandRoutes from './modules/brand/routes/brandRoutes.js';
import homeRoutes from './modules/home/routes/homeRoutes.js';
import aboutRoutes from './modules/about/routes/aboutRoutes.js';
import servicesRoutes from './modules/services/routes/servicesRoutes.js';
import productsRoutes from './modules/products/routes/productsRoutes.js';
import educationRoutes from './modules/education/routes/educationRoutes.js';
import contactRoutes from './modules/contact/routes/contactRoutes.js';
import consultationRoutes from './modules/consultations/routes/consultationRoutes.js';
import demoRequestRoutes from './modules/demo-requests/routes/demoRequestRoutes.js';
import mediaRoutes from './modules/media/routes/mediaRoutes.js';
import blogRoutes from './modules/blog/routes/blogRoutes.js';
import projectsRoutes from './modules/projects/routes/projectsRoutes.js';
import globalRoutes from './modules/global/routes/globalRoutes.js';
import careersRoutes from './modules/careers/routes/careersRoutes.js';
import seoRoutes from './modules/seo/seoRoutes.js';
import { resumeUploadDir } from './common/middleware/uploadMiddleware.js';

const app = express();

app.use(corsMiddleware);
app.use(express.json({ limit: '10mb' }));
app.use(realtimeSyncMiddleware);

// Serve compressed (.pdf.gz) or plain PDFs from /uploads/resume/
app.get('/uploads/resume/:filename', (req, res, next) => {
  const safeName = path.basename(req.params.filename || '');
  const fullPath = path.join(resumeUploadDir, safeName);
  if (!safeName || !fs.existsSync(fullPath)) {
    return next();
  }
  if (safeName.endsWith('.gz')) {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="${safeName.replace(/\.gz$/, '')}"`);
    return fs.createReadStream(fullPath).pipe(zlib.createGunzip()).pipe(res);
  }
  res.setHeader('Content-Type', 'application/pdf');
  return res.sendFile(fullPath);
});

app.use('/uploads', express.static(path.resolve('uploads')));
app.use('/', seoRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api', brandRoutes);
app.use('/api', homeRoutes);
app.use('/api', aboutRoutes);
app.use('/api', servicesRoutes);
app.use('/api', productsRoutes);
app.use('/api', educationRoutes);
app.use('/api', contactRoutes);
app.use('/api', consultationRoutes);
app.use('/api', demoRequestRoutes);
app.use('/api', mediaRoutes);
app.use('/api', blogRoutes);
app.use('/api', projectsRoutes);
app.use('/api', globalRoutes);
app.use('/api', careersRoutes);
app.use(errorHandler);

export default app;
