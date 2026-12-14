export type Lang = 'ar' | 'en';

export const LANGS: { code: Lang; label: string; dir: 'rtl' | 'ltr' }[] = [
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'en', label: 'English', dir: 'ltr' },
];

export const DEFAULT_LANG: Lang = 'ar';

export const dirOf = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

/** يستخرج اللغة من المسار: /en/bible → en ، وأي مسار آخر → العربية (الافتراضية). */
export function langFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : DEFAULT_LANG;
}

/** يبني رابطًا مع بادئة اللغة (العربية بلا بادئة). */
export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'ar') return clean;
  return clean === '/' ? '/en' : `/en${clean}`;
}

/** يزيل بادئة اللغة من المسار. */
export function stripLang(pathname: string): string {
  if (pathname === '/en') return '/';
  return pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
}

export { ar } from './ar';
export { en } from './en';
