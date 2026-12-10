import { productsService } from '../services/productsService.js';

export const productsController = {
  async get(_req, res, next) {
    try {
      res.json(await productsService.getPageData());
    } catch (err) {
      next(err);
    }
  },
  async patchSettings(req, res, next) {
    try {
      res.json({ settings: await productsService.patchSettings(req.body) });
    } catch (err) {
      next(err);
    }
  },
  async create(req, res, next) {
    try {
      res.status(201).json({ item: await productsService.create(req.body) });
    } catch (err) {
      next(err);
    }
  },
  async update(req, res, next) {
    try {
      res.json({ item: await productsService.update(req.params.id, req.body) });
    } catch (err) {
      next(err);
    }
  },
  async remove(req, res, next) {
    try {
      res.json(await productsService.remove(req.params.id));
    } catch (err) {
      next(err);
    }
  },
};
