import { Link } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync';
import { useLang } from '../hooks/useLang';
import { bookName, loadBook, loadBooks, refLabel, versesOf } from '../lib/bible';
import type { VerseRef } from '../data/verses';
import SpeakButton from './SpeakButton';

/** يعرض آية/آيات من نص الكتاب المقدس الفعلي (لا نص مكتوب يدويًا). */
export default function VerseBlock({ verseRef, compact = false }: { verseRef: VerseRef; compact?: boolean }) {
  const { lang, t, to } = useLang();
  const { data, error } = useAsync(async () => {
    const [books, text] = await Promise.all([loadBooks(), loadBook(lang, verseRef.book)]);
    const book = books.find((b) => b.slug === verseRef.book)!;
    return { book, verses: versesOf(text, verseRef) };
  }, [lang, verseRef.book, verseRef.chapter, verseRef.from, verseRef.to]);

  if (error) return <p className="empty">{t.loadError}</p>;
  if (!data) return <p className="dim">…</p>;
  const label = refLabel(data.book, lang, verseRef);
  const full = data.verses.map((v) => v.text).join(' ');
  return (
    <blockquote className={`verse ${compact ? 'compact' : ''}`}>
      <p lang={lang}>{full}</p>
      <footer>
        <Link to={to(`/bible/${data.book.slug}/${verseRef.chapter}#v${verseRef.from}`)}>
          {label} ({lang === 'ar' ? 'فان دايك' : 'KJV'})
        </Link>
        <SpeakButton text={`${bookName(data.book, lang)}. ${full}`} lang={lang} />
      </footer>
    </blockquote>
  );
}
