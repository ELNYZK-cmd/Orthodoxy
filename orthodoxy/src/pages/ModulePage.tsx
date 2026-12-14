import { Link } from 'react-router-dom';
import DailyWord from '../components/DailyWord';
import FatherQuoteCard from '../components/FatherQuoteCard';
import VerseBlock from '../components/VerseBlock';
import { ArticleCard } from './Articles';
import { articleBySlug, articlesOf } from '../data/articles';
import { LEGACY_QUOTES } from '../data/legacyQuotes';
import { FATHER_QUOTES } from '../data/quotes';
import { CHURCHES, FATHERS, SAINTS, type Person } from '../data/people';
import type { VerseRef } from '../data/verses';
import { useLang } from '../hooks/useLang';
import type { ModuleDef } from '../lib/modules';
import { pickVerseRef, today } from '../lib/daily';

const PRAYERS: { ar: string; en: string; ref: VerseRef }[] = [
  { ar: 'الصلاة الربانية', en: 'The Lord’s Prayer', ref: { book: 'matthew', chapter: 6, from: 9, to: 13 } },
  { ar: 'مزمور التوبة (51)', en: 'Psalm of repentance (51)', ref: { book: 'psalms', chapter: 51, from: 1, to: 4 } },
  { ar: 'الراعي الصالح (23)', en: 'The Lord is my shepherd (23)', ref: { book: 'psalms', chapter: 23, from: 1, to: 6 } },
  { ar: 'في ستر العلي (91)', en: 'Under the shelter of the Most High (91)', ref: { book: 'psalms', chapter: 91, from: 1, to: 4 } },
  { ar: 'تسبحة العذراء', en: 'The Magnificat', ref: { book: 'luke', chapter: 1, from: 46, to: 55 } },
  { ar: 'تسبحة سمعان الشيخ', en: 'The Song of Simeon', ref: { book: 'luke', chapter: 2, from: 29, to: 32 } },
  { ar: 'صلاة العشار', en: 'The Publican’s prayer', ref: { book: 'luke', chapter: 18, from: 13 } },
];

const TRACKS = [
  { ar: 'مدخل إلى الإيمان الأرثوذكسي', en: 'Introduction to the Orthodox faith',
    steps: [['council-of-nicaea', 'a'], ['why-the-incarnation', 'a'], ['what-is-liturgy', 'a'], ['two-orthodox-families', 'a']] },
  { ar: 'آباء البرية والرهبنة', en: 'Desert Fathers and monasticism',
    steps: [['saint-antony', 'a'], ['saint-athanasius', 'a'], ['the-jesus-prayer', 'a']] },
  { ar: 'الصلاة والحياة الليتورجية', en: 'Prayer and liturgical life',
    steps: [['praying-the-psalms', 'a'], ['the-jesus-prayer', 'a'], ['great-lent', 'a'], ['coptic-three-liturgies', 'a']] },
];

const QA = [
  { q: 'ما الفرق بين الأرثوذكسية المشرقية والشرقية؟', qe: 'What is the difference between Oriental and Eastern Orthodoxy?',
    a: 'الفرق التاريخي الأساسي في قبول مجمع خلقيدونية (451م). والحوار الرسمي بين العائلتين انتهى إلى أن الإيمان بالمسيح واحد في جوهره.', slug: 'ecumenical-councils-two-families' },
  { q: 'لماذا نكرّم الأيقونات؟', qe: 'Why do we venerate icons?',
    a: 'لأن التجسد جعل غير المنظور منظورًا، والتكريم موجّه إلى الشخص المرسوم لا إلى المادة.', slug: 'theology-of-icons' },
  { q: 'ما هو قانون الإيمان النيقاوي؟', qe: 'What is the Nicene Creed?',
    a: 'قانون الإيمان الذي أقرّه مجمع نيقية 325م ووسّعه مجمع القسطنطينية 381م، وتتلوه الكنائس في القداس.', slug: 'council-of-nicaea' },
  { q: 'لماذا صار الكلمة إنسانًا؟', qe: 'Why did the Word become man?',
    a: 'ليجدد الإنسان ويحرره من الفساد والموت، بحسب القديس أثناسيوس.', slug: 'why-the-incarnation' },
  { q: 'كيف أبدأ الصلاة بالمزامير؟', qe: 'How do I begin praying the Psalms?',
    a: 'ابدأ بمزامير قصيرة مثل 23 و51 و91 واقرأها ببطء، وانظر المقال للتفاصيل.', slug: 'praying-the-psalms' },
  { q: 'متى يبدأ الصوم الكبير؟', qe: 'When does Great Lent begin?',
    a: 'يتبع كل تقليد حسابه، وتوجد صفحة التقويم للتواريخ المحسوبة هذا العام.', slug: 'great-lent' },
];

