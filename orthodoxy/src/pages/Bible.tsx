import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync';
import { useLang } from '../hooks/useLang';
import { bookName, loadBook, loadBooks, searchBible } from '../lib/bible';
import type { Lang } from '../i18n';

export function BibleHome() {
  const { lang, t, to } = useLang();
  const { data, error } = useAsync(loadBooks, []);
  const [q, setQ] = useState('');
  const [searchLang, setSearchLang] = useState<Lang>(lang);
  const [submitted, setSubmitted] = useState('');
  const result = useAsync(() => (submitted ? searchBible(searchLang, submitted) : Promise.resolve(null)), [submitted, searchLang]);

  return (
    <div className="container">
      <div className="page-head">
        <h1>{t.bibleTitle}</h1>
        <p>{t.bibleIntro}</p>
      </div>

      <section className="section">
        <h2>{t.searchBible}</h2>
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(q.trim());
          }}
        >
          <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.searchBiblePh} aria-label={t.searchBible} />
          <select className="input narrow" value={searchLang} onChange={(e) => setSearchLang(e.target.value as Lang)} aria-label={t.language}>
            <option value="ar">العربية</option>
            <option value="en">English</option>
          </select>
          <button className="btn btn-primary" type="submit">{t.searchBtn}</button>
        </form>
        {result.loading && submitted && <p className="dim">…</p>}
        {result.data && (
          <div className="results">
            <p className="dim">{t.resultsCount.replace('{n}', String(result.data.total))}</p>
            {result.data.hits.map((h) => (
              <p key={`${h.book.slug}-${h.chapter}-${h.verse}`} className="hit" lang={searchLang}>
                <Link to={to(`/bible/${h.book.slug}/${h.chapter}#v${h.verse}`)}>
                  {bookName(h.book, searchLang)} {h.chapter}:{h.verse}
                </Link>{' '}
                {h.text}
              </p>
            ))}
          </div>
        )}
      </section>

      {error && <p className="empty">{t.loadError}</p>}
      {data &&
        (['OT', 'NT'] as const).map((tt) => (
          <section className="section" key={tt}>
            <h2>{tt === 'OT' ? t.oldTestament : t.newTestament}</h2>
            <div className="books">
              {data
                .filter((b) => b.t === tt)
                .map((b) => (
                  <Link key={b.slug} className="book" to={to(`/bible/${b.slug}/1`)}>
                    {bookName(b, lang)}
                    <span className="dim"> · {b.ch}</span>
                  </Link>
                ))}
            </div>
          </section>
        ))}
    </div>
  );
}

export function BibleReader() {
  const { lang, t, to } = useLang();
  const { book: slug = '', chapter: chap = '1' } = useParams();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [textLang, setTextLang] = useState<Lang>(lang);
  const [parallel, setParallel] = useState(false);
  const n = Math.max(1, parseInt(chap, 10) || 1);

  const state = useAsync(async () => {
    const books = await loadBooks();
    const book = books.find((b) => b.slug === slug);
    if (!book) throw new Error('book');
    const [ar, en] = await Promise.all([loadBook('ar', slug), loadBook('en', slug)]);
    return { books, book, ar, en };
  }, [slug]);

  useEffect(() => {
    if (state.data && hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'center' });
    else window.scrollTo(0, 0);
  }, [state.data, n, hash]);

  const idx = useMemo(() => (state.data ? state.data.books.findIndex((b) => b.slug === slug) : -1), [state.data, slug]);

  if (state.error) return <div className="container"><div className="page-head"><h1>{t.notFound}</h1><Link to={to('/bible')}>{t.bibleTitle}</Link></div></div>;
  if (!state.data) return <div className="container"><p className="dim">…</p></div>;

  const { books, book, ar, en } = state.data;
  const count = Math.max(ar.length, en.length);
  if (n > count) return <div className="container"><div className="page-head"><h1>{t.notFound}</h1><Link to={to(`/bible/${slug}/1`)}>{bookName(book, lang)}</Link></div></div>;

  const arV = ar[n - 1] ?? [];
  const enV = en[n - 1] ?? [];
  const primary = textLang === 'ar' ? arV : enV;
  const goto = (b: string, c: number) => navigate(to(`/bible/${b}/${c}`));
  const prev = n > 1 ? { b: slug, c: n - 1 } : idx > 0 ? { b: books[idx - 1].slug, c: books[idx - 1].ch } : null;
  const next = n < count ? { b: slug, c: n + 1 } : idx < books.length - 1 ? { b: books[idx + 1].slug, c: 1 } : null;

  return (
    <div className="container reader">
      <div className="page-head">
        <p className="dim"><Link to={to('/bible')}>{t.bibleTitle}</Link></p>
        <h1>{bookName(book, lang)} {n}</h1>
        <div className="row">
          <select className="input" value={slug} onChange={(e) => goto(e.target.value, 1)} aria-label={t.book}>
            {books.map((b) => <option key={b.slug} value={b.slug}>{bookName(b, lang)}</option>)}
          </select>
          <select className="input narrow" value={n} onChange={(e) => goto(slug, Number(e.target.value))} aria-label={t.chapter}>
            {Array.from({ length: count }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
          </select>
          <select className="input narrow" value={textLang} onChange={(e) => setTextLang(e.target.value as Lang)} aria-label={t.language}>
            <option value="ar">العربية (فان دايك)</option>
            <option value="en">English (KJV)</option>
          </select>
          <label className="check"><input type="checkbox" checked={parallel} onChange={(e) => setParallel(e.target.checked)} /> {t.parallel}</label>
        </div>
      </div>

      <div className={parallel ? 'cols' : ''}>
        <div lang={textLang} dir={textLang === 'ar' ? 'rtl' : 'ltr'}>
          {primary.map((v, i) => (
            <p className="v" id={`v${i + 1}`} key={i}><sup>{i + 1}</sup> {v}</p>
          ))}
        </div>
        {parallel && (
          <div lang={textLang === 'ar' ? 'en' : 'ar'} dir={textLang === 'ar' ? 'ltr' : 'rtl'}>
            {(textLang === 'ar' ? enV : arV).map((v, i) => (
              <p className="v" key={i}><sup>{i + 1}</sup> {v}</p>
            ))}
          </div>
        )}
      </div>

      <nav className="pager" aria-label={t.chapter}>
        {prev ? <Link className="btn" to={to(`/bible/${prev.b}/${prev.c}`)}>{t.prev}</Link> : <span />}
        {next ? <Link className="btn" to={to(`/bible/${next.b}/${next.c}`)}>{t.next}</Link> : <span />}
      </nav>
      <p className="dim small-note">{t.bibleSources}</p>
    </div>
  );
}
