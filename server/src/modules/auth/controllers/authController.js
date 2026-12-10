import { authService } from '../services/authService.js';

export const authController = {
  async login(req, res, next) {
    try {
      const result = await authService.login(req.body.username, req.body.password);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  me(req, res) {
    res.json({ admin: req.admin });
  },

  async changePassword(req, res, next) {
    try {
      const result = await authService.changePassword(
        req.admin.id,
        req.body.currentPassword,
        req.body.newPassword
      );
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
};
