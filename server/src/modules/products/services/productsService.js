import { buildPartialPatch } from '../../../common/utils/patchHelper.js';
import { productsRepository } from '../repositories/productsRepository.js';

const ALLOWED_KEYS = [
  'productsHeroBgVideoUrl',
  'productsHeroBadge',
  'productsHeroTitle',
  'productsHeroTitleHighlight',
  'productsHeroDescription',
  'productsSectionEyebrow',
  'productsSectionTitle',
  'productsSectionTitleHighlight',
  'productsCtaTitle',
  'productsCtaSubtitle',
];

export const productsService = {
  getPageData: () => productsRepository.getPageData(),
  patchSettings: (body) => productsRepository.patchSettings(buildPartialPatch(body, ALLOWED_KEYS)),
  create: (body) => {
    const payload = { ...body };
    delete payload.id;
    return productsRepository.create(payload);
  },
  update: (id, body) => {
    const payload = { ...body };
    delete payload.id;
    return productsRepository.update(Number(id), payload);
  },
  remove: async (id) => {
    await productsRepository.remove(Number(id));
    return { success: true };
  },
};
