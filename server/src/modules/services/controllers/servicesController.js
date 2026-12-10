import { servicesService } from '../services/servicesService.js';

export const servicesController = {
  async get(_req, res, next) {
    try {
      res.json(await servicesService.getPageData());
    } catch (err) {
      next(err);
    }
  },
  async getBySlug(req, res, next) {
    try {
      res.json(await servicesService.getBySlug(req.params.slug));
    } catch (err) {
      next(err);
    }
  },
  async patchSettings(req, res, next) {
    try {
      res.json({ settings: await servicesService.patchSettings(req.body) });
    } catch (err) {
      next(err);
    }
  },
  async create(req, res, next) {
    try {
      res.status(201).json({ item: await servicesService.create(req.body) });
    } catch (err) {
      next(err);
    }
  },
  async update(req, res, next) {
    try {
      res.json({ item: await servicesService.update(req.params.id, req.body) });
    } catch (err) {
      next(err);
    }
  },
  async remove(req, res, next) {
    try {
      res.json(await servicesService.remove(req.params.id));
    } catch (err) {
      next(err);
    }
  },
};
