/**
 * Examen Final - Fiqh de la Salat (Prière)
 *
 * Relu le 8 décembre 2026 sur les cours vérifiés (purification : fiqh 001-010 ;
 * prière : fiqh 011-018 et 028-034 ; prières spéciales : 019-027, importées de
 * questions-special-prayers.ts) : mêmes identifiants, catégories, niveaux et
 * points ; chaque explication cite sa preuve (Coran, hadith authentique
 * numéroté, Al-Muwaṭṭa' de Mālik). Retirés : positions d'écoles et « avis
 * majoritaires » sans source, hadiths retirés des cours (Abū Dāwūd 893, 567…),
 * questions hors cours (vernis, prière par écran, nombre de takbīr de l'adhān).
 *
 * Revu le 10 décembre 2026 sur la version malikite sourcée des leçons (Risāla,
 * Mudawwana, al-Kāfī, al-Muntaqā, aux pages citées par les cours). Positions du
 * cours : la viande de chameau n'annule pas les ablutions ; l'urine du nourrisson est
 * impure et l'« aspersion » recouvre l'endroit d'eau ; bain avec intention et
 * frottement, sperme « avec plaisir » ; oreilles essuyées comme une sunna ; Mālik ne
 * fixait de nombre ni aux lavages ni aux surérogatoires ; réponse au muezzin jusqu'aux
 * deux attestations ; un seul salut pour l'imam et celui qui prie seul ; doute entre
 * trois et quatre : prosternation après le salut ; Witr d'une rak'a après une paire ;
 * « Subḥān Allāh » pour les hommes et les femmes ; doute sur les ablutions en prière :
 * deux versions. Question hors cours remplacée : se séparer de l'imam (congregation-008),
 * devenue le Maghrib qu'on ne refait pas en groupe (Al-Muwaṭṭa' 8, 13).
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Questions - Purification (Tahara)
// ============================================

const taharaQuestions: ExamQuestion[] = [
  {
    id: 'salat-tahara-001',
    question: {
      fr: 'Quelle est la définition de la "Tahara" en Islam ?',
      ar: 'ما تعريف الطهارة في الإسلام؟',
      en: 'What is the definition of "Tahara" in Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'La propreté du corps uniquement', ar: 'نظافة الجسد فقط', en: 'Body cleanliness only' } },
      { id: 'b', text: { fr: 'La douche quotidienne', ar: 'الاستحمام اليومي', en: 'Daily shower' } },
      { id: 'c', text: { fr: 'Le lavage des mains avant de manger', ar: 'غسل اليدين قبل الأكل', en: 'Washing hands before eating' } },
      { id: 'd', text: { fr: 'La purification rituelle du corps et des vêtements des impuretés', ar: 'التطهر الشرعي للبدن والثياب من النجاسات', en: 'Ritual purification of body and clothes from impurities' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'La purification lève l\'état d\'impureté par les ablutions ou le bain, et ôte les souillures par l\'eau : « La prière de celui qui a eu un ḥadath n\'est pas acceptée tant qu\'il n\'a pas fait ses ablutions » (al-Bukhārī 135) ; « Et tes vêtements, purifie-les » [Al-Muddathir : 4].',
      ar: 'الطهارة رفع الحدث بالوضوء أو الغسل وإزالة النجاسة بالماء: « لاَ تُقْبَلُ صَلاَةُ مَنْ أَحْدَثَ حَتَّى يَتَوَضَّأَ » (البخاري 135)، ﴿ وَثِيَابَكَ فَطَهِّرْ ﴾ [المدثر: 4].',
      en: 'Purification lifts the state of impurity by ablution or bath, and removes filth with water: "The prayer of one who has broken his ablution is not accepted until he performs ablution" (al-Bukhārī 135); "And your clothing purify" [Al-Muddathir : 4].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tahara',
  },
  {
    id: 'salat-tahara-002',
    question: {
      fr: 'Quels sont les deux types de Tahara ?',
      ar: 'ما نوعا الطهارة؟',
      en: 'What are the two types of Tahara?',
    },
    options: [
      { id: 'a', text: { fr: 'Tahara de l\'eau et Tahara du feu', ar: 'طهارة الماء وطهارة النار', en: 'Water Tahara and Fire Tahara' } },
      { id: 'b', text: { fr: 'Tahara obligatoire et Tahara recommandée', ar: 'طهارة واجبة وطهارة مستحبة', en: 'Obligatory Tahara and Recommended Tahara' } },
      { id: 'c', text: { fr: 'Tahara du Hadath et Tahara de la Najasa', ar: 'طهارة الحدث وطهارة النجاسة', en: 'Tahara from Hadath and Tahara from Najasa' } },
      { id: 'd', text: { fr: 'Grande Tahara et petite Tahara', ar: 'طهارة كبرى وطهارة صغرى', en: 'Major Tahara and Minor Tahara' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le ḥadath se lève par les ablutions ou le bain [Al-Ma\'ida : 6] ; la souillure s\'ôte par l\'eau : le Prophète ﷺ fit verser un seau d\'eau sur l\'urine du Bédouin dans la mosquée (al-Bukhārī 220).',
      ar: 'يُرفع الحدث بالوضوء أو الغسل [المائدة: 6]، وتزال النجاسة بالماء، كما أمر النبي ﷺ بذنوب من ماء على بول الأعرابي في المسجد (البخاري 220).',
      en: 'Ḥadath is lifted by ablution or bath [Al-Ma\'ida : 6]; filth is removed with water: the Prophet ﷺ had a bucket of water poured over the Bedouin\'s urine in the mosque (al-Bukhārī 220).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tahara',
  },
  {
    id: 'salat-tahara-003',
    question: {
      fr: 'Qu\'est-ce que le "Hadath Akbar" (grande impureté) ?',
      ar: 'ما هو الحدث الأكبر؟',
      en: 'What is "Hadath Akbar" (major impurity)?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'état de janāba et la sortie des menstrues', ar: 'الجنابة والخروج من الحيض', en: 'The state of janāba and the end of menses' } },
      { id: 'b', text: { fr: 'L\'état après avoir uriné', ar: 'الحالة بعد التبول', en: 'State after urinating' } },
      { id: 'c', text: { fr: 'L\'état après avoir dormi', ar: 'الحالة بعد النوم', en: 'State after sleeping' } },
      { id: 'd', text: { fr: 'L\'état après avoir mangé de la viande', ar: 'الحالة بعد أكل اللحم', en: 'State after eating meat' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'L\'impureté majeure se lève par le bain : « Et si vous êtes pollués «junub», alors purifiez-vous (par un bain) » [Al-Ma\'ida : 6] ; et à la fin des menstrues : « quand elles s\'en vont, lave de toi le sang et prie » (al-Bukhārī 228).',
      ar: 'يُرفع الحدث الأكبر بالغسل: ﴿ وَإِنْ كُنْتُمْ جُنُبًا فَاطَّهَّرُوا ﴾ [المائدة: 6]، وعند انقضاء الحيض: فاغسلي عنك الدم وصلي (البخاري 228).',
      en: 'Major impurity is lifted by the bath: "And if you are in a state of janabah, then purify yourselves" [Al-Ma\'ida : 6]; and at the end of menses: "when it goes, wash the blood from yourself and pray" (al-Bukhārī 228).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'tahara',
  },
  {
    id: 'salat-tahara-004',
    question: {
      fr: 'Que dit le Prophète ﷺ de l\'eau de mer ?',
      ar: 'ماذا قال النبي ﷺ في ماء البحر؟',
      en: 'What did the Prophet ﷺ say about sea water?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'elle ne purifie pas à cause du sel', ar: 'لا يطهّر لملوحته', en: 'That it does not purify because of the salt' } },
      { id: 'b', text: { fr: 'Qu\'on ne peut l\'utiliser qu\'en voyage', ar: 'لا يُستعمل إلا في السفر', en: 'That it can only be used when travelling' } },
      { id: 'c', text: { fr: 'Qu\'il faut la faire bouillir', ar: 'يجب غليه', en: 'That it must be boiled' } },
      { id: 'd', text: { fr: '« Son eau est purifiante, et ses bêtes mortes sont licites »', ar: 'هو الطهور ماؤه الحل ميتته', en: '"Its water is purifying and its dead animals are lawful"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Son eau est purifiante, et ses bêtes mortes sont licites » (Abū Dāwūd 83, at-Tirmidhī 69). Le Prophète ﷺ demandait aussi d\'être lavé de ses péchés « avec l\'eau, la neige et la grêle » (al-Bukhārī 744).',
      ar: 'قال النبي ﷺ في البحر: « هُوَ الطَّهُورُ مَاؤُهُ الْحِلُّ مَيْتَتُهُ » (أبو داود 83، الترمذي 69)، وكان يدعو: اللهم اغسل خطاياي بالماء والثلج والبرد (البخاري 744).',
      en: '"Its water is purifying and its dead animals are lawful" (Abū Dāwūd 83, at-Tirmidhī 69). The Prophet ﷺ also asked to be washed of his sins "with water, snow and hail" (al-Bukhārī 744).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tahara',
  },
  {
    id: 'salat-tahara-005',
    question: {
      fr: 'Parmi ces éléments, lequel est considéré comme une Najasa (impureté) ?',
      ar: 'أي من هذه العناصر يعتبر نجاسة؟',
      en: 'Which of these is considered Najasa (impurity)?',
    },
    options: [
      { id: 'a', text: { fr: 'La sueur', ar: 'العرق', en: 'Sweat' } },
      { id: 'b', text: { fr: 'Les larmes', ar: 'الدموع', en: 'Tears' } },
      { id: 'c', text: { fr: 'L\'urine', ar: 'البول', en: 'Urine' } },
      { id: 'd', text: { fr: 'La salive', ar: 'اللعاب', en: 'Saliva' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'L\'urine est une souillure : le Prophète ﷺ fit verser de l\'eau sur l\'urine du Bédouin dans la mosquée (al-Bukhārī 220), et l\'un des deux hommes châtiés dans leur tombe « ne se préservait pas de l\'urine » (al-Bukhārī 218). Le croyant, lui, « ne devient pas impur » (al-Bukhārī 283).',
      ar: 'البول نجس: أمر النبي ﷺ بالماء على بول الأعرابي (البخاري 220)، وكان أحد المعذبين في قبرهما لا يستتر من البول (البخاري 218)، والمؤمن لا ينجس (البخاري 283).',
      en: 'Urine is filth: the Prophet ﷺ had water poured over the Bedouin\'s urine in the mosque (al-Bukhārī 220), and one of the two men punished in their graves "did not guard against urine" (al-Bukhārī 218). The believer himself "does not become impure" (al-Bukhārī 283).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tahara',
  },
  {
    id: 'salat-tahara-006',
    question: {
      fr: 'Comment se purifie-t-on de l\'urine d\'un nourrisson garçon qui ne mange que du lait ?',
      ar: 'كيف يُطهَّر بول الغلام الرضيع الذي لم يأكل الطعام؟',
      en: 'How does one purify from the urine of an infant boy who only drinks milk?',
    },
    options: [
      { id: 'a', text: { fr: 'En la frottant avec de la terre', ar: 'بدلكها بالتراب', en: 'By rubbing it with earth' } },
      { id: 'b', text: { fr: 'En versant dessus assez d\'eau pour la recouvrir : c\'est l\'aspersion du hadith', ar: 'بصبّ ما يغمرها من الماء، وهو النضح المذكور في الحديث', en: 'By pouring enough water over it to cover it: this is the sprinkling of the hadith' } },
      { id: 'c', text: { fr: 'Elle n\'est pas impure', ar: 'ليست نجسة', en: 'It is not impure' } },
      { id: 'd', text: { fr: 'Par le Tayammum', ar: 'بالتيمم', en: 'By Tayammum' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Umm Qays vint avec un petit garçon qui ne mangeait pas encore ; il urina sur le vêtement du Prophète ﷺ, qui demanda de l\'eau et en aspergea l\'endroit sans le laver (al-Bukhārī 223) ; selon \'Ā\'isha, il versa l\'eau dessus (al-Bukhārī 222). Al-Bājī explique : « il versa dessus assez d\'eau pour la recouvrir et en faire disparaître la couleur, le goût et l\'odeur », car cette urine est impure dans l\'école de Mālik, celle du garçon comme celle de la fille, qu\'ils mangent de la nourriture ou non (al-Bājī, al-Muntaqā, t. 1, p. 128).',
      ar: 'جاءت أم قيس بابن لها صغير لم يأكل الطعام، فبال على ثوب النبي ﷺ، فدعا بماء فنضحه ولم يغسله (البخاري 223)، وفي حديث عائشة: فدعا بماء فأتبعه إياه (البخاري 222). قال الباجي: يُرِيدُ أَنَّهُ صَبَّ عَلَيْهِ مِنْ الْمَاءِ مَا غَمَرَهُ وَأَذْهَبَ لَوْنَهُ وَطَعْمَهُ وَرِيحَهُ فَطَهُرَ بِذَلِكَ الثَّوْبُ، وقال: هَذَا مَذْهَبُ مَالِكٍ فِي بَوْلِ الصَّبِيِّ وَالْجَارِيَةِ سَوَاءً أَكَلَا الطَّعَامَ أَوْ لَمْ يَأْكُلَاهُ (المنتقى للباجي، ج 1 ص 128).',
      en: 'Umm Qays came with a little boy who did not yet eat food; he urinated on the Prophet\'s ﷺ garment, and he called for water and sprinkled the spot without washing it (al-Bukhārī 223); according to \'Ā\'isha, he poured the water over it (al-Bukhārī 222). Al-Bājī explains: "he poured enough water over it to cover it and remove its colour, taste and smell", since this urine is impure in Mālik\'s school, that of the boy as that of the girl, whether they eat food or not (al-Bājī, al-Muntaqā, vol. 1, p. 128).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'tahara',
  },
  {
    id: 'salat-tahara-007',
    question: {
      fr: 'Qu\'est-ce que l\'Istinja ?',
      ar: 'ما هو الاستنجاء؟',
      en: 'What is Istinja?',
    },
    options: [
      { id: 'a', text: { fr: 'Le nettoyage des parties intimes après avoir fait ses besoins avec de l\'eau', ar: 'تنظيف السبيلين بعد قضاء الحاجة بالماء', en: 'Cleaning private parts after relieving oneself with water' } },
      { id: 'b', text: { fr: 'Le lavage du corps entier', ar: 'غسل الجسم كله', en: 'Washing the entire body' } },
      { id: 'c', text: { fr: 'Le lavage des mains avant la prière', ar: 'غسل اليدين قبل الصلاة', en: 'Washing hands before prayer' } },
      { id: 'd', text: { fr: 'Le nettoyage des dents', ar: 'تنظيف الأسنان', en: 'Teeth cleaning' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Anas portait au Prophète ﷺ un récipient d\'eau avec lequel il se nettoyait (al-Bukhārī 150) ; Ibn Mas\'ūd lui apporta des pierres pour s\'essuyer (al-Bukhārī 156). On ne s\'essuie pas de la main droite (al-Bukhārī 154).',
      ar: 'كان أنس يحمل للنبي ﷺ إداوة من ماء فيستنجي بها (البخاري 150)، وأتاه ابن مسعود بأحجار (البخاري 156)، ولا يتمسح بيمينه (البخاري 154).',
      en: 'Anas carried a vessel of water for the Prophet ﷺ to cleanse himself (al-Bukhārī 150); Ibn Mas\'ūd brought him stones to wipe with (al-Bukhārī 156). One does not wipe with the right hand (al-Bukhārī 154).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tahara',
  },
  {
    id: 'salat-tahara-008',
    question: {
      fr: 'Quand le Tayammum (ablution sèche) est-il permis ?',
      ar: 'متى يُباح التيمم؟',
      en: 'When is Tayammum (dry ablution) permitted?',
    },
    options: [
      { id: 'a', text: { fr: 'Quand on est pressé', ar: 'عند الاستعجال', en: 'When in a hurry' } },
      { id: 'b', text: { fr: 'Uniquement en voyage', ar: 'في السفر فقط', en: 'Only when traveling' } },
      { id: 'c', text: { fr: 'Quand on ne trouve pas d\'eau, ou qu\'on est malade et que l\'eau nuit', ar: 'إذا لم يجد الماء، أو كان مريضا يضره الماء', en: 'When one finds no water, or is ill and water harms' } },
      { id: 'd', text: { fr: 'Quand l\'eau est froide', ar: 'عندما يكون الماء بارداً', en: 'When water is cold' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« mais si vous êtes malades, ou en voyage… et que vous ne trouviez pas d\'eau, alors recourez à la terre pure » [Al-Ma\'ida : 6] ; « Prends la terre : elle te suffit » (al-Bukhārī 344). \'Ammār frappa le sol de ses paumes et en essuya son visage et ses mains (al-Bukhārī 338).',
      ar: '﴿ وَإِنْ كُنْتُمْ مَرْضَىٰ أَوْ عَلَىٰ سَفَرٍ ... فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا صَعِيدًا طَيِّبًا ﴾ [المائدة: 6]، وقال النبي ﷺ: عليك بالصعيد فإنه يكفيك (البخاري 344)، وضرب عمار بكفيه الأرض ومسح بهما وجهه وكفيه (البخاري 338).',
      en: '"But if you are ill or on a journey… and do not find water, then seek clean earth" [Al-Ma\'ida : 6]; "Use the earth: it suffices you" (al-Bukhārī 344). \'Ammār struck the ground with his palms and wiped his face and hands (al-Bukhārī 338).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tahara',
  },
];

// ============================================
// Questions - Ghusl (Ablutions Majeures)
// ============================================

const ghuslQuestions: ExamQuestion[] = [
  {
    id: 'salat-ghusl-001',
    question: {
      fr: 'Quelle est la définition du Ghusl en Islam ?',
      ar: 'ما تعريف الغسل في الإسلام؟',
      en: 'What is the definition of Ghusl in Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'Laver uniquement les mains et le visage', ar: 'غسل اليدين والوجه فقط', en: 'Washing only hands and face' } },
      { id: 'b', text: { fr: 'Le bain rituel complet du corps pour se purifier du Hadath Akbar', ar: 'الاغتسال الكامل للجسم للتطهر من الحدث الأكبر', en: 'Complete ritual bathing of the body to purify from major impurity' } },
      { id: 'c', text: { fr: 'Se doucher tous les vendredis', ar: 'الاستحمام كل جمعة', en: 'Showering every Friday' } },
      { id: 'd', text: { fr: 'Laver les parties intimes uniquement', ar: 'غسل العورة فقط', en: 'Washing private parts only' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Et si vous êtes pollués «junub», alors purifiez-vous (par un bain) » [Al-Ma\'ida : 6]. \'Ā\'isha décrit le bain du Prophète ﷺ : il se lavait les mains, faisait les ablutions de la prière, puis faisait couler l\'eau sur tout son corps (al-Bukhārī 248).',
      ar: '﴿ وَإِنْ كُنْتُمْ جُنُبًا فَاطَّهَّرُوا ﴾ [المائدة: 6]، ووصفت عائشة غسله ﷺ: يغسل يديه ثم يتوضأ وضوءه للصلاة ثم يفيض الماء على جلده كله (البخاري 248).',
      en: '"And if you are in a state of janabah, then purify yourselves" [Al-Ma\'ida : 6]. \'Ā\'isha describes the Prophet\'s ﷺ bath: he washed his hands, made the ablution of prayer, then poured water over his whole body (al-Bukhārī 248).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ghusl',
  },
  {
    id: 'salat-ghusl-002',
    question: {
      fr: 'Quelles sont les situations qui obligent le Ghusl ?',
      ar: 'ما الحالات التي توجب الغسل؟',
      en: 'What are the situations that make Ghusl obligatory?',
    },
    options: [
      { id: 'a', text: { fr: 'Uniquement après les rapports intimes', ar: 'بعد الجماع فقط', en: 'Only after sexual intercourse' } },
      { id: 'b', text: { fr: 'L\'union conjugale, l\'émission de sperme avec plaisir (même en dormant) et la fin des menstrues', ar: 'الجماع، وخروج المني بلذة ولو في النوم، وانقطاع الحيض', en: 'Intercourse, emission of semen with pleasure (even asleep), and the end of menses' } },
      { id: 'c', text: { fr: 'Uniquement le vendredi pour la prière', ar: 'يوم الجمعة للصلاة فقط', en: 'Only on Friday for prayer' } },
      { id: 'd', text: { fr: 'Après chaque sommeil', ar: 'بعد كل نوم', en: 'After every sleep' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'L\'union conjugale, même sans éjaculation (al-Bukhārī 291, Muslim 348) ; l\'émission de sperme, y compris en dormant : « Oui, si elle voit le liquide » (al-Bukhārī 282), avec plaisir, comme le précise Ibn Abī Zayd : « la sortie du liquide jaillissant avec plaisir, en dormant ou éveillé » (Risāla d\'Ibn Abī Zayd, p. 11) ; s\'il sort sans plaisir, il n\'y a pas de bain (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 154) ; la fin des menstrues (al-Bukhārī 228). Le défunt est lavé par les vivants (al-Bukhārī 1253).',
      ar: 'الجماع ولو بلا إنزال (البخاري 291، مسلم 348)؛ وخروج المني ولو في النوم: « نَعَمْ إِذَا رَأَتِ الْمَاءَ » (البخاري 282)، بقيد اللذة، قال ابن أبي زيد: ويجب الطهر مما ذكرنا من خروج الماء الدافق للذة في نوم أو يقظة (رسالة ابن أبي زيد، ص 11)، وقال ابن عبد البر: ومن خرج منه المنى من غير لذة ولا شهوة فلا غسل عليه (ابن عبد البر، الكافي، ج 1 ص 154)؛ وانقطاع الحيض (البخاري 228). والميت يغسّله الأحياء (البخاري 1253).',
      en: 'Intercourse, even without ejaculation (al-Bukhārī 291, Muslim 348); emission of semen, including in sleep: "Yes, if she sees the fluid" (al-Bukhārī 282), with pleasure, as Ibn Abī Zayd specifies: "the emission of the gushing fluid with pleasure, asleep or awake" (Risāla of Ibn Abī Zayd, p. 11); if it comes out without pleasure, there is no bath (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 154); the end of menses (al-Bukhārī 228). The deceased is washed by the living (al-Bukhārī 1253).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'ghusl',
  },
  {
    id: 'salat-ghusl-003',
    question: {
      fr: 'Quels sont les piliers (Arkān) obligatoires du Ghusl ?',
      ar: 'ما أركان الغسل الواجبة؟',
      en: 'What are the obligatory pillars (Arkān) of Ghusl?',
    },
    options: [
      { id: 'a', text: { fr: 'Uniquement l\'intention', ar: 'النية فقط', en: 'Only the intention' } },
      { id: 'b', text: { fr: 'L\'intention, et faire couler l\'eau sur tout le corps en le frottant de la main (dalk)', ar: 'النية، وتعميم الجسد بالماء مع الدلك', en: 'The intention, and making water flow over the whole body while rubbing it with the hand (dalk)' } },
      { id: 'c', text: { fr: 'Laver trois fois uniquement', ar: 'الغسل ثلاث مرات فقط', en: 'Washing three times only' } },
      { id: 'd', text: { fr: 'Utiliser du savon obligatoirement', ar: 'استعمال الصابون وجوبا', en: 'Using soap obligatorily' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Les actes ne valent que par les intentions » (al-Bukhārī 1) ; Mālik : celui qui se lave sans avoir l\'intention du bain de la janāba, cela ne lui suffit pas pour ce bain (al-Mudawwana, t. 1, p. 136-137). L\'eau doit ensuite atteindre tout le corps (al-Bukhārī 248), avec le frottement : « cela ne lui suffit pas tant qu\'il ne les a pas passées sur la totalité de son corps en se frottant » (al-Mudawwana, t. 1, p. 133) ; c\'est l\'avis reconnu (mashhūr) de l\'école (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 175).',
      ar: '« إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ » (البخاري 1)؛ وقال مالك فيمن اغتسل ولم ينو غسل الجنابة: لَمْ يُجْزِهِ ذَلِكَ مِنْ غُسْلِ الْجَنَابَةِ (المدونة، ج 1 ص 136-137). ثم يعمّ الماء جسده كله (البخاري 248) مع الدلك: لَا يُجْزِئُهُ ذَلِكَ حَتَّى يُمِرَّهُمَا عَلَى جَمِيعِ جَسَدِهِ كُلِّهِ وَيَتَدَلَّكُ (المدونة، ج 1 ص 133)، وقال ابن عبد البر: ولكن المشهور من مذهب مالك أنه لا يجزيه حتى يتدلك (ابن عبد البر، الكافي، ج 1 ص 175).',
      en: '"Actions are only by intentions" (al-Bukhārī 1); Mālik: whoever washes without intending the bath of janāba, it does not suffice him for that bath (al-Mudawwana, vol. 1, p. 136-137). The water must then reach the whole body (al-Bukhārī 248), with rubbing: "it does not suffice him until he has passed them over the whole of his body, rubbing it" (al-Mudawwana, vol. 1, p. 133); this is the recognised (mashhūr) view of the school (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 175).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'ghusl',
  },
  {
    id: 'salat-ghusl-004',
    question: {
      fr: 'Comment effectuer le Ghusl complet selon la Sunna du Prophète ﷺ ?',
      ar: 'كيف يُؤدى الغسل الكامل على سنة النبي ﷺ؟',
      en: 'How to perform complete Ghusl according to the Prophet\'s ﷺ Sunnah?',
    },
    options: [
      { id: 'a', text: { fr: 'Se jeter dans une piscine avec l\'intention', ar: 'القفز في المسبح مع النية', en: 'Jumping into a pool with intention' } },
      { id: 'b', text: { fr: 'Wudu complet, puis verser l\'eau sur la tête 3 fois, puis le côté droit, puis le gauche', ar: 'وضوء كامل، ثم إفاضة الماء على الرأس ٣ مرات، ثم الجانب الأيمن، ثم الأيسر', en: 'Complete wudu, then pour water over head 3 times, then right side, then left' } },
      { id: 'c', text: { fr: 'Laver uniquement les parties intimes', ar: 'غسل العورة فقط', en: 'Washing only private parts' } },
      { id: 'd', text: { fr: 'Prendre une douche rapide sans ordre', ar: 'الاستحمام السريع بدون ترتيب', en: 'Quick shower without order' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ā\'isha : il commençait par se laver les mains, faisait les ablutions de la prière, passait ses doigts mouillés à la racine des cheveux, versait trois poignées d\'eau sur sa tête, puis faisait couler l\'eau sur tout son corps (al-Bukhārī 248) ; il aimait commencer par la droite (al-Bukhārī 168).',
      ar: 'قالت عائشة: كان إذا اغتسل من الجنابة بدأ فغسل يديه، ثم يتوضأ كما يتوضأ للصلاة، ثم يدخل أصابعه في الماء فيخلل بها أصول شعره، ثم يصب على رأسه ثلاث غرف، ثم يفيض الماء على جلده كله (البخاري 248)، وكان يحب التيمن في طهوره (البخاري 168).',
      en: '\'Ā\'isha: he began by washing his hands, made the ablution of prayer, ran his wet fingers through the roots of his hair, poured three handfuls of water on his head, then poured water over his whole body (al-Bukhārī 248); he liked to begin with the right (al-Bukhārī 168).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'ghusl',
  },
  {
    id: 'salat-ghusl-005',
    question: {
      fr: 'Une femme doit-elle défaire ses tresses pour le Ghusl de Janaba ?',
      ar: 'هل يجب على المرأة نقض ضفائرها للغسل من الجنابة؟',
      en: 'Must a woman undo her braids for Ghusl from Janaba?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, toujours obligatoire', ar: 'نعم، واجب دائما', en: 'Yes, always obligatory' } },
      { id: 'b', text: { fr: 'Non : elle verse l\'eau sur sa tête et remue ses cheveux de la main, sans les défaire', ar: 'لا، تصبّ الماء على رأسها وتضغث شعرها بيديها ولا تنقضه', en: 'No: she pours water over her head and works her hair with her hands, without undoing it' } },
      { id: 'c', text: { fr: 'Uniquement pour le Ghusl des menstrues, pas la Janaba', ar: 'فقط لغسل الحيض، وليس الجنابة', en: 'Only for menstrual Ghusl, not Janaba' } },
      { id: 'd', text: { fr: 'Elle doit toujours raser ses cheveux', ar: 'يجب عليها حلق شعرها دائما', en: 'She must always shave her hair' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Umm Salama demanda si elle devait défaire ses tresses pour le bain de la janāba : « Non, il te suffit de verser sur ta tête trois poignées d\'eau, puis de faire couler l\'eau sur toi » (Muslim 330). Mālik : « Elle ne défait pas ses cheveux pour le bain, mais elle les remue de ses mains » (al-Mudawwana, t. 1, p. 134 ; Risāla d\'Ibn Abī Zayd, p. 19).',
      ar: 'قالت أم سلمة: إني امرأة أشد ضفر رأسي، أفأنقضه لغسل الجنابة؟ قال: لا، إنما يكفيك أن تحثي على رأسك ثلاث حثيات (مسلم 330). وقال مالك في الحائض والجنب: لَا تَنْتَقِضُ شَعْرَهَا عِنْدَ الْغُسْلِ وَلَكِنْ تَضْغَثُهُ بِيَدَيْهَا (المدونة، ج 1 ص 134؛ رسالة ابن أبي زيد، ص 19).',
      en: 'Umm Salama asked whether she should undo her braids for the bath of janāba: "No, it suffices you to pour three handfuls of water on your head, then pour water over yourself" (Muslim 330). Mālik: "She does not undo her hair for the bath, but works it with her hands" (al-Mudawwana, vol. 1, p. 134; Risāla of Ibn Abī Zayd, p. 19).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'ghusl',
  },
  {
    id: 'salat-ghusl-006',
    question: {
      fr: 'Peut-on faire le Ghusl et le Wudu en une seule fois avec une seule intention ?',
      ar: 'هل يمكن الغسل والوضوء معا بنية واحدة؟',
      en: 'Can one combine Ghusl and Wudu in one act with one intention?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, il faut toujours faire le Wudu séparément après', ar: 'لا، يجب الوضوء منفصلا بعده دائما', en: 'No, must always do wudu separately after' } },
      { id: 'b', text: { fr: 'Oui, le Ghusl avec intention dispense du Wudu', ar: 'نعم، الغسل بالنية يُغني عن الوضوء', en: 'Yes, Ghusl with intention suffices for wudu' } },
      { id: 'c', text: { fr: 'Uniquement pour le Ghusl du vendredi', ar: 'فقط لغسل الجمعة', en: 'Only for Friday Ghusl' } },
      { id: 'd', text: { fr: 'Uniquement si on récite des invocations', ar: 'فقط إذا قرأ الأدعية', en: 'Only if reciting supplications' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Sālim vit son père Ibn \'Umar faire le bain puis les ablutions : « Le bain ne te suffit-il pas ? » (Al-Muwaṭṭa\' 2, 62). Le bain du Prophète ﷺ commençait par les ablutions de la prière (al-Bukhārī 248). Ibn Abī Zayd : « Si celui qui se purifie se contente du bain sans les ablutions, cela lui suffit » (Risāla d\'Ibn Abī Zayd, p. 18 ; al-Mudawwana, t. 1, p. 134).',
      ar: 'رأى سالم أباه ابن عمر يغتسل ثم يتوضأ فقال: أما يجزئك الغسل؟ (الموطأ 2، 62)، وكان النبي ﷺ يتوضأ في أول غسله (البخاري 248). وقال ابن أبي زيد: فإن اقتصر المتطهر على الغسل دون الوضوء أجزأه (رسالة ابن أبي زيد، ص 18؛ المدونة، ج 1 ص 134).',
      en: 'Sālim saw his father Ibn \'Umar take the bath then make ablution: "Does the bath not suffice you?" (Al-Muwaṭṭa\' 2, 62). The Prophet\'s ﷺ bath began with the ablution of prayer (al-Bukhārī 248). Ibn Abī Zayd: "If the one purifying himself contents himself with the bath without ablution, it suffices him" (Risāla of Ibn Abī Zayd, p. 18; al-Mudawwana, vol. 1, p. 134).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'ghusl',
  },
  {
    id: 'salat-ghusl-007',
    question: {
      fr: 'Quelle quantité d\'eau le Prophète ﷺ utilisait-il pour ses ablutions et pour son bain ?',
      ar: 'كم كان النبي ﷺ يستعمل من الماء في الوضوء والغسل؟',
      en: 'How much water did the Prophet ﷺ use for ablution and for his bath?',
    },
    options: [
      { id: 'a', text: { fr: 'Un mudd pour les ablutions, d\'un ṣā\' à cinq mudd pour le bain', ar: 'يتوضأ بالمد ويغتسل بالصاع إلى خمسة أمداد', en: 'A mudd for ablution, from a ṣā\' to five mudd for the bath' } },
      { id: 'b', text: { fr: 'Un bassin entier', ar: 'حوضا كاملا', en: 'A whole basin' } },
      { id: 'c', text: { fr: 'Autant que possible', ar: 'أكثر ما يمكن', en: 'As much as possible' } },
      { id: 'd', text: { fr: 'Une seule gorgée', ar: 'جرعة واحدة', en: 'A single sip' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Anas : le Prophète ﷺ faisait ses ablutions avec un mudd et se lavait avec un ṣā\' jusqu\'à cinq mudd (al-Bukhārī 201) : la purification ne demande pas de gaspiller l\'eau.',
      ar: 'قال أنس: كان النبي ﷺ يغسل بالصاع إلى خمسة أمداد، ويتوضأ بالمد (البخاري 201).',
      en: 'Anas: the Prophet ﷺ made ablution with a mudd and bathed with a ṣā\' up to five mudd (al-Bukhārī 201): purification does not require wasting water.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ghusl',
  },
  {
    id: 'salat-ghusl-008',
    question: {
      fr: 'Le croyant en état de janāba devient-il lui-même impur (najis) ?',
      ar: 'هل يصير المؤمن الجنب نجسا؟',
      en: 'Does the believer in a state of janāba himself become impure (najis)?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, il ne doit toucher personne', ar: 'نعم، فلا يمس أحدا', en: 'Yes, he must touch no one' } },
      { id: 'b', text: { fr: 'Non : « Gloire à Allah ! Le croyant ne devient pas impur »', ar: 'لا: سبحان الله، إن المؤمن لا ينجس', en: 'No: "Glory be to Allah! The believer does not become impure"' } },
      { id: 'c', text: { fr: 'Oui, jusqu\'au lendemain', ar: 'نعم إلى الغد', en: 'Yes, until the next day' } },
      { id: 'd', text: { fr: 'Seulement s\'il transpire', ar: 'إن عرق فقط', en: 'Only if he sweats' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Abū Hurayra s\'était éclipsé parce qu\'il était en janāba ; le Prophète ﷺ lui dit : « Gloire à Allah ! Le croyant ne devient pas impur » (al-Bukhārī 283, Muslim 371). Ibn \'Umar priait avec le vêtement où il avait transpiré en état de janāba (Al-Muwaṭṭa\' 2, 87).',
      ar: 'قال النبي ﷺ لأبي هريرة: « سُبْحَانَ اللَّهِ إِنَّ الْمُؤْمِنَ لاَ يَنْجُسُ » (البخاري 283، مسلم 371). وكان ابن عمر يعرق في الثوب وهو جنب ثم يصلي فيه (الموطأ 2، 87).',
      en: 'Abū Hurayra had slipped away because he was in janāba; the Prophet ﷺ told him: "Glory be to Allah! The believer does not become impure" (al-Bukhārī 283, Muslim 371). Ibn \'Umar prayed in the garment he had sweated in while in janāba (Al-Muwaṭṭa\' 2, 87).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ghusl',
  },
  {
    id: 'salat-ghusl-009',
    question: {
      fr: 'Après ses menstrues, que recommanda le Prophète ﷺ à la femme pour se purifier ?',
      ar: 'بم أوصى النبي ﷺ المرأة بعد الحيض لتتطهر؟',
      en: 'After her menses, what did the Prophet ﷺ advise a woman to purify herself?',
    },
    options: [
      { id: 'a', text: { fr: 'De ne pas se laver pendant trois jours', ar: 'ألا تغتسل ثلاثة أيام', en: 'Not to wash for three days' } },
      { id: 'b', text: { fr: 'De prendre un morceau de tissu musqué et de se purifier avec', ar: 'أن تأخذ فرصة ممسكة فتتطهر بها', en: 'To take a piece of musk-scented cloth and purify herself with it' } },
      { id: 'c', text: { fr: 'De faire seulement les ablutions', ar: 'أن تتوضأ فقط', en: 'Only to make ablution' } },
      { id: 'd', text: { fr: 'De jeûner un jour', ar: 'أن تصوم يوما', en: 'To fast a day' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Prends un morceau de tissu musqué et purifie-toi avec » (al-Bukhārī 314, Muslim 332), après le bain de fin des menstrues (al-Bukhārī 228).',
      ar: 'قال النبي ﷺ: خذي فرصة من مسك فتطهري بها (البخاري 314، مسلم 332)، بعد غسل الحيض (البخاري 228).',
      en: '"Take a piece of cloth scented with musk and purify yourself with it" (al-Bukhārī 314, Muslim 332), after the bath at the end of menses (al-Bukhārī 228).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'ghusl',
  },
  {
    id: 'salat-ghusl-010',
    question: {
      fr: 'Une femme voit en rêve ce que voit l\'homme. Doit-elle faire le bain ?',
      ar: 'المرأة ترى في منامها ما يرى الرجل، هل عليها غسل؟',
      en: 'A woman sees in a dream what a man sees. Must she take the bath?',
    },
    options: [
      { id: 'a', text: { fr: 'Jamais', ar: 'أبدا', en: 'Never' } },
      { id: 'b', text: { fr: 'Toujours, même sans trace', ar: 'دائما ولو بلا أثر', en: 'Always, even without trace' } },
      { id: 'c', text: { fr: 'Oui, si elle voit le liquide', ar: 'نعم إذا رأت الماء', en: 'Yes, if she sees the fluid' } },
      { id: 'd', text: { fr: 'Seulement en Ramadan', ar: 'في رمضان فقط', en: 'Only in Ramadan' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Umm Sulaym demanda si la femme doit le bain quand elle a une pollution nocturne : « Oui, si elle voit le liquide » (al-Bukhārī 282, Muslim 313).',
      ar: 'قال النبي ﷺ لأم سليم: « نَعَمْ إِذَا رَأَتِ الْمَاءَ » (البخاري 282، مسلم 313).',
      en: 'Umm Sulaym asked whether a woman must take the bath when she has a wet dream: "Yes, if she sees the fluid" (al-Bukhārī 282, Muslim 313).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ghusl',
  },
];

// ============================================
// Questions - Ablutions (Wudu)
// ============================================

const wuduQuestions: ExamQuestion[] = [
  {
    id: 'salat-wudu-001',
    question: {
      fr: 'Quels membres le verset des ablutions ordonne-t-il de laver ou d\'essuyer ?',
      ar: 'ما الأعضاء التي أمرت آية الوضوء بغسلها أو مسحها؟',
      en: 'Which limbs does the verse of ablution command to wash or wipe?',
    },
    options: [
      { id: 'a', text: { fr: 'Le visage, les mains jusqu\'aux coudes, la tête (essuyée) et les pieds jusqu\'aux chevilles', ar: 'الوجه، واليدان إلى المرفقين، ومسح الرأس، والرجلان إلى الكعبين', en: 'The face, the hands up to the elbows, the head (wiped) and the feet up to the ankles' } },
      { id: 'b', text: { fr: 'Seulement le visage et les mains', ar: 'الوجه واليدان فقط', en: 'Only the face and hands' } },
      { id: 'c', text: { fr: 'Tout le corps', ar: 'الجسد كله', en: 'The whole body' } },
      { id: 'd', text: { fr: 'La bouche et le nez seulement', ar: 'الفم والأنف فقط', en: 'Only the mouth and nose' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Ô les croyants ! Lorsque vous vous levez pour la Salât, lavez vos visages et vos mains jusqu\'aux coudes ; passez les mains mouillées sur vos têtes ; et lavez-vous les pieds jusqu\'aux chevilles » [Al-Ma\'ida : 6], avec l\'intention (al-Bukhārī 1).',
      ar: '﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ ﴾ [المائدة: 6]، مع النية (البخاري 1).',
      en: '"O you who have believed, when you rise to [perform] prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles" [Al-Ma\'ida : 6], with the intention (al-Bukhārī 1).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'wudu',
  },
  {
    id: 'salat-wudu-002',
    question: {
      fr: 'En se réveillant, que faut-il faire avant de plonger la main dans l\'eau des ablutions ?',
      ar: 'ماذا يفعل المستيقظ قبل أن يدخل يده في وضوئه؟',
      en: 'On waking, what should one do before dipping one\'s hand into the ablution water?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien de particulier', ar: 'لا شيء', en: 'Nothing in particular' } },
      { id: 'b', text: { fr: 'Réciter al-Fātiḥa', ar: 'قراءة الفاتحة', en: 'Recite al-Fātiḥa' } },
      { id: 'c', text: { fr: 'Faire le tayammum', ar: 'التيمم', en: 'Make tayammum' } },
      { id: 'd', text: { fr: 'La laver, car on ne sait pas où elle a passé la nuit', ar: 'أن يغسلها، فإنه لا يدري أين باتت يده', en: 'Wash it, for one does not know where it spent the night' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Quand l\'un de vous se réveille, qu\'il lave sa main avant de la mettre dans l\'eau de ses ablutions, car il ne sait pas où sa main a passé la nuit » (al-Bukhārī 162). \'Uthmān commença ses ablutions en se lavant les mains (al-Bukhārī 159).',
      ar: 'قال النبي ﷺ: « وَإِذَا اسْتَيْقَظَ أَحَدُكُمْ مِنْ نَوْمِهِ فَلْيَغْسِلْ يَدَهُ قَبْلَ أَنْ يُدْخِلَهَا فِي وَضُوئِهِ، فَإِنَّ أَحَدَكُمْ لاَ يَدْرِي أَيْنَ بَاتَتْ يَدُهُ » (البخاري 162)، وبدأ عثمان بغسل يديه (البخاري 159).',
      en: '"When one of you wakes up, let him wash his hand before putting it in his ablution water, for he does not know where his hand spent the night" (al-Bukhārī 162). \'Uthmān began his ablution by washing his hands (al-Bukhārī 159).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'wudu',
  },
  {
    id: 'salat-wudu-003',
    question: {
      fr: 'Jusqu\'où doit-on laver les bras lors du Wudu ?',
      ar: 'إلى أين يجب غسل اليدين في الوضوء؟',
      en: 'How far should one wash the arms during Wudu?',
    },
    options: [
      { id: 'a', text: { fr: 'Jusqu\'aux poignets', ar: 'إلى الرسغين', en: 'Up to the wrists' } },
      { id: 'b', text: { fr: 'Jusqu\'aux épaules', ar: 'إلى الكتفين', en: 'Up to the shoulders' } },
      { id: 'c', text: { fr: 'Jusqu\'aux coudes inclus', ar: 'إلى المرفقين مع إدخالهما', en: 'Up to and including the elbows' } },
      { id: 'd', text: { fr: 'Juste les mains', ar: 'الكفين فقط', en: 'Just the hands' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« …lavez vos visages et vos mains jusqu\'aux coudes » [Al-Ma\'ida : 6] ; et pour les pieds : « Malheur aux talons [négligés], à cause du Feu ! » (Muslim 241).',
      ar: '﴿ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ ﴾ [المائدة: 6]، وقال النبي ﷺ: « وَيْلٌ لِلأَعْقَابِ مِنَ النَّارِ » (مسلم 241).',
      en: '"…wash your faces and your forearms to the elbows" [Al-Ma\'ida : 6]; and for the feet: "Woe to the heels from the Fire!" (Muslim 241).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'wudu',
  },
  {
    id: 'salat-wudu-004',
    question: {
      fr: 'Parmi les suivants, qu\'est-ce qui annule le Wudu ?',
      ar: 'أي مما يلي ينقض الوضوء؟',
      en: 'Which of the following invalidates Wudu?',
    },
    options: [
      { id: 'a', text: { fr: 'Toucher son sexe', ar: 'مسّ الذكر', en: 'Touching one\'s private part' } },
      { id: 'b', text: { fr: 'Parler pendant le Wudu', ar: 'الكلام أثناء الوضوء', en: 'Speaking during Wudu' } },
      { id: 'c', text: { fr: 'Manger de la viande de chameau', ar: 'أكل لحم الإبل', en: 'Eating camel meat' } },
      { id: 'd', text: { fr: 'Réciter le Coran', ar: 'قراءة القرآن', en: 'Reciting Quran' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Quand l\'un de vous touche son sexe, qu\'il fasse les ablutions » (Al-Muwaṭṭa\' 2, 58) ; Ibn Abī Zayd : les ablutions sont obligatoires « pour le toucher avec plaisir, le contact des corps avec plaisir, le baiser avec plaisir, et pour le fait de toucher son sexe » (Risāla d\'Ibn Abī Zayd, p. 10-11). La viande de chameau, elle, n\'annule pas les ablutions chez Mālik : « on ne fait les ablutions pour aucune nourriture ni boisson » (al-Mudawwana, t. 1, p. 114-115) ; al-Bājī : « c\'est une viande : sa consommation ne rend donc pas les ablutions obligatoires, comme la viande de mouton » (al-Bājī, al-Muntaqā, t. 1, p. 65).',
      ar: '« إِذَا مَسَّ أَحَدُكُمْ ذَكَرَهُ فَلْيَتَوَضَّأْ » (الموطأ 2، 58)؛ وقال ابن أبي زيد: ويجب الوضوء من الملامسة للذة والمباشرة بالجسد للذة والقبلة للذة ومن مس الذكر (رسالة ابن أبي زيد، ص 10-11). وأما لحم الإبل فلا ينقض الوضوء عند مالك: لَا يَتَوَضَّأُ مِنْ شَيْءٍ مِنْ الطَّعَامِ وَالشَّرَابِ (المدونة، ج 1 ص 114-115)، وقال الباجي: وَالدَّلِيلُ عَلَى مَا نَقُولُهُ أَنَّ هَذَا لَحْمٌ فَلَمْ يَجِبْ بِأَكْلِهِ وُضُوءٌ كَلَحْمِ الضَّأْنِ (المنتقى للباجي، ج 1 ص 65).',
      en: '"When one of you touches his private part, let him make ablution" (Al-Muwaṭṭa\' 2, 58); Ibn Abī Zayd: ablution is obligatory "for touching with pleasure, bodily contact with pleasure, kissing with pleasure, and for touching one\'s private part" (Risāla of Ibn Abī Zayd, p. 10-11). Camel meat, however, does not break ablution for Mālik: "ablution is not made for any food or drink" (al-Mudawwana, vol. 1, p. 114-115); al-Bājī: "it is meat: eating it therefore does not make ablution obligatory, like mutton" (al-Bājī, al-Muntaqā, vol. 1, p. 65).',
    },
    points: 4,
    difficulty: 'hard',
    category: 'wudu',
  },
  {
    id: 'salat-wudu-005',
    question: {
      fr: 'Quel est le jugement du Wudu pour la prière ?',
      ar: 'ما حكم الوضوء للصلاة؟',
      en: 'What is the ruling on Wudu for prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Sunna mu\'akkada', ar: 'سنة مؤكدة', en: 'Confirmed Sunna' } },
      { id: 'b', text: { fr: 'Mustahabb (recommandé)', ar: 'مستحب', en: 'Recommended' } },
      { id: 'c', text: { fr: 'Wajib (obligatoire) et condition de validité', ar: 'واجب وشرط لصحة الصلاة', en: 'Obligatory and condition for validity' } },
      { id: 'd', text: { fr: 'Mubah (permis)', ar: 'مباح', en: 'Permissible' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Aucune prière n\'est acceptée sans purification » (Muslim 224) ; « la prière de celui qui a eu un ḥadath n\'est pas acceptée tant qu\'il n\'a pas fait ses ablutions » (al-Bukhārī 135).',
      ar: 'قال النبي ﷺ: « لاَ تُقْبَلُ صَلاَةٌ بِغَيْرِ طُهُورٍ » (مسلم 224)، و« لاَ تُقْبَلُ صَلاَةُ مَنْ أَحْدَثَ حَتَّى يَتَوَضَّأَ » (البخاري 135).',
      en: '"No prayer is accepted without purification" (Muslim 224); "the prayer of one who has broken his ablution is not accepted until he performs ablution" (al-Bukhārī 135).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'wudu',
  },
  {
    id: 'salat-wudu-006',
    question: {
      fr: 'Que doit-on essuyer lors du masah (essuyage) de la tête ?',
      ar: 'ماذا يُمسح عند مسح الرأس؟',
      en: 'What should be wiped during the masah (wiping) of the head?',
    },
    options: [
      { id: 'a', text: { fr: 'Toute la tête, d\'avant en arrière ; essuyer les oreilles est une sunna', ar: 'الرأس كله من مقدّمه إلى قفاه، ومسح الأذنين سنة', en: 'The whole head, from front to back; wiping the ears is a sunna' } },
      { id: 'b', text: { fr: 'Seulement le front', ar: 'الجبهة فقط', en: 'Only the forehead' } },
      { id: 'c', text: { fr: 'Seulement le haut de la tête', ar: 'أعلى الرأس فقط', en: 'Only the top of the head' } },
      { id: 'd', text: { fr: 'Seulement l\'arrière de la tête', ar: 'مؤخرة الرأس فقط', en: 'Only the back of the head' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '\'Abd Allāh ibn Zayd : il passa ses mains sur sa tête, d\'avant en arrière : il commença par l\'avant de la tête, alla jusqu\'à la nuque, puis les ramena à l\'endroit d\'où il était parti (al-Bukhārī 185). « Passez les mains mouillées sur vos têtes » [Al-Ma\'ida : 6]. Chez les malikites, l\'essuyage des oreilles fait partie des ablutions comme une sunna (Risāla d\'Ibn Abī Zayd, p. 146 ; Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 170).',
      ar: 'قال عبد الله بن زيد: مسح رأسه بيديه فأقبل بهما وأدبر، بدأ بمقدم رأسه حتى ذهب بهما إلى قفاه ثم ردهما إلى المكان الذي بدأ منه (البخاري 185)، ﴿ وَامْسَحُوا بِرُءُوسِكُمْ ﴾ [المائدة: 6]. ومسح الأذنين سنة عند المالكية، قال ابن أبي زيد: الوضوء للصلاة فريضة… إلا المضمضة والاستنشاق ومسح الأذنين منه فإن ذلك سنة (رسالة ابن أبي زيد، ص 146؛ ابن عبد البر، الكافي، ج 1 ص 170).',
      en: '\'Abd Allāh ibn Zayd: he passed his hands over his head, front to back: he began at the front of the head, went to the nape, then brought them back to where he started (al-Bukhārī 185). "Wipe over your heads" [Al-Ma\'ida : 6]. For the Malikis, wiping the ears is part of ablution as a sunna (Risāla of Ibn Abī Zayd, p. 146; Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 170).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'wudu',
  },
  {
    id: 'salat-wudu-007',
    question: {
      fr: 'Combien de fois le Prophète ﷺ lavait-il généralement chaque membre ?',
      ar: 'كم مرة كان النبي ﷺ يغسل كل عضو عادة؟',
      en: 'How many times did the Prophet ﷺ usually wash each limb?',
    },
    options: [
      { id: 'a', text: { fr: 'Une fois', ar: 'مرة واحدة', en: 'Once' } },
      { id: 'b', text: { fr: 'Deux fois', ar: 'مرتين', en: 'Twice' } },
      { id: 'c', text: { fr: 'Trois fois', ar: 'ثلاث مرات', en: 'Three times' } },
      { id: 'd', text: { fr: 'Quatre fois', ar: 'أربع مرات', en: 'Four times' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le Prophète ﷺ a fait les ablutions une fois pour chaque membre (al-Bukhārī 157), deux fois (al-Bukhārī 158) et trois fois (al-Bukhārī 159). Ibn \'Abd al-Barr : « Les meilleures ablutions sont trois fois trois fois ; ce qui dépasse cela, alors qu\'elles sont complètes, est compté comme une faute et une innovation ; les ablutions deux fois deux fois sont meilleures qu\'une seule fois, et une seule fois complète suffit » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 167). Mālik ne fixait pas de nombre : il demandait que les ablutions soient complètes (al-Mudawwana, t. 1, p. 113).',
      ar: 'توضأ النبي ﷺ مرة مرة (البخاري 157)، ومرتين مرتين (البخاري 158)، وثلاثا ثلاثا (البخاري 159). قال ابن عبد البر: وأفضل الوضوء ثلاثا ثلاثا وما زاد عليها وهي سابغة فتعد اساءة وبدعة، والوضوء مرتين مرتين أفضل منه مرة واحدة ومرة سابغة تجزأ (ابن عبد البر، الكافي، ج 1 ص 167)؛ وقال ابن القاسم: مَا رَأَيْتُ عِنْدَ مَالِكٍ فِي الْغُسْلِ وَالْوُضُوءِ تَوْقِيتًا لَا وَاحِدَةً وَلَا اثْنَتَيْنِ وَلَا ثَلَاثًا، وَلَكِنَّهُ كَانَ يَقُولُ: يَتَوَضَّأُ أَوْ يَغْتَسِلُ وَيُسْبِغُهُمَا جَمِيعًا (المدونة، ج 1 ص 113).',
      en: 'The Prophet ﷺ made ablution once for each limb (al-Bukhārī 157), twice (al-Bukhārī 158) and three times (al-Bukhārī 159). Ibn \'Abd al-Barr: "The best ablution is three times each; what exceeds that, when it is complete, is counted a fault and an innovation; ablution twice each is better than once, and a single complete washing suffices" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 167). Mālik fixed no number: he required the ablution to be complete (al-Mudawwana, vol. 1, p. 113).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'wudu',
  },
  {
    id: 'salat-wudu-008',
    question: {
      fr: 'Que dit-on après avoir terminé le Wudu ?',
      ar: 'ماذا يُقال بعد الانتهاء من الوضوء؟',
      en: 'What is said after completing Wudu?',
    },
    options: [
      { id: 'a', text: { fr: 'Subhan Allah', ar: 'سبحان الله', en: 'Subhan Allah' } },
      { id: 'b', text: { fr: 'La hawla wa la quwwata illa billah', ar: 'لا حول ولا قوة إلا بالله', en: 'La hawla wa la quwwata illa billah' } },
      { id: 'c', text: { fr: 'Astaghfirullah', ar: 'أستغفر الله', en: 'Astaghfirullah' } },
      { id: 'd', text: { fr: 'Ash-hadu an la ilaha illa Allah...', ar: 'أشهد أن لا إله إلا الله...', en: 'Ash-hadu an la ilaha illa Allah...' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Celui d\'entre vous qui fait ses ablutions avec soin puis dit : J\'atteste qu\'il n\'y a de divinité qu\'Allah, Seul, sans associé, et j\'atteste que Muḥammad est Son serviteur et Son messager, les huit portes du Paradis lui sont ouvertes » (Muslim 234).',
      ar: 'قال النبي ﷺ: ما منكم من أحد يتوضأ فيسبغ الوضوء ثم يقول: أشهد أن لا إله إلا الله وحده لا شريك له وأشهد أن محمدا عبده ورسوله، إلا فتحت له أبواب الجنة الثمانية (مسلم 234).',
      en: '"Whoever among you makes ablution thoroughly then says: I bear witness that there is no god but Allah, alone, without partner, and I bear witness that Muḥammad is His servant and messenger, the eight gates of Paradise are opened for him" (Muslim 234).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'wudu',
  },
];

// ============================================
// Questions - Adhan et Iqama
// ============================================

const adhanQuestions: ExamQuestion[] = [
  {
    id: 'salat-adhan-001',
    question: {
      fr: 'Que dit celui qui entend l\'appel à la prière ?',
      ar: 'ماذا يقول من يسمع الأذان؟',
      en: 'What does one say on hearing the call to prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien', ar: 'لا شيء', en: 'Nothing' } },
      { id: 'b', text: { fr: '« Amīn »', ar: 'آمين', en: '"Amīn"' } },
      { id: 'c', text: { fr: 'La même chose que le muezzin', ar: 'مثل ما يقول المؤذن', en: 'The same as the muezzin' } },
      { id: 'd', text: { fr: 'La sourate al-Ikhlāṣ', ar: 'سورة الإخلاص', en: 'Sūrat al-Ikhlāṣ' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quand vous entendez l\'appel, dites la même chose que ce que dit le muezzin » (al-Bukhārī 611, Muslim 383). Mālik comprend ce hadith jusqu\'à « J\'atteste que Muḥammad est le Messager d\'Allah », sans voir de mal à aller au-delà ; pour la suite, on a le choix (al-Mudawwana, t. 1, p. 159).',
      ar: 'قال النبي ﷺ: « إِذَا سَمِعْتُمُ النِّدَاءَ فَقُولُوا مِثْلَ مَا يَقُولُ الْمُؤَذِّنُ » (البخاري 611، مسلم 383). قال مالك: وَمَعْنَى الْحَدِيثِ الَّذِي جَاءَ إذَا أَذَّنَ الْمُؤَذِّنُ فَقُلْ مِثْلَ مَا يَقُولُ إنَّمَا ذَلِكَ إلَى هَذَا الْمَوْضِعِ أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ فِيمَا يَقَعُ بِقَلْبِي وَلَوْ فَعَلَ ذَلِكَ رَجُلٌ لَمْ أَرَ بَأْسًا (المدونة، ج 1 ص 159).',
      en: '"When you hear the call, say the same as what the muezzin says" (al-Bukhārī 611, Muslim 383). Mālik understands this hadith as going up to "I bear witness that Muḥammad is the Messenger of Allah", seeing no harm in going further; for the rest, one has the choice (al-Mudawwana, vol. 1, p. 159).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'adhan',
  },
  {
    id: 'salat-adhan-002',
    question: {
      fr: 'Après l\'appel, que demande-t-on à Allah pour le Prophète ﷺ ?',
      ar: 'ماذا يُسأل للنبي ﷺ بعد الأذان؟',
      en: 'After the call, what does one ask Allah for the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: 'La richesse', ar: 'الغنى', en: 'Wealth' } },
      { id: 'b', text: { fr: 'Al-wasīla et la prééminence, et la station louable promise', ar: 'الوسيلة والفضيلة والمقام المحمود', en: 'Al-wasīla and excellence, and the promised praised station' } },
      { id: 'c', text: { fr: 'Une longue vie', ar: 'طول العمر', en: 'A long life' } },
      { id: 'd', text: { fr: 'Rien', ar: 'لا شيء', en: 'Nothing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Ô Allah, Seigneur de cet appel parfait et de cette prière qui va être accomplie, accorde à Muḥammad al-wasīla et la prééminence, et ressuscite-le à la station louable que Tu lui as promise » : son intercession lui sera due (al-Bukhārī 614).',
      ar: 'قال النبي ﷺ: من قال حين يسمع النداء: اللهم رب هذه الدعوة التامة... آت محمدا الوسيلة والفضيلة وابعثه مقاما محمودا الذي وعدته، « حَلَّتْ لَهُ شَفَاعَتِي يَوْمَ الْقِيَامَةِ » (البخاري 614).',
      en: '"O Allah, Lord of this perfect call and of the prayer about to be established, grant Muḥammad al-wasīla and excellence, and raise him to the praised station You promised him": his intercession becomes due (al-Bukhārī 614).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'adhan',
  },
  {
    id: 'salat-adhan-003',
    question: {
      fr: 'Que reçoit celui qui prie une fois sur le Prophète ﷺ après avoir répondu au muezzin ?',
      ar: 'ما أجر من صلى على النبي ﷺ مرة بعد إجابة المؤذن؟',
      en: 'What does one receive for praying once on the Prophet ﷺ after answering the muezzin?',
    },
    options: [
      { id: 'a', text: { fr: 'Allah prie sur lui dix fois', ar: 'صلى الله عليه بها عشرا', en: 'Allah prays on him ten times' } },
      { id: 'b', text: { fr: 'Rien de particulier', ar: 'لا شيء خاص', en: 'Nothing in particular' } },
      { id: 'c', text: { fr: 'Une seule bonne action', ar: 'حسنة واحدة', en: 'A single good deed' } },
      { id: 'd', text: { fr: 'Il est dispensé de la prière', ar: 'تسقط عنه الصلاة', en: 'He is exempt from the prayer' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Dites la même chose que lui, puis priez sur moi, car celui qui prie sur moi une fois, Allah prie sur lui dix fois » (Muslim 384).',
      ar: 'قال النبي ﷺ: « ثُمَّ صَلُّوا عَلَىَّ فَإِنَّهُ مَنْ صَلَّى عَلَىَّ صَلاَةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا » (مسلم 384).',
      en: '"Say the same as he says, then pray on me, for whoever prays on me once, Allah prays on him ten times" (Muslim 384).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'adhan',
  },
  {
    id: 'salat-adhan-004',
    question: {
      fr: 'D\'après le hadith de Muslim, que répond l\'auditeur quand le muezzin dit « Ḥayya \'alā ṣ-ṣalāh » ?',
      ar: 'ماذا يقول السامع إذا قال المؤذن « حي على الصلاة »، في حديث مسلم؟',
      en: 'According to the hadith in Muslim, what does the listener reply when the muezzin says "Hayya \'ala as-salah"?',
    },
    options: [
      { id: 'a', text: { fr: 'Répéter "Hayya ala as-salah"', ar: 'يكرر "حي على الصلاة"', en: 'Repeat "Hayya ala as-salah"' } },
      { id: 'b', text: { fr: 'Subhan Allah', ar: 'سبحان الله', en: 'Subhan Allah' } },
      { id: 'c', text: { fr: 'Allahu Akbar', ar: 'الله أكبر', en: 'Allahu Akbar' } },
      { id: 'd', text: { fr: 'La hawla wa la quwwata illa billah', ar: 'لا حول ولا قوة إلا بالله', en: 'La hawla wa la quwwata illa billah' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Quand le muezzin dit « Ḥayya \'alā ṣ-ṣalāh » puis « Ḥayya \'alā l-falāḥ », on répond : « Lā ḥawla wa lā quwwata illā billāh » (Muslim 385). Chez Mālik, la réponse va jusqu\'aux deux attestations, et pour ce qui suit, « il a là-dessus de la latitude » : celui qui répond jusqu\'à la fin, comme dans ce hadith, fait bien (al-Mudawwana, t. 1, p. 159).',
      ar: 'إذا قال المؤذن: حي على الصلاة، حي على الفلاح، قال السامع: لا حول ولا قوة إلا بالله (مسلم 385). وعند مالك تكون الإجابة إلى الشهادتين، وما بعدهما واسع: هُوَ مِنْ ذَلِكَ فِي سَعَةٍ أَيْ إنْ شَاءَ فَعَلَ وَإِنْ شَاءَ لَمْ يَفْعَلْ (المدونة، ج 1 ص 159)؛ فمن أجاب إلى آخر الأذان كما في هذا الحديث فقد أحسن.',
      en: 'When the muezzin says "Ḥayya \'alā ṣ-ṣalāh" then "Ḥayya \'alā l-falāḥ", one answers: "Lā ḥawla wa lā quwwata illā billāh" (Muslim 385). For Mālik, the reply goes up to the two testimonies, and for what follows "he has latitude in it": whoever replies to the end, as in this hadith, does well (al-Mudawwana, vol. 1, p. 159).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'adhan',
  },
];

// ============================================
// Questions - La Prière (Salat)
// ============================================

const salatQuestions: ExamQuestion[] = [
  {
    id: 'salat-salat-001',
    question: {
      fr: 'Combien de rak\'at compte la prière du Dhuhr ?',
      ar: 'كم عدد ركعات صلاة الظهر؟',
      en: 'How many rak\'at does the Dhuhr prayer have?',
    },
    options: [
      { id: 'a', text: { fr: '2 rak\'at', ar: 'ركعتان', en: '2 rak\'at' } },
      { id: 'b', text: { fr: '3 rak\'at', ar: '3 ركعات', en: '3 rak\'at' } },
      { id: 'c', text: { fr: '4 rak\'at', ar: '4 ركعات', en: '4 rak\'at' } },
      { id: 'd', text: { fr: '5 rak\'at', ar: '5 ركعات', en: '5 rak\'at' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '\'Ā\'isha : la prière fut prescrite deux rak\'at par deux rak\'at ; la prière du voyage fut maintenue et celle du résident augmentée (al-Bukhārī 350, Muslim 685) : le Dhuhr, le \'Aṣr et le \'Ishā\' comptent quatre rak\'at.',
      ar: 'قالت عائشة: « فُرِضَتِ الصَّلاَةُ رَكْعَتَيْنِ رَكْعَتَيْنِ فِي الْحَضَرِ وَالسَّفَرِ فَأُقِرَّتْ صَلاَةُ السَّفَرِ وَزِيدَ فِي صَلاَةِ الْحَضَرِ » (مسلم 685؛ البخاري 350).',
      en: '\'Ā\'isha: prayer was prescribed as two rak\'as and two rak\'as; the travel prayer was kept and the resident\'s prayer increased (al-Bukhārī 350, Muslim 685): Dhuhr, \'Aṣr and \'Ishā\' have four rak\'as.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'salat',
  },
  {
    id: 'salat-salat-002',
    question: {
      fr: 'Qu\'enseigna le Prophète ﷺ à l\'homme qui priait mal ?',
      ar: 'ماذا علّم النبي ﷺ المسيء صلاته؟',
      en: 'What did the Prophet ﷺ teach the man who prayed badly?',
    },
    options: [
      { id: 'a', text: { fr: 'Le takbīr, la lecture, l\'inclinaison avec tranquillité, le redressement, la prosternation avec tranquillité, l\'assise', ar: 'التكبير، والقراءة، والركوع حتى يطمئن، والاعتدال، والسجود حتى يطمئن، والجلوس', en: 'The takbīr, recitation, bowing with tranquillity, standing straight, prostrating with tranquillity, sitting' } },
      { id: 'b', text: { fr: 'De prier plus vite', ar: 'أن يسرع', en: 'To pray faster' } },
      { id: 'c', text: { fr: 'De ne réciter que la Fātiḥa sans s\'incliner', ar: 'أن يقرأ الفاتحة بلا ركوع', en: 'To recite only the Fātiḥa without bowing' } },
      { id: 'd', text: { fr: 'De prier assis', ar: 'أن يصلي جالسا', en: 'To pray sitting' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Quand tu te lèves pour la prière, dis le takbīr, puis récite ce qui t\'est facile du Coran, puis incline-toi jusqu\'à être tranquille, puis redresse-toi jusqu\'à être droit, puis prosterne-toi jusqu\'à être tranquille… » (al-Bukhārī 757).',
      ar: 'قال النبي ﷺ: « إِذَا قُمْتَ إِلَى الصَّلاَةِ فَكَبِّرْ، ثُمَّ اقْرَأْ مَا تَيَسَّرَ مَعَكَ مِنَ الْقُرْآنِ، ثُمَّ ارْكَعْ حَتَّى تَطْمَئِنَّ رَاكِعًا » (البخاري 757).',
      en: '"When you stand for prayer, say the takbīr, then recite what is easy for you of the Quran, then bow until you are at rest, then rise until you stand straight, then prostrate until you are at rest…" (al-Bukhārī 757).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'salat',
  },
  {
    id: 'salat-salat-003',
    question: {
      fr: 'Quelle sourate est obligatoire dans chaque rak\'a ?',
      ar: 'أي سورة واجبة في كل ركعة؟',
      en: 'Which surah is obligatory in every rak\'a?',
    },
    options: [
      { id: 'a', text: { fr: 'Sourate Al-Ikhlas', ar: 'سورة الإخلاص', en: 'Surah Al-Ikhlas' } },
      { id: 'b', text: { fr: 'Sourate Al-Baqara', ar: 'سورة البقرة', en: 'Surah Al-Baqara' } },
      { id: 'c', text: { fr: 'Sourate Al-Fatiha', ar: 'سورة الفاتحة', en: 'Surah Al-Fatiha' } },
      { id: 'd', text: { fr: 'Sourate An-Nas', ar: 'سورة الناس', en: 'Surah An-Nas' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Pas de prière pour celui qui ne récite pas la Fātiḥa du Livre » (al-Bukhārī 756, Muslim 394).',
      ar: 'قال النبي ﷺ: « لاَ صَلاَةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ » (البخاري 756، مسلم 394).',
      en: '"There is no prayer for one who does not recite the Opening of the Book" (al-Bukhārī 756, Muslim 394).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'salat',
  },
  {
    id: 'salat-salat-004',
    question: {
      fr: 'Que dit-on dans le Ruku ?',
      ar: 'ماذا يُقال في الركوع؟',
      en: 'What is said in Ruku?',
    },
    options: [
      { id: 'a', text: { fr: 'Subhana Rabbi al-Adhim', ar: 'سبحان ربي العظيم', en: 'Subhana Rabbi al-Adhim' } },
      { id: 'b', text: { fr: 'Subhana Rabbi al-A\'la', ar: 'سبحان ربي الأعلى', en: 'Subhana Rabbi al-A\'la' } },
      { id: 'c', text: { fr: 'Allahu Akbar', ar: 'الله أكبر', en: 'Allahu Akbar' } },
      { id: 'd', text: { fr: 'Sami\'a Allahu liman hamidah', ar: 'سمع الله لمن حمده', en: 'Sami\'a Allahu liman hamidah' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Dans le Ruku, le Prophète ﷺ disait "Subhana Rabbi al-Adhim" (Gloire à mon Seigneur le Très Grand) (Muslim 772, hadith de Hudhayfa).',
      ar: 'كان النبي ﷺ يقول في ركوعه "سبحان ربي العظيم" (مسلم 772، من حديث حذيفة).',
      en: 'In Ruku, the Prophet ﷺ used to say "Subhana Rabbi al-Adhim" (Glory to my Lord the Most Great) (Muslim 772, hadith of Hudhayfa).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'salat',
  },
  {
    id: 'salat-salat-005',
    question: {
      fr: 'Que dit-on dans le Sujud ?',
      ar: 'ماذا يُقال في السجود؟',
      en: 'What is said in Sujud?',
    },
    options: [
      { id: 'a', text: { fr: 'Subhana Rabbi al-Adhim', ar: 'سبحان ربي العظيم', en: 'Subhana Rabbi al-Adhim' } },
      { id: 'b', text: { fr: 'Subhana Rabbi al-A\'la', ar: 'سبحان ربي الأعلى', en: 'Subhana Rabbi al-A\'la' } },
      { id: 'c', text: { fr: 'Rabbana atina', ar: 'ربنا آتنا', en: 'Rabbana atina' } },
      { id: 'd', text: { fr: 'La ilaha illa Allah', ar: 'لا إله إلا الله', en: 'La ilaha illa Allah' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Dans le Sujud, le Prophète ﷺ disait "Subhana Rabbi al-A\'la" (Gloire à mon Seigneur le Très Haut) (Muslim 772). Et il a dit : "Le serviteur n\'est jamais aussi proche de son Seigneur que lorsqu\'il est prosterné : multipliez donc les invocations" (Muslim 482).',
      ar: 'كان النبي ﷺ يقول في سجوده "سبحان ربي الأعلى" (مسلم 772)، وقال: "أقرب ما يكون العبد من ربه وهو ساجد فأكثروا الدعاء" (مسلم 482).',
      en: 'In Sujud, the Prophet ﷺ used to say "Subhana Rabbi al-A\'la" (Glory to my Lord the Most High) (Muslim 772). And he said: "The servant is closest to his Lord when he is prostrating, so increase your supplications" (Muslim 482).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'salat',
  },
  {
    id: 'salat-salat-006',
    question: {
      fr: 'Combien de prosternations (sujud) y a-t-il dans chaque rak\'a ?',
      ar: 'كم عدد السجدات في كل ركعة؟',
      en: 'How many prostrations (sujud) are in each rak\'a?',
    },
    options: [
      { id: 'a', text: { fr: '1 prosternation', ar: 'سجدة واحدة', en: '1 prostration' } },
      { id: 'b', text: { fr: '4 prosternations', ar: '4 سجدات', en: '4 prostrations' } },
      { id: 'c', text: { fr: '3 prosternations', ar: '3 سجدات', en: '3 prostrations' } },
      { id: 'd', text: { fr: '2 prosternations', ar: 'سجدتان', en: '2 prostrations' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Dans chaque rak\'a, deux prosternations séparées par une assise : « puis prosterne-toi jusqu\'à être tranquille, puis redresse-toi jusqu\'à être assis tranquille, puis prosterne-toi jusqu\'à être tranquille » (al-Bukhārī 757).',
      ar: 'في كل ركعة سجدتان بينهما جلسة: « ثُمَّ اسْجُدْ حَتَّى تَطْمَئِنَّ سَاجِدًا، ثُمَّ ارْفَعْ حَتَّى تَطْمَئِنَّ جَالِسًا » (البخاري 757).',
      en: 'In each rak\'a, two prostrations separated by a sitting: "then prostrate until you are at rest, then rise until you are sitting at rest, then prostrate until you are at rest" (al-Bukhārī 757).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'salat',
  },
  {
    id: 'salat-salat-007',
    question: {
      fr: 'Quel est le premier acte obligatoire de la prière ?',
      ar: 'ما أول واجب في الصلاة؟',
      en: 'What is the first obligatory act of prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Lever les mains', ar: 'رفع اليدين', en: 'Raising hands' } },
      { id: 'b', text: { fr: 'Réciter du\'a al-istiftah', ar: 'قراءة دعاء الاستفتاح', en: 'Reciting du\'a al-istiftah' } },
      { id: 'c', text: { fr: 'Dire "Allahu Akbar" (Takbirat al-Ihram)', ar: 'قول "الله أكبر" (تكبيرة الإحرام)', en: 'Saying "Allahu Akbar" (Takbirat al-Ihram)' } },
      { id: 'd', text: { fr: 'Réciter la Fatiha', ar: 'قراءة الفاتحة', en: 'Reciting Al-Fatiha' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quand tu te lèves pour la prière, dis le takbīr » (al-Bukhārī 757) : la prière commence par « Allāhu akbar ».',
      ar: 'قال النبي ﷺ: « إِذَا قُمْتَ إِلَى الصَّلاَةِ فَكَبِّرْ » (البخاري 757).',
      en: '"When you stand for prayer, say the takbīr" (al-Bukhārī 757): the prayer begins with "Allāhu akbar".',
    },
    points: 2,
    difficulty: 'easy',
    category: 'salat',
  },
  {
    id: 'salat-salat-008',
    question: {
      fr: 'Vers quelle direction doit-on se tourner pour prier ?',
      ar: 'إلى أي اتجاه يجب التوجه للصلاة؟',
      en: 'Which direction should one face for prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Vers l\'Est', ar: 'نحو الشرق', en: 'Towards the East' } },
      { id: 'b', text: { fr: 'Vers Jérusalem', ar: 'نحو القدس', en: 'Towards Jerusalem' } },
      { id: 'c', text: { fr: 'Vers la Qibla (La Mecque)', ar: 'نحو القبلة (مكة)', en: 'Towards the Qibla (Mecca)' } },
      { id: 'd', text: { fr: 'N\'importe quelle direction', ar: 'أي اتجاه', en: 'Any direction' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Tourne donc ton visage vers la Mosquée sacrée » [Al-Baqara : 144] ; « quand tu te lèves pour la prière, parfais tes ablutions, puis tourne-toi vers la Qibla et dis le takbīr » (al-Bukhārī 6251).',
      ar: '﴿ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ﴾ [البقرة: 144]، وقال النبي ﷺ: « ثُمَّ اسْتَقْبِلِ الْقِبْلَةَ فَكَبِّرْ » (البخاري 6251).',
      en: '"So turn your face toward al-Masjid al-Haram" [Al-Baqara : 144]; "when you stand for prayer, perform ablution well, then face the qibla and say the takbīr" (al-Bukhārī 6251).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'salat',
  },
  {
    id: 'salat-salat-009',
    question: {
      fr: 'Le Prophète ﷺ oublia un jour le premier tashahhud et se leva. Que fit-il ensuite ?',
      ar: 'نسي النبي ﷺ يوما التشهد الأول فقام. فماذا فعل؟',
      en: 'One day the Prophet ﷺ forgot the first tashahhud and stood up. What did he do next?',
    },
    options: [
      { id: 'a', text: { fr: 'Il recommença la prière', ar: 'أعاد الصلاة', en: 'He restarted the prayer' } },
      { id: 'b', text: { fr: 'Il poursuivit, puis fit deux prosternations avant le salut', ar: 'مضى ثم سجد سجدتين قبل السلام', en: 'He continued, then made two prostrations before the salām' } },
      { id: 'c', text: { fr: 'Il revint s\'asseoir après la Fātiḥa', ar: 'رجع فجلس بعد الفاتحة', en: 'He went back to sit after the Fātiḥa' } },
      { id: 'd', text: { fr: 'Il ne fit rien', ar: 'لم يفعل شيئا', en: 'He did nothing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Abd Allāh ibn Buḥayna : il se leva après deux rak\'at sans s\'asseoir, les gens se levèrent avec lui ; à la fin, avant le salut, il fit deux prosternations (al-Bukhārī 1224). Le dernier tashahhud, lui, précède le salut final (al-Bukhārī 831).',
      ar: 'قال عبد الله ابن بحينة: قام النبي ﷺ من اثنتين ولم يجلس، فقام الناس معه، فلما قضى صلاته سجد سجدتين قبل أن يسلّم (البخاري 1224)، والتشهد الأخير قبل السلام (البخاري 831).',
      en: '\'Abd Allāh ibn Buḥayna: he stood after two rak\'as without sitting, the people stood with him; at the end, before the salām, he made two prostrations (al-Bukhārī 1224). The final tashahhud precedes the final salām (al-Bukhārī 831).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'salat',
  },
  {
    id: 'salat-salat-010',
    question: {
      fr: 'Comment termine-t-on la prière ?',
      ar: 'كيف تُختم الصلاة؟',
      en: 'How does one end the prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Par le Taslim (As-salamu alaykum)', ar: 'بالتسليم (السلام عليكم)', en: 'With Taslim (As-salamu alaykum)' } },
      { id: 'b', text: { fr: 'Par le Takbir', ar: 'بالتكبير', en: 'With Takbir' } },
      { id: 'c', text: { fr: 'Par le Sujud', ar: 'بالسجود', en: 'With Sujud' } },
      { id: 'd', text: { fr: 'Par le Du\'a', ar: 'بالدعاء', en: 'With Du\'a' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Abī Zayd : « Puis tu dis “As-salāmu \'alaykum”, une seule salutation, vers ta droite, en la dirigeant face à toi, en tournant un peu la tête vers la droite ; c\'est ainsi que font l\'imam et celui qui prie seul » ; celui qui prie derrière l\'imam en fait une vers la droite, en rend une à l\'imam et une à celui qui l\'a salué sur sa gauche (Risāla d\'Ibn Abī Zayd, p. 30-31).',
      ar: 'قال ابن أبي زيد: ثم تقول السلام عليكم تسليمة واحدة عن يمينك تقصد بها قبالة وجهك وتتيامن برأسك قليلا هكذا يفعل الإمام والرجل وحده؛ وأما المأموم فيسلم واحدة يتيامن بها، ويرد أخرى على الإمام، ويرد على من كان سلم عليه على يساره (رسالة ابن أبي زيد، ص 30-31).',
      en: 'Ibn Abī Zayd: "Then you say \'As-salāmu \'alaykum\', a single salutation, to your right, directing it in front of you, turning your head slightly to the right; this is what the imam and the one praying alone do"; the one praying behind the imam makes one to the right, returns one to the imam and one to whoever greeted him on his left (Risāla of Ibn Abī Zayd, p. 30-31).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'salat',
  },
  {
    id: 'salat-salat-011',
    question: {
      fr: 'Qu\'est-ce qui annule la prière ?',
      ar: 'ما الذي يُبطل الصلاة؟',
      en: 'What invalidates the prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Tousser involontairement', ar: 'السعال غير المتعمد', en: 'Coughing involuntarily' } },
      { id: 'b', text: { fr: 'Pleurer par crainte d\'Allah', ar: 'البكاء من خشية الله', en: 'Crying from fear of Allah' } },
      { id: 'c', text: { fr: 'Bouger légèrement', ar: 'الحركة الخفيفة', en: 'Slight movement' } },
      { id: 'd', text: { fr: 'Parler volontairement', ar: 'الكلام عمداً', en: 'Speaking deliberately' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Mu\'āwiya ibn al-Ḥakam répondit à un homme qui éternuait pendant la prière ; le Prophète ﷺ lui dit ensuite : « Cette prière ne convient à rien des paroles des gens ; elle n\'est que glorification, takbīr et récitation du Coran » (Muslim 537).',
      ar: 'قال النبي ﷺ لمعاوية بن الحكم: « إِنَّ هَذِهِ الصَّلاَةَ لاَ يَصْلُحُ فِيهَا شَىْءٌ مِنْ كَلاَمِ النَّاسِ » (مسلم 537).',
      en: 'Mu\'āwiya ibn al-Ḥakam answered a man who sneezed during prayer; the Prophet ﷺ then told him: "Nothing of people\'s speech is fitting in this prayer; it is only glorification, takbīr and recitation of the Quran" (Muslim 537).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'salat',
  },
  {
    id: 'salat-salat-012',
    question: {
      fr: 'Quelle est la condition concernant les vêtements pour la prière ?',
      ar: 'ما شرط اللباس للصلاة؟',
      en: 'What is the condition regarding clothing for prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Porter des vêtements blancs', ar: 'لبس ثياب بيضاء', en: 'Wear white clothes' } },
      { id: 'b', text: { fr: 'Se couvrir d\'une tenue pure ; la femme pubère prie voilée', ar: 'ستر العورة بلباس طاهر، والمرأة البالغة تصلي بخمار', en: 'Covering oneself with pure clothing; the adult woman prays veiled' } },
      { id: 'c', text: { fr: 'Porter des vêtements neufs', ar: 'لبس ثياب جديدة', en: 'Wear new clothes' } },
      { id: 'd', text: { fr: 'Aucune condition spécifique', ar: 'لا شرط محدد', en: 'No specific condition' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Ô enfants d\'Adam, dans chaque lieu de Salât portez votre parure » [Al-A\'raf : 31] ; « Allah n\'accepte pas la prière d\'une femme pubère sans voile » (Abū Dāwūd 641) ; « et tes vêtements, purifie-les » [Al-Muddathir : 4].',
      ar: '﴿ يَا بَنِي آدَمَ خُذُوا زِينَتَكُمْ عِنْدَ كُلِّ مَسْجِدٍ ﴾ [الأعراف: 31]، و« لاَ يَقْبَلُ اللَّهُ صَلاَةَ حَائِضٍ إِلاَّ بِخِمَارٍ » (أبو داود 641)، ﴿ وَثِيَابَكَ فَطَهِّرْ ﴾ [المدثر: 4].',
      en: '"O children of Adam, take your adornment at every masjid" [Al-A\'raf : 31]; "Allah does not accept the prayer of a woman who has reached puberty without a head-covering" (Abū Dāwūd 641); "and your clothing purify" [Al-Muddathir : 4].',
    },
    points: 3,
    difficulty: 'medium',
    category: 'salat',
  },
];

// ============================================
// Questions - Sujud Sahw
// ============================================

const sujudSahwQuestions: ExamQuestion[] = [
  {
    id: 'salat-sahw-001',
    question: {
      fr: 'Qu\'est-ce que le Sujud as-Sahw ?',
      ar: 'ما هو سجود السهو؟',
      en: 'What is Sujud as-Sahw?',
    },
    options: [
      { id: 'a', text: { fr: 'Deux prosternations pour compenser une erreur dans la prière', ar: 'سجدتان لتعويض خطأ في الصلاة', en: 'Two prostrations to compensate for a mistake in prayer' } },
      { id: 'b', text: { fr: 'Une prosternation de remerciement', ar: 'سجدة شكر', en: 'A prostration of thanks' } },
      { id: 'c', text: { fr: 'Les prosternations normales de la prière', ar: 'السجود العادي في الصلاة', en: 'Normal prostrations of prayer' } },
      { id: 'd', text: { fr: 'Une prosternation après la récitation du Coran', ar: 'سجدة بعد قراءة القرآن', en: 'A prostration after Quran recitation' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Pour une rak\'a en trop, le Prophète ﷺ fit deux prosternations après le salut (al-Bukhārī 1226) ; pour un oubli du premier tashahhud, deux prosternations avant le salut (al-Bukhārī 1224).',
      ar: 'سجد النبي ﷺ سجدتين بعد السلام لما صلى خمسا (البخاري 1226)، وقبل السلام لما ترك التشهد الأول (البخاري 1224).',
      en: 'For an extra rak\'a, the Prophet ﷺ made two prostrations after the salām (al-Bukhārī 1226); for forgetting the first tashahhud, two prostrations before the salām (al-Bukhārī 1224).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'sujud-sahw',
  },
  {
    id: 'salat-sahw-002',
    question: {
      fr: 'Quand fait-on le Sujud as-Sahw avant le Taslim ?',
      ar: 'متى يُسجد سجود السهو قبل السلام؟',
      en: 'When is Sujud as-Sahw performed before Taslim?',
    },
    options: [
      { id: 'a', text: { fr: 'En cas d\'ajout dans la prière', ar: 'في حالة الزيادة', en: 'In case of addition to prayer' } },
      { id: 'b', text: { fr: 'En cas d\'omission (Naqsan)', ar: 'في حالة النقصان', en: 'In case of omission (Naqsan)' } },
      { id: 'c', text: { fr: 'Toujours après le Taslim', ar: 'دائماً بعد السلام', en: 'Always after Taslim' } },
      { id: 'd', text: { fr: 'Jamais avant le Taslim', ar: 'أبداً قبل السلام', en: 'Never before Taslim' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : « Tout oubli qui est un manque dans la prière, sa prosternation est avant le salut ; et tout oubli qui est un ajout, sa prosternation est après le salut » (Al-Muwaṭṭa\' 3, 44) ; Ibn Buḥayna (al-Bukhārī 1224).',
      ar: 'قال مالك: كل سهو كان نقصانا من الصلاة فإن سجوده قبل السلام، وكل سهو كان زيادة في الصلاة فإن سجوده بعد السلام (الموطأ 3، 44)، وسجد النبي ﷺ قبل السلام لما ترك التشهد الأول (البخاري 1224).',
      en: 'Mālik: "Every forgetfulness that is a deficiency in the prayer, its prostration is before the salām; and every forgetfulness that is an addition, its prostration is after the salām" (Al-Muwaṭṭa\' 3, 44); Ibn Buḥayna (al-Bukhārī 1224).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'sujud-sahw',
  },
  {
    id: 'salat-sahw-003',
    question: {
      fr: 'Que fait-on si on doute du nombre de rak\'at effectuées ?',
      ar: 'ماذا يُفعل عند الشك في عدد الركعات؟',
      en: 'What should one do if unsure about the number of rak\'at performed?',
    },
    options: [
      { id: 'a', text: { fr: 'Recommencer la prière', ar: 'إعادة الصلاة', en: 'Restart the prayer' } },
      { id: 'b', text: { fr: 'Se baser sur le nombre le plus petit, compléter, puis se prosterner deux fois après le salut', ar: 'البناء على الأقل وإتمام الصلاة ثم السجود سجدتين بعد السلام', en: 'Build on the lower number, complete, then prostrate twice after the salām' } },
      { id: 'c', text: { fr: 'Se baser sur le nombre le plus grand', ar: 'البناء على الأكثر', en: 'Base on the larger number' } },
      { id: 'd', text: { fr: 'Ignorer le doute et terminer', ar: 'تجاهل الشك والانتهاء', en: 'Ignore the doubt and finish' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Quand l\'un de vous doute dans sa prière et ne sait pas combien il a prié, trois ou quatre, qu\'il rejette le doute et se base sur ce dont il est certain » (Muslim 571). Chez Mālik, les deux prosternations se font ici après le salut, car la rak\'a ajoutée est peut-être en trop : « Celui qui ne sait pas ce qu\'il a prié, trois rak\'as ou quatre, se base sur la certitude, prie ce dont il doute en ajoutant une quatrième, et se prosterne après son salut » (Risāla d\'Ibn Abī Zayd, p. 38) ; al-Bājī comprend le « salut » du hadith comme celui du tashahhud (al-Bājī, al-Muntaqā, t. 1, p. 177).',
      ar: 'قال النبي ﷺ: « إِذَا شَكَّ أَحَدُكُمْ فِي صَلاَتِهِ فَلَمْ يَدْرِ كَمْ صَلَّى ثَلاَثًا أَمْ أَرْبَعًا فَلْيَطْرَحِ الشَّكَّ وَلْيَبْنِ عَلَى مَا اسْتَيْقَنَ » (مسلم 571). والسجود عند مالك هنا بعد السلام، قال ابن أبي زيد: ومن لم يدر ما صلى أثلاث ركعات أم أربعا بنى على اليقين وصلى ما شك فيه وأتى برابعة وسجد بعد سلامه (رسالة ابن أبي زيد، ص 38)؛ وقال الباجي: إنْ كَانَتْ رَابِعَةً فَالسَّجْدَتَانِ تَرْغِيمُ الشَّيْطَانِ دَلِيلٌ أَيْضًا عَلَى أَنَّ السَّهْوَ بَعْدَ السَّلَامِ (المنتقى للباجي، ج 1 ص 177).',
      en: '"When one of you doubts in his prayer and does not know how much he has prayed, three or four, let him cast aside the doubt and build on what he is certain of" (Muslim 571). For Mālik, the two prostrations here come after the salām, since the added rak\'a may be one too many: "Whoever does not know what he has prayed, three rak\'as or four, builds on certainty, prays what he doubts by adding a fourth, and prostrates after his salām" (Risāla of Ibn Abī Zayd, p. 38); al-Bājī understands the "salām" of the hadith as that of the tashahhud (al-Bājī, al-Muntaqā, vol. 1, p. 177).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'sujud-sahw',
  },
  {
    id: 'salat-sahw-004',
    question: {
      fr: 'Si l\'imam fait une erreur et se prosterne pour l\'oubli, que doivent faire ceux qui prient derrière lui ?',
      ar: 'إذا أخطأ الإمام وسجد للسهو، ماذا يفعل المأمومون؟',
      en: 'If the imam makes a mistake and prostrates for forgetfulness, what should those praying behind him do?',
    },
    options: [
      { id: 'a', text: { fr: 'Ignorer le sujud de l\'imam', ar: 'تجاهل سجود الإمام', en: 'Ignore the imam\'s sujud' } },
      { id: 'b', text: { fr: 'Le suivre dans le Sujud as-Sahw', ar: 'متابعته في سجود السهو', en: 'Follow him in Sujud as-Sahw' } },
      { id: 'c', text: { fr: 'Faire leur propre Sujud séparément', ar: 'السجود منفردين', en: 'Do their own Sujud separately' } },
      { id: 'd', text: { fr: 'Quitter la prière', ar: 'الخروج من الصلاة', en: 'Leave the prayer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« L\'imam n\'a été établi que pour être suivi » (al-Bukhārī 378) ; quand il oublia le premier tashahhud, les gens se levèrent avec lui et il se prosterna (al-Bukhārī 1224).',
      ar: 'قال النبي ﷺ: إنما جعل الإمام ليؤتم به (البخاري 378)، ولما نسي التشهد الأول قام الناس معه (البخاري 1224).',
      en: '"The imam is appointed only to be followed" (al-Bukhārī 378); when he forgot the first tashahhud, the people stood with him and he prostrated (al-Bukhārī 1224).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'sujud-sahw',
  },
];

// ============================================
// Questions - Prières Surérogatoires
// ============================================

const nawafilQuestions: ExamQuestion[] = [
  {
    id: 'salat-nawafil-001',
    question: {
      fr: 'Mālik fixait-il un nombre de rak\'at pour les prières surérogatoires avant et après les prières obligatoires ?',
      ar: 'هل كان مالك يوقّت عددًا من الركعات للنوافل قبل الفرائض وبعدها؟',
      en: 'Did Mālik fix a number of rak\'at for the voluntary prayers before and after the obligatory prayers?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, douze rak\'at chaque jour', ar: 'نعم، اثنتا عشرة ركعة كل يوم', en: 'Yes, twelve rak\'at each day' } },
      { id: 'b', text: { fr: 'Oui, dix rak\'at chaque jour', ar: 'نعم، عشر ركعات كل يوم', en: 'Yes, ten rak\'at each day' } },
      { id: 'c', text: { fr: 'Non : les plus appuyées, après le Witr, sont les deux rak\'at du Fajr et deux rak\'at après le Maghrib', ar: 'لا، وأوكدها بعد الوتر ركعتا الفجر وركعتان بعد المغرب', en: 'No: the most emphasised, after Witr, are the two rak\'at of Fajr and two rak\'at after Maghrib' } },
      { id: 'd', text: { fr: 'Oui, quatorze rak\'at chaque jour', ar: 'نعم، أربع عشرة ركعة كل يوم', en: 'Yes, fourteen rak\'at each day' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'On demanda à Ibn al-Qāsim si Mālik fixait un nombre de rak\'at avant ou après le Dhuhr, avant l\'Asr, après le Maghrib ou après l\'Isha : « Non. Ce sont les gens d\'Irak qui fixent des nombres en cela » (al-Mudawwana, t. 1, p. 188). Ibn \'Abd al-Barr : « Le plus appuyé de tout cela chez Mālik, après le Witr, ce sont les deux rak\'as du Fajr et deux rak\'as après le Maghrib ; et toute prière surérogatoire est meilleure dans les maisons » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 260). Le mérite reste immense : « Tout serviteur musulman qui prie pour Allah, chaque jour, douze rak\'at surérogatoires en dehors de l\'obligatoire, Allah lui bâtit une maison au Paradis » (Muslim 728).',
      ar: 'سُئل ابن القاسم: هَلْ كَانَ مَالِكٌ يُوَقِّتُ قَبْلَ الظُّهْرِ لِلنَّافِلَةِ رَكَعَاتٍ مَعْلُومَاتٍ أَوْ بَعْدَ الظُّهْرِ أَوْ قَبْلَ الْعَصْرِ أَوْ بَعْدَ الْمَغْرِبِ فِيمَا بَيْنَ الْمَغْرِبِ وَالْعِشَاءِ أَوْ بَعْدَ الْعِشَاءِ؟ قَالَ: لَا، قَالَ: وَإِنَّمَا يُوَقِّتُ فِي هَذَا أَهْلُ الْعِرَاقِ (المدونة، ج 1 ص 188). وقال ابن عبد البر: وأوكد ذلك كله عند مالك بعد الوتر ركعتا الفجر وركعتان بعد المغرب والتطوع كله في البيوت أفضل (ابن عبد البر، الكافي، ج 1 ص 260). وفضلها عظيم: « مَا مِنْ عَبْدٍ مُسْلِمٍ يُصَلِّي لِلَّهِ كُلَّ يَوْمٍ ثِنْتَىْ عَشْرَةَ رَكْعَةً تَطَوُّعًا غَيْرَ فَرِيضَةٍ إِلاَّ بَنَى اللَّهُ لَهُ بَيْتًا فِي الْجَنَّةِ » (مسلم 728).',
      en: 'Ibn al-Qāsim was asked whether Mālik fixed a number of rak\'at before or after Dhuhr, before \'Asr, after Maghrib or after \'Isha: "No. It is the people of Iraq who fix numbers in this" (al-Mudawwana, vol. 1, p. 188). Ibn \'Abd al-Barr: "The most emphasised of all this for Mālik, after Witr, are the two rak\'as of Fajr and two rak\'as after Maghrib; and all voluntary prayer is better at home" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 260). The merit remains immense: "No Muslim servant prays for Allah each day twelve voluntary rak\'at besides the obligatory, but Allah builds for him a house in Paradise" (Muslim 728).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'nawafil',
  },
  {
    id: 'salat-nawafil-002',
    question: {
      fr: 'Quelle est la meilleure des prières surérogatoires après les obligatoires ?',
      ar: 'ما أفضل صلاة التطوع بعد الفريضة؟',
      en: 'What is the best voluntary prayer after the obligatory ones?',
    },
    options: [
      { id: 'a', text: { fr: 'La prière de Duha', ar: 'صلاة الضحى', en: 'Duha prayer' } },
      { id: 'b', text: { fr: 'La prière de Tahajjud (prière de nuit)', ar: 'صلاة التهجد (قيام الليل)', en: 'Tahajjud (night prayer)' } },
      { id: 'c', text: { fr: 'La prière de l\'Eid', ar: 'صلاة العيد', en: 'Eid prayer' } },
      { id: 'd', text: { fr: 'La prière du Witr', ar: 'صلاة الوتر', en: 'Witr prayer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« La meilleure prière, après la prière prescrite, est la prière de la nuit » (Muslim 1163).',
      ar: 'قال النبي ﷺ: أفضل الصلاة بعد الفريضة صلاة الليل (مسلم 1163).',
      en: '"The best prayer after the obligatory prayer is the night prayer" (Muslim 1163).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'nawafil',
  },
  {
    id: 'salat-nawafil-003',
    question: {
      fr: 'Comment se prie le Witr selon Mālik ?',
      ar: 'كيف يكون الوتر عند مالك؟',
      en: 'How is Witr prayed according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Une rak\'a, précédée d\'au moins deux rak\'at (le shaf\') suivies du salut', ar: 'ركعة واحدة يسبقها شفع، أقلّه ركعتان يسلّم منهما', en: 'One rak\'a, preceded by at least two rak\'at (the shaf\') ending with the salām' } },
      { id: 'b', text: { fr: 'Une seule rak\'a, sans rien avant elle', ar: 'ركعة واحدة ليس قبلها شيء', en: 'A single rak\'a with nothing before it' } },
      { id: 'c', text: { fr: 'Toujours neuf rak\'at d\'un seul tenant', ar: 'تسع ركعات متصلة دائمًا', en: 'Always nine rak\'at in one go' } },
      { id: 'd', text: { fr: 'Deux rak\'at seulement', ar: 'ركعتان فقط', en: 'Only two rak\'at' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« La prière de la nuit se fait deux par deux ; si l\'un de vous craint l\'aube, qu\'il prie une rak\'a qui rend impair ce qu\'il a prié » (al-Bukhārī 990). Mālik : « Personne ne doit faire le Witr d\'une seule rak\'a sans rien avant elle, ni en résidence ni en voyage ; mais on prie deux rak\'as, puis on fait le salut, puis on fait le Witr d\'une rak\'a » (al-Mudawwana, t. 1, p. 212) ; « le minimum du shaf\' est deux rak\'as » (Risāla d\'Ibn Abī Zayd, p. 34).',
      ar: 'قال النبي ﷺ: « صَلاَةُ اللَّيْلِ مَثْنَى مَثْنَى، فَإِذَا خَشِيَ أَحَدُكُمُ الصُّبْحَ صَلَّى رَكْعَةً وَاحِدَةً تُوتِرُ لَهُ مَا قَدْ صَلَّى » (البخاري 990). وقال مالك: لَا يَنْبَغِي لِأَحَدٍ أَنْ يُوتِرَ بِوَاحِدَةٍ لَيْسَ قَبْلَهَا شَيْءٌ لَا فِي حَضَرٍ وَلَا فِي سَفَرٍ، وَلَكِنْ يُصَلَّى رَكْعَتَيْنِ ثُمَّ يُسَلِّمُ ثُمَّ يُوتِرُ بِوَاحِدَةٍ (المدونة، ج 1 ص 212)؛ وقال ابن أبي زيد: وأقل الشفع ركعتان (رسالة ابن أبي زيد، ص 34).',
      en: '"The night prayer is two by two; if one of you fears the dawn, let him pray one rak\'a that makes odd what he has prayed" (al-Bukhārī 990). Mālik: "No one should pray Witr as a single rak\'a with nothing before it, whether resident or travelling; rather one prays two rak\'as, then says the salām, then prays Witr with one rak\'a" (al-Mudawwana, vol. 1, p. 212); "the minimum of the shaf\' is two rak\'as" (Risāla of Ibn Abī Zayd, p. 34).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'nawafil',
  },
  {
    id: 'salat-nawafil-004',
    question: {
      fr: 'Quel est le jugement de la prière de Duha ?',
      ar: 'ما حكم صلاة الضحى؟',
      en: 'What is the ruling on Duha prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Obligatoire', ar: 'واجبة', en: 'Obligatory' } },
      { id: 'b', text: { fr: 'Recommandée : le Prophète ﷺ la recommanda à Abū Hurayra', ar: 'مستحبة، أوصى بها النبي ﷺ أبا هريرة', en: 'Recommended: the Prophet ﷺ advised Abū Hurayra to pray it' } },
      { id: 'c', text: { fr: 'Makruh (déconseillée)', ar: 'مكروهة', en: 'Makruh (disliked)' } },
      { id: 'd', text: { fr: 'Interdite', ar: 'محرمة', en: 'Forbidden' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Abū Hurayra : « Mon ami intime ﷺ m\'a recommandé trois choses : jeûner trois jours par mois, les deux rak\'at du Ḍuḥā, et le Witr avant de dormir » (al-Bukhārī 1981, Muslim 721).',
      ar: 'قال أبو هريرة: أوصاني خليلي ﷺ بثلاث: صيام ثلاثة أيام من كل شهر، وركعتي الضحى، وأن أوتر قبل أن أنام (البخاري 1981، مسلم 721).',
      en: 'Abū Hurayra: "My close friend ﷺ advised me to do three things: fast three days each month, the two rak\'as of Ḍuḥā, and the Witr before sleeping" (al-Bukhārī 1981, Muslim 721).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'nawafil',
  },
];

// ============================================
// Import des questions de prières spéciales
// ============================================

import { allSpecialPrayersQuestions } from './questions-special-prayers';

// ============================================
// Questions - Prière en Congrégation (Jamā'ah)
// ============================================

const congregationQuestions: ExamQuestion[] = [
  {
    id: 'salat-congregation-001',
    question: {
      fr: 'Quelle est la récompense de la prière en congrégation comparée à la prière seul ?',
      ar: 'ما أجر صلاة الجماعة مقارنة بصلاة المنفرد؟',
      en: 'What is the reward of congregational prayer compared to praying alone?',
    },
    options: [
      { id: 'a', text: { fr: 'Deux fois plus', ar: 'ضعفان', en: 'Twice as much' } },
      { id: 'b', text: { fr: 'Dix fois plus', ar: 'عشرة أضعاف', en: 'Ten times more' } },
      { id: 'c', text: { fr: '27 fois plus selon un hadith, 25 fois selon un autre', ar: '٢٧ درجة في حديث و٢٥ درجة في آخر', en: '27 times according to one hadith, 25 times according to another' } },
      { id: 'd', text: { fr: '100 fois plus', ar: 'مائة ضعف', en: '100 times more' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« La prière en commun surpasse la prière seul de vingt-sept degrés » (al-Bukhārī 645) ; dans une autre version, de vingt-cinq degrés (al-Bukhārī 646).',
      ar: 'قال النبي ﷺ: « صَلاَةُ الْجَمَاعَةِ تَفْضُلُ صَلاَةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً » (البخاري 645)، وفي رواية بخمس وعشرين (البخاري 646).',
      en: '"Congregational prayer surpasses prayer alone by twenty-seven degrees" (al-Bukhārī 645); in another version, by twenty-five degrees (al-Bukhārī 646).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'congregation',
  },
  {
    id: 'salat-congregation-002',
    question: {
      fr: 'Si vous rejoignez la prière pendant le Ruku (inclinaison), comptez-vous cette Rak\'ah ?',
      ar: 'إذا أدركت الصلاة في الركوع، هل تُحسب الركعة؟',
      en: 'If you join prayer during Ruku (bowing), does this Rak\'ah count?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, vous avez manqué cette Rak\'ah', ar: 'لا، فاتتك هذه الركعة', en: 'No, you missed this Rak\'ah' } },
      { id: 'b', text: { fr: 'Oui, si vous rejoignez l\'imam avant qu\'il ne se relève du Ruku', ar: 'نعم، إذا أدركت الإمام قبل أن يرفع من الركوع', en: 'Yes, if you join imam before he rises from Ruku' } },
      { id: 'c', text: { fr: 'Uniquement pour Fajr', ar: 'لصلاة الفجر فقط', en: 'Only for Fajr' } },
      { id: 'd', text: { fr: 'Uniquement si vous récitez Al-Fatiha', ar: 'فقط إذا قرأت الفاتحة', en: 'Only if you recited Al-Fatiha' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Umar : « Si l\'inclinaison t\'a échappé, la prosternation t\'a échappé » (Al-Muwaṭṭa\' 1, 16) : qui rejoint l\'imam encore incliné a la rak\'a. Abū Bakra, arrivé pendant l\'inclinaison, s\'inclina avant d\'atteindre le rang ; le Prophète ﷺ lui dit : « Qu\'Allah accroisse ton zèle, mais ne recommence pas » (al-Bukhārī 783). On attrape la rak\'a en prononçant le takbīr d\'entrée debout, puis en posant fermement les mains sur les genoux avant que l\'imam ne relève la tête (al-Bājī, al-Muntaqā, t. 1, p. 20).',
      ar: 'قال ابن عمر: إذا فاتتك الركعة فقد فاتتك السجدة (الموطأ 1، 16)، وركع أبو بكرة قبل أن يصل إلى الصف فقال له النبي ﷺ: « زَادَكَ اللَّهُ حِرْصًا وَلاَ تَعُدْ » (البخاري 783). قال الباجي: وَأَمَّا إدْرَاكُهُ صَلَاةَ الْإِمَامِ فَهُوَ أَنْ يُكَبِّرَ لِإِحْرَامِهِ قَائِمًا ثُمَّ يُمَكِّنَ يَدَيْهِ مِنْ رُكْبَتَيْهِ رَاكِعًا قَبْلَ أَنْ يَرْفَعَ الْإِمَامُ رَأْسَهُ مِنْ الرُّكُوعِ قَالَهُ ابْنُ الْقَاسِمِ عَنْ مَالِكٍ (المنتقى للباجي، ج 1 ص 20).',
      en: 'Ibn \'Umar: "If the bowing has escaped you, the prostration has escaped you" (Al-Muwaṭṭa\' 1, 16): whoever joins the imam while still bowing has the rak\'a. Abū Bakra, arriving during the bowing, bowed before reaching the row; the Prophet ﷺ told him: "May Allah increase your eagerness, but do not repeat it" (al-Bukhārī 783). One catches the rak\'a by saying the opening takbīr standing, then placing the hands firmly on the knees before the imam raises his head (al-Bājī, al-Muntaqā, vol. 1, p. 20).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'congregation',
  },
  {
    id: 'salat-congregation-003',
    question: {
      fr: 'Que doit faire un Ma\'mum (fidèle) s\'il remarque que l\'Imam a oublié une prosternation ?',
      ar: 'ماذا يفعل المأموم إذا لاحظ أن الإمام نسي سجدة؟',
      en: 'What should a Ma\'mum (follower) do if he notices the Imam forgot a prostration?',
    },
    options: [
      { id: 'a', text: { fr: 'Il doit immédiatement crier "Subhanallah !"', ar: 'يجب أن يصرخ "سبحان الله!" فورا', en: 'Must immediately shout "Subhanallah!"' } },
      { id: 'b', text: { fr: 'Dire « Subḥān Allāh », qu\'il soit homme ou femme', ar: 'يقول: سبحان الله، رجلا كان أو امرأة', en: 'Say "Subhan Allah", whether a man or a woman' } },
      { id: 'c', text: { fr: 'Il ne doit rien faire, l\'imam fera Sujud Sahw', ar: 'لا يفعل شيئا، الإمام سيسجد للسهو', en: 'Do nothing, imam will do Sujud Sahw' } },
      { id: 'd', text: { fr: 'Il doit quitter la prière et recommencer seul', ar: 'يترك الصلاة ويعيدها منفردا', en: 'Must leave prayer and restart alone' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Quand j\'oublie, rappelez-le-moi » (al-Bukhārī 401). Le hadith dit : « le tasbīḥ est pour les hommes, et le battement des mains pour les femmes » (al-Bukhārī 1203, Muslim 422) ; mais Mālik était d\'avis que la glorification vaut pour les hommes et les femmes ensemble, d\'après la parole « Que celui à qui il arrive quelque chose dans sa prière dise Subḥān Allāh » (al-Mudawwana, t. 1, p. 190).',
      ar: 'قال النبي ﷺ: « فَإِذَا نَسِيتُ فَذَكِّرُونِي » (البخاري 401)، وقال: « التَّسْبِيحُ لِلرِّجَالِ وَالتَّصْفِيقُ لِلنِّسَاءِ » (البخاري 1203، مسلم 422)؛ وقال ابن القاسم: كَانَ مَالِكٌ يُضَعِّفُ التَّصْفِيقَ لِلنِّسَاءِ… وَكَانَ يَرَى التَّسْبِيحَ لِلرِّجَالِ وَالنِّسَاءِ جَمِيعًا (المدونة، ج 1 ص 190).',
      en: '"When I forget, remind me" (al-Bukhārī 401). The hadith says: "tasbīḥ is for men, and clapping is for women" (al-Bukhārī 1203, Muslim 422); but Mālik held that glorification applies to men and women alike, on the basis of the saying "Whoever is troubled by something in his prayer, let him say Subḥān Allāh" (al-Mudawwana, vol. 1, p. 190).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'congregation',
  },
  {
    id: 'salat-congregation-004',
    question: {
      fr: 'Que dit le Prophète ﷺ de l\'alignement des rangs ?',
      ar: 'ماذا قال النبي ﷺ في تسوية الصفوف؟',
      en: 'What did the Prophet ﷺ say about straightening the rows?',
    },
    options: [
      { id: 'a', text: { fr: 'Il est sans importance', ar: 'لا أهمية لها', en: 'It does not matter' } },
      { id: 'b', text: { fr: '« Redressez vos rangs et serrez-vous »', ar: 'أقيموا صفوفكم وتراصوا', en: '"Straighten your rows and close the gaps"' } },
      { id: 'c', text: { fr: 'On ne s\'aligne que le vendredi', ar: 'لا تُسوّى إلا يوم الجمعة', en: 'One aligns only on Friday' } },
      { id: 'd', text: { fr: 'Chacun prie où il veut', ar: 'يصلي كل أحد حيث شاء', en: 'Everyone prays where he likes' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Redressez vos rangs et serrez-vous » (al-Bukhārī 719) ; « vous allez aligner vos rangs, ou Allah mettra la divergence entre vos visages » (al-Bukhārī 717).',
      ar: 'قال النبي ﷺ: « أَقِيمُوا صُفُوفَكُمْ وَتَرَاصُّوا » (البخاري 719)، و« لَتُسَوُّنَّ صُفُوفَكُمْ أَوْ لَيُخَالِفَنَّ اللَّهُ بَيْنَ وُجُوهِكُمْ » (البخاري 717).',
      en: '"Straighten your rows and close the gaps" (al-Bukhārī 719); "you will straighten your rows, or Allah will put division between your faces" (al-Bukhārī 717).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'congregation',
  },
  {
    id: 'salat-congregation-005',
    question: {
      fr: 'Si vous arrivez à la prière de Maghrib alors que l\'imam est dans la 3ème Rak\'ah, combien de Rak\'ah devez-vous rattraper ?',
      ar: 'إذا وصلت لصلاة المغرب والإمام في الركعة الثالثة، كم ركعة تقضي؟',
      en: 'If you arrive at Maghrib prayer while imam is in 3rd Rak\'ah, how many Rak\'ah must you make up?',
    },
    options: [
      { id: 'a', text: { fr: '1 Rak\'ah', ar: 'ركعة واحدة', en: '1 Rak\'ah' } },
      { id: 'b', text: { fr: '2 Rak\'ah', ar: 'ركعتان', en: '2 Rak\'ah' } },
      { id: 'c', text: { fr: '3 Rak\'ah complètes', ar: '٣ ركعات كاملة', en: '3 complete Rak\'ah' } },
      { id: 'd', text: { fr: 'Aucune, vous avez manqué la prière', ar: 'لا شيء، فاتتك الصلاة', en: 'None, you missed the prayer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Ce que vous rattrapez, priez-le ; ce que vous avez manqué, complétez-le » (al-Bukhārī 636, Muslim 602) : ayant prié une rak\'a avec l\'imam, on complète les deux restantes après son salut.',
      ar: 'قال النبي ﷺ: « فَمَا أَدْرَكْتُمْ فَصَلُّوا وَمَا فَاتَكُمْ فَأَتِمُّوا » (البخاري 636، مسلم 602).',
      en: '"What you catch, pray; and what you have missed, complete" (al-Bukhārī 636, Muslim 602): having prayed one rak\'a with the imam, one completes the remaining two after his salām.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'congregation',
  },
  {
    id: 'salat-congregation-006',
    question: {
      fr: 'Peut-on prier en congrégation chez soi avec sa famille ?',
      ar: 'هل يجوز الصلاة جماعة في البيت مع العائلة؟',
      en: 'Can one pray in congregation at home with family?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, la congrégation n\'est valide qu\'à la mosquée', ar: 'لا، الجماعة لا تصح إلا في المسجد', en: 'No, congregation is valid only at mosque' } },
      { id: 'b', text: { fr: 'Oui, c\'est permis et récompensé, mais la mosquée est meilleure', ar: 'نعم، جائز ومأجور، لكن المسجد أفضل', en: 'Yes, it\'s permitted and rewarded, but mosque is better' } },
      { id: 'c', text: { fr: 'Uniquement pour les femmes', ar: 'للنساء فقط', en: 'Only for women' } },
      { id: 'd', text: { fr: 'Uniquement pendant le confinement', ar: 'فقط وقت الحجر', en: 'Only during lockdown' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Anas pria derrière le Prophète ﷺ dans leur maison, avec un orphelin, la vieille femme derrière eux (al-Bukhārī 380). Pour les prières surérogatoires : « la meilleure prière est celle de l\'homme dans sa maison, sauf l\'obligatoire » (al-Bukhārī 731).',
      ar: 'صلى أنس واليتيم خلف النبي ﷺ في بيتهم والعجوز من ورائهم (البخاري 380)، وقال ﷺ: فإن أفضل صلاة المرء في بيته إلا المكتوبة (البخاري 731).',
      en: 'Anas prayed behind the Prophet ﷺ in their house, with an orphan, the old woman behind them (al-Bukhārī 380). For voluntary prayers: "the best prayer is a man\'s prayer in his house, except the obligatory" (al-Bukhārī 731).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'congregation',
  },
  {
    id: 'salat-congregation-007',
    question: {
      fr: 'Où doit se tenir un enfant qui prie en congrégation avec un adulte ?',
      ar: 'أين يقف الطفل الذي يصلي جماعة مع بالغ؟',
      en: 'Where should a child stand when praying in congregation with an adult?',
    },
    options: [
      { id: 'a', text: { fr: 'Devant l\'adulte', ar: 'أمام البالغ', en: 'In front of adult' } },
      { id: 'b', text: { fr: 'À droite de l\'adulte', ar: 'على يمين البالغ', en: 'To the right of adult' } },
      { id: 'c', text: { fr: 'Derrière l\'adulte', ar: 'خلف البالغ', en: 'Behind adult' } },
      { id: 'd', text: { fr: 'N\'importe où', ar: 'في أي مكان', en: 'Anywhere' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Abbās, encore jeune, se plaça à la gauche du Prophète ﷺ, qui le fit passer à sa droite (al-Bukhārī 699, Muslim 763). Ibn Abī Zayd : « L\'homme seul avec l\'imam se tient à sa droite ; deux hommes ou plus se tiennent derrière lui » (Risāla d\'Ibn Abī Zayd, p. 36).',
      ar: 'قام ابن عباس عن يسار النبي ﷺ فجعله عن يمينه (البخاري 699، مسلم 763). وقال ابن أبي زيد: والرجل الواحد مع الإمام يقوم عن يمينه ويقوم الرجلان فأكثر خلفه (رسالة ابن أبي زيد، ص 36).',
      en: 'Ibn \'Abbās, still young, stood to the Prophet\'s ﷺ left, who moved him to his right (al-Bukhārī 699, Muslim 763). Ibn Abī Zayd: "A single man with the imam stands on his right; two men or more stand behind him" (Risāla of Ibn Abī Zayd, p. 36).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'congregation',
  },
  {
    id: 'salat-congregation-008',
    question: {
      fr: 'Tu as prié le Maghrib seul chez toi, puis tu trouves le groupe qui le prie à la mosquée. Que dit Mālik ?',
      ar: 'صليت المغرب وحدك في بيتك، ثم وجدت الجماعة تصليها في المسجد. ماذا قال مالك؟',
      en: 'You prayed Maghrib alone at home, then you find the congregation praying it at the mosque. What did Mālik say?',
    },
    options: [
      { id: 'a', text: { fr: 'Tu le refais avec eux, comme les autres prières', ar: 'تعيدها معهم كسائر الصلوات', en: 'You repeat it with them, like the other prayers' } },
      { id: 'b', text: { fr: 'Tu ne le refais pas : refait, il deviendrait pair', ar: 'لا تعيدها، فإنها إذا أعيدت كانت شفعًا', en: 'You do not repeat it: repeated, it would become even' } },
      { id: 'c', text: { fr: 'Tu le refais seul après eux', ar: 'تعيدها وحدك بعدهم', en: 'You repeat it alone after them' } },
      { id: 'd', text: { fr: 'Tu pries quatre rak\'at avec eux', ar: 'تصلي معهم أربع ركعات', en: 'You pray four rak\'at with them' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : « Je ne vois pas de mal à ce que celui qui a déjà prié chez lui prie avec l\'imam, sauf la prière du Maghrib : s\'il la refait, elle devient paire » (Al-Muwaṭṭa\' 8, 13). Pour les autres prières, Ibn \'Abd al-Barr : « Celui qui a prié seul puis trouve un groupe qui prie cette même prière à son heure, il est bien qu\'il entre et la prie avec eux » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 218).',
      ar: 'قال مالك: « وَلاَ أَرَى بَأْسًا أَنْ يُصَلِّيَ مَعَ الإِمَامِ مَنْ كَانَ قَدْ صَلَّى فِي بَيْتِهِ إِلاَّ صَلاَةَ الْمَغْرِبِ فَإِنَّهُ إِذَا أَعَادَهَا كَانَتْ شَفْعًا » (الموطأ 8، 13). وفي غيرها قال ابن عبد البر: ومن صلى وحده ثم وجد جماعة تصلي تلك الصلاة بعينها في وقتها فحسن له أن يدخل فيصليها معهم (ابن عبد البر، الكافي، ج 1 ص 218).',
      en: 'Mālik: "I see no harm in one who has already prayed at home praying with the imam, except the Maghrib prayer: if he repeats it, it becomes even" (Al-Muwaṭṭa\' 8, 13). For the other prayers, Ibn \'Abd al-Barr: "Whoever has prayed alone and then finds a group praying that same prayer in its time, it is good for him to join and pray it with them" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 218).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'congregation',
  },
  {
    id: 'salat-congregation-009',
    question: {
      fr: 'Les femmes doivent-elles obligatoirement prier à la mosquée ?',
      ar: 'هل يجب على النساء الصلاة في المسجد؟',
      en: 'Must women obligatorily pray at the mosque?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, obligatoire comme pour les hommes', ar: 'نعم، واجب كالرجال', en: 'Yes, obligatory like men' } },
      { id: 'b', text: { fr: 'Non ; mais on ne les empêche pas d\'aller aux mosquées', ar: 'لا، ولكن لا يُمنعن المساجد', en: 'No; but they are not to be prevented from going to the mosques' } },
      { id: 'c', text: { fr: 'Uniquement le vendredi', ar: 'يوم الجمعة فقط', en: 'Only on Friday' } },
      { id: 'd', text: { fr: 'Uniquement pendant Ramadan', ar: 'في رمضان فقط', en: 'Only during Ramadan' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« N\'empêchez pas les servantes d\'Allah d\'aller aux mosquées d\'Allah » (al-Bukhārī 900, Muslim 442). Les femmes priaient derrière le Prophète ﷺ (al-Bukhārī 380).',
      ar: 'قال النبي ﷺ: « لاَ تَمْنَعُوا إِمَاءَ اللَّهِ مَسَاجِدَ اللَّهِ » (البخاري 900، مسلم 442)، وكانت النساء يصلين خلفه (البخاري 380).',
      en: '"Do not prevent the female servants of Allah from the mosques of Allah" (al-Bukhārī 900, Muslim 442). Women prayed behind the Prophet ﷺ (al-Bukhārī 380).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'congregation',
  },
  {
    id: 'salat-congregation-010',
    question: {
      fr: 'Que recommanda le Prophète ﷺ à celui qui dirige la prière ?',
      ar: 'بم أوصى النبي ﷺ من يؤم الناس؟',
      en: 'What did the Prophet ﷺ advise the one who leads the prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'De la prolonger le plus possible', ar: 'أن يطيلها ما استطاع', en: 'To prolong it as much as possible' } },
      { id: 'b', text: { fr: 'D\'alléger, car il y a parmi eux le faible, le malade et l\'homme qui a un besoin', ar: 'أن يخفف، فإن فيهم الضعيف والسقيم وذا الحاجة', en: 'To keep it light, for among them are the weak, the sick and the one with a need' } },
      { id: 'c', text: { fr: 'De réciter toujours al-Baqara', ar: 'أن يقرأ البقرة دائما', en: 'To always recite al-Baqara' } },
      { id: 'd', text: { fr: 'De prier seul', ar: 'أن يصلي وحده', en: 'To pray alone' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Quand l\'un de vous dirige les gens, qu\'il allège, car il y a parmi eux le faible, le malade et l\'âgé ; et quand il prie seul, qu\'il prolonge autant qu\'il veut » (al-Bukhārī 703).',
      ar: 'قال النبي ﷺ: « إِذَا صَلَّى أَحَدُكُمْ لِلنَّاسِ فَلْيُخَفِّفْ، فَإِنَّ مِنْهُمُ الضَّعِيفَ وَالسَّقِيمَ وَالْكَبِيرَ » (البخاري 703).',
      en: '"When one of you leads the people in prayer, let him keep it light, for among them are the weak, the sick and the old; and when he prays alone, let him prolong as he wishes" (al-Bukhārī 703).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'congregation',
  },
];

// ============================================
// Questions - Annulatifs de la Prière (Mubṭilāt)
// ============================================

const invalidatorsQuestions: ExamQuestion[] = [
  {
    id: 'salat-invalidators-001',
    question: {
      fr: 'Qu\'arrive-t-il si vous parlez intentionnellement pendant la prière ?',
      ar: 'ماذا يحدث إذا تكلمت عمدا أثناء الصلاة؟',
      en: 'What happens if you speak intentionally during prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien, vous continuez normalement', ar: 'لا شيء، تستمر عاديا', en: 'Nothing, continue normally' } },
      { id: 'b', text: { fr: 'La prière est annulée et doit être refaite', ar: 'تبطل الصلاة ويجب إعادتها', en: 'Prayer is invalidated and must be redone' } },
      { id: 'c', text: { fr: 'Vous faites Sujud Sahw seulement', ar: 'تسجد للسهو فقط', en: 'You only do Sujud Sahw' } },
      { id: 'd', text: { fr: 'Vous répétez la Rak\'ah', ar: 'تعيد الركعة', en: 'You repeat the Rak\'ah' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Cette prière ne convient à rien des paroles des gens ; elle n\'est que glorification, takbīr et récitation du Coran » (Muslim 537) ; « on nous ordonna le silence et on nous interdit la parole » (al-Bukhārī 1200).',
      ar: 'قال النبي ﷺ: « إِنَّ هَذِهِ الصَّلاَةَ لاَ يَصْلُحُ فِيهَا شَىْءٌ مِنْ كَلاَمِ النَّاسِ » (مسلم 537)، وقال زيد بن أرقم: فأمرنا بالسكوت ونهينا عن الكلام (البخاري 1200).',
      en: '"Nothing of people\'s speech is fitting in this prayer; it is only glorification, takbīr and recitation of the Quran" (Muslim 537); "we were ordered to be silent and forbidden to speak" (al-Bukhārī 1200).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'invalidators',
  },
  {
    id: 'salat-invalidators-002',
    question: {
      fr: 'Que dit le Prophète ﷺ de celui qui passe devant quelqu\'un en prière ?',
      ar: 'ماذا قال النبي ﷺ في المار بين يدي المصلي؟',
      en: 'What did the Prophet ﷺ say about someone who passes in front of a person praying?',
    },
    options: [
      { id: 'a', text: { fr: 'Que ce n\'est rien', ar: 'لا شيء في ذلك', en: 'That it is nothing' } },
      { id: 'b', text: { fr: 'Que la prière du priant est annulée dans tous les cas', ar: 'تبطل صلاة المصلي في كل حال', en: 'That the prayer of the person praying is void in all cases' } },
      { id: 'c', text: { fr: 'Que c\'est recommandé', ar: 'أنه مستحب', en: 'That it is recommended' } },
      { id: 'd', text: { fr: 'S\'il savait ce qu\'il encourt, il préférerait attendre quarante plutôt que de passer devant lui', ar: 'لو يعلم ما عليه لكان أن يقف أربعين خيرا له من أن يمر بين يديه', en: 'If he knew what he incurs, he would prefer to wait forty rather than pass in front of him' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Si celui qui passe devant le priant savait ce qu\'il encourt, il préférerait attendre quarante plutôt que de passer devant lui » (al-Bukhārī 510, Muslim 507).',
      ar: 'قال النبي ﷺ: « لَوْ يَعْلَمُ الْمَارُّ بَيْنَ يَدَىِ الْمُصَلِّي مَاذَا عَلَيْهِ لَكَانَ أَنْ يَقِفَ أَرْبَعِينَ خَيْرًا لَهُ مِنْ أَنْ يَمُرَّ بَيْنَ يَدَيْهِ » (البخاري 510، مسلم 507).',
      en: '"If the one passing in front of a person praying knew what he incurs, he would prefer to wait forty rather than pass in front of him" (al-Bukhārī 510, Muslim 507).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'invalidators',
  },
  {
    id: 'salat-invalidators-003',
    question: {
      fr: 'Que dit le Prophète ﷺ de ceux qui lèvent le regard vers le ciel dans la prière ?',
      ar: 'ماذا قال النبي ﷺ في رفع البصر إلى السماء في الصلاة؟',
      en: 'What did the Prophet ﷺ say about those who raise their gaze to the sky in prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'ils cessent, ou leur vue leur sera ravie', ar: 'لينتهن عن ذلك أو لتخطفن أبصارهم', en: 'Let them stop, or their sight will be snatched away' } },
      { id: 'b', text: { fr: 'Que c\'est une sunna', ar: 'أنه سنة', en: 'That it is a sunna' } },
      { id: 'c', text: { fr: 'Que c\'est permis', ar: 'أنه مباح', en: 'That it is permitted' } },
      { id: 'd', text: { fr: 'Rien', ar: 'لا شيء', en: 'Nothing' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Qu\'ont donc des gens à lever leurs regards vers le ciel dans leur prière ? Qu\'ils cessent, ou leur vue leur sera ravie » (al-Bukhārī 750).',
      ar: 'قال النبي ﷺ: « مَا بَالُ أَقْوَامٍ يَرْفَعُونَ أَبْصَارَهُمْ إِلَى السَّمَاءِ فِي صَلاَتِهِمْ » ثم قال: « لَيَنْتَهُنَّ عَنْ ذَلِكَ أَوْ لَتُخْطَفَنَّ أَبْصَارُهُمْ » (البخاري 750).',
      en: '"What is wrong with people who raise their gaze to the sky in their prayer? Let them stop, or their sight will be snatched away" (al-Bukhārī 750).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'invalidators',
  },
  {
    id: 'salat-invalidators-004',
    question: {
      fr: 'Le Prophète ﷺ priait en portant Umāma, sa petite-fille. Que faisait-il ?',
      ar: 'كان النبي ﷺ يصلي وهو حامل أمامة. فماذا كان يفعل؟',
      en: 'The Prophet ﷺ prayed while carrying Umāma, his granddaughter. What did he do?',
    },
    options: [
      { id: 'a', text: { fr: 'Il interrompait sa prière', ar: 'يقطع صلاته', en: 'He interrupted his prayer' } },
      { id: 'b', text: { fr: 'Il la confiait à quelqu\'un avant de commencer', ar: 'يدفعها إلى أحد قبل أن يكبر', en: 'He handed her to someone before starting' } },
      { id: 'c', text: { fr: 'Il la posait en se prosternant et la reprenait en se relevant', ar: 'إذا سجد وضعها وإذا قام حملها', en: 'He put her down when prostrating and picked her up when standing' } },
      { id: 'd', text: { fr: 'Il refaisait la prière ensuite', ar: 'يعيد الصلاة بعد', en: 'He repeated the prayer afterwards' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quand il se prosternait, il la posait, et quand il se relevait, il la portait » (al-Bukhārī 516, Muslim 543) : un geste utile et léger n\'annule pas la prière.',
      ar: 'كان النبي ﷺ يصلي وهو حامل أمامة، « فَإِذَا سَجَدَ وَضَعَهَا وَإِذَا قَامَ حَمَلَهَا » (البخاري 516، مسلم 543).',
      en: '"When he prostrated he put her down, and when he stood up he carried her" (al-Bukhārī 516, Muslim 543): a useful, light movement does not void the prayer.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'invalidators',
  },
  {
    id: 'salat-invalidators-005',
    question: {
      fr: 'Les gens de Qubā\' priaient le Fajr quand on leur annonça que la qibla avait changé. Que firent-ils ?',
      ar: 'كان أهل قباء في صلاة الصبح فجاءهم من أخبرهم بتحويل القبلة. فماذا فعلوا؟',
      en: 'The people of Qubā\' were praying Fajr when told the qibla had changed. What did they do?',
    },
    options: [
      { id: 'a', text: { fr: 'Ils recommencèrent la prière', ar: 'استأنفوا الصلاة', en: 'They restarted the prayer' } },
      { id: 'b', text: { fr: 'Ils se tournèrent vers la Ka\'ba pendant la prière même', ar: 'استداروا إلى الكعبة وهم في الصلاة', en: 'They turned towards the Ka\'ba during the prayer itself' } },
      { id: 'c', text: { fr: 'Ils l\'ignorèrent', ar: 'لم يلتفتوا', en: 'They ignored it' } },
      { id: 'd', text: { fr: 'Ils prièrent chacun dans une direction', ar: 'صلى كل واحد إلى جهة', en: 'They each prayed in a different direction' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Leurs visages étaient tournés vers le Shām ; ils se tournèrent vers la Ka\'ba » (al-Bukhārī 403) : ils ne savaient pas encore, puis se réorientèrent dès qu\'ils apprirent.',
      ar: 'قال ابن عمر: وكانت وجوههم إلى الشأم فاستداروا إلى الكعبة (البخاري 403).',
      en: '"Their faces were towards the Shām; they turned towards the Ka\'ba" (al-Bukhārī 403): they did not yet know, then reoriented as soon as they learned.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'invalidators',
  },
  {
    id: 'salat-invalidators-006',
    question: {
      fr: 'Si votre Wudu se rompt pendant la prière, que devez-vous faire ?',
      ar: 'إذا انتقض وضوءك أثناء الصلاة، ماذا تفعل؟',
      en: 'If your wudu breaks during prayer, what should you do?',
    },
    options: [
      { id: 'a', text: { fr: 'Continuer la prière normalement', ar: 'الاستمرار في الصلاة عاديا', en: 'Continue prayer normally' } },
      { id: 'b', text: { fr: 'Sortir discrètement, refaire le Wudu, et recommencer la prière', ar: 'الخروج بهدوء، إعادة الوضوء، وإعادة الصلاة', en: 'Exit discreetly, redo wudu, and restart prayer' } },
      { id: 'c', text: { fr: 'Faire Sujud Sahw à la fin', ar: 'سجود السهو في النهاية', en: 'Do Sujud Sahw at end' } },
      { id: 'd', text: { fr: 'Terminer puis refaire le Wudu après', ar: 'إنهاء ثم إعادة الوضوء بعد', en: 'Finish then redo wudu after' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« La prière de celui qui a eu un ḥadath n\'est pas acceptée tant qu\'il n\'a pas fait ses ablutions » (al-Bukhārī 135). Il sort donc, refait ses ablutions et recommence. Le simple doute est un autre cas, sur lequel deux versions sont rapportées de Mālik (al-Bājī, al-Muntaqā, t. 1, p. 54).',
      ar: 'قال النبي ﷺ: « لاَ تُقْبَلُ صَلاَةُ مَنْ أَحْدَثَ حَتَّى يَتَوَضَّأَ » (البخاري 135)؛ فيخرج ويتوضأ ويبتدئ صلاته. وأما مجرد الشك فله حكم آخر، وفيه عن مالك روايتان (المنتقى للباجي، ج 1 ص 54).',
      en: '"The prayer of one who has broken his ablution is not accepted until he performs ablution" (al-Bukhārī 135). So he leaves, renews his ablution and starts again. Mere doubt is another case, on which two versions are reported from Mālik (al-Bājī, al-Muntaqā, vol. 1, p. 54).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'invalidators',
  },
  {
    id: 'salat-invalidators-007',
    question: {
      fr: 'Ajouter intentionnellement un Rukn (pilier) comme une 5ème Rak\'ah dans une prière de 4, qu\'arrive-t-il ?',
      ar: 'زيادة ركن عمدا كركعة خامسة في صلاة رباعية، ماذا يحدث؟',
      en: 'Intentionally adding a Rukn (pillar) like a 5th Rak\'ah in a 4-Rak\'ah prayer, what happens?',
    },
    options: [
      { id: 'a', text: { fr: 'La prière est annulée', ar: 'تبطل الصلاة', en: 'Prayer is invalidated' } },
      { id: 'b', text: { fr: 'On fait Sujud Sahw et la prière est valide', ar: 'سجود السهو والصلاة صحيحة', en: 'Do Sujud Sahw and prayer is valid' } },
      { id: 'c', text: { fr: 'On considère la 5ème comme prière surérogatoire', ar: 'تُعتبر الخامسة نافلة', en: 'Consider 5th as voluntary prayer' } },
      { id: 'd', text: { fr: 'Rien, on continue normalement', ar: 'لا شيء، نستمر عاديا', en: 'Nothing, continue normally' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Par oubli, le Prophète ﷺ pria le Dhuhr en cinq rak\'at ; on le lui dit, et il fit deux prosternations après le salut (al-Bukhārī 1226). Mālik : celui qui, par oubli, a prié une cinquième rak\'a revient s\'asseoir, fait le tashahhud et le salut, puis se prosterne pour son oubli (al-Mudawwana, t. 1, p. 220). Mais celui qui ajoute volontairement recommence : de ceux qui ont suivi l\'imam dans une cinquième rak\'a, Ibn al-Qāsim dit : « Celui qui l\'a suivi volontairement recommence » (al-Mudawwana, t. 1, p. 218).',
      ar: 'صلى النبي ﷺ الظهر خمسا ناسيا، فسجد سجدتين بعد ما سلم (البخاري 1226). وقال مالك فيمن صلى خامسة ساهيا: يَرْجِعُ فَيَجْلِسُ فَيَتَشَهَّدُ وَيُسَلِّمُ ثُمَّ يَسْجُدُ لِسَهْوِهِ (المدونة، ج 1 ص 220)؛ وأما العامد فيعيد، قال ابن القاسم فيمن اتبع الإمام في خامسة: يُعِيدُ مَنْ اتَّبَعَهُ عَامِدًا (المدونة، ج 1 ص 218).',
      en: 'By forgetfulness, the Prophet ﷺ prayed Dhuhr in five rak\'as; he was told, and made two prostrations after the salām (al-Bukhārī 1226). Mālik: whoever, by forgetfulness, has prayed a fifth rak\'a returns to sitting, says the tashahhud and the salām, then prostrates for his forgetfulness (al-Mudawwana, vol. 1, p. 220). But whoever adds deliberately starts again: of those who followed the imam into a fifth rak\'a, Ibn al-Qāsim said: "Whoever followed him deliberately repeats the prayer" (al-Mudawwana, vol. 1, p. 218).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'invalidators',
  },
  {
    id: 'salat-invalidators-008',
    question: {
      fr: 'Celui qui, en prière, doute d\'avoir rompu ses ablutions : que rapporte al-Bājī de Mālik ?',
      ar: 'من شكّ وهو في الصلاة في انتقاض وضوئه، ماذا نقل الباجي عن مالك؟',
      en: 'Someone who, during prayer, doubts whether he has broken his ablution: what does al-Bājī report from Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'il prie deux fois', ar: 'أن يصلي مرتين', en: 'That he prays twice' } },
      { id: 'b', text: { fr: 'Qu\'il refait seulement la dernière rak\'a', ar: 'أن يعيد الركعة الأخيرة فقط', en: 'That he repeats only the last rak\'a' } },
      { id: 'c', text: { fr: 'Deux versions : il interrompt et fait les ablutions, ou il continue tant qu\'il n\'a pas entendu un son ni senti une odeur', ar: 'روايتان: يقطع ويتوضأ، أو يمضي ما لم يسمع صوتا أو يجد ريحا', en: 'Two versions: he breaks off and makes ablution, or he continues as long as he has not heard a sound or smelt an odour' } },
      { id: 'd', text: { fr: 'Qu\'il fait seulement la prosternation de l\'oubli', ar: 'أن يسجد للسهو فقط', en: 'That he only makes the prostration of forgetfulness' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Al-Bājī : « S\'il doute pendant la prière, le cadi Abū l-Ḥasan a rapporté de Mālik deux versions : l\'une, qu\'il interrompt sa prière et fait les ablutions ; la seconde, que s\'il doute pendant la prière même, il n\'a pas à faire les ablutions » ; la seconde s\'appuie sur le hadith : « qu\'il ne parte pas avant d\'entendre un son ou de sentir une odeur » (al-Bājī, al-Muntaqā, t. 1, p. 54 ; al-Bukhārī 137, Muslim 361). Hors de la prière, celui qui doute refait ses ablutions, sauf si le doute le saisit souvent (al-Mudawwana, t. 1, p. 122). Demande à un savant de confiance de ta ville quelle version suivre.',
      ar: 'قال الباجي: وَإِنْ شَكَّ فِي الصَّلَاةِ فَقَدْ رَوَى الْقَاضِي أَبُو الْحَسَنِ عَنْ مَالِكٍ فِي ذَلِكَ رِوَايَتَيْنِ: إحْدَاهُمَا: يَقْطَعُ وَيَتَوَضَّأُ. وَالثَّانِيَةُ: إنْ شَكَّ فِي نَفْسِ الصَّلَاةِ فَلَا وُضُوءَ عَلَيْهِ، ووجهها حديث: « لاَ يَنْصَرِفُ حَتَّى يَسْمَعَ صَوْتًا أَوْ يَجِدَ رِيحًا » (المنتقى للباجي، ج 1 ص 54؛ البخاري 137، مسلم 361). وأما خارج الصلاة فيعيد الوضوء إلا من يستنكحه الشك (المدونة، ج 1 ص 122). فاسأل عالمًا موثوقًا في بلدك بأيّ الروايتين تعمل.',
      en: 'Al-Bājī: "If he doubts during the prayer, the judge Abū l-Ḥasan reported two versions from Mālik: one, that he breaks off his prayer and makes ablution; the second, that if he doubts within the prayer itself, he need not make ablution"; the second rests on the hadith: "let him not leave until he hears a sound or smells an odour" (al-Bājī, al-Muntaqā, vol. 1, p. 54; al-Bukhārī 137, Muslim 361). Outside prayer, whoever doubts renews his ablution, unless doubt overtakes him often (al-Mudawwana, vol. 1, p. 122). Ask a trusted scholar in your town which version to follow.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'invalidators',
  },
];

// ============================================
// Assemblage de l'examen COMPLET
// ============================================

const allQuestions: ExamQuestion[] = [
  ...taharaQuestions,           // 8 questions - Purification
  ...ghuslQuestions,            // 10 questions - Ghusl (Ablutions majeures)  
  ...wuduQuestions,             // 8 questions - Ablutions
  ...adhanQuestions,            // 4 questions - Adhan/Iqama
  ...salatQuestions,            // 12 questions - Prière de base
  ...congregationQuestions,     // 10 questions - Prière en congrégation
  ...invalidatorsQuestions,     // 8 questions - Annulatifs de la prière
  ...sujudSahwQuestions,        // 4 questions - Prosternation de l'oubli
  ...nawafilQuestions,          // 4 questions - Prières surérogatoires
  ...allSpecialPrayersQuestions, // 30 questions - Prières spéciales
  // Total : 98 questions
];

export const examSalatFinal: ExamConfig = {
  id: 'exam-salat-final',
  type: 'course',
  level: 'intermediate',
  title: {
    fr: 'Examen Complet - Fiqh de la Prière',
    ar: 'الامتحان الشامل - فقه الصلاة',
    en: 'Complete Exam - Fiqh of Prayer',
  },
  description: {
    fr: 'Examen de 68 questions sélectionnées aléatoirement parmi une banque de 98 questions. Couvre Tahara, Ghusl, Wudu, Congrégation, Annulatifs et toutes les prières. Chaque tentative présente des questions différentes pour une évaluation authentique.',
    ar: 'امتحان من 68 سؤالاً يتم اختيارها عشوائياً من بنك يضم 98 سؤالاً. يغطي الطهارة، الغسل، الوضوء، الجماعة، المبطلات وجميع الصلوات. كل محاولة تقدم أسئلة مختلفة لتقييم حقيقي.',
    en: 'Exam with 68 questions randomly selected from a pool of 98 questions. Covers Tahara, Ghusl, Wudu, Congregation, Invalidators and all prayers. Each attempt presents different questions for authentic assessment.',
  },
  instructions: {
    fr: 'Vous avez 70 minutes pour répondre à 68 questions sélectionnées aléatoirement. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir. Les questions changent à chaque tentative !',
    ar: 'لديك 70 دقيقة للإجابة على 68 سؤالاً يتم اختيارها عشوائياً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح. الأسئلة تتغير في كل محاولة!',
    en: 'You have 70 minutes to answer 68 randomly selected questions. Each question has one correct answer. A score of 70% is required to pass. Questions change with each attempt!',
  },
  courseSlug: 'salat',
  
  // =============================================
  // SYSTÈME DE SÉLECTION ALÉATOIRE
  // =============================================
  // Banque de toutes les questions disponibles
  questionPool: allQuestions,
  
  // Nombre de questions à sélectionner pour chaque tentative
  questionsPerExam: 68,
  
  // Configuration par catégorie pour une couverture équilibrée
  // Garantit que chaque domaine est représenté proportionnellement
  categoryConfig: [
    // Tahara, Ghusl & Wudu - Fondamentaux (18 questions sur 26 disponibles)
    { category: 'tahara', count: 6 },
    { category: 'ghusl', count: 6 },
    { category: 'wudu', count: 6 },
    
    // Salat de base - Cœur de l'examen (8 questions sur 12 disponibles)
    { category: 'salat', count: 8 },
    
    // Adhan & Iqama (3 questions sur 4 disponibles)
    { category: 'adhan', count: 3 },
    
    // Congrégation & Annulatifs - Pratique avancée (10 questions sur 18 disponibles)
    { category: 'congregation', count: 5 },
    { category: 'invalidators', count: 5 },
    
    // Sujud Sahw & Nawafil (5 questions sur 8 disponibles)
    { category: 'sujud-sahw', count: 3 },
    { category: 'nawafil', count: 2 },
    
    // Prières spéciales - Large couverture (22 questions sur 30 disponibles)
    { category: 'juma', count: 3 },
    { category: 'janaza', count: 3 },
    { category: 'eid', count: 3 },
    { category: 'kusuf', count: 2 },
    { category: 'istisqa', count: 2 },
    { category: 'musafir', count: 3 },
    { category: 'marid', count: 2 },
    { category: 'tarawih', count: 2 },
  ],
  
  // Questions sera rempli dynamiquement par prepareExamQuestions()
  questions: [],
  
  duration: 70, // 70 minutes pour 68 questions
  passingScore: 70,
  maxAttempts: 5, // Plus de tentatives car questions différentes
  shuffleQuestions: true,
  shuffleOptions: true, // Mélanger aussi l'ordre des réponses
  showAnswersAfter: 'complete',
  hasCertificate: true,
  certificateName: {
    fr: 'Certificat de réussite - Fiqh as-Salat',
    ar: 'شهادة النجاح - فقه الصلاة',
    en: 'Certificate of Achievement - Fiqh as-Salat',
  },
  createdAt: '2026-01-31',
};

export default examSalatFinal;
