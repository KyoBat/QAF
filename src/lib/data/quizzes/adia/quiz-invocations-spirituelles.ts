/**
 * Quiz ADIA - Module 4 : Les Invocations Spirituelles
 *
 * Ce quiz porte sur les trois leçons du module vérifié (invocations-spirituelles) :
 * le dhikr, le repentir, les invocations d'Ibrāhīm. Chaque explication cite le
 * Coran ou un hadith authentique numéroté.
 *
 * Niveau : Débutant
 * Questions : 10
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (4) ---
  {
    id: 'adia4-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que gagne celui qui dit « Subḥān Allāh wa bi-ḥamdih » cent fois dans la journée ?',
      ar: 'ما أجر من قال « سبحان الله وبحمده » في يوم مائة مرة؟',
      en: 'What does one gain by saying "Subḥān Allāh wa bi-ḥamdih" a hundred times in a day?',
    },
    options: [
      { id: 'a', text: { fr: 'Une maison au Paradis', ar: 'بيت في الجنة', en: 'A house in Paradise' } },
      { id: 'b', text: { fr: 'Ses fautes sont effacées, fussent-elles comme l\'écume de la mer', ar: 'حطت خطاياه وإن كانت مثل زبد البحر', en: 'His sins are wiped away, even if they are like the foam of the sea' } },
      { id: 'c', text: { fr: 'Une richesse immédiate', ar: 'غنى عاجل', en: 'Immediate wealth' } },
      { id: 'd', text: { fr: 'Il est dispensé du jeûne', ar: 'يسقط عنه الصيام', en: 'He is exempt from fasting' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Celui qui dit Subḥān Allāh wa bi-ḥamdih cent fois dans la journée, ses fautes sont effacées, fussent-elles comme l\'écume de la mer » (al-Bukhārī 6405, Muslim 2691).',
      ar: 'قال النبي ﷺ: « مَنْ قَالَ سُبْحَانَ اللَّهِ وَبِحَمْدِهِ فِي يَوْمٍ مِائَةَ مَرَّةٍ حُطَّتْ خَطَايَاهُ، وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ » (البخاري 6405، مسلم 2691).',
      en: '"Whoever says Subḥān Allāh wa bi-ḥamdih a hundred times in a day, his sins are wiped away even if they are like the foam of the sea" (al-Bukhārī 6405, Muslim 2691).',
    },
    reference: {
      courseSlug: 'invocations-spirituelles',
      lessonId: 'adia-013',
    },
    points: 10,
    tags: ['adia', 'dhikr', 'tasbih'],
  },
  {
    id: 'adia4-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quelles sont les « deux paroles légères sur la langue, lourdes dans la balance, aimées du Tout Miséricordieux » ?',
      ar: 'ما الكلمتان الخفيفتان على اللسان، الثقيلتان في الميزان، الحبيبتان إلى الرحمن؟',
      en: 'What are the "two words light on the tongue, heavy in the balance, beloved to the Most Merciful"?',
    },
    options: [
      { id: 'a', text: { fr: '« Bismillāh » et « Allāhu akbar »', ar: 'بسم الله والله أكبر', en: '"Bismillāh" and "Allāhu akbar"' } },
      { id: 'b', text: { fr: '« Astaghfiru llāh » et « Āmīn »', ar: 'أستغفر الله وآمين', en: '"Astaghfiru llāh" and "Āmīn"' } },
      { id: 'c', text: { fr: '« Subḥān Allāhi wa bi-ḥamdih, subḥān Allāhi l-\'aẓīm »', ar: 'سبحان الله وبحمده، سبحان الله العظيم', en: '"Subḥān Allāhi wa bi-ḥamdih, subḥān Allāhi l-\'aẓīm"' } },
      { id: 'd', text: { fr: '« In shā\' Allāh » et « Mā shā\' Allāh »', ar: 'إن شاء الله وما شاء الله', en: '"In shā\' Allāh" and "Mā shā\' Allāh"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Deux paroles légères sur la langue, lourdes dans la balance, aimées du Tout Miséricordieux : Subḥān Allāhi wa bi-ḥamdih, subḥān Allāhi l-\'aẓīm » (al-Bukhārī 6406, Muslim 2694).',
      ar: 'قال النبي ﷺ: « كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ » (البخاري 6406، مسلم 2694).',
      en: '"Two words light on the tongue, heavy in the balance, beloved to the Most Merciful: Subḥān Allāhi wa bi-ḥamdih, subḥān Allāhi l-\'aẓīm" (al-Bukhārī 6406, Muslim 2694).',
    },
    reference: {
      courseSlug: 'invocations-spirituelles',
      lessonId: 'adia-013',
    },
    points: 10,
    tags: ['adia', 'dhikr'],
  },
  {
    id: 'adia4-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Le Prophète ﷺ demandait pardon à Allah et se repentait à Lui plus de soixante-dix fois par jour.',
      ar: 'كان النبي ﷺ يستغفر الله ويتوب إليه في اليوم أكثر من سبعين مرة.',
      en: 'The Prophet ﷺ asked Allah\'s forgiveness and repented to Him more than seventy times a day.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. « Par Allah, je demande pardon à Allah et je me repens à Lui plus de soixante-dix fois par jour » (al-Bukhārī 6307).',
      ar: 'صحيح: « وَاللَّهِ إِنِّي لأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً » (البخاري 6307).',
      en: 'True. "By Allah, I ask Allah\'s forgiveness and repent to Him more than seventy times a day" (al-Bukhārī 6307).',
    },
    reference: {
      courseSlug: 'invocations-spirituelles',
      lessonId: 'adia-014',
    },
    points: 10,
    tags: ['adia', 'istighfar', 'tawba'],
  },
  {
    id: 'adia4-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que disaient Ibrāhīm et Ismā\'īl en élevant les assises de la Maison ?',
      ar: 'ماذا كان إبراهيم وإسماعيل يقولان وهما يرفعان القواعد من البيت؟',
      en: 'What did Abraham and Ishmael say while raising the foundations of the House?',
    },
    options: [
      { id: 'a', text: { fr: '« O notre Seigneur, accepte ceci de notre part ! Car c\'est Toi l\'Audient, l\'Omniscient »', ar: 'ربنا تقبل منا إنك أنت السميع العليم', en: '"Our Lord, accept [this] from us. Indeed You are the Hearing, the Knowing"' } },
      { id: 'b', text: { fr: '« Seigneur, rends-nous célèbres »', ar: 'ربنا اجعلنا مشهورين', en: '"Our Lord, make us famous"' } },
      { id: 'c', text: { fr: '« Seigneur, donne-nous de l\'or »', ar: 'ربنا أعطنا ذهبا', en: '"Our Lord, give us gold"' } },
      { id: 'd', text: { fr: 'Ils travaillaient en silence', ar: 'كانا يعملان صامتين', en: 'They worked in silence' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et quand Abraham et Ismaël élevaient les assises de la Maison : «O notre Seigneur, accepte ceci de notre part! Car c\'est Toi l\'Audient, l\'Omniscient» » [Al-Baqara : 127].',
      ar: '﴿ وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ ﴾ [البقرة: 127].',
      en: '"And [mention] when Abraham was raising the foundations of the House and [with him] Ishmael, [saying], \'Our Lord, accept [this] from us. Indeed You are the Hearing, the Knowing.\'" [Al-Baqara : 127].',
    },
    reference: {
      courseSlug: 'invocations-spirituelles',
      lessonId: 'adia-015',
    },
    points: 10,
    tags: ['adia', 'ibrahim', 'kaaba'],
  },
  // --- Questions Moyennes (4) ---
  {
    id: 'adia4-q005',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que vaut, dit cent fois dans la journée : « Lā ilāha illā llāhu waḥdahu lā sharīka lah, lahu l-mulku wa lahu l-ḥamd, wa huwa \'alā kulli shay\'in qadīr » ?',
      ar: 'ما فضل قول « لا إله إلا الله وحده لا شريك له، له الملك وله الحمد، وهو على كل شيء قدير » مائة مرة في يوم؟',
      en: 'What is it worth to say a hundred times in a day: "Lā ilāha illā llāhu waḥdahu lā sharīka lah, lahu l-mulku wa lahu l-ḥamd, wa huwa \'alā kulli shay\'in qadīr"?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'équivalent d\'un pèlerinage', ar: 'يعدل حجة', en: 'The equivalent of a pilgrimage' } },
      { id: 'b', text: { fr: 'Le pardon de ses parents', ar: 'المغفرة لوالديه', en: 'Forgiveness for his parents' } },
      { id: 'c', text: { fr: 'Rien de plus qu\'une fois', ar: 'لا يزيد على المرة الواحدة', en: 'Nothing more than saying it once' } },
      { id: 'd', text: { fr: 'L\'équivalent de dix esclaves affranchis, cent bonnes actions inscrites, cent fautes effacées et une protection contre le diable ce jour-là', ar: 'عدل عشر رقاب، ومائة حسنة، ومحو مائة سيئة، وحرز من الشيطان يومه ذلك', en: 'The equivalent of freeing ten slaves, a hundred good deeds recorded, a hundred sins erased and protection from the devil that day' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« …cent fois dans la journée, cela équivaut pour lui à l\'affranchissement de dix esclaves ; cent bonnes actions lui sont inscrites, cent mauvaises effacées, et cela le protège du diable ce jour-là jusqu\'au soir » (al-Bukhārī 6403, Muslim 2691).',
      ar: 'قال النبي ﷺ: « فِي يَوْمٍ مِائَةَ مَرَّةٍ، كَانَتْ لَهُ عَدْلَ عَشْرِ رِقَابٍ، وَكُتِبَتْ لَهُ مِائَةُ حَسَنَةٍ، وَمُحِيَتْ عَنْهُ مِائَةُ سَيِّئَةٍ » (البخاري 6403، مسلم 2691).',
      en: '"…a hundred times in a day, it is for him the equivalent of freeing ten slaves; a hundred good deeds are recorded for him, a hundred bad deeds erased, and it protects him from the devil that day until evening" (al-Bukhārī 6403, Muslim 2691).',
    },
    reference: {
      courseSlug: 'invocations-spirituelles',
      lessonId: 'adia-013',
    },
    points: 15,
    tags: ['adia', 'dhikr', 'tahlil'],
  },
  {
    id: 'adia4-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelles paroles Adam et son épouse dirent-ils après leur faute ?',
      ar: 'ماذا قال آدم وزوجه بعد معصيتهما؟',
      en: 'What words did Adam and his wife say after their sin?',
    },
    options: [
      { id: 'a', text: { fr: '« C\'est le diable qui est coupable »', ar: 'الذنب ذنب الشيطان', en: '"The devil is to blame"' } },
      { id: 'b', text: { fr: '« Ô notre Seigneur, nous avons fait du tort à nous-mêmes. Et si Tu ne nous pardonnes pas et ne nous fais pas miséricorde, nous serons très certainement du nombre des perdants »', ar: 'ربنا ظلمنا أنفسنا وإن لم تغفر لنا وترحمنا لنكونن من الخاسرين', en: '"Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers"' } },
      { id: 'c', text: { fr: '« Renvoie-nous au Paradis »', ar: 'أعدنا إلى الجنة', en: '"Send us back to Paradise"' } },
      { id: 'd', text: { fr: 'Ils ne dirent rien', ar: 'لم يقولا شيئا', en: 'They said nothing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Tous deux dirent : «O notre Seigneur, nous avons fait du tort à nous-mêmes. Et si Tu ne nous pardonnes pas et ne nous fais pas miséricorde, nous serons très certainement du nombre des perdants» » [Al-A\'raf : 23].',
      ar: '﴿ قَالَا رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ ﴾ [الأعراف: 23].',
      en: '"They said, \'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.\'" [Al-A\'raf : 23].',
    },
    reference: {
      courseSlug: 'invocations-spirituelles',
      lessonId: 'adia-014',
    },
    points: 15,
    tags: ['adia', 'tawba', 'adam'],
  },
  {
    id: 'adia4-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Combien de fois par jour le Prophète ﷺ disait-il se repentir à Allah, en appelant les gens au repentir ?',
      ar: 'كم مرة كان النبي ﷺ يتوب إلى الله في اليوم، وهو يدعو الناس إلى التوبة؟',
      en: 'How many times a day did the Prophet ﷺ say he repented to Allah, when calling people to repentance?',
    },
    options: [
      { id: 'a', text: { fr: 'Une fois', ar: 'مرة', en: 'Once' } },
      { id: 'b', text: { fr: 'Dix fois', ar: 'عشر مرات', en: 'Ten times' } },
      { id: 'c', text: { fr: 'Mille fois', ar: 'ألف مرة', en: 'A thousand times' } },
      { id: 'd', text: { fr: 'Cent fois', ar: 'مائة مرة', en: 'A hundred times' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Ô gens, repentez-vous à Allah, car je me repens à Lui cent fois par jour » (Muslim 2702).',
      ar: 'قال النبي ﷺ: « يَا أَيُّهَا النَّاسُ تُوبُوا إِلَى اللَّهِ فَإِنِّي أَتُوبُ فِي الْيَوْمِ إِلَيْهِ مِائَةَ مَرَّةٍ » (مسلم 2702).',
      en: '"O people, repent to Allah, for I repent to Him a hundred times a day" (Muslim 2702).',
    },
    reference: {
      courseSlug: 'invocations-spirituelles',
      lessonId: 'adia-014',
    },
    points: 15,
    tags: ['adia', 'tawba'],
  },
  {
    id: 'adia4-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'a demandé Ibrāhīm pour lui-même et sa descendance, au sujet de la prière ?',
      ar: 'ماذا سأل إبراهيم لنفسه ولذريته في شأن الصلاة؟',
      en: 'What did Abraham ask for himself and his descendants concerning prayer?',
    },
    options: [
      { id: 'a', text: { fr: '« O mon Seigneur ! Fais que j\'accomplisse assidûment la Salât ainsi qu\'une partie de ma descendance ; exauce ma prière, ô notre Seigneur ! »', ar: 'رب اجعلني مقيم الصلاة ومن ذريتي ربنا وتقبل دعاء', en: '"My Lord, make me an establisher of prayer, and [many] from my descendants. Our Lord, and accept my supplication"' } },
      { id: 'b', text: { fr: 'Que la prière soit allégée', ar: 'أن تخفف الصلاة', en: 'That prayer be made lighter' } },
      { id: 'c', text: { fr: 'Que ses enfants deviennent rois', ar: 'أن يصير أبناؤه ملوكا', en: 'That his children become kings' } },
      { id: 'd', text: { fr: 'Rien au sujet de la prière', ar: 'لم يسأل شيئا في الصلاة', en: 'Nothing about prayer' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« O mon Seigneur! Fais que j\'accomplisse assidûment la Salât ainsi qu\'une partie de ma descendance; exauce ma prière, ô notre Seigneur! » [Ibrahim : 40].',
      ar: '﴿ رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ ﴾ [إبراهيم: 40].',
      en: '"My Lord, make me an establisher of prayer, and [many] from my descendants. Our Lord, and accept my supplication" [Ibrahim : 40].',
    },
    reference: {
      courseSlug: 'invocations-spirituelles',
      lessonId: 'adia-015',
    },
    points: 15,
    tags: ['adia', 'ibrahim', 'priere'],
  },
  // --- Questions Difficiles (2) ---
  {
    id: 'adia4-q009',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Ibrāhīm et Ismā\'īl demandèrent à Allah d\'envoyer parmi leurs descendants un messager. Que devait-il faire, d\'après le verset ?',
      ar: 'سأل إبراهيم وإسماعيل الله أن يبعث في ذريتهما رسولا. فما عمله بحسب الآية؟',
      en: 'Abraham and Ishmael asked Allah to send a messenger among their descendants. What was he to do, according to the verse?',
    },
    options: [
      { id: 'a', text: { fr: 'Bâtir des palais et des villes', ar: 'يبني القصور والمدن', en: 'Build palaces and cities' } },
      { id: 'b', text: { fr: 'Conquérir le monde', ar: 'يفتح الدنيا', en: 'Conquer the world' } },
      { id: 'c', text: { fr: 'Leur réciter les versets d\'Allah, leur enseigner le Livre et la Sagesse, et les purifier', ar: 'يتلو عليهم آيات الله ويعلمهم الكتاب والحكمة ويزكيهم', en: 'Recite Allah\'s verses to them, teach them the Book and wisdom, and purify them' } },
      { id: 'd', text: { fr: 'Leur apporter des richesses', ar: 'يأتيهم بالأموال', en: 'Bring them wealth' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Notre Seigneur! Envoie l\'un des leurs comme messager parmi eux, pour leur réciter Tes versets, leur enseigner le Livre et la Sagesse, et les purifier » [Al-Baqara : 129].',
      ar: '﴿ رَبَّنَا وَابْعَثْ فِيهِمْ رَسُولًا مِنْهُمْ يَتْلُو عَلَيْهِمْ آيَاتِكَ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ وَيُزَكِّيهِمْ ﴾ [البقرة: 129].',
      en: '"Our Lord, and send among them a messenger from themselves who will recite to them Your verses and teach them the Book and wisdom and purify them" [Al-Baqara : 129].',
    },
    reference: {
      courseSlug: 'invocations-spirituelles',
      lessonId: 'adia-015',
    },
    points: 20,
    tags: ['adia', 'ibrahim', 'messager'],
  },
  {
    id: 'adia4-q010',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelle parole le Prophète ﷺ a-t-il appelée « un trésor parmi les trésors du Paradis » ?',
      ar: 'ما الكلمة التي سمّاها النبي ﷺ كنزا من كنوز الجنة؟',
      en: 'Which phrase did the Prophet ﷺ call "a treasure among the treasures of Paradise"?',
    },
    options: [
      { id: 'a', text: { fr: '« Lā ḥawla wa lā quwwata illā billāh »', ar: 'لا حول ولا قوة إلا بالله', en: '"Lā ḥawla wa lā quwwata illā billāh"' } },
      { id: 'b', text: { fr: '« Al-ḥamdu lillāh »', ar: 'الحمد لله', en: '"Al-ḥamdu lillāh"' } },
      { id: 'c', text: { fr: '« Bismillāh »', ar: 'بسم الله', en: '"Bismillāh"' } },
      { id: 'd', text: { fr: '« Allāhu akbar »', ar: 'الله أكبر', en: '"Allāhu akbar"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Ne t\'indiquerai-je pas une parole qui est un trésor parmi les trésors du Paradis ? Lā ḥawla wa lā quwwata illā billāh » (al-Bukhārī 4205, Muslim 2704).',
      ar: 'قال لأبي موسى: « أَلاَ أَدُلُّكَ عَلَى كَلِمَةٍ مِنْ كَنْزٍ مِنْ كُنُوزِ الْجَنَّةِ » ثم ذكر: لا حول ولا قوة إلا بالله (البخاري 4205، مسلم 2704).',
      en: '"Shall I not point you to a phrase that is a treasure among the treasures of Paradise? Lā ḥawla wa lā quwwata illā billāh" (al-Bukhārī 4205, Muslim 2704).',
    },
    reference: {
      courseSlug: 'invocations-spirituelles',
      lessonId: 'adia-013',
    },
    points: 20,
    tags: ['adia', 'dhikr', 'hawqala'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizAdiaSpirituelles: Quiz = {
  id: 'quiz-invocations-spirituelles',
  type: 'module',
  courseSlug: 'invocations-spirituelles',
  level: 'beginner',
  title: {
    fr: 'Quiz : Les Invocations Spirituelles',
    ar: 'اختبار: الأذكار الروحية',
    en: 'Quiz: Spiritual Invocations',
  },
  description: {
    fr: 'Testez vos connaissances sur le dhikr, le repentir et les invocations d\'Ibrāhīm.',
    ar: 'اختبر معلوماتك عن الذكر والتوبة وأدعية إبراهيم.',
    en: 'Test your knowledge of dhikr, repentance and the invocations of Abraham.',
  },
  instructions: {
    fr: 'Chaque explication cite le Coran ou un hadith authentique, avec son numéro.',
    ar: 'كل شرح يستشهد بالقرآن أو بحديث صحيح مع رقمه.',
    en: 'Each explanation quotes the Quran or an authentic hadith, with its number.',
  },
  questions,
  duration: 8,
  passingScore: 70,
  maxAttempts: 3,
  shuffleQuestions: true,
  shuffleOptions: false,
  showCorrectAnswer: true,
  showExplanation: 'after_submit',
  allowReview: true,
  createdAt: '2026-12-08',
  updatedAt: '2026-12-08',
};

export default quizAdiaSpirituelles;
