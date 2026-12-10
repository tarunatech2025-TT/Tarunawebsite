import { aboutService } from '../services/aboutService.js';

export const aboutController = {
  async get(_req, res, next) {
    try {
      res.json(await aboutService.getPageData());
    } catch (err) {
      next(err);
    }
  },
  async patch(req, res, next) {
    try {
      const settings = await aboutService.patch(req.body);
      res.json({ settings });
    } catch (err) {
      next(err);
    }
  },
};
