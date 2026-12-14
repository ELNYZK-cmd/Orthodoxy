import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ar, en, dirOf, langFromPath, localePath, type Lang } from '../i18n';

export function useLang() {
  const { pathname } = useLocation();
  const lang: Lang = langFromPath(pathname);
  const t = lang === 'ar' ? ar : en;
  const to = (path: string) => localePath(lang, path);
  return { lang, t, to, dir: dirOf(lang) };
}

/** يضبط lang وdir على وسم html. */
export function useDocumentLang(lang: Lang) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dirOf(lang);
  }, [lang]);
}
