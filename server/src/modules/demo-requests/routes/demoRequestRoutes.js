import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { demoRequestController } from '../controllers/demoRequestController.js';

const router = Router();

router.post('/demo-requests', demoRequestController.create);
router.get('/admin/demo-requests', requireAuth, demoRequestController.list);
router.patch('/admin/demo-requests/:id', requireAuth, demoRequestController.updateStatus);
router.delete('/admin/demo-requests/:id', requireAuth, demoRequestController.remove);

export default router;
