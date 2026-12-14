// مقالات تحريرية أولية. كل مقال يحمل مراجعه وحالته. لا يُنسب كلام للآباء هنا إلا بمرجع.
// الحالة: draft_review = مسودة أولية بانتظار المراجعة اللاهوتية والتاريخية قبل الاعتماد النهائي.

export type Block =
  | { t: 'h'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'verse'; ref: { book: string; chapter: number; from: number; to?: number } };

export interface Reference { text: string; url?: string }

import { LEGACY_ARTICLES } from './legacyArticles';

export interface Article {
  slug: string;
  module: string; // معرّف القسم
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  date: string;
  status: 'draft_review' | 'imported';
  refs: Reference[];
  body: Block[];
  html?: string; // مقالات الموقع القديم: HTML منظَّف من استخراجنا نحن (موثوق)
  subtitle?: string;
  num?: number;
}

const NPNF = { text: 'Philip Schaff (ed.), Nicene and Post-Nicene Fathers, Series II (1890–1900)', url: 'https://www.ccel.org/fathers.html' };
const WARE = { text: 'Timothy (Kallistos) Ware, The Orthodox Church (Penguin)' };
const KELLY = { text: 'J. N. D. Kelly, Early Christian Doctrines (A&C Black)' };

const OWN_ARTICLES: Article[] = [
  {
    slug: 'council-of-nicaea',
    module: 'history',
    titleAr: 'مجمع نيقية 325م: المجمع المسكوني الأول',
    titleEn: 'The Council of Nicaea (325): The First Ecumenical Council',
    summaryAr: 'لماذا اجتمع الأساقفة في نيقية، وماذا أعلنوا عن لاهوت الابن، ولماذا يُعدّ هذا المجمع أساسًا مشتركًا بين العائلتين الأرثوذكسيتين.',
    summaryEn: 'Why the bishops met at Nicaea, what they affirmed about the Son, and why it is common ground for both Orthodox families.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [NPNF, KELLY, WARE],
    body: [
      { t: 'p', text: 'اجتمع الأساقفة سنة 325م في مدينة نيقية (إزنيك حاليًا في تركيا) بدعوة من الإمبراطور قسطنطين. وتذكر التقاليد الكنسية عددًا يقارب 318 أسقفًا، بينما تتفاوت الأرقام في المصادر القديمة، والمتفق عليه أنهم كانوا بالمئات.' },
      { t: 'h', text: 'سبب الانعقاد' },
      { t: 'p', text: 'كان الكاهن آريوس من الإسكندرية يعلّم أن الابن مخلوق، وأنه «كان زمان لم يكن فيه». رأى الأساقفة أن هذا التعليم يمسّ جوهر الخلاص: فإن لم يكن الابن إلهًا حقًا فلا يستطيع أن يخلّص الإنسان ويؤلّهه.' },
      { t: 'h', text: 'ماذا أعلن المجمع' },
      { t: 'ul', items: [
        'أن الابن مولود من الآب غير مخلوق، وأنه «مساوٍ للآب في الجوهر» (باليونانية: هوموأوسيوس).',
        'صياغة قانون الإيمان بصورته الأولى، وقد وُسّع لاحقًا في مجمع القسطنطينية 381م فصار القانون النيقاوي القسطنطيني المستعمل اليوم.',
        'وضع عشرين قانونًا تنظيميًا، ومعالجة مسألة توحيد موعد الفصح.',
      ] },
      { t: 'h', text: 'دور الإسكندرية' },
      { t: 'p', text: 'حضر المجمع الأسقف ألكسندروس بطريرك الإسكندرية ومعه شماسه الشاب أثناسيوس، الذي صار بعد سنوات أبرز المدافعين عن قرارات المجمع.' },
      { t: 'h', text: 'أهميته اليوم' },
      { t: 'p', text: 'تعترف الكنائس الأرثوذكسية المشرقية والشرقية معًا بنيقية مجمعًا مسكونيًا أول، ولذلك يُعدّ قانون الإيمان النيقاوي أرضية إيمانية مشتركة بين العائلتين.' },
    ],
  },
  {
    slug: 'saint-athanasius',
    module: 'fathers',
    titleAr: 'القديس أثناسيوس الرسولي: حياته ودفاعه عن الإيمان',
    titleEn: 'St. Athanasius of Alexandria: Life and Defence of the Faith',
    summaryAr: 'من شماس في نيقية إلى بطريرك الإسكندرية الذي نُفي مرارًا دفاعًا عن ألوهية المسيح.',
    summaryEn: 'From a deacon at Nicaea to the Patriarch of Alexandria, exiled repeatedly for defending the divinity of Christ.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [NPNF, { text: 'Athanasius, On the Incarnation; Life of Antony; Festal Letter 39' }, KELLY],
    body: [
      { t: 'p', text: 'وُلد أثناسيوس في الإسكندرية نحو سنة 296م، وخدم شماسًا وسكرتيرًا للبطريرك ألكسندروس، ثم صار بطريرك الإسكندرية سنة 328م. وتعدّه الكنيسة القبطية الأسقف العشرين في سلسلة خلفاء مرقس.' },
      { t: 'h', text: 'النفي والثبات' },
      { t: 'p', text: 'تعرّض لخمس نفيات في سنوات مختلفة بسبب تمسكه بقرارات نيقية ورفضه مهادنة الآريوسية، وقضى في المنفى قرابة سبع عشرة سنة مجموعها. ولهذا يُلقَّب في التقليد «أثناسيوس ضد العالم».' },
      { t: 'h', text: 'أهم كتاباته' },
      { t: 'ul', items: [
        'تجسد الكلمة: شرح لماذا صار الكلمة إنسانًا (انظر مقال «التجسد»).',
        'ضد الآريوسيين: ردود لاهوتية على تعليم آريوس.',
        'سيرة القديس أنطونيوس: التي أسهمت في انتشار الرهبنة في الشرق والغرب.',
        'الرسالة الفصحية 39 (سنة 367م): أقدم قائمة معروفة بأسفار العهد الجديد السبعة والعشرين كما نعرفها.',
      ] },
      { t: 'p', text: 'تنيّح في 2 مايو 373م (7 بشنس بحسب التقويم القبطي).' },
    ],
  },
  {
    slug: 'saint-antony',
    module: 'fathers',
    titleAr: 'القديس أنطونيوس: أبو الرهبان',
    titleEn: 'St. Antony the Great: Father of Monks',
    summaryAr: 'كيف قاد نداء إنجيلي واحد شابًا مصريًا إلى البرية، وكيف شكّلت سيرته الحياة الروحية في الشرق.',
    summaryEn: 'How a single Gospel call led a young Egyptian to the desert and shaped spiritual life in the East.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [{ text: 'Athanasius, Life of Antony (NPNF II/4)', url: 'https://www.ccel.org/fathers.html' }, WARE],
    body: [
      { t: 'p', text: 'وُلد أنطونيوس نحو سنة 251م في مصر لأسرة ميسورة. وبحسب سيرته التي كتبها أثناسيوس، سمع في الكنيسة كلمات الرب للشاب الغني فأخذها موجّهة إليه شخصيًا، فوزّع ما ورثه وبدأ حياة النسك.' },
      { t: 'verse', ref: { book: 'matthew', chapter: 19, from: 21 } },
      { t: 'h', text: 'في البرية' },
      { t: 'p', text: 'تدرّج أنطونيوس في العزلة حتى استقر في الجبل الشرقي قرب البحر الأحمر، حيث يقوم اليوم دير القديس أنطونيوس. وتقول السيرة إنه عاش نحو مئة وخمس سنين وتنيّح سنة 356م تقريبًا.' },
      { t: 'h', text: 'تعليمه' },
      { t: 'p', text: 'تركّز عظته للرهبان في سيرته على الصلاة والصوم والإيمان بالرب سلاحًا ضد الأفكار الشريرة، وعلى أن الفضيلة قريبة وأن الإرادة هي ما تطلبه. وقد نُقل في السيرة اقتراحه أن يدوّن الراهب أعماله ودوافعه بأمانة كأنه سيعرضها على إخوته.' },
      { t: 'p', text: 'وتبعه باخوميوس (نحو 292–346م) الذي نظّم الحياة الرهبانية الجماعية في صعيد مصر، فاكتملت بذلك صورتا الرهبنة: الوحدة والشركة.' },
    ],
  },
  {
    slug: 'ecumenical-councils-two-families',
    module: 'history',
    titleAr: 'المجامع المسكونية: ثلاثة أم سبعة؟',
    titleEn: 'The Ecumenical Councils: Three or Seven?',
    summaryAr: 'خريطة هادئة لاختلاف العائلتين الأرثوذكسيتين حول مجمع خلقيدونية وما بعده، وما اتفقتا عليه.',
    summaryEn: 'A calm map of how the two Orthodox families differ over Chalcedon and what they hold in common.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [WARE, { text: 'John Meyendorff, Imperial Unity and Christian Divisions (SVS Press)' }, { text: 'Joint Commission of the Theological Dialogue between the Orthodox Church and the Oriental Orthodox Churches, Agreed Statements, Chambésy 1990' }],
    body: [
      { t: 'p', text: 'تقبل الأرثوذكسية الشرقية سبعة مجامع مسكونية، وتقبل الأرثوذكسية المشرقية الثلاثة الأولى فقط. ويُراد بهذا المقال التعريف بالفرق بدقة دون خلط بين التقاليد.' },
      { t: 'h', text: 'المجامع الثلاثة المشتركة' },
      { t: 'ul', items: ['نيقية 325م', 'القسطنطينية الأول 381م', 'أفسس 431م'] },
      { t: 'h', text: 'ما بعد أفسس' },
      { t: 'p', text: 'عُقد مجمع خلقيدونية سنة 451م، وأقرّ صيغة «طبيعتين» في المسيح. قبلته الكنائس الشرقية وأضافت إليه أربعة مجامع: القسطنطينية الثاني 553م، والقسطنطينية الثالث 680–681م، ونيقية الثاني 787م.' },
      { t: 'p', text: 'أما الكنائس المشرقية (القبطية والسريانية والأرمنية والإثيوبية والإريترية والهندية) فتتمسك بعبارة القديس كيرلس: «طبيعة واحدة للإله الكلمة المتجسد». وهي ترفض وصف «المونوفيزية» لأنه ينسب إليها تعليم أوطيخا الذي تدينه أيضًا.' },
      { t: 'h', text: 'الحوار اللاهوتي' },
      { t: 'p', text: 'خلصت اللجنة المشتركة للحوار بين العائلتين في بيانات شامبيزي (1989 و1990) إلى أن الإيمان بالمسيح واحد في جوهره، وأن جانبًا كبيرًا من الخلاف تعبيريّ في الألفاظ والتاريخ. غير أن الشركة الكاملة لم تُستعد بعد، وتبقى القضية قيد الدرس في الكنائس.' },
    ],
  },
  {
    slug: 'why-the-incarnation',
    module: 'theology',
    titleAr: 'التجسد: لماذا صار الكلمة إنسانًا؟',
    titleEn: 'The Incarnation: Why Did the Word Become Man?',
    summaryAr: 'مدخل إلى فكر القديس أثناسيوس في كتابه «تجسد الكلمة»: الخلق والفساد والفداء.',
    summaryEn: 'An introduction to Athanasius’ On the Incarnation: creation, corruption and redemption.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [{ text: 'Athanasius, On the Incarnation of the Word (NPNF II/4)', url: 'https://www.ccel.org/fathers.html' }, KELLY],
    body: [
      { t: 'p', text: 'يبدأ أثناسيوس من الخلق: خلق الله الإنسان على صورته بالكلمة. وحين ابتعد الإنسان عن الله دخل الفساد والموت إلى طبيعته. والسؤال: كيف تُستعاد الصورة؟' },
      { t: 'h', text: 'خطوات الحجة' },
      { t: 'ul', items: [
        'التوبة وحدها لا تمحو الفساد من الطبيعة، فالمطلوب شفاء للإنسان من الجذر.',
        'الذي خلق الإنسان بالكلمة هو وحده القادر على تجديده، فجاء الكلمة نفسه.',
        'اتخذ الكلمة جسدًا قابلًا للموت ليقدّمه بدل الجميع، فنقض الموت بقيامته.',
        'ينتهي أثناسيوس إلى أن الكلمة صار إنسانًا لكي يصير الإنسان شريكًا في الحياة الإلهية (التأله بالنعمة).',
      ] },
      { t: 'verse', ref: { book: 'john', chapter: 1, from: 14 } },
      { t: 'p', text: 'ويقول أثناسيوس في الفقرة 37 إنه بموت المسيح جاء الخلاص للجميع وفُديت الخليقة كلها (انظر الكلمة اليومية من الآباء في الصفحة الرئيسية). وتتفق التقاليد الأرثوذكسية على أهمية هذا الكتاب في فهم الفداء.' },
    ],
  },
  {
    slug: 'what-is-liturgy',
    module: 'liturgy',
    titleAr: 'ما هي الليتورجيا؟',
    titleEn: 'What Is the Liturgy?',
    summaryAr: 'معنى الكلمة، وبنية القداس بين ليتورجيا الكلمة وليتورجيا المؤمنين، وتنوع الطقوس.',
    summaryEn: 'The meaning of the word, the structure of the Eucharistic service, and the diversity of rites.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [WARE, { text: 'Alexander Schmemann, For the Life of the World (SVS Press)' }],
    body: [
      { t: 'p', text: 'كلمة «ليتورجيا» يونانية (ليتورجيا) ومعناها الحرفي «عمل الشعب» أو الخدمة العامة. وتُطلق في الكنيسة على الخدمة التي تجتمع فيها الجماعة حول الإفخارستيا.' },
      { t: 'h', text: 'بنية القداس' },
      { t: 'ul', items: [
        'ليتورجيا الكلمة: الصلوات والمزامير والقراءات من الكتاب المقدس والعظة.',
        'ليتورجيا المؤمنين: تقديم القرابين، وصلاة الأنافورا (التقدمة)، ثم التناول.',
      ] },
      { t: 'h', text: 'تنوع الطقوس' },
      { t: 'p', text: 'يشترك الأرثوذكس في هذه البنية، لكن لكل تقليد صيغه ولغاته وألحانه: الطقس الإسكندري (القبطي)، والأنطاكي السرياني الغربي، والأرمني، والإثيوبي، والبيزنطي (اليوناني والسلافي وغيرهما). وهذا من أهم أسباب إبقاء المحتوى مرتبطًا بتقليده الأصلي في منصتنا.' },
    ],
  },
  {
    slug: 'coptic-three-liturgies',
    module: 'liturgy',
    titleAr: 'القداسات الثلاثة في الكنيسة القبطية',
    titleEn: 'The Three Liturgies of the Coptic Church',
    summaryAr: 'القداس الباسيلي والغريغوري والكيرلسي، ومقارنة موجزة مع القداسات البيزنطية.',
    summaryEn: 'The Liturgies of St. Basil, St. Gregory and St. Cyril, with a brief comparison to the Byzantine liturgies.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [{ text: 'Coptic Orthodox Church liturgical books (Euchologion / Al-Khulagi)' }, WARE],
    body: [
      { t: 'p', text: 'تستعمل الكنيسة القبطية ثلاث أنافورات (صلوات تقدمة) تُنسب إلى القديسين باسيليوس الكبير وغريغوريوس النزينزي (الثيولوغوس) وكيرلس السكندري. ويُعرف القداس الكيرلسي أيضًا بقداس مرقس.' },
      { t: 'ul', items: [
        'القداس الباسيلي: الأكثر استعمالًا في أغلب أيام السنة.',
        'القداس الغريغوري: يُقام في أعياد وأوقات معينة.',
        'القداس الكيرلسي: له مكانة خاصة في التقليد الإسكندري ويُقام في مناسبات محدودة.',
      ] },
      { t: 'p', text: 'وفي التقليد البيزنطي تُقام ليتورجية القديس يوحنا ذهبي الفم في أغلب الأيام، وليتورجية القديس باسيليوس في أيام محددة، وليتورجية القرابين السابق تقديسها في الصوم الكبير.' },
    ],
  },
  {
    slug: 'great-lent',
    module: 'calendar',
    titleAr: 'الصوم الكبير: معناه وبدايته بحسب التقليد',
    titleEn: 'Great Lent: Its Meaning and Start by Tradition',
    summaryAr: 'لماذا نصوم، وكيف تختلف بداية الصوم الكبير بين التقليد القبطي والبيزنطي، مع تواريخ محسوبة.',
    summaryEn: 'Why we fast and how Great Lent begins differently in the Coptic and Byzantine traditions, with computed dates.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [WARE, { text: 'Alexander Schmemann, Great Lent (SVS Press)' }],
    body: [
      { t: 'p', text: 'الصوم في الأرثوذكسية ليس نظام طعام فحسب، بل تدريب للقلب على الصلاة والتوبة والمحبة والعطاء. وقد علّمنا الرب أن نصوم بلا رياء:' },
      { t: 'verse', ref: { book: 'matthew', chapter: 6, from: 16, to: 18 } },
      { t: 'h', text: 'اختلاف البداية' },
      { t: 'ul', items: [
        'التقليد القبطي: يبدأ الصوم الكبير يوم الاثنين قبل الفصح بـ55 يومًا، ويسبقه بأسبوعين صوم يونان (ثلاثة أيام).',
        'التقليد البيزنطي: يبدأ بـ«الاثنين النظيف» قبل الفصح بـ48 يومًا.',
      ] },
      { t: 'p', text: 'يحسب كلا التقليدين الفصح بالحساب اليولياني، ولذلك تتفق الكنائس الأرثوذكسية التقليدية غالبًا في يوم الفصح حتى حين تختلف مواعيد الأعياد الثابتة. وفي صفحة «التقويم الكنسي» تُحسب هذه التواريخ آليًا للسنة الحالية.' },
    ],
  },
  {
    slug: 'theology-of-icons',
    module: 'icons',
    titleAr: 'لاهوت الأيقونة',
    titleEn: 'The Theology of Icons',
    summaryAr: 'لماذا نكرّم الأيقونات؟ مجمع نيقية الثاني وفكر القديس يوحنا الدمشقي وأساس التجسد.',
    summaryEn: 'Why do we venerate icons? Nicaea II, St. John of Damascus and the foundation of the Incarnation.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [WARE, { text: 'St. John of Damascus, Three Treatises on the Divine Images (SVS Press)' }, { text: 'Leonid Ouspensky, Theology of the Icon (SVS Press)' }],
    body: [
      { t: 'p', text: 'الأساس اللاهوتي للأيقونة هو التجسد: إن الله غير المنظور صار منظورًا بالجسد، فصار تصويره ممكنًا بوصفه شهادة لهذا الحدث.' },
      { t: 'verse', ref: { book: 'colossians', chapter: 1, from: 15 } },
      { t: 'h', text: 'تكريم لا عبادة' },
      { t: 'p', text: 'ميّز الآباء بين العبادة المختصة بالله وحده وبين التكريم الموجَّه إلى الشخص المرسوم. وقد دافع القديس يوحنا الدمشقي (نحو 675–749م) عن هذا التمييز في زمن الصراع على الأيقونات، وأقرّ مجمع نيقية الثاني سنة 787م تكريمها.' },
      { t: 'p', text: 'تتفق الكنائس المشرقية والشرقية على استعمال الأيقونات وتكريمها، مع أن المشرقية لا تعدّ مجمع 787م مسكونيًا.' },
      { t: 'h', text: 'ملامح الأيقونة' },
      { t: 'ul', items: [
        'تُسمّى «كتابة» الأيقونة لأنها تُقرأ كالنص، وغالبًا تُرسم بالتمبرا على الخشب.',
        'الخلفية الذهبية تشير إلى نور الملكوت لا إلى مكان أرضي.',
        'تختلف أساليب المدارس (قبطية، بيزنطية، روسية، أرمنية، إثيوبية) مع وحدة الغاية.',
      ] },
      { t: 'p', text: 'ملاحظة حقوقية: لا تعرض المنصة صورًا لأيقونات حتى تُوثَّق رخصة كل صورة، وفق قواعد المشروع.' },
    ],
  },
  {
    slug: 'the-jesus-prayer',
    module: 'prayers',
    titleAr: 'صلاة يسوع',
    titleEn: 'The Jesus Prayer',
    summaryAr: 'صلاة قصيرة جذورها في الإنجيل، وتمارسها الكنيسة منذ أيام البرية.',
    summaryEn: 'A short prayer rooted in the Gospel and practised since the days of the desert.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [WARE, { text: 'The Way of a Pilgrim (various translations)' }],
    body: [
      { t: 'p', text: 'تقول الصلاة في صيغتها الشائعة: «يا رب يسوع المسيح ابن الله، ارحمني أنا الخاطئ». وتتفاوت صيغها قليلًا بين التقاليد.' },
      { t: 'h', text: 'جذورها في الإنجيل' },
      { t: 'verse', ref: { book: 'luke', chapter: 18, from: 13 } },
      { t: 'verse', ref: { book: 'mark', chapter: 10, from: 47, to: 48 } },
      { t: 'h', text: 'كيف تُمارَس' },
      { t: 'ul', items: [
        'تُكرَّر بهدوء مع انتباه القلب، دون إجهاد أو أوضاع غريبة.',
        'تُرافق العمل اليومي والمشي والانتظار.',
        'يُنصح بأن تكون الممارسة بإرشاد أب روحي، خاصة عند الإطالة.',
      ] },
    ],
  },
  {
    slug: 'two-orthodox-families',
    module: 'churches',
    titleAr: 'الأرثوذكسية المشرقية والشرقية: خريطة تعريفية',
    titleEn: 'Oriental and Eastern Orthodoxy: An Introductory Map',
    summaryAr: 'من هي الكنائس في كل عائلة، وكيف تحفظ المنصة هوية كل تقليد.',
    summaryEn: 'Which churches belong to each family and how the platform preserves each tradition’s identity.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [WARE, { text: 'Aziz S. Atiya, A History of Eastern Christianity (Methuen)' }],
    body: [
      { t: 'p', text: 'تضم الأرثوذكسية عائلتين كبيرتين في شركة داخل كل عائلة، دون شركة كاملة بين العائلتين حتى الآن. وتفصل المنصة بينهما في قاعدة البيانات عبر جداول العائلات والتقاليد والكنائس.' },
      { t: 'h', text: 'الأرثوذكسية المشرقية' },
      { t: 'p', text: 'القبطية، والسريانية، والأرمنية، والإثيوبية، والإريترية، والهندية (المالانكارا).' },
      { t: 'h', text: 'الأرثوذكسية الشرقية' },
      { t: 'p', text: 'الكنائس ذات التقليد البيزنطي، ومنها بطريركيات القسطنطينية والإسكندرية وأنطاكية وأورشليم، وكنائس روسيا وصربيا ورومانيا وبلغاريا وجورجيا وقبرص واليونان وبولندا وألبانيا وغيرها.' },
      { t: 'p', text: 'ويلزم أن تُراجع صفحة كل كنيسة معلوماتها بنفسها قبل الاعتماد، فالأحجام والتواريخ الإدارية تتغير.' },
    ],
  },
  {
    slug: 'bible-in-the-orthodox-church',
    module: 'bible',
    titleAr: 'الكتاب المقدس في الكنيسة الأرثوذكسية: الأسفار والترجمات',
    titleEn: 'The Bible in the Orthodox Church: Books and Translations',
    summaryAr: 'ما النص الموجود في المنصة، وما يختلف في أسفار الكنائس وترقيم المزامير.',
    summaryEn: 'What text the platform contains, and how Church canons and the numbering of the Psalms differ.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [WARE, { text: 'Smith–Van Dyck Arabic Bible (1865), public domain', url: 'https://ebible.org/find/details.php?id=arb-vd' }, { text: 'King James Version (1611), public domain' }],
    body: [
      { t: 'p', text: 'يتضمن موقعنا الآن ترجمتين من نصوص قديمة متاحة للعامة: ترجمة فان دايك العربية (1865) والنسخة الإنجليزية KJV. وكلاهما يحوي ستة وستين سفرًا.' },
      { t: 'h', text: 'ما الذي ينقص؟' },
      { t: 'p', text: 'تستعمل الكنائس الأرثوذكسية أسفار العهد القديم اليونانية (السبعينية) التي تتضمن كتبًا إضافية مثل طوبيا ويهوديت وحكمة سليمان ويشوع بن سيراخ وباروخ والمكابيين. ويختلف عددها بين الكنائس، وللكنيسة الإثيوبية قانون أوسع. ولن نضيف هذه الأسفار إلا من مصدر موثّق الترجمة والرخصة.' },
      { t: 'h', text: 'ترقيم المزامير' },
      { t: 'p', text: 'في السبعينية يختلف ترقيم كثير من المزامير عن الترقيم العبري، فمزمور 23 (العبري) هو 22 في السبعينية، ومزمور 51 هو 50. وقد تظهر هذه الفروق في كتب الصلاة الأرثوذكسية. والنص هنا يتبع ترقيم الترجمة المنقولة.' },
      { t: 'p', text: 'يمكنك قراءة الكتاب المقدس والبحث فيه من قسم «الكتاب المقدس».' },
    ],
  },
  {
    slug: 'praying-the-psalms',
    module: 'bible',
    titleAr: 'كيف نصلّي بالمزامير؟',
    titleEn: 'How to Pray with the Psalms',
    summaryAr: 'مكانة المزامير في صلاة الكنيسة، واقتراحات لقراءتها.',
    summaryEn: 'The place of the Psalms in the Church’s prayer, with suggestions for reading them.',
    date: '2026-12-12',
    status: 'draft_review',
    refs: [{ text: 'The Agpeya (Coptic Book of Hours)' }, WARE],
    body: [
      { t: 'p', text: 'المزامير كتاب صلاة الكنيسة الأول. فهي أساس صلوات السواعي في الأجبية القبطية، وتُتلى الأسفار كاملة على أسابيع في التقليد البيزنطي.' },
      { t: 'h', text: 'اقتراحات للبدء' },
      { t: 'ul', items: [
        'للتوبة: المزمور 51.',
        'للطمأنينة والثقة: المزمور 23 والمزمور 91.',
        'للمسير والاحتياج: المزمور 121.',
        'للتسبيح: المزامير 148–150.',
      ] },
      { t: 'p', text: 'ولا تنس أن الترقيم في كتب الصلاة قد يختلف عن الترقيم المعروض هنا (انظر مقال «الكتاب المقدس في الكنيسة الأرثوذكسية»).' },
    ],
  },
];

const IMPORTED: Article[] = LEGACY_ARTICLES.map((l) => ({
  slug: l.slug, module: l.module, titleAr: l.title, titleEn: l.title,
  summaryAr: l.summary, summaryEn: l.summary,
  date: '2026-12-13', status: 'imported' as const, refs: [], body: [],
  html: l.html, subtitle: l.subtitle, num: l.num,
}));

/** مقالاتك المستوردة أولًا، ثم المقالات التحريرية الجديدة. */
export const ARTICLES: Article[] = [...IMPORTED, ...OWN_ARTICLES];

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);
export const articlesOf = (module: string) => ARTICLES.filter((a) => a.module === module);
