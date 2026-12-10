import { careersService } from '../services/careersService.js';

export const careersController = {
  async getPublic(_req, res, next) {
    try {
      res.json(await careersService.getPublicPageData());
    } catch (err) {
      next(err);
    }
  },

  async apply(req, res, next) {
    try {
      const item = await careersService.submitApplication(req.body, req.file);
      res.status(201).json({ item });
    } catch (err) {
      next(err);
    }
  },

  async getAdmin(_req, res, next) {
    try {
      res.json(await careersService.getAdminData());
    } catch (err) {
      next(err);
    }
  },

  async patchSettings(req, res, next) {
    try {
      res.json({ settings: await careersService.patchSettings(req.body) });
    } catch (err) {
      next(err);
    }
  },

  async createJob(req, res, next) {
    try {
      res.status(201).json({ item: await careersService.createJob(req.body) });
    } catch (err) {
      next(err);
    }
  },

  async updateJob(req, res, next) {
    try {
      res.json({ item: await careersService.updateJob(req.params.id, req.body) });
    } catch (err) {
      next(err);
    }
  },

  async removeJob(req, res, next) {
    try {
      res.json(await careersService.removeJob(req.params.id));
    } catch (err) {
      next(err);
    }
  },

  async updateApplicationStatus(req, res, next) {
    try {
      res.json({ item: await careersService.updateApplicationStatus(req.params.id, req.body.status) });
    } catch (err) {
      next(err);
    }
  },

  async viewResume(req, res, next) {
    try {
      const { buffer, filename } = await careersService.getResumePdfBuffer(req.params.id);
      const safeFilename = filename.replace(/["\r\n]/g, '_');
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `inline; filename="${safeFilename}"`);
      res.send(buffer);
    } catch (err) {
      next(err);
    }
  },

  async deleteResume(req, res, next) {
    try {
      res.json({ item: await careersService.deleteApplicationResume(req.params.id) });
    } catch (err) {
      next(err);
    }
  },

  async removeApplication(req, res, next) {
    try {
      res.json(await careersService.removeApplication(req.params.id));
    } catch (err) {
      next(err);
    }
  },
};
