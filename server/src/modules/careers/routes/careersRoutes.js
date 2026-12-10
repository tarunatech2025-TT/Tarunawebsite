import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { uploadResumePdf } from '../../../common/middleware/uploadMiddleware.js';
import { careersController } from '../controllers/careersController.js';

const router = Router();

// Public
router.get('/careers', careersController.getPublic);
router.post('/careers/apply', uploadResumePdf, careersController.apply);

// Admin
router.get('/admin/careers', requireAuth, careersController.getAdmin);
router.patch('/admin/careers/settings', requireAuth, careersController.patchSettings);
router.post('/admin/careers/jobs', requireAuth, careersController.createJob);
router.put('/admin/careers/jobs/:id', requireAuth, careersController.updateJob);
router.delete('/admin/careers/jobs/:id', requireAuth, careersController.removeJob);

router.patch('/admin/careers/applications/:id', requireAuth, careersController.updateApplicationStatus);
router.get('/admin/careers/applications/:id/resume', requireAuth, careersController.viewResume);
router.delete('/admin/careers/applications/:id/resume', requireAuth, careersController.deleteResume);
router.delete('/admin/careers/applications/:id', requireAuth, careersController.removeApplication);

export default router;
