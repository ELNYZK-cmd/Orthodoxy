import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Router, createPath, type Location, type To } from 'react-router-dom';

/**
 * موجّه بالـ hash لا يستعمل `new URL(...)` على عنوان الصفحة، فيعمل أيضًا داخل المعاينات المعزولة
 * (about:srcdoc أو blob: أو file:) حيث ينهار HashRouter الجاهز بخطأ Invalid URL.
 */
function parse(hash: string): Location {
  let s = hash.replace(/^#/, '');
  if (!s.startsWith('/')) s = '/' + s;
  const h = s.indexOf('#');
  const frag = h >= 0 ? s.slice(h) : '';
  s = h >= 0 ? s.slice(0, h) : s;
  const q = s.indexOf('?');
  return { pathname: q >= 0 ? s.slice(0, q) : s, search: q >= 0 ? s.slice(q) : '', hash: frag, state: null, key: 'default' };
}

const readHash = (): string => {
  try { return window.location.hash; } catch { return ''; }
};
const toPath = (to: To) => (typeof to === 'string' ? to : createPath(to));

export default function SafeHashRouter({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState<Location>(() => parse(readHash()));

  useEffect(() => {
    const on = () => setLoc(parse(readHash()));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  const navigator = useMemo(() => {
    const write = (to: To, replace: boolean) => {
      const path = toPath(to);
      const next = parse('#' + path);
      try {
        if (replace) window.history.replaceState(null, '', '#' + path);
        else window.location.hash = path;
      } catch {
        /* بعض المعاينات تمنع تغيير العنوان: نكتفي بحالة الذاكرة */
      }
      setLoc(next);
    };
    return {
      createHref: (to: To) => '#' + toPath(to),
      go: (n: number) => { try { window.history.go(n); } catch { /* تجاهل */ } },
      push: (to: To) => write(to, false),
      replace: (to: To) => write(to, true),
    };
  }, []);

  return <Router location={loc} navigator={navigator}>{children}</Router>;
}
