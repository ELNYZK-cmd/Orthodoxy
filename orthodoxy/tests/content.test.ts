import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { gregorianToCoptic, movableFeasts, orthodoxPascha, westernEaster } from '../src/lib/calendar';
import { normalize } from '../src/lib/bible';
import { DAILY_VERSE_POOL } from '../src/data/verses';
import { FATHER_QUOTES } from '../src/data/quotes';
import { ARTICLES } from '../src/data/articles';
import { dateParam, katamerosPath, parseGospel } from '../src/lib/katameros';
import { LEGACY_ARTICLES } from '../src/data/legacyArticles';
import { LEGACY_QUOTES } from '../src/data/legacyQuotes';
import { publicName } from '../src/lib/auth';
import { legacyHashTarget } from '../src/lib/legacy';
import { pickQuote, pickVerseRef } from '../src/lib/daily';

const read = (p: string) => JSON.parse(readFileSync(new URL(`../public/data/bible/${p}`, import.meta.url), 'utf8'));

describe('calendar', () => {
  it('Orthodox Pascha matches known dates', () => {
    expect(orthodoxPascha(2024)).toEqual({ y: 2024, m: 5, d: 5 });
    expect(orthodoxPascha(2025)).toEqual({ y: 2025, m: 4, d: 20 });
    expect(orthodoxPascha(2026)).toEqual({ y: 2026, m: 4, d: 12 });
    expect(orthodoxPascha(2027)).toEqual({ y: 2027, m: 5, d: 2 });
    expect(orthodoxPascha(2028)).toEqual({ y: 2028, m: 4, d: 16 });
  });
  it('Western Easter differs when expected', () => {
    expect(westernEaster(2026)).toEqual({ y: 2026, m: 4, d: 5 });
    expect(westernEaster(2025)).toEqual({ y: 2025, m: 4, d: 20 });
  });
  it('Lent start dates', () => {
    const f = movableFeasts(2026);
    expect(f.copticLentStart).toEqual({ y: 2026, m: 2, d: 16 });
    expect(f.cleanMonday).toEqual({ y: 2026, m: 2, d: 23 });
    expect(f.pentecost).toEqual({ y: 2026, m: 5, d: 31 });
  });
  it('Coptic date conversion', () => {
    expect(gregorianToCoptic(2026, 9, 11)).toEqual({ y: 1743, m: 1, d: 1 });
    expect(gregorianToCoptic(2026, 12, 12)).toEqual({ y: 1743, m: 4, d: 3 });
    expect(gregorianToCoptic(2027, 1, 7)).toEqual({ y: 1743, m: 4, d: 29 }); // الميلاد 29 كيهك
    expect(gregorianToCoptic(2027, 1, 19)).toEqual({ y: 1743, m: 5, d: 11 }); // الغطاس 11 طوبة
  });
});

describe('Bible data', () => {
  const books = read('books.json') as { slug: string; ch: number }[];
  it('has 66 books and complete verse counts', () => {
    expect(books).toHaveLength(66);
    let total = 0;
    for (const b of books) for (const c of read(`ar/${b.slug}.json`)) total += c.length;
    expect(total).toBe(31104);
  });
  it('every daily verse reference exists in Arabic and English', () => {
    for (const r of DAILY_VERSE_POOL) {
      for (const lang of ['ar', 'en']) {
        const book = read(`${lang}/${r.book}.json`) as string[][];
        const ch = book[r.chapter - 1];
        expect(ch, `${r.book} ${r.chapter}`).toBeTruthy();
        for (let v = r.from; v <= (r.to ?? r.from); v++) expect(ch[v - 1], `${r.book} ${r.chapter}:${v}`).toBeTruthy();
      }
    }
  });
  it('John 3:16 is intact', () => {
    expect(read('en/john.json')[2][15]).toContain('For God so loved the world');
  });
  it('Arabic search normalisation ignores diacritics', () => {
    expect(normalize('ٱللهُ')).toBe(normalize('الله'));
  });
});

