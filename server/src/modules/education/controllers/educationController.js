import { educationService } from '../services/educationService.js';

export const educationController = {
  async get(_req, res, next) {
    try {
      res.json(await educationService.getPageData());
    } catch (err) {
      next(err);
    }
  },
  async patchSettings(req, res, next) {
    try {
      res.json({ settings: await educationService.patchSettings(req.body) });
    } catch (err) {
      next(err);
    }
  },
  async createCourse(req, res, next) {
    try {
      res.status(201).json({ item: await educationService.createCourse(req.body) });
    } catch (err) {
      next(err);
    }
  },
  async updateCourse(req, res, next) {
    try {
      res.json({ item: await educationService.updateCourse(req.params.id, req.body) });
    } catch (err) {
      next(err);
    }
  },
  async removeCourse(req, res, next) {
    try {
      res.json(await educationService.removeCourse(req.params.id));
    } catch (err) {
      next(err);
    }
  },
};
