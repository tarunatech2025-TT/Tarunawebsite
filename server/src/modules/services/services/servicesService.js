import { AppError } from '../../../common/errors/AppError.js';
import { buildPartialPatch } from '../../../common/utils/patchHelper.js';
import { servicesRepository } from '../repositories/servicesRepository.js';

const ALLOWED_KEYS = [
  'servicesHeroBgVideoUrl',
  'servicesHeroBadge',
  'servicesHeroTitle',
  'servicesHeroTitleHighlight',
  'servicesHeroDescription',
  'servicesHeroSubnote',
  'servicesPerfStat1Value',
  'servicesPerfStat1Label',
  'servicesPerfStat1Sub',
  'servicesPerfStat2Value',
  'servicesPerfStat2Label',
  'servicesPerfStat2Sub',
  'servicesPerfRoi',
  'servicesProcessBadge',
  'servicesProcessTitle',
  'servicesProcessTitleHighlight',
  'servicesProcessSubtitle',
  'servicesProcessSteps',
  'servicesCtaTitle',
  'servicesCtaSubtitle',
  'servicesCtaButtonLabel',
];

export function slugifyService(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const DEFAULT_OFFERS = [
  'Requirement Analysis & Planning',
  'Custom Architecture Design',
  'Agile Development Process',
  'Quality Assurance & Testing',
  'Deployment & Maintenance',
  'Scalable & Secure Solutions',
];

function normalizeService(s) {
  return {
    ...s,
    slug: s.slug || slugifyService(s.title),
    subtitle: s.subtitle || 'Professional IT Service — Taruna Technology',
    offers: Array.isArray(s.offers) && s.offers.length > 0 ? s.offers : DEFAULT_OFFERS,
  };
}

export const servicesService = {
  async getPageData() {
    const data = await servicesRepository.getPageData();
    return {
      ...data,
      services: (data.services || []).map(normalizeService),
    };
  },

  async getBySlug(slug) {
    const data = await this.getPageData();
    const list = data.services || [];
    const target = list.find(
      (s) => s.slug === slug || slugifyService(s.title) === slug || String(s.id) === slug
    );
    if (!target) {
      throw new AppError('Service not found', 404);
    }
    return {
      service: target,
      allServices: list,
      settings: data.settings,
    };
  },

  patchSettings: (body) => servicesRepository.patchSettings(buildPartialPatch(body, ALLOWED_KEYS)),

  create: (body) => {
    const payload = { ...body };
    delete payload.id;
    if (!payload.slug && payload.title) {
      payload.slug = slugifyService(payload.title);
    }
    return servicesRepository.create(payload);
  },

  update: (id, body) => {
    const payload = { ...body };
    delete payload.id;
    if (!payload.slug && payload.title) {
      payload.slug = slugifyService(payload.title);
    }
    return servicesRepository.update(Number(id), payload);
  },

  remove: async (id) => {
    await servicesRepository.remove(Number(id));
    return { success: true };
  },
};
