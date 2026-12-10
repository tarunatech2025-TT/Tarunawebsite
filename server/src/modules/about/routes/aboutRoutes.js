import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { aboutController } from '../controllers/aboutController.js';

const router = Router();
router.get('/about', aboutController.get);
router.patch('/admin/about', requireAuth, aboutController.patch);
export default router;
