// حسابات التقويم الكنسي. كلها خوارزمية (لا بيانات مُدخلة يدويًا)، ومغطاة باختبارات على تواريخ معروفة.

const DAY = 86400000;

/** الرقم اليومي المتسلسل (R.D.): 1 يناير سنة 1 ميلادية = 1. */
export function rataDie(y: number, m: number, d: number): number {
  // m من 1 إلى 12
  return Math.floor(Date.UTC(y, m - 1, d) / DAY) + 719163;
}

export function fromRataDie(rd: number): { y: number; m: number; d: number } {
  const dt = new Date((rd - 719163) * DAY);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}

export const COPTIC_MONTHS_AR = [
  'توت', 'بابة', 'هاتور', 'كيهك', 'طوبة', 'أمشير',
  'برمهات', 'برمودة', 'بشنس', 'بؤونة', 'أبيب', 'مسرى', 'النسيء',
];
export const COPTIC_MONTHS_EN = [
  'Tout', 'Babah', 'Hatour', 'Kiahk', 'Toba', 'Amshir',
  'Baramhat', 'Baramouda', 'Bashans', 'Paona', 'Epep', 'Mesra', 'Nasie',
];

const COPTIC_EPOCH_RD = 103605; // 1 توت سنة 1 للشهداء

function copticToRD(y: number, m: number, d: number): number {
  return COPTIC_EPOCH_RD - 1 + 365 * (y - 1) + Math.floor(y / 4) + 30 * (m - 1) + d;
}

export interface CopticDate { y: number; m: number; d: number }

export function gregorianToCoptic(y: number, m: number, d: number): CopticDate {
  const rd = rataDie(y, m, d);
  const cy = Math.floor((4 * (rd - COPTIC_EPOCH_RD) + 1463) / 1461);
  const cm = Math.floor((rd - copticToRD(cy, 1, 1)) / 30) + 1;
  const cd = rd + 1 - copticToRD(cy, cm, 1);
  return { y: cy, m: cm, d: cd };
}

/** الفصح الأرثوذكسي (الحساب اليولياني) كتاريخ ميلادي غريغوري. صالح للسنوات 1900–2099. */
export function orthodoxPascha(year: number): { y: number; m: number; d: number } {
  const a = year % 4;
  const b = year % 7;
  const c = year % 19;
  const dd = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - dd + 34) % 7;
  const month = Math.floor((dd + e + 114) / 31); // 3 مارس / 4 أبريل (يولياني)
  const day = ((dd + e + 114) % 31) + 1;
  const offset = Math.floor(year / 100) - Math.floor(year / 400) - 2; // 13 يومًا في القرنين 20 و21
  return fromRataDie(rataDie(year, month, day) + offset);
}

/** عيد القيامة الغربي (الحساب الغريغوري) — للمقارنة فقط. */
export function westernEaster(year: number): { y: number; m: number; d: number } {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { y: year, m: month, d: day };
}

export function addDays(date: { y: number; m: number; d: number }, n: number) {
  return fromRataDie(rataDie(date.y, date.m, date.d) + n);
}

export interface MovableFeasts {
  pascha: { y: number; m: number; d: number };
  copticLentStart: { y: number; m: number; d: number }; // الصوم الكبير القبطي: الاثنين قبل الفصح بـ55 يومًا
  cleanMonday: { y: number; m: number; d: number }; // بداية الصوم الكبير البيزنطي: قبل الفصح بـ48 يومًا
  palmSunday: { y: number; m: number; d: number };
  goodFriday: { y: number; m: number; d: number };
  ascension: { y: number; m: number; d: number };
  pentecost: { y: number; m: number; d: number };
}

export function movableFeasts(year: number): MovableFeasts {
  const pascha = orthodoxPascha(year);
  return {
    pascha,
    copticLentStart: addDays(pascha, -55),
    cleanMonday: addDays(pascha, -48),
    palmSunday: addDays(pascha, -7),
    goodFriday: addDays(pascha, -2),
    ascension: addDays(pascha, 39),
    pentecost: addDays(pascha, 49),
  };
}

export function formatGregorian(
  d: { y: number; m: number; d: number },
  lang: 'ar' | 'en',
): string {
  return new Date(Date.UTC(d.y, d.m - 1, d.d)).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', {
    timeZone: 'UTC', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
}

export function dayOfYear(y: number, m: number, d: number): number {
  return rataDie(y, m, d) - rataDie(y, 1, 1);
}
