import { useLang } from '../hooks/useLang';
import { sourceFileUrl, type PatristicData, type PatristicItem } from '../lib/patristic';
import SpeakButton from './SpeakButton';

export default function PatristicCard({ item, authors }: { item: PatristicItem; authors: PatristicData['authors'] }) {
  const { lang, t } = useLang();
  const a = authors[item.k];
  const name = a ? (lang === 'ar' ? a.ar : a.en) : item.k;
  const text = lang === 'ar' ? item.q.ar : item.q.en;
  const work = lang === 'ar' ? item.s.ar : item.s.en;
  const label = item.t === 'verified' ? t.tierVerified : item.t === 'paraphrase' ? t.tierParaphrase : t.tierPending;
  const note = item.t === 'verified' ? t.tierVerifiedNote : item.t === 'paraphrase' ? t.tierParaphraseNote : t.tierPendingNote;
  return (
    <blockquote className={`verse father tier-${item.t}`}>
      <span className="pill">{label}</span>
      {/* الاقتباس الحرفي وحده يُعرض بعلامتي تنصيص؛ الملخصات لا تُنسب نصًّا */}
      <p lang={lang}>{item.t === 'verified' ? `«${text}»` : text}</p>
      <footer>
        <strong>{name}</strong> — {work}، {item.r}
        <br />
        <span className="dim">
          <a href={item.u} target="_blank" rel="noopener noreferrer">{t.viewSource}</a>
          {item.f && <> · <a href={sourceFileUrl(item.f)} target="_blank" rel="noopener noreferrer">{t.matchedFile}</a></>}
        </span>
        <div className="note">{note}</div>
        {item.t === 'verified' && <SpeakButton text={text} lang={lang} />}
      </footer>
    </blockquote>
  );
}
