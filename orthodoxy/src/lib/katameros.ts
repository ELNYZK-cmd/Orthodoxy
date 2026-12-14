// قراءات القطمارس القبطي اليومية من katameros.app (شيفرتها مفتوحة برخصة MIT):
// https://github.com/pierresaid/katameros-api
// نطلب دائمًا نص فان دايك العربي (bibleId=11) لأنه ملك عام. لا نعرض نصوص ترجمات محمية.

export const KATAMEROS_LANGUAGE_ID = 3;
export const KATAMEROS_BIBLE_ID = 11;
export const KATAMEROS_SITE = 'https://katameros.app/';
export const KATAMEROS_REPO = 'https://github.com/pierresaid/katameros-api';

export interface GospelPassage {
  section: string;
  ref: string;
  book: string;
  chapter: number;
  verses: { n: number; text: string }[];
}

export interface DayGospel {
  title: string;
  copticDate: string;
  periodInfo: string;
  passages: GospelPassage[];
}

const GOSPEL_TYPES = new Set([2, 8]); // Gospel, GospelLent
const LITURGY_SECTION = 3;

const pad = (n: number) => String(n).padStart(2, '0');
export const dateParam = (d: { y: number; m: number; d: number }) => `${pad(d.d)}-${pad(d.m)}-${d.y}`;

export function katamerosPath(d: { y: number; m: number; d: number }): string {
  return `/api/katameros/${dateParam(d)}`;
}

type Json = Record<string, unknown>;
const arr = (v: unknown): Json[] => (Array.isArray(v) ? (v as Json[]) : []);
const str = (v: unknown) => (typeof v === 'string' ? v : '');

/** يستخرج فقرات الإنجيل من استجابة القطمارس. الليتورجيا أولًا. */
export function parseGospel(raw: unknown): DayGospel {
  const root = (raw ?? {}) as Json;
  const out: (GospelPassage & { liturgy: boolean })[] = [];
  for (const sec of arr(root.sections)) {
    for (const sub of arr(sec.subSections)) {
      for (const rd of arr(sub.readings)) {
        if (!GOSPEL_TYPES.has(Number(rd.id))) continue;
        for (const p of arr(rd.passages)) {
          const verses = arr(p.verses)
            .map((v) => ({ n: Number(v.number), text: str(v.text).replace(/<[^>]+>/g, '').trim() }))
            .filter((v) => Number.isFinite(v.n) && v.text);
          if (!verses.length) continue;
          out.push({
            section: str(sec.title) || str(sub.title),
            ref: str(p.ref),
            book: str(p.bookTranslation),
            chapter: Number(p.chapter) || 0,
            verses,
            liturgy: Number(sec.id) === LITURGY_SECTION,
          });
        }
      }
    }
  }
  out.sort((a, b) => Number(b.liturgy) - Number(a.liturgy));
  return {
    title: str(root.title),
    copticDate: str(root.copticDate),
    periodInfo: str(root.periodInfo),
    passages: out.map(({ liturgy: _l, ...p }) => p),
  };
}

/** في الملف المستقل لا يوجد Worker، فنطلب الخدمة مباشرة (CORS مفتوح عندها). */
export function katamerosUrl(d: { y: number; m: number; d: number }, single: boolean): string {
  return single
    ? `https://api.katameros.app/readings/gregorian/${dateParam(d)}?languageId=${KATAMEROS_LANGUAGE_ID}&bibleId=${KATAMEROS_BIBLE_ID}`
    : katamerosPath(d);
}
