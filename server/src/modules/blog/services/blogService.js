import { AppError } from '../../../common/errors/AppError.js';
import { buildPartialPatch } from '../../../common/utils/patchHelper.js';
import { blogRepository } from '../repositories/blogRepository.js';

const ALLOWED_SETTINGS_KEYS = [
  'blogHeroBgVideoUrl',
  'blogHeroBadge',
  'blogHeroTitle',
  'blogHeroTitleHighlight',
  'blogHeroDescription',
  'blogFeaturedEyebrow',
  'blogSectionEyebrow',
  'blogSectionTitle',
  'blogSectionTitleHighlight',
  'blogCtaTitle',
  'blogCtaSubtitle',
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

function normalizePostPayload(body, isCreate = false) {
  const payload = { ...body };
  delete payload.id;
  delete payload.createdAt;
  delete payload.updatedAt;

  if (payload.title && (!payload.slug || isCreate)) {
    const base = slugify(payload.slug || payload.title) || `post-${Date.now()}`;
    payload.slug = isCreate && !body.slug ? `${base}-${Date.now().toString().slice(-4)}` : base;
  } else if (payload.slug) {
    payload.slug = slugify(payload.slug);
  }

  if (typeof payload.tags === 'string') {
    payload.tags = payload.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
  } else if (!Array.isArray(payload.tags)) {
    payload.tags = [];
  }

  return payload;
}

export const blogService = {
  getPageData: () => blogRepository.getPageData(),
  getAdminPageData: () => blogRepository.getAdminPageData(),

  async getBySlug(slug) {
    const post = await blogRepository.getBySlug(slug);
    if (!post) {
      throw new AppError('Article not found', 404);
    }
    const related = await blogRepository.getRelated(post.id, 3);
    return { post, related };
  },

  patchSettings: (body) => blogRepository.patchSettings(buildPartialPatch(body, ALLOWED_SETTINGS_KEYS)),

  create: (body) => {
    if (!body.title?.trim()) {
      throw new AppError('Post title is required', 400);
    }
    const payload = normalizePostPayload(body, true);
    return blogRepository.create(payload);
  },

  update: (id, body) => {
    const payload = normalizePostPayload(body, false);
    return blogRepository.update(Number(id), payload);
  },

  remove: async (id) => {
    await blogRepository.remove(Number(id));
    return { success: true };
  },
};