function PersonCards({ list }: { list: Person[] }) {
  const { lang, t } = useLang();
  return (
    <div className="grid">
      {list.map((p) => (
        <div className="card" key={p.slug}>
          <span className="num">{p.years}</span>
          <h3>{lang === 'ar' ? p.nameAr : p.nameEn}</h3>
          <p>{lang === 'ar' ? p.bioAr : p.bioEn}</p>
          <p className="dim">{lang === 'ar' ? p.placeAr : p.placeEn} · {t.traditionLabel}: {p.traditionAr}</p>
          {p.works && <p className="dim">{t.works}: {p.works.join('، ')}</p>}
        </div>
      ))}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="section"><h2>{title}</h2>{children}</section>;
}

export default function ModulePage({ module: m }: { module: ModuleDef }) {
  const { lang, t, to } = useLang();
  const ar = lang === 'ar';
  const arts = articlesOf(m.id);
  const d = today();

  return (
    <div className="container">
      <div className="page-head">
        <h1>{ar ? m.ar : m.en}</h1>
        <p>{ar ? m.descAr : m.descEn}</p>
        <div className="chips">{(ar ? m.subAr : m.subEn).map((s) => <span className="pill" key={s}>{s}</span>)}</div>
      </div>

      {m.id === 'fathers' && (
        <>
          <Section title={t.fatherOfDay}><DailyWord /></Section>
          <p><Link className="btn btn-primary" to={to('/quotes')}>{t.openQuotesLib}</Link></p>
          <Section title={ar ? 'قائمة الآباء' : 'The Fathers'}><PersonCards list={FATHERS} /></Section>
          <Section title={ar ? 'اقتباسات موثقة' : 'Documented quotations'}>
            {FATHER_QUOTES.map((q) => <FatherQuoteCard key={q.id} q={q} />)}
          </Section>
          <Section title={t.unverifiedTitle}>
            <p className="note">{t.unverifiedNote}</p>
            <details className="card">
              <summary>{LEGACY_QUOTES.length} {ar ? 'اقتباسًا' : 'quotations'}</summary>
              <ul lang="ar" dir="rtl">
                {LEGACY_QUOTES.map((q) => <li key={q.text}>«{q.text}» — {q.father} <span className="dim">({q.tag})</span></li>)}
              </ul>
            </details>
          </Section>
        </>
      )}

      {m.id === 'saints' && <Section title={ar ? 'سير موجزة' : 'Short lives'}><PersonCards list={SAINTS} /></Section>}

      {m.id === 'prayers' && (
        <Section title={ar ? 'صلوات من الكتاب المقدس' : 'Prayers from Scripture'}>
          <p className="dim">{t.scriptureOnly}</p>
          {PRAYERS.map((p) => (
            <div key={p.ref.book + p.ref.chapter + p.ref.from}>
              <h3>{ar ? p.ar : p.en}</h3>
              <VerseBlock verseRef={p.ref} />
            </div>
          ))}
        </Section>
      )}

      {m.id === 'churches' && (
        (['oriental', 'eastern'] as const).map((f) => (
          <Section key={f} title={f === 'oriental' ? t.family_oriental : t.family_eastern}>
            <div className="grid">
              {CHURCHES.filter((c) => c.family === f).map((c) => (
                <div className="card" key={c.slug}>
                  <h3>{ar ? c.nameAr : c.nameEn}</h3>
                  <p className="dim">{t.seat}: {ar ? c.seatAr : c.seatEn}</p>
                  {ar && c.noteAr && <p>{c.noteAr}</p>}
                </div>
              ))}
            </div>
          </Section>
        ))
      )}

      {m.id === 'bible' && (
        <Section title={t.verseOfDay}>
          <VerseBlock verseRef={pickVerseRef(d)} />
          <p><Link className="btn btn-primary" to={to('/bible')}>{t.fullBible}</Link></p>
        </Section>
      )}

      {m.id === 'library' && (
        <Section title={ar ? 'المصادر المتاحة' : 'Available sources'}>
          <ul>
            <li><Link to={to('/bible')}>{t.bibleTitle}</Link> — {t.bibleSources}</li>
            <li><Link to={to('/articles')}>{t.allArticles}</Link></li>
            <li><a href="https://www.ccel.org/fathers.html" target="_blank" rel="noopener noreferrer">Christian Classics Ethereal Library — Church Fathers</a></li>
            <li><a href="https://github.com/HistoricalChristianFaith/Writings-Database" target="_blank" rel="noopener noreferrer">Writings Database (public domain)</a></li>
            <li><a href="https://ebible.org/find/details.php?id=arb-vd" target="_blank" rel="noopener noreferrer">eBible — Arabic Van Dyck</a></li>
          </ul>
          <p className="dim">{ar ? 'لن نرفع كتابًا إلا بعد توثيق رخصته.' : 'We upload a book only after its licence is documented.'}</p>
        </Section>
      )}

      {m.id === 'academy' && (
        <Section title={t.academyTracks}>
          {TRACKS.map((tr) => (
            <div className="card" key={tr.ar} style={{ marginBottom: '1rem' }}>
              <h3>{ar ? tr.ar : tr.en}</h3>
              <ol>
                {tr.steps.map(([slug]) => {
                  const a = articleBySlug(slug);
                  return a ? <li key={slug}><Link to={to(`/articles/${slug}`)}>{ar ? a.titleAr : a.titleEn}</Link></li> : null;
                })}
              </ol>
            </div>
          ))}
        </Section>
      )}

      {m.id === 'media' && (
        <Section title={ar ? 'استمع' : 'Listen'}>
          <p className="dim">{ar ? 'لا نستضيف تسجيلات إلا بعد توثيق حقوقها. حاليًا يمكنك الاستماع إلى آية اليوم وكلمة الآباء بصوت المتصفح (يعتمد على أصوات جهازك).' : 'We host recordings only once their rights are documented. For now you can listen to the daily verse and the Fathers’ word using your browser’s voice (depends on your device).'}</p>
          <VerseBlock verseRef={pickVerseRef(d)} />
          <DailyWord />
        </Section>
      )}

      {m.id === 'questions' && (
        <Section title={ar ? 'أسئلة شائعة' : 'Common questions'}>
          {QA.map((x) => (
            <details key={x.slug} className="card" style={{ marginBottom: '.7rem' }}>
              <summary>{ar ? x.q : x.qe}</summary>
              <p lang="ar" dir="rtl">{x.a}</p>
              <Link to={to(`/articles/${x.slug}`)}>{t.readMore}</Link>
            </details>
          ))}
        </Section>
      )}

      {m.id === 'ai' && (
        <Section title={t.searchAll}>
          <p>{ar ? 'المساعد الذكي لم يُفعَّل بعد. وإلى حين ذلك، البحث الشامل يعمل على المصادر الموثقة فقط ولا يولّد كلامًا من عنده.' : 'The AI assistant is not enabled yet. Meanwhile the sourced search works only over documented material and never generates text.'}</p>
          <Link className="btn btn-primary" to={to('/search')}>{t.searchAll}</Link>
        </Section>
      )}

      {m.id === 'community' && (
        <Section title={ar ? 'قواعد المجتمع' : 'Community guidelines'}>
          <ul lang="ar" dir="rtl">
            <li>الاحترام المتبادل بين التقاليد الأرثوذكسية جميعها.</li>
            <li>لا اقتباس بلا مصدر.</li>
            <li>لا خلط بين تعليم كنيسة وأخرى دون توضيح.</li>
            <li>الإبلاغ عن أي إساءة ليراجعها المشرفون.</li>
          </ul>
          <p className="dim">{ar ? 'النقاشات تتطلب حسابًا وصلاحيات RLS في قاعدة البيانات، وتُفعَّل في المرحلة السابعة.' : 'Discussions need accounts and RLS, enabled in phase 7.'}</p>
        </Section>
      )}

      {arts.length > 0 && (
        <Section title={t.articlesHere}>
          <div className="grid">{arts.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        </Section>
      )}
    </div>
  );
}
