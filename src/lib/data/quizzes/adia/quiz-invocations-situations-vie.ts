/**
 * Quiz ADIA - Module 3 : Les Invocations des Situations de la Vie
 *
 * Ce quiz porte sur les quatre leçons du module vérifié (invocations-situations-vie) :
 * détresse, science, santé et maladie, famille. Chaque explication cite le Coran
 * ou un hadith authentique numéroté.
 *
 * Niveau : Débutant
 * Questions : 10
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (4) ---
  {
    id: 'adia3-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quelle invocation Dhū n-Nūn (Jonas) fit-il dans les ténèbres ?',
      ar: 'بم دعا ذو النون في الظلمات؟',
      en: 'What invocation did Dhū n-Nūn (Jonah) make in the darkness?',
    },
    options: [
      { id: 'a', text: { fr: '« Seigneur, fais-moi sortir d\'ici »', ar: 'رب أخرجني من هنا', en: '"Lord, get me out of here"' } },
      { id: 'b', text: { fr: '« Allah nous suffit »', ar: 'حسبنا الله', en: '"Allah is sufficient for us"' } },
      { id: 'c', text: { fr: '« Pas de divinité à part Toi ! Pureté à Toi ! J\'ai été vraiment du nombre des injustes »', ar: 'لا إله إلا أنت سبحانك إني كنت من الظالمين', en: '"There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers"' } },
      { id: 'd', text: { fr: '« Seigneur, accroît mes connaissances »', ar: 'رب زدني علما', en: '"My Lord, increase me in knowledge"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Puis il fit, dans les ténèbres, l\'appel que voici : «Pas de divinité à part Toi! Pureté à Toi! J\'ai été vraiment du nombre des injustes» » [Al-Anbiya\' : 87].',
      ar: '﴿ فَنَادَىٰ فِي الظُّلُمَاتِ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ ﴾ [الأنبياء: 87].',
      en: '"And he called out within the darknesses, \'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.\'" [Al-Anbiya\' : 87].',
    },
    reference: {
      courseSlug: 'invocations-situations-vie',
      lessonId: 'adia-009',
    },
    points: 10,
    tags: ['adia', 'detresse', 'yunus'],
  },
  {
    id: 'adia3-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quelle invocation Allah a-t-Il ordonné à Son Prophète ﷺ de dire pour la science ?',
      ar: 'ما الدعاء الذي أمر الله نبيه ﷺ أن يقوله في طلب العلم؟',
      en: 'What invocation did Allah command His Prophet ﷺ to say for knowledge?',
    },
    options: [
      { id: 'a', text: { fr: '« Ô mon Seigneur, accroît mes connaissances ! »', ar: 'رب زدني علما', en: '"My Lord, increase me in knowledge"' } },
      { id: 'b', text: { fr: '« Ô Allah, rends-moi célèbre »', ar: 'اللهم اجعلني مشهورا', en: '"O Allah, make me famous"' } },
      { id: 'c', text: { fr: '« Ô Allah, épargne-moi l\'étude »', ar: 'اللهم أغنني عن الدراسة', en: '"O Allah, spare me study"' } },
      { id: 'd', text: { fr: '« Ô Allah, donne-moi tous les livres »', ar: 'اللهم أعطني كل الكتب', en: '"O Allah, give me all the books"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et dis : «O mon Seigneur, accroît mes connaissances!» » [Ta-Ha : 114].',
      ar: '﴿ وَقُلْ رَبِّ زِدْنِي عِلْمًا ﴾ [طه: 114].',
      en: '"And say, \'My Lord, increase me in knowledge.\'" [Ta-Ha : 114].',
    },
    reference: {
      courseSlug: 'invocations-situations-vie',
      lessonId: 'adia-010',
    },
    points: 10,
    tags: ['adia', 'science'],
  },
  {
    id: 'adia3-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Avant l\'union conjugale, le Prophète ﷺ a enseigné de dire : « Au nom d\'Allah ; ô Allah, éloigne de nous le diable et éloigne le diable de ce que Tu nous accordes ».',
      ar: 'علّم النبي ﷺ أن يقال عند إتيان الأهل: بسم الله، اللهم جنبنا الشيطان وجنب الشيطان ما رزقتنا.',
      en: 'Before marital relations, the Prophet ﷺ taught to say: "In the name of Allah; O Allah, keep the devil away from us and keep the devil away from what You grant us".',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. « Si l\'un de vous, en allant vers son épouse, disait : Au nom d\'Allah ; ô Allah, éloigne de nous le diable et éloigne le diable de ce que Tu nous accordes, puis qu\'un enfant leur soit destiné, le diable ne lui nuirait pas » (al-Bukhārī 141, Muslim 1434).',
      ar: 'صحيح: « لَوْ أَنَّ أَحَدَكُمْ إِذَا أَتَى أَهْلَهُ قَالَ بِسْمِ اللَّهِ اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا » (البخاري 141، مسلم 1434).',
      en: 'True. "If one of you, when going to his wife, said: In the name of Allah; O Allah, keep the devil away from us and keep the devil away from what You grant us, and a child is decreed for them, the devil would not harm it" (al-Bukhārī 141, Muslim 1434).',
    },
    reference: {
      courseSlug: 'invocations-situations-vie',
      lessonId: 'adia-012',
    },
    points: 10,
    tags: ['adia', 'famille', 'union'],
  },
  {
    id: 'adia3-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que disait le Prophète ﷺ en visitant un malade ?',
      ar: 'ماذا كان النبي ﷺ يقول إذا أتى مريضا؟',
      en: 'What did the Prophet ﷺ say when visiting a sick person?',
    },
    options: [
      { id: 'a', text: { fr: '« Ce n\'est rien, tu guériras demain »', ar: 'لا بأس، تشفى غدا', en: '"It is nothing, you will recover tomorrow"' } },
      { id: 'b', text: { fr: '« Patiente, c\'est ton destin »', ar: 'اصبر فهذا قدرك', en: '"Be patient, it is your fate"' } },
      { id: 'c', text: { fr: 'Il gardait le silence', ar: 'كان يسكت', en: 'He remained silent' } },
      { id: 'd', text: { fr: '« Ôte le mal, Seigneur des gens, guéris : Tu es Celui qui guérit, il n\'y a de guérison que la Tienne… »', ar: 'أذهب الباس رب الناس، اشف وأنت الشافي لا شفاء إلا شفاؤك...', en: '"Remove the harm, Lord of mankind, and heal: You are the Healer, there is no healing but Yours…"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Ôte le mal, Seigneur des gens ; guéris, Tu es Celui qui guérit ; il n\'y a de guérison que la Tienne, une guérison qui ne laisse aucune maladie » (al-Bukhārī 5675, Muslim 2191).',
      ar: 'كان إذا أتى مريضا قال: « أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي لاَ شِفَاءَ إِلاَّ شِفَاؤُكَ » (البخاري 5675، مسلم 2191).',
      en: '"Remove the harm, Lord of mankind; heal, You are the Healer; there is no healing but Yours, a healing that leaves no illness" (al-Bukhārī 5675, Muslim 2191).',
    },
    reference: {
      courseSlug: 'invocations-situations-vie',
      lessonId: 'adia-011',
    },
    points: 10,
    tags: ['adia', 'malade'],
  },
  // --- Questions Moyennes (4) ---
  {
    id: 'adia3-q005',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qui a dit « Ḥasbunā llāhu wa ni\'ma l-wakīl » (Allah nous suffit, Il est notre meilleur garant), d\'après Ibn \'Abbās ?',
      ar: 'من قال « حسبنا الله ونعم الوكيل » بحسب ابن عباس؟',
      en: 'Who said "Ḥasbunā llāhu wa ni\'ma l-wakīl" (Allah is sufficient for us, the best Disposer of affairs), according to Ibn \'Abbās?',
    },
    options: [
      { id: 'a', text: { fr: 'Seulement les anges à Badr', ar: 'الملائكة يوم بدر فقط', en: 'Only the angels at Badr' } },
      { id: 'b', text: { fr: 'Ibrāhīm quand il fut jeté dans le feu, et Muḥammad ﷺ quand on lui dit que les gens s\'étaient rassemblés contre eux', ar: 'إبراهيم حين ألقي في النار، ومحمد ﷺ حين قيل له إن الناس قد جمعوا لكم', en: 'Abraham when he was thrown into the fire, and Muḥammad ﷺ when told that the people had gathered against them' } },
      { id: 'c', text: { fr: 'Moïse devant Pharaon', ar: 'موسى أمام فرعون', en: 'Moses before Pharaoh' } },
      { id: 'd', text: { fr: 'Nūḥ dans l\'arche', ar: 'نوح في السفينة', en: 'Noah in the ark' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Allah nous suffit ; Il est notre meilleur garant » : Ibrāhīm la dit quand il fut jeté dans le feu, et Muḥammad ﷺ la dit quand on lui annonça que les gens s\'étaient rassemblés contre eux (al-Bukhārī 4563) ; « cela accrut leur foi » [Al \'Imran : 173].',
      ar: 'قال ابن عباس: ﴿ حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ ﴾ قالها إبراهيم عليه السلام حين ألقي في النار، وقالها محمد ﷺ حين قالوا ﴿ إِنَّ النَّاسَ قَدْ جَمَعُوا لَكُمْ ﴾ (البخاري 4563؛ آل عمران: 173).',
      en: '"Sufficient for us is Allah, and [He is] the best Disposer of affairs": Abraham said it when thrown into the fire, and Muḥammad ﷺ said it when told the people had gathered against them (al-Bukhārī 4563); "it [merely] increased them in faith" [Al \'Imran : 173].',
    },
    reference: {
      courseSlug: 'invocations-situations-vie',
      lessonId: 'adia-009',
    },
    points: 15,
    tags: ['adia', 'detresse', 'tawakkul'],
  },
  {
    id: 'adia3-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelle invocation le Prophète ﷺ disait-il dans l\'angoisse (al-karb) ?',
      ar: 'بم كان النبي ﷺ يدعو عند الكرب؟',
      en: 'What invocation did the Prophet ﷺ say in distress (al-karb)?',
    },
    options: [
      { id: 'a', text: { fr: '« Lā ilāha illā llāhu l-\'aẓīmu l-ḥalīm, lā ilāha illā llāhu rabbu l-\'arshi l-\'aẓīm… »', ar: 'لا إله إلا الله العظيم الحليم، لا إله إلا الله رب العرش العظيم...', en: '"Lā ilāha illā llāhu l-\'aẓīmu l-ḥalīm, lā ilāha illā llāhu rabbu l-\'arshi l-\'aẓīm…"' } },
      { id: 'b', text: { fr: '« Inna lillāh »', ar: 'إنا لله', en: '"Inna lillāh"' } },
      { id: 'c', text: { fr: '« Āmīn » trois fois', ar: 'آمين ثلاثا', en: '"Āmīn" three times' } },
      { id: 'd', text: { fr: 'La sourate al-Kawthar', ar: 'سورة الكوثر', en: 'Sūrat al-Kawthar' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Il disait dans l\'angoisse : « Il n\'y a de divinité qu\'Allah, l\'Immense, le Longanime ; il n\'y a de divinité qu\'Allah, Seigneur du Trône immense ; il n\'y a de divinité qu\'Allah, Seigneur des cieux, Seigneur de la terre et Seigneur du noble Trône » (al-Bukhārī 6345, Muslim 2730).',
      ar: 'كان يدعو عند الكرب: « لاَ إِلَهَ إِلاَّ اللَّهُ الْعَظِيمُ الْحَلِيمُ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ » (البخاري 6345، مسلم 2730).',
      en: 'In distress he would say: "There is no god but Allah, the Mighty, the Forbearing; there is no god but Allah, Lord of the mighty Throne; there is no god but Allah, Lord of the heavens, Lord of the earth and Lord of the noble Throne" (al-Bukhārī 6345, Muslim 2730).',
    },
    reference: {
      courseSlug: 'invocations-situations-vie',
      lessonId: 'adia-009',
    },
    points: 15,
    tags: ['adia', 'karb'],
  },
  {
    id: 'adia3-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: '« Allāhumma innī as\'aluka l-hudā wa t-tuqā wa l-\'afāfa wa l-ghinā. » Que demande-t-on dans cette invocation ?',
      ar: '« اللهم إني أسألك الهدى والتقى والعفاف والغنى »: ماذا يسأل الداعي فيها؟',
      en: '"Allāhumma innī as\'aluka l-hudā wa t-tuqā wa l-\'afāfa wa l-ghinā." What is asked in this invocation?',
    },
    options: [
      { id: 'a', text: { fr: 'La santé, la beauté, la force et la richesse', ar: 'الصحة والجمال والقوة والمال', en: 'Health, beauty, strength and wealth' } },
      { id: 'b', text: { fr: 'Une longue vie et beaucoup d\'enfants', ar: 'طول العمر وكثرة الولد', en: 'A long life and many children' } },
      { id: 'c', text: { fr: 'La guidance, la piété, la chasteté et la suffisance', ar: 'الهدى والتقى والعفاف والغنى', en: 'Guidance, piety, chastity and self-sufficiency' } },
      { id: 'd', text: { fr: 'Le pouvoir et la victoire', ar: 'السلطان والنصر', en: 'Power and victory' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Ô Allah, je Te demande la guidance, la piété, la chasteté et la suffisance » (Muslim 2721).',
      ar: 'كان النبي ﷺ يقول: « اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى » (مسلم 2721).',
      en: '"O Allah, I ask You for guidance, piety, chastity and self-sufficiency" (Muslim 2721).',
    },
    reference: {
      courseSlug: 'invocations-situations-vie',
      lessonId: 'adia-010',
    },
    points: 15,
    tags: ['adia', 'science', 'guidance'],
  },
  {
    id: 'adia3-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelle invocation d\'Ibrāhīm pour ses parents et les croyants le Coran rapporte-t-il ?',
      ar: 'ما دعاء إبراهيم لوالديه وللمؤمنين الذي حكاه القرآن؟',
      en: 'Which invocation of Abraham for his parents and the believers does the Quran report?',
    },
    options: [
      { id: 'a', text: { fr: '« Ô notre Seigneur ! pardonne-moi, ainsi qu\'à mes père et mère et aux croyants, le jour de la reddition des comptes »', ar: 'ربنا اغفر لي ولوالدي وللمؤمنين يوم يقوم الحساب', en: '"Our Lord, forgive me and my parents and the believers the Day the account is established"' } },
      { id: 'b', text: { fr: '« Seigneur, rends-les riches »', ar: 'رب أغنهما', en: '"Lord, make them rich"' } },
      { id: 'c', text: { fr: '« Seigneur, fais-les vivre mille ans »', ar: 'رب أطل عمرهما ألف سنة', en: '"Lord, let them live a thousand years"' } },
      { id: 'd', text: { fr: 'Aucune : il ne pria pas pour eux', ar: 'لم يدع لهما', en: 'None: he did not pray for them' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« O notre Seigneur! pardonne-moi, ainsi qu\'à mes père et mère et aux croyants, le jour de la reddition des comptes » [Ibrahim : 41].',
      ar: '﴿ رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ ﴾ [إبراهيم: 41].',
      en: '"Our Lord, forgive me and my parents and the believers the Day the account is established" [Ibrahim : 41].',
    },
    reference: {
      courseSlug: 'invocations-situations-vie',
      lessonId: 'adia-012',
    },
    points: 15,
    tags: ['adia', 'parents', 'ibrahim'],
  },
  // --- Questions Difficiles (2) ---
  {
    id: 'adia3-q009',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Contre quoi le Prophète ﷺ cherchait-il refuge dans cette invocation : « Allāhumma innī a\'ūdhu bika min \'ilmin lā yanfa\'… » ?',
      ar: 'من أي شيء كان النبي ﷺ يستعيذ في دعاء: اللهم إني أعوذ بك من علم لا ينفع...؟',
      en: 'From what did the Prophet ﷺ seek refuge in this invocation: "Allāhumma innī a\'ūdhu bika min \'ilmin lā yanfa\'…"?',
    },
    options: [
      { id: 'a', text: { fr: 'Des voyages, des marchés, du froid et de la faim', ar: 'من السفر والأسواق والبرد والجوع', en: 'From journeys, markets, cold and hunger' } },
      { id: 'b', text: { fr: 'D\'une science qui ne profite pas, d\'un cœur qui ne s\'humilie pas, d\'une âme qui ne se rassasie pas et d\'une invocation qui n\'est pas exaucée', ar: 'من علم لا ينفع، ومن قلب لا يخشع، ومن نفس لا تشبع، ومن دعوة لا يستجاب لها', en: 'From knowledge that does not benefit, a heart that is not humble, a soul that is never satisfied and a supplication that is not answered' } },
      { id: 'c', text: { fr: 'Des livres, des maîtres, des écoles et des examens', ar: 'من الكتب والشيوخ والمدارس والامتحانات', en: 'From books, teachers, schools and exams' } },
      { id: 'd', text: { fr: 'Des questions trop nombreuses', ar: 'من كثرة السؤال', en: 'From too many questions' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Ô Allah, je cherche refuge auprès de Toi contre une science qui ne profite pas, un cœur qui ne s\'humilie pas, une âme qui ne se rassasie pas, et une invocation qui n\'est pas exaucée » (Muslim 2722).',
      ar: 'كان يقول: « اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لاَ يَنْفَعُ وَمِنْ قَلْبٍ لاَ يَخْشَعُ وَمِنْ نَفْسٍ لاَ تَشْبَعُ » (مسلم 2722).',
      en: '"O Allah, I seek refuge with You from knowledge that does not benefit, a heart that is not humble, a soul that is never satisfied, and a supplication that is not answered" (Muslim 2722).',
    },
    reference: {
      courseSlug: 'invocations-situations-vie',
      lessonId: 'adia-010',
    },
    points: 20,
    tags: ['adia', 'science', 'isti-adha'],
  },
  {
    id: 'adia3-q010',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Par quelles paroles le Prophète ﷺ mettait-il al-Ḥasan et al-Ḥusayn sous la protection d\'Allah ?',
      ar: 'بم كان النبي ﷺ يعوّذ الحسن والحسين؟',
      en: 'With which words did the Prophet ﷺ place al-Ḥasan and al-Ḥusayn under Allah\'s protection?',
    },
    options: [
      { id: 'a', text: { fr: 'Il leur accrochait une amulette', ar: 'كان يعلّق عليهما تميمة', en: 'He hung an amulet on them' } },
      { id: 'b', text: { fr: 'Il récitait la sourate Yā-Sīn sur de l\'eau', ar: 'كان يقرأ يس على الماء', en: 'He recited Sūrat Yā-Sīn over water' } },
      { id: 'c', text: { fr: '« Je vous place sous la protection des paroles parfaites d\'Allah, contre tout diable, toute bête nuisible et tout œil malveillant »', ar: 'أعيذكما بكلمات الله التامة من كل شيطان وهامة ومن كل عين لامة', en: '"I seek protection for you both in the perfect words of Allah from every devil, every harmful creature and every evil eye"' } },
      { id: 'd', text: { fr: 'Il ne faisait rien de particulier', ar: 'لم يفعل شيئا خاصا', en: 'He did nothing in particular' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Il disait : « Je vous place sous la protection des paroles parfaites d\'Allah, contre tout diable, toute bête nuisible et tout œil malveillant », et ajoutait que leur père Ibrāhīm protégeait ainsi Ismā\'īl et Isḥāq (al-Bukhārī 3371).',
      ar: 'كان يعوّذهما: « أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لاَمَّةٍ » (البخاري 3371).',
      en: 'He used to say: "I seek protection for you both in the perfect words of Allah, from every devil, every harmful creature and every evil eye", adding that their father Abraham protected Ishmael and Isaac in this way (al-Bukhārī 3371).',
    },
    reference: {
      courseSlug: 'invocations-situations-vie',
      lessonId: 'adia-012',
    },
    points: 20,
    tags: ['adia', 'enfants', 'protection'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizAdiaSituationsVie: Quiz = {
  id: 'quiz-invocations-situations-vie',
  type: 'module',
  courseSlug: 'invocations-situations-vie',
  level: 'beginner',
  title: {
    fr: 'Quiz : Les Invocations des Situations de la Vie',
    ar: 'اختبار: أدعية مواقف الحياة',
    en: 'Quiz: Invocations for Life Situations',
  },
  description: {
    fr: 'Testez vos connaissances sur les invocations de la détresse, de la science, de la maladie et de la famille.',
    ar: 'اختبر معلوماتك عن أدعية الكرب والعلم والمرض والأسرة.',
    en: 'Test your knowledge of the invocations for distress, knowledge, illness and family.',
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

export default quizAdiaSituationsVie;
