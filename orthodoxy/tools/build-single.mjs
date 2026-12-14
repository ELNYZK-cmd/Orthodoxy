// يبني index.html واحدًا مستقلًا:
//   1) vite build بإعداد الملف الواحد (الشيفرة والأنماط مضمّنة)
//   2) يضغط الكتاب المقدس (عربي + إنجليزي) ومكتبة الاقتباسات بـ gzip ثم base64 ويضعها داخل الملف
// الناتج: dist-single/index.html (يعمل بالنقر المزدوج بلا خادم).
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

execSync('npx vite build --config vite.single.config.ts', { stdio: 'inherit' });

const read = (p) => JSON.parse(readFileSync(new URL(`../public/data/${p}`, import.meta.url), 'utf8'));
const books = read('bible/books.json');
const data = { books, ar: {}, en: {}, patristic: read('patristic.json') };
for (const b of books) {
  data.ar[b.slug] = read(`bible/ar/${b.slug}.json`);
  data.en[b.slug] = read(`bible/en/${b.slug}.json`);
}
const raw = Buffer.from(JSON.stringify(data), 'utf8');
const b64 = gzipSync(raw, { level: 9 }).toString('base64');

const file = new URL('../dist-single/index.html', import.meta.url);
let html = readFileSync(file, 'utf8');
if (html.includes('id="orthodoxy-data"')) throw new Error('البيانات مضمّنة مسبقًا');
html = html.replace('</body>', `<script id="orthodoxy-data" type="application/octet-stream">${b64}</script>\n</body>`);
writeFileSync(file, html);
console.log(`raw data ${(raw.length / 1e6).toFixed(1)} MB -> embedded ${(b64.length / 1e6).toFixed(2)} MB; index.html ${(html.length / 1e6).toFixed(2)} MB`);
