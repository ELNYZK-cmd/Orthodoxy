import { Link } from 'react-router-dom';
import GospelOfDay from '../components/GospelOfDay';
import DailyWord from '../components/DailyWord';
import VerseBlock from '../components/VerseBlock';
import { ArticleCard } from './Articles';
import { ARTICLES } from '../data/articles';
import { useLang } from '../hooks/useLang';
import { MODULES } from '../lib/modules';
import { formatGregorian, gregorianToCoptic, COPTIC_MONTHS_AR, COPTIC_MONTHS_EN } from '../lib/calendar';
import { pickVerseRef, today } from '../lib/daily';

export default function Home() {
  const { lang, t, to } = useLang();
  const ar = lang === 'ar';
  const d = today();
  const c = gregorianToCoptic(d.y, d.m, d.d);
  const months = ar ? COPTIC_MONTHS_AR : COPTIC_MONTHS_EN;
  const latest = ARTICLES.slice(0, 6);

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="cross" aria-hidden="true">✠</span>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <p className="dim">{formatGregorian(d, lang)} — {c.d} {months[c.m - 1]} {c.y}</p>
          <Link className="btn btn-primary" to={to('/bible')}>{t.fullBible}</Link>{' '}
          <button className="btn" type="button" onClick={() => document.getElementById('sections')?.scrollIntoView({ behavior: 'smooth' })}>{t.explore}</button>
        </div>
      </section>

      <div className="container">
        <section className="section">
          <h2>{t.daily}</h2>
          <div className="two">
            <div><h3>{t.verseOfDay}</h3><VerseBlock verseRef={pickVerseRef(d)} /></div>
            <div><h3>{t.fatherOfDay}</h3><DailyWord /></div>
          </div>
          <h3>{t.gospelTitle}</h3>
          <GospelOfDay limit={1} />
          <p><Link to={to('/readings/today')}>{t.dailyIntro.split('.')[0]}.</Link> · <Link to={to('/calendar')}>{t.calendar}</Link></p>
        </section>

        <section className="section">
          <h2>{t.latest}</h2>
          <div className="grid">{latest.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
          <p><Link to={to('/articles')}>{t.allArticles}</Link></p>
        </section>

        <section className="section" id="sections">
          <h2>{t.explore}</h2>
          <div className="grid">
            {MODULES.map((m) => (
              <Link key={m.id} to={to(m.path)} className="card">
                <span className="num">{m.num}</span>
                <h3>{ar ? m.ar : m.en}</h3>
                <p>{ar ? m.descAr : m.descEn}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>{t.reliabilityTitle}</h2>
          <ol className="stages">{t.stages.map((s) => <li key={s}>{s}</li>)}</ol>
        </section>
      </div>
    </>
  );
}
