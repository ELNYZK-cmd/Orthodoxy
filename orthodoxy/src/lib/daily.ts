import { FATHER_QUOTES } from '../data/quotes';
import { DAILY_VERSE_POOL } from '../data/verses';
import { dayOfYear } from './calendar';

export interface LocalDate { y: number; m: number; d: number }

export function today(now: Date = new Date()): LocalDate {
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
}

/** رقم اليوم المتسلسل (ثابت لليوم نفسه عند كل الزوار في المنطقة الزمنية ذاتها). */
export function daySerial(date: LocalDate): number {
  return date.y * 366 + dayOfYear(date.y, date.m, date.d);
}

export function pickVerseRef(date: LocalDate) {
  return DAILY_VERSE_POOL[daySerial(date) % DAILY_VERSE_POOL.length];
}

export function pickQuote(date: LocalDate) {
  return FATHER_QUOTES[daySerial(date) % FATHER_QUOTES.length];
}
