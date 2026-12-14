import { loadEmbedded } from './data';
import type { LocalDate } from './daily';
import { daySerial } from './daily';
import { normalize } from './bible';

export type Tier = 'verified' | 'paraphrase' | 'pending';

export interface PatristicItem {
  id: number;
  k: string; // مفتاح الأب
  q: { en: string; ar: string };
  s: { ar: string; en: string }; // العمل
  r: string; // الموضع
  u: string; // رابط المصدر
  t: Tier;
  f?: string; // ملف النص المطابق في المستودع (للموثّق فقط)
}

export interface PatristicData {
  authors: Record<string, { ar: string; en: string }>;
  items: PatristicItem[];
}

export const PATRISTIC_REPO = 'https://github.com/HistoricalChristianFaith/Writings-Database';

let cached: Promise<PatristicData> | null = null;
export function loadPatristic(): Promise<PatristicData> {
  cached ??= (async () => {
    const emb = await loadEmbedded();
    if (emb) return emb.patristic;
    const base = (import.meta.env?.BASE_URL as string | undefined) ?? '/';
    const r = await fetch(`${base}data/patristic.json`.replace(/\/{2,}/g, '/'));
    if (!r.ok) throw new Error('patristic');
    return (await r.json()) as PatristicData;
  })();
  return cached;
}

export const verifiedOnly = (items: PatristicItem[]) => items.filter((i) => i.t === 'verified');

/** اقتباس اليوم: الموثّق حرفيًا فقط، بترتيب ثابت. */
export function pickPatristic(items: PatristicItem[], date: LocalDate): PatristicItem | null {
  const pool = verifiedOnly(items).sort((a, b) => a.id - b.id);
  return pool.length ? pool[daySerial(date) % pool.length] : null;
}

export function matches(i: PatristicItem, query: string): boolean {
  const n = normalize(query.trim());
  if (n.length < 2) return true;
  return normalize(`${i.q.ar} ${i.q.en} ${i.s.ar} ${i.s.en}`).includes(n);
}

export function sourceFileUrl(path: string): string {
  return `${PATRISTIC_REPO}/blob/master/${path.split('/').map(encodeURIComponent).join('/')}`;
}
