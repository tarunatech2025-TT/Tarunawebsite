import { consultationService } from '../services/consultationService.js';

export const consultationController = {
  async create(req, res, next) {
    try {
      const consultation = await consultationService.create(req.body);
      res.status(201).json({ consultation });
    } catch (err) {
      next(err);
    }
  },
  async list(_req, res, next) {
    try {
      const consultations = await consultationService.getAll();
      res.json({ consultations });
    } catch (err) {
      next(err);
    }
  },
  async updateStatus(req, res, next) {
    try {
      const consultation = await consultationService.updateStatus(req.params.id, req.body.status);
      res.json({ consultation });
    } catch (err) {
      next(err);
    }
  },
  async remove(req, res, next) {
    try {
      const result = await consultationService.remove(req.params.id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
};
