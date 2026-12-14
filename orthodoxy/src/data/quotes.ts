// مولَّد آليًا: النص الإنجليزي منسوخ حرفيًا من مستودع نصوص قديمة متاحة للعامة (انظر REPO).
// الترجمة العربية مسودة تحريرية أولية تحتاج مراجعة قبل الاعتماد النهائي.
export const WRITINGS_REPO = 'https://github.com/HistoricalChristianFaith/Writings-Database';

export interface FatherQuote {
  id: string;
  author: string; // يطابق slug في fathers.ts
  workAr: string;
  workEn: string;
  locAr: string;
  locEn: string;
  edition: string;
  sourcePath: string; // مسار الملف داخل المستودع
  en: string; // النص الأصلي بالإنجليزية (ترجمة قديمة متاحة للعامة)
  ar: string; // ترجمة عربية تحريرية — قيد المراجعة
}

export const FATHER_QUOTES: FatherQuote[] = [
  {
    "id": "antony-1",
    "author": "athanasius",
    "workAr": "سيرة القديس أنطونيوس",
    "workEn": "Life of Antony",
    "locAr": "الفصول 16–43 (عظة أنطونيوس للرهبان)",
    "locEn": "Chapters 16–43 (Antony’s discourse)",
    "edition": "Nicene and Post-Nicene Fathers, Series II, Vol. 4",
    "en": "For the Lord aforetime hath said, \"The kingdom of heaven is within you.\" Wherefore virtue hath need at our hands of willingness alone, since it is in us and is formed from us.",
    "ar": "لأن الرب قد قال من قبل: «ملكوت السماوات في داخلكم». ولذلك فإن الفضيلة لا تحتاج منا إلا إلى الإرادة، لأنها فينا وتتشكّل منا.",
    "sourcePath": "Athanasius of Alexandria/Life of Antony.html"
  },
  {
    "id": "antony-2",
    "author": "athanasius",
    "workAr": "سيرة القديس أنطونيوس",
    "workEn": "Life of Antony",
    "locAr": "الفصول 16–43 (عظة أنطونيوس للرهبان)",
    "locEn": "Chapters 16–43 (Antony’s discourse)",
    "edition": "Nicene and Post-Nicene Fathers, Series II, Vol. 4",
    "en": "And we neither ought to pray to know the future, nor to ask for it as the reward of our discipline; but our prayer should be that the Lord may be our fellow-helper for victory over the devil.",
    "ar": "ولا ينبغي لنا أن نصلّي لنعرف المستقبل، ولا أن نطلبه مكافأةً على نسكنا؛ بل لتكن صلاتنا أن يكون الرب معينًا لنا في الانتصار على إبليس.",
    "sourcePath": "Athanasius of Alexandria/Life of Antony.html"
  },
  {
    "id": "antony-3",
    "author": "athanasius",
    "workAr": "سيرة القديس أنطونيوس",
    "workEn": "Life of Antony",
    "locAr": "الفصل 55",
    "locEn": "Chapter 55",
    "edition": "Nicene and Post-Nicene Fathers, Series II, Vol. 4",
    "en": "Let us each one note and write down our actions and the impulses of our soul as though we were going to relate them to each other.",
    "ar": "فلنُدوّن كل واحد منا أعماله ودوافع نفسه، كأننا سنحكيها بعضنا لبعض.",
    "sourcePath": "Athanasius of Alexandria/Life of Antony.html"
  },
  {
    "id": "antony-4",
    "author": "athanasius",
    "workAr": "سيرة القديس أنطونيوس",
    "workEn": "Life of Antony",
    "locAr": "الفصول 16–43 (عظة أنطونيوس للرهبان)",
    "locEn": "Chapters 16–43 (Antony’s discourse)",
    "edition": "Nicene and Post-Nicene Fathers, Series II, Vol. 4",
    "en": "But we need not fear their suggestions, for by prayer, fasting, and faith in the Lord their attack immediately fails.",
    "ar": "لكننا لا نحتاج أن نخاف من إيحاءاتهم، لأن هجومهم يفشل في الحال بالصلاة والصوم والإيمان بالرب.",
    "sourcePath": "Athanasius of Alexandria/Life of Antony.html"
  },
  {
    "id": "macarius-1",
    "author": "macarius",
    "workAr": "الأحاديث الروحية الخمسون (المنسوبة للأنبا مقار)",
    "workEn": "Fifty Spiritual Homilies (attributed to Macarius)",
    "locAr": "العظة الرابعة",
    "locEn": "Homily IV",
    "edition": "trans. A. J. Mason, SPCK, 1921",
    "en": "He is looking for our will to turn to Him with a fervent impulse, to the best of our power, and for faith and zeal that springs from a good purpose; the whole success of the endeavour is His own work in us.",
    "ar": "إنه يطلب أن تتجه إرادتنا نحوه بحماس صادق على قدر طاقتنا، وأن يكون لنا إيمان وغيرة نابعان من قصد صالح؛ أما نجاح المسعى كله فهو عمله هو فينا.",
    "sourcePath": "Macarius of Egypt/Fifty Spiritual Homilies.html"
  },
  {
    "id": "macarius-2",
    "author": "macarius",
    "workAr": "الأحاديث الروحية الخمسون (المنسوبة للأنبا مقار)",
    "workEn": "Fifty Spiritual Homilies (attributed to Macarius)",
    "locAr": "العظة الخامسة",
    "locEn": "Homily V",
    "edition": "trans. A. J. Mason, SPCK, 1921",
    "en": "Let us then strive by faith and virtuous living to gain here that clothing, that when we put off the body we may not be found naked, and there be nothing in that day to glorify our flesh.",
    "ar": "فلنجاهد إذًا بالإيمان والسيرة الفاضلة لننال هنا ذلك اللباس، حتى إذا خلعنا الجسد لا نوجد عراة، ولا يبقى في ذلك اليوم ما نفتخر به بجسدنا.",
    "sourcePath": "Macarius of Egypt/Fifty Spiritual Homilies.html"
  },
  {
    "id": "macarius-3",
    "author": "macarius",
    "workAr": "الأحاديث الروحية الخمسون (المنسوبة للأنبا مقار)",
    "workEn": "Fifty Spiritual Homilies (attributed to Macarius)",
    "locAr": "العظة الثالثة عشرة",
    "locEn": "Homily XIII",
    "edition": "trans. A. J. Mason, SPCK, 1921",
    "en": "Thus the Lord, beholding our good purpose and our endurance, performs His mercy, and cleanses us from the defilement of sin, and from the eternal fire that is in us, and makes us meet for the kingdom.",
    "ar": "هكذا يرى الرب قصدنا الصالح واحتمالنا، فيصنع رحمته، ويطهرنا من دنس الخطية ومن النار الأبدية التي فينا، ويجعلنا أهلًا للملكوت.",
    "sourcePath": "Macarius of Egypt/Fifty Spiritual Homilies.html"
  },
  {
    "id": "incarnation-1",
    "author": "athanasius",
    "workAr": "تجسد الكلمة",
    "workEn": "On the Incarnation of the Word",
    "locAr": "الفقرة 37",
    "locEn": "§37",
    "edition": "Nicene and Post-Nicene Fathers, Series II, Vol. 4 (trans. A. Robertson, 1892)",
    "en": "He it is that was crucified before the sun and all creation as witnesses, and before those who put Him to death: and by His death has salvation come to all, and all creation been ransomed.",
    "ar": "هو الذي صُلب والشمس وكل الخليقة شهود، وأمام الذين أماتوه؛ وبموته جاء الخلاص للجميع، وفُديت كل الخليقة.",
    "sourcePath": "Athanasius of Alexandria/On the Incarnation of the Word.html"
  },
  {
    "id": "gregory-1",
    "author": "gregory-nazianzus",
    "workAr": "العظة 16: عن صمت أبيه بسبب وباء البَرَد",
    "workEn": "Oration 16: On His Father’s Silence",
    "locAr": "العظة 16",
    "locEn": "Oration 16",
    "edition": "Nicene and Post-Nicene Fathers, Series II, Vol. 7",
    "en": "Our repentance when we sin, is a human action, but an action which bespeaks a good man, belonging to that portion which is in the way of salvation.",
    "ar": "التوبة عندما نخطئ فعل إنساني، لكنه فعل يدل على إنسان صالح، من الفريق الذي هو في طريق الخلاص.",
    "sourcePath": "Gregory of Nazianzus/Orations/Oration 16.html"
  },
  {
    "id": "chrysostom-1",
    "author": "john-chrysostom",
    "workAr": "عن اتضاع الفكر",
    "workEn": "Concerning Lowliness of Mind",
    "locAr": "عظة واحدة",
    "locEn": "Single homily",
    "edition": "Nicene and Post-Nicene Fathers (Chrysostom)",
    "en": "For things which often we have not strength to perform successfully from our own exertions, these we shall have power to accomplish easily through prayers which are persevering.",
    "ar": "فإن أمورًا كثيرًا ما لا نقدر على إتمامها بجهدنا، سنقدر أن نتمّمها بسهولة بالصلوات المثابرة.",
    "sourcePath": "John Chrysostom/Concerning Lowliness of Mind.html"
  }
];
