import { AppError } from '../../../common/errors/AppError.js';
import { buildPartialPatch } from '../../../common/utils/patchHelper.js';
import { projectsRepository } from '../repositories/projectsRepository.js';

const ALLOWED_SETTINGS_KEYS = [
  'projectsHeroBgVideoUrl',
  'projectsHeroBadge',
  'projectsHeroTitle',
  'projectsHeroTitleHighlight',
  'projectsHeroDescription',
  'projectsSectionEyebrow',
  'projectsSectionTitle',
  'projectsSectionTitleHighlight',
  'projectsCtaTitle',
  'projectsCtaSubtitle',
];

function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function normalizeProjectPayload(body, isCreate = false) {
  const payload = { ...body };
  delete payload.id;
  delete payload.createdAt;
  delete payload.updatedAt;

  if (payload.title && (!payload.slug || isCreate)) {
    const base = slugify(payload.slug || payload.title) || `project-${Date.now()}`;
    payload.slug = isCreate && !body.slug ? `${base}-${Date.now().toString().slice(-4)}` : base;
  } else if (payload.slug) {
    payload.slug = slugify(payload.slug);
  }

  if (typeof payload.technologies === 'string') {
    payload.technologies = payload.technologies
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
  } else if (!Array.isArray(payload.technologies)) {
    payload.technologies = [];
  }

  if (!Array.isArray(payload.metrics)) {
    payload.metrics = [];
  } else {
    payload.metrics = payload.metrics
      .filter((m) => m && (m.label || m.value))
      .map((m) => ({ label: String(m.label || '').trim(), value: String(m.value || '').trim() }));
  }

  return payload;
}

export const projectsService = {
  getPageData: () => projectsRepository.getPageData(),
  getAdminPageData: () => projectsRepository.getAdminPageData(),

  async getBySlug(slug) {
    const project = await projectsRepository.getBySlug(slug);
    if (!project) {
      throw new AppError('Project case study not found', 404);
    }
    const related = await projectsRepository.getRelated(project.id, 3);
    return { project, related };
  },

  patchSettings: (body) =>
    projectsRepository.patchSettings(buildPartialPatch(body, ALLOWED_SETTINGS_KEYS)),

  create: (body) => {
    if (!body.title?.trim() || !body.clientName?.trim()) {
      throw new AppError('Project title and client name are required', 400);
    }
    const payload = normalizeProjectPayload(body, true);
    return projectsRepository.create(payload);
  },

  update: (id, body) => {
    const payload = normalizeProjectPayload(body, false);
    return projectsRepository.update(Number(id), payload);
  },

  remove: async (id) => {
    await projectsRepository.remove(Number(id));
    return { success: true };
  },
};
