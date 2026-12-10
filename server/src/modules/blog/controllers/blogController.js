import { blogService } from '../services/blogService.js';

export const blogController = {
  async get(_req, res, next) {
    try {
      res.json(await blogService.getPageData());
    } catch (err) {
      next(err);
    }
  },

  async getAdmin(_req, res, next) {
    try {
      res.json(await blogService.getAdminPageData());
    } catch (err) {
      next(err);
    }
  },

  async getBySlug(req, res, next) {
    try {
      res.json(await blogService.getBySlug(req.params.slug));
    } catch (err) {
      next(err);
    }
  },

  async patchSettings(req, res, next) {
    try {
      res.json({ settings: await blogService.patchSettings(req.body) });
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      res.status(201).json({ item: await blogService.create(req.body) });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      res.json({ item: await blogService.update(req.params.id, req.body) });
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      res.json(await blogService.remove(req.params.id));
    } catch (err) {
      next(err);
    }
  },
};
