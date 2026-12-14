export interface ModuleDef {
  id: string;
  num: string;
  path: string; // بدون بادئة اللغة
  ar: string;
  en: string;
  descAr: string;
  descEn: string;
  subAr: string[];
  subEn: string[];
  phase: 2 | 3 | 4 | 5 | 7;
}

export const MODULES: ModuleDef[] = [
  { id: 'bible', num: '02', path: '/bible', ar: 'الكتاب المقدس', en: 'Holy Bible', phase: 3,
    descAr: 'أسفار العهدين، البحث بالكلمات والآيات، التفاسير، المقارنة بين الترجمات وخطط القراءة.',
    descEn: 'Books of both Testaments, verse search, commentaries, translation comparison and reading plans.',
    subAr: ['الأسفار', 'الإصحاحات', 'الآيات', 'التفاسير', 'البحث'], subEn: ['Books', 'Chapters', 'Verses', 'Commentaries', 'Search'] },
  { id: 'fathers', num: '03', path: '/fathers', ar: 'آباء الكنيسة', en: 'Church Fathers', phase: 3,
    descAr: 'كتابات الآباء وعظاتهم ورسائلهم وسيرهم، واقتباسات موثقة.',
    descEn: 'Writings, homilies, letters and lives of the Fathers, with documented quotations.',
    subAr: ['قائمة الآباء', 'سيرة الأب', 'المؤلفات', 'الاقتباسات'], subEn: ['Fathers', 'Biography', 'Works', 'Quotations'] },
  { id: 'saints', num: '04', path: '/saints', ar: 'القديسون', en: 'Saints', phase: 3,
    descAr: 'سير القديسين والسنكسار والأعياد والتصنيفات.',
    descEn: 'Lives of the saints, synaxarion, feasts and classifications.',
    subAr: ['السير', 'السنكسار', 'الأعياد', 'التصنيفات'], subEn: ['Lives', 'Synaxarion', 'Feasts', 'Categories'] },
  { id: 'calendar', num: '05', path: '/calendar', ar: 'التقويم الكنسي', en: 'Church Calendar', phase: 4,
    descAr: 'تقويم سنوي بالأعياد والأصوام والقراءات، بحسب كل تقليد وكنيسة.',
    descEn: 'Annual calendar of feasts, fasts and readings, per tradition and church.',
    subAr: ['تقويم سنوي', 'الأعياد', 'الأصوام', 'القراءات'], subEn: ['Annual calendar', 'Feasts', 'Fasts', 'Readings'] },
  { id: 'readings', num: '06', path: '/readings/today', ar: 'القراءات اليومية', en: 'Daily Readings', phase: 4,
    descAr: 'إنجيل اليوم وقراءاته وتأمل واقتباس يومي.',
    descEn: 'Daily Gospel and readings, reflection and a daily quotation.',
    subAr: ['إنجيل اليوم', 'قراءة اليوم', 'اقتباس اليوم', 'قديس اليوم'], subEn: ['Gospel', 'Readings', 'Quote', 'Saint of the day'] },
  { id: 'liturgy', num: '07', path: '/liturgy', ar: 'الليتورجيا', en: 'Liturgy', phase: 5,
    descAr: 'القداسات والألحان والأسرار والتسبحة.',
    descEn: 'Divine liturgies, hymns, mysteries and doxologies.',
    subAr: ['القداس', 'التسبحة', 'الألحان', 'الأسرار'], subEn: ['Liturgy', 'Doxology', 'Hymns', 'Mysteries'] },
  { id: 'prayers', num: '08', path: '/prayers', ar: 'الصلوات', en: 'Prayers', phase: 5,
    descAr: 'مكتبة الصلوات والأجبية بحسب التقليد.',
    descEn: 'Library of prayers and prayer books by tradition.',
    subAr: ['الصلوات', 'الأجبية'], subEn: ['Prayers', 'Prayer books'] },
  { id: 'history', num: '09', path: '/history', ar: 'التاريخ الكنسي', en: 'Church History', phase: 3,
    descAr: 'الكنيسة الأولى والمجامع المسكونية والانقسامات والكنائس عبر التاريخ.',
    descEn: 'The early Church, ecumenical councils, divisions and churches through history.',
    subAr: ['الكنيسة الأولى', 'المجامع', 'الانقسامات', 'الكنائس'], subEn: ['Early Church', 'Councils', 'Divisions', 'Churches'] },
  { id: 'theology', num: '10', path: '/theology', ar: 'العقيدة واللاهوت', en: 'Theology', phase: 3,
    descAr: 'موسوعة العقيدة واللاهوت الأرثوذكسي.',
    descEn: 'Encyclopedia of Orthodox doctrine and theology.',
    subAr: ['العقيدة', 'اللاهوت', 'المصطلحات'], subEn: ['Doctrine', 'Theology', 'Glossary'] },
  { id: 'library', num: '11', path: '/library', ar: 'المكتبة الرقمية', en: 'Digital Library', phase: 3,
    descAr: 'الكتب والمخطوطات والمقالات والدراسات اللاهوتية.',
    descEn: 'Books, manuscripts, articles and theological studies.',
    subAr: ['الكتب', 'المخطوطات', 'المقالات', 'الدراسات'], subEn: ['Books', 'Manuscripts', 'Articles', 'Studies'] },
  { id: 'icons', num: '12', path: '/icons', ar: 'الأيقونات', en: 'Icons', phase: 5,
    descAr: 'الأيقونات وتاريخها ورموزها ومدارس الفن الأيقوني.',
    descEn: 'Icons, their history, symbolism and schools of iconography.',
    subAr: ['الأيقونات', 'الرموز', 'المدارس'], subEn: ['Icons', 'Symbolism', 'Schools'] },
  { id: 'churches', num: '13', path: '/churches', ar: 'الأديرة والكنائس', en: 'Churches & Monasteries', phase: 5,
    descAr: 'الكنائس والأديرة والبطريركيات حول العالم.',
    descEn: 'Churches, monasteries and patriarchates around the world.',
    subAr: ['الكنائس', 'الأديرة', 'البطريركيات'], subEn: ['Churches', 'Monasteries', 'Patriarchates'] },
  { id: 'academy', num: '14', path: '/academy', ar: 'التعليم المسيحي', en: 'Orthodox Academy', phase: 5,
    descAr: 'مدرسة إلكترونية: مسارات ودروس واختبارات وشهادات.',
    descEn: 'Online school: tracks, lessons, quizzes and certificates.',
    subAr: ['المسارات', 'الدروس', 'الاختبارات', 'الشهادات'], subEn: ['Tracks', 'Lessons', 'Quizzes', 'Certificates'] },
  { id: 'media', num: '15', path: '/media', ar: 'الصوتيات والمرئيات', en: 'Media Center', phase: 5,
    descAr: 'عظات وترانيم وألحان ومحاضرات وأفلام وثائقية.',
    descEn: 'Sermons, hymns, chants, lectures and documentaries.',
    subAr: ['العظات', 'الألحان', 'المحاضرات', 'الوثائقيات'], subEn: ['Sermons', 'Chants', 'Lectures', 'Documentaries'] },
  { id: 'questions', num: '16', path: '/questions', ar: 'الأسئلة والأجوبة', en: 'Questions & Answers', phase: 7,
    descAr: 'أسئلة وأجوبة ودفاعيات مسيحية موثقة بالمصادر.',
    descEn: 'Sourced questions, answers and Christian apologetics.',
    subAr: ['الأسئلة', 'الدفاعيات'], subEn: ['Questions', 'Apologetics'] },
  { id: 'ai', num: '17', path: '/ai', ar: 'المساعد الذكي', en: 'Orthodox AI', phase: 7,
    descAr: 'مساعد يجيب بالرجوع إلى المصادر المعتمدة فقط، ولا ينسب كلامًا إلى الآباء دون مرجع.',
    descEn: 'An assistant that answers from approved sources only and never attributes unsourced quotes to the Fathers.',
    subAr: ['اسأل', 'المصادر'], subEn: ['Ask', 'Sources'] },
  { id: 'community', num: '18', path: '/community', ar: 'المجتمع', en: 'Community', phase: 7,
    descAr: 'نقاشات وتعليقات وتبادل للمعرفة.',
    descEn: 'Discussions, comments and knowledge sharing.',
    subAr: ['النقاشات', 'التعليقات', 'الحسابات', 'الإبلاغ'], subEn: ['Discussions', 'Comments', 'Accounts', 'Reporting'] },
];

export const findModule = (id: string) => MODULES.find((m) => m.id === id);
