import { homeService } from '../services/homeService.js';

export const homeController = {
  async get(_req, res, next) {
    try {
      res.json(await homeService.getPageData());
    } catch (err) {
      next(err);
    }
  },
  async patchSettings(req, res, next) {
    try {
      res.json({ settings: await homeService.patchSettings(req.body) });
    } catch (err) {
      next(err);
    }
  },
  async createItem(req, res, next) {
    try {
      res.status(201).json({ item: await homeService.createItem(req.params.collection, req.body) });
    } catch (err) {
      next(err);
    }
  },
  async updateItem(req, res, next) {
    try {
      res.json({ item: await homeService.updateItem(req.params.collection, req.params.id, req.body) });
    } catch (err) {
      next(err);
    }
  },
  async removeItem(req, res, next) {
    try {
      res.json(await homeService.removeItem(req.params.collection, req.params.id));
    } catch (err) {
      next(err);
    }
  },
};
