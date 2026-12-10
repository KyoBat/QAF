/**
 * Examen Final - Fiqh de la Zakat (Aumône Légale)
 *
 * Relu le 8 décembre 2026 sur le cours vérifié (bases-fiqh-zakat, leçons 028 à
 * 036) : mêmes 57 identifiants, catégories, niveaux et points ; chaque
 * explication cite sa preuve (Coran, hadith authentique numéroté, Al-Muwaṭṭa'
 * de Mālik, résolutions n° 2, 21, 28, 121, 143, 165 et 237 de l'Académie
 * internationale du fiqh islamique). Retirés : grammes, kilos et euros (renvoyés
 * aux savants), « avis majoritaires » sans source, finance moderne non tranchée
 * (ETF, NFT, obligations, miles).
 *
 * Revu le 10 décembre 2026 sur la version malikite sourcée du cours : explications
 * accordées à la Risāla, à la Mudawwana, à al-Kāfī et à al-Muntaqā (zakat al-fiṭr le
 * matin de l'Aïd, part des cœurs à gagner, « fī sabīli Llāh », détail des bovins,
 * irrigation, légumes, espèces de grains, associés).
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Questions - Définition et Statut
// ============================================

const definitionQuestions: ExamQuestion[] = [
  {
    id: 'zakat-def-001',
    question: {
      fr: 'Quelle est la signification linguistique de "Zakat" ?',
      ar: 'ما معنى الزكاة لغةً؟',
      en: 'What is the linguistic meaning of "Zakat"?',
    },
    options: [
      { id: 'a', text: { fr: 'La purification et l\'accroissement', ar: 'التطهير والنماء', en: 'Purification and growth' } },
      { id: 'b', text: { fr: 'L\'impôt', ar: 'الضريبة', en: 'Tax' } },
      { id: 'c', text: { fr: 'Le partage', ar: 'المشاركة', en: 'Sharing' } },
      { id: 'd', text: { fr: 'L\'obligation', ar: 'الوجوب', en: 'Obligation' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Coran associe la zakat à la purification et à la bénédiction : « Prélève de leurs biens une Sadaqa par laquelle tu les purifies et les bénis » [At-Tawba : 103] ; « une aumône ne diminue en rien un bien » (Muslim 2588).',
      ar: '﴿ خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِمْ بِهَا ﴾ [التوبة: 103]، و« مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ » (مسلم 2588).',
      en: 'The Quran links zakat with purification and blessing: "Take, [O, Muhammad], from their wealth a charity by which you purify them and cause them increase" [At-Tawba : 103]; "charity does not decrease wealth" (Muslim 2588).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'definition',
  },
  {
    id: 'zakat-def-002',
    question: {
      fr: 'Quel est le statut de la Zakat en Islam ?',
      ar: 'ما حكم الزكاة في الإسلام؟',
      en: 'What is the ruling of Zakat in Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'Sunna Mu\'akkada', ar: 'سنة مؤكدة', en: 'Confirmed Sunnah' } },
      { id: 'b', text: { fr: 'Recommandée', ar: 'مستحبة', en: 'Recommended' } },
      { id: 'c', text: { fr: 'Obligatoire - 3ème pilier de l\'Islam', ar: 'فرض - الركن الثالث من أركان الإسلام', en: 'Obligatory - 3rd pillar of Islam' } },
      { id: 'd', text: { fr: 'Permise', ar: 'مباحة', en: 'Permissible' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'L\'Islam est bâti sur cinq piliers, dont l\'acquittement de la zakat (al-Bukhārī 8, Muslim 16) ; Abū Bakr : « la zakat est le droit dû sur les biens » (al-Bukhārī 1400).',
      ar: 'بني الإسلام على خمس، منها إيتاء الزكاة (البخاري 8، مسلم 16)، وقال أبو بكر: « فَإِنَّ الزَّكَاةَ حَقُّ الْمَالِ » (البخاري 1400).',
      en: 'Islam is built on five pillars, among them the giving of zakat (al-Bukhārī 8, Muslim 16); Abū Bakr: "zakat is the right due on wealth" (al-Bukhārī 1400).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'definition',
  },
  {
    id: 'zakat-def-003',
    question: {
      fr: 'Quel verset coranique mentionne les bénéficiaires de la Zakat ?',
      ar: 'ما الآية القرآنية التي تذكر مصارف الزكاة؟',
      en: 'Which Quranic verse mentions the recipients of Zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Sourate At-Tawba, verset 60', ar: 'سورة التوبة، الآية 60', en: 'Surah At-Tawba, verse 60' } },
      { id: 'b', text: { fr: 'Sourate Al-Baqara, verset 183', ar: 'سورة البقرة، الآية 183', en: 'Surah Al-Baqara, verse 183' } },
      { id: 'c', text: { fr: 'Sourate An-Nisa, verset 36', ar: 'سورة النساء، الآية 36', en: 'Surah An-Nisa, verse 36' } },
      { id: 'd', text: { fr: 'Sourate Al-Ma\'ida, verset 55', ar: 'سورة المائدة، الآية 55', en: 'Surah Al-Ma\'ida, verse 55' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« …ne sont destinés que pour les pauvres, les indigents, ceux qui y travaillent, ceux dont les cœurs sont à gagner (à l\'Islam), l\'affranchissement des jougs, ceux qui sont lourdement endettés, dans le sentier d\'Allah, et pour le voyageur (en détresse). C\'est un décret d\'Allah ! » [At-Tawba : 60].',
      ar: '﴿ إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ ﴾ [التوبة: 60].',
      en: '"Zakah expenditures are only for the poor and for the needy and for those employed to collect [zakah] and for bringing hearts together [for Islam] and for freeing captives [or slaves] and for those in debt and for the cause of Allah and for the [stranded] traveler" [At-Tawba : 60].',
    },
    points: 3,
    difficulty: 'medium',
    category: 'definition',
  },
  {
    id: 'zakat-def-004',
    question: {
      fr: 'Que dit le Prophète ﷺ sur celui qui refuse de payer la Zakat ?',
      ar: 'ماذا قال النبي ﷺ فيمن يمنع الزكاة؟',
      en: 'What did the Prophet ﷺ say about one who refuses to pay Zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'C\'est un péché mineur', ar: 'إنه ذنب صغير', en: 'It is a minor sin' } },
      { id: 'b', text: { fr: 'Il n\'y a pas de conséquence', ar: 'لا عقوبة', en: 'There is no consequence' } },
      { id: 'c', text: { fr: 'Il doit faire des bonnes actions supplémentaires', ar: 'عليه أعمال صالحة إضافية', en: 'He must do extra good deeds' } },
      { id: 'd', text: { fr: 'Son argent sera transformé en serpent le Jour du Jugement', ar: 'يُحول ماله إلى ثعبان يوم القيامة', en: 'His money will become a serpent on Judgment Day' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Celui qui n\'acquitte pas la zakat de ses biens : au Jour de la Résurrection, ils prendront la forme d\'un serpent chauve qui s\'enroulera autour de son cou et lui dira : « Je suis ton bien, je suis ton trésor » (al-Bukhārī 1403).',
      ar: 'قال النبي ﷺ: من آتاه الله مالا فلم يؤد زكاته مُثّل له يوم القيامة شجاعا أقرع يطوّقه، ثم يأخذ بلهزمتيه يقول: « أَنَا مَالُكَ، أَنَا كَنْزُكَ » (البخاري 1403).',
      en: 'Whoever does not pay the zakat of his wealth: on the Day of Resurrection it will take the form of a bald serpent that coils around his neck and says: "I am your wealth, I am your treasure" (al-Bukhārī 1403).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'definition',
  },
];

// ============================================
// Questions - Conditions d'Obligation
// ============================================

const conditionsQuestions: ExamQuestion[] = [
  {
    id: 'zakat-cond-001',
    question: {
      fr: 'Quelles sont les conditions d\'obligation de la Zakat ?',
      ar: 'ما شروط وجوب الزكاة؟',
      en: 'What are the conditions for Zakat to be obligatory?',
    },
    options: [
      { id: 'a', text: { fr: 'Islam, liberté, possession du Nisab, passage d\'une année lunaire (Hawl)', ar: 'الإسلام، الحرية، ملك النصاب، مرور الحول', en: 'Islam, freedom, owning Nisab, passage of lunar year (Hawl)' } },
      { id: 'b', text: { fr: 'Être riche uniquement', ar: 'أن يكون غنيًا فقط', en: 'Being rich only' } },
      { id: 'c', text: { fr: 'Être marié et avoir des enfants', ar: 'أن يكون متزوجًا وله أولاد', en: 'Being married with children' } },
      { id: 'd', text: { fr: 'Avoir plus de 40 ans', ar: 'أن يكون عمره فوق 40 سنة', en: 'Being over 40 years old' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Elle est prise des musulmans : « prise de leurs riches et rendue à leurs pauvres » (al-Bukhārī 1395) ; elle n\'est due qu\'à partir d\'un seuil : « Pas de sadaqa en dessous de cinq awāq » (al-Bukhārī 1447) ; et après une année écoulée sur le bien (Al-Muwaṭṭa\' 17, 6).',
      ar: 'تؤخذ من المسلمين: « تُؤْخَذُ مِنْ أَغْنِيَائِهِمْ وَتُرَدُّ عَلَى فُقَرَائِهِمْ » (البخاري 1395)، ولا تجب إلا في النصاب: « لَيْسَ فِيمَا دُونَ خَمْسِ أَوَاقٍ صَدَقَةٌ » (البخاري 1447)، وبعد الحول (الموطأ 17، 6).',
      en: 'It is taken from Muslims: "taken from their rich and returned to their poor" (al-Bukhārī 1395); it is due only from a threshold: "There is no charity on less than five awāq" (al-Bukhārī 1447); and after a year has passed over the wealth (Al-Muwaṭṭa\' 17, 6).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'conditions',
  },
  {
    id: 'zakat-cond-002',
    question: {
      fr: 'Qu\'est-ce que le Nisab ?',
      ar: 'ما هو النصاب؟',
      en: 'What is the Nisab?',
    },
    options: [
      { id: 'a', text: { fr: 'Le pourcentage de Zakat à payer', ar: 'نسبة الزكاة الواجبة', en: 'The percentage of Zakat to pay' } },
      { id: 'b', text: { fr: 'La date de paiement', ar: 'تاريخ الدفع', en: 'The payment date' } },
      { id: 'c', text: { fr: 'Le seuil minimum de richesse rendant la Zakat obligatoire', ar: 'الحد الأدنى من المال الذي تجب فيه الزكاة', en: 'The minimum threshold of wealth making Zakat obligatory' } },
      { id: 'd', text: { fr: 'Le type de bien', ar: 'نوع المال', en: 'The type of wealth' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le nisab : cinq awāq d\'argent, soit deux cents dirhams (al-Bukhārī 1447, 1454) ; vingt dinars d\'or selon Mālik (Al-Muwaṭṭa\' 17, 7) ; cinq chameaux, cinq awsuq de récolte (al-Bukhārī 1447). Pour la valeur actuelle en monnaie, on interroge un savant.',
      ar: 'النصاب: خمس أواق من الورق أي مائتا درهم (البخاري 1447، 1454)، وعشرون دينارا من الذهب عند مالك (الموطأ 17، 7)، وخمس ذود وخمسة أوسق (البخاري 1447).',
      en: 'The nisab: five awāq of silver, i.e. two hundred dirhams (al-Bukhārī 1447, 1454); twenty dinars of gold according to Mālik (Al-Muwaṭṭa\' 17, 7); five camels, five awsuq of crops (al-Bukhārī 1447). For today\'s value in money, one asks a scholar.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'conditions',
  },
  {
    id: 'zakat-cond-003',
    question: {
      fr: 'Qu\'est-ce que le Hawl (حول) ?',
      ar: 'ما هو الحول؟',
      en: 'What is Hawl?',
    },
    options: [
      { id: 'a', text: { fr: 'Le mois de paiement', ar: 'شهر الدفع', en: 'The month of payment' } },
      { id: 'b', text: { fr: 'La bénédiction sur les biens', ar: 'البركة في المال', en: 'The blessing on wealth' } },
      { id: 'c', text: { fr: 'Le montant total à payer', ar: 'المبلغ الإجمالي للدفع', en: 'The total amount to pay' } },
      { id: 'd', text: { fr: 'L\'écoulement d\'une année lunaire complète sur la possession du Nisab', ar: 'مرور سنة قمرية كاملة على ملك النصاب', en: 'The passage of a complete lunar year on owning the Nisab' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Pas de zakat sur un bien avant qu\'une année ne se soit écoulée sur lui (Al-Muwaṭṭa\' 17, 6) ; Mālik donne au bien nouvellement acquis sa propre année (Al-Muwaṭṭa\' 17, 7).',
      ar: 'لا زكاة في مال حتى يحول عليه الحول (الموطأ 17، 6)، والفائدة يُستقبل بها حول (مالك، الموطأ 17، 7).',
      en: 'No zakat on wealth until a year has passed over it (Al-Muwaṭṭa\' 17, 6); Mālik gives newly acquired wealth its own year (Al-Muwaṭṭa\' 17, 7).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'conditions',
  },
  {
    id: 'zakat-cond-004',
    question: {
      fr: 'La Zakat est-elle obligatoire sur l\'argent des enfants mineurs ?',
      ar: 'هل تجب الزكاة في مال الطفل الصغير؟',
      en: 'Is Zakat obligatory on the wealth of minor children?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui : \'Ā\'isha prélevait la zakat sur les biens des orphelins dont elle s\'occupait', ar: 'نعم، كانت عائشة تخرج الزكاة من أموال الأيتام الذين في حجرها', en: 'Yes: \'Ā\'isha took zakat from the wealth of the orphans in her care' } },
      { id: 'b', text: { fr: 'Non, jamais', ar: 'لا، أبدًا', en: 'No, never' } },
      { id: 'c', text: { fr: 'Seulement à leur majorité', ar: 'عند بلوغهم فقط', en: 'Only when they come of age' } },
      { id: 'd', text: { fr: 'Seulement après 10 ans', ar: 'فقط بعد 10 سنوات', en: 'Only after 10 years' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Al-Qāsim ibn Muḥammad : « \'Ā\'isha s\'occupait de moi et d\'un de mes frères, orphelins dans sa maison, et elle prélevait la zakat sur nos biens » (Al-Muwaṭṭa\' 17, 13).',
      ar: 'قال القاسم بن محمد: كانت عائشة تليني أنا وأخا لي يتيمين في حجرها، فكانت تخرج من أموالنا الزكاة (الموطأ 17، 13).',
      en: 'Al-Qāsim ibn Muḥammad: "\'Ā\'isha looked after me and a brother of mine, orphans in her house, and she took zakat from our wealth" (Al-Muwaṭṭa\' 17, 13).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'conditions',
  },
];

// ============================================
// Questions - Biens soumis à la Zakat
// ============================================

const biensQuestions: ExamQuestion[] = [
  {
    id: 'zakat-biens-001',
    question: {
      fr: 'Lesquels de ces biens sont soumis à la Zakat ?',
      ar: 'أي من هذه الأموال تجب فيها الزكاة؟',
      en: 'Which of these assets are subject to Zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Vêtements personnels', ar: 'الملابس الشخصية', en: 'Personal clothing' } },
      { id: 'b', text: { fr: 'La maison d\'habitation', ar: 'بيت السكن', en: 'The residence' } },
      { id: 'c', text: { fr: 'Or, argent, argent liquide, marchandises commerciales', ar: 'الذهب، الفضة، النقود، عروض التجارة', en: 'Gold, silver, cash, trade goods' } },
      { id: 'd', text: { fr: 'La voiture personnelle', ar: 'السيارة الشخصية', en: 'The personal car' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'L\'or et l\'argent (al-Bukhārī 1447, 1454 ; Al-Muwaṭṭa\' 17, 7), les billets qui ont leurs règles (l\'Académie internationale du fiqh islamique, résolution n° 21, 3ᵉ session, Amman, 1986), les marchandises (Al-Muwaṭṭa\' 17, 19), le bétail et les récoltes (al-Bukhārī 1447, 1483).',
      ar: 'الذهب والفضة (البخاري 1447، 1454؛ الموطأ 17، 7)، والأوراق النقدية لها أحكامهما (مجمع الفقه الإسلامي الدولي، القرار رقم 21، الدورة الثالثة، عمّان، 1986)، وعروض التجارة (الموطأ 17، 19)، والأنعام والزروع (البخاري 1447، 1483).',
      en: 'Gold and silver (al-Bukhārī 1447, 1454; Al-Muwaṭṭa\' 17, 7), banknotes which follow their rules (the International Islamic Fiqh Academy, resolution no. 21, 3rd session, Amman, 1986), merchandise (Al-Muwaṭṭa\' 17, 19), livestock and crops (al-Bukhārī 1447, 1483).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'biens',
  },
  {
    id: 'zakat-biens-002',
    question: {
      fr: 'Quel est le Nisab de l\'or ?',
      ar: 'ما نصاب الذهب؟',
      en: 'What is the Nisab for gold?',
    },
    options: [
      { id: 'a', text: { fr: '20 grammes', ar: '20 غرام', en: '20 grams' } },
      { id: 'b', text: { fr: '1 kilogramme', ar: '1 كيلوغرام', en: '1 kilogram' } },
      { id: 'c', text: { fr: '100 grammes', ar: '100 غرام', en: '100 grams' } },
      { id: 'd', text: { fr: 'Vingt dinars, selon Mālik', ar: 'عشرون دينارا عند مالك', en: 'Twenty dinars, according to Mālik' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Mālik : « La Sunna sur laquelle il n\'y a pas de divergence chez nous : la zakat est due sur vingt dinars comme elle est due sur deux cents dirhams » (Al-Muwaṭṭa\' 17, 7). Pour l\'équivalent en grammes ou en euros, on interroge un savant.',
      ar: 'قال مالك: السنة التي لا اختلاف فيها عندنا أن الزكاة تجب في عشرين دينارا كما تجب في مائتي درهم (الموطأ 17، 7).',
      en: 'Mālik: "The Sunna on which there is no disagreement with us: zakat is due on twenty dinars as it is due on two hundred dirhams" (Al-Muwaṭṭa\' 17, 7). For the equivalent in grams or euros, one asks a scholar.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'biens',
  },
  {
    id: 'zakat-biens-003',
    question: {
      fr: 'Quel est le Nisab de l\'argent (métal) ?',
      ar: 'ما نصاب الفضة؟',
      en: 'What is the Nisab for silver?',
    },
    options: [
      { id: 'a', text: { fr: 'Cinq awāq, soit deux cents dirhams', ar: 'خمس أواق، أي مائتا درهم', en: 'Five awāq, i.e. two hundred dirhams' } },
      { id: 'b', text: { fr: '100 grammes', ar: '100 غرام', en: '100 grams' } },
      { id: 'c', text: { fr: '1 kilogramme', ar: '1 كيلوغرام', en: '1 kilogram' } },
      { id: 'd', text: { fr: '50 grammes', ar: '50 غرام', en: '50 grams' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Pas de sadaqa en dessous de cinq awāq » (al-Bukhārī 1447) ; avec cent quatre-vingt-dix dirhams seulement, « rien n\'est dû » (al-Bukhārī 1454).',
      ar: 'قال النبي ﷺ: « لَيْسَ فِيمَا دُونَ خَمْسِ أَوَاقٍ صَدَقَةٌ » (البخاري 1447)، وإن لم تكن إلا تسعين ومائة فليس فيها شيء (البخاري 1454).',
      en: '"There is no charity on less than five awāq" (al-Bukhārī 1447); with only one hundred and ninety dirhams, "nothing is due" (al-Bukhārī 1454).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'biens',
  },
  {
    id: 'zakat-biens-004',
    question: {
      fr: 'Quel est le taux de Zakat sur l\'or, l\'argent et l\'argent liquide ?',
      ar: 'ما نسبة الزكاة في الذهب والفضة والنقود؟',
      en: 'What is the Zakat rate on gold, silver and cash?',
    },
    options: [
      { id: 'a', text: { fr: '5%', ar: '5%', en: '5%' } },
      { id: 'b', text: { fr: '10%', ar: '10%', en: '10%' } },
      { id: 'c', text: { fr: '2.5% (un quart du dixième)', ar: '2.5% (ربع العشر)', en: '2.5% (one quarter of one tenth)' } },
      { id: 'd', text: { fr: '20%', ar: '20%', en: '20%' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Dans la lettre d\'Abū Bakr : « et pour l\'argent, un quart du dixième » (al-Bukhārī 1454), soit un quarantième ; les billets suivent la même règle (résolution n° 21 de l\'Académie internationale du fiqh islamique).',
      ar: 'في كتاب أبي بكر: « وَفِي الرِّقَةِ رُبْعُ الْعُشْرِ » (البخاري 1454)، والأوراق النقدية مثلها (القرار رقم 21 لـمجمع الفقه الإسلامي الدولي).',
      en: 'In Abū Bakr\'s letter: "and on silver, a quarter of a tenth" (al-Bukhārī 1454), i.e. one fortieth; banknotes follow the same rule (resolution no. 21 of the International Islamic Fiqh Academy).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'biens',
  },
  {
    id: 'zakat-biens-005',
    question: {
      fr: 'Les bijoux en or portés par les femmes sont-ils soumis à la Zakat ?',
      ar: 'هل تجب الزكاة في حلي الذهب الملبوسة؟',
      en: 'Are gold jewelry worn by women subject to Zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, toujours', ar: 'نعم، دائمًا', en: 'Yes, always' } },
      { id: 'b', text: { fr: 'Non, jamais', ar: 'لا، أبدًا', en: 'No, never' } },
      { id: 'c', text: { fr: 'Pas de zakat sur les bijoux portés, selon la pratique de \'Ā\'isha et d\'Ibn \'Umar rapportée par Mālik', ar: 'لا زكاة في الحلي الملبوس، على ما رواه مالك من فعل عائشة وابن عمر', en: 'No zakat on jewellery that is worn, according to the practice of \'Ā\'isha and Ibn \'Umar reported by Mālik' } },
      { id: 'd', text: { fr: 'Seulement si plus de 1 kg', ar: 'فقط إذا كان أكثر من 1 كجم', en: 'Only if more than 1 kg' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '\'Ā\'isha avait la garde des filles orphelines de son frère, qui avaient des bijoux, et n\'en prélevait pas la zakat ; Ibn \'Umar paraît d\'or ses filles et ses servantes sans en sortir la zakat (Al-Muwaṭṭa\' 17, 10-11). L\'or et l\'argent qu\'on ne porte pas sont comptés au poids (17, 11).',
      ar: 'كانت عائشة تلي بنات أخيها يتامى في حجرها لهن الحلي فلا تخرج من حليهن الزكاة، وكان ابن عمر يحلّي بناته وجواريه الذهب ثم لا يخرج من حليهن الزكاة (الموطأ 17، 10-11).',
      en: '\'Ā\'isha had the care of her brother\'s orphan daughters, who had jewellery, and did not take zakat from it; Ibn \'Umar adorned his daughters and slave-girls with gold without paying zakat on it (Al-Muwaṭṭa\' 17, 10-11). Gold and silver not worn are counted by weight (17, 11).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'biens',
  },
  {
    id: 'zakat-biens-006',
    question: {
      fr: 'Comment calcule-t-on la Zakat sur les marchandises commerciales ?',
      ar: 'كيف تُحسب زكاة عروض التجارة؟',
      en: 'How is Zakat on trade goods calculated?',
    },
    options: [
      { id: 'a', text: { fr: 'Sur le prix d\'achat', ar: 'على سعر الشراء', en: 'On the purchase price' } },
      { id: 'b', text: { fr: 'On ne paie pas de Zakat sur le commerce', ar: 'لا زكاة في التجارة', en: 'No Zakat on trade' } },
      { id: 'c', text: { fr: 'Sur le profit uniquement', ar: 'على الربح فقط', en: 'On profit only' } },
      { id: 'd', text: { fr: 'Le commerçant qui achète et vend sans cesse évalue chaque année ses marchandises au mois qu\'il s\'est fixé ; celui qui garde un bien jusqu\'à le vendre paie une seule zakat à la vente', ar: 'المدير يقوّم عروضه كل عام في شهر يجعله لزكاته، والمحتكر يزكي مرة واحدة إذا باع', en: 'The trader who constantly buys and sells values his goods each year in the month he has set; one who holds an item until selling it pays a single zakat on sale' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Mālik distingue celui qui fait tourner ses marchandises, qui les évalue chaque année au mois fixé, et celui qui garde un bien jusqu\'à le vendre, qui paie une seule zakat quand il vend (Al-Muwaṭṭa\' 17, 19 ; 17, 18).',
      ar: 'فرّق مالك بين المدير الذي يقوّم عروضه كل عام، والمحتكر الذي يزكي ثمنه مرة واحدة إذا باع (الموطأ 17، 19؛ 17، 18).',
      en: 'Mālik distinguishes the one who turns over his goods, who values them each year in the set month, and the one who holds an item until selling it, who pays a single zakat when he sells (Al-Muwaṭṭa\' 17, 19; 17, 18).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'biens',
  },
];

// ============================================
// Questions - Bénéficiaires (Asnaf)
// ============================================

const beneficiairesQuestions: ExamQuestion[] = [
  {
    id: 'zakat-benef-001',
    question: {
      fr: 'Combien de catégories de bénéficiaires de la Zakat sont mentionnées dans le Coran ?',
      ar: 'كم صنفًا من أصناف الزكاة ذُكر في القرآن؟',
      en: 'How many categories of Zakat recipients are mentioned in the Quran?',
    },
    options: [
      { id: 'a', text: { fr: '8 catégories', ar: '8 أصناف', en: '8 categories' } },
      { id: 'b', text: { fr: '5 catégories', ar: '5 أصناف', en: '5 categories' } },
      { id: 'c', text: { fr: '10 catégories', ar: '10 أصناف', en: '10 categories' } },
      { id: 'd', text: { fr: '12 catégories', ar: '12 صنفًا', en: '12 categories' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Huit catégories : les pauvres, les indigents, ceux qui y travaillent, ceux dont les cœurs sont à gagner, l\'affranchissement, les endettés, le sentier d\'Allah et le voyageur en détresse [At-Tawba : 60]. On donne selon le besoin, sans obligation de couvrir les huit (Mālik, Al-Muwaṭṭa\' 17, 27).',
      ar: 'ثمانية أصناف [التوبة: 60]، ويعطى بحسب الحاجة ولا يلزم استيعاب الأصناف (مالك، الموطأ 17، 27).',
      en: 'Eight categories: the poor, the needy, those who work on it, those whose hearts are to be won, freeing captives, debtors, the cause of Allah and the stranded traveller [At-Tawba : 60]. One gives according to need, without having to cover all eight (Mālik, Al-Muwaṭṭa\' 17, 27).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'beneficiaires',
  },
  {
    id: 'zakat-benef-002',
    question: {
      fr: 'Qui est l\'indigent (miskīn) d\'après le Prophète ﷺ ?',
      ar: 'من المسكين بحسب قول النبي ﷺ؟',
      en: 'Who is the needy person (miskīn) according to the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: 'Celui qui fait le tour des gens et qu\'une ou deux bouchées renvoient', ar: 'الذي يطوف على الناس ترده اللقمة واللقمتان', en: 'The one who goes round the people and is sent away with a mouthful or two' } },
      { id: 'b', text: { fr: 'Celui qui ne trouve pas de quoi se suffire, qu\'on ne remarque pas pour lui faire l\'aumône, et qui ne demande pas', ar: 'الذي لا يجد غنى يغنيه، ولا يُفطن به فيُتصدق عليه، ولا يقوم فيسأل الناس', en: 'The one who does not find enough to suffice him, is not noticed so as to be given charity, and does not ask people' } },
      { id: 'c', text: { fr: 'Tout étranger', ar: 'كل غريب', en: 'Any stranger' } },
      { id: 'd', text: { fr: 'Celui qui a perdu son travail depuis un jour', ar: 'من فقد عمله منذ يوم', en: 'Someone who lost his job a day ago' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« L\'indigent n\'est pas celui qui fait le tour des gens et qu\'une ou deux bouchées renvoient ; l\'indigent est celui qui ne trouve pas de quoi se suffire, qu\'on ne remarque pas pour lui faire l\'aumône, et qui ne se lève pas pour demander aux gens » (al-Bukhārī 1479).',
      ar: 'قال النبي ﷺ: ولكن المسكين الذي لا يجد غنى يغنيه، ولا يُفطن به فيُتصدق عليه، ولا يقوم فيسأل الناس (البخاري 1479).',
      en: '"The needy one is not he who goes round the people and is sent away with a mouthful or two; the needy one is he who does not find enough to suffice him, is not noticed so as to be given charity, and does not get up to ask people" (al-Bukhārī 1479).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'beneficiaires',
  },
  {
    id: 'zakat-benef-003',
    question: {
      fr: 'Qui sont "Al-Mu\'allafatu Qulubuhum" (المؤلفة قلوبهم) ?',
      ar: 'من هم المؤلفة قلوبهم؟',
      en: 'Who are "Al-Mu\'allafatu Qulubuhum"?',
    },
    options: [
      { id: 'a', text: { fr: 'Les savants', ar: 'العلماء', en: 'Scholars' } },
      { id: 'b', text: { fr: 'Les femmes veuves', ar: 'الأرامل', en: 'Widows' } },
      { id: 'c', text: { fr: 'Les orphelins', ar: 'الأيتام', en: 'Orphans' } },
      { id: 'd', text: { fr: 'Ceux dont on veut gagner les cœurs à l\'Islam ou les affermir', ar: 'من يُراد تأليف قلوبهم للإسلام أو تثبيتهم', en: 'Those whose hearts are to be reconciled to Islam or strengthened' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ils figurent parmi les huit catégories du verset : « ceux dont les cœurs sont à gagner (à l\'Islam) » [At-Tawba : 60]. Dans l\'école malikite, leur part est tombée aujourd\'hui, car Allah a rendu l\'Islam puissant, sauf si l\'imam en a besoin (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 325-326 ; al-Bājī, al-Muntaqā, t. 2, p. 153).',
      ar: 'هم من الأصناف الثمانية: ﴿ وَالْمُؤَلَّفَةِ قُلُوبُهُمْ ﴾ [التوبة: 60]. وعند المالكية سقط حقهم اليوم لأن الله أغنى الإسلام وأهله، إلا أن يحتاج إليهم الإمام (الكافي لابن عبد البر 1/325-326؛ المنتقى للباجي 2/153).',
      en: 'They are among the eight categories of the verse: "for bringing hearts together [for Islam]" [At-Tawba : 60]. In the Mālikī school their share has lapsed today, since Allah has made Islam strong, unless the imam needs it (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 325-326; al-Bājī, al-Muntaqā, vol. 2, p. 153).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'beneficiaires',
  },
  {
    id: 'zakat-benef-004',
    question: {
      fr: 'Que signifie "Fi Sabilillah" (في سبيل الله) parmi les bénéficiaires ?',
      ar: 'ما معنى "في سبيل الله" من مصارف الزكاة؟',
      en: 'What does "Fi Sabilillah" mean among Zakat recipients?',
    },
    options: [
      { id: 'a', text: { fr: 'Ceux qui combattent dans le sentier d\'Allah, ceux qui défendent leur pays, et les besoins légitimes de la guerre (résolution n° 165)', ar: 'المجاهدون في سبيل الله والمدافعون عن بلادهم ومستلزمات الجهاد المشروع (القرار رقم 165)', en: 'Those who fight in the path of Allah, those who defend their land, and the legitimate needs of war (resolution no. 165)' } },
      { id: 'b', text: { fr: 'Toute bonne œuvre', ar: 'كل عمل خير', en: 'Any good deed' } },
      { id: 'c', text: { fr: 'Uniquement la construction de mosquées', ar: 'بناء المساجد فقط', en: 'Only building mosques' } },
      { id: 'd', text: { fr: 'Le pèlerinage', ar: 'الحج', en: 'Pilgrimage' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« …dans le sentier d\'Allah » [At-Tawba : 60]. l\'Académie internationale du fiqh islamique (résolution n° 165, 18ᵉ session, Putrajaya, 2007) y range ceux qui combattent dans le sentier d\'Allah, ceux qui défendent leur pays, et les besoins légitimes de la guerre. Pour Mālik, c\'est l\'expédition et le combat, et non le pèlerinage ni la construction des mosquées (al-Bājī, al-Muntaqā, t. 2, p. 154).',
      ar: '﴿ وَفِي سَبِيلِ اللَّهِ ﴾ [التوبة: 60]، وقرر مجمع الفقه الإسلامي الدولي (القرار رقم 165، الدورة الثامنة عشرة، بوتراجايا، 2007) أنه يشمل المجاهدين والمدافعين عن بلادهم ومستلزمات الجهاد المشروع. وهو عند مالك الغزو والجهاد، لا الحج ولا بناء المساجد (المنتقى للباجي 2/154).',
      en: '"…for the cause of Allah" [At-Tawba : 60]. the International Islamic Fiqh Academy (resolution no. 165, 18th session, Putrajaya, 2007) includes those who fight in the path of Allah, those who defend their land, and the legitimate needs of war. For Mālik it is military expedition and fighting, not pilgrimage nor building mosques (al-Bājī, al-Muntaqā, vol. 2, p. 154).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'beneficiaires',
  },
  {
    id: 'zakat-benef-005',
    question: {
      fr: 'La famille du Prophète ﷺ peut-elle recevoir la zakat ?',
      ar: 'هل تحل الزكاة لآل النبي ﷺ؟',
      en: 'May the family of the Prophet ﷺ receive zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, en priorité', ar: 'نعم، بالأولوية', en: 'Yes, as a priority' } },
      { id: 'b', text: { fr: 'Seulement pendant le Ramadan', ar: 'في رمضان فقط', en: 'Only during Ramadan' } },
      { id: 'c', text: { fr: 'Non : « elles ne sont permises ni à Muḥammad ni à la famille de Muḥammad »', ar: 'لا: إنها لا تحل لمحمد ولا لآل محمد', en: 'No: "it is not permissible for Muḥammad or the family of Muḥammad"' } },
      { id: 'd', text: { fr: 'Oui, si elle est pauvre', ar: 'نعم إن كانوا فقراء', en: 'Yes, if they are poor' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Ces aumônes ne sont que les impuretés des gens, et elles ne sont permises ni à Muḥammad ni à la famille de Muḥammad » (Muslim 1072).',
      ar: 'قال النبي ﷺ: « إِنَّ هَذِهِ الصَّدَقَاتِ إِنَّمَا هِيَ أَوْسَاخُ النَّاسِ وَإِنَّهَا لاَ تَحِلُّ لِمُحَمَّدٍ وَلاَ لآلِ مُحَمَّدٍ » (مسلم 1072).',
      en: '"These charities are only the impurities of people, and they are not permissible for Muḥammad or for the family of Muḥammad" (Muslim 1072).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'beneficiaires',
  },
  {
    id: 'zakat-benef-006',
    question: {
      fr: 'Qui est "Ibn as-Sabil" (ابن السبيل) ?',
      ar: 'من هو ابن السبيل؟',
      en: 'Who is "Ibn as-Sabil"?',
    },
    options: [
      { id: 'a', text: { fr: 'Un orphelin', ar: 'يتيم', en: 'An orphan' } },
      { id: 'b', text: { fr: 'Un étudiant', ar: 'طالب', en: 'A student' } },
      { id: 'c', text: { fr: 'Un commerçant', ar: 'تاجر', en: 'A merchant' } },
      { id: 'd', text: { fr: 'Un voyageur à court de moyens, même s\'il est riche dans son pays', ar: 'مسافر انقطعت به السُبُل، حتى لو كان غنيًا في بلده', en: 'A stranded traveler, even if rich in his homeland' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« …et pour le voyageur (en détresse) » [At-Tawba : 60] ; l\'Académie internationale du fiqh islamique y compte les étudiants pauvres à l\'étranger qui n\'ont pas de bourse (résolution n° 165).',
      ar: '﴿ وَابْنِ السَّبِيلِ ﴾ [التوبة: 60]، وعدّ منهم مجمع الفقه الإسلامي الدولي الطلاب الفقراء في الغربة الذين لا منحة لهم (القرار رقم 165).',
      en: '"…and for the [stranded] traveler" [At-Tawba : 60]; the International Islamic Fiqh Academy counts among them poor students abroad without a scholarship (resolution no. 165).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'beneficiaires',
  },
];

// ============================================
// Questions - Zakat al-Fitr
// ============================================

const zakatFitrQuestions: ExamQuestion[] = [
  {
    id: 'zakat-fitr-001',
    question: {
      fr: 'Pour qui Ibn \'Umar donnait-il la zakat al-fitr ?',
      ar: 'عمن كان ابن عمر يخرج زكاة الفطر؟',
      en: 'For whom did Ibn \'Umar give zakat al-fitr?',
    },
    options: [
      { id: 'a', text: { fr: 'Pour lui seul', ar: 'عن نفسه فقط', en: 'For himself only' } },
      { id: 'b', text: { fr: 'Pour le petit et le grand de sa maison, et même ses serviteurs éloignés', ar: 'عن الصغير والكبير، حتى عن خدمه البعيدين', en: 'For the young and old of his household, and even his distant servants' } },
      { id: 'c', text: { fr: 'Pour les seuls adultes', ar: 'عن البالغين فقط', en: 'For adults only' } },
      { id: 'd', text: { fr: 'Pour personne : il donnait de l\'argent à la mosquée', ar: 'لم يخرجها عن أحد', en: 'For no one: he gave money to the mosque' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Umar la donnait pour le petit et le grand, jusqu\'aux fils de Nāfi\' (al-Bukhārī 1511), et pour ses serviteurs de Wādī al-Qurā et de Khaybar (Al-Muwaṭṭa\' 17, 48).',
      ar: 'كان ابن عمر يعطي عن الصغير والكبير حتى إن كان يعطي عن بنيّ نافع (البخاري 1511)، ويؤديها عن رقيقه بوادي القرى وخيبر (الموطأ 17، 48).',
      en: 'Ibn \'Umar gave it for the young and old, even for Nāfi\'\'s sons (al-Bukhārī 1511), and for his servants at Wādī al-Qurā and Khaybar (Al-Muwaṭṭa\' 17, 48).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'zakat-fitr',
  },
  {
    id: 'zakat-fitr-002',
    question: {
      fr: 'Sur qui est obligatoire Zakat al-Fitr ?',
      ar: 'على من تجب زكاة الفطر؟',
      en: 'On whom is Zakat al-Fitr obligatory?',
    },
    options: [
      { id: 'a', text: { fr: 'Uniquement sur les riches', ar: 'الأغنياء فقط', en: 'Only on the rich' } },
      { id: 'b', text: { fr: 'Sur chaque musulman : l\'esclave et le libre, l\'homme et la femme, le petit et le grand', ar: 'على كل مسلم: العبد والحر والذكر والأنثى والصغير والكبير', en: 'On every Muslim: slave and free, male and female, young and old' } },
      { id: 'c', text: { fr: 'Uniquement sur les hommes', ar: 'الرجال فقط', en: 'Only on men' } },
      { id: 'd', text: { fr: 'Uniquement sur ceux qui ont jeûné', ar: 'من صام فقط', en: 'Only on those who fasted' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Umar : « Le Messager d\'Allah ﷺ a prescrit la zakat al-fitr… sur l\'esclave et le libre, l\'homme et la femme, le petit et le grand parmi les musulmans » (al-Bukhārī 1503). Mālik : pour toute personne dont on a la charge (Al-Muwaṭṭa\' 17, 48).',
      ar: 'قال ابن عمر: « فَرَضَ رَسُولُ اللَّهِ ﷺ زَكَاةَ الْفِطْرِ » على العبد والحر والذكر والأنثى والصغير والكبير من المسلمين (البخاري 1503)، وقال مالك: يؤديها عمن يلزمه نفقته (الموطأ 17، 48).',
      en: 'Ibn \'Umar: "The Messenger of Allah ﷺ prescribed zakat al-fitr… on the slave and the free, the male and the female, the young and the old among the Muslims" (al-Bukhārī 1503). Mālik: for everyone one is responsible for (Al-Muwaṭṭa\' 17, 48).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'zakat-fitr',
  },
  {
    id: 'zakat-fitr-003',
    question: {
      fr: 'Quelle est la quantité de Zakat al-Fitr par personne ?',
      ar: 'ما مقدار زكاة الفطر للفرد؟',
      en: 'What is the amount of Zakat al-Fitr per person?',
    },
    options: [
      { id: 'a', text: { fr: 'Un ṣā\' de nourriture, au ṣā\' du Prophète ﷺ', ar: 'صاع من طعام بصاع النبي ﷺ', en: 'One ṣā\' of food, by the ṣā\' of the Prophet ﷺ' } },
      { id: 'b', text: { fr: '10 kg de nourriture', ar: '10 كجم من الطعام', en: '10 kg of food' } },
      { id: 'c', text: { fr: '500 grammes', ar: '500 غرام', en: '500 grams' } },
      { id: 'd', text: { fr: '2.5% de ses revenus', ar: '2.5% من دخله', en: '2.5% of income' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Un ṣā\' par personne (al-Bukhārī 1503), au ṣā\' du Prophète ﷺ (Al-Muwaṭṭa\' 17, 50) : nourriture, orge, dattes, fromage séché ou raisins secs (al-Bukhārī 1506). La conversion en kilos relève des savants qu\'on interroge.',
      ar: 'صاع عن كل شخص (البخاري 1503)، بصاع النبي ﷺ (الموطأ 17، 50)، من طعام أو شعير أو تمر أو أقط أو زبيب (البخاري 1506).',
      en: 'One ṣā\' per person (al-Bukhārī 1503), by the ṣā\' of the Prophet ﷺ (Al-Muwaṭṭa\' 17, 50): food, barley, dates, dried cheese or raisins (al-Bukhārī 1506). Conversion into kilos is for the scholars one consults.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'zakat-fitr',
  },
  {
    id: 'zakat-fitr-004',
    question: {
      fr: 'Quand doit-on payer Zakat al-Fitr ?',
      ar: 'متى يجب إخراج زكاة الفطر؟',
      en: 'When should Zakat al-Fitr be paid?',
    },
    options: [
      { id: 'a', text: { fr: 'N\'importe quand pendant Ramadan', ar: 'في أي وقت من رمضان', en: 'Anytime during Ramadan' } },
      { id: 'b', text: { fr: 'Avant la prière de l\'Aïd (recommandé : le matin de l\'Aïd, avant d\'aller à la prière ; permis un ou deux jours avant)', ar: 'قبل صلاة العيد (يُستحب: يوم العيد قبل الغدو إلى المصلى، ويجوز قبله بيوم أو يومين)', en: 'Before the Eid prayer (recommended: on the morning of Eid, before going to the prayer; allowed one or two days before)' } },
      { id: 'c', text: { fr: 'Après la prière de l\'Aïd', ar: 'بعد صلاة العيد', en: 'After Eid prayer' } },
      { id: 'd', text: { fr: 'Le 15ème jour de Ramadan', ar: 'في اليوم 15 من رمضان', en: 'On the 15th of Ramadan' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Il ordonna de la donner « avant que les gens ne sortent pour la prière » (al-Bukhārī 1503, Muslim 986) ; « on la donnait un jour ou deux avant le Fitr » (al-Bukhārī 1511) ; après la prière, c\'est « une aumône parmi les aumônes » (Abū Dāwūd 1609). Dans l\'école malikite, il est recommandé de la donner le jour de l\'Aïd avant d\'aller à la prière, et permis de l\'avancer d\'un ou deux jours seulement (al-Mudawwana, t. 1, p. 385 ; Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 321).',
      ar: 'أمر بها « قَبْلَ خُرُوجِ النَّاسِ إِلَى الصَّلاَةِ » (البخاري 1503، مسلم 986)، وكانوا يعطونها قبل الفطر بيوم أو يومين (البخاري 1511)، ومن أداها بعد الصلاة فهي صدقة من الصدقات (أبو داود 1609). والمستحب عند المالكية إخراجها يوم الفطر قبل الغدو إلى المصلى، ويجوز تقديمها باليوم واليومين فقط (المدونة 1/385؛ الكافي لابن عبد البر 1/321).',
      en: 'He ordered it given "before the people go out to the prayer" (al-Bukhārī 1503, Muslim 986); "it was given a day or two before the Fitr" (al-Bukhārī 1511); after the prayer it is "a charity among charities" (Abū Dāwūd 1609). In the Mālikī school it is recommended to give it on the day of Eid before going to the prayer, and it may be brought forward by only a day or two (al-Mudawwana, vol. 1, p. 385; Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 321).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'zakat-fitr',
  },
  {
    id: 'zakat-fitr-005',
    question: {
      fr: 'Quelle est la sagesse de Zakat al-Fitr ?',
      ar: 'ما الحكمة من زكاة الفطر؟',
      en: 'What is the wisdom behind Zakat al-Fitr?',
    },
    options: [
      { id: 'a', text: { fr: 'Augmenter ses richesses', ar: 'زيادة الثروة', en: 'Increasing wealth' } },
      { id: 'b', text: { fr: 'Purifier le jeûne et nourrir les pauvres le jour de l\'Aïd', ar: 'تطهير الصيام وإطعام المساكين يوم العيد', en: 'Purifying fasting and feeding the poor on Eid' } },
      { id: 'c', text: { fr: 'Payer une dette à Allah', ar: 'سداد دين لله', en: 'Paying a debt to Allah' } },
      { id: 'd', text: { fr: 'Obtenir des récompenses doubles', ar: 'الحصول على أجر مضاعف', en: 'Getting double rewards' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Abbās : le Messager d\'Allah ﷺ a prescrit la zakat al-fitr comme purification pour le jeûneur des paroles vaines et obscènes, et comme nourriture pour les pauvres (Abū Dāwūd 1609, jugé bon par tous les vérificateurs).',
      ar: 'قال ابن عباس: فرض رسول الله ﷺ زكاة الفطر طهرة للصائم من اللغو والرفث وطعمة للمساكين (أبو داود 1609).',
      en: 'Ibn \'Abbās: the Messenger of Allah ﷺ prescribed zakat al-fitr as a purification for the fasting person from idle and obscene talk, and as food for the poor (Abū Dāwūd 1609, graded good by all verifiers).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'zakat-fitr',
  },
];

// ============================================
// Questions - Actifs Financiers Modernes
// ============================================

const modernFinanceQuestions: ExamQuestion[] = [
  {
    id: 'zakat-modern-001',
    question: {
      fr: 'Doit-on payer la Zakat sur les actions en bourse ?',
      ar: 'هل تجب الزكاة على الأسهم في البورصة؟',
      en: 'Must one pay Zakat on stock market shares?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, jamais', ar: 'لا، أبدا', en: 'No, never' } },
      { id: 'b', text: { fr: 'Gardées pour la revente : comme des marchandises, au quart du dixième de leur valeur de marché ; gardées pour les dividendes : selon la résolution n° 121', ar: 'إن اقتُنيت للتجارة زُكيت زكاة عروض التجارة بربع العشر من قيمتها السوقية، وإن اقتُنيت للريع فعلى ما في القرار رقم 121', en: 'Held for resale: like merchandise, a quarter of a tenth of their market value; held for dividends: according to resolution no. 121' } },
      { id: 'c', text: { fr: 'Uniquement sur les dividendes', ar: 'على الأرباح فقط', en: 'Only on dividends' } },
      { id: 'd', text: { fr: 'Seulement si vendues', ar: 'فقط إذا بيعت', en: 'Only if sold' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'l\'Académie internationale du fiqh islamique : celui qui a acquis des actions pour le commerce les zakate comme des marchandises ; au jour de sa zakat, il sort le quart du dixième de leur valeur de marché (résolution n° 28, 4ᵉ session, Djeddah, 1988) ; pour celles gardées pour leurs dividendes, la résolution n° 121 (13ᵉ session, Koweït, 2001) précise la règle.',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن من اقتنى الأسهم بقصد التجارة زكاها زكاة عروض التجارة، فيخرج ربع العشر من قيمتها السوقية يوم وجوب الزكاة (القرار رقم 28، الدورة الرابعة، جدة، 1988)، وفصّل القرار رقم 121 (الدورة الثالثة عشرة، الكويت، 2001) حكم المقتناة للريع.',
      en: 'the International Islamic Fiqh Academy: whoever has acquired shares for trade pays zakat on them as merchandise; on his zakat day he gives a quarter of a tenth of their market value (resolution no. 28, 4th session, Jeddah, 1988); for those held for dividends, resolution no. 121 (13th session, Kuwait, 2001) sets out the rule.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'modern-finance',
  },
  {
    id: 'zakat-modern-002',
    question: {
      fr: 'Comment calculer la Zakat sur un bien immobilier locatif ?',
      ar: 'كيف تُحسب الزكاة على العقار المُؤجَّر؟',
      en: 'How to calculate Zakat on rental property?',
    },
    options: [
      { id: 'a', text: { fr: 'Sur la valeur totale du bien (prix d\'achat)', ar: 'على القيمة الكلية للعقار (سعر الشراء)', en: 'On total property value (purchase price)' } },
      { id: 'b', text: { fr: 'Pas de Zakat sur l\'immobilier', ar: 'لا زكاة على العقارات', en: 'No Zakat on real estate' } },
      { id: 'c', text: { fr: 'Pas de zakat sur l\'immeuble loué lui-même ; zakat sur les loyers, au quart du dixième, après une année', ar: 'لا زكاة في العقار المؤجر نفسه، والزكاة في الأجرة بربع العشر بعد الحول', en: 'No zakat on the rented property itself; zakat on the rents, a quarter of a tenth, after a year' } },
      { id: 'd', text: { fr: 'Sur 10% du prix du bien', ar: 'على 10% من سعر العقار', en: 'On 10% of property price' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Pas de zakat sur l\'immeuble ou le terrain loué lui-même ; la zakat est due sur les loyers, au quart du dixième, après une année (l\'Académie internationale du fiqh islamique, résolution n° 2, 2ᵉ session, Djeddah, 1985). Mālik : pas de zakat sur les loyers avant qu\'une année se soit écoulée depuis qu\'on les a perçus (Al-Muwaṭṭa\' 17, 7).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أنه لا زكاة في أصول العقارات والأراضي المأجورة، وأن الزكاة تجب في الغلة بربع العشر بعد الحول (القرار رقم 2، الدورة الثانية، جدة، 1985)، وقال مالك: لا زكاة في الكراء حتى يحول عليه الحول من يوم قبضه (الموطأ 17، 7).',
      en: 'No zakat on the rented building or land itself; zakat is due on the rents, a quarter of a tenth, after a year (the International Islamic Fiqh Academy, resolution no. 2, 2nd session, Jeddah, 1985). Mālik: no zakat on rents until a year has passed since they were received (Al-Muwaṭṭa\' 17, 7).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'modern-finance',
  },
  {
    id: 'zakat-modern-003',
    question: {
      fr: 'L\'indemnité de fin de service ou la pension de retraite : quand entre-t-elle dans les biens zakatables, selon l\'Académie internationale du fiqh islamique ?',
      ar: 'متى تدخل مكافأة نهاية الخدمة أو المعاش في الأموال الزكوية بحسب مجمع الفقه الإسلامي الدولي؟',
      en: 'An end-of-service indemnity or retirement pension: when does it enter one\'s zakatable wealth, according to the International Islamic Fiqh Academy?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, car l\'argent est bloqué', ar: 'لا، لأن المال محجوز', en: 'No, because money is locked' } },
      { id: 'b', text: { fr: 'Pas pendant les années de travail ; quand son montant est fixé et versé, on l\'ajoute à ses biens', ar: 'لا تجب فيها الزكاة أثناء الخدمة، فإذا تحدد مقدارها وقُبضت أُضيفت إلى أمواله', en: 'Not during the working years; once its amount is fixed and paid, it is added to one\'s wealth' } },
      { id: 'c', text: { fr: 'Seulement après la retraite', ar: 'بعد التقاعد فقط', en: 'Only after retirement' } },
      { id: 'd', text: { fr: 'Jamais de Zakat sur les pensions', ar: 'لا زكاة على المعاشات أبدا', en: 'Never Zakat on pensions' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'L\'indemnité de fin de service ne doit pas de zakat pendant les années de travail, car l\'employé n\'en a pas la pleine propriété ; quand son montant est fixé et qu\'elle lui est versée, il l\'ajoute à ses biens soumis à la zakat ; la pension de retraite suit la même règle (l\'Académie internationale du fiqh islamique, résolution n° 143, 16ᵉ session, Dubaï, 2005).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن مكافأة نهاية الخدمة لا تجب فيها الزكاة أثناء الخدمة لعدم تمام الملك، فإذا تحدد مقدارها وقُبضت أضافها إلى أمواله الزكوية، والمعاش مثلها (القرار رقم 143، الدورة السادسة عشرة، دبي، 2005).',
      en: 'The end-of-service indemnity owes no zakat during the working years, since the employee does not fully own it; once its amount is fixed and paid to him, he adds it to his zakatable wealth; the retirement pension follows the same rule (the International Islamic Fiqh Academy, resolution no. 143, 16th session, Dubai, 2005).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'modern-finance',
  },
  {
    id: 'zakat-modern-004',
    question: {
      fr: 'La Zakat est-elle due sur les cryptomonnaies (Bitcoin, Ethereum) ?',
      ar: 'هل تجب الزكاة على العملات الرقمية (بيتكوين، إيثيريوم)؟',
      en: 'Is Zakat due on cryptocurrencies (Bitcoin, Ethereum)?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, car ce n\'est pas de la monnaie réelle', ar: 'لا، لأنها ليست عملة حقيقية', en: 'No, as it\'s not real currency' } },
      { id: 'b', text: { fr: 'L\'Académie internationale du fiqh islamique n\'a pas tranché : elle a demandé que la question soit encore étudiée', ar: 'لم يحسم مجمع الفقه الإسلامي الدولي حكمها، وطلب مزيدا من الدراسة', en: 'The International Islamic Fiqh Academy has not decided: it asked for the question to be studied further' } },
      { id: 'c', text: { fr: 'Uniquement si convertie en monnaie fiduciaire', ar: 'فقط إذا حُولت لعملة ورقية', en: 'Only if converted to fiat currency' } },
      { id: 'd', text: { fr: '10% de Zakat', ar: '10% زكاة', en: '10% Zakat' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Sur les cryptomonnaies, l\'Académie internationale du fiqh islamique a demandé que la question soit encore étudiée (résolution n° 237, 24ᵉ session, Dubaï, 2019). Avant de trancher son cas, on interroge un savant de confiance.',
      ar: 'طلب مجمع الفقه الإسلامي الدولي مزيدا من الدراسة في العملات الرقمية (القرار رقم 237، الدورة الرابعة والعشرون، دبي، 2019)، فيُسأل عن الحالة عالم موثوق.',
      en: 'On cryptocurrencies, the International Islamic Fiqh Academy asked for the question to be studied further (resolution no. 237, 24th session, Dubai, 2019). Before deciding one\'s case, one asks a trusted scholar.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'modern-finance',
  },
  {
    id: 'zakat-modern-005',
    question: {
      fr: 'Les comptes de placement dont l\'argent ne peut pas être retiré doivent-ils la zakat ?',
      ar: 'هل تجب الزكاة في حسابات الاستثمار التي لا يمكن سحب مالها؟',
      en: 'Do investment accounts whose money cannot be withdrawn owe zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, tant que l\'argent est bloqué', ar: 'لا، ما دام المال محجوزا', en: 'No, as long as the money is locked' } },
      { id: 'b', text: { fr: 'Oui, sur le solde et sur les profits, même si l\'argent ne peut pas être retiré', ar: 'نعم، في رصيدها وأرباحها ولو لم يمكن السحب', en: 'Yes, on the balance and the profits, even if the money cannot be withdrawn' } },
      { id: 'c', text: { fr: 'Seulement sur les profits', ar: 'في الأرباح فقط', en: 'Only on the profits' } },
      { id: 'd', text: { fr: 'Seulement à la clôture du compte', ar: 'عند إغلاق الحساب فقط', en: 'Only when the account is closed' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La zakat est due sur le solde des comptes de placement et sur leurs profits, même si l\'argent ne peut pas être retiré (l\'Académie internationale du fiqh islamique, résolution n° 143, 16ᵉ session, Dubaï, 2005).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي وجوب الزكاة في أرصدة الحسابات الاستثمارية وأرباحها ولو كانت ممنوعة السحب (القرار رقم 143، الدورة السادسة عشرة، دبي، 2005).',
      en: 'Zakat is due on the balance of investment accounts and on their profits, even if the money cannot be withdrawn (the International Islamic Fiqh Academy, resolution no. 143, 16th session, Dubai, 2005).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'modern-finance',
  },
  {
    id: 'zakat-modern-006',
    question: {
      fr: 'Les billets de banque et l\'argent des comptes courants suivent quelles règles de zakat ?',
      ar: 'ما حكم الأوراق النقدية وأموال الحسابات الجارية في الزكاة؟',
      en: 'Which zakat rules apply to banknotes and current-account money?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucune : seul l\'or compte', ar: 'لا زكاة فيها، فالعبرة بالذهب وحده', en: 'None: only gold counts' } },
      { id: 'b', text: { fr: 'Celles du bétail', ar: 'أحكام الأنعام', en: 'Those of livestock' } },
      { id: 'c', text: { fr: 'Celles de l\'or et de l\'argent : ce sont une monnaie à part entière', ar: 'أحكام الذهب والفضة، فهي نقد قائم بذاته', en: 'Those of gold and silver: they are money in their own right' } },
      { id: 'd', text: { fr: 'Celles des récoltes', ar: 'أحكام الزروع', en: 'Those of crops' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Les billets sont une monnaie à part entière ; ils ont les règles fixées pour l\'or et l\'argent, notamment pour le riba et la zakat (l\'Académie internationale du fiqh islamique, résolution n° 21, 3ᵉ session, Amman, 1986) ; l\'argent des comptes courants est compté (résolution n° 143).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن العملات الورقية نقود اعتبارية لها أحكام الذهب والفضة في الربا والزكاة (القرار رقم 21، الدورة الثالثة، عمّان، 1986)، وتُحسب أموال الحسابات الجارية (القرار رقم 143).',
      en: 'Banknotes are money in their own right; they have the rules set for gold and silver, notably for riba and zakat (the International Islamic Fiqh Academy, resolution no. 21, 3rd session, Amman, 1986); current-account money is counted (resolution no. 143).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'modern-finance',
  },
  {
    id: 'zakat-modern-007',
    question: {
      fr: 'Un homme possède une somme et doit une dette du même montant. Que répondit Sulaymān ibn Yasār ?',
      ar: 'رجل له مال وعليه دين مثله. فبم أجاب سليمان بن يسار؟',
      en: 'A man owns a sum and owes a debt of the same amount. What did Sulaymān ibn Yasār answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Il paie la zakat sur le double', ar: 'يزكي ضعفه', en: 'He pays zakat on double' } },
      { id: 'b', text: { fr: '« Pas de zakat »', ar: 'لا زكاة عليه', en: '"No zakat"' } },
      { id: 'c', text: { fr: 'Il paie la moitié', ar: 'يزكي نصفه', en: 'He pays half' } },
      { id: 'd', text: { fr: 'Il paie et reste endetté', ar: 'يزكي ويبقى مدينا', en: 'He pays and stays in debt' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Sulaymān ibn Yasār : « Pas de zakat » (Al-Muwaṭṭa\' 17, 18). \'Uthmān disait : « Voici le mois de votre zakat. Que celui qui a une dette la rembourse » (Al-Muwaṭṭa\' 17, 16).',
      ar: 'سئل سليمان بن يسار عن رجل له مال وعليه دين مثله، فقال: لا زكاة عليه (الموطأ 17، 18)، وكان عثمان يقول: هذا شهر زكاتكم فمن كان عليه دين فليؤد دينه (الموطأ 17، 16).',
      en: 'Sulaymān ibn Yasār: "No zakat" (Al-Muwaṭṭa\' 17, 18). \'Uthmān used to say: "This is the month of your zakat. Whoever has a debt, let him pay it off" (Al-Muwaṭṭa\' 17, 16).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'modern-finance',
  },
  {
    id: 'zakat-modern-008',
    question: {
      fr: 'De l\'argent mis de côté pour un projet (mariage, maison) doit-il la zakat, selon l\'Académie ?',
      ar: 'هل تجب الزكاة في المال المدخر لحاجة أو مشروع بحسب المجمع؟',
      en: 'Does money saved for a project (marriage, house) owe zakat, according to the Academy?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, s\'il est destiné à un projet', ar: 'لا، إن كان لمشروع', en: 'No, if it is meant for a project' } },
      { id: 'b', text: { fr: 'Seulement après cinq ans', ar: 'بعد خمس سنين فقط', en: 'Only after five years' } },
      { id: 'c', text: { fr: 'Oui : peu importe qu\'il soit mis de côté pour un besoin ou un projet, sauf s\'il sert à rembourser des dettes', ar: 'نعم، ولا عبرة بادخاره لحاجة أو مشروع، إلا ما كان لسداد الديون', en: 'Yes: it does not matter if it is saved for a need or a project, unless it is to pay off debts' } },
      { id: 'd', text: { fr: 'Non, jamais', ar: 'لا أبدا', en: 'No, never' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Peu importe que l\'argent soit mis de côté pour un besoin ou un projet, sauf s\'il sert à rembourser des dettes : la zakat est due (l\'Académie internationale du fiqh islamique, résolution n° 143, 16ᵉ session, Dubaï, 2005). Dans l\'école de Mālik, on place d\'abord la dette sur les biens qui ne doivent pas de zakat (maison, voiture, meubles de valeur) ; on ne la retranche de l\'argent que pour la part que ces biens ne couvrent pas (Risāla d\'Ibn Abī Zayd, p. 67 ; al-Mudawwana, t. 1, p. 325).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أنه لا أثر لادخار المال لحاجة أو مشروع في سقوط الزكاة، إلا ما خُصص لسداد الديون (القرار رقم 143، الدورة السادسة عشرة، دبي، 2005). وعند المالكية يُجعل الدين أولًا في العروض التي لا زكاة فيها (الدار والسيارة والأثاث النفيس)، ولا يُسقط من زكاة النقد إلا ما لم تفِ به (رسالة ابن أبي زيد، ص 67؛ المدونة 1/325).',
      en: 'It does not matter if money is saved for a need or a project, unless it is to pay off debts: zakat is due (the International Islamic Fiqh Academy, resolution no. 143, 16th session, Dubai, 2005). In the school of Mālik, the debt is first set against the goods that owe no zakat (house, car, valuable furniture); it is only taken off the money for the part those goods do not cover (Risāla of Ibn Abī Zayd, p. 67; al-Mudawwana, vol. 1, p. 325).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'modern-finance',
  },
  {
    id: 'zakat-modern-009',
    question: {
      fr: 'Les dettes que l\'on doit pèsent-elles sur la zakat, selon \'Uthmān et Mālik ?',
      ar: 'هل يؤثر الدين الذي على المرء في زكاته عند عثمان ومالك؟',
      en: 'Do debts one owes weigh on zakat, according to \'Uthmān and Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Non : les dettes n\'ont aucun effet sur la zakat', ar: 'لا أثر للدين في الزكاة', en: 'No: debts have no effect on zakat' } },
      { id: 'b', text: { fr: 'Oui : on rembourse d\'abord ; s\'il ne reste que de quoi rembourser, pas de zakat', ar: 'نعم، يُقضى الدين أولا، فإن لم يبق إلا ما يقضيه فلا زكاة', en: 'Yes: one pays off first; if only enough to pay off remains, no zakat' } },
      { id: 'c', text: { fr: 'Seulement 50% de la dette', ar: '50% من الدين فقط', en: 'Only 50% of debt' } },
      { id: 'd', text: { fr: 'Dépend du pays', ar: 'حسب البلد', en: 'Depends on country' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Uthmān : « Voici le mois de votre zakat. Que celui qui a une dette la rembourse, afin que vos biens soient nets, et vous en paierez la zakat » (Al-Muwaṭṭa\' 17, 16). Mālik : s\'il n\'a, en marchandises et en argent, que de quoi rembourser sa dette, pas de zakat ; il paie si son argent dépasse sa dette d\'un nisab (Al-Muwaṭṭa\' 17, 18).',
      ar: 'قال عثمان: هذا شهر زكاتكم فمن كان عليه دين فليؤد دينه حتى تحصل أموالكم فتؤدون منه الزكاة (الموطأ 17، 16)، وقال مالك: إن لم يكن له إلا ما يقضي به دينه فلا زكاة عليه (الموطأ 17، 18).',
      en: '\'Uthmān: "This is the month of your zakat. Whoever has a debt, let him pay it off, so that your wealth is clear, and you will pay zakat on it" (Al-Muwaṭṭa\' 17, 16). Mālik: if he has, in goods and money, only enough to pay off his debt, no zakat; he pays if his money exceeds his debt by a nisab (Al-Muwaṭṭa\' 17, 18).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'modern-finance',
  },
  {
    id: 'zakat-modern-010',
    question: {
      fr: 'L\'argent qu\'on te doit (une créance) : quand en paie-t-on la zakat selon Mālik ?',
      ar: 'الدين الذي لك على غيرك: متى يزكى عند مالك؟',
      en: 'Money owed to you (a receivable): when is zakat paid on it according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Chaque année, même avant de la recevoir', ar: 'كل عام ولو قبل قبضه', en: 'Every year, even before receiving it' } },
      { id: 'b', text: { fr: 'Une seule zakat, quand on la reçoit', ar: 'زكاة واحدة إذا قبضه', en: 'A single zakat, when it is received' } },
      { id: 'c', text: { fr: 'Jamais', ar: 'لا يزكى أبدا', en: 'Never' } },
      { id: 'd', text: { fr: 'Le double à la réception', ar: 'ضعف الزكاة عند القبض', en: 'Double, on receipt' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Chez Mālik, la créance reçue ne doit qu\'une seule zakat, quand on la reçoit, même après plusieurs années (Al-Muwaṭṭa\' 17, 18).',
      ar: 'قال مالك: الدين يزكى إذا قُبض زكاة واحدة وإن أقام عند الذي هو عليه سنين (الموطأ 17، 18).',
      en: 'For Mālik, a receivable once collected owes only a single zakat, when it is received, even after several years (Al-Muwaṭṭa\' 17, 18).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'modern-finance',
  },
  {
    id: 'zakat-modern-011',
    question: {
      fr: 'Un bien immobilier acheté pour la revente (investissement), quelle Zakat ?',
      ar: 'عقار مُشترى لإعادة البيع (استثمار)، ما الزكاة؟',
      en: 'A property bought for resale (investment), what Zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Pas de Zakat sur l\'immobilier', ar: 'لا زكاة على العقارات', en: 'No Zakat on real estate' } },
      { id: 'b', text: { fr: '2,5% sur la valeur marchande actuelle du bien chaque année', ar: '2.5% على القيمة السوقية الحالية للعقار كل عام', en: '2.5% on current market value of property each year' } },
      { id: 'c', text: { fr: 'Seulement lors de la vente', ar: 'عند البيع فقط', en: 'Only upon sale' } },
      { id: 'd', text: { fr: '10% sur le profit', ar: '10% على الربح', en: '10% on profit' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Un bien gardé pour la revente est une marchandise : celui qui le garde jusqu\'à le vendre paie une seule zakat quand il vend, sur le prix, s\'il atteint le nisab ; le commerçant qui achète et vend sans cesse évalue ses biens chaque année au mois fixé (Mālik, Al-Muwaṭṭa\' 17, 19).',
      ar: 'العقار المعدّ للبيع من عروض التجارة: المحتكر يزكيه إذا باعه زكاة واحدة، والمدير يقوّمه كل عام في شهر زكاته (مالك، الموطأ 17، 19).',
      en: 'Property held for resale is merchandise: one who holds it until selling pays a single zakat when he sells, on the price, if it reaches the nisab; the trader who constantly buys and sells values his goods each year in the set month (Mālik, Al-Muwaṭṭa\' 17, 19).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'modern-finance',
  },
  {
    id: 'zakat-modern-012',
    question: {
      fr: 'Le bénéfice d\'un capital qui a atteint le nisab : quand en paie-t-on la zakat, selon Mālik ?',
      ar: 'ربح المال البالغ نصابا: متى يزكى عند مالك؟',
      en: 'The profit on capital that has reached the nisab: when is zakat paid on it, according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Il attend une année propre à partir du jour du gain', ar: 'يُستقبل به حول من يوم ربحه', en: 'It waits a year of its own from the day of the gain' } },
      { id: 'b', text: { fr: 'Il n\'est jamais zakaté', ar: 'لا يزكى أبدا', en: 'It is never subject to zakat' } },
      { id: 'c', text: { fr: 'Avec le capital : le bénéfice suit le capital', ar: 'مع رأس المال، فالربح تابع للأصل', en: 'With the capital: the profit follows the capital' } },
      { id: 'd', text: { fr: 'Seulement s\'il dépasse le capital', ar: 'إن جاوز رأس المال فقط', en: 'Only if it exceeds the capital' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Mālik : le bénéfice d\'un bien suit le bien dont il provient, et se zakate avec lui (Al-Muwaṭṭa\' 17, 7) ; le bien nouvellement acquis d\'ailleurs (don, héritage) a sa propre année.',
      ar: 'قال مالك: ربح المال تابع لأصله يزكى معه (الموطأ 17، 7).',
      en: 'Mālik: the profit on wealth follows the wealth it comes from and is subject to zakat with it (Al-Muwaṭṭa\' 17, 7); wealth newly acquired from elsewhere (gift, inheritance) has its own year.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'modern-finance',
  },
];

// ============================================
// Questions - Production Agricole (Zakat az-Zur'ū)
// ============================================

const agricultureQuestions: ExamQuestion[] = [
  {
    id: 'zakat-agri-001',
    question: {
      fr: 'Quel est le taux de Zakat sur les récoltes irriguées naturellement (pluie, rivière) ?',
      ar: 'ما نسبة زكاة المحاصيل المروية طبيعيا (مطر، نهر)؟',
      en: 'What is the Zakat rate on crops naturally irrigated (rain, river)?',
    },
    options: [
      { id: 'a', text: { fr: '2,5%', ar: '2.5%', en: '2.5%' } },
      { id: 'b', text: { fr: '5%', ar: '5%', en: '5%' } },
      { id: 'c', text: { fr: '10% (Al-\'Ushr)', ar: '10% (العُشر)', en: '10% (Al-\'Ushr)' } },
      { id: 'd', text: { fr: '20%', ar: '20%', en: '20%' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Sur ce qu\'arrosent le ciel et les sources, ou qui s\'abreuve par ses racines : le dixième ; sur ce qu\'on arrose par l\'effort : la moitié du dixième » (al-Bukhārī 1483).',
      ar: 'قال النبي ﷺ: « فِيمَا سَقَتِ السَّمَاءُ وَالْعُيُونُ أَوْ كَانَ عَثَرِيًّا الْعُشْرُ، وَمَا سُقِيَ بِالنَّضْحِ نِصْفُ الْعُشْرِ » (البخاري 1483).',
      en: '"On what is watered by the sky and springs, or drinks through its roots: a tenth; on what is watered by effort: half a tenth" (al-Bukhārī 1483).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'agriculture',
  },
  {
    id: 'zakat-agri-002',
    question: {
      fr: 'Quel est le taux de Zakat sur les récoltes arrosées par l\'effort (puits, grand seau, noria) ?',
      ar: 'ما نسبة زكاة المحاصيل المسقية بالنضح (الآبار، الغرب، السواني)؟',
      en: 'What is the Zakat rate on crops watered by effort (wells, large bucket, water wheel)?',
    },
    options: [
      { id: 'a', text: { fr: '10%', ar: '10%', en: '10%' } },
      { id: 'b', text: { fr: '5% (Nisf al-\'Ushr)', ar: '5% (نصف العُشر)', en: '5% (Nisf al-\'Ushr)' } },
      { id: 'c', text: { fr: '2,5%', ar: '2.5%', en: '2.5%' } },
      { id: 'd', text: { fr: 'Pas de Zakat', ar: 'لا زكاة', en: 'No Zakat' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« …et sur ce qu\'on arrose par l\'effort : la moitié du dixième » (al-Bukhārī 1483). Mālik l\'applique à ce qui boit au grand seau, à la noria ou à la roue à eau (al-Mudawwana, t. 1, p. 377) ; pour les pompes modernes, demande à un savant de confiance de ta ville.',
      ar: 'قال النبي ﷺ: « وَمَا سُقِيَ بِالنَّضْحِ نِصْفُ الْعُشْرِ » (البخاري 1483). وجعله مالك فيما يُسقى بالغرب والسواني والدوالي (المدونة 1/377)، وأما المضخات الحديثة فاسأل عالمًا موثوقًا في بلدك.',
      en: '"…and on what is watered by effort: half a tenth" (al-Bukhārī 1483). Mālik applies it to what is watered by large bucket, noria or water wheel (al-Mudawwana, vol. 1, p. 377); for modern pumps, ask a trusted scholar in your country.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'agriculture',
  },
  {
    id: 'zakat-agri-003',
    question: {
      fr: 'Quel est le Nisab pour la Zakat agricole ?',
      ar: 'ما نصاب زكاة الزروع؟',
      en: 'What is the Nisab for agricultural Zakat?',
    },
    options: [
      { id: 'a', text: { fr: '85 grammes d\'or', ar: '85 غرام ذهب', en: '85 grams of gold' } },
      { id: 'b', text: { fr: 'Pas de Nisab', ar: 'لا نصاب', en: 'No Nisab' } },
      { id: 'c', text: { fr: 'Cinq awsuq, au ṣā\' du Prophète ﷺ', ar: 'خمسة أوسق بصاع النبي ﷺ', en: 'Five awsuq, by the ṣā\' of the Prophet ﷺ' } },
      { id: 'd', text: { fr: '1000 kg', ar: '1000 كغ', en: '1000 kg' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Pas de sadaqa en dessous de cinq awsuq » (al-Bukhārī 1447, 1459) ; Mālik : cinq awsuq au ṣā\' du Prophète ﷺ, et ce qui dépasse paie à proportion (Al-Muwaṭṭa\' 17, 33). La conversion en kilos relève des savants qu\'on interroge.',
      ar: 'قال النبي ﷺ: « وَلَيْسَ فِيمَا دُونَ خَمْسَةِ أَوْسُقٍ صَدَقَةٌ » (البخاري 1447، 1459)، وقال مالك: خمسة أوسق بالصاع الأول صاع النبي ﷺ (الموطأ 17، 33).',
      en: '"There is no charity on less than five awsuq" (al-Bukhārī 1447, 1459); Mālik: five awsuq by the Prophet\'s ﷺ ṣā\', and what exceeds pays proportionally (Al-Muwaṭṭa\' 17, 33). Conversion into kilos is for the scholars one consults.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'agriculture',
  },
  {
    id: 'zakat-agri-004',
    question: {
      fr: 'Quels types de cultures sont soumis à la Zakat agricole ?',
      ar: 'ما أنواع المحاصيل الخاضعة لزكاة الزروع؟',
      en: 'What types of crops are subject to agricultural Zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Uniquement le blé', ar: 'القمح فقط', en: 'Only wheat' } },
      { id: 'b', text: { fr: 'Les grains qui deviennent nourriture (blé, orge, riz, lentilles…), les dattes, les raisins et les olives', ar: 'الحبوب التي تصير طعاما (القمح والشعير والأرز والعدس...)، والتمر والزبيب والزيتون', en: 'Grains that become food (wheat, barley, rice, lentils…), dates, grapes and olives' } },
      { id: 'c', text: { fr: 'Uniquement les fruits', ar: 'الفواكه فقط', en: 'Only fruits' } },
      { id: 'd', text: { fr: 'Toutes les cultures sans exception', ar: 'كل المحاصيل بلا استثناء', en: 'All crops without exception' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : blé, orge, sult, sorgho, millet, riz, lentilles, gesses, haricots, sésame « et les grains semblables qui deviennent nourriture » ; les dattes et les raisins, estimés sur l\'arbre ; les olives (Al-Muwaṭṭa\' 17, 32-33).',
      ar: 'ذكر مالك الحنطة والشعير والسلت والذرة والدخن والأرز والعدس والجلبان واللوبيا والجلجلان وما أشبه ذلك من الحبوب التي تصير طعاما، والتمر والزبيب، والزيتون (الموطأ 17، 32-33).',
      en: 'Mālik: wheat, barley, sult, sorghum, millet, rice, lentils, vetches, beans, sesame "and similar grains that become food"; dates and grapes, estimated on the tree; olives (Al-Muwaṭṭa\' 17, 32-33).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'agriculture',
  },
  {
    id: 'zakat-agri-005',
    question: {
      fr: 'Les légumes (tomates, concombres) sont-ils soumis à la Zakat agricole ?',
      ar: 'هل الخضروات (طماطم، خيار) تخضع لزكاة الزروع؟',
      en: 'Are vegetables (tomatoes, cucumbers) subject to agricultural Zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, 10%', ar: 'نعم، 10%', en: 'Yes, 10%' } },
      { id: 'b', text: { fr: 'Non selon Mālik ; on paie la zakat sur leur prix de vente, pas avant une année', ar: 'لا زكاة فيها عند مالك، وإنما في ثمنها إذا حال عليه الحول', en: 'No according to Mālik; zakat is paid on their sale price, not before a year' } },
      { id: 'c', text: { fr: 'Seulement les tomates', ar: 'الطماطم فقط', en: 'Only tomatoes' } },
      { id: 'd', text: { fr: 'Oui, mais 2,5%', ar: 'نعم، لكن 2.5%', en: 'Yes, but 2.5%' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : pas de zakat sur les légumes, les herbes ni le fourrage ; la zakat porte sur leur prix de vente, pas avant qu\'une année ne s\'écoule (Al-Muwaṭṭa\', livre de la zakat ; Risāla d\'Ibn Abī Zayd, p. 66 ; al-Mudawwana, t. 1, p. 341-342).',
      ar: 'ذكر مالك أنه لا زكاة في الخضر والبقول والقضب، وإنما في أثمانها إذا حال عليها الحول من يوم قبضها (الموطأ، كتاب الزكاة؛ رسالة ابن أبي زيد، ص 66؛ المدونة 1/341-342).',
      en: 'Mālik: no zakat on vegetables, herbs or fodder; zakat is on their sale price, not before a year has passed (Al-Muwaṭṭa\', book of zakat; Risāla of Ibn Abī Zayd, p. 66; al-Mudawwana, vol. 1, p. 341-342).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'agriculture',
  },
  {
    id: 'zakat-agri-006',
    question: {
      fr: 'Quand la Zakat agricole doit-elle être payée ?',
      ar: 'متى تُدفع زكاة الزروع؟',
      en: 'When must agricultural Zakat be paid?',
    },
    options: [
      { id: 'a', text: { fr: 'Après un an lunaire', ar: 'بعد حول قمري', en: 'After one lunar year' } },
      { id: 'b', text: { fr: 'Au moment de la récolte', ar: 'وقت الحصاد', en: 'At harvest time' } },
      { id: 'c', text: { fr: 'En fin d\'année fiscale', ar: 'في نهاية السنة المالية', en: 'At end of fiscal year' } },
      { id: 'd', text: { fr: 'Pendant Ramadan', ar: 'في رمضان', en: 'During Ramadan' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« et acquittez-en les droits le jour de la récolte » [Al-An\'am : 141] ; pas d\'année à attendre pour les récoltes.',
      ar: '﴿ وَآتُوا حَقَّهُ يَوْمَ حَصَادِهِ ﴾ [الأنعام: 141].',
      en: '"And give its due [zakah] on the day of its harvest" [Al-An\'am : 141]; no year needs to pass for crops.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'agriculture',
  },
  {
    id: 'zakat-agri-007',
    question: {
      fr: 'L\'huile d\'olive est-elle soumise à la Zakat agricole ?',
      ar: 'هل زيت الزيتون يخضع لزكاة الزروع؟',
      en: 'Is olive oil subject to agricultural Zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, jamais', ar: 'لا، أبدا', en: 'No, never' } },
      { id: 'b', text: { fr: 'Oui : le dixième, pris sur l\'huile après le pressage', ar: 'نعم: العشر يؤخذ من الزيت بعد العصر', en: 'Yes: a tenth, taken on the oil after pressing' } },
      { id: 'c', text: { fr: 'Seulement 2,5%', ar: '2.5% فقط', en: 'Only 2.5%' } },
      { id: 'd', text: { fr: 'Seulement sur les olives vendues', ar: 'في الزيتون المبيع فقط', en: 'Only on olives that are sold' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Shihāb et Mālik : sur les olives, le dixième, pris sur l\'huile après le pressage, si la récolte atteint cinq awsuq (Al-Muwaṭṭa\' 17, 33).',
      ar: 'قال ابن شهاب ومالك: في الزيتون العشر بعد أن يعصر ويبلغ زيتونه خمسة أوسق (الموطأ 17، 33).',
      en: 'Ibn Shihāb and Mālik: on olives, a tenth, taken on the oil after pressing, if the harvest reaches five awsuq (Al-Muwaṭṭa\' 17, 33).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'agriculture',
  },
  {
    id: 'zakat-agri-008',
    question: {
      fr: 'Un agriculteur a plusieurs parcelles dispersées. Comment compte-t-il le nisab selon Mālik ?',
      ar: 'فلاح له حقول متفرقة. كيف يحسب النصاب عند مالك؟',
      en: 'A farmer has several scattered plots. How does he count the nisab according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Chaque parcelle séparément', ar: 'كل حقل وحده', en: 'Each plot separately' } },
      { id: 'b', text: { fr: 'Il les additionne', ar: 'يجمعها', en: 'He adds them together' } },
      { id: 'c', text: { fr: 'Seulement la plus grande', ar: 'أكبرها فقط', en: 'Only the largest' } },
      { id: 'd', text: { fr: 'Il ne paie rien', ar: 'لا شيء عليه', en: 'He pays nothing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : celui qui a plusieurs parcelles dispersées les additionne (Al-Muwaṭṭa\' 17, 32) ; de même toutes les variétés de dattes ensemble, le blé, l\'orge et le sult ensemble (livre de la zakat).',
      ar: 'قال مالك: من كانت له أرضون متفرقة جمعها (الموطأ 17، 32).',
      en: 'Mālik: whoever has several scattered plots adds them together (Al-Muwaṭṭa\' 17, 32); likewise all varieties of dates together, wheat, barley and sult together (book of zakat).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'agriculture',
  },
  {
    id: 'zakat-agri-009',
    question: {
      fr: 'Quatre awsuq de dattes et quatre awsuq de blé s\'additionnent-ils pour atteindre le nisab, selon Mālik ?',
      ar: 'هل تُضم أربعة أوسق من التمر إلى أربعة من القمح في النصاب عند مالك؟',
      en: 'Do four awsuq of dates and four awsuq of wheat add up to reach the nisab, according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, toujours', ar: 'نعم دائما', en: 'Yes, always' } },
      { id: 'b', text: { fr: 'Seulement s\'ils sont vendus', ar: 'إن بيعت فقط', en: 'Only if sold' } },
      { id: 'c', text: { fr: 'Non : ce sont des espèces différentes', ar: 'لا، لأنها أصناف مختلفة', en: 'No: they are different kinds' } },
      { id: 'd', text: { fr: 'Seulement en année de sécheresse', ar: 'في سنة الجدب فقط', en: 'Only in a drought year' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Mālik : quatre awsuq de dattes et quatre de blé ne s\'additionnent pas, ce sont des espèces différentes ; en revanche les variétés d\'une même espèce s\'additionnent (Al-Muwaṭṭa\', livre de la zakat ; Risāla d\'Ibn Abī Zayd, p. 65).',
      ar: 'قال مالك: لا يُضم التمر إلى الحنطة، فلا زكاة على من له أربعة أوسق من هذا وأربعة من ذاك (الموطأ، كتاب الزكاة؛ رسالة ابن أبي زيد، ص 65).',
      en: 'Mālik: four awsuq of dates and four of wheat do not add up, they are different kinds; varieties of the same kind do add up (Al-Muwaṭṭa\', book of zakat; Risāla of Ibn Abī Zayd, p. 65).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'agriculture',
  },
  {
    id: 'zakat-agri-010',
    question: {
      fr: 'Plusieurs associés partagent une récolte. Qui paie la zakat selon Mālik ?',
      ar: 'شركاء في زرع. من يزكي منهم عند مالك؟',
      en: 'Several partners share a harvest. Who pays zakat according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Tous, quelle que soit leur part', ar: 'كلهم مهما كانت حصصهم', en: 'All of them, whatever their share' } },
      { id: 'b', text: { fr: 'Seul celui dont la part atteint cinq awsuq', ar: 'من بلغت حصته خمسة أوسق فقط', en: 'Only the one whose share reaches five awsuq' } },
      { id: 'c', text: { fr: 'Personne', ar: 'لا أحد', en: 'No one' } },
      { id: 'd', text: { fr: 'Le propriétaire de la terre seul', ar: 'صاحب الأرض وحده', en: 'The landowner alone' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : parmi les associés, seul celui dont la part atteint cinq awsuq paie la zakat (Al-Muwaṭṭa\', livre de la zakat ; al-Mudawwana, t. 1, p. 380).',
      ar: 'قال مالك في الشركاء: من بلغت حصته منهم خمسة أوسق وجبت عليه الزكاة (الموطأ، كتاب الزكاة؛ المدونة 1/380).',
      en: 'Mālik: among partners, only the one whose share reaches five awsuq pays zakat (Al-Muwaṭṭa\', book of zakat; al-Mudawwana, vol. 1, p. 380).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'agriculture',
  },
];

// ============================================
// Questions - Bétail (Zakat al-An'ām)
// ============================================

const livestockQuestions: ExamQuestion[] = [
  {
    id: 'zakat-livestock-001',
    question: {
      fr: 'Quel est le Nisab minimum pour la Zakat sur les ovins (moutons/chèvres) ?',
      ar: 'ما النصاب الأدنى لزكاة الغنم (الأغنام/الماعز)؟',
      en: 'What is the minimum Nisab for Zakat on ovines (sheep/goats)?',
    },
    options: [
      { id: 'a', text: { fr: '5 têtes', ar: '5 رؤوس', en: '5 heads' } },
      { id: 'b', text: { fr: '30 têtes', ar: '30 رأسا', en: '30 heads' } },
      { id: 'c', text: { fr: '40 têtes', ar: '40 رأسا', en: '40 heads' } },
      { id: 'd', text: { fr: '100 têtes', ar: '100 رأس', en: '100 heads' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Lettre d\'Abū Bakr : sur les ovins au pâturage, de quarante à cent vingt, une brebis (al-Bukhārī 1454) ; en dessous de quarante, rien.',
      ar: 'في كتاب أبي بكر: « وَفِي صَدَقَةِ الْغَنَمِ فِي سَائِمَتِهَا إِذَا كَانَتْ أَرْبَعِينَ إِلَى عِشْرِينَ وَمِائَةٍ شَاةٌ » (البخاري 1454).',
      en: 'Abū Bakr\'s letter: on grazing sheep, from forty to one hundred and twenty, one sheep (al-Bukhārī 1454); below forty, nothing.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'livestock',
  },
  {
    id: 'zakat-livestock-002',
    question: {
      fr: 'Combien de Zakat pour 60 moutons pâturant librement (Sa\'ima) ?',
      ar: 'كم زكاة 60 خروفا سائمة؟',
      en: 'How much Zakat for 60 freely grazing sheep (Sa\'ima)?',
    },
    options: [
      { id: 'a', text: { fr: '1 mouton', ar: 'شاة واحدة', en: '1 sheep' } },
      { id: 'b', text: { fr: '2 moutons', ar: 'شاتان', en: '2 sheep' } },
      { id: 'c', text: { fr: '3 moutons', ar: '3 شياه', en: '3 sheep' } },
      { id: 'd', text: { fr: 'Pas de Zakat', ar: 'لا زكاة', en: 'No Zakat' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'De quarante à cent vingt ovins : une brebis (al-Bukhārī 1454). On ne prend ni bête trop vieille, ni défectueuse, ni bouc (al-Bukhārī 1455), ni le meilleur du troupeau (al-Bukhārī 1496).',
      ar: 'من أربعين إلى عشرين ومائة شاة (البخاري 1454)، ولا تؤخذ هرمة ولا ذات عوار ولا تيس (البخاري 1455)، ولا كرائم الأموال (البخاري 1496).',
      en: 'From forty to one hundred and twenty sheep: one sheep (al-Bukhārī 1454). One takes neither a decrepit nor a defective animal, nor a billy-goat (al-Bukhārī 1455), nor the best of the flock (al-Bukhārī 1496).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'livestock',
  },
  {
    id: 'zakat-livestock-003',
    question: {
      fr: 'Les bêtes de travail (chameaux porteurs d\'eau, bœufs de noria et de labour) : Mālik les compte-t-il pour la zakat ?',
      ar: 'هل يعدّ مالك العوامل (النواضح وبقر السواني والحرث) في الزكاة؟',
      en: 'Working animals (water-carrying camels, oxen for waterwheels and ploughing): does Mālik count them for zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, jamais', ar: 'لا أبدا', en: 'No, never' } },
      { id: 'b', text: { fr: 'Seulement les chameaux', ar: 'الإبل فقط', en: 'Only camels' } },
      { id: 'c', text: { fr: 'Seulement si on les vend', ar: 'إن بيعت فقط', en: 'Only if sold' } },
      { id: 'd', text: { fr: 'Oui, Mālik les compte', ar: 'نعم، يعدّها مالك', en: 'Yes, Mālik counts them' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Mālik compte les chameaux porteurs d\'eau et les bœufs de noria et de labour dans la zakat (Al-Muwaṭṭa\' 17, 23).',
      ar: 'قال مالك في النواضح وبقر السواني وبقر الحرث: إن ذلك كله تجب فيه الزكاة (الموطأ 17، 23).',
      en: 'Mālik counts water-carrying camels and oxen used for waterwheels and ploughing for zakat (Al-Muwaṭṭa\' 17, 23).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'livestock',
  },
  {
    id: 'zakat-livestock-004',
    question: {
      fr: 'Quel est le Nisab pour les bovins (vaches, buffles) ?',
      ar: 'ما النصاب للبقر (الأبقار، الجاموس)؟',
      en: 'What is the Nisab for cattle (cows, buffalo)?',
    },
    options: [
      { id: 'a', text: { fr: '5 têtes', ar: '5 رؤوس', en: '5 heads' } },
      { id: 'b', text: { fr: '10 têtes', ar: '10 رؤوس', en: '10 heads' } },
      { id: 'c', text: { fr: '30 têtes', ar: '30 رأسا', en: '30 heads' } },
      { id: 'd', text: { fr: '40 têtes', ar: '40 رأسا', en: '40 heads' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le nisab des bovins est de trente, selon Mālik (Al-Muwaṭṭa\' 17, 23). On y doit un tabī\' (veau de deux ans), et à quarante une musinna (vache de trois ans) (Risāla d\'Ibn Abī Zayd, p. 70 ; Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 313).',
      ar: 'نصاب البقر ثلاثون عند مالك (الموطأ 17، 23)، وفيها تبيع، وفي أربعين مسنة (رسالة ابن أبي زيد، ص 70؛ الكافي لابن عبد البر 1/313).',
      en: 'The nisab of cattle is thirty, according to Mālik (Al-Muwaṭṭa\' 17, 23). On it a tabī\' (two-year-old calf) is due, and at forty a musinna (three-year-old cow) (Risāla of Ibn Abī Zayd, p. 70; Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 313).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'livestock',
  },
  {
    id: 'zakat-livestock-005',
    question: {
      fr: 'Les moutons et les chèvres se comptent-ils ensemble pour le nisab, selon Mālik ?',
      ar: 'هل تُجمع الضأن والمعز في النصاب عند مالك؟',
      en: 'Are sheep and goats counted together for the nisab, according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, jamais', ar: 'لا أبدا', en: 'No, never' } },
      { id: 'b', text: { fr: 'Oui : « ce sont tous des ovins »', ar: 'نعم، فكلها غنم', en: 'Yes: "they are all ovines"' } },
      { id: 'c', text: { fr: 'Seulement s\'ils ont le même berger', ar: 'إن كان راعيها واحدا فقط', en: 'Only if they have the same shepherd' } },
      { id: 'd', text: { fr: 'Seulement les femelles', ar: 'الإناث فقط', en: 'Only the females' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : moutons et chèvres se comptent ensemble, « ce sont tous des ovins » ; de même les chameaux arabes et de Bactriane, et les vaches et les buffles (Al-Muwaṭṭa\' 17, 23).',
      ar: 'قال مالك: تُجمع الضأن والمعز في الصدقة لأنها كلها غنم، وكذلك البخت والعراب، والبقر والجواميس (الموطأ 17، 23).',
      en: 'Mālik: sheep and goats are counted together, "they are all ovines"; likewise Arabian and Bactrian camels, and cows and buffaloes (Al-Muwaṭṭa\' 17, 23).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'livestock',
  },
  {
    id: 'zakat-livestock-006',
    question: {
      fr: 'Quel est le Nisab pour les chameaux ?',
      ar: 'ما النصاب للإبل؟',
      en: 'What is the Nisab for camels?',
    },
    options: [
      { id: 'a', text: { fr: '3 têtes', ar: '3 رؤوس', en: '3 heads' } },
      { id: 'b', text: { fr: '5 têtes', ar: '5 رؤوس', en: '5 heads' } },
      { id: 'c', text: { fr: '10 têtes', ar: '10 رؤوس', en: '10 heads' } },
      { id: 'd', text: { fr: '40 têtes', ar: '40 رأسا', en: '40 heads' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Pas de sadaqa en dessous de cinq chameaux » (al-Bukhārī 1447) ; de cinq à neuf : une brebis, d\'après la lettre d\'Abū Bakr (al-Bukhārī 1454).',
      ar: 'قال النبي ﷺ: « لَيْسَ فِيمَا دُونَ خَمْسِ ذَوْدٍ صَدَقَةٌ » (البخاري 1447)، وفي كتاب أبي بكر: في كل خمس من الإبل شاة (البخاري 1454).',
      en: '"There is no charity on less than five camels" (al-Bukhārī 1447); from five to nine: one sheep, according to Abū Bakr\'s letter (al-Bukhārī 1454).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'livestock',
  },
  {
    id: 'zakat-livestock-007',
    question: {
      fr: 'Les poulets de ferme industrielle sont-ils soumis à la Zakat du bétail ?',
      ar: 'هل الدجاج الصناعي يخضع لزكاة الأنعام؟',
      en: 'Are industrial farm chickens subject to livestock Zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, comme les moutons', ar: 'نعم، كالأغنام', en: 'Yes, like sheep' } },
      { id: 'b', text: { fr: 'Non, la Zakat du bétail concerne chameaux, bovins et ovins uniquement selon le Hadith', ar: 'لا، زكاة الأنعام خاصة بالإبل والبقر والغنم حسب الحديث', en: 'No, livestock Zakat concerns camels, cattle and ovines only per Hadith' } },
      { id: 'c', text: { fr: 'Oui, mais 10%', ar: 'نعم، لكن 10%', en: 'Yes, but 10%' } },
      { id: 'd', text: { fr: 'Seulement les œufs', ar: 'البيض فقط', en: 'Only eggs' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La zakat du bétail porte sur les chameaux, les bovins et les ovins (al-Bukhārī 1460) ; les volailles n\'en font pas partie. Gardées pour le commerce, elles suivent les règles des marchandises (Mālik, Al-Muwaṭṭa\' 17, 19).',
      ar: 'زكاة الأنعام في الإبل والبقر والغنم (البخاري 1460)، وما اتخذ للتجارة فحكمه حكم العروض (مالك، الموطأ 17، 19).',
      en: 'Livestock zakat concerns camels, cattle and sheep (al-Bukhārī 1460); poultry is not among them. If kept for trade, it follows the rules of merchandise (Mālik, Al-Muwaṭṭa\' 17, 19).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'livestock',
  },
  {
    id: 'zakat-livestock-008',
    question: {
      fr: 'Des agneaux naissent la veille de la venue du collecteur. Comptent-ils dans le troupeau ?',
      ar: 'وُلدت سخال قبل مجيء الساعي بليلة. هل تُعد مع الغنم؟',
      en: 'Lambs are born the day before the collector arrives. Do they count in the flock?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, ils attendent leur propre année', ar: 'لا، يُستقبل بها حول', en: 'No, they wait for their own year' } },
      { id: 'b', text: { fr: 'Oui : les petits font partie du troupeau', ar: 'نعم، فالسخال تبع للأمهات', en: 'Yes: the young are part of the flock' } },
      { id: 'c', text: { fr: 'Seulement s\'ils ont un mois', ar: 'إن بلغت شهرا فقط', en: 'Only if they are a month old' } },
      { id: 'd', text: { fr: 'Seulement les mâles', ar: 'الذكور فقط', en: 'Only the males' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La zakat est due même si les petits sont nés la veille de la venue du collecteur : les petits font partie du troupeau (Mālik, Al-Muwaṭṭa\' 17, 24).',
      ar: 'قال مالك: تُعد السخال مع أمهاتها ولو وُلدت قبل مجيء الساعي بيوم (الموطأ 17، 24).',
      en: 'Zakat is due even if the young were born the day before the collector arrives: the young are part of the flock (Mālik, Al-Muwaṭṭa\' 17, 24).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'livestock',
  },
  {
    id: 'zakat-livestock-009',
    question: {
      fr: 'Les chevaux sont-ils soumis à la Zakat du bétail ?',
      ar: 'هل الخيل تخضع لزكاة الأنعام؟',
      en: 'Are horses subject to livestock Zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, comme les chameaux', ar: 'نعم، كالإبل', en: 'Yes, like camels' } },
      { id: 'b', text: { fr: 'Non selon l\'avis majoritaire, sauf s\'ils sont pour le commerce', ar: 'لا عند الجمهور، إلا إن كانت للتجارة', en: 'No per majority, unless for trade' } },
      { id: 'c', text: { fr: 'Zakat de 5%', ar: 'زكاة 5%', en: 'Zakat of 5%' } },
      { id: 'd', text: { fr: 'Uniquement les chevaux arabes', ar: 'الخيل العربية فقط', en: 'Only Arabian horses' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Pas de sadaqa pour le musulman sur son cheval ni sur son esclave » (al-Bukhārī 1463, Muslim 982) ; \'Umar ibn \'Abd al-\'Azīz écrivit de ne prendre de zakat ni sur le miel ni sur les chevaux (Al-Muwaṭṭa\' 17, 36).',
      ar: 'قال النبي ﷺ: « لَيْسَ عَلَى الْمُسْلِمِ فِي فَرَسِهِ وَغُلاَمِهِ صَدَقَةٌ » (البخاري 1463، مسلم 982)، وكتب عمر بن عبد العزيز ألا يؤخذ من العسل ولا من الخيل صدقة (الموطأ 17، 36).',
      en: '"No charity is due from a Muslim on his horse or his slave" (al-Bukhārī 1463, Muslim 982); \'Umar ibn \'Abd al-\'Azīz wrote that no zakat be taken on honey or horses (Al-Muwaṭṭa\' 17, 36).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'livestock',
  },
  {
    id: 'zakat-livestock-010',
    question: {
      fr: 'Combien de Zakat pour 120 moutons exactement ?',
      ar: 'كم زكاة 120 خروفا بالضبط؟',
      en: 'How much Zakat for exactly 120 sheep?',
    },
    options: [
      { id: 'a', text: { fr: '1 mouton', ar: 'شاة واحدة', en: '1 sheep' } },
      { id: 'b', text: { fr: '2 moutons', ar: 'شاتان', en: '2 sheep' } },
      { id: 'c', text: { fr: '3 moutons', ar: '3 شياه', en: '3 sheep' } },
      { id: 'd', text: { fr: '120 est une transition : 1 ou 2 selon interprétation', ar: '120 انتقال: شاة أو شاتان حسب التفسير', en: '120 is transition: 1 or 2 per interpretation' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Lettre d\'Abū Bakr : de quarante à cent vingt, une brebis ; au-delà de cent vingt jusqu\'à deux cents, deux brebis (al-Bukhārī 1454).',
      ar: 'في كتاب أبي بكر: من أربعين إلى عشرين ومائة شاة، فإذا زادت على عشرين ومائة إلى مائتين فشاتان (البخاري 1454).',
      en: 'Abū Bakr\'s letter: from forty to one hundred and twenty, one sheep; above one hundred and twenty up to two hundred, two sheep (al-Bukhārī 1454).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'livestock',
  },
];

// ============================================
// Assemblage de l'examen COMPLET
// ============================================

const allQuestions: ExamQuestion[] = [
  ...definitionQuestions,       // 4 questions
  ...conditionsQuestions,       // 4 questions
  ...biensQuestions,            // 6 questions
  ...beneficiairesQuestions,    // 6 questions
  ...zakatFitrQuestions,        // 5 questions
  ...modernFinanceQuestions,    // 12 questions
  ...agricultureQuestions,      // 10 questions
  ...livestockQuestions,        // 10 questions
  // Total : 57 questions
];

export const examZakatFinal: ExamConfig = {
  id: 'exam-zakat-final',
  type: 'course',
  level: 'intermediate',
  title: {
    fr: 'Examen Complet - Fiqh de la Zakat',
    ar: 'الامتحان الشامل - فقه الزكاة',
    en: 'Complete Exam - Fiqh of Zakat',
  },
  description: {
    fr: 'Examen de 50 questions sélectionnées aléatoirement parmi une banque de 57 questions. Couvre la Zakat sur les biens, Zakat al-Fitr, actifs financiers modernes, production agricole et bétail.',
    ar: 'امتحان من 50 سؤالاً يتم اختيارها عشوائياً من بنك يضم 57 سؤالاً. يغطي زكاة المال، زكاة الفطر، الأصول المالية الحديثة، الإنتاج الزراعي والأنعام.',
    en: 'Exam with 50 questions randomly selected from a pool of 57. Covers Zakat on wealth, Zakat al-Fitr, modern financial assets, agricultural produce and livestock.',
  },
  instructions: {
    fr: 'Vous avez 60 minutes pour répondre à 50 questions. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir.',
    ar: 'لديك 60 دقيقة للإجابة على 50 سؤالاً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح.',
    en: 'You have 60 minutes to answer 50 questions. Each question has one correct answer. A score of 70% is required to pass.',
  },
  courseSlug: 'zakat',
  questionPool: allQuestions,
  questionsPerExam: 50,
  categoryConfig: [
    { category: 'definition', count: 3 },
    { category: 'conditions', count: 3 },
    { category: 'biens', count: 5 },
    { category: 'beneficiaires', count: 5 },
    { category: 'zakat-fitr', count: 4 },
    { category: 'modern-finance', count: 10 },
    { category: 'agriculture', count: 8 },
    { category: 'livestock', count: 8 },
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
    fr: 'Certificat de réussite - Fiqh az-Zakat',
    ar: 'شهادة النجاح - فقه الزكاة',
    en: 'Certificate of Achievement - Fiqh az-Zakat',
  },
  createdAt: '2026-01-31',
};

export default examZakatFinal;
