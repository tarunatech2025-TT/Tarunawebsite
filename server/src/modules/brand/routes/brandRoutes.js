import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { brandController } from '../controllers/brandController.js';

const router = Router();
router.get('/brand', brandController.get);
router.patch('/admin/brand', requireAuth, brandController.patch);
export default router;
