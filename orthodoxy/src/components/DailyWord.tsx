import { useAsync } from '../hooks/useAsync';
import { FATHER_QUOTES } from '../data/quotes';
import { daySerial, today } from '../lib/daily';
import { loadPatristic, verifiedOnly } from '../lib/patristic';
import FatherQuoteCard from './FatherQuoteCard';
import PatristicCard from './PatristicCard';

/** كلمة اليوم: من الاقتباسات الموثقة حرفيًا فقط (المنقولة بنص كامل + مكتبة المطابقة الآلية). */
export default function DailyWord() {
  const d = today();
  const { data, error } = useAsync(loadPatristic, []);

  if (error) {
    // نرجع إلى المجموعة المحلية الصغيرة الموثقة إن تعذر تحميل المكتبة
    return <FatherQuoteCard q={FATHER_QUOTES[daySerial(d) % FATHER_QUOTES.length]} />;
  }
  if (!data) return <p className="dim">…</p>;

  const pat = verifiedOnly(data.items).sort((a, b) => a.id - b.id);
  const total = pat.length + FATHER_QUOTES.length;
  const idx = daySerial(d) % total;
  if (idx < pat.length) return <PatristicCard item={pat[idx]} authors={data.authors} />;
  return <FatherQuoteCard q={FATHER_QUOTES[idx - pat.length]} />;
}
