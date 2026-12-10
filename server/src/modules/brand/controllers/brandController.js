import { brandService } from '../services/brandService.js';

export const brandController = {
  async get(_req, res, next) {
    try {
      const settings = await brandService.get();
      res.json({ settings });
    } catch (err) {
      next(err);
    }
  },
  async patch(req, res, next) {
    try {
      const settings = await brandService.patch(req.body);
      res.json({ settings });
    } catch (err) {
      next(err);
    }
  },
};
