/**
 * Loader: kies content per taal.
 */
import type { Lang } from '../i18n';
import { SERVICES_CONTENT as NL } from './nl';
import { SERVICES_CONTENT as ES } from './es';
import { SERVICES_CONTENT as CA } from './ca';
import { SERVICES_CONTENT as EN } from './en';

export type { ServicePageContent } from './nl';

const ALL = { nl: NL, es: ES, ca: CA, en: EN } as const;

export function getServicesContent(lang: Lang) {
  return ALL[lang];
}
