import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { servicesController } from '../controllers/servicesController.js';

const router = Router();
router.get('/services', servicesController.get);
router.get('/services/:slug', servicesController.getBySlug);
router.patch('/admin/services/settings', requireAuth, servicesController.patchSettings);
router.post('/admin/services', requireAuth, servicesController.create);
router.put('/admin/services/:id', requireAuth, servicesController.update);
router.delete('/admin/services/:id', requireAuth, servicesController.remove);
export default router;
