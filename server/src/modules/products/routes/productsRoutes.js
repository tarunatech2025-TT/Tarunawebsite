import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { productsController } from '../controllers/productsController.js';

const router = Router();
router.get('/products', productsController.get);
router.patch('/admin/products/settings', requireAuth, productsController.patchSettings);
router.post('/admin/products', requireAuth, productsController.create);
router.put('/admin/products/:id', requireAuth, productsController.update);
router.delete('/admin/products/:id', requireAuth, productsController.remove);
export default router;
