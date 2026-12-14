import { describe, expect, it } from 'vitest';
import { MODULES } from '../src/lib/modules';
import { dirOf, langFromPath, localePath, stripLang } from '../src/i18n';
import { ar } from '../src/i18n/ar';
import { en } from '../src/i18n/en';
import { handleApi, type Env } from '../functions/worker';

describe('modules', () => {
  it('has 17 modules besides Home (18 units total)', () => {
    expect(MODULES).toHaveLength(17);
  });
  it('has unique ids and paths', () => {
    expect(new Set(MODULES.map((m) => m.id)).size).toBe(MODULES.length);
    expect(new Set(MODULES.map((m) => m.path)).size).toBe(MODULES.length);
  });
  it('every module has Arabic and English text and sub-pages', () => {
    for (const m of MODULES) {
      expect(m.ar && m.en && m.descAr && m.descEn).toBeTruthy();
      expect(m.subAr.length).toBe(m.subEn.length);
    }
  });
});

describe('i18n routing', () => {
  it('Arabic is default and RTL', () => {
    expect(langFromPath('/bible')).toBe('ar');
    expect(dirOf('ar')).toBe('rtl');
  });
  it('English uses /en prefix and LTR', () => {
    expect(langFromPath('/en/bible')).toBe('en');
    expect(langFromPath('/english')).toBe('ar');
    expect(dirOf('en')).toBe('ltr');
  });
  it('builds and strips locale paths', () => {
    expect(localePath('ar', '/bible')).toBe('/bible');
    expect(localePath('en', '/bible')).toBe('/en/bible');
    expect(localePath('en', '/')).toBe('/en');
    expect(stripLang('/en/bible')).toBe('/bible');
    expect(stripLang('/en')).toBe('/');
    expect(stripLang('/bible')).toBe('/bible');
  });
  it('dictionaries have identical keys', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(ar).sort());
  });
});

describe('worker api', () => {
  const env = { SUPABASE_URL: '', SUPABASE_ANON_KEY: '' } as Env;
  it('health endpoint responds ok', async () => {
    const res = handleApi(new URL('https://x.test/api/health'), env)!;
    expect(res.status).toBe(200);
    expect((await res.json()) as { ok: boolean }).toMatchObject({ ok: true, supabaseConfigured: false });
  });
  it('unknown api route is 404 and non-api passes through', () => {
    expect(handleApi(new URL('https://x.test/api/nope'), env)!.status).toBe(404);
    expect(handleApi(new URL('https://x.test/bible'), env)).toBeNull();
  });
});

describe('katameros proxy route', () => {
  it('ignores non-matching paths', async () => {
    const { handleKatameros } = await import('../functions/worker');
    expect(await handleKatameros(new URL('https://x.test/api/katameros/bad'))).toBeNull();
    expect(await handleKatameros(new URL('https://x.test/bible'))).toBeNull();
  });
});

import { safeAvatar } from '../src/lib/profiles';
describe('profiles', () => {
  it('accepts only generated jpeg data urls', () => {
    expect(safeAvatar('data:image/jpeg;base64,/9j/AAA=')).not.toBeNull();
    expect(safeAvatar('javascript:alert(1)')).toBeNull();
    expect(safeAvatar('https://x/y.png')).toBeNull();
    expect(safeAvatar(null)).toBeNull();
  });
  it('profile strings exist in both languages', () => {
    for (const k of ['profileTitle', 'profileName', 'profileBio', 'profileSave']) {
      expect((ar as unknown as Record<string, string>)[k]).toBeTruthy();
      expect((en as unknown as Record<string, string>)[k]).toBeTruthy();
    }
  });
});
