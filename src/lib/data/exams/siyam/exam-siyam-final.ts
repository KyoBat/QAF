/**
 * Examen Final - Fiqh du Jeûne (Siyam)
 *
 * Relu le 8 décembre 2026 sur le cours vérifié (fiqh-siyam, 10 leçons) : mêmes
 * 62 identifiants, catégories, niveaux et points ; chaque explication cite sa
 * preuve (Coran, hadith authentique numéroté, Al-Muwaṭṭa' de Mālik). Les
 * questions médicales reprennent les résolutions n° 93 (1997) et n° 219 (2018)
 * de l'Académie internationale du fiqh islamique, lues sur iifa-aifi.org.
 * Retirés : positions d'écoles sans source, « avis majoritaire contemporain »
 * non sourcé, kilomètres et kilos, date de la prescription, et ce qui contredisait
 * le cours (« pas de jeûne requis pour l'i'tikāf », expiation réservée aux rapports).
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Questions - Définition et Statut
// ============================================

const definitionQuestions: ExamQuestion[] = [
  {
    id: 'siyam-def-001',
    question: {
      fr: 'Quelle est la définition du Siyam (jeûne) en Islam ?',
      ar: 'ما تعريف الصيام في الإسلام؟',
      en: 'What is the definition of Siyam (fasting) in Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'S\'abstenir de manger uniquement', ar: 'الامتناع عن الأكل فقط', en: 'Abstaining from eating only' } },
      { id: 'b', text: { fr: 'Jeûner les jours pairs du mois', ar: 'صيام الأيام الزوجية من الشهر', en: 'Fasting even days of the month' } },
      { id: 'c', text: { fr: 'Ne pas manger du lever au coucher du soleil', ar: 'عدم الأكل من شروق الشمس إلى غروبها', en: 'Not eating from sunrise to sunset' } },
      { id: 'd', text: { fr: 'S\'abstenir de manger, boire et rapports intimes du Fajr au Maghrib avec intention', ar: 'الإمساك عن الأكل والشرب والجماع من الفجر إلى المغرب مع النية', en: 'Abstaining from eating, drinking and intimacy from Fajr to Maghrib with intention' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Le jeûne est l\'abstention de ce qui le rompt — nourriture, boisson, rapports —, de l\'aube au coucher du soleil : « mangez et buvez jusqu\'à ce que se distingue, pour vous, le fil blanc de l\'aube du fil noir de la nuit. Puis accomplissez le jeûne jusqu\'à la nuit » [Al-Baqara : 187] ; avec l\'intention prise avant l\'aube (Ibn \'Umar, Al-Muwaṭṭa\', livre du jeûne).',
      ar: 'الصيام الإمساك عن المفطرات من طلوع الفجر إلى غروب الشمس: ﴿ وَكُلُوا وَاشْرَبُوا حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ ۖ ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ ﴾ [البقرة: 187]، مع النية قبل الفجر (ابن عمر، الموطأ، كتاب الصيام).',
      en: 'Fasting is abstaining from what breaks it — food, drink, relations — from dawn to sunset: "eat and drink until the white thread of dawn becomes distinct to you from the black thread [of night]. Then complete the fast until the sunset" [Al-Baqara : 187]; with the intention made before dawn (Ibn \'Umar, Al-Muwaṭṭa\', book of fasting).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'definition',
  },
  {
    id: 'siyam-def-002',
    question: {
      fr: 'Quel est le statut du jeûne du mois de Ramadan ?',
      ar: 'ما حكم صيام شهر رمضان؟',
      en: 'What is the ruling on fasting the month of Ramadan?',
    },
    options: [
      { id: 'a', text: { fr: 'Sunna Mu\'akkada', ar: 'سنة مؤكدة', en: 'Confirmed Sunnah' } },
      { id: 'b', text: { fr: 'Recommandé', ar: 'مستحب', en: 'Recommended' } },
      { id: 'c', text: { fr: 'Obligatoire (Fard)', ar: 'فرض', en: 'Obligatory (Fard)' } },
      { id: 'd', text: { fr: 'Permis', ar: 'مباح', en: 'Permissible' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Ô les croyants ! On vous a prescrit as-Siyâm » [Al-Baqara : 183] ; l\'Islam est bâti sur cinq piliers, dont le jeûne de Ramadan (al-Bukhārī 8, Muslim 16).',
      ar: '﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ ﴾ [البقرة: 183]، وصوم رمضان من أركان الإسلام الخمسة (البخاري 8، مسلم 16).',
      en: '"O you who have believed, decreed upon you is fasting" [Al-Baqara : 183]; Islam is built on five pillars, among them the fast of Ramadan (al-Bukhārī 8, Muslim 16).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'definition',
  },
  {
    id: 'siyam-def-003',
    question: {
      fr: 'Que promet le Prophète ﷺ à celui qui jeûne Ramadan avec foi et en espérant la récompense ?',
      ar: 'ما وعد النبي ﷺ لمن صام رمضان إيمانا واحتسابا؟',
      en: 'What does the Prophet ﷺ promise to whoever fasts Ramadan with faith and hoping for reward?',
    },
    options: [
      { id: 'a', text: { fr: 'Ses péchés antérieurs lui sont pardonnés', ar: 'يُغفر له ما تقدم من ذنبه', en: 'His previous sins are forgiven' } },
      { id: 'b', text: { fr: 'Il est dispensé du Hajj', ar: 'يسقط عنه الحج', en: 'He is exempt from Hajj' } },
      { id: 'c', text: { fr: 'Il n\'a plus à prier la nuit', ar: 'لا يلزمه قيام الليل', en: 'He no longer has to pray at night' } },
      { id: 'd', text: { fr: 'Il reçoit des richesses', ar: 'يرزق مالا', en: 'He receives wealth' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Quiconque jeûne le Ramadan avec foi et en espérant la récompense d\'Allah, ses péchés antérieurs lui seront pardonnés » (al-Bukhārī 38, Muslim 760).',
      ar: 'قال النبي ﷺ: « مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ » (البخاري 38، مسلم 760).',
      en: '"Whoever fasts Ramadan with faith and hoping for Allah\'s reward, his previous sins will be forgiven" (al-Bukhārī 38, Muslim 760).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'definition',
  },
  {
    id: 'siyam-def-004',
    question: {
      fr: 'Comment détermine-t-on le début du mois de Ramadan ?',
      ar: 'كيف يُحدد بداية شهر رمضان؟',
      en: 'How is the beginning of Ramadan determined?',
    },
    options: [
      { id: 'a', text: { fr: 'Par le calendrier solaire', ar: 'بالتقويم الشمسي', en: 'By the solar calendar' } },
      { id: 'b', text: { fr: 'À une date fixe chaque année', ar: 'في تاريخ ثابت كل عام', en: 'On a fixed date every year' } },
      { id: 'c', text: { fr: 'Par les calculs astronomiques uniquement', ar: 'بالحسابات الفلكية فقط', en: 'By astronomical calculations only' } },
      { id: 'd', text: { fr: 'Par la vision du croissant ou en complétant Cha\'ban à 30 jours', ar: 'برؤية الهلال أو بإكمال شعبان ثلاثين يومًا', en: 'By sighting the crescent or completing Sha\'ban to 30 days' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Jeûnez à sa vision et rompez à sa vision ; si le croissant vous est caché, complétez Sha\'bān à trente jours » (al-Bukhārī 1909). On ne devance pas Ramadan d\'un ou deux jours de jeûne, sauf habitude (al-Bukhārī 1914).',
      ar: 'قال النبي ﷺ: « صُومُوا لِرُؤْيَتِهِ، وَأَفْطِرُوا لِرُؤْيَتِهِ، فَإِنْ غُبِّيَ عَلَيْكُمْ فَأَكْمِلُوا عِدَّةَ شَعْبَانَ ثَلاَثِينَ » (البخاري 1909)، ولا يُتقدّم رمضان بصوم يوم أو يومين إلا لمن كان يصوم صوما (البخاري 1914).',
      en: '"Fast when you see it and break the fast when you see it; if it is hidden from you, complete Sha\'bān as thirty days" (al-Bukhārī 1909). One does not anticipate Ramadan by fasting a day or two, except by habit (al-Bukhārī 1914).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'definition',
  },
  {
    id: 'siyam-def-005',
    question: {
      fr: 'Quel verset coranique prescrit le jeûne de Ramadan ?',
      ar: 'ما الآية القرآنية التي تفرض صيام رمضان؟',
      en: 'Which Quranic verse prescribes Ramadan fasting?',
    },
    options: [
      { id: 'a', text: { fr: 'Sourate Al-Baqara, verset 183', ar: 'سورة البقرة، الآية 183', en: 'Surah Al-Baqara, verse 183' } },
      { id: 'b', text: { fr: 'Sourate Al-Imran, verset 50', ar: 'سورة آل عمران، الآية 50', en: 'Surah Al-Imran, verse 50' } },
      { id: 'c', text: { fr: 'Sourate An-Nisa, verset 103', ar: 'سورة النساء، الآية 103', en: 'Surah An-Nisa, verse 103' } },
      { id: 'd', text: { fr: 'Sourate Al-Ma\'ida, verset 6', ar: 'سورة المائدة، الآية 6', en: 'Surah Al-Ma\'ida, verse 6' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Ô les croyants ! On vous a prescrit as-Siyâm comme on l\'a prescrit à ceux d\'avant vous, ainsi atteindrez-vous la piété » [Al-Baqara : 183].',
      ar: '﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ ﴾ [البقرة: 183].',
      en: '"O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous" [Al-Baqara : 183].',
    },
    points: 3,
    difficulty: 'medium',
    category: 'definition',
  },
];

// ============================================
// Questions - Conditions et Piliers
// ============================================

const conditionsQuestions: ExamQuestion[] = [
  {
    id: 'siyam-cond-001',
    question: {
      fr: 'Quelles sont les conditions d\'obligation du jeûne ?',
      ar: 'ما شروط وجوب الصيام؟',
      en: 'What are the conditions for fasting to be obligatory?',
    },
    options: [
      { id: 'a', text: { fr: 'Être musulman uniquement', ar: 'أن يكون مسلمًا فقط', en: 'Being Muslim only' } },
      { id: 'b', text: { fr: 'Être âgé de plus de 40 ans', ar: 'أن يكون عمره فوق 40 سنة', en: 'Being over 40 years old' } },
      { id: 'c', text: { fr: 'Islam, puberté, raison, capacité', ar: 'الإسلام، البلوغ، العقل، القدرة', en: 'Islam, puberty, sanity, ability' } },
      { id: 'd', text: { fr: 'Avoir accompli le Hajj', ar: 'أن يكون قد حج', en: 'Having performed Hajj' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le jeûne est dû par le musulman pubère, sain d\'esprit et capable, résident et sans empêchement : la plume est levée de l\'enfant jusqu\'à ce qu\'il grandisse et de celui qui a perdu la raison (at-Tirmidhī 1423) ; le malade et le voyageur rattrapent [Al-Baqara : 185].',
      ar: 'يجب الصوم على المسلم البالغ العاقل القادر المقيم الخالي من الموانع، فالقلم مرفوع عن الصبي حتى يكبر وعن المجنون حتى يعقل (الترمذي 1423)، والمريض والمسافر يقضيان [البقرة: 185].',
      en: 'Fasting is due from the Muslim who is adult, of sound mind and able, resident and without impediment: the pen is lifted from the child until he grows up and from one who has lost his reason (at-Tirmidhī 1423); the sick and the traveller make up the days [Al-Baqara : 185].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'conditions',
  },
  {
    id: 'siyam-cond-002',
    question: {
      fr: 'Quels sont les piliers (Arkan) du jeûne ?',
      ar: 'ما أركان الصيام؟',
      en: 'What are the pillars (Arkan) of fasting?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'intention et l\'abstention des annulatifs du Fajr au Maghrib', ar: 'النية والإمساك عن المفطرات من الفجر إلى المغرب', en: 'Intention and abstaining from invalidators from Fajr to Maghrib' } },
      { id: 'b', text: { fr: 'Manger le Suhur et prier Tarawih', ar: 'أكل السحور وصلاة التراويح', en: 'Eating Suhur and praying Tarawih' } },
      { id: 'c', text: { fr: 'Lire le Coran et faire le Dhikr', ar: 'قراءة القرآن والذكر', en: 'Reading Quran and making Dhikr' } },
      { id: 'd', text: { fr: 'Payer la Zakat et faire l\'Iftar', ar: 'دفع الزكاة والإفطار', en: 'Paying Zakat and breaking fast' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Les deux piliers : l\'intention, prise la nuit — « Ne jeûne que celui qui a résolu de jeûner avant l\'aube » (Ibn \'Umar, Al-Muwaṭṭa\', livre du jeûne) — et l\'abstention de l\'aube au coucher du soleil [Al-Baqara : 187].',
      ar: 'ركنا الصيام: النية من الليل، قال ابن عمر: لا يصوم إلا من أجمع الصيام قبل الفجر (الموطأ، كتاب الصيام)، والإمساك من الفجر إلى الليل [البقرة: 187].',
      en: 'The two pillars: the intention, made at night — "Only he fasts who resolved to fast before dawn" (Ibn \'Umar, Al-Muwaṭṭa\', book of fasting) — and abstaining from dawn to sunset [Al-Baqara : 187].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'conditions',
  },
  {
    id: 'siyam-cond-003',
    question: {
      fr: 'Quand doit-on formuler l\'intention (Niyya) pour le jeûne obligatoire ?',
      ar: 'متى يجب تبييت النية للصيام الواجب؟',
      en: 'When should the intention for obligatory fasting be made?',
    },
    options: [
      { id: 'a', text: { fr: 'Avant l\'aube (Fajr)', ar: 'قبل طلوع الفجر', en: 'Before dawn (Fajr)' } },
      { id: 'b', text: { fr: 'Au moment de l\'Iftar', ar: 'عند الإفطار', en: 'At the time of Iftar' } },
      { id: 'c', text: { fr: 'À midi', ar: 'عند الظهر', en: 'At noon' } },
      { id: 'd', text: { fr: 'Au début du mois seulement', ar: 'في أول الشهر فقط', en: 'At the beginning of the month only' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Avant l\'aube : « Ne jeûne que celui qui a résolu de jeûner avant l\'aube » (Ibn \'Umar, Al-Muwaṭṭa\', livre du jeûne) ; c\'est aussi une parole authentique de Ḥafṣa (an-Nasā\'ī 2338).',
      ar: 'قبل الفجر، قال ابن عمر: لا يصوم إلا من أجمع الصيام قبل الفجر (الموطأ، كتاب الصيام)، وهو قول حفصة بإسناد صحيح (النسائي 2338).',
      en: 'Before dawn: "Only he fasts who resolved to fast before dawn" (Ibn \'Umar, Al-Muwaṭṭa\', book of fasting); it is also an authentic statement of Ḥafṣa (an-Nasā\'ī 2338).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'conditions',
  },
  {
    id: 'siyam-cond-004',
    question: {
      fr: 'Un enfant de 10 ans doit-il jeûner Ramadan ?',
      ar: 'هل يجب على طفل عمره 10 سنوات صيام رمضان؟',
      en: 'Must a 10-year-old child fast Ramadan?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, c\'est obligatoire', ar: 'نعم، واجب عليه', en: 'Yes, it is obligatory' } },
      { id: 'b', text: { fr: 'Seulement les 10 premiers jours', ar: 'فقط العشرة الأيام الأولى', en: 'Only the first 10 days' } },
      { id: 'c', text: { fr: 'Il est interdit de le faire jeûner', ar: 'يحرم تصويمه', en: 'It is forbidden to make him fast' } },
      { id: 'd', text: { fr: 'Non, mais il est recommandé de l\'habituer', ar: 'لا، لكن يُستحب تعويده', en: 'No, but it is recommended to accustom him' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Le jeûne n\'est obligatoire qu\'après la puberté (at-Tirmidhī 1423), mais les Compagnons faisaient jeûner leurs enfants le jour de \'Āshūrā\' et leur donnaient des jouets de laine pour patienter jusqu\'à la rupture (al-Bukhārī 1960).',
      ar: 'لا يجب الصوم إلا بعد البلوغ (الترمذي 1423)، وكان الصحابة يصوّمون صبيانهم يوم عاشوراء ويجعلون لهم اللعبة من العهن (البخاري 1960).',
      en: 'Fasting is only obligatory after puberty (at-Tirmidhī 1423), but the Companions had their children fast on the day of \'Āshūrā\' and gave them woollen toys to wait until the breaking of the fast (al-Bukhārī 1960).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'conditions',
  },
  {
    id: 'siyam-cond-005',
    question: {
      fr: 'Quel est le temps de l\'abstention (Imsak) ?',
      ar: 'ما وقت الإمساك؟',
      en: 'What is the time of abstention (Imsak)?',
    },
    options: [
      { id: 'a', text: { fr: 'Du lever du soleil au coucher', ar: 'من شروق الشمس إلى غروبها', en: 'From sunrise to sunset' } },
      { id: 'b', text: { fr: 'De minuit à midi', ar: 'من منتصف الليل إلى الظهر', en: 'From midnight to noon' } },
      { id: 'c', text: { fr: 'De l\'aube vraie (Fajr Sadiq) au coucher du soleil', ar: 'من الفجر الصادق إلى غروب الشمس', en: 'From true dawn (Fajr Sadiq) to sunset' } },
      { id: 'd', text: { fr: 'Du Dhuhr au Isha', ar: 'من الظهر إلى العشاء', en: 'From Dhuhr to Isha' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'De l\'aube véridique — la lumière qui se répand à l\'horizon, non « la colonne de l\'aube » verticale (Muslim 1094) — jusqu\'au coucher du soleil : « Puis accomplissez le jeûne jusqu\'à la nuit » [Al-Baqara : 187].',
      ar: 'من الفجر الصادق المستطير في الأفق، لا البياض المستطيل « عمود الصبح » (مسلم 1094)، إلى غروب الشمس: ﴿ ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ ﴾ [البقرة: 187].',
      en: 'From the true dawn — the light spreading across the horizon, not the vertical "pillar of dawn" (Muslim 1094) — until sunset: "Then complete the fast until the sunset" [Al-Baqara : 187].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'conditions',
  },
];

// ============================================
// Questions - Annulatifs du Jeûne
// ============================================

const annulatifsQuestions: ExamQuestion[] = [
  {
    id: 'siyam-anul-001',
    question: {
      fr: 'Lequel de ces actes annule le jeûne ?',
      ar: 'أي من هذه الأفعال يُبطل الصيام؟',
      en: 'Which of these acts invalidates fasting?',
    },
    options: [
      { id: 'a', text: { fr: 'Manger ou boire volontairement', ar: 'الأكل أو الشرب عمدًا', en: 'Eating or drinking deliberately' } },
      { id: 'b', text: { fr: 'Se brosser les dents avec du Siwak', ar: 'استخدام السواك', en: 'Brushing teeth with Siwak' } },
      { id: 'c', text: { fr: 'Prendre une douche', ar: 'الاستحمام', en: 'Taking a shower' } },
      { id: 'd', text: { fr: 'Se verser de l\'eau sur la tête par la chaleur', ar: 'صب الماء على الرأس من الحر', en: 'Pouring water over one\'s head because of the heat' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Manger ou boire volontairement rompt le jeûne : le jeûneur délaisse « sa nourriture, sa boisson et son désir » (al-Bukhārī 1894). Le siwāk est permis à toute heure (Mālik, Al-Muwaṭṭa\', livre du jeûne) ; le Prophète ﷺ se versait de l\'eau sur la tête en jeûnant (Al-Muwaṭṭa\' 18, 24) et faisait le ghusl (al-Bukhārī 1925).',
      ar: 'الأكل والشرب عمدا يفطّر، فالصائم « يَتْرُكُ طَعَامَهُ وَشَرَابَهُ وَشَهْوَتَهُ » (البخاري 1894)، والسواك جائز في كل ساعة (مالك، الموطأ، كتاب الصيام)، وكان النبي ﷺ يصب الماء على رأسه وهو صائم (الموطأ 18، 24) ويغتسل (البخاري 1925).',
      en: 'Deliberate eating or drinking breaks the fast: the fasting person leaves "his food, his drink and his desire" (al-Bukhārī 1894). Siwāk is allowed at any hour (Mālik, Al-Muwaṭṭa\', book of fasting); the Prophet ﷺ poured water on his head while fasting (Al-Muwaṭṭa\' 18, 24) and took the ghusl (al-Bukhārī 1925).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'annulatifs',
  },
  {
    id: 'siyam-anul-002',
    question: {
      fr: 'Que doit faire celui qui mange par oubli pendant le jeûne ?',
      ar: 'ماذا يفعل من أكل ناسيًا وهو صائم؟',
      en: 'What should one who eats forgetfully while fasting do?',
    },
    options: [
      { id: 'a', text: { fr: 'Son jeûne est annulé, il doit le rattraper', ar: 'بطل صومه ويجب قضاؤه', en: 'His fast is invalid, he must make it up' } },
      { id: 'b', text: { fr: 'Il doit recommencer le mois entier', ar: 'يجب أن يُعيد الشهر كله', en: 'He must restart the entire month' } },
      { id: 'c', text: { fr: 'Il doit payer une Kaffara', ar: 'عليه كفارة', en: 'He must pay Kaffara' } },
      { id: 'd', text: { fr: 'Il poursuit son jeûne : c\'est Allah qui l\'a nourri et abreuvé', ar: 'يتم صومه، فإنما أطعمه الله وسقاه', en: 'He completes his fast: it is Allah who fed him and gave him drink' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Que celui qui oublie, mange et boit, achève son jeûne, car c\'est Allah qui l\'a nourri et abreuvé » (al-Bukhārī 1933, Muslim 1155). Mālik demande de rattraper ce jour s\'il s\'agit d\'un jeûne obligatoire (Al-Muwaṭṭa\' 18, 49), pas d\'un jeûne surérogatoire.',
      ar: 'قال النبي ﷺ: « فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ » (البخاري 1933، مسلم 1155)، ويقضي عند مالك إن كان الصوم واجبا (الموطأ 18، 49).',
      en: '"Whoever forgets, eats and drinks, let him complete his fast, for it is Allah who fed him and gave him drink" (al-Bukhārī 1933, Muslim 1155). Mālik asks him to make up the day if the fast was obligatory (Al-Muwaṭṭa\' 18, 49), not a voluntary one.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'annulatifs',
  },
  {
    id: 'siyam-anul-003',
    question: {
      fr: 'Les rapports intimes pendant la journée de Ramadan nécessitent :',
      ar: 'الجماع في نهار رمضان يوجب:',
      en: 'Intimate relations during Ramadan daytime require:',
    },
    options: [
      { id: 'a', text: { fr: 'Uniquement le rattrapage du jour', ar: 'قضاء اليوم فقط', en: 'Only making up the day' } },
      { id: 'b', text: { fr: 'Rien, c\'est permis', ar: 'لا شيء، فهو جائز', en: 'Nothing, it is permissible' } },
      { id: 'c', text: { fr: 'Le rattrapage ET la Kaffara (expiation)', ar: 'القضاء والكفارة', en: 'Making up AND Kaffara (expiation)' } },
      { id: 'd', text: { fr: 'Seulement le repentir', ar: 'التوبة فقط', en: 'Only repentance' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'L\'homme qui eut un rapport un jour de Ramadan se vit proposer : affranchir un esclave, sinon jeûner deux mois consécutifs, sinon nourrir soixante pauvres (al-Bukhārī 1936, Muslim 1111), et il rattrape le jour.',
      ar: 'قال النبي ﷺ للذي وقع على امرأته في رمضان: « هَلْ تَجِدُ رَقَبَةً تُعْتِقُهَا »، ثم صيام شهرين متتابعين، ثم إطعام ستين مسكينا (البخاري 1936، مسلم 1111)، ويقضي اليوم.',
      en: 'The man who had relations on a day of Ramadan was offered: freeing a slave, otherwise fasting two consecutive months, otherwise feeding sixty poor people (al-Bukhārī 1936, Muslim 1111), and he makes up the day.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'annulatifs',
  },
  {
    id: 'siyam-anul-004',
    question: {
      fr: 'Le vomissement volontaire annule-t-il le jeûne ?',
      ar: 'هل القيء العمد يُبطل الصيام؟',
      en: 'Does deliberate vomiting invalidate fasting?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, il annule le jeûne', ar: 'نعم، يُبطل الصيام', en: 'Yes, it invalidates fasting' } },
      { id: 'b', text: { fr: 'Non, jamais', ar: 'لا، أبدًا', en: 'No, never' } },
      { id: 'c', text: { fr: 'Seulement si c\'est après Dhuhr', ar: 'فقط إذا كان بعد الظهر', en: 'Only if it is after Dhuhr' } },
      { id: 'd', text: { fr: 'Seulement pour les femmes', ar: 'للنساء فقط', en: 'Only for women' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn \'Umar : « Celui qui se fait vomir en jeûnant doit rattraper ; celui que le vomissement surprend n\'a rien à rattraper » (Al-Muwaṭṭa\' 18, 48), parole d\'Ibn \'Umar à la chaîne authentique.',
      ar: 'قال ابن عمر: مَنِ اسْتَقَاءَ وَهُوَ صَائِمٌ فَعَلَيْهِ الْقَضَاءُ، وَمَنْ ذَرَعَهُ الْقَيْءُ فَلَيْسَ عَلَيْهِ الْقَضَاءُ (الموطأ 18، 48).',
      en: 'Ibn \'Umar: "Whoever makes himself vomit while fasting must make up the day; whoever is overcome by vomiting owes nothing" (Al-Muwaṭṭa\' 18, 48), a statement of Ibn \'Umar with an authentic chain.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'annulatifs',
  },
  {
    id: 'siyam-anul-005',
    question: {
      fr: 'Les injections (piqûres) pendant le jeûne :',
      ar: 'الحقن (الإبر) أثناء الصيام:',
      en: 'Injections during fasting:',
    },
    options: [
      { id: 'a', text: { fr: 'Annulent toujours le jeûne', ar: 'تُبطل الصيام دائمًا', en: 'Always invalidate fasting' } },
      { id: 'b', text: { fr: 'Annulent seulement si faites avant Dhuhr', ar: 'تُبطل فقط إذا كانت قبل الظهر', en: 'Invalidate only if done before Dhuhr' } },
      { id: 'c', text: { fr: 'N\'annulent jamais le jeûne', ar: 'لا تُبطل الصيام أبدًا', en: 'Never invalidate fasting' } },
      { id: 'd', text: { fr: 'Les nutritives annulent, les médicinales non nutritives sont tolérées', ar: 'المغذية تُبطل، والدوائية غير المغذية لا تُبطل', en: 'Nutritive ones invalidate, non-nutritive medicinal ones are tolerated' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'D\'après l\'Académie internationale du fiqh islamique, les injections thérapeutiques sous-cutanées, intramusculaires ou intraveineuses ne rompent pas le jeûne, à l\'exception des liquides et des injections nutritives (résolution n° 93 (10/1), 10ᵉ session (Djeddah, 1997), article 1-8).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن الحقن العلاجية الجلدية أو العضلية أو الوريدية لا تعتبر من المفطرات، باستثناء السوائل والحقن المغذية (القرار رقم 93 (10/1)، الدورة العاشرة (جدة، 1997)، أولا، 8).',
      en: 'According to the International Islamic Fiqh Academy, therapeutic subcutaneous, intramuscular or intravenous injections do not break the fast, except fluids and nutritive injections (resolution no. 93 (10/1), 10th session (Jeddah, 1997), article 1-8).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'annulatifs',
  },
  {
    id: 'siyam-anul-006',
    question: {
      fr: 'La ḥijāma (ventouses) annule-t-elle le jeûne selon Mālik ?',
      ar: 'هل تفطّر الحجامة عند مالك؟',
      en: 'Does ḥijāma (cupping) break the fast according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, toujours', ar: 'نعم دائما', en: 'Yes, always' } },
      { id: 'b', text: { fr: 'Non : elle n\'est déconseillée que par crainte que le jeûneur ne s\'affaiblisse, et il n\'a rien à rattraper', ar: 'لا، وإنما تكره خشية أن يضعف، ولا قضاء عليه', en: 'No: it is only disliked for fear that he weakens, and he owes nothing' } },
      { id: 'c', text: { fr: 'Oui, avec une expiation', ar: 'نعم مع الكفارة', en: 'Yes, with an expiation' } },
      { id: 'd', text: { fr: 'Seulement pour les femmes', ar: 'للنساء فقط', en: 'Only for women' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : la ḥijāma n\'est déconseillée au jeûneur que par crainte qu\'il ne s\'affaiblisse ; celui qui en a fait et a tenu jusqu\'au soir n\'a rien à rattraper (Al-Muwaṭṭa\' 18, 34). l\'Académie internationale du fiqh islamique l\'a confirmé : la ḥijāma et la saignée ne rompent pas le jeûne (résolution n° 219 (23/3), 23ᵉ session (Médine, 2018)).',
      ar: 'قال مالك: لا تكره الحجامة للصائم إلا خشية من أن يضعف، ومن احتجم ثم سلم حتى أمسى فلا شيء عليه (الموطأ 18، 34)، وقرر مجمع الفقه الإسلامي الدولي أن الحجامة والفصد لا يفسدان الصوم (القرار رقم 219 (23/3)، الدورة الثالثة والعشرون (المدينة المنورة، 2018)).',
      en: 'Mālik: ḥijāma is only disliked for the fasting person for fear that he weakens; whoever had it and held out until evening owes nothing (Al-Muwaṭṭa\' 18, 34). the International Islamic Fiqh Academy confirmed it: cupping and bloodletting do not break the fast (resolution no. 219 (23/3), 23rd session (Medina, 2018)).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'annulatifs',
  },
  {
    id: 'siyam-anul-007',
    question: {
      fr: 'L\'aube surprend un jeûneur en état de janāba (impureté majeure). Que fait-il ?',
      ar: 'أدرك الفجر صائما وهو جنب. فماذا يفعل؟',
      en: 'Dawn overtakes a fasting person in a state of janāba. What does he do?',
    },
    options: [
      { id: 'a', text: { fr: 'Il a perdu son jour et le rattrape', ar: 'فسد يومه فيقضيه', en: 'He has lost his day and makes it up' } },
      { id: 'b', text: { fr: 'Il fait le ghusl et poursuit son jeûne', ar: 'يغتسل ويتم صومه', en: 'He takes the ghusl and continues his fast' } },
      { id: 'c', text: { fr: 'Il doit une expiation', ar: 'عليه كفارة', en: 'He owes an expiation' } },
      { id: 'd', text: { fr: 'Il ne jeûne pas ce jour-là', ar: 'لا يصوم ذلك اليوم', en: 'He does not fast that day' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« L\'aube le surprenait en état de janāba ; puis il faisait le ghusl et jeûnait » (al-Bukhārī 1925 ; Al-Muwaṭṭa\' 18, 10).',
      ar: 'قالت عائشة وأم سلمة: « كَانَ يُدْرِكُهُ الْفَجْرُ وَهُوَ جُنُبٌ مِنْ أَهْلِهِ، ثُمَّ يَغْتَسِلُ وَيَصُومُ » (البخاري 1925؛ الموطأ 18، 10).',
      en: '"Dawn would overtake him in a state of janāba; then he would take the ghusl and fast" (al-Bukhārī 1925; Al-Muwaṭṭa\' 18, 10).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'annulatifs',
  },
  {
    id: 'siyam-anul-008',
    question: {
      fr: 'Dans quel cas le rattrapage est-il dû sans expiation, d\'après les textes du cours ?',
      ar: 'في أي حال يجب القضاء دون الكفارة بحسب نصوص الدرس؟',
      en: 'In which case is making up due without expiation, according to the texts of the course?',
    },
    options: [
      { id: 'a', text: { fr: 'Le rapport intime volontaire en Ramadan', ar: 'الجماع عمدا في رمضان', en: 'Deliberate intercourse in Ramadan' } },
      { id: 'b', text: { fr: 'Dormir toute la journée', ar: 'النوم طول النهار', en: 'Sleeping all day' } },
      { id: 'c', text: { fr: 'Le vomissement provoqué, et le repas par oubli pendant un jeûne obligatoire selon Mālik', ar: 'الاستقاءة، والأكل ناسيا في صوم واجب عند مالك', en: 'Induced vomiting, and eating by forgetfulness during an obligatory fast according to Mālik' } },
      { id: 'd', text: { fr: 'La médisance', ar: 'الغيبة', en: 'Backbiting' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Rattrapage seul : se faire vomir (Ibn \'Umar, Al-Muwaṭṭa\' 18, 48), et, selon Mālik, manger ou boire par oubli pendant un jeûne obligatoire (18, 49). Rattrapage et expiation : le rapport intime (al-Bukhārī 1936), et toute rupture volontaire en Ramadan d\'après le hadith rapporté par Mālik (18, 30).',
      ar: 'القضاء فقط: الاستقاءة (ابن عمر، الموطأ 18، 48)، والأكل أو الشرب ناسيا في صوم واجب عند مالك (18، 49). والقضاء مع الكفارة: الجماع (البخاري 1936)، وكل فطر متعمد في رمضان على ظاهر حديث مالك (18، 30).',
      en: 'Make-up only: induced vomiting (Ibn \'Umar, Al-Muwaṭṭa\' 18, 48), and, according to Mālik, eating or drinking by forgetfulness during an obligatory fast (18, 49). Make-up and expiation: intercourse (al-Bukhārī 1936), and any deliberate breaking in Ramadan according to the hadith reported by Mālik (18, 30).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'annulatifs',
  },
];

// ============================================
// Questions - Dispenses et Rattrapage
// ============================================

const dispensesQuestions: ExamQuestion[] = [
  {
    id: 'siyam-disp-001',
    question: {
      fr: 'Qui est dispensé du jeûne de Ramadan ?',
      ar: 'من يُباح له الفطر في رمضان؟',
      en: 'Who is exempted from fasting Ramadan?',
    },
    options: [
      { id: 'a', text: { fr: 'Le voyageur, le malade, la femme enceinte/allaitante, le vieillard incapable', ar: 'المسافر، المريض، الحامل والمرضع، الشيخ الكبير العاجز', en: 'The traveler, the sick, pregnant/nursing woman, the incapable elderly' } },
      { id: 'b', text: { fr: 'Les étudiants pendant les examens', ar: 'الطلاب أثناء الامتحانات', en: 'Students during exams' } },
      { id: 'c', text: { fr: 'Les travailleurs manuels', ar: 'العمال اليدويون', en: 'Manual workers' } },
      { id: 'd', text: { fr: 'Personne n\'est dispensé', ar: 'لا أحد معذور', en: 'No one is exempted' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Quiconque est malade ou en voyage, alors qu\'il jeûne un nombre égal d\'autres jours » [Al-Baqara : 185] ; « Allah a dispensé du jeûne le voyageur, la femme enceinte et celle qui allaite » (at-Tirmidhī 715) ; le vieillard qui ne peut plus jeûner donne un mudd par jour, que Mālik ne juge pas obligatoire (Al-Muwaṭṭa\' 18, 52).',
      ar: '﴿ وَمَنْ كَانَ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ﴾ [البقرة: 185]، و« إِنَّ اللَّهَ تَعَالَى وَضَعَ عَنِ الْمُسَافِرِ الصَّوْمَ وَشَطْرَ الصَّلاَةِ وَعَنِ الْحَامِلِ أَوِ الْمُرْضِعِ الصَّوْمَ » (الترمذي 715)، والشيخ العاجز يطعم مدّا عن كل يوم ولا يراه مالك واجبا (الموطأ 18، 52).',
      en: '"Whoever is ill or on a journey - then an equal number of other days" [Al-Baqara : 185]; "Allah has relieved the traveller of fasting, and the pregnant or nursing woman" (at-Tirmidhī 715); the old man who can no longer fast gives a mudd per day, which Mālik does not consider obligatory (Al-Muwaṭṭa\' 18, 52).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'dispenses',
  },
  {
    id: 'siyam-disp-002',
    question: {
      fr: 'À partir de quelle distance de voyage Mālik préférait-il raccourcir la prière, distance que le cours retient pour la rupture du jeûne ?',
      ar: 'ما المسافة التي كان مالك يحب أن تقصر فيها الصلاة، وهي التي اعتمدها الدرس للفطر؟',
      en: 'From what travel distance did Mālik prefer to shorten the prayer, the distance the course adopts for breaking the fast?',
    },
    options: [
      { id: 'a', text: { fr: 'Quatre burud', ar: 'أربعة برد', en: 'Four burud' } },
      { id: 'b', text: { fr: 'Dix pas', ar: 'عشر خطوات', en: 'Ten steps' } },
      { id: 'c', text: { fr: 'Le tour de la ville', ar: 'الطواف بالمدينة', en: 'A tour of the town' } },
      { id: 'd', text: { fr: 'Aucune : tout déplacement suffit', ar: 'لا مسافة، فكل خروج يكفي', en: 'None: any trip suffices' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik : quatre burud, « c\'est la distance que je préfère pour raccourcir la prière » (Al-Muwaṭṭa\' 9, 17). Le voyageur a alors le choix : « Si tu veux, jeûne, et si tu veux, romps le jeûne » (Muslim 1121). La conversion en kilomètres relève des savants qu\'on interroge.',
      ar: 'قال مالك في أربعة برد: وذلك أحب ما تقصر إليه الصلاة إلي (الموطأ 9، 17)، والمسافر مخيّر: « إِنْ شِئْتَ فَصُمْ وَإِنْ شِئْتَ فَأَفْطِرْ » (مسلم 1121).',
      en: 'Mālik: four burud, "that is the distance I prefer for shortening the prayer" (Al-Muwaṭṭa\' 9, 17). The traveller then has the choice: "If you wish, fast, and if you wish, break the fast" (Muslim 1121). Converting it into kilometres is for the scholars one consults.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'dispenses',
  },
  {
    id: 'siyam-disp-003',
    question: {
      fr: 'Que doit faire une femme en période de menstrues ?',
      ar: 'ماذا تفعل المرأة الحائض؟',
      en: 'What should a menstruating woman do?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle doit jeûner quand même', ar: 'تصوم على أي حال', en: 'She must fast anyway' } },
      { id: 'b', text: { fr: 'Elle paie la Fidya seulement', ar: 'تدفع الفدية فقط', en: 'She pays Fidya only' } },
      { id: 'c', text: { fr: 'Elle peut choisir de jeûner ou non', ar: 'لها الخيار أن تصوم أو لا', en: 'She can choose to fast or not' } },
      { id: 'd', text: { fr: 'Il lui est interdit de jeûner et elle rattrape après Ramadan', ar: 'يحرم عليها الصيام وتقضي بعد رمضان', en: 'Fasting is forbidden and she makes up after Ramadan' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '\'Ā\'isha : « Cela nous arrivait, et on nous ordonnait de rattraper le jeûne, et on ne nous ordonnait pas de rattraper la prière » (Muslim 335).',
      ar: 'قالت عائشة: « كَانَ يُصِيبُنَا ذَلِكَ فَنُؤْمَرُ بِقَضَاءِ الصَّوْمِ وَلاَ نُؤْمَرُ بِقَضَاءِ الصَّلاَةِ » (مسلم 335).',
      en: '\'Ā\'isha: "That would happen to us, and we were ordered to make up the fast, and we were not ordered to make up the prayer" (Muslim 335).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'dispenses',
  },
  {
    id: 'siyam-disp-004',
    question: {
      fr: 'Qu\'est-ce que la Fidya ?',
      ar: 'ما هي الفدية؟',
      en: 'What is Fidya?',
    },
    options: [
      { id: 'a', text: { fr: 'Jeûner deux mois consécutifs', ar: 'صيام شهرين متتابعين', en: 'Fasting two consecutive months' } },
      { id: 'b', text: { fr: 'Une somme d\'argent fixe', ar: 'مبلغ مالي ثابت', en: 'A fixed sum of money' } },
      { id: 'c', text: { fr: 'Nourrir un pauvre d\'un mudd pour chaque jour non jeûné', ar: 'إطعام مسكين مدّا عن كل يوم', en: 'Feeding a poor person one mudd for each day not fasted' } },
      { id: 'd', text: { fr: 'Une prière spéciale', ar: 'صلاة خاصة', en: 'A special prayer' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Mais pour ceux qui ne pourraient le supporter qu\'(avec grande difficulté), il y a une compensation : nourrir un pauvre » [Al-Baqara : 184]. Mālik : un mudd par jour, au mudd du Prophète ﷺ, pour le vieillard qui ne peut plus jeûner (Al-Muwaṭṭa\' 18, 52) ; c\'est une nourriture, pas une somme d\'argent.',
      ar: '﴿ وَعَلَى الَّذِينَ يُطِيقُونَهُ فِدْيَةٌ طَعَامُ مِسْكِينٍ ﴾ [البقرة: 184]، وقال مالك: يطعم مكان كل يوم مدّا بمدّ النبي ﷺ (الموطأ 18، 52).',
      en: '"And upon those who are able [to fast, but with hardship] - a ransom [as substitute] of feeding a poor person" [Al-Baqara : 184]. Mālik: one mudd per day, by the mudd of the Prophet ﷺ, for the old man who can no longer fast (Al-Muwaṭṭa\' 18, 52); it is food, not a sum of money.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'dispenses',
  },
  {
    id: 'siyam-disp-005',
    question: {
      fr: 'Une femme enceinte qui craint pour son fœtus doit :',
      ar: 'الحامل التي تخاف على جنينها:',
      en: 'A pregnant woman who fears for her fetus must:',
    },
    options: [
      { id: 'a', text: { fr: 'Rompre, puis rattraper les jours', ar: 'تفطر ثم تقضي', en: 'Break the fast, then make up the days' } },
      { id: 'b', text: { fr: 'Jeûner obligatoirement', ar: 'تصوم وجوبًا', en: 'Fast obligatorily' } },
      { id: 'c', text: { fr: 'Payer la Kaffara seulement', ar: 'تدفع الكفارة فقط', en: 'Pay Kaffara only' } },
      { id: 'd', text: { fr: 'Ne rien faire', ar: 'لا شيء عليها', en: 'Do nothing' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'La femme enceinte est dispensée (at-Tirmidhī 715). Mālik : « les gens de science lui demandent le rattrapage », sa grossesse étant traitée comme une maladie (Al-Muwaṭṭa\' 18, 53).',
      ar: 'الحامل مرخّص لها (الترمذي 715)، وقال مالك: « وَأَهْلُ الْعِلْمِ يَرَوْنَ عَلَيْهَا الْقَضَاءَ » ويرون ذلك مرضا من الأمراض (الموطأ 18، 53).',
      en: 'The pregnant woman is dispensed (at-Tirmidhī 715). Mālik: "the people of knowledge require her to make up the days", her pregnancy being treated as an illness (Al-Muwaṭṭa\' 18, 53).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'dispenses',
  },
  {
    id: 'siyam-disp-006',
    question: {
      fr: 'Quand doit-on rattraper les jours manqués de Ramadan ?',
      ar: 'متى يجب قضاء أيام رمضان الفائتة؟',
      en: 'When must the missed Ramadan days be made up?',
    },
    options: [
      { id: 'a', text: { fr: 'Dans les 10 jours suivants', ar: 'خلال 10 أيام بعده', en: 'Within the next 10 days' } },
      { id: 'b', text: { fr: 'N\'importe quand dans sa vie', ar: 'في أي وقت من حياته', en: 'Anytime in one\'s life' } },
      { id: 'c', text: { fr: 'Dans les 5 ans', ar: 'خلال 5 سنوات', en: 'Within 5 years' } },
      { id: 'd', text: { fr: 'Avant le Ramadan suivant', ar: 'قبل رمضان التالي', en: 'Before the next Ramadan' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '\'Ā\'isha : « Je ne pouvais rattraper qu\'en Sha\'bān » (al-Bukhārī 1950). Celui qui pouvait jeûner et a laissé arriver le Ramadan suivant rattrape et nourrit un pauvre d\'un mudd par jour (al-Qāsim ibn Muḥammad, Al-Muwaṭṭa\' 18, 54).',
      ar: 'قالت عائشة: « فَمَا أَسْتَطِيعُ أَنْ أَقْضِيَ إِلاَّ فِي شَعْبَانَ » (البخاري 1950)، ومن فرّط حتى دخل رمضان آخر وهو قادر أطعم مع القضاء مدّا عن كل يوم (القاسم بن محمد، الموطأ 18، 54).',
      en: '\'Ā\'isha: "I could only make it up in Sha\'bān" (al-Bukhārī 1950). Whoever could fast and let the next Ramadan arrive makes up the days and feeds a poor person one mudd per day (al-Qāsim ibn Muḥammad, Al-Muwaṭṭa\' 18, 54).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'dispenses',
  },
];

// ============================================
// Questions - Jeûne Surérogatoire
// ============================================

const naflQuestions: ExamQuestion[] = [
  {
    id: 'siyam-nafl-001',
    question: {
      fr: 'Quels jours est-il recommandé de jeûner ?',
      ar: 'أي الأيام يُستحب صيامها؟',
      en: 'Which days is it recommended to fast?',
    },
    options: [
      { id: 'a', text: { fr: 'Tous les dimanches', ar: 'كل أحد', en: 'Every Sunday' } },
      { id: 'b', text: { fr: 'Le premier jour de chaque mois', ar: 'أول يوم من كل شهر', en: 'The first day of each month' } },
      { id: 'c', text: { fr: 'Les lundis et jeudis, les jours blancs (13, 14, 15)', ar: 'الاثنين والخميس، والأيام البيض (13، 14، 15)', en: 'Mondays and Thursdays, the white days (13, 14, 15)' } },
      { id: 'd', text: { fr: 'Uniquement en hiver', ar: 'في الشتاء فقط', en: 'Only in winter' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Les œuvres sont présentées le lundi et le jeudi, et j\'aime que mes œuvres soient présentées alors que je jeûne » (at-Tirmidhī 747) ; « jeûne trois jours par mois » (al-Bukhārī 1976), les 13, 14 et 15 (at-Tirmidhī 761).',
      ar: 'قال النبي ﷺ: « تُعْرَضُ الأَعْمَالُ يَوْمَ الاِثْنَيْنِ وَالْخَمِيسِ » (الترمذي 747)، وصيام ثلاثة أيام من كل شهر (البخاري 1976)، الثالث عشر والرابع عشر والخامس عشر (الترمذي 761).',
      en: '"Deeds are presented on Monday and Thursday, and I love my deeds to be presented while I am fasting" (at-Tirmidhī 747); "fast three days a month" (al-Bukhārī 1976), the 13th, 14th and 15th (at-Tirmidhī 761).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'nafl',
  },
  {
    id: 'siyam-nafl-002',
    question: {
      fr: 'Quel est le meilleur jeûne surérogatoire ?',
      ar: 'ما أفضل صيام التطوع؟',
      en: 'What is the best voluntary fasting?',
    },
    options: [
      { id: 'a', text: { fr: 'Jeûner un jour sur deux (jeûne de Dawud)', ar: 'صيام يوم وإفطار يوم (صيام داود)', en: 'Fasting every other day (fasting of Dawud)' } },
      { id: 'b', text: { fr: 'Jeûner tous les jours', ar: 'صيام كل يوم', en: 'Fasting every day' } },
      { id: 'c', text: { fr: 'Jeûner une fois par mois', ar: 'صيام مرة في الشهر', en: 'Fasting once a month' } },
      { id: 'd', text: { fr: 'Jeûner uniquement l\'été', ar: 'الصيام في الصيف فقط', en: 'Fasting only in summer' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Le jeûne le plus aimé d\'Allah est le jeûne de Dāwūd : il jeûnait un jour et mangeait un jour » (al-Bukhārī 1131, Muslim 1159).',
      ar: 'قال النبي ﷺ: « وَأَحَبُّ الصِّيَامِ إِلَى اللَّهِ صِيَامُ دَاوُدَ » (البخاري 1131، مسلم 1159).',
      en: '"The fast most beloved to Allah is the fast of Dāwūd: he fasted one day and ate one day" (al-Bukhārī 1131, Muslim 1159).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'nafl',
  },
  {
    id: 'siyam-nafl-003',
    question: {
      fr: 'Quel est le mérite du jeûne d\'Achura (10 Muharram) ?',
      ar: 'ما فضل صيام عاشوراء (10 محرم)؟',
      en: 'What is the merit of fasting Ashura (10 Muharram)?',
    },
    options: [
      { id: 'a', text: { fr: 'Il expie les péchés de l\'année passée', ar: 'يُكفّر ذنوب السنة الماضية', en: 'It expiates sins of the past year' } },
      { id: 'b', text: { fr: 'Il double les récompenses', ar: 'يُضاعف الحسنات', en: 'It doubles rewards' } },
      { id: 'c', text: { fr: 'Il est interdit', ar: 'محرّم', en: 'It is forbidden' } },
      { id: 'd', text: { fr: 'Il n\'a pas de mérite particulier', ar: 'ليس له فضل خاص', en: 'It has no special merit' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Le jeûne de \'Āshūrā\', j\'espère d\'Allah qu\'il expie l\'année qui le précède » (Muslim 1162) ; « si je suis encore en vie l\'an prochain, je jeûnerai le neuvième » (Muslim 1134).',
      ar: 'قال النبي ﷺ: « وَصِيَامُ يَوْمِ عَاشُورَاءَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ » (مسلم 1162)، وقال: لئن بقيت إلى قابل لأصومن التاسع (مسلم 1134).',
      en: '"Fasting \'Āshūrā\', I hope from Allah that it expiates the year before it" (Muslim 1162); "if I live until next year, I will fast the ninth" (Muslim 1134).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'nafl',
  },
  {
    id: 'siyam-nafl-004',
    question: {
      fr: 'Quel est le mérite du jeûne du jour d\'Arafat (9 Dhul Hijja) ?',
      ar: 'ما فضل صيام يوم عرفة (9 ذي الحجة)؟',
      en: 'What is the merit of fasting the Day of Arafat (9 Dhul Hijja)?',
    },
    options: [
      { id: 'a', text: { fr: 'Il expie les péchés de l\'année passée et de l\'année à venir', ar: 'يُكفّر ذنوب السنة الماضية والسنة القادمة', en: 'It expiates sins of the past year and the coming year' } },
      { id: 'b', text: { fr: 'Il n\'a pas de mérite', ar: 'ليس له فضل', en: 'It has no merit' } },
      { id: 'c', text: { fr: 'Il est interdit', ar: 'محرّم', en: 'It is forbidden' } },
      { id: 'd', text: { fr: 'Il expie les grands péchés', ar: 'يُكفّر الكبائر', en: 'It expiates major sins' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Le jeûne du jour de \'Arafa, j\'espère d\'Allah qu\'il expie l\'année qui le précède et l\'année qui le suit » (Muslim 1162). Le pèlerin, lui, ne jeûne pas ce jour-là (al-Bukhārī 1988).',
      ar: 'قال النبي ﷺ: « صِيَامُ يَوْمِ عَرَفَةَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ وَالسَّنَةَ الَّتِي بَعْدَهُ » (مسلم 1162)، ولم يصمه النبي ﷺ بعرفة (البخاري 1988).',
      en: '"Fasting the day of \'Arafa, I hope from Allah that it expiates the year before it and the year after it" (Muslim 1162). The pilgrim does not fast that day (al-Bukhārī 1988).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'nafl',
  },
  {
    id: 'siyam-nafl-005',
    question: {
      fr: 'Quels jours est-il interdit de jeûner ?',
      ar: 'أي الأيام يحرم صيامها؟',
      en: 'Which days is it forbidden to fast?',
    },
    options: [
      { id: 'a', text: { fr: 'Les vendredis', ar: 'أيام الجمعة', en: 'Fridays' } },
      { id: 'b', text: { fr: 'Les deux jours de l\'Aïd et les jours de Tashriq', ar: 'يومي العيدين وأيام التشريق', en: 'The two Eid days and the days of Tashriq' } },
      { id: 'c', text: { fr: 'Les lundis', ar: 'أيام الاثنين', en: 'Mondays' } },
      { id: 'd', text: { fr: 'Le jour d\'Arafat', ar: 'يوم عرفة', en: 'The day of Arafat' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le Messager d\'Allah ﷺ a interdit le jeûne de deux jours : le jour du Fitr et le jour du Aḍḥā » (Al-Muwaṭṭa\' 18, 38) ; les jours de Tashrīq ne se jeûnent pas, sauf pour le pèlerin qui ne trouve pas de sacrifice (al-Bukhārī 1997).',
      ar: 'نهى رسول الله ﷺ عن صيام يومين: يوم الفطر ويوم الأضحى (الموطأ 18، 38)، ولم يُرخّص في أيام التشريق أن يُصمن إلا لمن لم يجد الهدي (البخاري 1997).',
      en: '"The Messenger of Allah ﷺ forbade fasting on two days: the day of Fitr and the day of Aḍḥā" (Al-Muwaṭṭa\' 18, 38); the days of Tashrīq are not fasted, except by the pilgrim who finds no sacrifice (al-Bukhārī 1997).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'nafl',
  },
  {
    id: 'siyam-nafl-006',
    question: {
      fr: 'Que dit le hadith de Muslim sur le jeûne de six jours de Shawwāl après Ramadan ?',
      ar: 'ماذا ورد في حديث مسلم في صيام ستة أيام من شوال بعد رمضان؟',
      en: 'What does the hadith in Muslim say about fasting six days of Shawwāl after Ramadan?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'ils sont obligatoires', ar: 'أنها واجبة', en: 'That they are obligatory' } },
      { id: 'b', text: { fr: 'Que c\'est comme jeûner toute l\'année', ar: 'أنها كصيام الدهر', en: 'That it is like fasting the whole year' } },
      { id: 'c', text: { fr: 'Qu\'ils sont interdits', ar: 'أنها محرمة', en: 'That they are forbidden' } },
      { id: 'd', text: { fr: 'Qu\'ils remplacent le rattrapage', ar: 'أنها تجزئ عن القضاء', en: 'That they replace the make-up' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Celui qui jeûne Ramadan puis le fait suivre de six jours de Shawwāl, c\'est comme s\'il avait jeûné toute l\'année » (Muslim 1164). Mālik dit n\'avoir vu aucun savant les jeûner, par crainte qu\'on ne les rattache à Ramadan (Al-Muwaṭṭa\', livre du jeûne).',
      ar: 'قال النبي ﷺ: « مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ كَانَ كَصِيَامِ الدَّهْرِ » (مسلم 1164)، وذكر مالك أنه لم ير أحدا من أهل العلم يصومها خشية أن يُلحق برمضان ما ليس منه (الموطأ، كتاب الصيام).',
      en: '"Whoever fasts Ramadan then follows it with six days of Shawwāl, it is as if he fasted the whole year" (Muslim 1164). Mālik said he saw no scholar fast them, for fear they be attached to Ramadan (Al-Muwaṭṭa\', book of fasting).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'nafl',
  },
];

// ============================================
// Questions - Ramadan Spécificités
// ============================================

const ramadanQuestions: ExamQuestion[] = [
  {
    id: 'siyam-ram-001',
    question: {
      fr: 'Qu\'est-ce que le Suhur ?',
      ar: 'ما هو السحور؟',
      en: 'What is Suhur?',
    },
    options: [
      { id: 'a', text: { fr: 'Le repas de la rupture du jeûne', ar: 'وجبة الإفطار', en: 'The meal to break the fast' } },
      { id: 'b', text: { fr: 'Le repas pris avant l\'aube', ar: 'الوجبة قبل الفجر', en: 'The meal taken before dawn' } },
      { id: 'c', text: { fr: 'Une prière nocturne', ar: 'صلاة الليل', en: 'A night prayer' } },
      { id: 'd', text: { fr: 'L\'aumône de Ramadan', ar: 'صدقة رمضان', en: 'Ramadan charity' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Prenez le suḥūr, car il y a dans le suḥūr une bénédiction » (al-Bukhārī 1923, Muslim 1095) ; entre le suḥūr et la prière, le temps de réciter cinquante versets (al-Bukhārī 1921).',
      ar: 'قال النبي ﷺ: « تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً » (البخاري 1923، مسلم 1095)، وكان بين السحور والصلاة قدر خمسين آية (البخاري 1921).',
      en: '"Take the suḥūr, for in the suḥūr there is blessing" (al-Bukhārī 1923, Muslim 1095); between the suḥūr and the prayer, the time to recite fifty verses (al-Bukhārī 1921).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ramadan',
  },
  {
    id: 'siyam-ram-002',
    question: {
      fr: 'Si quelqu\'un insulte un jeûneur ou lui cherche querelle, que doit dire le jeûneur ?',
      ar: 'إذا شاتم أحد الصائم أو قاتله، ماذا يقول الصائم؟',
      en: 'If someone insults a fasting person or picks a fight, what should the fasting person say?',
    },
    options: [
      { id: 'a', text: { fr: 'Lui répondre de la même façon', ar: 'يرد عليه بمثله', en: 'Answer him in kind' } },
      { id: 'b', text: { fr: '« Je jeûne », deux fois', ar: 'إني صائم، مرتين', en: '"I am fasting", twice' } },
      { id: 'c', text: { fr: 'Rompre son jeûne', ar: 'يفطر', en: 'Break his fast' } },
      { id: 'd', text: { fr: 'Quitter la ville', ar: 'يخرج من البلد', en: 'Leave the town' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le jeûne est un bouclier ; que le jeûneur ne dise pas d\'obscénités et ne se conduise pas en ignorant ; si quelqu\'un le combat ou l\'insulte, qu\'il dise : je jeûne, deux fois » (al-Bukhārī 1894).',
      ar: 'قال النبي ﷺ: « وَإِنِ امْرُؤٌ قَاتَلَهُ أَوْ شَاتَمَهُ فَلْيَقُلْ إِنِّي صَائِمٌ مَرَّتَيْنِ » (البخاري 1894).',
      en: '"Fasting is a shield; let the fasting person not speak obscenely or act ignorantly; if someone fights or insults him, let him say: I am fasting, twice" (al-Bukhārī 1894).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ramadan',
  },
  {
    id: 'siyam-ram-003',
    question: {
      fr: 'Qu\'est-ce que Laylat al-Qadr ?',
      ar: 'ما هي ليلة القدر؟',
      en: 'What is Laylat al-Qadr?',
    },
    options: [
      { id: 'a', text: { fr: 'La première nuit de Ramadan', ar: 'أول ليلة من رمضان', en: 'The first night of Ramadan' } },
      { id: 'b', text: { fr: 'La nuit où le Coran a été révélé, meilleure que mille mois', ar: 'الليلة التي أُنزل فيها القرآن، خير من ألف شهر', en: 'The night when Quran was revealed, better than a thousand months' } },
      { id: 'c', text: { fr: 'La nuit de l\'Aïd', ar: 'ليلة العيد', en: 'The night of Eid' } },
      { id: 'd', text: { fr: 'Le 15ème jour de Ramadan', ar: 'اليوم 15 من رمضان', en: 'The 15th day of Ramadan' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« La nuit d\'Al-Qadr est meilleure que mille mois » [Al-Qadr : 3] ; « cherchez-la dans les nuits impaires des dix dernières de Ramadan » (al-Bukhārī 2017).',
      ar: '﴿ لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ ﴾ [القدر: 3]، « تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الأَوَاخِرِ مِنْ رَمَضَانَ » (البخاري 2017).',
      en: '"The Night of Decree is better than a thousand months" [Al-Qadr : 3]; "seek it in the odd nights of the last ten of Ramadan" (al-Bukhārī 2017).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ramadan',
  },
  {
    id: 'siyam-ram-004',
    question: {
      fr: 'Qu\'est-ce que Zakat al-Fitr ?',
      ar: 'ما هي زكاة الفطر؟',
      en: 'What is Zakat al-Fitr?',
    },
    options: [
      { id: 'a', text: { fr: 'La Zakat annuelle sur les biens', ar: 'الزكاة السنوية على المال', en: 'Annual Zakat on wealth' } },
      { id: 'b', text: { fr: 'Une aumône obligatoire à la fin de Ramadan pour purifier le jeûne', ar: 'صدقة واجبة في نهاية رمضان لتطهير الصيام', en: 'An obligatory charity at the end of Ramadan to purify fasting' } },
      { id: 'c', text: { fr: 'Un don volontaire', ar: 'تبرع طوعي', en: 'A voluntary donation' } },
      { id: 'd', text: { fr: 'L\'aumône pour les voyageurs', ar: 'صدقة للمسافرين', en: 'Charity for travelers' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Umar : « Le Messager d\'Allah ﷺ a prescrit la zakat al-fitr : un ṣā\' de dattes ou un ṣā\' d\'orge » (al-Bukhārī 1503), à donner « avant que les gens ne sortent pour la prière » (al-Bukhārī 1509) ; elle est « une purification pour le jeûneur et une nourriture pour les pauvres » (Abū Dāwūd 1609).',
      ar: 'قال ابن عمر: « فَرَضَ رَسُولُ اللَّهِ ﷺ زَكَاةَ الْفِطْرِ صَاعًا مِنْ تَمْرٍ، أَوْ صَاعًا مِنْ شَعِيرٍ » (البخاري 1503)، وأمر بها « قَبْلَ خُرُوجِ النَّاسِ إِلَى الصَّلاَةِ » (البخاري 1509)، وهي طهرة للصائم وطعمة للمساكين (أبو داود 1609).',
      en: 'Ibn \'Umar: "The Messenger of Allah ﷺ prescribed zakat al-fitr: a ṣā\' of dates or a ṣā\' of barley" (al-Bukhārī 1503), to be given "before the people go out to the prayer" (al-Bukhārī 1509); it is "a purification for the fasting person and food for the poor" (Abū Dāwūd 1609).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ramadan',
  },
  {
    id: 'siyam-ram-005',
    question: {
      fr: 'Quels aliments Abū Sa\'īd cite-t-il pour la zakat al-fitr ?',
      ar: 'ما الأطعمة التي ذكرها أبو سعيد في زكاة الفطر؟',
      en: 'Which foods does Abū Sa\'īd mention for zakat al-fitr?',
    },
    options: [
      { id: 'a', text: { fr: 'Nourriture, orge, dattes, fromage séché (aqiṭ) et raisins secs, un ṣā\' de chacun', ar: 'صاعا من طعام أو شعير أو تمر أو أقط أو زبيب', en: 'Food, barley, dates, dried cheese (aqiṭ) and raisins, a ṣā\' of each' } },
      { id: 'b', text: { fr: 'Uniquement de l\'argent', ar: 'النقود فقط', en: 'Only money' } },
      { id: 'c', text: { fr: 'De la viande', ar: 'اللحم', en: 'Meat' } },
      { id: 'd', text: { fr: 'Des vêtements', ar: 'الثياب', en: 'Clothes' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Abū Sa\'īd : « Nous donnions la zakat al-fitr : un ṣā\' de nourriture, ou un ṣā\' d\'orge, ou un ṣā\' de dattes, ou un ṣā\' d\'aqiṭ, ou un ṣā\' de raisins secs » (al-Bukhārī 1506 ; Al-Muwaṭṭa\' 17, 50). La conversion en kilos ou en argent relève des savants qu\'on interroge.',
      ar: 'قال أبو سعيد: « كُنَّا نُخْرِجُ زَكَاةَ الْفِطْرِ صَاعًا مِنْ طَعَامٍ، أَوْ صَاعًا مِنْ شَعِيرٍ » أو تمر أو أقط أو زبيب (البخاري 1506؛ الموطأ 17، 50).',
      en: 'Abū Sa\'īd: "We used to give zakat al-fitr: a ṣā\' of food, or a ṣā\' of barley, or a ṣā\' of dates, or a ṣā\' of aqiṭ, or a ṣā\' of raisins" (al-Bukhārī 1506; Al-Muwaṭṭa\' 17, 50). Converting it into kilos or money is for the scholars one consults.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ramadan',
  },
  {
    id: 'siyam-ram-006',
    question: {
      fr: 'Quand est-il recommandé de hâter l\'Iftar ?',
      ar: 'متى يُستحب تعجيل الإفطار؟',
      en: 'When is it recommended to hasten breaking fast?',
    },
    options: [
      { id: 'a', text: { fr: 'Une heure après le Maghrib', ar: 'بعد المغرب بساعة', en: 'One hour after Maghrib' } },
      { id: 'b', text: { fr: 'Dès le coucher du soleil', ar: 'عند غروب الشمس مباشرة', en: 'As soon as the sun sets' } },
      { id: 'c', text: { fr: 'Après la prière de Tarawih', ar: 'بعد صلاة التراويح', en: 'After Tarawih prayer' } },
      { id: 'd', text: { fr: 'À minuit', ar: 'عند منتصف الليل', en: 'At midnight' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Les gens ne cesseront d\'être dans le bien tant qu\'ils hâteront la rupture du jeûne » (al-Bukhārī 1957, Muslim 1098).',
      ar: 'قال النبي ﷺ: « لاَ يَزَالُ النَّاسُ بِخَيْرٍ مَا عَجَّلُوا الْفِطْرَ » (البخاري 1957، مسلم 1098).',
      en: '"People will remain in goodness as long as they hasten the breaking of the fast" (al-Bukhārī 1957, Muslim 1098).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ramadan',
  },
];

// ============================================
// Questions - Scénarios Médicaux & Santé
// ============================================

const medicalScenariosQuestions: ExamQuestion[] = [
  {
    id: 'siyam-medical-001',
    question: {
      fr: 'Un malade à qui le jeûne nuit (par exemple un diabétique, sur l\'avis de son médecin) : que dit le Coran ?',
      ar: 'مريض يضره الصوم (كالسكري بقول طبيبه): ماذا قال القرآن؟',
      en: 'A sick person whom fasting harms (for example a diabetic, on his doctor\'s advice): what does the Quran say?',
    },
    options: [
      { id: 'a', text: { fr: 'Il doit jeûner malgré tout', ar: 'يصوم على كل حال', en: 'He must fast regardless' } },
      { id: 'b', text: { fr: 'Il ne jeûne jamais plus', ar: 'لا يصوم أبدا', en: 'He never fasts again' } },
      { id: 'c', text: { fr: 'Il rompt et rattrape un nombre égal d\'autres jours ; Allah veut pour vous la facilité', ar: 'يفطر ويقضي عدة من أيام أخر، يريد الله بكم اليسر', en: 'He breaks the fast and makes up an equal number of other days; Allah intends ease for you' } },
      { id: 'd', text: { fr: 'Il jeûne un jour sur deux', ar: 'يصوم يوما ويفطر يوما', en: 'He fasts every other day' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quiconque est malade ou en voyage, alors qu\'il jeûne un nombre égal d\'autres jours. Allah veut pour vous la facilité, Il ne veut pas la difficulté pour vous » [Al-Baqara : 185]. S\'il ne peut plus jamais jeûner, il fait comme le vieillard : un mudd par jour (Al-Muwaṭṭa\' 18, 52). Le jugement de son cas revient au médecin et au savant qu\'il interroge.',
      ar: '﴿ وَمَنْ كَانَ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ۗ يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ ﴾ [البقرة: 185]، ومن عجز عن الصوم أبدا أطعم مدّا عن كل يوم (الموطأ 18، 52).',
      en: '"Whoever is ill or on a journey - then an equal number of other days. Allah intends for you ease and does not intend for you hardship" [Al-Baqara : 185]. If he can never fast again, he does as the old man: a mudd per day (Al-Muwaṭṭa\' 18, 52). His case is for the doctor and the scholar he consults.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'medical',
  },
  {
    id: 'siyam-medical-002',
    question: {
      fr: 'L\'injection d\'insuline rompt-elle le jeûne ?',
      ar: 'هل حقنة الإنسولين تُفطر؟',
      en: 'Does insulin injection break the fast?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, toute injection rompt le jeûne', ar: 'نعم، كل حقنة تُفطر', en: 'Yes, any injection breaks fast' } },
      { id: 'b', text: { fr: 'Non : les injections thérapeutiques ne rompent pas le jeûne, sauf les liquides et injections nutritives', ar: 'لا، الحقن العلاجية لا تفطر إلا السوائل والحقن المغذية', en: 'No: therapeutic injections do not break the fast, except fluids and nutritive injections' } },
      { id: 'c', text: { fr: 'Uniquement si injectée dans l\'estomac', ar: 'فقط إذا حُقنت في المعدة', en: 'Only if injected in stomach' } },
      { id: 'd', text: { fr: 'Rompt le jeûne mais on ne rattrape pas', ar: 'تُفطر لكن لا قضاء', en: 'Breaks fast but no makeup needed' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les injections thérapeutiques sous-cutanées, intramusculaires ou intraveineuses ne sont pas des annulatifs, à l\'exception des liquides et des injections nutritives (l\'Académie internationale du fiqh islamique, résolution n° 93 (10/1), 10ᵉ session (Djeddah, 1997), article 1-8).',
      ar: 'الحقن العلاجية الجلدية أو العضلية أو الوريدية لا تعتبر من المفطرات، باستثناء السوائل والحقن المغذية (مجمع الفقه الإسلامي الدولي، القرار رقم 93 (10/1)، الدورة العاشرة (جدة، 1997)، أولا، 8).',
      en: 'Therapeutic subcutaneous, intramuscular or intravenous injections are not fast-breakers, except fluids and nutritive injections (the International Islamic Fiqh Academy, resolution no. 93 (10/1), 10th session (Jeddah, 1997), article 1-8).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'medical',
  },
  {
    id: 'siyam-medical-003',
    question: {
      fr: 'Que dit le hadith d\'at-Tirmidhī de la femme qui allaite ?',
      ar: 'ماذا ورد في حديث الترمذي في المرضع؟',
      en: 'What does at-Tirmidhī\'s hadith say about the nursing woman?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle doit jeûner comme les autres', ar: 'تصوم كغيرها', en: 'She must fast like the others' } },
      { id: 'b', text: { fr: 'Allah l\'a dispensée du jeûne, comme la femme enceinte et le voyageur', ar: 'وضع الله عنها الصوم، كالحامل والمسافر', en: 'Allah has relieved her of fasting, like the pregnant woman and the traveller' } },
      { id: 'c', text: { fr: 'Elle ne rattrape jamais', ar: 'لا تقضي أبدا', en: 'She never makes up' } },
      { id: 'd', text: { fr: 'Elle ne jeûne que la nuit', ar: 'تصوم ليلا فقط', en: 'She fasts only at night' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Allah a dispensé le voyageur du jeûne et de la moitié de la prière, et la femme enceinte ou qui allaite du jeûne » (at-Tirmidhī 715, jugé bon par tous les vérificateurs). Elle rattrape ensuite : « qu\'il jeûne un nombre égal d\'autres jours » [Al-Baqara : 185].',
      ar: 'قال النبي ﷺ: « إِنَّ اللَّهَ تَعَالَى وَضَعَ عَنِ الْمُسَافِرِ الصَّوْمَ وَشَطْرَ الصَّلاَةِ وَعَنِ الْحَامِلِ أَوِ الْمُرْضِعِ الصَّوْمَ » (الترمذي 715)، ثم تقضي ﴿ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ﴾ [البقرة: 185].',
      en: '"Allah has relieved the traveller of fasting and half the prayer, and the pregnant or nursing woman of fasting" (at-Tirmidhī 715, graded good by all verifiers). She makes up afterwards: "then an equal number of other days" [Al-Baqara : 185].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'medical',
  },
  {
    id: 'siyam-medical-004',
    question: {
      fr: 'Un patient sous dialyse (hémodialyse) peut-il jeûner ?',
      ar: 'هل يجوز للمريض الذي يخضع لغسيل الكلى الصيام؟',
      en: 'Can a patient undergoing dialysis fast?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, la dialyse ne rompt pas le jeûne', ar: 'نعم، غسيل الكلى لا يُفطر', en: 'Yes, dialysis doesn\'t break fast' } },
      { id: 'b', text: { fr: 'Non : l\'hémodialyse et la dialyse péritonéale rompent le jeûne', ar: 'لا، الغسيل الكلوي الدموي والبريتواني يفطّران', en: 'No: haemodialysis and peritoneal dialysis break the fast' } },
      { id: 'c', text: { fr: 'Uniquement la dialyse péritonéale', ar: 'غسيل الكلى البريتوني فقط', en: 'Only peritoneal dialysis' } },
      { id: 'd', text: { fr: 'Dépend de l\'hôpital', ar: 'حسب المستشفى', en: 'Depends on hospital' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'l\'Académie internationale du fiqh islamique : la dialyse péritonéale et l\'hémodialyse rompent le jeûne, car elles font entrer une grande quantité d\'eau, de sels et de sucre (résolution n° 219 (23/3), 23ᵉ session (Médine, 2018)).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن الغسيل الكلوي البريتواني والدموي يفسد الصوم، لما فيه من إدخال كمية كبيرة من الماء والأملاح والسكر (القرار رقم 219 (23/3)، الدورة الثالثة والعشرون (المدينة المنورة، 2018)).',
      en: 'the International Islamic Fiqh Academy: peritoneal dialysis and haemodialysis break the fast, since they introduce a large quantity of water, salts and sugar (resolution no. 219 (23/3), 23rd session (Medina, 2018)).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'medical',
  },
  {
    id: 'siyam-medical-005',
    question: {
      fr: 'L\'utilisation d\'un inhalateur pour l\'asthme rompt-elle le jeûne ?',
      ar: 'هل استعمال بخاخ الربو يُفطر؟',
      en: 'Does using an asthma inhaler break the fast?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, car une substance entre dans le corps', ar: 'نعم، لأن مادة تدخل الجسم', en: 'Yes, as substance enters body' } },
      { id: 'b', text: { fr: 'Non : l\'inhalateur ne rompt pas le jeûne (le nébuliseur, lui, le rompt)', ar: 'لا، بخاخ الربو لا يفطّر، وأما جهاز التبخير فمفطّر', en: 'No: the inhaler does not break the fast (the nebuliser does)' } },
      { id: 'c', text: { fr: 'Rompt uniquement le jour', ar: 'يُفطر النهار فقط', en: 'Breaks only daytime' } },
      { id: 'd', text: { fr: 'Permis seulement en cas d\'urgence', ar: 'مباح فقط عند الطوارئ', en: 'Permitted only in emergency' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'l\'Académie internationale du fiqh islamique : l\'inhalateur pour l\'asthme n\'affecte pas le jeûne, car il vise les voies respiratoires et ce qui atteint l\'estomac est infime ; le nébuliseur, lui, rompt le jeûne, la quantité étant bien plus grande (résolution n° 219 (23/3), 23ᵉ session (Médine, 2018)).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن بخاخ الربو لا يؤثر على صحة الصوم لأنه يستهدف الجهاز التنفسي وما يصل إلى المعدة منه يسير مغتفر، وأن جهاز التبخير الرئوي مفطر (القرار رقم 219 (23/3)، الدورة الثالثة والعشرون (المدينة المنورة، 2018)).',
      en: 'the International Islamic Fiqh Academy: the asthma inhaler does not affect the fast, since it targets the airways and what reaches the stomach is minimal; the nebuliser does break the fast, the quantity being much larger (resolution no. 219 (23/3), 23rd session (Medina, 2018)).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'medical',
  },
  {
    id: 'siyam-medical-006',
    question: {
      fr: 'Une prise de sang pour analyse médicale rompt-elle le jeûne ?',
      ar: 'هل سحب الدم للتحليل الطبي يُفطر؟',
      en: 'Does a blood draw for medical analysis break the fast?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, tout prélèvement de sang rompt le jeûne', ar: 'نعم، كل سحب للدم يُفطر', en: 'Yes, any blood draw breaks fast' } },
      { id: 'b', text: { fr: 'Non : la prise de sang pour analyse, comme le don de sang, ne rompt pas le jeûne', ar: 'لا، سحب الدم للتحليل أو التبرع لا يفطّر', en: 'No: drawing blood for analysis, like donating blood, does not break the fast' } },
      { id: 'c', text: { fr: 'Uniquement si plus de 1 litre', ar: 'فقط إذا كان أكثر من ١ لتر', en: 'Only if more than 1 liter' } },
      { id: 'd', text: { fr: 'Rompt le jeûne mais pas le Ramadan', ar: 'يُفطر الصوم لكن ليس رمضان', en: 'Breaks fast but not Ramadan' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'l\'Académie internationale du fiqh islamique : le prélèvement de sang pour des analyses ou pour un don ne rompt pas le jeûne ; la transfusion reçue, elle, le rompt (résolution n° 219 (23/3), 23ᵉ session (Médine, 2018)).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن سحب الدم للتحاليل المخبرية أو التبرع به لا يفسد الصوم، وأن نقل الدم مفطر (القرار رقم 219 (23/3)، الدورة الثالثة والعشرون (المدينة المنورة، 2018)).',
      en: 'the International Islamic Fiqh Academy: drawing blood for tests or donation does not break the fast; receiving a transfusion does (resolution no. 219 (23/3), 23rd session (Medina, 2018)).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'medical',
  },
  {
    id: 'siyam-medical-007',
    question: {
      fr: 'Recevoir une transfusion sanguine pendant le jeûne : qu\'a décidé l\'Académie internationale du fiqh islamique ?',
      ar: 'نقل الدم إلى الصائم: ماذا قرر مجمع الفقه الإسلامي الدولي؟',
      en: 'Receiving a blood transfusion while fasting: what did the International Islamic Fiqh Academy decide?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle ne rompt pas le jeûne', ar: 'لا يفطّر', en: 'It does not break the fast' } },
      { id: 'b', text: { fr: 'Elle rompt le jeûne, car elle contient une grande quantité d\'eau', ar: 'يفطّر لاحتوائه على كمية كبيرة من الماء', en: 'It breaks the fast, since it contains a large quantity of water' } },
      { id: 'c', text: { fr: 'Elle oblige à l\'expiation', ar: 'يوجب الكفارة', en: 'It requires expiation' } },
      { id: 'd', text: { fr: 'Elle n\'a pas été examinée', ar: 'لم يُنظر فيه', en: 'It was not examined' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La transfusion rompt le jeûne, car le sang transfusé contient une grande quantité d\'eau (l\'Académie internationale du fiqh islamique, résolution n° 219 (23/3), 23ᵉ session (Médine, 2018)). Le malade rattrape ensuite [Al-Baqara : 185].',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن نقل الدم مفطر لاحتوائه على كمية كبيرة من الماء (القرار رقم 219 (23/3)، الدورة الثالثة والعشرون (المدينة المنورة، 2018))، ويقضي المريض [البقرة: 185].',
      en: 'A transfusion breaks the fast, since transfused blood contains a large quantity of water (the International Islamic Fiqh Academy, resolution no. 219 (23/3), 23rd session (Medina, 2018)). The patient makes up afterwards [Al-Baqara : 185].',
    },
    points: 3,
    difficulty: 'medium',
    category: 'medical',
  },
  {
    id: 'siyam-medical-008',
    question: {
      fr: 'Les gouttes pour les yeux ou les oreilles rompent-elles le jeûne ?',
      ar: 'هل قطرات العين أو الأذن تُفطر؟',
      en: 'Do eye or ear drops break the fast?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, toutes les gouttes rompent le jeûne', ar: 'نعم، كل القطرات تُفطر', en: 'Yes, all drops break fast' } },
      { id: 'b', text: { fr: 'Non : le collyre et les gouttes auriculaires ne rompent pas le jeûne, si l\'on évite d\'avaler ce qui atteint la gorge', ar: 'لا، قطرة العين والأذن لا تفطّران إذا اجتُنب ابتلاع ما نفذ إلى الحلق', en: 'No: eye and ear drops do not break the fast, if one avoids swallowing what reaches the throat' } },
      { id: 'c', text: { fr: 'Uniquement les gouttes nasales', ar: 'قطرات الأنف فقط', en: 'Only nasal drops' } },
      { id: 'd', text: { fr: 'Rompent uniquement si avalées', ar: 'تُفطر فقط إذا بُلعت', en: 'Break only if swallowed' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les gouttes pour les yeux, les gouttes et lavages d\'oreille, les gouttes et sprays nasaux ne sont pas des annulatifs, si l\'on évite d\'avaler ce qui parvient à la gorge (l\'Académie internationale du fiqh islamique, résolution n° 93 (10/1), 10ᵉ session (Djeddah, 1997), article 1-1).',
      ar: 'قطرة العين أو الأذن أو غسولها أو قطرة الأنف أو بخاخه لا تعتبر من المفطرات إذا اجتنب ابتلاع ما نفذ إلى الحلق (مجمع الفقه الإسلامي الدولي، القرار رقم 93 (10/1)، الدورة العاشرة (جدة، 1997)، أولا، 1).',
      en: 'Eye drops, ear drops and washes, nasal drops and sprays are not fast-breakers, if one avoids swallowing what reaches the throat (the International Islamic Fiqh Academy, resolution no. 93 (10/1), 10th session (Jeddah, 1997), article 1-1).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'medical',
  },
  {
    id: 'siyam-medical-009',
    question: {
      fr: 'Une personne perd la raison certains jours (troubles graves). Que doit-elle pour ces jours-là ?',
      ar: 'شخص يفقد عقله بعض الأيام. فما عليه في تلك الأيام؟',
      en: 'A person loses their reason on some days (serious disorders). What do they owe for those days?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'expiation de soixante pauvres', ar: 'كفارة ستين مسكينا', en: 'The expiation of sixty poor people' } },
      { id: 'b', text: { fr: 'Rien : la plume est levée de celui qui a perdu la raison jusqu\'à ce qu\'il la recouvre', ar: 'لا شيء، فالقلم مرفوع عن المجنون حتى يعقل', en: 'Nothing: the pen is lifted from one who has lost his reason until he recovers it' } },
      { id: 'c', text: { fr: 'Le rattrapage double', ar: 'قضاء مضاعف', en: 'Double make-up' } },
      { id: 'd', text: { fr: 'Un mois de jeûne en plus', ar: 'صيام شهر زائد', en: 'An extra month of fasting' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« La plume est levée pour trois : le dormeur jusqu\'à ce qu\'il se réveille, l\'enfant jusqu\'à ce qu\'il grandisse, et celui qui a perdu la raison jusqu\'à ce qu\'il la recouvre » (at-Tirmidhī 1423) : il n\'est responsable que des jours où il a sa lucidité. Pour un traitement qui oblige à rompre, il est un malade [Al-Baqara : 185].',
      ar: 'قال النبي ﷺ: رُفع القلم عن ثلاثة: عن النائم حتى يستيقظ، وعن الصبي حتى يكبر، وعن المجنون حتى يعقل (الترمذي 1423)، فلا يلزمه إلا ما كان فيه عاقلا، وإن احتاج إلى علاج يفطّره فهو مريض [البقرة: 185].',
      en: '"The pen is lifted from three: the sleeper until he wakes, the child until he grows up, and the one who has lost his reason until he recovers it" (at-Tirmidhī 1423): he is only responsible for the days when he is lucid. For a treatment that forces him to break the fast, he is a sick person [Al-Baqara : 185].',
    },
    points: 3,
    difficulty: 'medium',
    category: 'medical',
  },
  {
    id: 'siyam-medical-010',
    question: {
      fr: 'Un jeûneur, qui a commencé son jeûne, subit une opération sous anesthésie générale sans recevoir de liquides nutritifs. Son jeûne est-il rompu ?',
      ar: 'صائم بيّت الصيام ثم أجريت له عملية بالتخدير العام دون سوائل مغذية. هل فسد صومه؟',
      en: 'A fasting person, having begun his fast, undergoes surgery under general anaesthesia without receiving nutritive fluids. Is his fast broken?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, toute anesthésie rompt le jeûne', ar: 'نعم، كل تخدير يفطّر', en: 'Yes, any anaesthesia breaks the fast' } },
      { id: 'b', text: { fr: 'Non : la perte de conscience due à l\'anesthésie ne le rompt pas, tant qu\'on ne lui donne pas de liquides nutritifs', ar: 'لا، فقد الوعي بالتخدير لا يفسده ما لم يصاحبه إعطاء السوائل', en: 'No: loss of consciousness from anaesthesia does not break it, as long as no nutritive fluids are given' } },
      { id: 'c', text: { fr: 'Oui, et il doit une expiation', ar: 'نعم وعليه الكفارة', en: 'Yes, and he owes an expiation' } },
      { id: 'd', text: { fr: 'Seulement si l\'opération dure plus d\'une heure', ar: 'إن طالت أكثر من ساعة فقط', en: 'Only if the operation lasts more than an hour' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La perte de conscience due à une anesthésie générale pendant une partie du jour — même prolongée jusqu\'au soir — ne rompt pas le jeûne si elle survient pendant le jeûne et ne s\'accompagne pas de liquides (l\'Académie internationale du fiqh islamique, résolution n° 219 (23/3), 23ᵉ session (Médine, 2018)).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن فقد الوعي بسبب التخدير العام لجزء من النهار، ولو استمر بقية يومه، لا يفسد الصوم إن وقع التخدير أثناء الصوم ما لم يصاحبه إعطاء السوائل (القرار رقم 219 (23/3)، الدورة الثالثة والعشرون (المدينة المنورة، 2018)).',
      en: 'Loss of consciousness from general anaesthesia for part of the day — even lasting until evening — does not break the fast if it occurs during the fast and is not accompanied by fluids (the International Islamic Fiqh Academy, resolution no. 219 (23/3), 23rd session (Medina, 2018)).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'medical',
  },
];

// ============================================
// Questions - I'tikaf (Retraite Spirituelle)
// ============================================

const itikafQuestions: ExamQuestion[] = [
  {
    id: 'siyam-itikaf-001',
    question: {
      fr: 'Quelle est la définition du I\'tikaf ?',
      ar: 'ما تعريف الاعتكاف؟',
      en: 'What is the definition of I\'tikaf?',
    },
    options: [
      { id: 'a', text: { fr: 'Prier la nuit dans n\'importe quel lieu', ar: 'الصلاة ليلا في أي مكان', en: 'Praying at night anywhere' } },
      { id: 'b', text: { fr: 'La retraite spirituelle dans la mosquée avec l\'intention de se consacrer à l\'adoration', ar: 'الخلوة الروحية في المسجد بنية التفرغ للعبادة', en: 'Spiritual retreat in mosque with intention to devote to worship' } },
      { id: 'c', text: { fr: 'Jeûner tous les jours du mois', ar: 'صيام كل أيام الشهر', en: 'Fasting all days of month' } },
      { id: 'd', text: { fr: 'Méditer seul chez soi', ar: 'التأمل وحيدا في البيت', en: 'Meditating alone at home' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Ne cohabitez pas avec elles pendant que vous êtes en retraite rituelle dans les mosquées » [Al-Baqara : 187] ; le Prophète ﷺ faisait l\'i\'tikāf des dix derniers jours de Ramadan, jusqu\'à sa mort (al-Bukhārī 2026).',
      ar: '﴿ وَلَا تُبَاشِرُوهُنَّ وَأَنْتُمْ عَاكِفُونَ فِي الْمَسَاجِدِ ﴾ [البقرة: 187]، وكان النبي ﷺ « يَعْتَكِفُ الْعَشْرَ الأَوَاخِرَ مِنْ رَمَضَانَ حَتَّى تَوَفَّاهُ اللَّهُ » (البخاري 2026).',
      en: '"Do not have relations with them as long as you are staying for worship in the mosques" [Al-Baqara : 187]; the Prophet ﷺ made i\'tikāf in the last ten days of Ramadan until his death (al-Bukhārī 2026).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'itikaf',
  },
  {
    id: 'siyam-itikaf-002',
    question: {
      fr: 'Où se fait l\'i\'tikāf ?',
      ar: 'أين يكون الاعتكاف؟',
      en: 'Where is i\'tikāf performed?',
    },
    options: [
      { id: 'a', text: { fr: 'Dans les mosquées ; dans celle où se tient la prière du vendredi si la retraite inclut un vendredi (Mālik)', ar: 'في المساجد، وفي الجامع إن تخلل اعتكافه جمعة (مالك)', en: 'In the mosques; in the one where the Friday prayer is held if the retreat includes a Friday (Mālik)' } },
      { id: 'b', text: { fr: 'N\'importe où, même au marché', ar: 'في أي مكان ولو في السوق', en: 'Anywhere, even at the market' } },
      { id: 'c', text: { fr: 'Seulement à La Mecque', ar: 'بمكة فقط', en: 'Only in Mecca' } },
      { id: 'd', text: { fr: 'Seulement à la maison', ar: 'في البيت فقط', en: 'Only at home' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« …pendant que vous êtes en retraite rituelle dans les mosquées » [Al-Baqara : 187]. Mālik : toute mosquée convient, mais celle où se tient la Jumu\'a si la retraite inclut un vendredi (Al-Muwaṭṭa\' 19, 3).',
      ar: '﴿ وَأَنْتُمْ عَاكِفُونَ فِي الْمَسَاجِدِ ﴾ [البقرة: 187]، وقال مالك: يعتكف في كل مسجد، فإن تخلل اعتكافه جمعة ففي المسجد الجامع (الموطأ 19، 3).',
      en: '"…as long as you are staying for worship in the mosques" [Al-Baqara : 187]. Mālik: any mosque will do, but the one where the Jumu\'a is held if the retreat includes a Friday (Al-Muwaṭṭa\' 19, 3).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'itikaf',
  },
  {
    id: 'siyam-itikaf-003',
    question: {
      fr: 'Le I\'tikaf doit-il se faire avec le jeûne ?',
      ar: 'هل يُشترط الصوم للاعتكاف؟',
      en: 'Must I\'tikaf be done with fasting?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui : pour Mālik, pas d\'i\'tikāf sans jeûne', ar: 'نعم، لا اعتكاف إلا بصيام عند مالك', en: 'Yes: for Mālik, there is no i\'tikāf without fasting' } },
      { id: 'b', text: { fr: 'Non, mais le jeûne est fortement recommandé', ar: 'لا، ولكن يستحب الصوم', en: 'No, but fasting is strongly recommended' } },
      { id: 'c', text: { fr: 'Le jeûne n\'a aucun lien avec l\'i\'tikāf', ar: 'لا صلة للصوم بالاعتكاف', en: 'Fasting has no link with i\'tikāf' } },
      { id: 'd', text: { fr: 'Uniquement en Ramadan', ar: 'في رمضان فقط', en: 'Only in Ramadan' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik : « C\'est ce que nous suivons ici : pas d\'i\'tikāf sans jeûne » (Al-Muwaṭṭa\' 19, 4). Le cours suit cette position malikite.',
      ar: 'قال مالك: « وَعَلَى ذَلِكَ الأَمْرُ عِنْدَنَا أَنَّهُ لاَ اعْتِكَافَ إِلاَّ بِصِيَامٍ » (الموطأ 19، 4).',
      en: 'Mālik: "That is the practice with us: there is no i\'tikāf without fasting" (Al-Muwaṭṭa\' 19, 4). The course follows this Mālikī position.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'itikaf',
  },
  {
    id: 'siyam-itikaf-004',
    question: {
      fr: 'La femme peut-elle faire le I\'tikaf ?',
      ar: 'هل يجوز للمرأة الاعتكاف؟',
      en: 'Can a woman do I\'tikaf?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, l\'i\'tikāf est réservé aux hommes', ar: 'لا، الاعتكاف للرجال', en: 'No, i\'tikāf is for men only' } },
      { id: 'b', text: { fr: 'Oui, à la mosquée, comme les épouses du Prophète ﷺ qui y dressaient leurs tentes', ar: 'نعم، في المسجد كما كانت أزواج النبي ﷺ يضربن أخبيتهن فيه', en: 'Yes, in the mosque, as the wives of the Prophet ﷺ who pitched their tents there' } },
      { id: 'c', text: { fr: 'Uniquement après la ménopause', ar: 'بعد انقطاع الحيض فقط', en: 'Only after menopause' } },
      { id: 'd', text: { fr: 'Uniquement si elle n\'a pas d\'enfants', ar: 'إن لم يكن لها ولد', en: 'Only if she has no children' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'L\'i\'tikāf se fait « dans les mosquées » [Al-Baqara : 187] ; les épouses du Prophète ﷺ dressaient leurs tentes à la mosquée (al-Bukhārī 2034). Si ses règles surviennent, elle rentre chez elle, puis reprend où elle s\'était arrêtée une fois pure (Mālik, Al-Muwaṭṭa\' 19, 7).',
      ar: 'الاعتكاف ﴿ فِي الْمَسَاجِدِ ﴾ [البقرة: 187]، وكانت أزواج النبي ﷺ يضربن أخبيتهن في المسجد (البخاري 2034)، فإن حاضت رجعت ثم بنت على ما مضى إذا طهرت (مالك، الموطأ 19، 7).',
      en: 'I\'tikāf is "in the mosques" [Al-Baqara : 187]; the wives of the Prophet ﷺ pitched their tents in the mosque (al-Bukhārī 2034). If her period comes, she goes home, then resumes where she left off once pure (Mālik, Al-Muwaṭṭa\' 19, 7).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'itikaf',
  },
  {
    id: 'siyam-itikaf-005',
    question: {
      fr: 'Pour quelle raison peut-on sortir de la mosquée pendant le I\'tikaf ?',
      ar: 'لأي سبب يجوز الخروج من المسجد أثناء الاعتكاف؟',
      en: 'For what reason can one leave mosque during I\'tikaf?',
    },
    options: [
      { id: 'a', text: { fr: 'Uniquement pour aller travailler', ar: 'للعمل فقط', en: 'Only to go to work' } },
      { id: 'b', text: { fr: 'Pour ses besoins naturels ; ni pour visiter un malade ni pour un enterrement', ar: 'لحاجة الإنسان، لا لعيادة مريض ولا لجنازة', en: 'For his natural needs; neither to visit a sick person nor for a funeral' } },
      { id: 'c', text: { fr: 'Pour toute raison, sans restriction', ar: 'لأي سبب، بلا قيد', en: 'For any reason, without restriction' } },
      { id: 'd', text: { fr: 'On ne peut jamais sortir', ar: 'لا يمكن الخروج أبدا', en: 'Can never leave' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ā\'isha : il n\'entrait à la maison que pour un besoin (al-Bukhārī 2029). Mālik : le retraitant ne sort que pour ses besoins, ni pour visiter un malade ni pour suivre un convoi funèbre (Al-Muwaṭṭa\' 19, 2).',
      ar: 'قالت عائشة: « وَكَانَ لاَ يَدْخُلُ الْبَيْتَ إِلاَّ لِحَاجَةٍ » (البخاري 2029)، وقال مالك: لا يخرج المعتكف إلا لحاجة الإنسان، ولا يعود مريضا ولا يتبع جنازة (الموطأ 19، 2).',
      en: '\'Ā\'isha: he would not enter the house except for a need (al-Bukhārī 2029). Mālik: the one in retreat leaves only for his needs, neither to visit a sick person nor to follow a funeral (Al-Muwaṭṭa\' 19, 2).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'itikaf',
  },
  {
    id: 'siyam-itikaf-006',
    question: {
      fr: 'Pour la retraite des dix derniers jours, quand le retraitant entre-t-il à la mosquée selon Mālik ?',
      ar: 'متى يدخل المعتكف المسجد لاعتكاف العشر الأواخر عند مالك؟',
      en: 'For the retreat of the last ten days, when does the one in retreat enter the mosque according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Le 21 après la prière de l\'aube', ar: 'يوم الحادي والعشرين بعد الفجر', en: 'On the 21st after the dawn prayer' } },
      { id: 'b', text: { fr: 'Avant le coucher du soleil de la première nuit de sa retraite', ar: 'قبل غروب الشمس من الليلة التي يريد أن يعتكف فيها', en: 'Before sunset of the first night of his retreat' } },
      { id: 'c', text: { fr: 'À minuit', ar: 'عند منتصف الليل', en: 'At midnight' } },
      { id: 'd', text: { fr: 'N\'importe quand', ar: 'في أي وقت', en: 'At any time' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : celui qui veut faire l\'i\'tikāf entre à la mosquée avant le coucher du soleil de la nuit où il commence, et il y dort (Al-Muwaṭṭa\' 19, 3). Le Prophète ﷺ faisait l\'i\'tikāf des dix derniers jours (al-Bukhārī 2026).',
      ar: 'قال مالك: من أراد أن يعتكف دخل المسجد قبل غروب الشمس من الليلة التي يريد أن يعتكف فيها، ويبيت فيه (الموطأ 19، 3)، وكان النبي ﷺ يعتكف العشر الأواخر (البخاري 2026).',
      en: 'Mālik: whoever wants to make i\'tikāf enters the mosque before sunset of the night on which he begins, and sleeps there (Al-Muwaṭṭa\' 19, 3). The Prophet ﷺ made i\'tikāf in the last ten days (al-Bukhārī 2026).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'itikaf',
  },
  {
    id: 'siyam-itikaf-007',
    question: {
      fr: 'Que peut faire le Mu\'takif (personne en I\'tikaf) dans la mosquée ?',
      ar: 'ماذا يمكن للمعتكف أن يفعل في المسجد؟',
      en: 'What can the Mu\'takif (person in I\'tikaf) do in the mosque?',
    },
    options: [
      { id: 'a', text: { fr: 'Uniquement prier, rien d\'autre', ar: 'الصلاة فقط، لا شيء آخر', en: 'Only pray, nothing else' } },
      { id: 'b', text: { fr: 'Prier, lire le Coran, invoquer, dormir à la mosquée, se faire coiffer, recevoir une visite', ar: 'الصلاة والقراءة والذكر، والمبيت في المسجد، والترجيل، واستقبال الزائر', en: 'Pray, recite Quran, make dhikr, sleep in the mosque, have his hair combed, receive a visit' } },
      { id: 'c', text: { fr: 'Uniquement rester debout en prière', ar: 'الوقوف للصلاة فقط', en: 'Only stand in prayer' } },
      { id: 'd', text: { fr: 'Interdiction de parler', ar: 'منع الكلام', en: 'Forbidden to speak' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ā\'isha lui peignait les cheveux pendant sa retraite (al-Bukhārī 2029) ; Ṣafiyya vint lui rendre visite (al-Bukhārī 2035) ; Mālik : il dort à la mosquée et peut demander qu\'on règle une affaire simple pour lui (Al-Muwaṭṭa\' 19, 3).',
      ar: 'كانت عائشة ترجّل رأسه وهو معتكف (البخاري 2029)، وزارته صفية (البخاري 2035)، وقال مالك: يبيت في المسجد، ولا بأس أن يأمر بإصلاح ضيعته (الموطأ 19، 3).',
      en: '\'Ā\'isha combed his hair during his retreat (al-Bukhārī 2029); Ṣafiyya came to visit him (al-Bukhārī 2035); Mālik: he sleeps in the mosque and may ask someone to see to a simple matter for him (Al-Muwaṭṭa\' 19, 3).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'itikaf',
  },
  {
    id: 'siyam-itikaf-008',
    question: {
      fr: 'Qu\'annule le I\'tikaf ?',
      ar: 'ما الذي يُبطل الاعتكاف؟',
      en: 'What invalidates I\'tikaf?',
    },
    options: [
      { id: 'a', text: { fr: 'Parler', ar: 'الكلام', en: 'Speaking' } },
      { id: 'b', text: { fr: 'Sortir sans nécessité, et les rapports intimes (même le baiser selon Mālik)', ar: 'الخروج لغير حاجة، والمباشرة (وحتى القبلة عند مالك)', en: 'Leaving without necessity, and intimate relations (even a kiss according to Mālik)' } },
      { id: 'c', text: { fr: 'Manger', ar: 'الأكل', en: 'Eating' } },
      { id: 'd', text: { fr: 'Dormir', ar: 'النوم', en: 'Sleeping' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Ne cohabitez pas avec elles pendant que vous êtes en retraite rituelle dans les mosquées » [Al-Baqara : 187] ; Mālik étend l\'interdit au baiser (Al-Muwaṭṭa\' 19, 8) et interdit de sortir sans nécessité (19, 2).',
      ar: '﴿ وَلَا تُبَاشِرُوهُنَّ وَأَنْتُمْ عَاكِفُونَ فِي الْمَسَاجِدِ ﴾ [البقرة: 187]، ومنع مالك القبلة (الموطأ 19، 8) والخروج لغير حاجة (19، 2).',
      en: '"Do not have relations with them as long as you are staying for worship in the mosques" [Al-Baqara : 187]; Mālik extends the prohibition to kissing (Al-Muwaṭṭa\' 19, 8) and forbids leaving without necessity (19, 2).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'itikaf',
  },
];

// ============================================
// Questions - Kaffara (Expiation) Détaillée
// ============================================

const kaffaraQuestions: ExamQuestion[] = [
  {
    id: 'siyam-kaffara-001',
    question: {
      fr: 'Qu\'est-ce que la Kaffara en cas de rupture intentionnelle du jeûne de Ramadan sans excuse ?',
      ar: 'ما كفارة الإفطار المتعمد في رمضان بلا عذر؟',
      en: 'What is the Kaffara for intentionally breaking Ramadan fast without excuse?',
    },
    options: [
      { id: 'a', text: { fr: 'Jeûner 1 jour seulement', ar: 'صيام يوم واحد فقط', en: 'Fast 1 day only' } },
      { id: 'b', text: { fr: 'Affranchir un esclave, ou jeûner 60 jours consécutifs, ou nourrir 60 pauvres', ar: 'عتق رقبة، أو صيام 60 يوما متتابعا، أو إطعام 60 مسكينا', en: 'Free a slave, or fast 60 consecutive days, or feed 60 poor' } },
      { id: 'c', text: { fr: 'Donner 100 euros', ar: 'دفع 100 يورو', en: 'Pay 100 euros' } },
      { id: 'd', text: { fr: 'Prier 100 Rak\'ah', ar: 'صلاة 100 ركعة', en: 'Pray 100 Rak\'ah' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Affranchir un esclave, sinon jeûner deux mois consécutifs, sinon nourrir soixante pauvres (al-Bukhārī 1936, Muslim 1111) ; dans le hadith rapporté par Mālik, les trois sont reliées par « ou » (Al-Muwaṭṭa\' 18, 30).',
      ar: 'عتق رقبة، فإن لم يجد فصيام شهرين متتابعين، فإن لم يستطع فإطعام ستين مسكينا (البخاري 1936، مسلم 1111)، وجاءت في حديث مالك بـ« أو » (الموطأ 18، 30).',
      en: 'Freeing a slave, otherwise fasting two consecutive months, otherwise feeding sixty poor people (al-Bukhārī 1936, Muslim 1111); in the hadith reported by Mālik, the three are joined by "or" (Al-Muwaṭṭa\' 18, 30).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'kaffara',
  },
  {
    id: 'siyam-kaffara-002',
    question: {
      fr: 'Le jeûne d\'expiation doit être de deux mois consécutifs. Que fait la femme dont les règles l\'interrompent, d\'après le cours ?',
      ar: 'صيام الكفارة شهران متتابعان. فماذا تفعل المرأة إذا قطعه الحيض بحسب الدرس؟',
      en: 'The expiation fast must be two consecutive months. What does a woman do when her period interrupts it, according to the course?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle recommence depuis le début', ar: 'تستأنف من أوله', en: 'She starts again from the beginning' } },
      { id: 'b', text: { fr: 'Elle reprend, une fois pure, là où elle s\'était arrêtée', ar: 'تبني إذا طهرت على ما مضى', en: 'She resumes, once pure, where she had stopped' } },
      { id: 'c', text: { fr: 'Elle est dispensée de l\'expiation', ar: 'تسقط عنها الكفارة', en: 'She is exempt from the expiation' } },
      { id: 'd', text: { fr: 'Elle paie une amende', ar: 'تدفع غرامة', en: 'She pays a fine' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Jeûner deux mois consécutifs » (al-Bukhārī 1936) ; la femme qui a ses règles reprend, une fois pure, là où elle s\'était arrêtée (Mālik, Al-Muwaṭṭa\', livre de l\'i\'tikāf).',
      ar: 'صيام « شَهْرَيْنِ مُتَتَابِعَيْنِ » (البخاري 1936)، والحائض إذا طهرت بنت على ما مضى (مالك، الموطأ، كتاب الاعتكاف).',
      en: '"Fasting two consecutive months" (al-Bukhārī 1936); the woman whose period comes resumes, once pure, where she had stopped (Mālik, Al-Muwaṭṭa\', book of i\'tikāf).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'kaffara',
  },
  {
    id: 'siyam-kaffara-003',
    question: {
      fr: 'Si vous ne pouvez pas jeûner 60 jours, quelle est l\'alternative ?',
      ar: 'إن لم تستطع صيام 60 يوما، ما البديل؟',
      en: 'If you cannot fast 60 days, what is the alternative?',
    },
    options: [
      { id: 'a', text: { fr: 'Prier beaucoup', ar: 'الصلاة كثيرا', en: 'Pray a lot' } },
      { id: 'b', text: { fr: 'Nourrir soixante pauvres, un mudd par pauvre au mudd du Prophète ﷺ', ar: 'إطعام ستين مسكينا، لكل مسكين مدّ بمدّ النبي ﷺ', en: 'Feeding sixty poor people, one mudd per poor person by the mudd of the Prophet ﷺ' } },
      { id: 'c', text: { fr: 'Lire le Coran 60 fois', ar: 'قراءة القرآن 60 مرة', en: 'Read Quran 60 times' } },
      { id: 'd', text: { fr: 'Aucune alternative', ar: 'لا بديل', en: 'No alternative' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Après le jeûne vient « nourrir soixante pauvres » (al-Bukhārī 1936) ; Mālik : un mudd par pauvre, au mudd du Prophète ﷺ (Al-Muwaṭṭa\', livre de la zakāt).',
      ar: 'بعد الصيام « إِطْعَامَ سِتِّينَ مِسْكِينًا » (البخاري 1936)، لكل مسكين مدّ بمدّ النبي ﷺ (مالك، الموطأ، كتاب الزكاة).',
      en: 'After fasting comes "feeding sixty poor people" (al-Bukhārī 1936); Mālik: one mudd per poor person, by the mudd of the Prophet ﷺ (Al-Muwaṭṭa\', book of zakāt).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'kaffara',
  },
  {
    id: 'siyam-kaffara-004',
    question: {
      fr: 'Manger ou boire par oubli en Ramadan nécessite-t-il la Kaffara ?',
      ar: 'الأكل أو الشرب سهوا في رمضان هل يُوجب الكفارة؟',
      en: 'Does eating or drinking forgetfully in Ramadan require Kaffara?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, Kaffara obligatoire', ar: 'نعم، كفارة واجبة', en: 'Yes, Kaffara obligatory' } },
      { id: 'b', text: { fr: 'Non, pas d\'expiation ; il poursuit son jeûne (et Mālik demande de rattraper un jeûne obligatoire)', ar: 'لا كفارة، ويتم صومه (ويقضي الواجب عند مالك)', en: 'No expiation; he completes his fast (and Mālik asks to make up an obligatory fast)' } },
      { id: 'c', text: { fr: 'Kaffara de 30 jours', ar: 'كفارة 30 يوما', en: 'Kaffara of 30 days' } },
      { id: 'd', text: { fr: 'Qada seulement', ar: 'قضاء فقط', en: 'Qada only' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Pas d\'expiation pour l\'oubli : « c\'est Allah qui l\'a nourri et abreuvé » (al-Bukhārī 1933) ; Mālik demande de rattraper ce jour s\'il s\'agit d\'un jeûne obligatoire (Al-Muwaṭṭa\' 18, 49).',
      ar: 'لا كفارة على الناسي: « فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ » (البخاري 1933)، ويقضي الواجب عند مالك (الموطأ 18، 49).',
      en: 'No expiation for forgetfulness: "it is Allah who fed him and gave him drink" (al-Bukhārī 1933); Mālik asks to make up the day if the fast was obligatory (Al-Muwaṭṭa\' 18, 49).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'kaffara',
  },
  {
    id: 'siyam-kaffara-005',
    question: {
      fr: 'La Kaffara est-elle requise pour toute rupture du jeûne de Ramadan ?',
      ar: 'هل الكفارة مطلوبة لكل إفطار في رمضان؟',
      en: 'Is Kaffara required for every Ramadan fast breaking?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, pour toute rupture, même par oubli', ar: 'نعم لكل فطر ولو ناسيا', en: 'Yes, for any breaking, even by forgetfulness' } },
      { id: 'b', text: { fr: 'Pour le rapport intime, et, d\'après le hadith rapporté par Mālik, pour toute rupture volontaire du jeûne de Ramadan', ar: 'للجماع، ولكل فطر متعمد في رمضان على ظاهر حديث مالك', en: 'For intercourse, and, according to the hadith reported by Mālik, for any deliberate breaking of the Ramadan fast' } },
      { id: 'c', text: { fr: 'Seulement si on mange de la viande', ar: 'إن أكل لحما فقط', en: 'Only if one eats meat' } },
      { id: 'd', text: { fr: 'Jamais', ar: 'أبدا', en: 'Never' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le rapport intime en Ramadan oblige à l\'expiation (al-Bukhārī 1936). Mālik rapporte « qu\'un homme rompit le jeûne en Ramadan, et le Prophète ﷺ lui ordonna d\'expier » (Al-Muwaṭṭa\' 18, 30 ; Muslim 1111), sans préciser comment : toute rupture volontaire. Pas d\'expiation pour l\'oubli (al-Bukhārī 1933) ni pour un jour de rattrapage (Mālik).',
      ar: 'الجماع في رمضان يوجب الكفارة (البخاري 1936)، وروى مالك: « أَنَّ رَجُلاً أَفْطَرَ فِي رَمَضَانَ فَأَمَرَهُ رَسُولُ اللَّهِ ﷺ أَنْ يُكَفِّرَ » (الموطأ 18، 30؛ مسلم 1111)، ولا كفارة على الناسي (البخاري 1933).',
      en: 'Intercourse in Ramadan requires expiation (al-Bukhārī 1936). Mālik reports "that a man broke the fast in Ramadan, and the Prophet ﷺ ordered him to expiate" (Al-Muwaṭṭa\' 18, 30; Muslim 1111), without saying how: any deliberate breaking. No expiation for forgetfulness (al-Bukhārī 1933) nor for a make-up day (Mālik).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'kaffara',
  },
  {
    id: 'siyam-kaffara-006',
    question: {
      fr: 'La fidya et l\'expiation par la nourriture se donnent-elles en nourriture ou en argent, d\'après le cours ?',
      ar: 'هل تُخرج الفدية والإطعام في الكفارة طعاما أم نقدا بحسب الدرس؟',
      en: 'Are the fidya and the feeding expiation given as food or money, according to the course?',
    },
    options: [
      { id: 'a', text: { fr: 'En argent uniquement', ar: 'نقدا فقط', en: 'Money only' } },
      { id: 'b', text: { fr: 'En nourriture : un mudd par pauvre', ar: 'طعاما: مدّ لكل مسكين', en: 'As food: one mudd per poor person' } },
      { id: 'c', text: { fr: 'En or', ar: 'ذهبا', en: 'In gold' } },
      { id: 'd', text: { fr: 'En vêtements', ar: 'ثيابا', en: 'As clothing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La fidya est « nourrir un pauvre » [Al-Baqara : 184], un mudd de nourriture par jour (Al-Muwaṭṭa\' 18, 52) ; l\'expiation, « nourrir soixante pauvres » (al-Bukhārī 1936), un mudd par pauvre (Mālik, livre de la zakāt). Pour une conversion en argent, on interroge un savant.',
      ar: 'الفدية ﴿ طَعَامُ مِسْكِينٍ ﴾ [البقرة: 184]، مدّ عن كل يوم (الموطأ 18، 52)، والكفارة « إِطْعَامَ سِتِّينَ مِسْكِينًا » (البخاري 1936)، مدّ لكل مسكين (مالك، كتاب الزكاة).',
      en: 'The fidya is "feeding a poor person" [Al-Baqara : 184], a mudd of food per day (Al-Muwaṭṭa\' 18, 52); the expiation, "feeding sixty poor people" (al-Bukhārī 1936), a mudd per poor person (Mālik, book of zakāt). For conversion into money, one asks a scholar.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'kaffara',
  },
  {
    id: 'siyam-kaffara-007',
    question: {
      fr: 'L\'homme du hadith ne pouvait ni affranchir, ni jeûner, ni nourrir. Que fit le Prophète ﷺ ?',
      ar: 'لم يستطع الرجل في الحديث عتقا ولا صياما ولا إطعاما. فماذا فعل النبي ﷺ؟',
      en: 'The man in the hadith could neither free a slave, nor fast, nor feed. What did the Prophet ﷺ do?',
    },
    options: [
      { id: 'a', text: { fr: 'Il le chassa de la mosquée', ar: 'طرده من المسجد', en: 'He drove him out of the mosque' } },
      { id: 'b', text: { fr: 'Il lui donna un panier de dattes à distribuer, puis, l\'homme étant le plus pauvre, lui dit de le manger', ar: 'أعطاه عرقا من تمر ليتصدق به، فلما قال ما أحد أحوج مني قال: كله', en: 'He gave him a basket of dates to distribute, then, the man being the poorest, told him to eat it' } },
      { id: 'c', text: { fr: 'Il lui imposa un emprunt', ar: 'ألزمه بالاستدانة', en: 'He made him take a loan' } },
      { id: 'd', text: { fr: 'Il annula son jeûne pour toujours', ar: 'أبطل صومه أبدا', en: 'He cancelled his fast forever' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'On apporta au Prophète ﷺ un panier de dattes : « Prends ceci et donne-le en aumône. » L\'homme dit que personne n\'en avait plus besoin que lui ; le Prophète ﷺ rit et dit : « Mange-le » (al-Bukhārī 1936 ; Al-Muwaṭṭa\' 18, 30).',
      ar: 'أُتي النبي ﷺ بعرق فيه تمر فقال: « خُذْ هَذَا فَتَصَدَّقْ بِهِ »، فقال الرجل: ما أحد أحوج مني، فقال: « كُلْهُ » (الموطأ 18، 30؛ البخاري 1936).',
      en: 'A basket of dates was brought to the Prophet ﷺ: "Take this and give it in charity." The man said no one needed it more than he; the Prophet ﷺ laughed and said: "Eat it" (al-Bukhārī 1936; Al-Muwaṭṭa\' 18, 30).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'kaffara',
  },
  {
    id: 'siyam-kaffara-008',
    question: {
      fr: 'Celui qui rompt volontairement un jour de rattrapage (qaḍā\') de Ramadan doit-il l\'expiation ?',
      ar: 'من أفطر عمدا في يوم قضاء رمضان، هل عليه كفارة؟',
      en: 'Does one who deliberately breaks a make-up day (qaḍā\') of Ramadan owe the expiation?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, soixante jours', ar: 'نعم، شهرين', en: 'Yes, sixty days' } },
      { id: 'b', text: { fr: 'Non : selon Mālik, seul ce jour est à rattraper', ar: 'لا، وإنما يقضي ذلك اليوم عند مالك', en: 'No: according to Mālik, only that day is to be made up' } },
      { id: 'c', text: { fr: 'Oui, et il refait tout Ramadan', ar: 'نعم ويعيد رمضان كله', en: 'Yes, and he repeats all of Ramadan' } },
      { id: 'd', text: { fr: 'Non, et il n\'a rien à rattraper', ar: 'لا، ولا قضاء عليه', en: 'No, and he has nothing to make up' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : celui qui rompt un jour de rattrapage n\'a que ce jour à rattraper (Al-Muwaṭṭa\', livre du jeûne) ; l\'expiation vise la rupture du jeûne de Ramadan lui-même (Al-Muwaṭṭa\' 18, 30).',
      ar: 'قال مالك: من أفطر في قضاء رمضان فليس عليه إلا قضاء ذلك اليوم (الموطأ، كتاب الصيام)، والكفارة في الفطر في رمضان (الموطأ 18، 30).',
      en: 'Mālik: whoever breaks a make-up day only has that day to make up (Al-Muwaṭṭa\', book of fasting); the expiation concerns breaking the Ramadan fast itself (Al-Muwaṭṭa\' 18, 30).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'kaffara',
  },
];

// ============================================
// Assemblage de l'examen COMPLET
// ============================================

const allQuestions: ExamQuestion[] = [
  ...definitionQuestions,       // 5 questions
  ...conditionsQuestions,       // 5 questions
  ...annulatifsQuestions,       // 8 questions
  ...dispensesQuestions,        // 6 questions
  ...medicalScenariosQuestions, // 10 questions - NOUVEAU
  ...itikafQuestions,           // 8 questions - NOUVEAU
  ...kaffaraQuestions,          // 8 questions - NOUVEAU
  ...naflQuestions,             // 6 questions
  ...ramadanQuestions,          // 6 questions
  // Total : 62 questions
];

export const examSiyamFinal: ExamConfig = {
  id: 'exam-siyam-final',
  type: 'course',
  level: 'intermediate',
  title: {
    fr: 'Examen Complet - Fiqh du Jeûne',
    ar: 'الامتحان الشامل - فقه الصيام',
    en: 'Complete Exam - Fiqh of Fasting',
  },
  description: {
    fr: 'Examen de 48 questions sélectionnées aléatoirement parmi une banque de 62 questions. Couvre tous les aspects du jeûne : définition, conditions, annulatifs, dispenses, scénarios médicaux, I\'tikaf, Kaffara, et jeûne surérogatoire.',
    ar: 'امتحان من 48 سؤالاً يتم اختيارها عشوائياً من بنك يضم 62 سؤالاً. يغطي جميع جوانب الصيام: التعريف، الشروط، المفطرات، الرخص، السيناريوهات الطبية، الاعتكاف، الكفارة، وصيام التطوع.',
    en: 'Exam with 48 questions randomly selected from a pool of 62. Covers all aspects of fasting: definition, conditions, invalidators, exemptions, medical scenarios, I\'tikaf, Kaffara, and voluntary fasting.',
  },
  instructions: {
    fr: 'Vous avez 60 minutes pour répondre à 48 questions. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir.',
    ar: 'لديك 60 دقيقة للإجابة على 48 سؤالاً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح.',
    en: 'You have 60 minutes to answer 48 questions. Each question has one correct answer. A score of 70% is required to pass.',
  },
  courseSlug: 'siyam',
  questionPool: allQuestions,
  questionsPerExam: 48,
  categoryConfig: [
    { category: 'definition', count: 4 },
    { category: 'conditions', count: 4 },
    { category: 'annulatifs', count: 7 },
    { category: 'dispenses', count: 5 },
    { category: 'medical', count: 8 },
    { category: 'itikaf', count: 6 },
    { category: 'kaffara', count: 6 },
    { category: 'nafl', count: 4 },
    { category: 'ramadan', count: 4 },
  ],
  questions: [],
  duration: 60,
  passingScore: 70,
  maxAttempts: 5,
  shuffleQuestions: true,
  shuffleOptions: true,
  showAnswersAfter: 'complete',
  hasCertificate: true,
  certificateName: {
    fr: 'Certificat de réussite - Fiqh as-Siyam',
    ar: 'شهادة النجاح - فقه الصيام',
    en: 'Certificate of Achievement - Fiqh as-Siyam',
  },
  createdAt: '2026-01-31',
};

export default examSiyamFinal;
