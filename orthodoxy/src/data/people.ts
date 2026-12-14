// تعريفات موجزة. كل إدخال يحمل مرجعًا عامًا وحالة مراجعة. التواريخ التقريبية تُكتب «نحو».

export interface Person {
  slug: string;
  nameAr: string;
  nameEn: string;
  years: string; // نص جاهز للعرض
  placeAr: string;
  placeEn: string;
  traditionAr: string; // أين يُكرَّم
  bioAr: string;
  bioEn: string;
  works?: string[]; // أسماء أعمال
}

export const FATHERS: Person[] = [
  { slug: 'antony', nameAr: 'القديس أنطونيوس الكبير', nameEn: 'St. Antony the Great', years: 'نحو 251–356م', placeAr: 'مصر', placeEn: 'Egypt',
    traditionAr: 'يُكرَّم في العائلتين', bioAr: 'أبو الرهبان؛ ترك العالم بعد سماعه نداء الإنجيل وعاش في البرية الشرقية. كتب سيرته القديس أثناسيوس.', bioEn: 'Father of monks; left the world after hearing the Gospel call and lived in the eastern desert. His Life was written by St. Athanasius.' },
  { slug: 'pachomius', nameAr: 'القديس باخوميوس', nameEn: 'St. Pachomius', years: 'نحو 292–346م', placeAr: 'صعيد مصر', placeEn: 'Upper Egypt',
    traditionAr: 'يُكرَّم في العائلتين', bioAr: 'أسس نظام الرهبنة الجماعية (الشركة) بقوانين ومبانٍ مشتركة.', bioEn: 'Founder of communal monasticism with shared rules and buildings.' },
  { slug: 'athanasius', nameAr: 'القديس أثناسيوس الرسولي', nameEn: 'St. Athanasius of Alexandria', years: 'نحو 296–373م', placeAr: 'الإسكندرية', placeEn: 'Alexandria',
    traditionAr: 'يُكرَّم في العائلتين', bioAr: 'بطريرك الإسكندرية، المدافع الأكبر عن قرارات نيقية. من أعماله «تجسد الكلمة» و«سيرة أنطونيوس».', bioEn: 'Patriarch of Alexandria and chief defender of Nicaea. Works include On the Incarnation and the Life of Antony.', works: ['تجسد الكلمة', 'سيرة القديس أنطونيوس', 'ضد الآريوسيين', 'الرسالة الفصحية 39'] },
  { slug: 'macarius', nameAr: 'القديس مقاريوس الكبير', nameEn: 'St. Macarius the Great', years: 'نحو 300–391م', placeAr: 'برية شيهيت (وادي النطرون)', placeEn: 'Scetis (Wadi El Natrun)',
    traditionAr: 'يُكرَّم في العائلتين', bioAr: 'أب برية شيهيت. تُنسب إليه «الأحاديث الروحية»، وينبّه الباحثون إلى أن نسبتها إليه موضع نقاش (مقاريوس المنحول).', bioEn: 'Father of the Scetis desert. The Spiritual Homilies are attributed to him, though modern scholars debate this (Pseudo-Macarius).', works: ['الأحاديث الروحية الخمسون (منسوبة)'] },
  { slug: 'basil', nameAr: 'القديس باسيليوس الكبير', nameEn: 'St. Basil the Great', years: 'نحو 330–379م', placeAr: 'قيصرية الكبادوك', placeEn: 'Caesarea in Cappadocia',
    traditionAr: 'يُكرَّم في العائلتين', bioAr: 'أسقف قيصرية ومن الآباء الكبادوك. يُنسب إليه قداس باسيليوس وكتابات عن الروح القدس والقوانين الرهبانية.', bioEn: 'Bishop of Caesarea and one of the Cappadocian Fathers. A liturgy bears his name; he wrote on the Holy Spirit and monastic rules.', works: ['عن الروح القدس', 'الهكساميرون', 'القوانين الرهبانية'] },
  { slug: 'gregory-nazianzus', nameAr: 'القديس غريغوريوس النزينزي (الثيولوغوس)', nameEn: 'St. Gregory of Nazianzus (the Theologian)', years: 'نحو 329–390م', placeAr: 'نزينزة والقسطنطينية', placeEn: 'Nazianzus and Constantinople',
    traditionAr: 'يُكرَّم في العائلتين', bioAr: 'لقّب بالثيولوغوس لعمق كتاباته في لاهوت الثالوث. ترأس كنيسة القسطنطينية فترة قصيرة وقت مجمع 381م.', bioEn: 'Called the Theologian for his depth on the Trinity; briefly led the church of Constantinople around the Council of 381.', works: ['العظات اللاهوتية'] },
  { slug: 'john-chrysostom', nameAr: 'القديس يوحنا ذهبي الفم', nameEn: 'St. John Chrysostom', years: 'نحو 347–407م', placeAr: 'أنطاكية والقسطنطينية', placeEn: 'Antioch and Constantinople',
    traditionAr: 'يُكرَّم في العائلتين', bioAr: 'واعظ مشهور بفصاحته (ذهبي الفم) وتفاسيره للكتاب المقدس، ورئيس أساقفة القسطنطينية من 398م، ومات في المنفى.', bioEn: 'Renowned preacher and biblical interpreter, archbishop of Constantinople from 398, died in exile.', works: ['عظات على إنجيل متى', 'عن الكهنوت', 'عن اتضاع الفكر'] },
  { slug: 'cyril-alexandria', nameAr: 'القديس كيرلس السكندري', nameEn: 'St. Cyril of Alexandria', years: 'نحو 376–444م', placeAr: 'الإسكندرية', placeEn: 'Alexandria',
    traditionAr: 'يُكرَّم في العائلتين', bioAr: 'بطريرك الإسكندرية من 412م، قاد الدفاع عن لقب «والدة الإله» في مجمع أفسس 431م، وصيغته «طبيعة واحدة للكلمة المتجسد» محورية للكنائس المشرقية.', bioEn: 'Patriarch of Alexandria from 412; defended the title Theotokos at Ephesus (431). His formula is central to the Oriental Orthodox churches.' },
  { slug: 'ephrem', nameAr: 'القديس أفرام السرياني', nameEn: 'St. Ephrem the Syrian', years: 'نحو 306–373م', placeAr: 'نصيبين والرها', placeEn: 'Nisibis and Edessa',
    traditionAr: 'يُكرَّم في العائلتين', bioAr: 'شماس وشاعر وملفان؛ لُقّب «قيثارة الروح» لتراتيله اللاهوتية بالسريانية.', bioEn: 'Deacon, poet and teacher, called the Harp of the Spirit for his Syriac hymns.' },
];

