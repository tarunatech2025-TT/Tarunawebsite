import { buildPartialPatch } from '../../../common/utils/patchHelper.js';
import { educationRepository } from '../repositories/educationRepository.js';

const ALLOWED_KEYS = [
  'eduHeroBgVideoUrl',
  'eduHeroBadge',
  'eduHeroTitleLine1',
  'eduHeroTitleGradient',
  'eduHeroTitleLine2',
  'eduHeroDescription',
  'eduHeroSubnote',
  'eduSectionBadge',
  'eduSectionTitle',
  'eduSectionTitleHighlight',
  'eduSectionSubtitle',
  'eduCtaBadge',
  'eduCtaTitle',
  'eduCtaSubtitle',
];

export const educationService = {
  getPageData: () => educationRepository.getPageData(),
  patchSettings: (body) => educationRepository.patchSettings(buildPartialPatch(body, ALLOWED_KEYS)),
  createCourse: (body) => {
    const payload = { ...body };
    delete payload.id;
    return educationRepository.createCourse(payload);
  },
  updateCourse: (id, body) => {
    const payload = { ...body };
    delete payload.id;
    return educationRepository.updateCourse(Number(id), payload);
  },
  removeCourse: async (id) => {
    await educationRepository.removeCourse(Number(id));
    return { success: true };
  },
};
