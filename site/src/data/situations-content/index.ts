/**
 * Loader: kies content per taal.
 */
import type { Lang } from '../i18n';
import { SITUATIONS_CONTENT as NL } from './nl';
import { SITUATIONS_CONTENT as ES } from './es';
import { SITUATIONS_CONTENT as CA } from './ca';
import { SITUATIONS_CONTENT as EN } from './en';

export type { SituationPageContent } from './nl';

const ALL = { nl: NL, es: ES, ca: CA, en: EN } as const;

export function getSituationsContent(lang: Lang) {
  return ALL[lang];
}
