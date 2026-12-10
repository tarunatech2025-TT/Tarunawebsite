import { AppError } from '../../../common/errors/AppError.js';
import { buildPartialPatch } from '../../../common/utils/patchHelper.js';
import { homeRepository } from '../repositories/homeRepository.js';

const ALLOWED_KEYS = [
  'heroEyebrow',
  'heroTitleLine1',
  'heroTitleLine2',
  'heroTitleGradient',
  'heroSubtitleBefore',
  'heroHighlight1',
  'heroSubtitleMid',
  'heroHighlight2',
  'heroSubtitleAfter',
  'heroCtaLabel',
  'heroCtaHref',
  'heroBgVideoUrl',
  'heroBgPosterUrl',
  'heroBottomStat1',
  'heroBottomStat2',
  'heroBadgeText',
  'techStack',
  'aboutEyebrow',
  'aboutTitle',
  'aboutTitleHighlight',
  'aboutPara1',
  'aboutPara2',
  'aboutCtaLabel',
  'aboutCtaHref',
  'aboutFeatures',
  'aboutCardFooterTitle',
  'aboutCardFooterSubtitle',
  'whyEyebrow',
  'whyTitle',
  'whyTitleHighlight',
  'servicesEyebrow',
  'servicesTitle',
  'servicesTitleHighlight',
  'servicesSubtitle',
  'statsEyebrow',
  'statsTitle',
  'statsTitleHighlight',
  'globalTitle',
  'globalTitleHighlight',
  'globalSubtitle',
  'partnersEyebrow',
  'partnersTitle',
  'partnersSubtitle',
  'supportEyebrow',
  'supportTitle',
  'supportHexagons',
  'analyticsTitle',
  'analyticsTitleHighlight',
  'analyticsSubtitle',
  'totalVisitors',
  'testimonialsEyebrow',
  'testimonialsTitle',
  'testimonialsTitleHighlight',
  'consultBadge',
  'consultTitle',
  'consultTitleHighlight',
  'consultSubtitle',
  'consultSideText',
];

export const homeService = {
  getPageData: () => homeRepository.getPageData(),
  patchSettings: (body) => homeRepository.patchSettings(buildPartialPatch(body, ALLOWED_KEYS)),
  createItem(collection, body) {
    const table = homeRepository.getCollectionTable(collection);
    if (!table) throw new AppError('Unknown home collection', 404);
    const payload = { ...body };
    delete payload.id;
    return homeRepository.createItem(table, payload);
  },
  updateItem(collection, id, body) {
    const table = homeRepository.getCollectionTable(collection);
    if (!table) throw new AppError('Unknown home collection', 404);
    const payload = { ...body };
    delete payload.id;
    return homeRepository.updateItem(table, Number(id), payload);
  },
  async removeItem(collection, id) {
    const table = homeRepository.getCollectionTable(collection);
    if (!table) throw new AppError('Unknown home collection', 404);
    await homeRepository.removeItem(table, Number(id));
    return { success: true };
  },
};
