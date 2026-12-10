import { globalService } from '../services/globalService.js';

export const globalController = {
  async get(_req, res, next) {
    try {
      res.json(await globalService.getPageData());
    } catch (err) {
      next(err);
    }
  },

  async patch(req, res, next) {
    try {
      res.json({ settings: await globalService.patchSettings(req.body) });
    } catch (err) {
      next(err);
    }
  },
};
