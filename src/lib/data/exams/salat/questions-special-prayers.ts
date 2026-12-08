/**
 * Questions - Prières Spéciales (الصلوات الخاصة)
 * 
 * Couvre :
 * - Prière du Vendredi (صلاة الجمعة) : 5 questions
 * - Prière funéraire (صلاة الجنازة) : 5 questions
 * - Prières des fêtes (صلاة العيدين) : 4 questions
 * - Prière de l'éclipse (صلاة الكسوف) : 3 questions
 * - Prière pour la pluie (صلاة الاستسقاء) : 2 questions
 * - Prière du voyageur (صلاة المسافر) : 5 questions
 * - Prière du malade (صلاة المريض) : 3 questions
 * - Tarawih et prières de nuit : 3 questions
 * 
 * Total : 30 questions
 */

import { ExamQuestion } from '../types';

// ============================================
// PRIÈRE DU VENDREDI (صلاة الجمعة)
// ============================================

export const jumuaQuestions: ExamQuestion[] = [
  {
    id: 'salat-juma-001',
    question: {
      fr: 'Que dit le Prophète ﷺ de ceux qui délaissent la prière du vendredi ?',
      ar: 'ماذا قال النبي ﷺ في الذين يتركون الجمعة؟',
      en: 'What did the Prophet ﷺ say about those who abandon the Friday prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Que ce n\'est pas grave', ar: 'لا بأس', en: 'That it is not serious' } },
      { id: 'b', text: { fr: 'Qu\'ils cesseront, ou Allah scellera leurs cœurs et ils seront des insouciants', ar: 'لينتهين أقوام عن ودعهم الجمعات أو ليختمن الله على قلوبهم ثم ليكونن من الغافلين', en: 'That they will stop, or Allah will seal their hearts and they will be among the heedless' } },
      { id: 'c', text: { fr: 'Qu\'ils prient le Dhuhr à la place sans conséquence', ar: 'يصلون الظهر بلا تبعة', en: 'That they pray Dhuhr instead without consequence' } },
      { id: 'd', text: { fr: 'Qu\'ils doivent jeûner', ar: 'يصومون', en: 'That they must fast' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Que des gens cessent de délaisser les prières du vendredi, ou Allah scellera leurs cœurs, puis ils seront parmi les insouciants » (Muslim 865). « Ô vous qui avez cru ! Quand on appelle à la Salât du jour du Vendredi, accourez à l\'invocation d\'Allah » [Al-Jumu\'a : 9].',
      ar: 'قال النبي ﷺ: لينتهين أقوام عن ودعهم الجمعات أو ليختمن الله على قلوبهم ثم ليكونن من الغافلين (مسلم 865).',
      en: '"Let people stop neglecting the Friday prayers, or Allah will seal their hearts, then they will be among the heedless" (Muslim 865). "O you who have believed, when [the adhan] is called for the prayer on the day of Jumu\'ah [Friday], then proceed to the remembrance of Allah" [Al-Jumu\'a : 9].',
    },
    points: 3,
    difficulty: 'medium',
    category: 'juma',
  },
  {
    id: 'salat-juma-002',
    question: {
      fr: 'Combien de rakaat compte la prière du vendredi ?',
      ar: 'كم عدد ركعات صلاة الجمعة؟',
      en: 'How many rakaat does the Friday prayer have?',
    },
    options: [
      { id: 'a', text: { fr: '2 rakaat', ar: 'ركعتان', en: '2 rakaat' } },
      { id: 'b', text: { fr: '4 rakaat comme Dhuhr', ar: '4 ركعات كالظهر', en: '4 rakaat like Dhuhr' } },
      { id: 'c', text: { fr: '3 rakaat', ar: '3 ركعات', en: '3 rakaat' } },
      { id: 'd', text: { fr: '1 rakat avec un long sujud', ar: 'ركعة واحدة بسجود طويل', en: '1 rakat with long sujud' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Deux rak\'at, une sourate dans la première et une autre dans la seconde (Muslim 877) ; elles sont précédées de deux prêches, entre lesquels le Prophète ﷺ s\'asseyait (al-Bukhārī 928).',
      ar: 'ركعتان، يقرأ في الأولى سورة وفي الثانية أخرى (مسلم 877)، يسبقهما خطبتان يجلس بينهما (البخاري 928).',
      en: 'Two rak\'as, one sūra in the first and another in the second (Muslim 877); they are preceded by two sermons, between which the Prophet ﷺ sat (al-Bukhārī 928).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'juma',
  },
  {
    id: 'salat-juma-003',
    question: {
      fr: 'Comment le Prophète ﷺ faisait-il le prêche du vendredi ?',
      ar: 'كيف كان النبي ﷺ يخطب يوم الجمعة؟',
      en: 'How did the Prophet ﷺ deliver the Friday sermon?',
    },
    options: [
      { id: 'a', text: { fr: 'Assis du début à la fin', ar: 'جالسا من أوله إلى آخره', en: 'Seated from beginning to end' } },
      { id: 'b', text: { fr: 'Un seul prêche, très long', ar: 'خطبة واحدة طويلة', en: 'A single very long sermon' } },
      { id: 'c', text: { fr: 'Sans prêche', ar: 'بلا خطبة', en: 'Without a sermon' } },
      { id: 'd', text: { fr: 'Deux prêches, debout, avec une assise entre les deux', ar: 'خطبتين قائما يجلس بينهما', en: 'Two sermons, standing, with a sitting between them' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Le Prophète ﷺ faisait deux prêches et s\'asseyait entre les deux » (al-Bukhārī 928) ; il prêchait debout, puis s\'asseyait, puis se relevait (al-Bukhārī 920, Muslim 861).',
      ar: 'كان النبي ﷺ يخطب خطبتين يقعد بينهما (البخاري 928)، ويخطب قائما ثم يقعد ثم يقوم (البخاري 920، مسلم 861).',
      en: '"The Prophet ﷺ gave two sermons and sat between them" (al-Bukhārī 928); he preached standing, then sat, then rose again (al-Bukhārī 920, Muslim 861).',
    },
    points: 4,
    difficulty: 'hard',
    category: 'juma',
  },
  {
    id: 'salat-juma-004',
    question: {
      fr: 'Que doit faire celui qui arrive pendant la khutbah du vendredi ?',
      ar: 'ماذا يفعل من دخل أثناء خطبة الجمعة؟',
      en: 'What should one do when arriving during the Friday khutbah?',
    },
    options: [
      { id: 'a', text: { fr: 'S\'asseoir directement et écouter', ar: 'يجلس مباشرة ويستمع', en: 'Sit directly and listen' } },
      { id: 'b', text: { fr: 'Saluer les gens autour de lui', ar: 'يسلم على من حوله', en: 'Greet people around him' } },
      { id: 'c', text: { fr: 'Attendre dehors que la khutbah finisse', ar: 'ينتظر خارجاً حتى تنتهي الخطبة', en: 'Wait outside until khutbah ends' } },
      { id: 'd', text: { fr: 'Prier deux rakaat légères (tahiyyat al-masjid) puis s\'asseoir', ar: 'يصلي ركعتين خفيفتين (تحية المسجد) ثم يجلس', en: 'Pray two light rakaat (tahiyyat al-masjid) then sit' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Ô Sulayk, lève-toi, prie deux rak\'at et fais-les courtes » ; puis : quand l\'un de vous vient le vendredi pendant que l\'imam prêche, qu\'il prie deux rak\'at courtes (Muslim 875).',
      ar: 'قال النبي ﷺ: « يَا سُلَيْكُ قُمْ فَارْكَعْ رَكْعَتَيْنِ وَتَجَوَّزْ فِيهِمَا » (مسلم 875).',
      en: '"O Sulayk, get up, pray two rak\'as and keep them short"; then: when one of you comes on Friday while the imam is preaching, let him pray two short rak\'as (Muslim 875).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'juma',
  },
  {
    id: 'salat-juma-005',
    question: {
      fr: 'Quelle est la règle concernant le fait de parler pendant la khutbah ?',
      ar: 'ما حكم الكلام أثناء الخطبة؟',
      en: 'What is the ruling on speaking during the khutbah?',
    },
    options: [
      { id: 'a', text: { fr: 'Permis à voix basse', ar: 'جائز بصوت منخفض', en: 'Allowed in a low voice' } },
      { id: 'b', text: { fr: 'On écoute en silence : dire « Tais-toi » à son voisin, c\'est déjà parler pour rien', ar: 'يستمع ويُنصت: ومن قال لصاحبه أنصت فقد لغا', en: 'One listens in silence: telling one\'s neighbour "Be quiet" is already idle speech' } },
      { id: 'c', text: { fr: 'Makruh seulement', ar: 'مكروه فقط', en: 'Only makruh' } },
      { id: 'd', text: { fr: 'Permis si c\'est pour commander le bien', ar: 'جائز إذا كان للأمر بالمعروف', en: 'Allowed if for enjoining good' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Si tu dis à ton compagnon, le vendredi, « Tais-toi » pendant que l\'imam prêche, tu as parlé pour rien » (al-Bukhārī 934). Sous \'Umar, plus personne ne parlait quand il se levait pour prêcher (Al-Muwaṭṭa\', livre du vendredi).',
      ar: 'قال النبي ﷺ: « إِذَا قُلْتَ لِصَاحِبِكَ يَوْمَ الْجُمُعَةِ أَنْصِتْ وَالإِمَامُ يَخْطُبُ فَقَدْ لَغَوْتَ » (البخاري 934).',
      en: '"If you say to your companion on Friday \'Be quiet\' while the imam is preaching, you have spoken idly" (al-Bukhārī 934). Under \'Umar, no one spoke once he rose to preach (Al-Muwaṭṭa\', book of Friday).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'juma',
  },
];

// ============================================
// PRIÈRE FUNÉRAIRE (صلاة الجنازة)
// ============================================

export const janazaQuestions: ExamQuestion[] = [
  {
    id: 'salat-janaza-001',
    question: {
      fr: 'Quelle récompense a celui qui assiste à la prière funéraire, et celui qui reste jusqu\'à l\'enterrement ?',
      ar: 'ما أجر من شهد الصلاة على الجنازة، ومن شهدها حتى تدفن؟',
      en: 'What reward has one who attends the funeral prayer, and one who stays until the burial?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucune récompense particulière', ar: 'لا أجر خاص', en: 'No particular reward' } },
      { id: 'b', text: { fr: 'Un qīrāṭ pour la prière, deux qīrāṭ jusqu\'à l\'enterrement, chacun comme une immense montagne', ar: 'قيراط لمن صلى، وقيراطان لمن شهد حتى تدفن، مثل الجبلين العظيمين', en: 'One qīrāṭ for the prayer, two qīrāṭs until the burial, each like a huge mountain' } },
      { id: 'c', text: { fr: 'Le pardon de toute sa vie', ar: 'مغفرة العمر كله', en: 'Forgiveness for his whole life' } },
      { id: 'd', text: { fr: 'Une récompense seulement pour la famille', ar: 'الأجر للأهل فقط', en: 'A reward only for the family' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Celui qui assiste au défunt jusqu\'à ce qu\'on prie sur lui a un qīrāṭ ; et celui qui y assiste jusqu\'à ce qu\'il soit enterré a deux qīrāṭ. » — « Que sont les deux qīrāṭ ? » — « Comme deux immenses montagnes » (al-Bukhārī 1325, Muslim 945).',
      ar: 'قال النبي ﷺ: « مَنْ شَهِدَ الْجَنَازَةَ حَتَّى يُصَلِّيَ فَلَهُ قِيرَاطٌ، وَمَنْ شَهِدَ حَتَّى تُدْفَنَ كَانَ لَهُ قِيرَاطَانِ »، قيل: وما القيراطان؟ قال: « مِثْلُ الْجَبَلَيْنِ الْعَظِيمَيْنِ » (البخاري 1325، مسلم 945).',
      en: '"Whoever attends the deceased until the prayer is offered has one qīrāṭ; and whoever attends until he is buried has two qīrāṭs." — "What are the two qīrāṭs?" — "Like two huge mountains" (al-Bukhārī 1325, Muslim 945).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'janaza',
  },
  {
    id: 'salat-janaza-002',
    question: {
      fr: 'Combien de takbirat y a-t-il dans la prière funéraire ?',
      ar: 'كم عدد التكبيرات في صلاة الجنازة؟',
      en: 'How many takbirat are there in the funeral prayer?',
    },
    options: [
      { id: 'a', text: { fr: '2 takbirat', ar: 'تكبيرتان', en: '2 takbirat' } },
      { id: 'b', text: { fr: '3 takbirat', ar: '3 تكبيرات', en: '3 takbirat' } },
      { id: 'c', text: { fr: '4 takbīr : on loue Allah, on prie sur le Prophète ﷺ, puis on invoque pour le défunt', ar: 'أربع تكبيرات: يحمد الله ويصلي على النبي ﷺ ثم يدعو للميت', en: '4 takbīrs: one praises Allah, prays on the Prophet ﷺ, then supplicates for the deceased' } },
      { id: 'd', text: { fr: '5 takbirat', ar: '5 تكبيرات', en: '5 takbirat' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Il annonça la mort d\'an-Najāshī, sortit à l\'esplanade et dit quatre takbīr (al-Bukhārī 1245 ; Al-Muwaṭṭa\' 16, 14). Abū Hurayra : après le takbīr, il louait Allah, priait sur Son Prophète, puis invoquait pour le défunt (Al-Muwaṭṭa\', livre des funérailles) ; Ibn \'Umar n\'y récitait pas (Al-Muwaṭṭa\' 16, 19).',
      ar: 'نعى النبي ﷺ النجاشي فخرج إلى المصلى « فَصَفَّ بِهِمْ وَكَبَّرَ أَرْبَعًا » (البخاري 1245؛ الموطأ 16، 14)، وكان أبو هريرة يكبر ويحمد الله ويصلي على نبيه ثم يدعو للميت (الموطأ، كتاب الجنائز)، وكان ابن عمر لا يقرأ في الصلاة على الجنازة (الموطأ 16، 19).',
      en: 'He announced the death of an-Najāshī, went to the prayer ground and said four takbīrs (al-Bukhārī 1245; Al-Muwaṭṭa\' 16, 14). Abū Hurayra: after the takbīr he praised Allah, prayed on His Prophet, then supplicated for the deceased (Al-Muwaṭṭa\', book of funerals); Ibn \'Umar did not recite in it (Al-Muwaṭṭa\' 16, 19).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'janaza',
  },
  {
    id: 'salat-janaza-003',
    question: {
      fr: 'La prière funéraire contient-elle du ruku\' et du sujud ?',
      ar: 'هل تتضمن صلاة الجنازة ركوعاً وسجوداً؟',
      en: 'Does the funeral prayer include ruku\' and sujud?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, elle se fait entièrement debout', ar: 'لا، تُؤدى قياماً بالكامل', en: 'No, it is performed entirely standing' } },
      { id: 'b', text: { fr: 'Oui, comme toute prière', ar: 'نعم، كأي صلاة', en: 'Yes, like any prayer' } },
      { id: 'c', text: { fr: 'Seulement le ruku\'', ar: 'الركوع فقط', en: 'Only ruku\'' } },
      { id: 'd', text: { fr: 'Seulement le sujud', ar: 'السجود فقط', en: 'Only sujud' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Elle se compose de quatre takbīr debout, d\'invocations et d\'un salut, sans inclinaison ni prosternation (al-Bukhārī 1245) ; Ibn \'Umar saluait de façon que ses voisins l\'entendent (Al-Muwaṭṭa\' 16, 25) et ne priait sur un défunt qu\'en état de pureté (16, 26).',
      ar: 'هي أربع تكبيرات قياما ودعاء وسلام، بلا ركوع ولا سجود (البخاري 1245)، وكان ابن عمر يسلم حتى يُسمع من يليه (الموطأ 16، 25).',
      en: 'It consists of four takbīrs standing, supplications and a salām, without bowing or prostration (al-Bukhārī 1245); Ibn \'Umar gave the salām so his neighbours could hear (Al-Muwaṭṭa\' 16, 25) and prayed over a deceased only in a state of purity (16, 26).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'janaza',
  },
  {
    id: 'salat-janaza-004',
    question: {
      fr: 'Où le Prophète ﷺ se tint-il pour prier sur une femme morte en couches ?',
      ar: 'أين قام النبي ﷺ حين صلى على امرأة ماتت في نفاسها؟',
      en: 'Where did the Prophet ﷺ stand to pray over a woman who died in childbirth?',
    },
    options: [
      { id: 'a', text: { fr: 'À ses pieds', ar: 'عند رجليها', en: 'At her feet' } },
      { id: 'b', text: { fr: 'À sa tête', ar: 'عند رأسها', en: 'At her head' } },
      { id: 'c', text: { fr: 'Derrière les gens', ar: 'خلف الناس', en: 'Behind the people' } },
      { id: 'd', text: { fr: 'À son milieu', ar: 'وسطها', en: 'At her middle' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Samura ibn Jundab : « J\'ai prié derrière le Prophète ﷺ sur une femme morte en couches : il se tint à son milieu » (al-Bukhārī 1332).',
      ar: 'قال سمرة بن جندب: صليت وراء النبي ﷺ على امرأة ماتت في نفاسها فقام عليها وسطها (البخاري 1332).',
      en: 'Samura ibn Jundab: "I prayed behind the Prophet ﷺ over a woman who died in childbirth: he stood at her middle" (al-Bukhārī 1332).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'janaza',
  },
  {
    id: 'salat-janaza-005',
    question: {
      fr: 'Peut-on prier la salat al-janaza sur un absent (salat al-gha\'ib) ?',
      ar: 'هل يجوز الصلاة على الغائب؟',
      en: 'Can one pray funeral prayer for an absent person (salat al-gha\'ib)?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, ce n\'est pas permis', ar: 'لا، غير جائز', en: 'No, it is not permitted' } },
      { id: 'b', text: { fr: 'Oui, c\'est permis selon plusieurs savants, comme le fit le Prophète pour le Négus', ar: 'نعم، جائز عند كثير من العلماء، كما فعل النبي للنجاشي', en: 'Yes, permitted according to many scholars, as the Prophet did for the Negus' } },
      { id: 'c', text: { fr: 'Seulement pour les prophètes', ar: 'للأنبياء فقط', en: 'Only for prophets' } },
      { id: 'd', text: { fr: 'Seulement pour les savants', ar: 'للعلماء فقط', en: 'Only for scholars' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Prophète ﷺ annonça la mort d\'an-Najāshī le jour même où il mourut en Abyssinie, sortit à l\'esplanade, aligna les gens et dit quatre takbīr (al-Bukhārī 1245).',
      ar: 'نعى النبي ﷺ النجاشي في اليوم الذي مات فيه، « خَرَجَ إِلَى الْمُصَلَّى، فَصَفَّ بِهِمْ وَكَبَّرَ أَرْبَعًا » (البخاري 1245).',
      en: 'The Prophet ﷺ announced the death of an-Najāshī on the very day he died in Abyssinia, went to the prayer ground, lined up the people and said four takbīrs (al-Bukhārī 1245).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'janaza',
  },
];

// ============================================
// PRIÈRES DES FÊTES (صلاة العيدين)
// ============================================

export const eidQuestions: ExamQuestion[] = [
  {
    id: 'salat-eid-001',
    question: {
      fr: 'Combien de takbirat supplémentaires y a-t-il dans chaque rakat de la prière de l\'Aïd ?',
      ar: 'كم عدد التكبيرات الزائدة في كل ركعة من صلاة العيد؟',
      en: 'How many extra takbirat are there in each rakat of Eid prayer?',
    },
    options: [
      { id: 'a', text: { fr: '7 dans la première rak\'a avant la récitation, 5 dans la seconde avant la récitation', ar: 'سبع في الأولى قبل القراءة، وخمس في الثانية قبل القراءة', en: '7 in the first rak\'a before recitation, 5 in the second before recitation' } },
      { id: 'b', text: { fr: '3 dans la première, 3 dans la deuxième', ar: '3 في الأولى، 3 في الثانية', en: '3 in the first, 3 in the second' } },
      { id: 'c', text: { fr: '5 dans la première, 7 dans la deuxième', ar: '5 في الأولى، 7 في الثانية', en: '5 in the first, 7 in the second' } },
      { id: 'd', text: { fr: 'Pas de takbirat supplémentaires', ar: 'لا تكبيرات زائدة', en: 'No extra takbirat' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Nāfi\' : « J\'ai assisté au Aḍḥā et au Fitr avec Abū Hurayra : il dit sept takbīr dans la première rak\'a avant la récitation, et cinq dans la seconde avant la récitation. » Mālik : c\'est la pratique chez nous (Al-Muwaṭṭa\', livre des deux fêtes).',
      ar: 'قال نافع: شهدت الأضحى والفطر مع أبي هريرة فكبر في الركعة الأولى سبع تكبيرات قبل القراءة، وفي الآخرة خمس تكبيرات قبل القراءة، وقال مالك: وهو الأمر عندنا (الموطأ، كتاب العيدين).',
      en: 'Nāfi\': "I attended the Aḍḥā and the Fitr with Abū Hurayra: he said seven takbīrs in the first rak\'a before recitation, and five in the second before recitation." Mālik: that is the practice with us (Al-Muwaṭṭa\', book of the two \'Eids).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'eid',
  },
  {
    id: 'salat-eid-002',
    question: {
      fr: 'Que faisait le Prophète ﷺ le matin du Fitr avant de sortir pour la prière ?',
      ar: 'ماذا كان النبي ﷺ يفعل صباح الفطر قبل الخروج إلى الصلاة؟',
      en: 'What did the Prophet ﷺ do on the morning of Fitr before going out to the prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Il mangeait quelques dattes, en nombre impair', ar: 'يأكل تمرات وترا', en: 'He ate a few dates, an odd number' } },
      { id: 'b', text: { fr: 'Il jeûnait jusqu\'à midi', ar: 'يصوم إلى الظهر', en: 'He fasted until noon' } },
      { id: 'c', text: { fr: 'Il priait quatre rak\'at chez lui', ar: 'يصلي أربعا في بيته', en: 'He prayed four rak\'as at home' } },
      { id: 'd', text: { fr: 'Il sacrifiait une bête', ar: 'يذبح', en: 'He sacrificed an animal' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Il ne sortait pas le jour du Fitr avant d\'avoir mangé quelques dattes », en nombre impair (al-Bukhārī 953) ; il revenait par un autre chemin que celui de l\'aller (al-Bukhārī 986).',
      ar: 'قال أنس: « كَانَ رَسُولُ اللَّهِ ﷺ لاَ يَغْدُو يَوْمَ الْفِطْرِ حَتَّى يَأْكُلَ تَمَرَاتٍ » (البخاري 953)، وكان يخالف الطريق (البخاري 986).',
      en: '"He would not go out on the day of Fitr until he had eaten some dates", an odd number (al-Bukhārī 953); he returned by a different route (al-Bukhārī 986).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'eid',
  },
  {
    id: 'salat-eid-003',
    question: {
      fr: 'La khutbah de l\'Aïd est-elle avant ou après la prière ?',
      ar: 'هل خطبة العيد قبل الصلاة أم بعدها؟',
      en: 'Is the Eid khutbah before or after the prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Avant la prière comme le vendredi', ar: 'قبل الصلاة كالجمعة', en: 'Before prayer like Friday' } },
      { id: 'b', text: { fr: 'Après la prière', ar: 'بعد الصلاة', en: 'After the prayer' } },
      { id: 'c', text: { fr: 'Il n\'y a pas de khutbah', ar: 'لا توجد خطبة', en: 'There is no khutbah' } },
      { id: 'd', text: { fr: 'Deux khutbah : une avant et une après', ar: 'خطبتان: واحدة قبل وواحدة بعد', en: 'Two khutbah: one before and one after' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Jābir : il commença par la prière avant le prêche, sans adhān ni iqāma (Muslim 885) ; « la première chose par laquelle il commençait était la prière », puis il exhortait les gens (al-Bukhārī 956).',
      ar: 'قال جابر: « فَبَدَأَ بِالصَّلاَةِ قَبْلَ الْخُطْبَةِ بِغَيْرِ أَذَانٍ وَلاَ إِقَامَةٍ » (مسلم 885)، وكان أول ما يبدأ به الصلاة (البخاري 956).',
      en: 'Jābir: he began with the prayer before the sermon, without adhān or iqāma (Muslim 885); "the first thing he began with was the prayer", then he exhorted the people (al-Bukhārī 956).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'eid',
  },
  {
    id: 'salat-eid-004',
    question: {
      fr: 'Que dit Mālik de celui qui arrive après la prière de l\'Aïd ?',
      ar: 'ما قول مالك فيمن فاتته صلاة العيد؟',
      en: 'What does Mālik say about one who arrives after the \'Eid prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Il doit la rattraper obligatoirement le lendemain', ar: 'يقضيها وجوبا من الغد', en: 'He must make it up the next day' } },
      { id: 'b', text: { fr: 'Il prie quatre rak\'at', ar: 'يصلي أربعا', en: 'He prays four rak\'as' } },
      { id: 'c', text: { fr: 'Elle n\'est pas à sa charge ; s\'il la prie à l\'esplanade ou chez lui, Mālik n\'y voit pas de mal, avec sept takbīr puis cinq', ar: 'لا يرى عليه صلاة، فإن صلاها في المصلى أو في بيته فلا بأس، ويكبر سبعا ثم خمسا', en: 'It is not owed by him; if he prays it at the prayer ground or at home, Mālik sees no harm, with seven takbīrs then five' } },
      { id: 'd', text: { fr: 'Il paie une aumône', ar: 'يتصدق', en: 'He gives charity' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Mālik, au sujet de celui qui trouve les gens déjà partis : il ne voit pas de prière à sa charge ; s\'il prie à l\'esplanade ou chez lui, il n\'y voit pas de mal, et il dit sept takbīr dans la première puis cinq dans la seconde (Al-Muwaṭṭa\' 10, 9).',
      ar: 'قال مالك فيمن وجد الناس قد انصرفوا: لا أرى عليه صلاة في المصلى ولا في بيته، وإن صلى فلا بأس، ويكبر سبعا في الأولى وخمسا في الثانية (الموطأ 10، 9).',
      en: 'Mālik, on one who finds the people already gone: he does not see a prayer owed by him; if he prays at the prayer ground or at home, he sees no harm, saying seven takbīrs in the first then five in the second (Al-Muwaṭṭa\' 10, 9).',
    },
    points: 4,
    difficulty: 'hard',
    category: 'eid',
  },
];

// ============================================
// PRIÈRE DE L'ÉCLIPSE (صلاة الكسوف)
// ============================================

export const kusufQuestions: ExamQuestion[] = [
  {
    id: 'salat-kusuf-001',
    question: {
      fr: 'Comment s\'appelle la prière lors d\'une éclipse solaire et lunaire ?',
      ar: 'ما اسم الصلاة عند كسوف الشمس وخسوف القمر؟',
      en: 'What is the name of the prayer during solar and lunar eclipse?',
    },
    options: [
      { id: 'a', text: { fr: 'Salat al-Kusuf (solaire) et Salat al-Khusuf (lunaire)', ar: 'صلاة الكسوف (للشمس) وصلاة الخسوف (للقمر)', en: 'Salat al-Kusuf (solar) and Salat al-Khusuf (lunar)' } },
      { id: 'b', text: { fr: 'Salat al-Ayat', ar: 'صلاة الآيات', en: 'Salat al-Ayat' } },
      { id: 'c', text: { fr: 'Salat al-Khawf', ar: 'صلاة الخوف', en: 'Salat al-Khawf' } },
      { id: 'd', text: { fr: 'Salat al-Hajah', ar: 'صلاة الحاجة', en: 'Salat al-Hajah' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Les deux mots sont employés dans les hadiths pour le soleil : « khasafat ash-shams » (al-Bukhārī 1044) et « kasafat ash-shams » (al-Bukhārī 1051) ; « le soleil et la lune sont deux signes d\'Allah » (al-Bukhārī 1044).',
      ar: 'وردت الكلمتان في الشمس: « خَسَفَتِ الشَّمْسُ » (البخاري 1044) و« كَسَفَتِ الشَّمْسُ » (البخاري 1051).',
      en: 'Both words are used in the hadiths for the sun: "khasafat ash-shams" (al-Bukhārī 1044) and "kasafat ash-shams" (al-Bukhārī 1051); "the sun and the moon are two signs of Allah" (al-Bukhārī 1044).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'kusuf',
  },
  {
    id: 'salat-kusuf-002',
    question: {
      fr: 'Quelle est la particularité de la prière de l\'éclipse ?',
      ar: 'ما الذي يميز صلاة الكسوف؟',
      en: 'What is the particularity of the eclipse prayer?',
    },
    options: [
      { id: 'a', text: { fr: '2 rakaat normales', ar: 'ركعتان عاديتان', en: '2 normal rakaat' } },
      { id: 'b', text: { fr: '2 rakaat avec 2 ruku\' et 2 qiyam dans chaque rakat', ar: 'ركعتان بركوعين وقيامين في كل ركعة', en: '2 rakaat with 2 ruku\' and 2 qiyam in each rakat' } },
      { id: 'c', text: { fr: '4 rakaat normales', ar: '4 ركعات عادية', en: '4 normal rakaat' } },
      { id: 'd', text: { fr: 'Prière silencieuse uniquement', ar: 'صلاة سرية فقط', en: 'Silent prayer only' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Abd Allāh ibn \'Amr : il fit deux inclinaisons dans une rak\'a, puis deux dans l\'autre (al-Bukhārī 1051) ; chaque station était plus courte que la précédente, et les prosternations longues (al-Bukhārī 1044).',
      ar: 'قال عبد الله بن عمرو: « فَرَكَعَ النَّبِيُّ ﷺ رَكْعَتَيْنِ فِي سَجْدَةٍ ثُمَّ قَامَ فَرَكَعَ رَكْعَتَيْنِ فِي سَجْدَةٍ » (البخاري 1051)، وأطال السجود (البخاري 1044).',
      en: '\'Abd Allāh ibn \'Amr: he bowed twice in one rak\'a, then twice in the other (al-Bukhārī 1051); each standing was shorter than the one before, and the prostrations long (al-Bukhārī 1044).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'kusuf',
  },
  {
    id: 'salat-kusuf-003',
    question: {
      fr: 'Que fit le Prophète ﷺ quand le soleil s\'éclipsa, et qu\'ordonna-t-il ?',
      ar: 'ماذا فعل النبي ﷺ لما كسفت الشمس، وبم أمر؟',
      en: 'What did the Prophet ﷺ do when the sun was eclipsed, and what did he command?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien : ce n\'est qu\'un phénomène', ar: 'لا شيء', en: 'Nothing: it is just a phenomenon' } },
      { id: 'b', text: { fr: 'Il sortit, pria en commun et ordonna d\'invoquer, de dire le takbīr, de prier et de faire l\'aumône', ar: 'صلى بالناس وأمر بالدعاء والتكبير والصلاة والصدقة', en: 'He went out, prayed in congregation and commanded supplication, takbīr, prayer and charity' } },
      { id: 'c', text: { fr: 'Il ordonna de rester chez soi', ar: 'أمر بلزوم البيوت', en: 'He ordered people to stay home' } },
      { id: 'd', text: { fr: 'Il annonça une calamité', ar: 'أنذر بمصيبة', en: 'He announced a calamity' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Quand vous voyez cela, invoquez Allah, dites le takbīr, priez et faites l\'aumône » (al-Bukhārī 1044) ; « priez et invoquez jusqu\'à ce que cela se dissipe » (al-Bukhārī 1040).',
      ar: 'قال النبي ﷺ: فإذا رأيتم ذلك فادعوا الله وكبروا وصلوا وتصدقوا (البخاري 1044)، وصلوا وادعوا حتى ينكشف ما بكم (البخاري 1040).',
      en: '"When you see that, invoke Allah, say takbīr, pray and give charity" (al-Bukhārī 1044); "pray and supplicate until it clears" (al-Bukhārī 1040).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'kusuf',
  },
];

// ============================================
// PRIÈRE POUR LA PLUIE (صلاة الاستسقاء)
// ============================================

export const istisqaQuestions: ExamQuestion[] = [
  {
    id: 'salat-istisqa-001',
    question: {
      fr: 'Qu\'est-ce que Salat al-Istisqa\' ?',
      ar: 'ما هي صلاة الاستسقاء؟',
      en: 'What is Salat al-Istisqa\'?',
    },
    options: [
      { id: 'a', text: { fr: 'Prière pour demander la pluie', ar: 'صلاة طلب الغيث والمطر', en: 'Prayer to ask for rain' } },
      { id: 'b', text: { fr: 'Prière pour remercier après la pluie', ar: 'صلاة الشكر بعد المطر', en: 'Prayer of thanks after rain' } },
      { id: 'c', text: { fr: 'Prière pour arrêter la pluie', ar: 'صلاة لإيقاف المطر', en: 'Prayer to stop rain' } },
      { id: 'd', text: { fr: 'Prière de l\'aube', ar: 'صلاة الفجر', en: 'Dawn prayer' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Prophète ﷺ sortit à l\'esplanade demander la pluie, se tourna vers la qibla, retourna son manteau et pria deux rak\'at (al-Bukhārī 1012) ; il pria deux rak\'at en récitant à voix haute (al-Bukhārī 1024).',
      ar: 'قال عبد الله بن زيد: « خَرَجَ إِلَى الْمُصَلَّى فَاسْتَسْقَى، فَاسْتَقْبَلَ الْقِبْلَةَ، وَقَلَبَ رِدَاءَهُ، وَصَلَّى رَكْعَتَيْنِ » (البخاري 1012)، وجهر فيهما بالقراءة (البخاري 1024).',
      en: 'The Prophet ﷺ went out to the prayer ground to ask for rain, faced the qibla, turned his cloak and prayed two rak\'as (al-Bukhārī 1012); he prayed two rak\'as reciting aloud (al-Bukhārī 1024).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'istisqa',
  },
  {
    id: 'salat-istisqa-002',
    question: {
      fr: 'Que fait l\'imam avec son manteau (rida\') pendant la prière d\'Istisqa\' ?',
      ar: 'ماذا يفعل الإمام بردائه في صلاة الاستسقاء؟',
      en: 'What does the imam do with his cloak (rida\') during Istisqa\' prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Il le retire', ar: 'يخلعه', en: 'He removes it' } },
      { id: 'b', text: { fr: 'Il le retourne en se tournant vers la qibla', ar: 'يقلب رداءه حين يستقبل القبلة', en: 'He turns it inside out as he faces the qibla' } },
      { id: 'c', text: { fr: 'Il le donne aux pauvres', ar: 'يعطيه للفقراء', en: 'He gives it to the poor' } },
      { id: 'd', text: { fr: 'Il le mouille', ar: 'يبلله', en: 'He wets it' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« …il se tourna vers la qibla, retourna son manteau et pria deux rak\'at » (al-Bukhārī 1012) ; il tourna le dos aux gens, se tourna vers la qibla et invoqua (al-Bukhārī 1025). Le hadith ne donne pas la raison du geste.',
      ar: 'قال عبد الله بن زيد: « فَاسْتَقْبَلَ الْقِبْلَةَ، وَقَلَبَ رِدَاءَهُ » (البخاري 1012)، وحوّل إلى الناس ظهره واستقبل القبلة يدعو (البخاري 1025).',
      en: '"…he faced the qibla, turned his cloak and prayed two rak\'as" (al-Bukhārī 1012); he turned his back to the people, faced the qibla and supplicated (al-Bukhārī 1025). The hadith does not give the reason for the gesture.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'istisqa',
  },
];

// ============================================
// PRIÈRE DU VOYAGEUR (صلاة المسافر)
// ============================================

export const musafirQuestions: ExamQuestion[] = [
  {
    id: 'salat-musafir-001',
    question: {
      fr: 'Qu\'est-ce que le "Qasr" (raccourcissement) de la prière ?',
      ar: 'ما هو قصر الصلاة؟',
      en: 'What is "Qasr" (shortening) of prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Prier plus vite', ar: 'الصلاة بسرعة', en: 'Praying faster' } },
      { id: 'b', text: { fr: 'Combiner deux prières', ar: 'الجمع بين صلاتين', en: 'Combining two prayers' } },
      { id: 'c', text: { fr: 'Réduire les prières de 4 rakaat à 2 rakaat en voyage', ar: 'تقليل الصلوات ذات 4 ركعات إلى ركعتين في السفر', en: 'Reducing 4 rakaat prayers to 2 rakaat during travel' } },
      { id: 'd', text: { fr: 'Prier assis', ar: 'الصلاة جالساً', en: 'Praying seated' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '\'Ā\'isha : la prière fut prescrite deux rak\'at par deux ; la prière du voyage fut maintenue et celle du résident augmentée (Muslim 685) ; « c\'est une aumône qu\'Allah vous a faite : acceptez donc Son aumône » (Muslim 686).',
      ar: 'قالت عائشة: « فُرِضَتِ الصَّلاَةُ رَكْعَتَيْنِ رَكْعَتَيْنِ فِي الْحَضَرِ وَالسَّفَرِ فَأُقِرَّتْ صَلاَةُ السَّفَرِ » (مسلم 685)، و« صَدَقَةٌ تَصَدَّقَ اللَّهُ بِهَا عَلَيْكُمْ فَاقْبَلُوا صَدَقَتَهُ » (مسلم 686).',
      en: '\'Ā\'isha: prayer was prescribed as two rak\'as and two; the travel prayer was kept and the resident\'s increased (Muslim 685); "it is a charity Allah has given you: so accept His charity" (Muslim 686).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'musafir',
  },
  {
    id: 'salat-musafir-002',
    question: {
      fr: 'Qu\'est-ce que le "Jam\'" (regroupement) des prières ?',
      ar: 'ما هو جمع الصلوات؟',
      en: 'What is "Jam\'" (combining) of prayers?',
    },
    options: [
      { id: 'a', text: { fr: 'Fusionner deux prières en une seule', ar: 'دمج صلاتين في واحدة', en: 'Merging two prayers into one' } },
      { id: 'b', text: { fr: 'Prier en groupe', ar: 'الصلاة جماعة', en: 'Praying in congregation' } },
      { id: 'c', text: { fr: 'Prier avec la famille', ar: 'الصلاة مع العائلة', en: 'Praying with family' } },
      { id: 'd', text: { fr: 'Prier deux prières successivement dans le temps de l\'une d\'elles', ar: 'صلاة صلاتين متتاليتين في وقت إحداهما', en: 'Praying two prayers successively in the time of one of them' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'En voyage, le Prophète ﷺ regroupait le Dhuhr et le \'Aṣr, et le Maghrib et le \'Ishā\' (al-Bukhārī 1107, Muslim 706).',
      ar: 'كان النبي ﷺ يجمع بين الظهر والعصر إذا كان على ظهر سير، ويجمع بين المغرب والعشاء (البخاري 1107، مسلم 706).',
      en: 'When travelling, the Prophet ﷺ combined Dhuhr and \'Aṣr, and Maghrib and \'Ishā\' (al-Bukhārī 1107, Muslim 706).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'musafir',
  },
  {
    id: 'salat-musafir-003',
    question: {
      fr: 'Quelle distance Mālik préférait-il pour raccourcir la prière ?',
      ar: 'ما المسافة التي كان مالك يحب أن تقصر فيها الصلاة؟',
      en: 'What distance did Mālik prefer for shortening the prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Quatre burud', ar: 'أربعة برد', en: 'Four burud' } },
      { id: 'b', text: { fr: 'N\'importe quelle distance', ar: 'أي مسافة', en: 'Any distance' } },
      { id: 'c', text: { fr: '30 km', ar: '30 كم', en: '30 km' } },
      { id: 'd', text: { fr: '150 km', ar: '150 كم', en: '150 km' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik : quatre burud, « c\'est la distance que je préfère pour raccourcir la prière » (Al-Muwaṭṭa\' 9, 17). Ibn \'Umar raccourcissait pour un voyage d\'une journée entière (Al-Muwaṭṭa\' 9, 15). La conversion en kilomètres relève des savants qu\'on interroge.',
      ar: 'قال مالك في أربعة برد: وذلك أحب ما تقصر إليه الصلاة إلي (الموطأ 9، 17)، وكان ابن عمر يقصر في مسيرة اليوم التام (الموطأ 9، 15).',
      en: 'Mālik: four burud, "that is the distance I prefer for shortening the prayer" (Al-Muwaṭṭa\' 9, 17). Ibn \'Umar shortened for a full day\'s journey (Al-Muwaṭṭa\' 9, 15). Converting into kilometres is for the scholars one consults.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'musafir',
  },
  {
    id: 'salat-musafir-004',
    question: {
      fr: 'Quelles prières peuvent être combinées (Jam\') ?',
      ar: 'أي الصلوات يمكن جمعها؟',
      en: 'Which prayers can be combined (Jam\')?',
    },
    options: [
      { id: 'a', text: { fr: 'Toutes les prières', ar: 'جميع الصلوات', en: 'All prayers' } },
      { id: 'b', text: { fr: 'Dhuhr avec Asr, et Maghrib avec Isha', ar: 'الظهر مع العصر، والمغرب مع العشاء', en: 'Dhuhr with Asr, and Maghrib with Isha' } },
      { id: 'c', text: { fr: 'Fajr avec Dhuhr', ar: 'الفجر مع الظهر', en: 'Fajr with Dhuhr' } },
      { id: 'd', text: { fr: 'Isha avec Fajr', ar: 'العشاء مع الفجر', en: 'Isha with Fajr' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le regroupement concerne le Dhuhr avec le \'Aṣr et le Maghrib avec le \'Ishā\' (al-Bukhārī 1107, Muslim 706) ; le Fajr n\'est pas regroupé.',
      ar: 'يجمع بين الظهر والعصر وبين المغرب والعشاء (البخاري 1107، مسلم 706)، ولا يجمع الفجر.',
      en: 'Combining concerns Dhuhr with \'Aṣr and Maghrib with \'Ishā\' (al-Bukhārī 1107, Muslim 706); Fajr is not combined.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'musafir',
  },
  {
    id: 'salat-musafir-005',
    question: {
      fr: 'Selon le cours, que fait le voyageur qui décide de séjourner quatre nuits en un lieu ?',
      ar: 'ماذا يفعل المسافر إذا أجمع إقامة أربع ليال بحسب الدرس؟',
      en: 'According to the course, what does the traveller do who decides to stay four nights in a place?',
    },
    options: [
      { id: 'a', text: { fr: 'Il complète la prière (Sa\'īd ibn al-Musayyib ; Mālik : c\'est ce que je préfère)', ar: 'يتم الصلاة (سعيد بن المسيب، وقال مالك: وذلك أحب ما سمعت)', en: 'He completes the prayer (Sa\'īd ibn al-Musayyib; Mālik: that is what I prefer)' } },
      { id: 'b', text: { fr: 'Indéfiniment', ar: 'إلى ما لا نهاية', en: 'Indefinitely' } },
      { id: 'c', text: { fr: '1 jour seulement', ar: 'يوم واحد فقط', en: '1 day only' } },
      { id: 'd', text: { fr: '7 jours pour tous', ar: '7 أيام للجميع', en: '7 days for everyone' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Sa\'īd ibn al-Musayyib : « Le voyageur qui décide de séjourner quatre nuits complète la prière » ; Mālik : c\'est ce que je préfère de ce que j\'ai entendu (Al-Muwaṭṭa\', livre de la prière en voyage).',
      ar: 'قال سعيد بن المسيب: من أجمع إقامة أربع ليال وهو مسافر أتم الصلاة، قال مالك: وذلك أحب ما سمعت إلي (الموطأ، كتاب قصر الصلاة في السفر).',
      en: 'Sa\'īd ibn al-Musayyib: "The traveller who decides to stay four nights completes the prayer"; Mālik: that is what I prefer of what I have heard (Al-Muwaṭṭa\', book of shortening the prayer when travelling).',
    },
    points: 4,
    difficulty: 'hard',
    category: 'musafir',
  },
];

// ============================================
// PRIÈRE DU MALADE (صلاة المريض)
// ============================================

export const maridQuestions: ExamQuestion[] = [
  {
    id: 'salat-marid-001',
    question: {
      fr: 'Comment prie une personne qui ne peut pas se tenir debout ?',
      ar: 'كيف يُصلي من لا يستطيع القيام؟',
      en: 'How does a person who cannot stand pray?',
    },
    options: [
      { id: 'a', text: { fr: 'La prière est dispensée', ar: 'تسقط عنه الصلاة', en: 'Prayer is waived' } },
      { id: 'b', text: { fr: 'Uniquement en retard jusqu\'à guérison', ar: 'بالتأخير فقط حتى الشفاء', en: 'Only delayed until recovery' } },
      { id: 'c', text: { fr: 'Assis, puis couché si nécessaire, puis par signes', ar: 'جالساً، ثم مستلقياً إن لزم، ثم بالإشارة', en: 'Sitting, then lying if needed, then by gestures' } },
      { id: 'd', text: { fr: 'Quelqu\'un d\'autre prie à sa place', ar: 'يصلي عنه غيره', en: 'Someone else prays for him' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Prie debout ; si tu ne peux pas, assis ; si tu ne peux pas, sur le côté » (al-Bukhārī 1117). « Craignez Allah, donc autant que vous pouvez » [At-Taghabun : 16].',
      ar: 'قال النبي ﷺ: « صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا، فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ » (البخاري 1117)، ﴿ فَاتَّقُوا اللَّهَ مَا اسْتَطَعْتُمْ ﴾ [التغابن: 16].',
      en: '"Pray standing; if you cannot, sitting; if you cannot, on your side" (al-Bukhārī 1117). "So fear Allah as much as you are able" [At-Taghabun : 16].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'marid',
  },
  {
    id: 'salat-marid-002',
    question: {
      fr: 'Si un malade ne peut faire ni ruku\' ni sujud, que fait-il ?',
      ar: 'إذا لم يستطع المريض الركوع والسجود ماذا يفعل؟',
      en: 'If a sick person cannot do ruku\' or sujud, what does he do?',
    },
    options: [
      { id: 'a', text: { fr: 'Il les omet complètement', ar: 'يتركهما تماماً', en: 'He omits them completely' } },
      { id: 'b', text: { fr: 'Il les fait par inclinaison de la tête (plus prononcée pour le sujud)', ar: 'يومئ برأسه (أكثر للسجود)', en: 'He gestures with his head (more for sujud)' } },
      { id: 'c', text: { fr: 'Quelqu\'un l\'aide à se prosterner', ar: 'يساعده أحد على السجود', en: 'Someone helps him prostrate' } },
      { id: 'd', text: { fr: 'Il reporte la prière', ar: 'يؤخر الصلاة', en: 'He postpones prayer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Chacun prie selon sa capacité : « Craignez Allah, donc autant que vous pouvez » [At-Taghabun : 16] ; « Prie debout ; si tu ne peux pas, assis ; si tu ne peux pas, sur le côté » (al-Bukhārī 1117).',
      ar: 'يصلي كل أحد بحسب استطاعته: ﴿ فَاتَّقُوا اللَّهَ مَا اسْتَطَعْتُمْ ﴾ [التغابن: 16]، و« صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا » (البخاري 1117).',
      en: 'Everyone prays according to his ability: "So fear Allah as much as you are able" [At-Taghabun : 16]; "Pray standing; if you cannot, sitting; if you cannot, on your side" (al-Bukhārī 1117).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'marid',
  },
  {
    id: 'salat-marid-003',
    question: {
      fr: 'La prière est-elle dispensée pour un malade en pleine conscience ?',
      ar: 'هل تسقط الصلاة عن المريض الواعي؟',
      en: 'Is prayer waived for a conscious sick person?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, s\'il est très malade', ar: 'نعم، إذا كان مريضاً جداً', en: 'Yes, if very sick' } },
      { id: 'b', text: { fr: 'Non, jamais tant qu\'il est conscient', ar: 'لا، أبداً ما دام واعياً', en: 'No, never as long as conscious' } },
      { id: 'c', text: { fr: 'Oui, après 3 jours de maladie', ar: 'نعم، بعد 3 أيام من المرض', en: 'Yes, after 3 days of illness' } },
      { id: 'd', text: { fr: 'Selon l\'avis du médecin', ar: 'حسب رأي الطبيب', en: 'According to doctor\'s opinion' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La maladie ne fait pas tomber la prière : elle se prie selon la capacité (al-Bukhārī 1117 ; At-Taghabun 16). La plume n\'est levée que du dormeur, de l\'enfant et de celui qui a perdu la raison (at-Tirmidhī 1423).',
      ar: 'لا يسقط المرض الصلاة، بل تُصلى بحسب القدرة (البخاري 1117؛ التغابن 16)، ولا يُرفع القلم إلا عن النائم والصبي والمجنون (الترمذي 1423).',
      en: 'Illness does not remove the prayer: it is prayed according to ability (al-Bukhārī 1117; At-Taghabun 16). The pen is lifted only from the sleeper, the child and one who has lost his reason (at-Tirmidhī 1423).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'marid',
  },
];

// ============================================
// TARAWIH ET PRIÈRES DE NUIT
// ============================================

export const tarawihQuestions: ExamQuestion[] = [
  {
    id: 'salat-tarawih-001',
    question: {
      fr: 'Combien de rak\'at le Prophète ﷺ priait-il la nuit, et combien \'Umar fit-il diriger par Ubayy et Tamīm ?',
      ar: 'كم كان النبي ﷺ يصلي بالليل، وبكم أمر عمر أبيا وتميما أن يقوما بالناس؟',
      en: 'How many rak\'as did the Prophet ﷺ pray at night, and how many did \'Umar have Ubayy and Tamīm lead?',
    },
    options: [
      { id: 'a', text: { fr: '8 rakaat obligatoirement', ar: '8 ركعات وجوباً', en: '8 rakaat obligatorily' } },
      { id: 'b', text: { fr: '20 rakaat obligatoirement', ar: '20 ركعة وجوباً', en: '20 rakaat obligatorily' } },
      { id: 'c', text: { fr: 'Onze rak\'at dans les deux cas', ar: 'إحدى عشرة ركعة في الحالين', en: 'Eleven rak\'as in both cases' } },
      { id: 'd', text: { fr: '4 rakaat seulement', ar: '4 ركعات فقط', en: '4 rakaat only' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '\'Ā\'isha : il ne dépassait pas onze rak\'at, en Ramadan ni en dehors (al-Bukhārī 1147) ; as-Sā\'ib ibn Yazīd : \'Umar ordonna à Ubayy ibn Ka\'b et à Tamīm ad-Dārī de diriger les gens en onze rak\'at (Al-Muwaṭṭa\' 6, 4).',
      ar: 'قالت عائشة: ما كان يزيد في رمضان ولا في غيره على إحدى عشرة ركعة (البخاري 1147)، وأمر عمر أبي بن كعب وتميما الداري أن يقوما للناس بإحدى عشرة ركعة (الموطأ 6، 4).',
      en: '\'Ā\'isha: he did not exceed eleven rak\'as, in Ramadan or outside it (al-Bukhārī 1147); as-Sā\'ib ibn Yazīd: \'Umar ordered Ubayy ibn Ka\'b and Tamīm ad-Dārī to lead the people in eleven rak\'as (Al-Muwaṭṭa\' 6, 4).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'tarawih',
  },
  {
    id: 'salat-tarawih-002',
    question: {
      fr: 'Quand prie-t-on la prière de Witr ?',
      ar: 'متى تُصلى صلاة الوتر؟',
      en: 'When is Witr prayer performed?',
    },
    options: [
      { id: 'a', text: { fr: 'Avant Isha', ar: 'قبل العشاء', en: 'Before Isha' } },
      { id: 'b', text: { fr: 'Après Isha et avant Fajr', ar: 'بعد العشاء وقبل الفجر', en: 'After Isha and before Fajr' } },
      { id: 'c', text: { fr: 'Après Fajr', ar: 'بعد الفجر', en: 'After Fajr' } },
      { id: 'd', text: { fr: 'À n\'importe quelle heure', ar: 'في أي وقت', en: 'At any time' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Faites du Witr la dernière de vos prières de la nuit » (al-Bukhārī 998) ; Abū Hurayra reçut la recommandation de prier le Witr avant de dormir (al-Bukhārī 1981).',
      ar: 'قال النبي ﷺ: اجعلوا آخر صلاتكم بالليل وترا (البخاري 998)، وأوصى أبا هريرة أن يوتر قبل أن ينام (البخاري 1981).',
      en: '"Make Witr the last of your prayers at night" (al-Bukhārī 998); Abū Hurayra was advised to pray Witr before sleeping (al-Bukhārī 1981).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tarawih',
  },
  {
    id: 'salat-tarawih-003',
    question: {
      fr: 'Quel est le nombre minimal de rakaat pour le Witr ?',
      ar: 'ما أقل عدد لركعات الوتر؟',
      en: 'What is the minimum number of rakaat for Witr?',
    },
    options: [
      { id: 'a', text: { fr: '1 rakat', ar: 'ركعة واحدة', en: '1 rakat' } },
      { id: 'b', text: { fr: '2 rakaat', ar: 'ركعتان', en: '2 rakaat' } },
      { id: 'c', text: { fr: '3 rakaat', ar: '3 ركعات', en: '3 rakaat' } },
      { id: 'd', text: { fr: '5 rakaat', ar: '5 ركعات', en: '5 rakaat' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« La prière de la nuit se fait deux par deux ; si l\'un de vous craint l\'aube, qu\'il prie une rak\'a qui rend impair ce qu\'il a prié » (al-Bukhārī 990).',
      ar: 'قال النبي ﷺ: صلاة الليل مثنى مثنى، فإذا خشي أحدكم الصبح صلى ركعة واحدة توتر له ما قد صلى (البخاري 990).',
      en: '"Night prayer is two by two; if one of you fears dawn, let him pray one rak\'a that makes odd what he has prayed" (al-Bukhārī 990).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tarawih',
  },
];

// ============================================
// EXPORT TOUTES LES QUESTIONS SPÉCIALES
// ============================================

export const allSpecialPrayersQuestions: ExamQuestion[] = [
  ...jumuaQuestions,
  ...janazaQuestions,
  ...eidQuestions,
  ...kusufQuestions,
  ...istisqaQuestions,
  ...musafirQuestions,
  ...maridQuestions,
  ...tarawihQuestions,
];

export default allSpecialPrayersQuestions;
