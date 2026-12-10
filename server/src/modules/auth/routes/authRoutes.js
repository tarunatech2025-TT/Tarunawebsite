import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { authController } from '../controllers/authController.js';

const router = Router();

router.post('/login', authController.login);
router.get('/me', requireAuth, authController.me);
router.post('/change-password', requireAuth, authController.changePassword);

export default router;
