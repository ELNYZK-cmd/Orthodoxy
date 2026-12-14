import { Link } from 'react-router-dom';
import GospelOfDay from '../components/GospelOfDay';
import FatherQuoteCard from '../components/FatherQuoteCard';
import VerseBlock from '../components/VerseBlock';
import { useLang } from '../hooks/useLang';
import { formatGregorian, gregorianToCoptic, COPTIC_MONTHS_AR, COPTIC_MONTHS_EN } from '../lib/calendar';
import { pickQuote, pickVerseRef, today } from '../lib/daily';

export function DailyPage() {
  const { lang, t, to } = useLang();
  const d = today();
  const c = gregorianToCoptic(d.y, d.m, d.d);
  const months = lang === 'ar' ? COPTIC_MONTHS_AR : COPTIC_MONTHS_EN;
  return (
    <div className="container">
      <div className="page-head">
        <h1>{t.verseOfDay} · {t.fatherOfDay}</h1>
        <p>{formatGregorian(d, lang)} — {t.copticDate}: {c.d} {months[c.m - 1]} {c.y}</p>
        <p>{t.dailyIntro}</p>
      </div>
      <section className="section">
        <h2>{t.verseOfDay}</h2>
        <VerseBlock verseRef={pickVerseRef(d)} />
      </section>
      <section className="section">
        <h2>{t.fatherOfDay}</h2>
        <FatherQuoteCard q={pickQuote(d)} />
      </section>
      <section className="section">
        <h2>{t.gospelTitle}</h2>
        <GospelOfDay limit={2} />
        <p className="dim small-note">{t.gospelNoteCoptic}</p>
        <p><Link to={to('/calendar')}>{t.calendar}</Link> · <Link to={to('/bible')}>{t.fullBible}</Link></p>
      </section>
    </div>
  );
}
