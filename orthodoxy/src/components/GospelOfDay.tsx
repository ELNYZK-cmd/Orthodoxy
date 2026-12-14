import { useAsync } from '../hooks/useAsync';
import { useLang } from '../hooks/useLang';
import { KATAMEROS_REPO, KATAMEROS_SITE, katamerosUrl, parseGospel } from '../lib/katameros';
import { IS_SINGLE } from '../lib/site';
import { today } from '../lib/daily';
import SpeakButton from './SpeakButton';

export default function GospelOfDay({ limit = 2 }: { limit?: number }) {
  const { lang, t } = useLang();
  const d = today();
  const { data, error, loading } = useAsync(async () => {
    const r = await fetch(katamerosUrl(d, IS_SINGLE));
    if (!r.ok) throw new Error(String(r.status));
    return parseGospel(await r.json());
  }, [d.y, d.m, d.d]);

  if (loading) return <p className="dim">…</p>;
  if (error || !data || !data.passages.length) return <div className="empty" role="status"><strong>{t.gospelTitle}</strong>{t.gospelUnavailable}</div>;

  return (
    <div>
      {data.periodInfo && <p className="dim" lang="ar" dir="rtl">{data.periodInfo}</p>}
      {data.passages.slice(0, limit).map((p) => {
        const full = p.verses.map((v) => v.text).join(' ');
        return (
          <blockquote className="verse" key={p.section + p.ref}>
            <p lang="ar" dir="rtl">{p.verses.map((v) => <span key={v.n}><sup>{v.n}</sup> {v.text} </span>)}</p>
            <footer>
              <strong lang="ar">{p.ref}</strong> — <span lang="ar">{p.section}</span>
              <SpeakButton text={full} lang="ar" />
            </footer>
          </blockquote>
        );
      })}
      <p className="dim small-note">
        {t.gospelSource}{' '}
        <a href={KATAMEROS_SITE} target="_blank" rel="noopener noreferrer">katameros.app</a> ·{' '}
        <a href={KATAMEROS_REPO} target="_blank" rel="noopener noreferrer">MIT</a>
        {lang === 'en' && ` — ${t.gospelArabicOnly}`}
      </p>
    </div>
  );
}
