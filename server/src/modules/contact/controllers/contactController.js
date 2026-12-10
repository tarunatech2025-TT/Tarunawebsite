import { contactService } from '../services/contactService.js';

export const contactController = {
  async get(_req, res, next) {
    try {
      res.json(await contactService.getPageData());
    } catch (err) {
      next(err);
    }
  },
  async patch(req, res, next) {
    try {
      const settings = await contactService.patch(req.body);
      res.json({ settings });
    } catch (err) {
      next(err);
    }
  },
};
