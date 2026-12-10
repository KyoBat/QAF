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
 *
 * Revu le 10 décembre 2026 sur la version malikite sourcée des leçons 019 à 027 :
 * celui qui entre pendant le prêche s'assoit sans prier ; pas de prière sur l'absent ;
 * l'imam au milieu de l'homme et aux épaules de la femme ; sept takbīr, takbīr d'entrée
 * compris, puis cinq ; manteau retourné après la prière et les prêches ; trente-six
 * rak'as et le Witr choisis par Mālik ; Witr non refait. Sources vagues remplacées
 * par le numéro d'Al-Muwaṭṭa' ou le tome et la page.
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
      fr: 'Selon Mālik, que fait celui qui arrive à la mosquée pendant la khutbah du vendredi ?',
      ar: 'ماذا يفعل عند مالك من دخل المسجد والإمام يخطب يوم الجمعة؟',
      en: 'According to Mālik, what does someone do who arrives at the mosque during the Friday khutbah?',
    },
    options: [
      { id: 'a', text: { fr: 'Il prie deux rak\'at légères, puis s\'assoit', ar: 'يصلي ركعتين خفيفتين ثم يجلس', en: 'He prays two light rak\'at, then sits' } },
      { id: 'b', text: { fr: 'Saluer les gens autour de lui', ar: 'يسلم على من حوله', en: 'Greet people around him' } },
      { id: 'c', text: { fr: 'Attendre dehors que la khutbah finisse', ar: 'ينتظر خارجاً حتى تنتهي الخطبة', en: 'Wait outside until khutbah ends' } },
      { id: 'd', text: { fr: 'Il s\'assoit sans prier et écoute', ar: 'يجلس ولا يركع، وينصت', en: 'He sits without praying and listens' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Mālik : « Celui qui entre après que l\'imam est sorti s\'assoit et ne prie pas » (al-Mudawwana, t. 1, p. 229). Leur fondement : au temps de \'Umar, on priait jusqu\'à ce qu\'il sorte, et Ibn Shihāb dit : « La sortie de l\'imam interrompt la prière, et sa parole interrompt la parole » (Al-Muwaṭṭa\' 5, 7). Ibn \'Abd al-Barr cite le hadith de Sulayk (Muslim 875), puis rapporte que Mālik tient que celui qui vient pendant le prêche s\'assoit sans prier, à cause de ce que dit Ibn Shihāb, une pratique répandue au temps de \'Umar (Ibn \'Abd al-Barr, al-Istidhkār, t. 2, p. 24).',
      ar: 'قال مالك: وَمَنْ دَخَلَ بَعْدَمَا خَرَجَ الْإِمَامُ فَلْيَجْلِسْ وَلَا يَرْكَعْ (المدونة، ج 1 ص 229). وأصله ما كانوا عليه زمن عمر، قال ابن شهاب: « فَخُرُوجُ الإِمَامِ يَقْطَعُ الصَّلاَةَ وَكَلاَمُهُ يَقْطَعُ الْكَلاَمَ » (الموطأ 5، 7). وذكر ابن عبد البر حديث سليك (مسلم 875)، ثم قال: فذهب مالك وأبو حنيفة وأصحابهما والثوري والليث بن سعد إلى أن من جاء يوم الجمعة والإمام يخطب ودخل المسجد أن يجلس ولا يركع لحديث ابن شهاب هذا وهو سنة وعمل مستفيض في زمن عمر وغيره (ابن عبد البر، الاستذكار، ج 2 ص 24).',
      en: 'Mālik: "Whoever enters after the imam has come out sits and does not pray" (al-Mudawwana, vol. 1, p. 229). Their basis: in the time of \'Umar people prayed until he came out, and Ibn Shihāb said: "The imam\'s coming out ends the prayer, and his speaking ends the talk" (Al-Muwaṭṭa\' 5, 7). Ibn \'Abd al-Barr cites the hadith of Sulayk (Muslim 875), then reports that Mālik holds that whoever comes during the sermon sits without praying, because of what Ibn Shihāb said, a widespread practice in the time of \'Umar (Ibn \'Abd al-Barr, al-Istidhkār, vol. 2, p. 24).',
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
      fr: '« Si tu dis à ton compagnon, le vendredi, « Tais-toi » pendant que l\'imam prêche, tu as parlé pour rien » (al-Bukhārī 934). Sous \'Umar, plus personne ne parlait quand il se levait pour prêcher (Al-Muwaṭṭa\' 5, 7). Mālik : le silence est obligatoire pour celui qui n\'entend pas l\'imam comme pour celui qui l\'entend (al-Mudawwana, t. 1, p. 230).',
      ar: 'قال النبي ﷺ: « إِذَا قُلْتَ لِصَاحِبِكَ يَوْمَ الْجُمُعَةِ أَنْصِتْ وَالإِمَامُ يَخْطُبُ فَقَدْ لَغَوْتَ » (البخاري 934). وقال ثعلبة بن أبي مالك في زمن عمر: « فَإِذَا سَكَتَ الْمُؤَذِّنُونَ وَقَامَ عُمَرُ يَخْطُبُ أَنْصَتْنَا فَلَمْ يَتَكَلَّمْ مِنَّا أَحَدٌ » (الموطأ 5، 7). وقال مالك: وَيَجِبُ عَلَى مَنْ لَمْ يَسْمَعْ الْإِمَامَ مِنْ الْإِنْصَاتِ مِثْلُ مَا يَجِبُ عَلَى مَنْ يَسْمَعُهُ (المدونة، ج 1 ص 230).',
      en: '"If you say to your companion on Friday \'Be quiet\' while the imam is preaching, you have spoken idly" (al-Bukhārī 934). Under \'Umar, no one spoke once he rose to preach (Al-Muwaṭṭa\' 5, 7). Mālik: silence is obligatory for one who does not hear the imam just as for one who hears him (al-Mudawwana, vol. 1, p. 230).',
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
      fr: 'Il annonça la mort d\'an-Najāshī, sortit à l\'esplanade et dit quatre takbīr (al-Bukhārī 1245 ; Al-Muwaṭṭa\' 16, 14). Abū Hurayra : après le takbīr, il louait Allah, priait sur Son Prophète, puis invoquait pour le défunt (Al-Muwaṭṭa\' 16, 17) ; Ibn \'Umar n\'y récitait pas (Al-Muwaṭṭa\' 16, 19).',
      ar: 'نعى النبي ﷺ النجاشي فخرج إلى المصلى « فَصَفَّ بِهِمْ وَكَبَّرَ أَرْبَعًا » (البخاري 1245؛ الموطأ 16، 14)، وكان أبو هريرة يكبر ويحمد الله ويصلي على نبيه ثم يدعو للميت (الموطأ 16، 17)، وكان ابن عمر لا يقرأ في الصلاة على الجنازة (الموطأ 16، 19).',
      en: 'He announced the death of an-Najāshī, went to the prayer ground and said four takbīrs (al-Bukhārī 1245; Al-Muwaṭṭa\' 16, 14). Abū Hurayra: after the takbīr he praised Allah, prayed on His Prophet, then supplicated for the deceased (Al-Muwaṭṭa\' 16, 17); Ibn \'Umar did not recite in it (Al-Muwaṭṭa\' 16, 19).',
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
      fr: 'Samura ibn Jundab : « J\'ai prié derrière le Prophète ﷺ sur une femme morte en couches : il se tint à son milieu » (al-Bukhārī 1332). Dans l\'école, on pratique ce que dit Ibn Abī Zayd : « L\'imam se tient, pour l\'homme, au niveau de son milieu, et pour la femme, au niveau de ses épaules » (Risāla d\'Ibn Abī Zayd, p. 55).',
      ar: 'قال سمرة بن جندب: صليت وراء النبي ﷺ على امرأة ماتت في نفاسها فقام عليها وسطها (البخاري 1332). والعمل في المذهب على قول ابن أبي زيد: ويقف الإمام في الرجل عند وسطه وفي المرأة عند منكبيها (رسالة ابن أبي زيد، ص 55).',
      en: 'Samura ibn Jundab: "I prayed behind the Prophet ﷺ over a woman who died in childbirth: he stood at her middle" (al-Bukhārī 1332). In the school, the practice follows Ibn Abī Zayd: "The imam stands, for a man, at the level of his middle, and for a woman, at the level of her shoulders" (Risāla of Ibn Abī Zayd, p. 55).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'janaza',
  },
  {
    id: 'salat-janaza-005',
    question: {
      fr: 'Dans l\'école de Mālik, prie-t-on la prière funéraire sur un mort absent (ṣalāt al-ghā\'ib) ?',
      ar: 'هل يُصلّى في مذهب مالك على الميت الغائب؟',
      en: 'In Mālik\'s school, is the funeral prayer performed over an absent deceased (salat al-gha\'ib)?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, sur tout musulman mort au loin', ar: 'نعم، على كل مسلم مات بعيدًا', en: 'Yes, over every Muslim who died far away' } },
      { id: 'b', text: { fr: 'Non : la prière du Prophète ﷺ sur le Négus lui était propre, selon la plupart des savants', ar: 'لا، وصلاة النبي ﷺ على النجاشي خصوصية له عند أكثر أهل العلم', en: 'No: the Prophet\'s ﷺ prayer over the Negus was particular to him, according to most scholars' } },
      { id: 'c', text: { fr: 'Seulement sur les savants', ar: 'على العلماء فقط', en: 'Only over scholars' } },
      { id: 'd', text: { fr: 'Seulement le vendredi', ar: 'يوم الجمعة فقط', en: 'Only on Friday' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Prophète ﷺ annonça la mort d\'an-Najāshī le jour même, sortit à l\'esplanade, aligna les gens et dit quatre takbīr (al-Bukhārī 1245). Ibn \'Abd al-Barr : « On y trouve la prière sur l\'absent ; et la plupart des savants disent que c\'était une particularité du Prophète ﷺ » (Ibn \'Abd al-Barr, al-Istidhkār, t. 3, p. 27) ; al-Bājī : « On n\'a pas retenu que le Prophète ﷺ ait prié sur un autre que lui parmi ceux qui étaient absents » (al-Bājī, al-Muntaqā, t. 2, p. 13). On invoque donc pour lui.',
      ar: 'نعى النبي ﷺ النجاشي في اليوم الذي مات فيه، وخرج إلى المصلى فصفّ بهم وكبّر أربعا (البخاري 1245). قال ابن عبد البر: وَفِيهِ الصَّلَاةُ عَلَى الْغَائِبِ وَأَكْثَرُ أَهْلِ الْعِلْمِ يَقُولُونَ إِنَّ ذَلِكَ خُصُوصٌ لِلنَّبِيِّ ﷺ (ابن عبد البر، الاستذكار، ج 3 ص 27)، وقال الباجي: وَلَمْ يُحْفَظْ أَنَّ النَّبِيَّ ﷺ صَلَّى عَلَى غَيْرِهِ مِمَّنْ غَابَ عَنْهُ (المنتقى للباجي، ج 2 ص 13). فيُدعى له.',
      en: 'The Prophet ﷺ announced the death of an-Najāshī on the very day, went out to the prayer ground, lined the people up and said four takbīrs (al-Bukhārī 1245). Ibn \'Abd al-Barr: "In it is the prayer over the absent; and most scholars say it was particular to the Prophet ﷺ" (Ibn \'Abd al-Barr, al-Istidhkār, vol. 3, p. 27); al-Bājī: "It is not recorded that the Prophet ﷺ prayed over anyone else among those who were absent" (al-Bājī, al-Muntaqā, vol. 2, p. 13). One therefore supplicates for him.',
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
      fr: 'Combien de takbīr dit-on avant la récitation dans les deux rak\'at de la prière de l\'Aïd ?',
      ar: 'كم تكبيرة يكبّر قبل القراءة في ركعتي صلاة العيد؟',
      en: 'How many takbīrs are said before the recitation in the two rak\'at of the Eid prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Sept dans la première, takbīr d\'entrée compris ; cinq dans la seconde, sans le takbīr du relèvement', ar: 'سبع في الأولى بتكبيرة الإحرام، وخمس في الثانية دون تكبيرة القيام', en: 'Seven in the first, including the opening takbīr; five in the second, not counting the takbīr of rising' } },
      { id: 'b', text: { fr: 'Trois dans chacune', ar: 'ثلاث في كل ركعة', en: 'Three in each' } },
      { id: 'c', text: { fr: 'Cinq dans la première, sept dans la seconde', ar: 'خمس في الأولى وسبع في الثانية', en: 'Five in the first, seven in the second' } },
      { id: 'd', text: { fr: 'Aucun takbīr en plus de ceux des autres prières', ar: 'لا تكبير زائد على سائر الصلوات', en: 'No takbīr beyond those of other prayers' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Nāfi\' : « J\'ai assisté au Aḍḥā et au Fitr avec Abū Hurayra : il dit sept takbīr dans la première rak\'a avant la récitation, et cinq dans la seconde avant la récitation. » Mālik : c\'est la pratique chez nous (Al-Muwaṭṭa\' 10, 9). Ibn Abī Zayd précise : sept dans la première, « en y comptant le takbīr d\'entrée », et cinq dans la seconde, « sans y compter le takbīr du relèvement » (Risāla d\'Ibn Abī Zayd, p. 49).',
      ar: 'قال نافع: شهدت الأضحى والفطر مع أبي هريرة فكبّر في الركعة الأولى سبع تكبيرات قبل القراءة، وفي الآخرة خمس تكبيرات قبل القراءة، قال مالك: وهو الأمر عندنا (الموطأ 10، 9). وقال ابن أبي زيد: ويكبر في الأولى سبعا قبل القراءة يعد فيها تكبيرة الإحرام وفي الثانية خمس تكبيرات لا يعد فيها تكبيرة القيام (رسالة ابن أبي زيد، ص 49).',
      en: 'Nāfi\': "I attended the Aḍḥā and the Fitr with Abū Hurayra: he said seven takbīrs in the first rak\'a before the recitation, and five in the second before the recitation." Mālik: that is the practice among us (Al-Muwaṭṭa\' 10, 9). Ibn Abī Zayd specifies: seven in the first, "counting the opening takbīr among them", and five in the second, "not counting the takbīr of rising" (Risāla of Ibn Abī Zayd, p. 49).',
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
      fr: 'Que fait l\'imam avec son manteau (rida\') lors de l\'Istisqa\' ?',
      ar: 'ماذا يفعل الإمام بردائه في الاستسقاء؟',
      en: 'What does the imam do with his cloak (rida\') during the Istisqa\'?',
    },
    options: [
      { id: 'a', text: { fr: 'Il le retire', ar: 'يخلعه', en: 'He removes it' } },
      { id: 'b', text: { fr: 'Après la prière et les deux prêches, face à la qibla, il le retourne : la droite sur la gauche', ar: 'بعد الصلاة والخطبتين يستقبل القبلة ويحوّله: ما على يمينه على شماله', en: 'After the prayer and the two sermons, facing the qibla, he turns it around: right onto left' } },
      { id: 'c', text: { fr: 'Il le donne aux pauvres', ar: 'يعطيه للفقراء', en: 'He gives it to the poor' } },
      { id: 'd', text: { fr: 'Il le mouille', ar: 'يبلله', en: 'He wets it' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« …il se tourna vers la qibla, retourna son manteau et pria deux rak\'at » (al-Bukhārī 1012). Dans l\'école de Mālik, l\'imam prie d\'abord deux rak\'at, puis fait deux prêches ; ensuite il fait face à la qibla et retourne son manteau : « Il met ce qui est sur sa droite sur sa gauche, et ce qui est sur sa gauche sur sa droite […] ; il ne le renverse pas en mettant le bas en haut et le haut en bas » (al-Mudawwana, t. 1, p. 244 ; Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 268). Les gens retournent les leurs, assis (al-Mudawwana, t. 1, p. 244).',
      ar: 'قال عبد الله بن زيد: « فَاسْتَقْبَلَ الْقِبْلَةَ، وَقَلَبَ رِدَاءَهُ، وَصَلَّى رَكْعَتَيْنِ » (البخاري 1012). وفي مذهب مالك يصلي الإمام ركعتين ثم يخطب خطبتين، ثم يستقبل القبلة ويحوّل رداءه، قال مالك: يَجْعَلُ الَّذِي عَلَى يَمِينِهِ عَلَى شِمَالِهِ وَاَلَّذِي عَلَى شِمَالِهِ عَلَى يَمِينِهِ حِينَ يَسْتَقْبِلُ الْقِبْلَةَ، وَلَا يَقْلِبْهُ فَيَجْعَلْ الْأَسْفَلَ الْأَعْلَى وَالْأَعْلَى الْأَسْفَلَ (المدونة، ج 1 ص 244؛ ابن عبد البر، الكافي، ج 1 ص 268)؛ وَيُحَوِّلُ الْقَوْمُ أَرْدِيَتَهُمْ وَهُمْ جُلُوسٌ (المدونة، ج 1 ص 244).',
      en: '"…he faced the qibla, turned his cloak and prayed two rak\'as" (al-Bukhārī 1012). In Mālik\'s school the imam first prays two rak\'as, then gives two sermons; then he faces the qibla and turns his cloak around: "He puts what is on his right onto his left, and what is on his left onto his right […]; he does not turn it upside down, putting the bottom at the top and the top at the bottom" (al-Mudawwana, vol. 1, p. 244; Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 268). The people turn theirs around, seated (al-Mudawwana, vol. 1, p. 244).',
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
      fr: 'Sa\'īd ibn al-Musayyib : « Le voyageur qui décide de séjourner quatre nuits complète la prière » ; Mālik : c\'est ce que je préfère de ce que j\'ai entendu (Al-Muwaṭṭa\' 9, 20). Ibn Abī Zayd : « Si le voyageur a l\'intention de séjourner quatre jours en un lieu, ou le temps d\'y prier vingt prières, il prie en entier » (Risāla d\'Ibn Abī Zayd, p. 46).',
      ar: 'قال سعيد بن المسيب: من أجمع إقامة أربع ليال وهو مسافر أتم الصلاة، قال مالك: وذلك أحب ما سمعت إلي (الموطأ 9، 20). وقال ابن أبي زيد: وإن نوى المسافر إقامة أربعة أيام بموضع أو ما يصلي فيه عشرين صلاة أتم الصلاة حتى يظعن من مكانه ذلك (رسالة ابن أبي زيد، ص 46).',
      en: 'Sa\'īd ibn al-Musayyib: "The traveller who decides to stay four nights completes the prayer"; Mālik: that is what I prefer of what I have heard (Al-Muwaṭṭa\' 9, 20). Ibn Abī Zayd: "If the traveller intends to stay four days in a place, or long enough to pray twenty prayers there, he prays in full" (Risāla of Ibn Abī Zayd, p. 46).',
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
      fr: '« Prie debout ; si tu ne peux pas, assis ; si tu ne peux pas, sur le côté » (al-Bukhārī 1117). « Craignez Allah, donc autant que vous pouvez » [At-Taghabun : 16]. Ibn Abī Zayd : s\'il ne peut se tenir debout, il prie assis en tailleur s\'il le peut ; s\'il ne peut se prosterner, il fait des signes, sa prosternation plus basse que son inclinaison ; sinon sur le côté droit, sinon sur le dos (Risāla d\'Ibn Abī Zayd, p. 42).',
      ar: 'قال النبي ﷺ: « صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا، فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ » (البخاري 1117)، ﴿ فَاتَّقُوا اللَّهَ مَا اسْتَطَعْتُمْ ﴾ [التغابن: 16]. وقال ابن أبي زيد: وصلاة المريض إن لم يقدر على القيام صلى جالسا إن قدر على التربع وإلا فبقدر طاقته وإن لم يقدر على السجود فليومىء بالركوع والسجود ويكون سجوده أخفض من ركوعه وإن لم يقدر صلى على جنبه الأيمن إيماء وإن لم يقدر إلا على ظهره فعل ذلك (رسالة ابن أبي زيد، ص 42).',
      en: '"Pray standing; if you cannot, sitting; if you cannot, on your side" (al-Bukhārī 1117). "So fear Allah as much as you are able" [At-Taghabun : 16]. Ibn Abī Zayd: if he cannot stand, he prays seated cross-legged if he can; if he cannot prostrate, he makes signs, his prostration lower than his bowing; otherwise on his right side, otherwise on his back (Risāla of Ibn Abī Zayd, p. 42).',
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
      fr: 'La maladie ne fait pas tomber la prière : elle se prie selon la capacité (al-Bukhārī 1117 ; At-Taghabun 16). La plume n\'est levée que du dormeur, de l\'enfant et de celui qui a perdu la raison (at-Tirmidhī 1423). Ibn Abī Zayd : « Il ne retarde pas la prière tant qu\'il a sa raison, et qu\'il la prie selon ce qu\'il peut » (Risāla d\'Ibn Abī Zayd, p. 42).',
      ar: 'لا يسقط المرض الصلاة، بل تُصلى بحسب القدرة (البخاري 1117؛ التغابن 16)، ولا يُرفع القلم إلا عن النائم والصبي والمجنون (الترمذي 1423). وقال ابن أبي زيد: ولا يؤخر الصلاة إذا كان في عقله وليصلها بقدر ما يطيق (رسالة ابن أبي زيد، ص 42).',
      en: 'Illness does not remove the prayer: it is prayed according to ability (al-Bukhārī 1117; At-Taghabun 16). The pen is lifted only from the sleeper, the child and one who has lost his reason (at-Tirmidhī 1423). Ibn Abī Zayd: "He does not delay the prayer as long as he has his reason, and let him pray it as he is able" (Risāla of Ibn Abī Zayd, p. 42).',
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
      fr: '\'Ā\'isha : il ne dépassait pas onze rak\'at, en Ramadan ni en dehors (al-Bukhārī 1147) ; as-Sā\'ib ibn Yazīd : \'Umar ordonna à Ubayy ibn Ka\'b et à Tamīm ad-Dārī de diriger les gens en onze rak\'at (Al-Muwaṭṭa\' 6, 4). Le nombre est large : Mālik a choisi trente-six rak\'as et le Witr, la pratique des gens de Médine qu\'il refusa de voir diminuer (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 256 ; al-Mudawwana, t. 1, p. 287).',
      ar: 'قالت عائشة: ما كان يزيد في رمضان ولا في غيره على إحدى عشرة ركعة (البخاري 1147)، وأمر عمر أبي بن كعب وتميما الداري أن يقوما للناس بإحدى عشرة ركعة (الموطأ 6، 4). والأمر في العدد واسع، واختار مالك ستا وثلاثين ركعة والوتر، وهو قيام أهل المدينة الذي نهى الأمير أن ينقص منه (ابن عبد البر، الكافي، ج 1 ص 256؛ المدونة، ج 1 ص 287).',
      en: '\'Ā\'isha: he did not exceed eleven rak\'as, in Ramadan or outside it (al-Bukhārī 1147); as-Sā\'ib ibn Yazīd: \'Umar ordered Ubayy ibn Ka\'b and Tamīm ad-Dārī to lead the people in eleven rak\'as (Al-Muwaṭṭa\' 6, 4). The number is broad: Mālik chose thirty-six rak\'as and the Witr, the practice of the people of Medina which he refused to see reduced (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 256; al-Mudawwana, vol. 1, p. 287).',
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
      fr: '« Faites du Witr la dernière de vos prières de la nuit » (al-Bukhārī 998) ; Abū Hurayra reçut la recommandation de prier le Witr avant de dormir (al-Bukhārī 1981). Ibn \'Abd al-Barr : « Son heure va d\'après la prière de l\'Isha jusqu\'à ce qu\'on prie l\'aube » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 255).',
      ar: 'قال النبي ﷺ: اجعلوا آخر صلاتكم بالليل وترا (البخاري 998)، وأوصى أبا هريرة أن يوتر قبل أن ينام (البخاري 1981). وقال ابن عبد البر: ووقته من بعد صلاة العشاء إلى أن يصلي الصبح (ابن عبد البر، الكافي، ج 1 ص 255).',
      en: '"Make Witr the last of your prayers at night" (al-Bukhārī 998); Abū Hurayra was advised to pray Witr before sleeping (al-Bukhārī 1981). Ibn \'Abd al-Barr: "Its time runs from after the \'Isha prayer until the dawn prayer is prayed" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 255).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tarawih',
  },
  {
    id: 'salat-tarawih-003',
    question: {
      fr: 'Celui qui a fait le Witr au début de la nuit, puis se réveille à la fin de la nuit : que fait-il ?',
      ar: 'من أوتر أول الليل ثم استيقظ آخره، ماذا يفعل؟',
      en: 'Someone who prayed Witr at the beginning of the night, then wakes up at the end of the night: what does he do?',
    },
    options: [
      { id: 'a', text: { fr: 'Il prie ce qu\'il veut deux par deux, et ne refait pas le Witr', ar: 'يتنفل ما شاء مثنى مثنى ولا يعيد الوتر', en: 'He prays what he wishes two by two, and does not repeat the Witr' } },
      { id: 'b', text: { fr: 'Il refait le Witr à la fin de ses prières', ar: 'يعيد الوتر في آخر صلاته', en: 'He repeats the Witr at the end of his prayers' } },
      { id: 'c', text: { fr: 'Il ne prie plus rien jusqu\'à l\'aube', ar: 'لا يصلي شيئا حتى الفجر', en: 'He prays nothing more until dawn' } },
      { id: 'd', text: { fr: 'Il rattrape le Witr après la prière de l\'aube', ar: 'يقضي الوتر بعد صلاة الصبح', en: 'He makes up the Witr after the dawn prayer' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Abī Zayd, à propos de celui qui a avancé son Witr au début de la nuit : « Puis, s\'il le veut, quand il se réveille à la fin de la nuit, il prie ce qu\'il veut de prières surérogatoires deux par deux, et ne refait pas le Witr » (Risāla d\'Ibn Abī Zayd, p. 34). Le Prophète ﷺ a dit : « Pas deux Witr en une nuit » (Abū Dāwūd 1439, at-Tirmidhī 470).',
      ar: 'قال ابن أبي زيد فيمن قدّم وتره أول الليل: ثم إن شاء إذا استيقظ في آخره تنفل ما شاء منها مثنى مثنى ولا يعيد الوتر (رسالة ابن أبي زيد، ص 34). وقال النبي ﷺ: « لاَ وِتْرَانِ فِي لَيْلَةٍ » (أبو داود 1439، الترمذي 470).',
      en: 'Ibn Abī Zayd, about one who brought his Witr forward to the beginning of the night: "Then, if he wishes, when he wakes at the end of the night, he prays what he wishes of voluntary prayers two by two, and does not repeat the Witr" (Risāla of Ibn Abī Zayd, p. 34). The Prophet ﷺ said: "No two Witrs in one night" (Abū Dāwūd 1439, at-Tirmidhī 470).',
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
