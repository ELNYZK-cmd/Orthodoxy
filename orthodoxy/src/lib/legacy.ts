import { LEGACY_ARTICLES } from '../data/legacyArticles';

/** الموقع القديم كان يستعمل روابط مثل /#3-thaluth. نحوّلها إلى /articles/3-thaluth ليبقى كل رابط قديم صالحًا. */
export function legacyHashTarget(pathname: string, hash: string): string | null {
  if (pathname !== '/' && pathname !== '') return null;
  const slug = hash.replace(/^#/, '');
  return LEGACY_ARTICLES.some((a) => a.slug === slug) ? `/articles/${slug}` : null;
}
