import { useMemo, useState } from 'react';
import PatristicCard from '../components/PatristicCard';
import { useAsync } from '../hooks/useAsync';
import { useLang } from '../hooks/useLang';
import { loadPatristic, matches, type Tier } from '../lib/patristic';

const PAGE = 20;

export function QuotesPage() {
  const { lang, t } = useLang();
  const { data, error } = useAsync(loadPatristic, []);
  const [tier, setTier] = useState<Tier>('verified');
  const [author, setAuthor] = useState('');
  const [q, setQ] = useState('');
  const [shown, setShown] = useState(PAGE);

  const counts = useMemo(() => {
    const c: Record<Tier, number> = { verified: 0, paraphrase: 0, pending: 0 };
    data?.items.forEach((i) => { c[i.t]++; });
    return c;
  }, [data]);

  const list = useMemo(
    () => (data?.items ?? []).filter((i) => i.t === tier && (!author || i.k === author) && matches(i, q)),
    [data, tier, author, q],
  );

  if (error) return <div className="container"><p className="empty">{t.loadError}</p></div>;
  if (!data) return <div className="container"><p className="dim">…</p></div>;

  const tiers: [Tier, string][] = [['verified', t.tierVerified], ['paraphrase', t.tierParaphrase], ['pending', t.tierPending]];
  const reset = () => setShown(PAGE);

  return (
    <div className="container">
      <div className="page-head">
        <h1>{t.quotesTitle}</h1>
        <p>{t.quotesIntro}</p>
      </div>
      <div className="row" role="tablist">
        {tiers.map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tier === k} className={`btn ${tier === k ? 'btn-primary' : ''}`} type="button"
            onClick={() => { setTier(k); reset(); }}>
            {label} ({counts[k]})
          </button>
        ))}
      </div>
      <div className="row">
        <select className="input" value={author} onChange={(e) => { setAuthor(e.target.value); reset(); }} aria-label={t.allAuthors}>
          <option value="">{t.allAuthors}</option>
          {Object.entries(data.authors).sort((a, b) => a[1].en.localeCompare(b[1].en)).map(([k, v]) => (
            <option key={k} value={k}>{lang === 'ar' ? v.ar : v.en}</option>
          ))}
        </select>
        <input className="input" type="search" value={q} onChange={(e) => { setQ(e.target.value); reset(); }} placeholder={t.searchQuotes} aria-label={t.searchQuotes} />
      </div>
      <p className="dim">{t.quotesCount.replace('{n}', String(list.length))}</p>
      {list.slice(0, shown).map((i) => <PatristicCard key={i.id} item={i} authors={data.authors} />)}
      {shown < list.length && <p><button className="btn" type="button" onClick={() => setShown(shown + PAGE)}>{t.showMore}</button></p>}
    </div>
  );
}
