/*
 * Punto de entrada de traducción. Uso en componentes .astro:
 *
 *   import { useTranslations, resolveLocale } from '@i18n/utils';
 *   const locale = resolveLocale(Astro.currentLocale);
 *   const t = useTranslations(locale);
 *   t.hero.headline
 */

import es, { type Dictionary } from './es';
import en from './en';
import { type Locale, resolveLocale } from './config';

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function useTranslations(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export { resolveLocale };
export type { Locale, Dictionary };
export * from './config';
