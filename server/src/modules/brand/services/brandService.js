import { buildPartialPatch } from '../../../common/utils/patchHelper.js';
import { brandRepository } from '../repositories/brandRepository.js';

const ALLOWED_KEYS = [
  'brandName',
  'brandSubtext',
  'brandTagline',
  'logoUrl',
  'navLinks',
  'navCtaLabel',
  'navCtaHref',
  'footerDescription',
  'footerCopyright',
  'footerTagline',
  'socialLinks',
];

export const brandService = {
  get: () => brandRepository.get(),
  patch: (body) => brandRepository.patch(buildPartialPatch(body, ALLOWED_KEYS)),
};