describe('daily content', () => {
  it('daily picks are stable for the same date and move by day', () => {
    const a = { y: 2026, m: 12, d: 12 };
    expect(pickVerseRef(a)).toEqual(pickVerseRef({ ...a }));
    expect(pickQuote(a).id).toBe(pickQuote({ ...a }).id);
    expect(pickQuote({ y: 2026, m: 12, d: 13 }).id).not.toBe(pickQuote(a).id);
  });
  it('every Father quote is sourced and has both languages', () => {
    for (const q of FATHER_QUOTES) {
      expect(q.sourcePath && q.edition && q.locAr && q.workAr).toBeTruthy();
      expect(q.en.length).toBeGreaterThan(40);
      expect(q.ar.length).toBeGreaterThan(20);
    }
  });
  it('every verse reference inside articles exists', () => {
    for (const a of ARTICLES) for (const b of a.body) {
      if (b.t !== 'verse') continue;
      const book = read(`ar/${b.ref.book}.json`) as string[][];
      for (let v = b.ref.from; v <= (b.ref.to ?? b.ref.from); v++) expect(book[b.ref.chapter - 1]?.[v - 1], `${a.slug} ${b.ref.book}`).toBeTruthy();
    }
  });
  it('every article has references and a known module', () => {
    for (const a of ARTICLES) {
      if (a.status !== 'imported') expect(a.refs.length).toBeGreaterThan(0);
      expect(['bible','fathers','saints','calendar','readings','liturgy','prayers','history','theology','library','icons','churches','academy','media','questions','ai','community']).toContain(a.module);
    }
    expect(new Set(ARTICLES.map((a) => a.slug)).size).toBe(ARTICLES.length);
  });
});

describe('katameros parser', () => {
  // نموذج مبني على شكل DTO في مستودع katameros-api (وليس استجابة حية).
  const sample = {
    title: 'x', copticDate: '4 كيهك 1743', periodInfo: 'info',
    sections: [
      { id: 2, title: 'باكر', subSections: [{ id: 1, title: 's', readings: [{ id: 2, passages: [{ ref: 'مت 1: 1', bookTranslation: 'متى', chapter: 1, verses: [{ number: 1, text: 'matin' }] }] }] }] },
      { id: 3, title: 'القداس', subSections: [{ id: 1, title: 's', readings: [
        { id: 3, passages: [{ ref: 'رو 1', bookTranslation: 'رومية', chapter: 1, verses: [{ number: 1, text: 'pauline' }] }] },
        { id: 2, passages: [{ ref: 'يو 3: 16', bookTranslation: 'يوحنا', chapter: 3, verses: [{ number: 16, text: '<b>gospel</b>' }] }] },
      ] }] },
    ],
  };
  it('extracts only Gospel readings, liturgy first, and strips HTML', () => {
    const g = parseGospel(sample);
    expect(g.passages.map((p) => p.ref)).toEqual(['يو 3: 16', 'مت 1: 1']);
    expect(g.passages[0].verses[0].text).toBe('gospel');
    expect(g.copticDate).toBe('4 كيهك 1743');
  });
  it('tolerates empty or malformed input', () => {
    expect(parseGospel(null).passages).toEqual([]);
    expect(parseGospel({ sections: 'x' }).passages).toEqual([]);
  });
  it('formats the date as dd-MM-yyyy', () => {
    expect(dateParam({ y: 2026, m: 3, d: 5 })).toBe('05-03-2026');
    expect(katamerosPath({ y: 2026, m: 12, d: 13 })).toBe('/api/katameros/13-12-2026');
  });
});

describe('imported legacy content', () => {
  it('has all 12 articles with preserved slugs, numbers and non-trivial text', () => {
    expect(LEGACY_ARTICLES).toHaveLength(12);
    expect(LEGACY_ARTICLES.map((a) => a.num)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(LEGACY_ARTICLES.map((a) => a.slug)).toContain('12-mazmour-110');
    for (const a of LEGACY_ARTICLES) expect(a.html.length).toBeGreaterThan(1000);
    expect(ARTICLES.filter((a) => a.status === 'imported')).toHaveLength(12);
  });
  it('imported HTML contains no scripts, handlers, links, images or inline styles', () => {
    for (const a of LEGACY_ARTICLES) expect(a.html).not.toMatch(/<script|\son\w+=|javascript:|<a |<img|<iframe|style=|<span/i);
  });
  it('keeps key passages verbatim', () => {
    const lahut = LEGACY_ARTICLES.find((a) => a.slug === '2-lahut')!;
    expect(lahut.html).toContain('فإنه فيه يحلّ كل ملء اللاهوت جسديًا');
    expect(lahut.html).toContain('πᾶν τὸ πλήρωμα');
  });
  it('old #hash links redirect to the article page', () => {
    expect(legacyHashTarget('/', '#3-thaluth')).toBe('/articles/3-thaluth');
    expect(legacyHashTarget('/', '#nope')).toBeNull();
    expect(legacyHashTarget('/bible', '#3-thaluth')).toBeNull();
  });
  it('old quotes are kept separate from the verified daily quotes', () => {
    expect(LEGACY_QUOTES).toHaveLength(41);
    const verified = new Set(FATHER_QUOTES.map((q) => q.ar));
    for (const q of LEGACY_QUOTES) expect(verified.has(q.text)).toBe(false);
  });
  it('comment display names never expose an email address', () => {
    expect(publicName('someone@example.com')).toBe('someone');
    expect(publicName('اسم')).toBe('اسم');
    expect(publicName(null)).toBe('');
  });
});
