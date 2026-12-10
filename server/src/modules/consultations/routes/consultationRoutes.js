import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { consultationController } from '../controllers/consultationController.js';

const router = Router();

router.post('/consultations', consultationController.create);
router.get('/admin/consultations', requireAuth, consultationController.list);
router.patch('/admin/consultations/:id', requireAuth, consultationController.updateStatus);
router.delete('/admin/consultations/:id', requireAuth, consultationController.remove);

export default router;
