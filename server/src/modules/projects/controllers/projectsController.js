import { projectsService } from '../services/projectsService.js';

export const projectsController = {
  async get(_req, res, next) {
    try {
      res.json(await projectsService.getPageData());
    } catch (err) {
      next(err);
    }
  },

  async getAdmin(_req, res, next) {
    try {
      res.json(await projectsService.getAdminPageData());
    } catch (err) {
      next(err);
    }
  },

  async getBySlug(req, res, next) {
    try {
      res.json(await projectsService.getBySlug(req.params.slug));
    } catch (err) {
      next(err);
    }
  },

  async patchSettings(req, res, next) {
    try {
      res.json({ settings: await projectsService.patchSettings(req.body) });
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      res.status(201).json({ item: await projectsService.create(req.body) });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      res.json({ item: await projectsService.update(req.params.id, req.body) });
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      res.json(await projectsService.remove(req.params.id));
    } catch (err) {
      next(err);
    }
  },
};
