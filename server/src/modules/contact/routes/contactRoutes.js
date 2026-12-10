import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { contactController } from '../controllers/contactController.js';

const router = Router();
router.get('/contact', contactController.get);
router.patch('/admin/contact', requireAuth, contactController.patch);
export default router;
