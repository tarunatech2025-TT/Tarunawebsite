import { buildPartialPatch } from '../../../common/utils/patchHelper.js';
import { contactRepository } from '../repositories/contactRepository.js';

const ALLOWED_KEYS = [
  'consultPhone',
  'consultEmail',
  'footerIndiaAddress',
  'footerIndiaPhone',
  'footerUsaAddress',
  'footerUsaPhone',
  'contactMapEmbedUrl',
  'contactMapLinkUrl',
  'contactOfficeHours',
  'termsOfService',
  'privacyPolicy',
];

export const contactService = {
  getPageData: () => contactRepository.getPageData(),
  patch: (body) => contactRepository.patch(buildPartialPatch(body, ALLOWED_KEYS)),
};
