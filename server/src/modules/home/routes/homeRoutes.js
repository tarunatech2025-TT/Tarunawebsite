import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { homeController } from '../controllers/homeController.js';

const router = Router();
router.get('/home', homeController.get);
router.patch('/admin/home/settings', requireAuth, homeController.patchSettings);
router.post('/admin/home/:collection', requireAuth, homeController.createItem);
router.put('/admin/home/:collection/:id', requireAuth, homeController.updateItem);
router.delete('/admin/home/:collection/:id', requireAuth, homeController.removeItem);
export default router;