export const SAINTS: Person[] = [
  { slug: 'stephen', nameAr: 'القديس استفانوس رئيس الشمامسة', nameEn: 'St. Stephen the Protomartyr', years: 'القرن الأول', placeAr: 'أورشليم', placeEn: 'Jerusalem',
    traditionAr: 'مذكور في سفر الأعمال', bioAr: 'أول شهيد مسيحي بحسب سفر الأعمال (الإصحاحان 6 و7)، ويُحتفل بتذكاره في التقاليد المختلفة.', bioEn: 'The first Christian martyr according to Acts 6–7.' },
  { slug: 'john-baptist', nameAr: 'القديس يوحنا المعمدان', nameEn: 'St. John the Baptist', years: 'القرن الأول', placeAr: 'برية اليهودية', placeEn: 'Judean wilderness',
    traditionAr: 'مذكور في الأناجيل', bioAr: 'السابق الذي أعدّ الطريق للمسيح وعمّده في الأردن (متى 3). لُقّب في التقليد البيزنطي بـ«السابق».', bioEn: 'The forerunner who prepared the way and baptised Christ in the Jordan (Matthew 3).' },
  { slug: 'mark', nameAr: 'القديس مرقس الرسول', nameEn: 'St. Mark the Evangelist', years: 'القرن الأول', placeAr: 'الإسكندرية', placeEn: 'Alexandria',
    traditionAr: 'مؤسس كنيسة الإسكندرية بحسب التقليد', bioAr: 'كاتب الإنجيل الثاني؛ يحفظ التقليد القبطي والروماني القديم أنه بشّر في الإسكندرية، ويُعدّ أول أساقفتها.', bioEn: 'Author of the second Gospel; tradition holds that he evangelised Alexandria and was its first bishop.' },
  { slug: 'george', nameAr: 'القديس جاورجيوس (مار جرجس)', nameEn: 'St. George', years: 'نحو القرن 3–4', placeAr: 'فلسطين / كبادوكية', placeEn: 'Palestine / Cappadocia',
    traditionAr: 'يُكرَّم في العائلتين', bioAr: 'شهيد من زمن اضطهاد دقلديانوس بحسب التقليد. وكثير من تفاصيل سيرته مصدرها روايات متأخرة فيُقدَّم المتن بحذر.', bioEn: 'A martyr from the Diocletianic persecution according to tradition; many details come from later legends and are treated cautiously.' },
  { slug: 'antony', nameAr: 'القديس أنطونيوس', nameEn: 'St. Antony', years: 'نحو 251–356م', placeAr: 'مصر', placeEn: 'Egypt',
    traditionAr: 'يُكرَّم في العائلتين', bioAr: 'انظر قسم «آباء الكنيسة» والمقال المخصص له.', bioEn: 'See the Church Fathers section and the dedicated article.' },
];

