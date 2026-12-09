/**
 * Examen Final - Seerah (Biographie Prophétique)
 *
 * Relu le 8 décembre 2026 sur les cinq modules de Sîra vérifiés. Mêmes 37
 * identifiants, catégories, niveaux et points. Coran et hadiths authentiques
 * numérotés d'abord ; un détail de Sīra admis par la majorité des savants reste,
 * avec son ouvrage, son édition, son tome et sa page (Zād al-Ma'ād, Ibn Hishām,
 * Fatḥ al-Bārī, al-Mustadrak). Retirés, car non établis : Salmān et le fossé,
 * 'Alī dans le lit, « allez, vous êtes libres », Khadīja à quarante ans, la date
 * du 12 Rabī' pour la naissance, le feu des Perses, les 100 000 pèlerins.
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Questions - Avant la Prophétie
// ============================================

const avantProphetieQuestions: ExamQuestion[] = [
  {
    id: 'seerah-avant-001',
    question: {
      fr: 'En quelle année est né le Prophète ﷺ ?',
      ar: 'في أي عام وُلد النبي ﷺ؟',
      en: 'In which year was the Prophet ﷺ born?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'année de l\'Éléphant (vers 570)', ar: 'عام الفيل (نحو سنة 570م)', en: 'The Year of the Elephant (around 570)' } },
      { id: 'b', text: { fr: '550 après J.-C.', ar: 'سنة 550م', en: '550 CE' } },
      { id: 'c', text: { fr: '600 après J.-C.', ar: 'سنة 600م', en: '600 CE' } },
      { id: 'd', text: { fr: '622 après J.-C.', ar: 'سنة 622م', en: '622 CE' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn al-Qayyim : « Il n\'y a pas de divergence : il est né au cœur de La Mecque, et sa naissance eut lieu l\'année de l\'Éléphant » (Ibn al-Qayyim, Zād al-Ma\'ād, éd. ar-Risāla, 1/74). Il est né un lundi (Muslim 1162). Cette année correspond à peu près à 570 ; le jour du mois est discuté.',
      ar: 'قال ابن القيم: لا خلاف أنه ولد ﷺ بجوف مكة، وأن مولده كان عام الفيل (زاد المعاد، ط الرسالة، 1/74)، وقال ﷺ عن يوم الاثنين: « ذَاكَ يَوْمٌ وُلِدْتُ فِيهِ » (مسلم 1162).',
      en: 'Ibn al-Qayyim: "There is no disagreement: he was born in the heart of Mecca, and his birth was in the Year of the Elephant" (Ibn al-Qayyim, Zād al-Ma\'ād, ar-Risāla ed., 1/74). He was born on a Monday (Muslim 1162). That year corresponds roughly to 570; the day of the month is disputed.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'avant-prophetie',
  },
  {
    id: 'seerah-avant-002',
    question: {
      fr: 'Qui étaient les parents du Prophète ﷺ ?',
      ar: 'من هما والدا النبي ﷺ؟',
      en: 'Who were the Prophet\'s ﷺ parents?',
    },
    options: [
      { id: 'a', text: { fr: 'Abu Talib et Fatima', ar: 'أبو طالب وفاطمة', en: 'Abu Talib and Fatima' } },
      { id: 'b', text: { fr: '\'Abdullah ibn \'Abd al-Muttalib et Amina bint Wahb', ar: 'عبد الله بن عبد المطلب وآمنة بنت وهب', en: '\'Abdullah ibn \'Abd al-Muttalib and Amina bint Wahb' } },
      { id: 'c', text: { fr: 'Hashim et Salma', ar: 'هاشم وسلمى', en: 'Hashim and Salma' } },
      { id: 'd', text: { fr: 'Abd al-Muttalib et Halima', ar: 'عبد المطلب وحليمة', en: 'Abd al-Muttalib and Halima' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Son père \'Abd Allāh mourut, selon l\'avis le plus juste, avant sa naissance ; sa mère Āmina bint Wahb mourut à al-Abwā\' avant qu\'il ait sept ans, et sur ce point il n\'y a pas de divergence ; son grand-père \'Abd al-Muṭṭalib le prit en charge, puis son oncle Abū Ṭālib (Ibn al-Qayyim, Zād al-Ma\'ād, éd. ar-Risāla, 1/75 et 1/82).',
      ar: 'توفي أبوه عبد الله ورسول الله ﷺ حمل على أصح القولين، ولا خلاف أن أمه آمنة بنت وهب ماتت بالأبواء ولم يستكمل سبع سنين، ثم كفله جده عبد المطلب ثم عمه أبو طالب (زاد المعاد، ط الرسالة، 1/75، 1/82).',
      en: 'His father \'Abd Allāh died, according to the sounder view, before his birth; his mother Āmina bint Wahb died at al-Abwā\' before he was seven, on which there is no disagreement; his grandfather \'Abd al-Muṭṭalib took charge of him, then his uncle Abū Ṭālib (Ibn al-Qayyim, Zād al-Ma\'ād, ar-Risāla ed., 1/75 and 1/82).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'avant-prophetie',
  },
  {
    id: 'seerah-avant-003',
    question: {
      fr: 'Qui était la nourrice du Prophète ﷺ dans le désert ?',
      ar: 'من هي مرضعة النبي ﷺ في البادية؟',
      en: 'Who was the Prophet\'s ﷺ wet nurse in the desert?',
    },
    options: [
      { id: 'a', text: { fr: 'Khadija', ar: 'خديجة', en: 'Khadija' } },
      { id: 'b', text: { fr: 'Umm Ayman', ar: 'أم أيمن', en: 'Umm Ayman' } },
      { id: 'c', text: { fr: 'Halima as-Sa\'diyya', ar: 'حليمة السعدية', en: 'Halima as-Sa\'diyya' } },
      { id: 'd', text: { fr: 'Fatima bint Asad', ar: 'فاطمة بنت أسد', en: 'Fatima bint Asad' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Après Thuwayba, c\'est Ḥalīma as-Sa\'diyya qui l\'allaita (Ibn al-Qayyim, Zād al-Ma\'ād, éd. ar-Risāla, 1/81). Un jour qu\'il jouait avec les garçons, Jibrīl lui ouvrit la poitrine, et les garçons coururent prévenir « sa mère », c\'est-à-dire sa nourrice (Muslim 162).',
      ar: 'أرضعته ثويبة ثم حليمة السعدية (زاد المعاد، ط الرسالة، 1/81)، وشق جبريل صدره وهو يلعب مع الغلمان، « وَجَاءَ الْغِلْمَانُ يَسْعَوْنَ إِلَى أُمِّهِ » يعني ظئره (مسلم 162).',
      en: 'After Thuwayba, it was Ḥalīma as-Sa\'diyya who nursed him (Ibn al-Qayyim, Zād al-Ma\'ād, ar-Risāla ed., 1/81). One day as he played with the boys, Jibrīl opened his chest, and the boys ran to tell "his mother", meaning his wet-nurse (Muslim 162).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'avant-prophetie',
  },
  {
    id: 'seerah-avant-004',
    question: {
      fr: 'Quel surnom avait le Prophète ﷺ avant l\'Islam ?',
      ar: 'ما لقب النبي ﷺ قبل الإسلام؟',
      en: 'What nickname did the Prophet ﷺ have before Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'Le Guerrier', ar: 'المحارب', en: 'The Warrior' } },
      { id: 'b', text: { fr: 'Le Riche', ar: 'الغني', en: 'The Rich' } },
      { id: 'c', text: { fr: 'Le Poète', ar: 'الشاعر', en: 'The Poet' } },
      { id: 'd', text: { fr: 'Al-Amīn (le Digne de confiance)', ar: 'الأمين', en: 'Al-Amīn (the Trustworthy)' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Quand les clans de Quraysh se disputèrent l\'honneur de replacer la Pierre noire, ils dirent en le voyant arriver : « Voici al-Amīn, nous l\'acceptons : c\'est Muḥammad » (Ibn Hishām, as-Sīra an-Nabawiyya, éd. as-Saqqā, 1/197). Et à aṣ-Ṣafā, ils lui dirent : « nous ne t\'avons connu que véridique » (al-Bukhārī 4770).',
      ar: 'قالت قريش لما أقبل في قصة الحجر الأسود: هذا الأمين رضينا، هذا محمد (سيرة ابن هشام، ت السقا، 1/197)، وقالوا له على الصفا: « مَا جَرَّبْنَا عَلَيْكَ إِلاَّ صِدْقًا » (البخاري 4770).',
      en: 'When the clans of Quraysh disputed the honour of putting the Black Stone back, they said on seeing him come: "Here is al-Amīn, we accept him: it is Muḥammad" (Ibn Hishām, as-Sīra an-Nabawiyya, as-Saqqā ed., 1/197). And at aṣ-Ṣafā they told him: "we have only known you to be truthful" (al-Bukhārī 4770).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'avant-prophetie',
  },
  {
    id: 'seerah-avant-005',
    question: {
      fr: 'À quel âge le Prophète ﷺ a-t-il épousé Khadija رضي الله عنها ?',
      ar: 'في أي عمر تزوج النبي ﷺ خديجة رضي الله عنها؟',
      en: 'At what age did the Prophet ﷺ marry Khadija رضي الله عنها?',
    },
    options: [
      { id: 'a', text: { fr: '25 ans', ar: '25 سنة', en: '25 years' } },
      { id: 'b', text: { fr: '20 ans', ar: '20 سنة', en: '20 years' } },
      { id: 'c', text: { fr: '30 ans', ar: '30 سنة', en: '30 years' } },
      { id: 'd', text: { fr: '40 ans', ar: '40 سنة', en: '40 years' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'À vingt-cinq ans, il partit commercer en Syrie jusqu\'à Buṣrā, puis épousa Khadīja à son retour ; d\'autres âges ont été avancés, mais celui-ci est le plus connu (Ibn al-Qayyim, Zād al-Ma\'ād, éd. ar-Risāla, 1/75-76). L\'âge de quarante ans souvent donné pour Khadīja est discuté.',
      ar: 'لما بلغ خمسا وعشرين سنة خرج إلى الشام في تجارة فوصل إلى بصرى، ثم رجع فتزوج عقب رجوعه خديجة بنت خويلد (زاد المعاد، ط الرسالة، 1/75-76).',
      en: 'At twenty-five, he went trading in Syria as far as Buṣrā, then married Khadīja on his return; other ages have been put forward, but this is the best known (Ibn al-Qayyim, Zād al-Ma\'ād, ar-Risāla ed., 1/75-76). The age of forty often given for Khadīja is disputed.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'avant-prophetie',
  },
];

// ============================================
// Questions - Révélation et Période Mecquoise
// ============================================

const periodeMecquoiseQuestions: ExamQuestion[] = [
  {
    id: 'seerah-mecque-001',
    question: {
      fr: 'À quel âge le Prophète ﷺ a-t-il reçu la première révélation ?',
      ar: 'في أي عمر نزل الوحي على النبي ﷺ أول مرة؟',
      en: 'At what age did the Prophet ﷺ receive the first revelation?',
    },
    options: [
      { id: 'a', text: { fr: '25 ans', ar: '25 سنة', en: '25 years' } },
      { id: 'b', text: { fr: '40 ans', ar: '40 سنة', en: '40 years' } },
      { id: 'c', text: { fr: '50 ans', ar: '50 سنة', en: '50 years' } },
      { id: 'd', text: { fr: '63 ans', ar: '63 سنة', en: '63 years' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Abbās : « Le Messager d\'Allah ﷺ reçut sa mission à quarante ans ; il resta à La Mecque treize ans à recevoir la révélation, puis reçut l\'ordre d\'émigrer » (al-Bukhārī 3902).',
      ar: 'قال ابن عباس: « بُعِثَ رَسُولُ اللَّهِ ﷺ لأَرْبَعِينَ سَنَةً، فَمَكَثَ بِمَكَّةَ ثَلاَثَ عَشْرَةَ سَنَةً يُوحَى إِلَيْهِ » (البخاري 3902).',
      en: 'Ibn \'Abbās: "The Messenger of Allah ﷺ received his mission at forty; he stayed in Mecca thirteen years receiving revelation, then was ordered to emigrate" (al-Bukhārī 3902).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'periode-mecquoise',
  },
  {
    id: 'seerah-mecque-002',
    question: {
      fr: 'Quels sont les premiers versets révélés ?',
      ar: 'ما أول آيات نزلت؟',
      en: 'What are the first verses revealed?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Fatiha', ar: 'الفاتحة', en: 'Al-Fatiha' } },
      { id: 'b', text: { fr: 'Ayat al-Kursi', ar: 'آية الكرسي', en: 'Ayat al-Kursi' } },
      { id: 'c', text: { fr: '"Lis ! Au nom de ton Seigneur qui a créé..." (Al-\'Alaq 1-5)', ar: '"اقرأ باسم ربك الذي خلق..." (العلق 1-5)', en: '"Recite in the name of your Lord who created..."" (Al-\'Alaq 1-5)' } },
      { id: 'd', text: { fr: 'Al-Ikhlas', ar: 'الإخلاص', en: 'Al-Ikhlas' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'L\'ange le serra trois fois en disant « Lis ! », puis : « Lis, au nom de ton Seigneur qui a créé, qui a créé l\'homme d\'une adhérence » [Al-Alaq : 1-2] (al-Bukhārī 3).',
      ar: 'قال له الملك: اقرأ، ثلاثا، ثم قال: ﴿ اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝ خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ ﴾ [العلق: 1-2] (البخاري 3).',
      en: 'The angel pressed him three times saying "Recite!", then: "Recite in the name of your Lord who created - created man from a clinging substance" [Al-Alaq : 1-2] (al-Bukhārī 3).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'periode-mecquoise',
  },
  {
    id: 'seerah-mecque-003',
    question: {
      fr: 'Combien de temps a duré la période mecquoise de la prophétie ?',
      ar: 'كم استمرت الفترة المكية من النبوة؟',
      en: 'How long did the Meccan period of prophethood last?',
    },
    options: [
      { id: 'a', text: { fr: '5 ans', ar: '5 سنوات', en: '5 years' } },
      { id: 'b', text: { fr: '10 ans', ar: '10 سنوات', en: '10 years' } },
      { id: 'c', text: { fr: '23 ans', ar: '23 سنة', en: '23 years' } },
      { id: 'd', text: { fr: '13 ans', ar: '13 سنة', en: '13 years' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn \'Abbās : « il resta à La Mecque treize ans à recevoir la révélation, puis reçut l\'ordre d\'émigrer, et émigra dix ans » (al-Bukhārī 3902).',
      ar: 'قال ابن عباس: « فَمَكَثَ بِمَكَّةَ ثَلاَثَ عَشْرَةَ سَنَةً يُوحَى إِلَيْهِ » ثم أُمر بالهجرة فهاجر عشر سنين (البخاري 3902).',
      en: 'Ibn \'Abbās: "he stayed in Mecca thirteen years receiving revelation, then was ordered to emigrate, and emigrated ten years" (al-Bukhārī 3902).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'periode-mecquoise',
  },
  {
    id: 'seerah-mecque-004',
    question: {
      fr: 'Qui fut le premier homme à accepter l\'Islam ?',
      ar: 'من أول رجل أسلم؟',
      en: 'Who was the first man to accept Islam?',
    },
    options: [
      { id: 'a', text: { fr: '\'Umar ibn al-Khattab', ar: 'عمر بن الخطاب', en: '\'Umar ibn al-Khattab' } },
      { id: 'b', text: { fr: 'Abu Bakr as-Siddiq', ar: 'أبو بكر الصديق', en: 'Abu Bakr as-Siddiq' } },
      { id: 'c', text: { fr: '\'Ali ibn Abi Talib', ar: 'علي بن أبي طالب', en: '\'Ali ibn Abi Talib' } },
      { id: 'd', text: { fr: 'Bilal ibn Rabah', ar: 'بلال بن رباح', en: 'Bilal ibn Rabah' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ammār : « J\'ai vu le Messager d\'Allah ﷺ, et il n\'y avait avec lui que cinq esclaves, deux femmes et Abū Bakr » (al-Bukhārī 3660) ; le Prophète ﷺ dit : « Vous avez dit : tu mens, et Abū Bakr a dit : il dit vrai » (al-Bukhārī 3661).',
      ar: 'قال عمار: « رَأَيْتُ رَسُولَ اللَّهِ ﷺ وَمَا مَعَهُ إِلاَّ خَمْسَةُ أَعْبُدٍ وَامْرَأَتَانِ وَأَبُو بَكْرٍ » (البخاري 3660)، وقال النبي ﷺ: قلتم كذبت، وقال أبو بكر صدق (البخاري 3661).',
      en: '\'Ammār: "I saw the Messenger of Allah ﷺ, and with him there were only five slaves, two women and Abū Bakr" (al-Bukhārī 3660); the Prophet ﷺ said: "You said: you lie, and Abū Bakr said: he speaks the truth" (al-Bukhārī 3661).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'periode-mecquoise',
  },
  {
    id: 'seerah-mecque-005',
    question: {
      fr: 'Qu\'est-ce que l\'Isra\' et le Mi\'raj ?',
      ar: 'ما هو الإسراء والمعراج؟',
      en: 'What is Isra\' and Mi\'raj?',
    },
    options: [
      { id: 'a', text: { fr: 'Le voyage nocturne à Jérusalem et l\'ascension aux cieux', ar: 'رحلة ليلية إلى القدس ثم الصعود إلى السماوات', en: 'The night journey to Jerusalem and ascension to the heavens' } },
      { id: 'b', text: { fr: 'Deux batailles', ar: 'معركتان', en: 'Two battles' } },
      { id: 'c', text: { fr: 'Deux compagnons', ar: 'صحابيان', en: 'Two companions' } },
      { id: 'd', text: { fr: 'L\'Hégire', ar: 'الهجرة', en: 'The Hijra' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Gloire et Pureté à Celui qui de nuit, fit voyager Son serviteur [Muhammad], de la Mosquée Al-Harâm à la Mosquée Al-Aqsâ » [Al-Isra : 1] ; puis l\'ascension à travers les cieux, où la prière fut prescrite (al-Bukhārī 3887).',
      ar: '﴿ سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى ﴾ [الإسراء: 1]، ثم المعراج إلى السماوات وفرض الصلاة (البخاري 3887).',
      en: '"Exalted is He who took His Servant by night from al-Masjid al-Haram to al-Masjid al-Aqsa" [Al-Isra : 1]; then the ascension through the heavens, where prayer was prescribed (al-Bukhārī 3887).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'periode-mecquoise',
  },
];

// ============================================
// Questions - Hégire et Période Médinoise
// ============================================

const periodeMedinoiseQuestions: ExamQuestion[] = [
  {
    id: 'seerah-medine-001',
    question: {
      fr: 'À partir de quel événement les Compagnons ont-ils compté les années ?',
      ar: 'من أي حدث أرّخ الصحابة السنين؟',
      en: 'From which event did the Companions count the years?',
    },
    options: [
      { id: 'a', text: { fr: 'La naissance du Prophète ﷺ', ar: 'مولد النبي ﷺ', en: 'The birth of the Prophet ﷺ' } },
      { id: 'b', text: { fr: 'L\'arrivée du Prophète ﷺ à Médine', ar: 'مقدم النبي ﷺ المدينة', en: 'The Prophet\'s ﷺ arrival in Medina' } },
      { id: 'c', text: { fr: 'Le début de la révélation', ar: 'المبعث', en: 'The beginning of revelation' } },
      { id: 'd', text: { fr: 'La conquête de La Mecque', ar: 'فتح مكة', en: 'The conquest of Mecca' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Sahl ibn Sa\'d : « Ils ne comptèrent ni à partir de la mission du Prophète ﷺ, ni à partir de sa mort ; ils ne comptèrent qu\'à partir de son arrivée à Médine » (al-Bukhārī 3934). Cette année correspond à 622 de l\'ère chrétienne.',
      ar: 'قال سهل بن سعد: « مَا عَدُّوا مِنْ مَبْعَثِ النَّبِيِّ ﷺ وَلاَ مِنْ وَفَاتِهِ، مَا عَدُّوا إِلاَّ مِنْ مَقْدَمِهِ الْمَدِينَةَ » (البخاري 3934)، وتوافق تلك السنة سنة 622م.',
      en: 'Sahl ibn Sa\'d: "They did not count from the Prophet\'s ﷺ mission, nor from his death; they counted only from his arrival in Medina" (al-Bukhārī 3934). That year corresponds to 622 CE.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'periode-medinoise',
  },
  {
    id: 'seerah-medine-002',
    question: {
      fr: 'Qui accompagnait le Prophète ﷺ dans la grotte de Thawr ?',
      ar: 'من رافق النبي ﷺ في غار ثور؟',
      en: 'Who accompanied the Prophet ﷺ in the cave of Thawr?',
    },
    options: [
      { id: 'a', text: { fr: '\'Ali ibn Abi Talib', ar: 'علي بن أبي طالب', en: '\'Ali ibn Abi Talib' } },
      { id: 'b', text: { fr: '\'Umar ibn al-Khattab', ar: 'عمر بن الخطاب', en: '\'Umar ibn al-Khattab' } },
      { id: 'c', text: { fr: 'Abu Bakr as-Siddiq', ar: 'أبو بكر الصديق', en: 'Abu Bakr as-Siddiq' } },
      { id: 'd', text: { fr: 'Personne', ar: 'لا أحد', en: 'No one' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« …deuxième de deux. Quand ils étaient dans la grotte » [At-Tawba : 40] ; le Prophète ﷺ dit à Abū Bakr : « Que penses-tu, ô Abū Bakr, de deux dont Allah est le troisième ? » (al-Bukhārī 3653).',
      ar: '﴿ ثَانِيَ اثْنَيْنِ إِذْ هُمَا فِي الْغَارِ ﴾ [التوبة: 40]، وقال النبي ﷺ: « مَا ظَنُّكَ يَا أَبَا بَكْرٍ بِاثْنَيْنِ اللَّهُ ثَالِثُهُمَا » (البخاري 3653).',
      en: '"…as one of two, when they were in the cave" [At-Tawba : 40]; the Prophet ﷺ said to Abū Bakr: "What do you think, O Abū Bakr, of two of whom Allah is the third?" (al-Bukhārī 3653).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'periode-medinoise',
  },
  {
    id: 'seerah-medine-003',
    question: {
      fr: 'Qu\'est-ce que la "Sahifa de Médine" ?',
      ar: 'ما هي صحيفة المدينة؟',
      en: 'What is the "Constitution of Medina"?',
    },
    options: [
      { id: 'a', text: { fr: 'Un livre de hadiths', ar: 'كتاب أحاديث', en: 'A book of hadiths' } },
      { id: 'b', text: { fr: 'Une lettre au roi de Perse', ar: 'رسالة لكسرى', en: 'A letter to the Persian king' } },
      { id: 'c', text: { fr: 'Le traité de Hudaybiyya', ar: 'صلح الحديبية', en: 'Treaty of Hudaybiyya' } },
      { id: 'd', text: { fr: 'Un écrit fixant, entre autres, les obligations de chaque clan pour le prix du sang', ar: 'كتاب كتب فيه على كل بطن عقوله', en: 'A document setting out, among other things, each clan\'s obligations for blood-money' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Le Prophète ﷺ « prescrivit par écrit à chaque clan ses prix du sang » (Muslim 1507) ; et la feuille de \'Alī mentionne que Médine est un sanctuaire (al-Bukhārī 3179). Le long texte d\'Ibn Hishām n\'a pas de chaîne authentique : le cours ne le retient pas.',
      ar: 'كتب النبي ﷺ على كل بطن عقوله (مسلم 1507)، وفي صحيفة علي أن المدينة حرم (البخاري 3179).',
      en: 'The Prophet ﷺ "wrote down for each clan its blood-money obligations" (Muslim 1507); and \'Alī\'s sheet mentions that Medina is a sanctuary (al-Bukhārī 3179). Ibn Hishām\'s long text has no authentic chain: the course does not retain it.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'periode-medinoise',
  },
  {
    id: 'seerah-medine-004',
    question: {
      fr: 'Qu\'est-ce que le système de Mu\'akhat (fraternité) ?',
      ar: 'ما هو نظام المؤاخاة؟',
      en: 'What is the Mu\'akhat (brotherhood) system?',
    },
    options: [
      { id: 'a', text: { fr: 'Le Prophète ﷺ a jumelé chaque Muhajir avec un Ansar comme frères', ar: 'جعل النبي ﷺ لكل مهاجر أخًا من الأنصار', en: 'The Prophet ﷺ paired each Muhajir with an Ansar as brothers' } },
      { id: 'b', text: { fr: 'Un système d\'impôt', ar: 'نظام ضرائب', en: 'A tax system' } },
      { id: 'c', text: { fr: 'Un système militaire', ar: 'نظام عسكري', en: 'A military system' } },
      { id: 'd', text: { fr: 'Les mariages entre tribus', ar: 'الزواج بين القبائل', en: 'Inter-tribal marriages' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Prophète ﷺ fit de \'Abd ar-Raḥmān ibn \'Awf et Sa\'d ibn ar-Rabī\' des frères ; Sa\'d lui offrit la moitié de ses biens, et \'Abd ar-Raḥmān répondit : « Qu\'Allah te bénisse dans ta famille et tes biens ! Où est votre marché ? » (al-Bukhārī 3780).',
      ar: 'آخى النبي ﷺ بين عبد الرحمن بن عوف وسعد بن الربيع، فقال عبد الرحمن: « بَارَكَ اللَّهُ لَكَ فِي أَهْلِكَ وَمَالِكَ، أَيْنَ سُوقُكُمْ » (البخاري 3780).',
      en: 'The Prophet ﷺ made \'Abd ar-Raḥmān ibn \'Awf and Sa\'d ibn ar-Rabī\' brothers; Sa\'d offered him half his wealth, and \'Abd ar-Raḥmān answered: "May Allah bless you in your family and your wealth! Where is your market?" (al-Bukhārī 3780).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'periode-medinoise',
  },
];

// ============================================
// Questions - Batailles
// ============================================

const bataillesQuestions: ExamQuestion[] = [
  {
    id: 'seerah-bataille-001',
    question: {
      fr: 'Quelle fut la première grande bataille de l\'Islam ?',
      ar: 'ما أول معركة كبرى في الإسلام؟',
      en: 'What was the first major battle of Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'Bataille de Uhud', ar: 'غزوة أحد', en: 'Battle of Uhud' } },
      { id: 'b', text: { fr: 'La bataille de Badr', ar: 'غزوة بدر', en: 'The battle of Badr' } },
      { id: 'c', text: { fr: 'Bataille de Khandaq', ar: 'غزوة الخندق', en: 'Battle of Khandaq' } },
      { id: 'd', text: { fr: 'Conquête de La Mecque', ar: 'فتح مكة', en: 'Conquest of Mecca' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les compagnons de Badr étaient « trois cent dix et quelques », comme les compagnons de Ṭālūt (al-Bukhārī 3957), face à mille associateurs (Muslim 1763) ; « Je vais vous aider d\'un millier d\'Anges déferlant les uns à la suite des autres » [Al-Anfal : 9].',
      ar: 'كان أصحاب بدر « بِضْعَةَ عَشَرَ وَثَلاَثَمِائَةٍ » (البخاري 3957)، والمشركون ألف (مسلم 1763)، ﴿ أَنِّي مُمِدُّكُمْ بِأَلْفٍ مِنَ الْمَلَائِكَةِ مُرْدِفِينَ ﴾ [الأنفال: 9].',
      en: 'The people of Badr were "three hundred and ten-odd", like the companions of Ṭālūt (al-Bukhārī 3957), against a thousand idolaters (Muslim 1763); "I will reinforce you with a thousand from the angels, following one another" [Al-Anfal : 9].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'batailles',
  },
  {
    id: 'seerah-bataille-002',
    question: {
      fr: 'Qu\'est-il arrivé à la bataille de Uhud (3 H) ?',
      ar: 'ماذا حدث في غزوة أحد (3 هـ)؟',
      en: 'What happened at the Battle of Uhud (3 H)?',
    },
    options: [
      { id: 'a', text: { fr: 'Victoire totale des musulmans', ar: 'انتصار كامل للمسلمين', en: 'Total Muslim victory' } },
      { id: 'b', text: { fr: 'Aucune bataille n\'a eu lieu', ar: 'لم تقع معركة', en: 'No battle occurred' } },
      { id: 'c', text: { fr: 'Victoire initiale, puis revers quand les archers quittèrent leur poste', ar: 'نصر في أوله ثم انكسار لما ترك الرماة مكانهم', en: 'Initial victory, then reversal when the archers left their post' } },
      { id: 'd', text: { fr: 'Traité de paix', ar: 'معاهدة سلام', en: 'Peace treaty' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le Prophète ﷺ avait ordonné aux archers de ne pas quitter leur poste ; voyant la déroute de l\'ennemi, la plupart descendirent pour le butin, et « ils nous atteignirent de soixante-dix » (al-Bukhārī 3039) ; Ḥamza fut tué par Waḥshī (al-Bukhārī 4072).',
      ar: 'أمر النبي ﷺ الرماة ألا يبرحوا مكانهم، فنزلوا للغنيمة، « فَأَصَابُوا مِنَّا سَبْعِينَ » (البخاري 3039)، وقُتل حمزة، قتله وحشي (البخاري 4072).',
      en: 'The Prophet ﷺ had ordered the archers not to leave their post; seeing the enemy rout, most came down for the spoils, and "they struck seventy of us" (al-Bukhārī 3039); Ḥamza was killed by Waḥshī (al-Bukhārī 4072).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'batailles',
  },
  {
    id: 'seerah-bataille-003',
    question: {
      fr: 'Que chantaient les Anṣār et les Muhājirūn en creusant le fossé, et que leur répondait le Prophète ﷺ ?',
      ar: 'ماذا كان الأنصار والمهاجرون يرتجزون وهم يحفرون الخندق، وبم كان النبي ﷺ يجيبهم؟',
      en: 'What did the Anṣār and Muhājirūn chant while digging the trench, and what did the Prophet ﷺ answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien : ils creusaient en silence', ar: 'كانوا يحفرون صامتين', en: 'Nothing: they dug in silence' } },
      { id: 'b', text: { fr: '« Nous sommes ceux qui ont prêté allégeance à Muḥammad pour le combat, tant que nous vivrons » ; « Ô Allah, la vraie vie est celle de l\'au-delà : pardonne aux Anṣār et aux Muhājirūn »', ar: 'نحن الذين بايعوا محمدا على الجهاد ما بقينا أبدا، اللهم إن العيش عيش الآخرة فاغفر للأنصار والمهاجرة', en: '"We are those who pledged allegiance to Muḥammad for jihad as long as we live"; "O Allah, the true life is the life of the Hereafter: forgive the Anṣār and the Muhājirūn"' } },
      { id: 'c', text: { fr: 'Des poèmes contre Quraysh seulement', ar: 'هجاء قريش فقط', en: 'Only poems against Quraysh' } },
      { id: 'd', text: { fr: 'Ils récitaient al-Baqara', ar: 'كانوا يقرؤون البقرة', en: 'They recited al-Baqara' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Voyant leur fatigue et leur faim, le Prophète ﷺ dit : « Ô Allah, la vraie vie est celle de l\'au-delà : pardonne aux Anṣār et aux Muhājirūn » ; ils répondirent : « Nous sommes ceux qui ont prêté allégeance à Muḥammad pour le combat, tant que nous vivrons » (al-Bukhārī 2834). Que Salmān ait proposé le fossé n\'est pas établi par une chaîne authentique.',
      ar: 'قال النبي ﷺ: « اللَّهُمَّ إِنَّ الْعَيْشَ عَيْشُ الآخِرَهْ فَاغْفِرْ لِلأَنْصَارِ وَالْمُهَاجِرَهْ »، فقالوا: « نَحْنُ الَّذِينَ بَايَعُوا مُحَمَّدًا عَلَى الْجِهَادِ مَا بَقِينَا أَبَدًا » (البخاري 2834).',
      en: 'Seeing their fatigue and hunger, the Prophet ﷺ said: "O Allah, the true life is the life of the Hereafter: forgive the Anṣār and the Muhājirūn"; they answered: "We are those who pledged allegiance to Muḥammad for jihad as long as we live" (al-Bukhārī 2834). That Salmān proposed the trench is not established by an authentic chain.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'batailles',
  },
  {
    id: 'seerah-bataille-004',
    question: {
      fr: 'En quelle année a eu lieu la conquête de La Mecque ?',
      ar: 'في أي عام كان فتح مكة؟',
      en: 'In which year did the Conquest of Mecca occur?',
    },
    options: [
      { id: 'a', text: { fr: 'An 8 de l\'Hégire', ar: 'السنة 8 هـ', en: 'Year 8 H' } },
      { id: 'b', text: { fr: 'An 6 de l\'Hégire', ar: 'السنة 6 هـ', en: 'Year 6 H' } },
      { id: 'c', text: { fr: 'An 10 de l\'Hégire', ar: 'السنة 10 هـ', en: 'Year 10 H' } },
      { id: 'd', text: { fr: 'An 2 de l\'Hégire', ar: 'السنة 2 هـ', en: 'Year 2 H' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn \'Abbās : il sortit de Médine en Ramadan avec dix mille hommes, « au bout de huit ans et demi après son arrivée à Médine », soit l\'an 8 de l\'Hégire (al-Bukhārī 4276).',
      ar: 'قال ابن عباس: خرج في رمضان من المدينة « وَمَعَهُ عَشَرَةُ آلاَفٍ » وذلك على رأس ثمان سنين ونصف من مقدمه المدينة (البخاري 4276).',
      en: 'Ibn \'Abbās: he left Medina in Ramadan with ten thousand men, "at the end of eight and a half years after his arrival in Medina", that is year 8 of the Hijra (al-Bukhārī 4276).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'batailles',
  },
  {
    id: 'seerah-bataille-005',
    question: {
      fr: 'Qu\'est-ce que le Traité de Hudaybiyya ?',
      ar: 'ما هو صلح الحديبية؟',
      en: 'What is the Treaty of Hudaybiyya?',
    },
    options: [
      { id: 'a', text: { fr: 'Un traité de guerre', ar: 'معاهدة حرب', en: 'A war treaty' } },
      { id: 'b', text: { fr: 'La conquête de La Mecque', ar: 'فتح مكة', en: 'Conquest of Mecca' } },
      { id: 'c', text: { fr: 'Un accord de paix de 10 ans avec Quraysh (6 H)', ar: 'اتفاق سلام 10 سنوات مع قريش (6 هـ)', en: 'A 10-year peace agreement with Quraysh (6 H)' } },
      { id: 'd', text: { fr: 'Un traité avec les Romains', ar: 'معاهدة مع الروم', en: 'A treaty with the Romans' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« En vérité Nous t\'avons accordé une victoire éclatante » [Al-Fath : 1] ; \'Umar demanda : « Est-ce une victoire ? » — « Oui » (Muslim 1785). Les deux parties convinrent d\'arrêter la guerre pendant dix ans (Abū Dāwūd 2766).',
      ar: '﴿ إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا ﴾ [الفتح: 1]، وسأل عمر: أوفتح هو؟ قال: نعم (مسلم 1785)، واصطلحوا « عَلَى وَضْعِ الْحَرْبِ عَشْرَ سِنِينَ » (أبو داود 2766).',
      en: '"Indeed, We have given you, [O Muhammad], a clear conquest" [Al-Fath : 1]; \'Umar asked: "Is it a victory?" — "Yes" (Muslim 1785). The two parties agreed to stop the war for ten years (Abū Dāwūd 2766).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'batailles',
  },
];

// ============================================
// Questions - Dernières Années et Décès
// ============================================

const dernieresAnneesQuestions: ExamQuestion[] = [
  {
    id: 'seerah-fin-001',
    question: {
      fr: 'Qu\'est-ce que le Hajj d\'Adieu (Hajjat al-Wada\') ?',
      ar: 'ما هي حجة الوداع؟',
      en: 'What is the Farewell Hajj (Hajjat al-Wada\')?',
    },
    options: [
      { id: 'a', text: { fr: 'Le premier Hajj de l\'Islam', ar: 'أول حج في الإسلام', en: 'The first Hajj in Islam' } },
      { id: 'b', text: { fr: 'Le seul et dernier Hajj du Prophète ﷺ en l\'an 10 H', ar: 'الحج الوحيد والأخير للنبي ﷺ سنة 10 هـ', en: 'The only and last Hajj of the Prophet ﷺ in year 10 H' } },
      { id: 'c', text: { fr: 'Un Hajj effectué par Abu Bakr', ar: 'حج قام به أبو بكر', en: 'A Hajj performed by Abu Bakr' } },
      { id: 'd', text: { fr: 'Un type de Omra', ar: 'نوع من العمرة', en: 'A type of Umrah' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Zayd ibn Arqam : après l\'Hégire, le Prophète ﷺ ne fit qu\'un seul Hajj, le Hajj d\'adieu (al-Bukhārī 4404) ; il y dit : « Prenez de moi vos rites, car je ne sais pas : peut-être ne ferai-je plus de pèlerinage après celui-ci » (Muslim 1297).',
      ar: 'قال زيد بن أرقم: حج النبي ﷺ بعد ما هاجر حجة واحدة لم يحج بعدها، حجة الوداع (البخاري 4404)، وقال: « لِتَأْخُذُوا مَنَاسِكَكُمْ فَإِنِّي لاَ أَدْرِي لَعَلِّي لاَ أَحُجُّ بَعْدَ حَجَّتِي هَذِهِ » (مسلم 1297).',
      en: 'Zayd ibn Arqam: after the Hijra, the Prophet ﷺ made only one Hajj, the Farewell Hajj (al-Bukhārī 4404); there he said: "Take your rites from me, for I do not know: perhaps I will not make pilgrimage after this one" (Muslim 1297).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'dernieres-annees',
  },
  {
    id: 'seerah-fin-002',
    question: {
      fr: 'Quel verset a été révélé lors du Hajj d\'Adieu ?',
      ar: 'أي آية نزلت في حجة الوداع؟',
      en: 'Which verse was revealed during the Farewell Hajj?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Fatiha', ar: 'الفاتحة', en: 'Al-Fatiha' } },
      { id: 'b', text: { fr: 'Ayat al-Kursi', ar: 'آية الكرسي', en: 'Ayat al-Kursi' } },
      { id: 'c', text: { fr: 'Les premiers versets révélés', ar: 'أول ما نزل', en: 'The first revealed verses' } },
      { id: 'd', text: { fr: '"Aujourd\'hui J\'ai parachevé votre religion..." (5:3)', ar: '"اليوم أكملت لكم دينكم..." (المائدة: 3)', en: '"Today I have perfected your religion..." (5:3)' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Aujourd\'hui, J\'ai parachevé pour vous votre religion, et accompli sur vous Mon bienfait » [Al-Ma\'ida : 3] ; un homme des Juifs dit à \'Umar que s\'il leur avait été révélé, ils en auraient fait un jour de fête ; \'Umar répondit : « Nous connaissons ce jour : il se tenait debout à \'Arafa, un vendredi » (al-Bukhārī 45).',
      ar: '﴿ الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي ﴾ [المائدة: 3]، قال عمر: قد عرفنا ذلك اليوم، نزلت على النبي ﷺ وهو قائم بعرفة يوم جمعة (البخاري 45).',
      en: '"This day I have perfected for you your religion and completed My favor upon you" [Al-Ma\'ida : 3]; a Jewish man told \'Umar that had it been revealed to them, they would have made it a feast day; \'Umar answered: "We know that day: he was standing at \'Arafa, on a Friday" (al-Bukhārī 45).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'dernieres-annees',
  },
  {
    id: 'seerah-fin-003',
    question: {
      fr: 'Quand le Prophète ﷺ est-il décédé ?',
      ar: 'متى توفي النبي ﷺ؟',
      en: 'When did the Prophet ﷺ die?',
    },
    options: [
      { id: 'a', text: { fr: 'Un lundi de Rabī\' al-Awwal, en l\'an 11 de l\'Hégire (632)', ar: 'يوم الاثنين من ربيع الأول سنة 11هـ (632م)', en: 'On a Monday of Rabī\' al-Awwal, in year 11 AH (632)' } },
      { id: 'b', text: { fr: 'Le 1er Muḥarram de l\'an 11', ar: 'أول المحرم سنة 11هـ', en: 'On 1 Muḥarram, year 11' } },
      { id: 'c', text: { fr: 'Le 10 Dhū al-Ḥijja de l\'an 10', ar: 'العاشر من ذي الحجة سنة 10هـ', en: 'On 10 Dhū al-Ḥijja, year 10' } },
      { id: 'd', text: { fr: 'Le 27 Ramaḍān de l\'an 11', ar: 'السابع والعشرون من رمضان سنة 11هـ', en: 'On 27 Ramaḍān, year 11' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Abū Bakr demanda à \'Ā\'isha : « Quel jour le Messager d\'Allah ﷺ est-il mort ? » — « Le lundi » (al-Bukhārī 1387) ; il mourut chez elle (al-Bukhārī 4449), en Rabī\' al-Awwal de l\'an 11. Le 12 du mois est l\'avis le plus répandu, retenu par an-Nawawī ; as-Suhaylī l\'a jugé difficile à accorder avec le calendrier, et Ibn Ḥajar retient le 2 (Fatḥ al-Bārī, éd. as-Salafiyya, 8/129-130).',
      ar: 'سأل أبو بكر عائشة: في أي يوم توفي رسول الله ﷺ؟ قالت: يوم الاثنين (البخاري 1387)، وقالت: « تُوُفِّيَ فِي بَيْتِي » (البخاري 4449)، وذلك في ربيع الأول سنة إحدى عشرة، والمشهور أنه الثاني عشر منه، واستشكله السهيلي، واعتمد ابن حجر أنه الثاني منه (فتح الباري، ط السلفية، 8/129-130).',
      en: 'Abū Bakr asked \'Ā\'isha: "On which day did the Messenger of Allah ﷺ die?" — "Monday" (al-Bukhārī 1387); he died in her house (al-Bukhārī 4449), in Rabī\' al-Awwal of year 11. The 12th of the month is the most widespread view, held by an-Nawawī; as-Suhaylī found it hard to reconcile with the calendar, and Ibn Ḥajar holds it was the 2nd (Fatḥ al-Bārī, as-Salafiyya ed., 8/129-130).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'dernieres-annees',
  },
  {
    id: 'seerah-fin-004',
    question: {
      fr: 'Quel âge avait le Prophète ﷺ à son décès ?',
      ar: 'كم كان عمر النبي ﷺ عند وفاته؟',
      en: 'How old was the Prophet ﷺ at his death?',
    },
    options: [
      { id: 'a', text: { fr: '40 ans', ar: '40 سنة', en: '40 years' } },
      { id: 'b', text: { fr: '63 ans', ar: '63 سنة', en: '63 years' } },
      { id: 'c', text: { fr: '70 ans', ar: '70 سنة', en: '70 years' } },
      { id: 'd', text: { fr: '55 ans', ar: '55 سنة', en: '55 years' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ā\'isha : le Prophète ﷺ mourut à l\'âge de soixante-trois ans (al-Bukhārī 3536) ; il reçut la mission à quarante ans, resta treize ans à La Mecque et dix à Médine (al-Bukhārī 3902).',
      ar: 'قالت عائشة: توفي النبي ﷺ وهو ابن ثلاث وستين (البخاري 3536)، وبعث لأربعين، ومكث بمكة ثلاث عشرة وبالمدينة عشرا (البخاري 3902).',
      en: '\'Ā\'isha: the Prophet ﷺ died at the age of sixty-three (al-Bukhārī 3536); he received the mission at forty, stayed thirteen years in Mecca and ten in Medina (al-Bukhārī 3902).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'dernieres-annees',
  },
];

// ============================================
// Questions - Isra' et Mi'raj (NOUVEAU)
// ============================================

const israMirajQuestions: ExamQuestion[] = [
  {
    id: 'seerah-isra-001',
    question: {
      fr: 'Qu\'est-ce que al-Buraq ?',
      ar: 'ما هو البُراق؟',
      en: 'What is al-Buraq?',
    },
    options: [
      { id: 'a', text: { fr: 'La monture céleste qui transporta le Prophète ﷺ lors de l\'Isra\'', ar: 'الدابة السماوية التي حملت النبي ﷺ في الإسراء', en: 'The celestial mount that carried the Prophet ﷺ during Isra\'' } },
      { id: 'b', text: { fr: 'Un ange', ar: 'ملك', en: 'An angel' } },
      { id: 'c', text: { fr: 'Une étoile', ar: 'نجم', en: 'A star' } },
      { id: 'd', text: { fr: 'Un compagnon', ar: 'صحابي', en: 'A companion' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« On m\'amena une monture blanche, plus petite qu\'un mulet et plus grande qu\'un âne » (al-Bukhārī 3207, 3887) ; « Gloire et Pureté à Celui qui de nuit, fit voyager Son serviteur » [Al-Isra : 1].',
      ar: 'قال النبي ﷺ: وأُتيت بدابة أبيض دون البغل وفوق الحمار (البخاري 3207، 3887)، ﴿ سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا ﴾ [الإسراء: 1].',
      en: '"I was brought a white mount, smaller than a mule and larger than a donkey" (al-Bukhārī 3207, 3887); "Exalted is He who took His Servant by night" [Al-Isra : 1].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'isra-miraj',
  },
  {
    id: 'seerah-isra-002',
    question: {
      fr: 'Quelle obligation fut prescrite lors du Mi\'raj ?',
      ar: 'ما الفريضة التي فُرضت في المعراج؟',
      en: 'Which obligation was prescribed during Mi\'raj?',
    },
    options: [
      { id: 'a', text: { fr: 'Le jeûne', ar: 'الصيام', en: 'Fasting' } },
      { id: 'b', text: { fr: 'La Zakat', ar: 'الزكاة', en: 'Zakat' } },
      { id: 'c', text: { fr: 'Les 5 prières quotidiennes', ar: 'الصلوات الخمس', en: 'The 5 daily prayers' } },
      { id: 'd', text: { fr: 'Le Hajj', ar: 'الحج', en: 'Hajj' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Allah prescrivit cinquante prières ; sur le conseil de Moïse, le Prophète ﷺ revint demander l\'allègement, jusqu\'à cinq : « Elles sont cinq, et elles valent cinquante » (al-Bukhārī 349).',
      ar: 'فرض الله خمسين صلاة، فراجع النبي ﷺ ربه بإشارة موسى حتى قال: « هِيَ خَمْسٌ وَهْىَ خَمْسُونَ » (البخاري 349).',
      en: 'Allah prescribed fifty prayers; on Moses\' advice, the Prophet ﷺ went back to ask for a reduction, down to five: "They are five, and they are fifty" (al-Bukhārī 349).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'isra-miraj',
  },
  {
    id: 'seerah-isra-003',
    question: {
      fr: 'Qui confirma la véracité du Prophète ﷺ après l\'Isra\' et Mi\'raj ?',
      ar: 'من صدّق النبي ﷺ بعد الإسراء والمعراج؟',
      en: 'Who confirmed the Prophet\'s ﷺ truthfulness after Isra\' and Mi\'raj?',
    },
    options: [
      { id: 'a', text: { fr: 'Abu Bakr (d\'où son surnom as-Siddiq)', ar: 'أبو بكر (ومنه لقب الصديق)', en: 'Abu Bakr (hence his title as-Siddiq)' } },
      { id: 'b', text: { fr: 'Abu Jahl', ar: 'أبو جهل', en: 'Abu Jahl' } },
      { id: 'c', text: { fr: 'Abu Lahab', ar: 'أبو لهب', en: 'Abu Lahab' } },
      { id: 'd', text: { fr: 'Al-Walid ibn al-Mughira', ar: 'الوليد بن المغيرة', en: 'Al-Walid ibn al-Mughira' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '\'Ā\'isha : au matin du voyage nocturne, des gens allèrent dire à Abū Bakr que son compagnon prétendait avoir été transporté de nuit à Jérusalem ; il répondit : « S\'il l\'a dit, il a dit vrai… Je le crois pour plus lointain que cela » ; c\'est pourquoi on l\'appela aṣ-Ṣiddīq (al-Ḥākim, al-Mustadrak, éd. Dār al-Kutub al-\'Ilmiyya, 3/65, n° 4407, chaîne authentique selon al-Ḥākim et adh-Dhahabī). Le Prophète ﷺ l\'appela lui-même « ṣiddīq » (al-Bukhārī 3675).',
      ar: 'قال أبو بكر: لئن كان قال ذلك لقد صدق، إني لأصدقه فيما هو أبعد من ذلك، فلذلك سمي أبو بكر الصديق (المستدرك، ط العلمية، 3/65، رقم 4407، وصححه الحاكم والذهبي)، وقال النبي ﷺ: « اثْبُتْ أُحُدُ فَإِنَّمَا عَلَيْكَ نَبِيٌّ وَصِدِّيقٌ وَشَهِيدَانِ » (البخاري 3675).',
      en: '\'Ā\'isha: on the morning after the night journey, people went to tell Abū Bakr that his companion claimed to have been taken by night to Jerusalem; he answered: "If he said it, he spoke the truth… I believe him in what is further than that"; that is why he was called aṣ-Ṣiddīq (al-Ḥākim, al-Mustadrak, Dār al-Kutub al-\'Ilmiyya ed., 3/65, no. 4407, authentic chain according to al-Ḥākim and adh-Dhahabī). The Prophet ﷺ himself called him "ṣiddīq" (al-Bukhārī 3675).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'isra-miraj',
  },
];

// ============================================
// Questions - Hijra (NOUVEAU)
// ============================================

const hijraQuestions: ExamQuestion[] = [
  {
    id: 'seerah-hijra-001',
    question: {
      fr: 'Pourquoi le Prophète ﷺ a-t-il émigré de La Mecque à Médine ?',
      ar: 'لماذا هاجر النبي ﷺ من مكة إلى المدينة؟',
      en: 'Why did the Prophet ﷺ emigrate from Mecca to Medina?',
    },
    options: [
      { id: 'a', text: { fr: 'Pour le commerce', ar: 'للتجارة', en: 'For trade' } },
      { id: 'b', text: { fr: 'Persécution des Quraysh et invitation des Ansar de Médine', ar: 'اضطهاد قريش ودعوة الأنصار من المدينة', en: 'Persecution by Quraysh and invitation from Ansar of Medina' } },
      { id: 'c', text: { fr: 'Pour le tourisme', ar: 'للسياحة', en: 'For tourism' } },
      { id: 'd', text: { fr: 'Par hasard', ar: 'صدفة', en: 'By chance' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les Anṣār prêtèrent allégeance au Prophète ﷺ à al-\'Aqaba (al-Bukhārī 18 ; 3892) ; puis Allah lui permit d\'émigrer : il resta treize ans à La Mecque, puis reçut l\'ordre d\'émigrer (al-Bukhārī 3902).',
      ar: 'بايع الأنصار النبي ﷺ ليلة العقبة (البخاري 18، 3892)، ثم أُمر بالهجرة بعد ثلاث عشرة سنة بمكة (البخاري 3902).',
      en: 'The Anṣār pledged allegiance to the Prophet ﷺ at al-\'Aqaba (al-Bukhārī 18; 3892); then Allah permitted him to emigrate: he stayed thirteen years in Mecca, then was ordered to emigrate (al-Bukhārī 3902).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'hijra',
  },
  {
    id: 'seerah-hijra-002',
    question: {
      fr: 'Pourquoi Asmā\' bint Abī Bakr fut-elle appelée « celle aux deux ceintures » ?',
      ar: 'لماذا سميت أسماء بنت أبي بكر ذات النطاقين؟',
      en: 'Why was Asmā\' bint Abī Bakr called "the one with two belts"?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle coupa sa ceinture en deux pour attacher l\'outre et le sac de provisions de l\'Hégire', ar: 'شقت نطاقها نصفين فربطت بأحدهما السقاء وبالآخر السفرة', en: 'She cut her belt in two to tie the water-skin and the provision bag for the Hijra' } },
      { id: 'b', text: { fr: 'Elle portait deux ceintures d\'or', ar: 'كانت تلبس نطاقين من ذهب', en: 'She wore two gold belts' } },
      { id: 'c', text: { fr: 'Elle avait deux frères', ar: 'كان لها أخوان', en: 'She had two brothers' } },
      { id: 'd', text: { fr: 'C\'était un surnom sans raison', ar: 'لقب بلا سبب', en: 'It was a nickname without reason' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Asmā\' : « Je coupai ma ceinture en deux ; avec l\'une j\'attachai l\'outre, avec l\'autre le sac de provisions : c\'est pourquoi on m\'appela celle aux deux ceintures » (al-Bukhārī 2979).',
      ar: 'قالت أسماء: فشققته باثنين فربطت بواحد السقاء وبالآخر السفرة، « فَلِذَلِكَ سُمِّيَتْ ذَاتَ النِّطَاقَيْنِ » (البخاري 2979).',
      en: 'Asmā\': "I split my belt in two; with one I tied the water-skin, with the other the provision bag: that is why I was called the one with two belts" (al-Bukhārī 2979).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'hijra',
  },
  {
    id: 'seerah-hijra-003',
    question: {
      fr: 'Qui était le guide du Prophète ﷺ et Abu Bakr pendant l\'Hégire ?',
      ar: 'من كان دليل النبي ﷺ وأبي بكر في الهجرة؟',
      en: 'Who was the guide of the Prophet ﷺ and Abu Bakr during Hijra?',
    },
    options: [
      { id: 'a', text: { fr: '\'Abd Allāh ibn Urayqiṭ, un guide encore sur la religion de Quraysh, à qui ils firent confiance', ar: 'عبد الله بن أريقط، هاد على دين قريش أمناه', en: '\'Abd Allāh ibn Urayqiṭ, a guide still of the religion of Quraysh, whom they trusted' } },
      { id: 'b', text: { fr: 'Bilal', ar: 'بلال', en: 'Bilal' } },
      { id: 'c', text: { fr: 'Salman', ar: 'سلمان', en: 'Salman' } },
      { id: 'd', text: { fr: 'Personne', ar: 'لا أحد', en: 'No one' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Prophète ﷺ et Abū Bakr engagèrent un homme des Banū ad-Dīl, guide expérimenté, encore sur la religion des mécréants de Quraysh ; ils lui firent confiance, lui remirent leurs montures, et il les rejoignit à la grotte de Thawr après trois nuits (al-Bukhārī 2263). Al-Bukhārī a intitulé ce chapitre « Engager des associateurs en cas de nécessité, ou quand on ne trouve pas de musulmans ». Ibn al-Qayyim le nomme \'Abd Allāh ibn Urayqiṭ al-Laythī (Ibn al-Qayyim, Zād al-Ma\'ād, éd. ar-Risāla, 3/47).',
      ar: 'استأجر النبي ﷺ وأبو بكر رجلا من بني الديل هاديا خريتا وهو على دين كفار قريش فأمناه، فدفعا إليه راحلتيهما وواعداه غار ثور بعد ثلاث ليال (البخاري 2263)، وبوّب عليه البخاري: باب استئجار المشركين عند الضرورة أو إذا لم يوجد أهل الإسلام، وسماه ابن القيم عبد الله بن أريقط الليثي (زاد المعاد، ط الرسالة، 3/47).',
      en: 'The Prophet ﷺ and Abū Bakr hired a man of the Banū ad-Dīl, an expert guide, still of the religion of the disbelievers of Quraysh; they trusted him, handed him their mounts, and he met them at the cave of Thawr after three nights (al-Bukhārī 2263). Al-Bukhārī titled this chapter "Hiring idolaters in case of need, or when no Muslims are found". Ibn al-Qayyim names him \'Abd Allāh ibn Urayqiṭ al-Laythī (Ibn al-Qayyim, Zād al-Ma\'ād, ar-Risāla ed., 3/47).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'hijra',
  },
];

// ============================================
// Questions - Caractère et Miracles (NOUVEAU)
// ============================================

const akhlaqMiraclesQuestions: ExamQuestion[] = [
  {
    id: 'seerah-akhlaq-001',
    question: {
      fr: 'Comment le Coran décrit-il le caractère du Prophète ﷺ ?',
      ar: 'كيف وصف القرآن خُلق النبي ﷺ؟',
      en: 'How does the Quran describe the Prophet\'s ﷺ character?',
    },
    options: [
      { id: 'a', text: { fr: '"Tu es certes doté d\'un caractère éminent" (68:4)', ar: '"وإنك لعلى خُلق عظيم" (القلم: 4)', en: '"You are certainly of an outstanding character" (68:4)' } },
      { id: 'b', text: { fr: 'Le plus riche', ar: 'الأغنى', en: 'The wealthiest' } },
      { id: 'c', text: { fr: 'Le plus fort', ar: 'الأقوى', en: 'The strongest' } },
      { id: 'd', text: { fr: 'Le plus beau', ar: 'الأجمل', en: 'The most handsome' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et tu es certes, d\'une moralité éminente » [Al-Qalam : 4] ; \'Ā\'isha : « Le caractère du Prophète d\'Allah ﷺ était le Coran » (Muslim 746).',
      ar: '﴿ وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ ﴾ [القلم: 4]، وقالت عائشة: « فَإِنَّ خُلُقَ نَبِيِّ اللَّهِ ﷺ كَانَ الْقُرْآنَ » (مسلم 746).',
      en: '"And indeed, you are of a great moral character" [Al-Qalam : 4]; \'Ā\'isha: "The character of the Prophet of Allah ﷺ was the Quran" (Muslim 746).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'akhlaq',
  },
  {
    id: 'seerah-akhlaq-002',
    question: {
      fr: 'Comment le Prophète ﷺ traitait-il ses ennemis lorsqu\'il était en position de force ?',
      ar: 'كيف عامل النبي ﷺ أعداءه عندما كان في موضع قوة؟',
      en: 'How did the Prophet ﷺ treat his enemies when in a position of strength?',
    },
    options: [
      { id: 'a', text: { fr: 'Il les punissait sévèrement', ar: 'عاقبهم بشدة', en: 'He punished them severely' } },
      { id: 'b', text: { fr: 'Il leur accordait le pardon (comme lors de la conquête de La Mecque)', ar: 'عفا عنهم (كما في فتح مكة)', en: 'He granted them pardon (as during the conquest of Mecca)' } },
      { id: 'c', text: { fr: 'Il les exilait tous', ar: 'نفاهم جميعًا', en: 'He exiled them all' } },
      { id: 'd', text: { fr: 'Il les ignorait', ar: 'تجاهلهم', en: 'He ignored them' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'À la conquête de La Mecque, il accorda la sécurité : « Qui entre dans la maison d\'Abū Sufyān est en sécurité » (Muslim 1780) ; après Ṭā\'if, il refusa qu\'on écrase ceux qui l\'avaient chassé : « J\'espère plutôt qu\'Allah fera sortir de leurs reins des gens qui adoreront Allah seul » (al-Bukhārī 3231). La formule « allez, vous êtes libres » n\'a pas de chaîne établie.',
      ar: 'قال يوم الفتح: « مَنْ دَخَلَ دَارَ أَبِي سُفْيَانَ فَهُوَ آمِنٌ » (مسلم 1780)، وقال لملك الجبال: « بَلْ أَرْجُو أَنْ يُخْرِجَ اللَّهُ مِنْ أَصْلاَبِهِمْ مَنْ يَعْبُدُ اللَّهَ وَحْدَهُ » (البخاري 3231).',
      en: 'At the conquest of Mecca, he granted safety: "Whoever enters the house of Abū Sufyān is safe" (Muslim 1780); after Ṭā\'if, he refused that those who drove him out be crushed: "Rather, I hope that Allah will bring forth from their loins people who will worship Allah alone" (al-Bukhārī 3231). The phrase "go, you are free" has no established chain.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'akhlaq',
  },
  {
    id: 'seerah-miracle-001',
    question: {
      fr: 'Quel est le miracle suprême et éternel du Prophète ﷺ ?',
      ar: 'ما هي المعجزة العظمى والخالدة للنبي ﷺ؟',
      en: 'What is the supreme and eternal miracle of the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: 'La fente de la lune', ar: 'انشقاق القمر', en: 'The splitting of the moon' } },
      { id: 'b', text: { fr: 'L\'eau jaillissant de ses doigts', ar: 'نبع الماء من أصابعه', en: 'Water flowing from his fingers' } },
      { id: 'c', text: { fr: 'Le Noble Coran', ar: 'القرآن الكريم', en: 'The Noble Quran' } },
      { id: 'd', text: { fr: 'Le voyage nocturne', ar: 'الإسراء', en: 'The night journey' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Il n\'est pas de prophète à qui l\'on n\'ait donné des signes auxquels les gens ont cru ; ce qui m\'a été donné, c\'est une révélation qu\'Allah m\'a inspirée : j\'espère donc être celui qui aura le plus de suiveurs au Jour de la Résurrection » (al-Bukhārī 4981).',
      ar: 'قال النبي ﷺ: ما من الأنبياء نبي إلا أعطي ما مثله آمن عليه البشر، وإنما كان الذي أوتيته وحيا أوحاه الله إلي (البخاري 4981).',
      en: '"There is no prophet who was not given signs in which people believed; what I was given is a revelation Allah inspired to me: so I hope to be the one with the most followers on the Day of Resurrection" (al-Bukhārī 4981).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'miracles',
  },
  {
    id: 'seerah-miracle-002',
    question: {
      fr: 'Quel signe les Mecquois virent-ils quand ils demandèrent un miracle au Prophète ﷺ ?',
      ar: 'ما الآية التي رآها أهل مكة لما سألوا النبي ﷺ آية؟',
      en: 'What sign did the Meccans see when they asked the Prophet ﷺ for a miracle?',
    },
    options: [
      { id: 'a', text: { fr: 'Le feu des Perses s\'éteignit', ar: 'انطفأت نار فارس', en: 'The Persian fire went out' } },
      { id: 'b', text: { fr: 'La lune se fendit en deux', ar: 'انشق القمر', en: 'The moon split in two' } },
      { id: 'c', text: { fr: 'Une étoile tomba', ar: 'سقط نجم', en: 'A star fell' } },
      { id: 'd', text: { fr: 'Il ne se passa rien', ar: 'لم يحدث شيء', en: 'Nothing happened' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les Mecquois demandèrent un signe, et il leur montra la lune fendue (al-Bukhārī 3637) : « L\'Heure approche et la lune s\'est fendue » [Al-Qamar : 1]. Les récits du feu des Perses éteint à sa naissance ne sont pas retenus : leur chaîne n\'est pas établie.',
      ar: 'سأل أهل مكة النبي ﷺ آية فأراهم انشقاق القمر (البخاري 3637)، ﴿ اقْتَرَبَتِ السَّاعَةُ وَانْشَقَّ الْقَمَرُ ﴾ [القمر: 1].',
      en: 'The Meccans asked for a sign, and he showed them the moon split (al-Bukhārī 3637): "The Hour has come near, and the moon has split [in two]" [Al-Qamar : 1]. The reports of the Persian fire going out at his birth are not retained: their chain is not established.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'miracles',
  },
];

// ============================================
// Questions - Famille et Compagnons
// ============================================

const familleQuestions: ExamQuestion[] = [
  {
    id: 'seerah-famille-001',
    question: {
      fr: 'Combien d\'enfants le Prophète ﷺ a-t-il eus ?',
      ar: 'كم عدد أبناء النبي ﷺ؟',
      en: 'How many children did the Prophet ﷺ have?',
    },
    options: [
      { id: 'a', text: { fr: '2 enfants', ar: 'طفلان', en: '2 children' } },
      { id: 'b', text: { fr: '10 enfants', ar: '10 أبناء', en: '10 children' } },
      { id: 'c', text: { fr: '7 enfants (3 garçons, 4 filles)', ar: '7 أبناء (3 ذكور، 4 إناث)', en: '7 children (3 boys, 4 girls)' } },
      { id: 'd', text: { fr: 'Aucun enfant', ar: 'لا أبناء', en: 'No children' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ses fils : al-Qāsim, \'Abd Allāh (aṭ-Ṭayyib et aṭ-Ṭāhir sont, selon l\'avis le plus juste, ses surnoms) et Ibrāhīm ; ses filles : Zaynab, Ruqayya, Umm Kulthūm et Fāṭima. Tous sont de Khadīja sauf Ibrāhīm, né de Māriya, et tous moururent avant lui sauf Fāṭima (Ibn al-Qayyim, Zād al-Ma\'ād, éd. ar-Risāla, 1/100-101). À la mort d\'Ibrāhīm, il dit : « L\'œil pleure, le cœur s\'attriste » (al-Bukhārī 1303).',
      ar: 'أولاده: القاسم، وعبد الله - والصحيح أن الطيب والطاهر لقبان له - وإبراهيم، وزينب ورقية وأم كلثوم وفاطمة، كلهم من خديجة إلا إبراهيم فمن مارية، وكلهم توفي قبله إلا فاطمة (زاد المعاد، ط الرسالة، 1/100-101)، وقال عند موت إبراهيم: « إِنَّ الْعَيْنَ تَدْمَعُ، وَالْقَلْبَ يَحْزَنُ » (البخاري 1303).',
      en: 'His sons: al-Qāsim, \'Abd Allāh (aṭ-Ṭayyib and aṭ-Ṭāhir being, according to the sounder view, his nicknames) and Ibrāhīm; his daughters: Zaynab, Ruqayya, Umm Kulthūm and Fāṭima. All were from Khadīja except Ibrāhīm, born of Māriya, and all died before him except Fāṭima (Ibn al-Qayyim, Zād al-Ma\'ād, ar-Risāla ed., 1/100-101). At Ibrāhīm\'s death, he said: "The eye weeps, the heart grieves" (al-Bukhārī 1303).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'famille',
  },
  {
    id: 'seerah-famille-002',
    question: {
      fr: 'Quelle épouse fut la seule du Prophète ﷺ jusqu\'à sa mort ?',
      ar: 'من الزوجة التي لم يتزوج النبي ﷺ عليها حتى ماتت؟',
      en: 'Which wife was the Prophet\'s ﷺ only wife until her death?',
    },
    options: [
      { id: 'a', text: { fr: 'Khadīja bint Khuwaylid', ar: 'خديجة بنت خويلد', en: 'Khadīja bint Khuwaylid' } },
      { id: 'b', text: { fr: '\'Aisha bint Abi Bakr', ar: 'عائشة بنت أبي بكر', en: '\'Aisha bint Abi Bakr' } },
      { id: 'c', text: { fr: 'Hafsa bint \'Umar', ar: 'حفصة بنت عمر', en: 'Hafsa bint \'Umar' } },
      { id: 'd', text: { fr: 'Safiyya bint Huyayy', ar: 'صفية بنت حيي', en: 'Safiyya bint Huyayy' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '\'Ā\'isha : « Le Prophète ﷺ n\'épousa personne d\'autre que Khadīja jusqu\'à sa mort » (Muslim 2436) ; il l\'évoquait souvent après elle (al-Bukhārī 3818).',
      ar: 'قالت عائشة: لم يتزوج النبي ﷺ على خديجة حتى ماتت (مسلم 2436)، وكان يكثر ذكرها (البخاري 3818).',
      en: '\'Ā\'isha: "The Prophet ﷺ did not marry anyone besides Khadīja until she died" (Muslim 2436); he mentioned her often after her (al-Bukhārī 3818).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'famille',
  },
  {
    id: 'seerah-famille-003',
    question: {
      fr: 'Qui sont les "Ahl al-Bayt" (Gens de la Maison) ?',
      ar: 'من هم أهل البيت؟',
      en: 'Who are the "Ahl al-Bayt" (People of the House)?',
    },
    options: [
      { id: 'a', text: { fr: 'Les voisins du Prophète ﷺ', ar: 'جيران النبي ﷺ', en: 'The Prophet\'s ﷺ neighbors' } },
      { id: 'b', text: { fr: 'Les habitants de Médine', ar: 'سكان المدينة', en: 'The inhabitants of Medina' } },
      { id: 'c', text: { fr: 'Les Quraysh', ar: 'قريش', en: 'The Quraysh' } },
      { id: 'd', text: { fr: 'La famille du Prophète ﷺ : ses épouses et sa descendance', ar: 'عائلة النبي ﷺ: زوجاته وذريته', en: 'The Prophet\'s ﷺ family: his wives and descendants' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Allah ne veut que vous débarrasser de toute souillure, ô gens de la maison [du prophète] » [Al-Ahzab : 33] ; le Prophète ﷺ fit entrer sous son manteau al-Ḥasan, al-Ḥusayn, Fāṭima et \'Alī, puis récita ce verset (Muslim 2424) ; « je vous rappelle Allah au sujet des gens de ma maison » (Muslim 2408).',
      ar: 'أدخل النبي ﷺ الحسن والحسين وفاطمة وعليا تحت المرط ثم قال: ﴿ إِنَّمَا يُرِيدُ اللَّهُ لِيُذْهِبَ عَنْكُمُ الرِّجْسَ أَهْلَ الْبَيْتِ وَيُطَهِّرَكُمْ تَطْهِيرًا ﴾ [الأحزاب: 33] (مسلم 2424)، وقال: أذكركم الله في أهل بيتي (مسلم 2408).',
      en: '"Allah intends only to remove from you the impurity [of sin], O people of the [Prophet\'s] household" [Al-Ahzab : 33]; the Prophet ﷺ brought al-Ḥasan, al-Ḥusayn, Fāṭima and \'Alī under his cloak, then recited this verse (Muslim 2424); "I remind you of Allah concerning the people of my household" (Muslim 2408).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'famille',
  },
  {
    id: 'seerah-famille-004',
    question: {
      fr: 'Qui fut le premier muezzin de l\'Islam ?',
      ar: 'من أول مؤذن في الإسلام؟',
      en: 'Who was the first muezzin of Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'Abu Bakr', ar: 'أبو بكر', en: 'Abu Bakr' } },
      { id: 'b', text: { fr: 'Bilal ibn Rabah', ar: 'بلال بن رباح', en: 'Bilal ibn Rabah' } },
      { id: 'c', text: { fr: '\'Umar ibn al-Khattab', ar: 'عمر بن الخطاب', en: '\'Umar ibn al-Khattab' } },
      { id: 'd', text: { fr: 'Salman al-Farisi', ar: 'سلمان الفارسي', en: 'Salman al-Farisi' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Quand les musulmans cherchèrent comment appeler à la prière, le Prophète ﷺ dit : « Ô Bilāl, lève-toi et appelle à la prière » (al-Bukhārī 604) ; torturé à La Mecque, il disait : « Un, Un » (Ibn Mājah 150, jugé bon).',
      ar: 'قال النبي ﷺ: « يَا بِلاَلُ قُمْ فَنَادِ بِالصَّلاَةِ » (البخاري 604)، وكان يقول تحت العذاب: أحد أحد (ابن ماجه 150).',
      en: 'When the Muslims sought how to call to prayer, the Prophet ﷺ said: "O Bilāl, stand and call to prayer" (al-Bukhārī 604); tortured in Mecca, he would say: "One, One" (Ibn Mājah 150, graded good).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'famille',
  },
];

// ============================================
// Assemblage de l'examen COMPLET
// ============================================

const allQuestions: ExamQuestion[] = [
  ...avantProphetieQuestions,      // 5 questions
  ...periodeMecquoiseQuestions,    // 5 questions
  ...periodeMedinoiseQuestions,    // 4 questions
  ...bataillesQuestions,           // 5 questions
  ...dernieresAnneesQuestions,     // 4 questions
  ...israMirajQuestions,           // 3 questions (NOUVEAU)
  ...hijraQuestions,               // 3 questions (NOUVEAU)
  ...akhlaqMiraclesQuestions,      // 4 questions (NOUVEAU)
  ...familleQuestions,             // 4 questions
  // Total : 37 questions
];

export const examSeerahFinal: ExamConfig = {
  id: 'exam-seerah-final',
  type: 'course',
  level: 'intermediate',
  title: {
    fr: 'Examen Complet - Seerah (Biographie Prophétique)',
    ar: 'الامتحان الشامل - السيرة النبوية',
    en: 'Complete Exam - Seerah (Prophetic Biography)',
  },
  description: {
    fr: 'Examen de 28 questions sélectionnées aléatoirement parmi une banque de 37 questions. Couvre la vie du Prophète ﷺ.',
    ar: 'امتحان من 28 سؤالاً يتم اختيارها عشوائياً من بنك يضم 37 سؤالاً. يغطي حياة النبي ﷺ.',
    en: 'Exam with 28 questions randomly selected from a pool of 37. Covers the life of the Prophet ﷺ.',
  },
  instructions: {
    fr: 'Vous avez 45 minutes pour répondre à 28 questions. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir.',
    ar: 'لديك 45 دقيقة للإجابة على 28 سؤالاً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح.',
    en: 'You have 45 minutes to answer 28 questions. Each question has one correct answer. A score of 70% is required to pass.',
  },
  courseSlug: 'seerah',
  questionPool: allQuestions,
  questionsPerExam: 28,
  categoryConfig: [
    { category: 'avant-prophetie', count: 4 },
    { category: 'periode-mecquoise', count: 4 },
    { category: 'periode-medinoise', count: 3 },
    { category: 'batailles', count: 4 },
    { category: 'dernieres-annees', count: 3 },
    { category: 'isra-miraj', count: 3 },
    { category: 'hijra', count: 3 },
    { category: 'akhlaq', count: 1 },
    { category: 'miracles', count: 1 },
    { category: 'famille', count: 2 },
  ],
  questions: [],
  duration: 45,
  passingScore: 70,
  maxAttempts: 5,
  shuffleQuestions: true,
  shuffleOptions: true,
  showAnswersAfter: 'complete',
  hasCertificate: true,
  certificateName: {
    fr: 'Certificat de réussite - As-Sirah an-Nabawiyya',
    ar: 'شهادة النجاح - السيرة النبوية',
    en: 'Certificate of Achievement - Prophetic Biography',
  },
  createdAt: '2026-01-31',
};

export default examSeerahFinal;
