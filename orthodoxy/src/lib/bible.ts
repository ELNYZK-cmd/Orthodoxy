import type { Lang } from '../i18n';
import type { VerseRef } from '../data/verses';
import { loadEmbedded } from './data';

export interface BibleBook {
  slug: string;
  pos: number;
  t: 'OT' | 'NT';
  ar: string;
  en: string;
  ch: number; // عدد الإصحاحات في الطبعة العربية
  chEn: number;
}

/** إصحاحات سفر: مصفوفة إصحاحات، كل إصحاح مصفوفة نصوص آيات (الآية 1 = الفهرس 0). */
export type BookText = string[][];

const base = (import.meta.env?.BASE_URL as string | undefined) ?? '/';
const url = (p: string) => `${base}data/bible/${p}`.replace(/\/{2,}/g, '/');

let booksPromise: Promise<BibleBook[]> | null = null;
const bookCache = new Map<string, Promise<BookText>>();

export function loadBooks(): Promise<BibleBook[]> {
  booksPromise ??= loadEmbedded().then((emb) =>
    emb
      ? emb.books
      : fetch(url('books.json')).then((r) => {
          if (!r.ok) throw new Error('books.json');
          return r.json() as Promise<BibleBook[]>;
        }),
  );
  return booksPromise;
}

export function loadBook(lang: Lang, slug: string): Promise<BookText> {
  const key = `${lang}/${slug}`;
  if (!bookCache.has(key)) {
    bookCache.set(
      key,
      loadEmbedded().then((emb) => {
        if (emb) {
          const bt = emb[lang][slug];
          if (!bt) throw new Error(key);
          return bt;
        }
        return fetch(url(`${lang}/${slug}.json`)).then((r) => {
          if (!r.ok) throw new Error(key);
          return r.json() as Promise<BookText>;
        });
      }),
    );
  }
  return bookCache.get(key)!;
}

export function bookName(b: BibleBook, lang: Lang) {
  return lang === 'ar' ? b.ar : b.en;
}

export function refLabel(b: BibleBook, lang: Lang, ref: VerseRef): string {
  const v = ref.to && ref.to !== ref.from ? `${ref.from}–${ref.to}` : `${ref.from}`;
  return `${bookName(b, lang)} ${ref.chapter}:${v}`;
}

export function versesOf(book: BookText, ref: VerseRef): { n: number; text: string }[] {
  const ch = book[ref.chapter - 1];
  if (!ch) return [];
  const to = ref.to ?? ref.from;
  const out: { n: number; text: string }[] = [];
  for (let n = ref.from; n <= to; n++) if (ch[n - 1] !== undefined) out.push({ n, text: ch[n - 1] });
  return out;
}

/** تطبيع للبحث: يزيل التشكيل والتطويل ويوحّد الألف والياء والتاء المربوطة. */
export function normalize(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/[ً-ٰٟۖ-ۭـ]/g, '')
    .replace(/[ٱأإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLowerCase();
}

export interface SearchHit {
  book: BibleBook;
  chapter: number;
  verse: number;
  text: string;
}

export async function searchBible(lang: Lang, query: string, limit = 80): Promise<{ hits: SearchHit[]; total: number }> {
  const q = normalize(query.trim());
  if (q.length < 2) return { hits: [], total: 0 };
  const books = await loadBooks();
  const texts = await Promise.all(books.map((b) => loadBook(lang, b.slug)));
  const hits: SearchHit[] = [];
  let total = 0;
  texts.forEach((bt, i) => {
    bt.forEach((ch, ci) =>
      ch.forEach((txt, vi) => {
        if (normalize(txt).includes(q)) {
          total++;
          if (hits.length < limit) hits.push({ book: books[i], chapter: ci + 1, verse: vi + 1, text: txt });
        }
      }),
    );
  });
  return { hits, total };
}
