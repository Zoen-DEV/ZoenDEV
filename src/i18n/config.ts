/*
 * Configuración i18n. Debe quedar alineada con astro.config.ts:
 *   defaultLocale: 'es', locales: ['es','en'], prefixDefaultLocale: false
 *
 * Español primario (rutas en la raíz), inglés bajo /en.
 */

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

export const localeNames: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
};

/** Etiqueta corta para el toggle de idioma */
export const localeShort: Record<Locale, string> = {
  es: 'ES',
  en: 'EN',
};

/** ¿Es un código de idioma válido? */
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Deriva el locale activo a partir de Astro.currentLocale.
 * Astro devuelve undefined para la raíz (locale por defecto).
 */
export function resolveLocale(current: string | undefined): Locale {
  return current && isLocale(current) ? current : defaultLocale;
}

/**
 * Construye una ruta con prefijo de idioma.
 * El locale por defecto (es) no lleva prefijo; en => /en/...
 */
export function localizedPath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === defaultLocale) return clean === '/' ? '/' : clean;
  return clean === '/' ? '/en/' : `/en${clean}`;
}

/** El otro idioma (para el toggle binario es↔en) */
export function otherLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}

/**
 * Quita el prefijo de idioma de un pathname y devuelve la ruta lógica
 * (sin prefijo). '/en/proyectos/x' => '/proyectos/x'; '/en' => '/'.
 */
export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/en(\/.*)?$/);
  if (match) return match[1] && match[1] !== '/' ? match[1] : '/';
  return pathname || '/';
}

/**
 * Detecta el locale a partir de un pathname (para uso en cliente, donde no
 * existe Astro.currentLocale). '/en' o '/en/...' => 'en'; resto => 'es'.
 */
export function localeFromPath(pathname: string): Locale {
  return /^\/en(\/|$)/.test(pathname) ? 'en' : 'es';
}

/**
 * Dado el pathname actual, construye la URL equivalente en el otro idioma
 * conservando la página (no vuelve siempre al home). Preserva el hash si se pasa.
 */
export function toggleLocalePath(pathname: string, hash = ''): string {
  const current = localeFromPath(pathname);
  const logical = stripLocale(pathname);
  return localizedPath(logical, otherLocale(current)) + hash;
}
