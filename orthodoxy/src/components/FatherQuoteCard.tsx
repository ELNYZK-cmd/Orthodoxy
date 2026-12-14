import { useLang } from '../hooks/useLang';
import { WRITINGS_REPO, type FatherQuote } from '../data/quotes';
import { FATHERS } from '../data/people';
import SpeakButton from './SpeakButton';

export default function FatherQuoteCard({ q }: { q: FatherQuote }) {
  const { lang, t } = useLang();
  const father = FATHERS.find((f) => f.slug === q.author) ?? FATHERS.find((f) => q.author.startsWith(f.slug));
  const name = father ? (lang === 'ar' ? father.nameAr : father.nameEn) : q.author;
  const work = lang === 'ar' ? q.workAr : q.workEn;
  const loc = lang === 'ar' ? q.locAr : q.locEn;
  const text = lang === 'ar' ? q.ar : q.en;
  const href = `${WRITINGS_REPO}/blob/master/${q.sourcePath.split('/').map(encodeURIComponent).join('/')}`;
  return (
    <blockquote className="verse father">
      <p lang={lang}>{text}</p>
      <footer>
        <strong>{name}</strong> — {work}، {loc}
        <br />
        <span className="dim">
          {t.edition}: {q.edition} ·{' '}
          <a href={href} target="_blank" rel="noopener noreferrer">
            {t.sourceText}
          </a>
        </span>
        {lang === 'ar' && <div className="note">{t.translationDraft}</div>}
        <SpeakButton text={text} lang={lang} />
      </footer>
    </blockquote>
  );
}
