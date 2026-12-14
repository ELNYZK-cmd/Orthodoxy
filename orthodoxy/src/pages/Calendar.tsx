import { Link } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { articlesOf } from '../data/articles';
import { COPTIC_MONTHS_AR, COPTIC_MONTHS_EN, formatGregorian, gregorianToCoptic, movableFeasts } from '../lib/calendar';
import { today } from '../lib/daily';

const FIXED = [
  { m: 4, d: 29, ar: 'عيد الميلاد المجيد', en: 'Nativity of Christ' },
  { m: 5, d: 11, ar: 'عيد الغطاس', en: 'Theophany (Epiphany)' },
  { m: 7, d: 29, ar: 'عيد البشارة', en: 'Annunciation' },
  { m: 12, d: 13, ar: 'عيد التجلي', en: 'Transfiguration' },
];

export function CalendarPage() {
  const { lang, t, to } = useLang();
  const d = today();
  const c = gregorianToCoptic(d.y, d.m, d.d);
  const months = lang === 'ar' ? COPTIC_MONTHS_AR : COPTIC_MONTHS_EN;
  const f = movableFeasts(d.y);
  const rows: [string, { y: number; m: number; d: number }][] = [
    [t.copticLent, f.copticLentStart],
    [t.cleanMonday, f.cleanMonday],
    [t.palm, f.palmSunday],
    [t.goodFriday, f.goodFriday],
    [t.pascha, f.pascha],
    [t.ascension, f.ascension],
    [t.pentecost, f.pentecost],
  ];
  return (
    <div className="container">
      <div className="page-head">
        <h1>{t.calendar}</h1>
        <p>{t.today}: {formatGregorian(d, lang)} — {t.copticDate}: {c.d} {months[c.m - 1]} {c.y}</p>
      </div>
      <section className="section">
        <h2>{t.movableTitle} ({d.y})</h2>
        <table className="tbl">
          <tbody>
            {rows.map(([name, date]) => (
              <tr key={name}><th scope="row">{name}</th><td>{formatGregorian(date, lang)}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="section">
        <h2>{t.fixedTitle}</h2>
        <table className="tbl">
          <tbody>
            {FIXED.map((x) => (
              <tr key={x.m + '-' + x.d}><th scope="row">{lang === 'ar' ? x.ar : x.en}</th><td>{x.d} {months[x.m - 1]}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="dim">{t.calendarNote}</p>
      </section>
      <section className="section">
        <h2>{t.articlesHere}</h2>
        <ul>
          {articlesOf('calendar').map((a) => (
            <li key={a.slug}><Link to={to(`/articles/${a.slug}`)}>{lang === 'ar' ? a.titleAr : a.titleEn}</Link></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
