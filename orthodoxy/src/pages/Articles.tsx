import { Link, useParams } from 'react-router-dom';
import Comments from '../components/Comments';
import VerseBlock from '../components/VerseBlock';
import { ARTICLES, articleBySlug, type Article } from '../data/articles';
import { useLang } from '../hooks/useLang';
import { MODULES, findModule } from '../lib/modules';
import { NotFound } from './Misc';

export function ArticleCard({ a }: { a: Article }) {
  const { lang, t, to } = useLang();
  return (
    <Link to={to(`/articles/${a.slug}`)} className="card">
      <span className="num">{lang === 'ar' ? findModule(a.module)?.ar : findModule(a.module)?.en}</span>
      <h3>{lang === 'ar' ? a.titleAr : a.titleEn}</h3>
      <p>{lang === 'ar' ? a.summaryAr : a.summaryEn}</p>
      <span className="pill">{t.readMore}</span>
    </Link>
  );
}

export function ArticlesIndex() {
  const { t } = useLang();
  return (
    <div className="container">
      <div className="page-head"><h1>{t.allArticles}</h1></div>
      <div className="grid">{ARTICLES.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
    </div>
  );
}

export function ArticlePage() {
  const { slug = '' } = useParams();
  const { lang, t, to } = useLang();
  const a = articleBySlug(slug);
  if (!a) return <NotFound />;
  const mod = findModule(a.module) ?? MODULES[0];
  const ar = lang === 'ar';
  return (
    <article className="container prose">
      <div className="page-head">
        <p className="dim"><Link to={to(mod.path)}>{ar ? mod.ar : mod.en}</Link></p>
        <h1>{ar ? a.titleAr : a.titleEn}</h1>
        <span className="pill">{a.status === 'imported' ? t.statusImported : t.statusDraft}</span>
        {a.subtitle && <p className="dim" lang="ar" dir="rtl">{a.subtitle}</p>}
        {!ar && <p className="note">The article body is currently available in Arabic only; an English translation is pending.</p>}
      </div>
      {a.html && <div className="legacy" lang="ar" dir="rtl" dangerouslySetInnerHTML={{ __html: a.html }} />}
      {a.body.map((b, i) => {
        if (b.t === 'h') return <h2 key={i}>{b.text}</h2>;
        if (b.t === 'p') return <p key={i} lang="ar" dir="rtl">{b.text}</p>;
        if (b.t === 'ul') return <ul key={i} lang="ar" dir="rtl">{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
        return <VerseBlock key={i} verseRef={b.ref} />;
      })}
      {a.refs.length > 0 && <section className="section">
        <h2>{t.references}</h2>
        <ul>
          {a.refs.map((r) => (
            <li key={r.text}>{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer">{r.text}</a> : r.text}</li>
          ))}
        </ul>
      </section>}
      <Comments slug={a.slug} />
    </article>
  );
}
