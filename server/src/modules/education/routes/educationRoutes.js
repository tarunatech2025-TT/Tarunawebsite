import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { educationController } from '../controllers/educationController.js';

const router = Router();
router.get('/education', educationController.get);
router.patch('/admin/education/settings', requireAuth, educationController.patchSettings);
router.post('/admin/courses', requireAuth, educationController.createCourse);
router.put('/admin/courses/:id', requireAuth, educationController.updateCourse);
router.delete('/admin/courses/:id', requireAuth, educationController.removeCourse);
export default router;
