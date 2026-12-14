# ORTHODOXY — Foundation

المنصة الأرثوذكسية العالمية للمعرفة. هذه هي المرحلة الأولى (Foundation).

## التشغيل

```bash
npm install
cp .env.example .env     # أضف VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY (العامين فقط)
npm run dev
npm test
npm run build
```

## النشر على Cloudflare Workers

1. ضع `SUPABASE_URL` و `SUPABASE_ANON_KEY` في `[vars]` داخل `wrangler.toml`.
2. أي سر (مثل `SUPABASE_SERVICE_ROLE_KEY`): `npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY`.
3. `npm run deploy`. للتراجع: `npx wrangler rollback`.

## قاعدة البيانات

طبّق `supabase/migrations/0001_foundation.sql` من SQL Editor في مشروع Supabase الحالي (لا تنشئ مشروعًا جديدًا).
الترحيل لا يحذف شيئًا ويتخطى الجداول الموجودة. بعد التطبيق امنح نفسك دور المشرف:

```sql
insert into user_roles (user_id, role) values ('<UUID-الحساب>', 'admin');
```

## الهيكل

`src/` الواجهة · `functions/` الـ Worker وواجهات API · `supabase/` الترحيلات · `tests/` الاختبارات.

## مبادئ

- لا بيانات وهمية: الأقسام الفارغة تعرض حالة فارغة صريحة.
- لا اقتباس بلا مصدر (قيد في قاعدة البيانات).
- لا مفتاح سري في كود المتصفح.
- العربية افتراضية (`/bible`)، والإنجليزية بـ `/en/bible`.

## الملف المستقل (index.html واحد)

```bash
npm run build:single      # الناتج: dist-single/index.html
```

الكتاب المقدس (عربي + إنجليزي) ومكتبة الاقتباسات مضغوطان ومضمّنان داخل الملف، فيعمل بالنقر المزدوج بلا خادم (التوجيه بالـ hash مثل `#/bible/john/3`).
يحتاج الإنترنت فقط لـ: خطوط Google، وإنجيل اليوم (katameros.app)، وتسجيل الدخول والتعليقات (Supabase).

## مكتبة الاقتباسات

`public/data/patristic.json` من ملف الاقتباسات الذي أرسلتَه، مصنّفة بعد مطابقة آلية للنص الإنجليزي بنصوص الآباء المتاحة للعامة:
موثّق حرفيًا / بتصرف (ملخص) / قيد التحقق. «كلمة اليوم» من الموثّق حرفيًا فقط.

## الحقوق

© 2026 Gergis Al-Abadati — جميع الحقوق محفوظة لتصميم المنصة وبرمجتها ومحتواها الأصلي. النصوص المنقولة (الكتاب المقدس وكتابات الآباء) ملك عام أو منسوبة إلى مصادرها.
