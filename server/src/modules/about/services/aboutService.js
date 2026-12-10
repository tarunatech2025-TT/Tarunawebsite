import { buildPartialPatch } from '../../../common/utils/patchHelper.js';
import { aboutRepository } from '../repositories/aboutRepository.js';

const ALLOWED_KEYS = [
  'aboutHeroBgVideoUrl',
  'aboutHeroEyebrow',
  'aboutHeroTitleLine1',
  'aboutHeroTitleGradient',
  'aboutHeroTitleLine2',
  'aboutHeroDescription',
  'aboutHeroPills',
  'aboutHeroCtaLabel',
  'aboutTransformEyebrow',
  'aboutTransformTitle',
  'aboutTransformTitleHighlight',
  'aboutTransformPara1',
  'aboutTransformPara2',
  'aboutTransformPills',
  'aboutCtaTitle',
  'aboutCtaSubtitle',
  'aboutCtaButtonLabel',
];

export const aboutService = {
  getPageData: () => aboutRepository.getPageData(),
  patch: (body) => aboutRepository.patch(buildPartialPatch(body, ALLOWED_KEYS)),
};
