import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { blogController } from '../controllers/blogController.js';

const router = Router();

router.get('/blog', blogController.get);
router.get('/blog/:slug', blogController.getBySlug);

router.get('/admin/blog', requireAuth, blogController.getAdmin);
router.patch('/admin/blog/settings', requireAuth, blogController.patchSettings);
router.post('/admin/blog', requireAuth, blogController.create);
router.put('/admin/blog/:id', requireAuth, blogController.update);
router.delete('/admin/blog/:id', requireAuth, blogController.remove);

export default router;
