import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { projectsController } from '../controllers/projectsController.js';

const router = Router();

router.get('/projects', projectsController.get);
router.get('/projects/:slug', projectsController.getBySlug);

router.get('/admin/projects', requireAuth, projectsController.getAdmin);
router.patch('/admin/projects/settings', requireAuth, projectsController.patchSettings);
router.post('/admin/projects', requireAuth, projectsController.create);
router.put('/admin/projects/:id', requireAuth, projectsController.update);
router.delete('/admin/projects/:id', requireAuth, projectsController.remove);

export default router;