export interface ChurchEntry {
  slug: string;
  nameAr: string;
  nameEn: string;
  family: 'oriental' | 'eastern';
  seatAr: string;
  seatEn: string;
  noteAr: string;
}

export const CHURCHES: ChurchEntry[] = [
  { slug: 'coptic', nameAr: 'الكنيسة القبطية الأرثوذكسية', nameEn: 'Coptic Orthodox Church', family: 'oriental', seatAr: 'الإسكندرية والقاهرة', seatEn: 'Alexandria / Cairo', noteAr: 'تنسب تأسيسها إلى القديس مرقس الرسول.' },
  { slug: 'ethiopian', nameAr: 'الكنيسة الإثيوبية الأرثوذكسية التوحيد', nameEn: 'Ethiopian Orthodox Tewahedo Church', family: 'oriental', seatAr: 'أديس أبابا', seatEn: 'Addis Ababa', noteAr: 'نالت الاستقلال الإداري سنة 1959م.' },
  { slug: 'eritrean', nameAr: 'الكنيسة الإريترية الأرثوذكسية التوحيد', nameEn: 'Eritrean Orthodox Tewahedo Church', family: 'oriental', seatAr: 'أسمرة', seatEn: 'Asmara', noteAr: 'نالت الاستقلال الإداري سنة 1993م.' },
  { slug: 'syriac', nameAr: 'كنيسة أنطاكية السريانية الأرثوذكسية', nameEn: 'Syriac Orthodox Church of Antioch', family: 'oriental', seatAr: 'دمشق', seatEn: 'Damascus', noteAr: 'تحفظ التراث السرياني الغربي.' },
  { slug: 'armenian', nameAr: 'الكنيسة الأرمنية الرسولية', nameEn: 'Armenian Apostolic Church', family: 'oriental', seatAr: 'إتشميادزين (وكاثوليكوسية قيليقية)', seatEn: 'Etchmiadzin (and Holy See of Cilicia)', noteAr: 'تُعدّ أرمينيا أول دولة اعتمدت المسيحية دينًا رسميًا (مطلع القرن 4).' },
  { slug: 'malankara', nameAr: 'كنيسة المالانكارا الأرثوذكسية السريانية (الهند)', nameEn: 'Malankara Orthodox Syrian Church (India)', family: 'oriental', seatAr: 'كوتايام', seatEn: 'Kottayam', noteAr: 'تنسب أصولها إلى كرازة القديس توما بحسب التقليد.' },
  { slug: 'constantinople', nameAr: 'بطريركية القسطنطينية المسكونية', nameEn: 'Ecumenical Patriarchate of Constantinople', family: 'eastern', seatAr: 'إسطنبول', seatEn: 'Istanbul', noteAr: 'لها الأولوية الشرفية بين الكنائس الشرقية.' },
  { slug: 'alexandria-greek', nameAr: 'بطريركية الإسكندرية للروم الأرثوذكس', nameEn: 'Greek Orthodox Patriarchate of Alexandria', family: 'eastern', seatAr: 'الإسكندرية', seatEn: 'Alexandria', noteAr: 'مستقلة عن الكنيسة القبطية الأرثوذكسية.' },
  { slug: 'antioch-greek', nameAr: 'بطريركية أنطاكية وسائر المشرق للروم الأرثوذكس', nameEn: 'Greek Orthodox Patriarchate of Antioch', family: 'eastern', seatAr: 'دمشق', seatEn: 'Damascus', noteAr: 'تستعمل العربية كثيرًا في ليتورجيتها.' },
  { slug: 'jerusalem', nameAr: 'بطريركية أورشليم للروم الأرثوذكس', nameEn: 'Greek Orthodox Patriarchate of Jerusalem', family: 'eastern', seatAr: 'القدس', seatEn: 'Jerusalem', noteAr: 'مسؤولة عن أماكن مقدسة عدة.' },
  { slug: 'russian', nameAr: 'الكنيسة الروسية الأرثوذكسية', nameEn: 'Russian Orthodox Church', family: 'eastern', seatAr: 'موسكو', seatEn: 'Moscow', noteAr: 'أكبر الكنائس الأرثوذكسية الشرقية عددًا.' },
  { slug: 'serbian', nameAr: 'الكنيسة الصربية الأرثوذكسية', nameEn: 'Serbian Orthodox Church', family: 'eastern', seatAr: 'بلغراد', seatEn: 'Belgrade', noteAr: '' },
  { slug: 'romanian', nameAr: 'الكنيسة الرومانية الأرثوذكسية', nameEn: 'Romanian Orthodox Church', family: 'eastern', seatAr: 'بوخارست', seatEn: 'Bucharest', noteAr: '' },
];
