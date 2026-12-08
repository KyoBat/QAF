/**
 * Quiz ADIA - Module 1 : Les Invocations Quotidiennes
 *
 * Ce quiz porte sur les cinq leçons du module vérifié (invocations-quotidiennes) :
 * matin, soir, coucher, réveil et repas. Chaque explication cite un hadith
 * authentique numéroté.
 *
 * Niveau : Débutant
 * Questions : 10
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (4) ---
  {
    id: 'adia1-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Qu\'a dit le Prophète ﷺ des sourates al-Falaq et an-Nās quand elles furent révélées ?',
      ar: 'ماذا قال النبي ﷺ عن سورتي الفلق والناس حين نزلتا؟',
      en: 'What did the Prophet ﷺ say about Sūrat al-Falaq and an-Nās when they were revealed?',
    },
    options: [
      { id: 'a', text: { fr: '« N\'as-tu pas vu des versets révélés cette nuit, dont on n\'a jamais vu de pareils ? »', ar: 'ألم تر آيات أنزلت الليلة لم ير مثلهن قط', en: '"Have you not seen verses revealed tonight, the like of which have never been seen?"' } },
      { id: 'b', text: { fr: '« Ne les récitez que la nuit »', ar: 'لا تقرؤوهما إلا ليلا', en: '"Recite them only at night"' } },
      { id: 'c', text: { fr: '« Elles sont réservées aux savants »', ar: 'هما خاصتان بالعلماء', en: '"They are reserved for scholars"' } },
      { id: 'd', text: { fr: 'Il ne dit rien de particulier', ar: 'لم يقل فيهما شيئا', en: 'He said nothing in particular' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« N\'as-tu pas vu des versets révélés cette nuit, dont on n\'a jamais vu de pareils : Qul a\'ūdhu bi-rabbi l-falaq et Qul a\'ūdhu bi-rabbi n-nās » (Muslim 814).',
      ar: 'قال النبي ﷺ: « أَلَمْ تَرَ آيَاتٍ أُنْزِلَتِ اللَّيْلَةَ لَمْ يُرَ مِثْلُهُنَّ قَطُّ » ثم ذكر المعوذتين (مسلم 814).',
      en: '"Have you not seen verses revealed tonight, the like of which have never been seen: Qul a\'ūdhu bi-rabbi l-falaq and Qul a\'ūdhu bi-rabbi n-nās" (Muslim 814).',
    },
    reference: {
      courseSlug: 'invocations-quotidiennes',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['adia', 'matin-soir', 'muawwidhat'],
  },
  {
    id: 'adia1-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que disait le Prophète ﷺ en se mettant au lit ?',
      ar: 'ماذا كان النبي ﷺ يقول إذا أوى إلى فراشه؟',
      en: 'What did the Prophet ﷺ say when going to bed?',
    },
    options: [
      { id: 'a', text: { fr: '« Bonne nuit à tous »', ar: 'تصبحون على خير', en: '"Good night to all"' } },
      { id: 'b', text: { fr: '« En Ton nom, ô Allah, je meurs et je vis »', ar: 'باسمك اللهم أموت وأحيا', en: '"In Your name, O Allah, I die and I live"' } },
      { id: 'c', text: { fr: '« Allah est le plus grand » cent fois seulement', ar: 'الله أكبر مائة مرة فقط', en: '"Allah is the Greatest" a hundred times only' } },
      { id: 'd', text: { fr: 'Rien : il s\'endormait en silence', ar: 'لا شيء، كان ينام صامتا', en: 'Nothing: he fell asleep in silence' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Quand il voulait dormir, il disait : « En Ton nom, ô Allah, je meurs et je vis » ; et au réveil : « Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c\'est vers Lui la résurrection » (al-Bukhārī 6312, 6324).',
      ar: 'كان إذا أراد أن ينام قال: « بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا » (البخاري 6312، 6324).',
      en: 'When he wanted to sleep, he said: "In Your name, O Allah, I die and I live"; and on waking: "Praise be to Allah who gave us life after having made us die, and to Him is the resurrection" (al-Bukhārī 6312, 6324).',
    },
    reference: {
      courseSlug: 'invocations-quotidiennes',
      lessonId: 'lesson-003',
    },
    points: 10,
    tags: ['adia', 'sommeil'],
  },
  {
    id: 'adia1-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Au réveil, le Prophète ﷺ disait : « Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c\'est vers Lui la résurrection ».',
      ar: 'كان النبي ﷺ يقول إذا استيقظ: الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور.',
      en: 'On waking, the Prophet ﷺ said: "Praise be to Allah who gave us life after having made us die, and to Him is the resurrection".',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. « Et quand il se levait, il disait : Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c\'est vers Lui la résurrection » (al-Bukhārī 6312).',
      ar: 'صحيح: وإذا قام قال: « الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ » (البخاري 6312).',
      en: 'True. "And when he got up, he said: Praise be to Allah who gave us life after having made us die, and to Him is the resurrection" (al-Bukhārī 6312).',
    },
    reference: {
      courseSlug: 'invocations-quotidiennes',
      lessonId: 'lesson-004',
    },
    points: 10,
    tags: ['adia', 'reveil'],
  },
  {
    id: 'adia1-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'La main du jeune \'Umar ibn Abī Salama allait de tous côtés dans le plat. Que lui apprit le Prophète ﷺ ?',
      ar: 'كانت يد عمر بن أبي سلمة، وهو غلام، تطيش في الصحفة. فماذا علّمه النبي ﷺ؟',
      en: 'The young \'Umar ibn Abī Salama\'s hand wandered all over the dish. What did the Prophet ﷺ teach him?',
    },
    options: [
      { id: 'a', text: { fr: '« Attends que les adultes aient fini »', ar: 'انتظر حتى يفرغ الكبار', en: '"Wait until the adults have finished"' } },
      { id: 'b', text: { fr: '« Mange vite avant que cela refroidisse »', ar: 'كل بسرعة قبل أن يبرد', en: '"Eat quickly before it gets cold"' } },
      { id: 'c', text: { fr: '« Ô garçon, dis le nom d\'Allah, mange de ta main droite et mange de ce qui est devant toi »', ar: 'يا غلام سمّ الله، وكل بيمينك، وكل مما يليك', en: '"O boy, say the name of Allah, eat with your right hand and eat from what is in front of you"' } },
      { id: 'd', text: { fr: '« Ne mange pas avec nous »', ar: 'لا تأكل معنا', en: '"Do not eat with us"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Ô garçon, dis le nom d\'Allah, mange de ta main droite et mange de ce qui est devant toi » (al-Bukhārī 5376, Muslim 2022).',
      ar: 'قال له النبي ﷺ: « يَا غُلاَمُ سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ وَكُلْ مِمَّا يَلِيكَ » (البخاري 5376، مسلم 2022).',
      en: '"O boy, say the name of Allah, eat with your right hand and eat from what is in front of you" (al-Bukhārī 5376, Muslim 2022).',
    },
    reference: {
      courseSlug: 'invocations-quotidiennes',
      lessonId: 'lesson-005',
    },
    points: 10,
    tags: ['adia', 'repas'],
  },
  // --- Questions Moyennes (4) ---
  {
    id: 'adia1-q005',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelle promesse le Prophète ﷺ attache-t-il au « maître de la demande de pardon » (Sayyid al-Istighfār) dit avec certitude dans la journée ?',
      ar: 'ما الوعد الذي ذكره النبي ﷺ لمن قال سيد الاستغفار من النهار موقنا بها؟',
      en: 'What promise does the Prophet ﷺ attach to the "master of seeking forgiveness" (Sayyid al-Istighfār) said with certainty during the day?',
    },
    options: [
      { id: 'a', text: { fr: 'Il sera riche', ar: 'يصير غنيا', en: 'He will become rich' } },
      { id: 'b', text: { fr: 'Ses prières de la journée seront doublées', ar: 'تضاعف صلواته في يومه', en: 'His prayers of the day will be doubled' } },
      { id: 'c', text: { fr: 'Il ne tombera jamais malade', ar: 'لا يمرض أبدا', en: 'He will never fall ill' } },
      { id: 'd', text: { fr: 'S\'il meurt ce jour-là avant le soir, il sera des gens du Paradis', ar: 'إن مات من يومه قبل أن يمسي فهو من أهل الجنة', en: 'If he dies that day before evening, he will be among the people of Paradise' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Celui qui la dit dans la journée, avec certitude, et meurt ce jour-là avant le soir, est des gens du Paradis ; et celui qui la dit la nuit, avec certitude, et meurt avant le matin, est des gens du Paradis » (al-Bukhārī 6306).',
      ar: 'قال النبي ﷺ: « وَمَنْ قَالَهَا مِنَ النَّهَارِ مُوقِنًا بِهَا، فَمَاتَ مِنْ يَوْمِهِ قَبْلَ أَنْ يُمْسِيَ، فَهْوَ مِنْ أَهْلِ الْجَنَّةِ » (البخاري 6306).',
      en: '"Whoever says it during the day with certainty and dies that day before evening is among the people of Paradise; and whoever says it at night with certainty and dies before morning is among the people of Paradise" (al-Bukhārī 6306).',
    },
    reference: {
      courseSlug: 'invocations-quotidiennes',
      lessonId: 'lesson-001',
    },
    points: 15,
    tags: ['adia', 'istighfar', 'sayyid-al-istighfar'],
  },
  {
    id: 'adia1-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Un homme se plaignit d\'avoir été piqué par un scorpion pendant la nuit. Qu\'aurait-il dû dire le soir, selon le Prophète ﷺ ?',
      ar: 'شكا رجل أن عقربا لدغته في الليل. فماذا كان ينبغي أن يقول إذا أمسى بحسب قول النبي ﷺ؟',
      en: 'A man complained that a scorpion had stung him during the night. What should he have said in the evening, according to the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: '« Je cherche refuge dans les paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé »', ar: 'أعوذ بكلمات الله التامات من شر ما خلق', en: '"I seek refuge in the perfect words of Allah from the evil of what He has created"' } },
      { id: 'b', text: { fr: '« Ô Allah, tue les scorpions »', ar: 'اللهم اقتل العقارب', en: '"O Allah, kill the scorpions"' } },
      { id: 'c', text: { fr: 'La sourate al-Baqara entière', ar: 'سورة البقرة كاملة', en: 'The whole of Sūrat al-Baqara' } },
      { id: 'd', text: { fr: 'Rien : on ne peut rien contre cela', ar: 'لا شيء، فلا حيلة في ذلك', en: 'Nothing: there is nothing to be done' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Si tu avais dit le soir : Je cherche refuge dans les paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé, il ne t\'aurait pas nui » (Muslim 2709). Le hadith ne fixe pas de nombre de répétitions.',
      ar: 'قال له النبي ﷺ: لو قلت حين أمسيت: أعوذ بكلمات الله التامات من شر ما خلق، لم تضرك (مسلم 2709).',
      en: '"Had you said in the evening: I seek refuge in the perfect words of Allah from the evil of what He has created, it would not have harmed you" (Muslim 2709). The hadith sets no number of repetitions.',
    },
    reference: {
      courseSlug: 'invocations-quotidiennes',
      lessonId: 'lesson-002',
    },
    points: 15,
    tags: ['adia', 'soir', 'protection'],
  },
  {
    id: 'adia1-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'est-ce qui plaît à Allah chez le serviteur qui mange et boit ?',
      ar: 'ما الذي يرضي الله من العبد إذا أكل وشرب؟',
      en: 'What pleases Allah in the servant who eats and drinks?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'il mange seul', ar: 'أن يأكل وحده', en: 'That he eats alone' } },
      { id: 'b', text: { fr: 'Qu\'il Le loue après avoir mangé, et Le loue après avoir bu', ar: 'أن يحمده على الأكلة ويحمده على الشربة', en: 'That he praises Him after eating and praises Him after drinking' } },
      { id: 'c', text: { fr: 'Qu\'il jeûne le lendemain', ar: 'أن يصوم من الغد', en: 'That he fasts the next day' } },
      { id: 'd', text: { fr: 'Qu\'il laisse la moitié du plat', ar: 'أن يترك نصف الطعام', en: 'That he leaves half of the dish' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Allah est satisfait du serviteur qui mange un repas et Le loue pour cela, ou boit une gorgée et Le loue pour cela » (Muslim 2734).',
      ar: 'قال النبي ﷺ: « إِنَّ اللَّهَ لَيَرْضَى عَنِ الْعَبْدِ أَنْ يَأْكُلَ الأَكْلَةَ فَيَحْمَدَهُ عَلَيْهَا أَوْ يَشْرَبَ الشَّرْبَةَ فَيَحْمَدَهُ عَلَيْهَا » (مسلم 2734).',
      en: '"Allah is pleased with the servant who eats a meal and praises Him for it, or drinks a drink and praises Him for it" (Muslim 2734).',
    },
    reference: {
      courseSlug: 'invocations-quotidiennes',
      lessonId: 'lesson-005',
    },
    points: 15,
    tags: ['adia', 'repas', 'louange'],
  },
  {
    id: 'adia1-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Le soir, le Prophète ﷺ disait « Amsaynā wa amsā l-mulku lillāh ». Que disait-il le matin ?',
      ar: 'كان النبي ﷺ يقول إذا أمسى: أمسينا وأمسى الملك لله. فماذا كان يقول إذا أصبح؟',
      en: 'In the evening the Prophet ﷺ said "Amsaynā wa amsā l-mulku lillāh". What did he say in the morning?',
    },
    options: [
      { id: 'a', text: { fr: '« Aṣbaḥnā wa aṣbaḥa l-mulku lillāh » : nous voici au matin, et la royauté appartient à Allah', ar: 'أصبحنا وأصبح الملك لله', en: '"Aṣbaḥnā wa aṣbaḥa l-mulku lillāh": we have reached the morning, and the dominion belongs to Allah' } },
      { id: 'b', text: { fr: 'La même formule, sans rien changer', ar: 'الصيغة نفسها دون تغيير', en: 'The same formula, unchanged' } },
      { id: 'c', text: { fr: 'Seulement « Bismillāh »', ar: 'بسم الله فقط', en: 'Only "Bismillāh"' } },
      { id: 'd', text: { fr: 'Rien : cette invocation est pour le soir seulement', ar: 'لا شيء، فهو دعاء المساء وحده', en: 'Nothing: this invocation is for the evening only' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Après l\'invocation du soir, \'Abd Allāh ibn Mas\'ūd ajoute : « Et le matin, il disait aussi cela : Aṣbaḥnā wa aṣbaḥa l-mulku lillāh » (Muslim 2723).',
      ar: 'قال ابن مسعود: وإذا أصبح قال ذلك أيضا: « أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ » (مسلم 2723).',
      en: 'After the evening invocation, \'Abd Allāh ibn Mas\'ūd adds: "And in the morning he also said: Aṣbaḥnā wa aṣbaḥa l-mulku lillāh" (Muslim 2723).',
    },
    reference: {
      courseSlug: 'invocations-quotidiennes',
      lessonId: 'lesson-001',
    },
    points: 15,
    tags: ['adia', 'matin'],
  },
  // --- Questions Difficiles (2) ---
  {
    id: 'adia1-q009',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Une nuit chez Maymūna, le Prophète ﷺ se réveilla. Que fit-il avant de faire ses ablutions et de prier ?',
      ar: 'استيقظ النبي ﷺ ليلة عند ميمونة. فماذا فعل قبل أن يتوضأ ويصلي؟',
      en: 'One night at Maymūna\'s, the Prophet ﷺ woke up. What did he do before making ablution and praying?',
    },
    options: [
      { id: 'a', text: { fr: 'Il réveilla toute la maisonnée', ar: 'أيقظ أهل البيت كلهم', en: 'He woke the whole household' } },
      { id: 'b', text: { fr: 'Il mangea quelques dattes', ar: 'أكل تمرات', en: 'He ate a few dates' } },
      { id: 'c', text: { fr: 'Il sortit au marché', ar: 'خرج إلى السوق', en: 'He went out to the market' } },
      { id: 'd', text: { fr: 'Il essuya le sommeil de son visage, puis récita les dix derniers versets de Āl \'Imrān', ar: 'مسح النوم عن وجهه بيده ثم قرأ العشر الآيات الخواتم من آل عمران', en: 'He wiped sleep from his face, then recited the last ten verses of Āl \'Imrān' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn \'Abbās : « Il s\'assit, essuyant le sommeil de son visage avec sa main, puis récita les dix derniers versets de la sourate Āl \'Imrān », puis il se leva, fit ses ablutions et pria (al-Bukhārī 183, Muslim 763).',
      ar: 'قال ابن عباس: « فَجَلَسَ يَمْسَحُ النَّوْمَ عَنْ وَجْهِهِ بِيَدِهِ، ثُمَّ قَرَأَ الْعَشْرَ الآيَاتِ الْخَوَاتِمَ مِنْ سُورَةِ آلِ عِمْرَانَ » (البخاري 183، مسلم 763).',
      en: 'Ibn \'Abbās: "He sat up, wiping sleep from his face with his hand, then recited the last ten verses of Sūrat Āl \'Imrān", then he got up, made ablution and prayed (al-Bukhārī 183, Muslim 763).',
    },
    reference: {
      courseSlug: 'invocations-quotidiennes',
      lessonId: 'lesson-004',
    },
    points: 20,
    tags: ['adia', 'reveil', 'nuit'],
  },
  {
    id: 'adia1-q010',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Fāṭima demanda un serviteur pour l\'aider. Que lui enseigna le Prophète ﷺ, à elle et à \'Alī, comme « meilleur qu\'un serviteur » ?',
      ar: 'سألت فاطمة خادما يعينها. فماذا علّمها النبي ﷺ هي وعليا مما هو خير لهما من خادم؟',
      en: 'Fāṭima asked for a servant to help her. What did the Prophet ﷺ teach her and \'Alī as "better than a servant"?',
    },
    options: [
      { id: 'a', text: { fr: 'Réciter al-Fātiḥa sept fois au réveil', ar: 'قراءة الفاتحة سبعا عند الاستيقاظ', en: 'Reciting al-Fātiḥa seven times on waking' } },
      { id: 'b', text: { fr: 'Jeûner le lundi et le jeudi', ar: 'صيام الاثنين والخميس', en: 'Fasting Mondays and Thursdays' } },
      { id: 'c', text: { fr: 'En se couchant : Subḥān Allāh 33 fois, al-ḥamdu lillāh 33 fois, Allāhu akbar 34 fois', ar: 'عند النوم: سبحان الله ثلاثا وثلاثين، والحمد لله ثلاثا وثلاثين، والله أكبر أربعا وثلاثين', en: 'At bedtime: Subḥān Allāh 33 times, al-ḥamdu lillāh 33 times, Allāhu akbar 34 times' } },
      { id: 'd', text: { fr: 'Prier deux rak\'at avant l\'aube', ar: 'صلاة ركعتين قبل الفجر', en: 'Praying two rak\'as before dawn' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quand vous vous mettez au lit, dites Subḥān Allāh trente-trois fois, al-ḥamdu lillāh trente-trois fois et Allāhu akbar trente-quatre fois : c\'est meilleur pour vous qu\'un serviteur » (al-Bukhārī 5361, Muslim 2727).',
      ar: 'قال النبي ﷺ: « فَسَبِّحَا ثَلاَثًا وَثَلاَثِينَ، وَاحْمَدَا ثَلاَثًا وَثَلاَثِينَ، وَكَبِّرَا أَرْبَعًا وَثَلاَثِينَ، فَهْوَ خَيْرٌ لَكُمَا مِنْ خَادِمٍ » (البخاري 5361، مسلم 2727).',
      en: '"When you go to bed, say Subḥān Allāh thirty-three times, al-ḥamdu lillāh thirty-three times and Allāhu akbar thirty-four times: that is better for you than a servant" (al-Bukhārī 5361, Muslim 2727).',
    },
    reference: {
      courseSlug: 'invocations-quotidiennes',
      lessonId: 'lesson-003',
    },
    points: 20,
    tags: ['adia', 'sommeil', 'tasbih'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizAdiaQuotidiennes: Quiz = {
  id: 'quiz-invocations-quotidiennes',
  type: 'module',
  courseSlug: 'invocations-quotidiennes',
  level: 'beginner',
  title: {
    fr: 'Quiz : Les Invocations Quotidiennes',
    ar: 'اختبار: الأذكار اليومية',
    en: 'Quiz: Daily Invocations',
  },
  description: {
    fr: 'Testez vos connaissances sur les invocations du matin et du soir, du coucher, du réveil et des repas.',
    ar: 'اختبر معلوماتك عن أذكار الصباح والمساء والنوم والاستيقاظ والطعام.',
    en: 'Test your knowledge of the morning and evening invocations, bedtime, waking up and meals.',
  },
  instructions: {
    fr: 'Chaque explication cite un hadith authentique, avec son numéro.',
    ar: 'كل شرح يستشهد بحديث صحيح مع رقمه.',
    en: 'Each explanation quotes an authentic hadith, with its number.',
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

export default quizAdiaQuotidiennes;
