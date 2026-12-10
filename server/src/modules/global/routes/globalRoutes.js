import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { globalController } from '../controllers/globalController.js';

const router = Router();

router.get('/global', globalController.get);
router.patch('/admin/global', requireAuth, globalController.patch);

export default router;
