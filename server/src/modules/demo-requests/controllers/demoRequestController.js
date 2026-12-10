import { demoRequestService } from '../services/demoRequestService.js';

export const demoRequestController = {
  async create(req, res, next) {
    try {
      const demoRequest = await demoRequestService.create(req.body);
      res.status(201).json({ demoRequest });
    } catch (err) {
      next(err);
    }
  },
  async list(_req, res, next) {
    try {
      const demoRequests = await demoRequestService.getAll();
      res.json({ demoRequests });
    } catch (err) {
      next(err);
    }
  },
  async updateStatus(req, res, next) {
    try {
      const demoRequest = await demoRequestService.updateStatus(req.params.id, req.body.status);
      res.json({ demoRequest });
    } catch (err) {
      next(err);
    }
  },
  async remove(req, res, next) {
    try {
      const result = await demoRequestService.remove(req.params.id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
};
