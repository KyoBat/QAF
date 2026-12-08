/**
 * Quiz - Courants et Réfutations
 *
 * Ce quiz porte sur les onze leçons du cours vérifié (sectes-refutations) :
 * introduction aux divisions, Khawārij, Murji'a, Qadariyya et Jabriyya, Jahmiyya
 * et Mu'tazila, Ash'arites et Māturīdites, Chiites, soufisme, courants modernes,
 * méthode de la réfutation, athéisme contemporain. Chaque explication cite le
 * Coran, un hadith authentique numéroté, une résolution de l'Académie
 * internationale du fiqh islamique, ou l'ouvrage, le tome et la page.
 *
 * Niveau : Avancé
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'sectes-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Ḥudhayfa demanda au Prophète ﷺ que faire s\'il vivait un temps de discorde. Que lui répondit-il ?',
      ar: 'سأل حذيفة النبي ﷺ: ما تأمرني إن أدركني زمن الفتنة؟ فبم أجابه؟',
      en: 'Ḥudhayfa asked the Prophet ﷺ what to do if he lived through a time of discord. What did he answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Suis celui qui parle le mieux »', ar: 'اتبع أحسنهم كلاما', en: '"Follow the best speaker"' } },
      { id: 'b', text: { fr: '« Attache-toi à la communauté des musulmans et à leur imam »', ar: 'تلزم جماعة المسلمين وإمامهم', en: '"Hold fast to the community of the Muslims and their imam"' } },
      { id: 'c', text: { fr: '« Fonde ton propre groupe »', ar: 'أسس جماعة خاصة بك', en: '"Found your own group"' } },
      { id: 'd', text: { fr: '« Quitte l\'Islam jusqu\'à ce que cela passe »', ar: 'اترك الأمر حتى تنقضي', en: '"Leave everything until it passes"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Tu t\'attaches à la communauté des musulmans et à leur imam » ; et s\'ils n\'ont ni communauté ni imam : « Éloigne-toi de toutes ces factions » (al-Bukhārī 7084, Muslim 1847).',
      ar: 'قال النبي ﷺ: « تَلْزَمُ جَمَاعَةَ الْمُسْلِمِينَ وَإِمَامَهُمْ » (البخاري 7084، مسلم 1847).',
      en: '"You hold fast to the community of the Muslims and their imam"; and if they have neither community nor imam: "Keep away from all those factions" (al-Bukhārī 7084, Muslim 1847).',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-001',
    },
    points: 10,
    tags: ['sectes', 'jamaa', 'fitna'],
  },
  {
    id: 'sectes-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Comment le Prophète ﷺ a-t-il décrit ceux qui seraient appelés les Khawārij ?',
      ar: 'كيف وصف النبي ﷺ من سُمّوا بعد ذلك الخوارج؟',
      en: 'How did the Prophet ﷺ describe those who would be called the Khawārij?',
    },
    options: [
      { id: 'a', text: { fr: 'Des gens qui ne prient jamais', ar: 'قوم لا يصلون أبدا', en: 'People who never pray' } },
      { id: 'b', text: { fr: 'Des savants modérés', ar: 'علماء معتدلون', en: 'Moderate scholars' } },
      { id: 'c', text: { fr: 'Ils récitent le Coran sans qu\'il dépasse leur gorge, et sortent de la religion comme la flèche traverse la cible', ar: 'يقرؤون القرآن لا يجاوز تراقيهم، يمرقون من الدين كما يمرق السهم من الرمية', en: 'They recite the Quran but it does not go beyond their throats, and they pass out of the religion as an arrow passes through its target' } },
      { id: 'd', text: { fr: 'Des commerçants malhonnêtes', ar: 'تجار غشاشون', en: 'Dishonest merchants' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Vous mépriserez votre prière à côté de la leur et votre jeûne à côté du leur ; « ils récitent le Coran sans qu\'il dépasse leur gorge ; ils sortent de la religion comme la flèche traverse la cible » (al-Bukhārī 3610, Muslim 1064).',
      ar: 'قال النبي ﷺ: « يَقْرَءُونَ الْقُرْآنَ لاَ يُجَاوِزُ تَرَاقِيَهُمْ، يَمْرُقُونَ مِنَ الدِّينِ كَمَا يَمْرُقُ السَّهْمُ مِنَ الرَّمِيَّةِ » (البخاري 3610، مسلم 1064).',
      en: 'You will belittle your prayer beside theirs and your fasting beside theirs; "they recite the Quran but it does not go beyond their throats; they pass out of the religion as an arrow passes through its target" (al-Bukhārī 3610, Muslim 1064).',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-002',
    },
    points: 10,
    tags: ['sectes', 'khawarij'],
  },
  {
    id: 'sectes-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Informé que des gens de Basra niaient le destin, Ibn \'Umar déclara être innocent d\'eux.',
      ar: 'لما أُخبر ابن عمر أن قوما بالبصرة ينكرون القدر، تبرأ منهم.',
      en: 'When told that people in Basra denied the decree, Ibn \'Umar declared himself innocent of them.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. « Si tu les rencontres, dis-leur que je suis innocent d\'eux et qu\'ils sont innocents de moi » ; puis il rapporta le hadith de Jibrīl, où la foi au destin, bon ou mauvais, est un pilier de la foi (Muslim 8).',
      ar: 'صحيح: قال ابن عمر: « فَإِذَا لَقِيتَ أُولَئِكَ فَأَخْبِرْهُمْ أَنِّي بَرِيءٌ مِنْهُمْ وَأَنَّهُمْ بُرَآءُ مِنِّي » (مسلم 8).',
      en: 'True. "If you meet them, tell them that I am innocent of them and they are innocent of me"; then he narrated the hadith of Jibrīl, in which belief in the decree, good or bad, is a pillar of faith (Muslim 8).',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-004',
    },
    points: 10,
    tags: ['sectes', 'qadariyya', 'ibn-umar'],
  },
  {
    id: 'sectes-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quand les Murji\'a apparurent, Zubayd interrogea Abū Wā\'il. Quel hadith celui-ci lui rapporta-t-il ?',
      ar: 'لما ظهرت المرجئة سأل زبيد أبا وائل. فبأي حديث أجابه؟',
      en: 'When the Murji\'a appeared, Zubayd asked Abū Wā\'il. Which hadith did he narrate to him?',
    },
    options: [
      { id: 'a', text: { fr: '« Insulter un musulman est une perversité, et le combattre est mécréance »', ar: 'سباب المسلم فسوق وقتاله كفر', en: '"Insulting a Muslim is wickedness, and fighting him is disbelief"' } },
      { id: 'b', text: { fr: '« La foi n\'est que parole »', ar: 'الإيمان قول فقط', en: '"Faith is only words"' } },
      { id: 'c', text: { fr: '« Les actes ne comptent pas »', ar: 'الأعمال لا تعتبر', en: '"Deeds do not count"' } },
      { id: 'd', text: { fr: '« Tout pécheur est mécréant »', ar: 'كل عاص كافر', en: '"Every sinner is a disbeliever"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Insulter un musulman est une perversité, et le combattre est mécréance » (al-Bukhārī 48, Muslim 64) : les actes entrent dans la foi, contrairement aux Murji\'a qui les en sortaient.',
      ar: 'قال النبي ﷺ: « سِبَابُ الْمُسْلِمِ فُسُوقٌ، وَقِتَالُهُ كُفْرٌ » (البخاري 48، مسلم 64).',
      en: '"Insulting a Muslim is wickedness, and fighting him is disbelief" (al-Bukhārī 48, Muslim 64): deeds are part of faith, unlike the Murji\'a who put them outside it.',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-003',
    },
    points: 10,
    tags: ['sectes', 'murjia'],
  },
  {
    id: 'sectes-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Muḥammad ibn al-Ḥanafiyya demanda à son père \'Alī qui est le meilleur des gens après le Prophète ﷺ. Que répondit \'Alī ?',
      ar: 'سأل محمد ابن الحنفية أباه عليا: أي الناس خير بعد رسول الله ﷺ؟ فبم أجاب؟',
      en: 'Muḥammad ibn al-Ḥanafiyya asked his father \'Alī who is the best of people after the Prophet ﷺ. What did \'Alī answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Moi-même »', ar: 'أنا', en: '"Myself"' } },
      { id: 'b', text: { fr: '« Abū Bakr », puis « \'Umar »', ar: 'أبو بكر، ثم عمر', en: '"Abū Bakr", then "\'Umar"' } },
      { id: 'c', text: { fr: '« Al-\'Abbās »', ar: 'العباس', en: '"Al-\'Abbās"' } },
      { id: 'd', text: { fr: 'Il refusa de répondre', ar: 'أبى أن يجيب', en: 'He refused to answer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Abū Bakr. » — « Puis qui ? » — « \'Umar. » Craignant qu\'il ne dise \'Uthmān, il demanda : « Puis toi ? » \'Alī répondit : « Je ne suis qu\'un homme parmi les musulmans » (al-Bukhārī 3671).',
      ar: 'قال محمد ابن الحنفية: قلت لأبي: أي الناس خير بعد رسول الله ﷺ؟ قال: أبو بكر، قلت: ثم من؟ قال: ثم عمر (البخاري 3671).',
      en: '"Abū Bakr." — "Then who?" — "\'Umar." Fearing he would say \'Uthmān, he asked: "Then you?" \'Alī answered: "I am only a man among the Muslims" (al-Bukhārī 3671).',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-007',
    },
    points: 10,
    tags: ['sectes', 'compagnons', 'ali'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'sectes-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quels sont les quatre degrés du destin qu\'Ibn al-Qayyim a réunis d\'après les textes ?',
      ar: 'ما مراتب القدر الأربع التي جمعها ابن القيم من النصوص؟',
      en: 'What are the four degrees of the decree that Ibn al-Qayyim gathered from the texts?',
    },
    options: [
      { id: 'a', text: { fr: 'La prière, le jeûne, l\'aumône et le pèlerinage', ar: 'الصلاة والصيام والزكاة والحج', en: 'Prayer, fasting, charity and pilgrimage' } },
      { id: 'b', text: { fr: 'Le hasard, la nature, la chance et le sort', ar: 'المصادفة والطبيعة والحظ والنصيب', en: 'Chance, nature, luck and lot' } },
      { id: 'c', text: { fr: 'L\'intention, la parole, l\'acte et la récompense', ar: 'النية والقول والعمل والجزاء', en: 'Intention, word, deed and reward' } },
      { id: 'd', text: { fr: 'La science d\'Allah, l\'écriture, la volonté et la création', ar: 'العلم والكتابة والمشيئة والخلق', en: 'Allah\'s knowledge, the writing, the will and the creation' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn al-Qayyim, Shifā\' al-\'Alīl, chapitre 10, t. 1 p. 100 : la science d\'Allah qui embrasse tout [Al-An\'am : 59], l\'écriture cinquante mille ans avant la création des cieux et de la terre (Muslim 2653), la volonté [At-Takwir : 29] et la création.',
      ar: 'ذكر ابن القيم مراتب القدر الأربع: العلم والكتابة والمشيئة والخلق (شفاء العليل، الباب 10، ج 1 ص 100)، والكتابة « قَبْلَ أَنْ يَخْلُقَ السَّمَوَاتِ وَالأَرْضَ بِخَمْسِينَ أَلْفَ سَنَةٍ » (مسلم 2653) [الأنعام: 59] [التكوير: 29].',
      en: 'Ibn al-Qayyim, Shifā\' al-\'Alīl, chapter 10, vol. 1 p. 100: Allah\'s knowledge encompassing all [Al-An\'am : 59], the writing fifty thousand years before the creation of the heavens and the earth (Muslim 2653), the will [At-Takwir : 29] and the creation.',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-004',
    },
    points: 15,
    tags: ['sectes', 'qadar', 'degres'],
  },
  {
    id: 'sectes-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Selon ash-Shahrastānī, comment les Mu\'tazila appelaient-ils la négation des attributs d\'Allah et la création des actes par l\'homme ?',
      ar: 'بحسب الشهرستاني، بم سمّى المعتزلة نفي الصفات وخلق العبد أفعاله؟',
      en: 'According to ash-Shahrastānī, what did the Mu\'tazila call the denial of Allah\'s attributes and man\'s creation of his acts?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'unicité (tawḥīd) et la justice (\'adl)', ar: 'التوحيد والعدل', en: 'Oneness (tawḥīd) and justice (\'adl)' } },
      { id: 'b', text: { fr: 'La foi et l\'islam', ar: 'الإيمان والإسلام', en: 'Faith and islam' } },
      { id: 'c', text: { fr: 'La sunna et la communauté', ar: 'السنة والجماعة', en: 'Sunna and community' } },
      { id: 'd', text: { fr: 'La patience et la gratitude', ar: 'الصبر والشكر', en: 'Patience and gratitude' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ils appelaient la négation des attributs « l\'unicité » (tawḥīd) et la création des actes par l\'homme « la justice » (\'adl) (ash-Shahrastānī, al-Milal wa-n-Niḥal, t. 1 p. 45). Les mots étaient beaux, le contenu contraire aux textes.',
      ar: 'ذكر الشهرستاني أنهم سمّوا نفي الصفات توحيدا، وخلق العبد أفعاله عدلا (الملل والنحل، ج 1 ص 45).',
      en: 'They called the denial of attributes "oneness" (tawḥīd) and man\'s creation of his acts "justice" (\'adl) (ash-Shahrastānī, al-Milal wa-n-Niḥal, vol. 1 p. 45). The words were fine, the content contrary to the texts.',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-005',
    },
    points: 15,
    tags: ['sectes', 'mutazila'],
  },
  {
    id: 'sectes-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Trois hommes voulaient l\'un prier toute la nuit, l\'autre jeûner sans arrêt, le troisième ne jamais se marier. Que dit le Prophète ﷺ ?',
      ar: 'أراد ثلاثة رجال: أحدهم أن يصلي الليل أبدا، والآخر أن يصوم الدهر، والثالث ألا يتزوج. فماذا قال النبي ﷺ؟',
      en: 'Three men wanted, one to pray all night, another to fast without break, the third never to marry. What did the Prophet ﷺ say?',
    },
    options: [
      { id: 'a', text: { fr: 'Il les félicita pour leur zèle', ar: 'أثنى على اجتهادهم', en: 'He praised their zeal' } },
      { id: 'b', text: { fr: 'Il leur demanda d\'aller vivre dans le désert', ar: 'أمرهم أن يعتزلوا في البادية', en: 'He told them to go live in the desert' } },
      { id: 'c', text: { fr: '« Je jeûne et je romps, je prie et je dors, et j\'épouse des femmes : celui qui se détourne de ma Sunna n\'est pas des miens »', ar: 'أصوم وأفطر وأصلي وأرقد وأتزوج النساء، فمن رغب عن سنتي فليس مني', en: '"I fast and break my fast, I pray and I sleep, and I marry women: whoever turns away from my Sunna is not of me"' } },
      { id: 'd', text: { fr: 'Il ne dit rien', ar: 'لم يقل شيئا', en: 'He said nothing' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Mais moi, je jeûne et je romps, je prie et je dors, et j\'épouse des femmes : celui qui se détourne de ma Sunna n\'est pas des miens » (al-Bukhārī 5063, Muslim 1401). L\'adoration suit la Sunna, pas l\'excès.',
      ar: 'قال النبي ﷺ: « لَكِنِّي أَصُومُ وَأُفْطِرُ، وَأُصَلِّي وَأَرْقُدُ وَأَتَزَوَّجُ النِّسَاءَ، فَمَنْ رَغِبَ عَنْ سُنَّتِي فَلَيْسَ مِنِّي » (البخاري 5063، مسلم 1401).',
      en: '"But I fast and break my fast, I pray and I sleep, and I marry women: whoever turns away from my Sunna is not of me" (al-Bukhārī 5063, Muslim 1401). Worship follows the Sunna, not excess.',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-008',
    },
    points: 15,
    tags: ['sectes', 'soufisme', 'sunna'],
  },
  {
    id: 'sectes-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'a décidé l\'Académie internationale du fiqh islamique (résolution n° 4, Djeddah, 1985) sur la doctrine de Mirza Ghulām Aḥmad al-Qādiyānī ?',
      ar: 'ماذا قرر المجمع الدولي للفقه الإسلامي (القرار رقم 4، جدة، 1985) في دعوى ميرزا غلام أحمد القادياني؟',
      en: 'What did the International Islamic Fiqh Academy decide (resolution no. 4, Jeddah, 1985) on the doctrine of Mirza Ghulām Aḥmad al-Qādiyānī?',
    },
    options: [
      { id: 'a', text: { fr: 'Que c\'est une école de fiqh parmi d\'autres', ar: 'أنها مذهب فقهي كغيرها', en: 'That it is one school of fiqh among others' } },
      { id: 'b', text: { fr: 'Que sa prétention à la prophétie et ses partisans sont hors de l\'Islam : c\'est une apostasie', ar: 'أن ادعاءه النبوة ردة، وأنه وأتباعه خارجون عن الإسلام', en: 'That his claim to prophethood is apostasy and he and his followers are outside Islam' } },
      { id: 'c', text: { fr: 'Qu\'il faut attendre l\'avis d\'un tribunal civil', ar: 'ينتظر حكم محكمة مدنية', en: 'That one must await a civil court\'s view' } },
      { id: 'd', text: { fr: 'Rien : l\'Académie ne s\'est pas prononcée', ar: 'لم يقرر المجمع شيئا', en: 'Nothing: the Academy did not rule' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La résolution n° 4 (2/4), 2ᵉ session (Djeddah, 1985), le déclare apostat, lui et ses partisans, hors de l\'Islam, et précise qu\'un tribunal non musulman ne peut statuer sur l\'islam d\'une personne. Muḥammad ﷺ est « le messager d\'Allah et le dernier des prophètes » [Al-Ahzab : 40] (al-Bukhārī 3535).',
      ar: 'قرر المجمع في قراره رقم 4 (2/4)، الدورة الثانية (جدة، 1985)، أن ادعاءه النبوة ردة، وأنه وأتباعه مرتدون خارجون عن الإسلام، وأن المحكمة غير المسلمة لا تحكم في الإسلام والردة، والنبي ﷺ خاتم النبيين [الأحزاب: 40] (البخاري 3535).',
      en: 'Resolution no. 4 (2/4), 2nd session (Jeddah, 1985), declares him and his followers apostates, outside Islam, and states that a non-Muslim court cannot rule on a person\'s Islam. Muḥammad ﷺ is "the Messenger of Allah and last of the prophets" [Al-Ahzab : 40] (al-Bukhārī 3535).',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-009',
    },
    points: 15,
    tags: ['sectes', 'qadianiyya', 'iifa'],
  },
  {
    id: 'sectes-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quand des gens saluèrent le Prophète ﷺ par une injure et que \'Ā\'isha leur répondit durement, que lui dit-il ?',
      ar: 'لما سلّم قوم على النبي ﷺ بالشتم فردّت عليهم عائشة بشدة، ماذا قال لها؟',
      en: 'When some people greeted the Prophet ﷺ with an insult and \'Ā\'isha answered them harshly, what did he tell her?',
    },
    options: [
      { id: 'a', text: { fr: '« Allah est Doux, Il aime la douceur en toute chose »', ar: 'إن الله رفيق يحب الرفق في الأمر كله', en: '"Allah is Gentle, He loves gentleness in all matters"' } },
      { id: 'b', text: { fr: '« Tu as bien fait de les insulter »', ar: 'أحسنت في سبّهم', en: '"You did well to insult them"' } },
      { id: 'c', text: { fr: '« Chasse-les de Médine »', ar: 'أخرجيهم من المدينة', en: '"Drive them out of Medina"' } },
      { id: 'd', text: { fr: '« Ne leur parle plus jamais »', ar: 'لا تكلميهم أبدا', en: '"Never speak to them again"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Ô \'Ā\'isha, Allah est Doux, Il aime la douceur en toute chose » (al-Bukhārī 6927). Réfuter une erreur se fait avec science, justice et douceur.',
      ar: 'قال النبي ﷺ: « يَا عَائِشَةُ إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الأَمْرِ كُلِّهِ » (البخاري 6927).',
      en: '"O \'Ā\'isha, Allah is Gentle, He loves gentleness in all matters" (al-Bukhārī 6927). Refuting an error is done with knowledge, justice and gentleness.',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-010',
    },
    points: 15,
    tags: ['sectes', 'methode', 'douceur'],
  },
  {
    id: 'sectes-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Le diable fait naître la question : « Qui a créé ton Seigneur ? ». Que faire, d\'après le Prophète ﷺ ?',
      ar: 'إذا وسوس الشيطان: من خلق ربك؟ فماذا يفعل المسلم بحسب قول النبي ﷺ؟',
      en: 'The devil raises the question: "Who created your Lord?". What should one do, according to the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: 'Discuter longuement avec lui', ar: 'يجادله طويلا', en: 'Argue with him at length' } },
      { id: 'b', text: { fr: 'Abandonner la prière', ar: 'يترك الصلاة', en: 'Abandon prayer' } },
      { id: 'c', text: { fr: 'Chercher refuge auprès d\'Allah et s\'arrêter là', ar: 'يستعيذ بالله ولينته', en: 'Seek refuge with Allah and stop there' } },
      { id: 'd', text: { fr: 'Ne rien faire, c\'est sans importance', ar: 'لا يفعل شيئا فلا أهمية لذلك', en: 'Do nothing, it does not matter' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Le diable vient à l\'un de vous et dit : Qui a créé ceci ? Qui a créé cela ? jusqu\'à dire : Qui a créé ton Seigneur ? Quand il en arrive là, qu\'il cherche refuge auprès d\'Allah et qu\'il s\'arrête » (al-Bukhārī 3276, Muslim 134). Le rejet de ces pensées est un signe de foi (Muslim 132).',
      ar: 'قال النبي ﷺ: « حَتَّى يَقُولَ مَنْ خَلَقَ رَبَّكَ فَإِذَا بَلَغَهُ فَلْيَسْتَعِذْ بِاللَّهِ، وَلْيَنْتَهِ » (البخاري 3276، مسلم 134)، وكراهة ذلك صريح الإيمان (مسلم 132).',
      en: '"The devil comes to one of you and says: Who created this? Who created that? until he says: Who created your Lord? When he reaches that, let him seek refuge with Allah and stop" (al-Bukhārī 3276, Muslim 134). Rejecting such thoughts is a sign of faith (Muslim 132).',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-011',
    },
    points: 15,
    tags: ['sectes', 'doutes', 'waswasa'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'sectes-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Qu\'écrit Ibn Taymiyya sur le fait de déclarer une personne précise mécréante ?',
      ar: 'ماذا كتب ابن تيمية في تكفير المعيّن؟',
      en: 'What does Ibn Taymiyya write about declaring a specific person a disbeliever?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'il le fait facilement pour tout pécheur', ar: 'أنه يكفّر كل عاص بسهولة', en: 'That he readily does so for any sinner' } },
      { id: 'b', text: { fr: 'Qu\'il est de ceux qui l\'interdisent le plus fermement, à moins de savoir que la preuve du Messager s\'est établie contre elle', ar: 'أنه من أعظم الناس نهيا عن أن يُنسب معيّن إلى تكفير إلا إذا عُلم أنه قامت عليه الحجة الرسالية', en: 'That he is among those who forbid it most firmly, unless it is known that the proof brought by the Messenger has been established against that person' } },
      { id: 'c', text: { fr: 'Que seule la parole compte, jamais l\'intention', ar: 'أن العبرة باللفظ وحده دون القصد', en: 'That only words count, never intention' } },
      { id: 'd', text: { fr: 'Qu\'il laisse chacun en décider', ar: 'أنه يترك ذلك لكل أحد', en: 'That he leaves it to everyone to decide' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Je suis de ceux qui interdisent le plus fermement d\'attribuer à une personne précise la mécréance, la perversité ou la désobéissance, à moins de savoir que la preuve venue du Messager s\'est établie contre elle » (Ibn Taymiyya, Majmū\' al-Fatāwā, t. 3 p. 229). Il faut distinguer le jugement général et la personne précise (t. 3 p. 230).',
      ar: 'قال ابن تيمية: إني من أعظم الناس نهيا عن أن يُنسب معيّن إلى تكفير وتفسيق ومعصية، إلا إذا عُلم أنه قد قامت عليه الحجة الرسالية (مجموع الفتاوى، ج 3 ص 229)، ويجب التفريق بين الإطلاق والتعيين (ج 3 ص 230).',
      en: '"I am among those who most firmly forbid attributing disbelief, wickedness or disobedience to a specific person, unless it is known that the proof brought by the Messenger has been established against him" (Ibn Taymiyya, Majmū\' al-Fatāwā, vol. 3 p. 229). One must distinguish the general judgement from the specific person (vol. 3 p. 230).',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-001',
    },
    points: 20,
    tags: ['sectes', 'takfir', 'ibn-taymiyya'],
  },
  {
    id: 'sectes-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Dans al-Ibāna, à qui al-Ash\'arī dit-il se rattacher dans sa croyance ?',
      ar: 'في الإبانة، بمن قال الأشعري إنه يتمسك في معتقده؟',
      en: 'In al-Ibāna, to whom does al-Ash\'arī say he holds in his creed?',
    },
    options: [
      { id: 'a', text: { fr: 'Aux philosophes grecs', ar: 'بالفلاسفة اليونان', en: 'To the Greek philosophers' } },
      { id: 'b', text: { fr: 'Aux Mu\'tazila, ses anciens maîtres', ar: 'بالمعتزلة شيوخه الأوائل', en: 'To the Mu\'tazila, his former teachers' } },
      { id: 'c', text: { fr: 'Au Livre, à la Sunna, aux Compagnons, aux Successeurs et aux imams du hadith, et à ce que disait Aḥmad ibn Ḥanbal', ar: 'بكتاب ربنا وسنة نبينا وما روي عن الصحابة والتابعين وأئمة الحديث، وبما كان يقول به أحمد بن حنبل', en: 'To the Book, the Sunna, the Companions, the Successors and the imams of hadith, and to what Aḥmad ibn Ḥanbal said' } },
      { id: 'd', text: { fr: 'À sa seule raison', ar: 'بعقله وحده', en: 'To his reason alone' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Notre parole et notre religion consistent à nous attacher au Livre de notre Seigneur, à la Sunna de notre Prophète ﷺ, et à ce qui est rapporté des Compagnons, des Successeurs et des imams du hadith… Et nous disons ce que disait Abū \'Abd Allāh Aḥmad ibn Ḥanbal » (al-Ash\'arī, al-Ibāna \'an Uṣūl ad-Diyāna, p. 201).',
      ar: 'قال الأشعري: قولنا الذي نقول به، وديانتنا التي ندين بها التمسك بكتاب ربنا عز وجل، وسنة نبينا عليه السلام، وما روي عن الصحابة والتابعين وأئمة المحدثين... وبما كان يقول به أبو عبد الله أحمد بن محمد بن حنبل قائلون (الإبانة عن أصول الديانة، ص 201).',
      en: '"Our statement and our religion is to hold fast to the Book of our Lord, the Sunna of our Prophet ﷺ, and what is reported from the Companions, the Successors and the imams of hadith… And we say what Abū \'Abd Allāh Aḥmad ibn Ḥanbal said" (al-Ash\'arī, al-Ibāna \'an Uṣūl ad-Diyāna, p. 201).',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-006',
    },
    points: 20,
    tags: ['sectes', 'ashari', 'ibana'],
  },
  {
    id: 'sectes-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelle parole d\'Ibn \'Umar sur la méthode des Khawārij al-Bukhārī place-t-il en tête de son chapitre sur eux ?',
      ar: 'ما قول ابن عمر في منهج الخوارج الذي جعله البخاري في ترجمة الباب؟',
      en: 'Which statement of Ibn \'Umar about the method of the Khawārij does al-Bukhārī place at the head of his chapter on them?',
    },
    options: [
      { id: 'a', text: { fr: '« Ils sont allés vers des versets révélés au sujet des mécréants et les ont appliqués aux croyants »', ar: 'انطلقوا إلى آيات نزلت في الكفار فجعلوها على المؤمنين', en: '"They went to verses revealed about the disbelievers and applied them to the believers"' } },
      { id: 'b', text: { fr: '« Ils ne lisaient jamais le Coran »', ar: 'كانوا لا يقرؤون القرآن', en: '"They never read the Quran"' } },
      { id: 'c', text: { fr: '« Ils étaient trop indulgents »', ar: 'كانوا متساهلين', en: '"They were too lenient"' } },
      { id: 'd', text: { fr: '« Ils suivaient les savants de leur temps »', ar: 'كانوا يتبعون علماء زمانهم', en: '"They followed the scholars of their time"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Ils sont allés vers des versets révélés au sujet des mécréants et les ont appliqués aux croyants » (al-Bukhārī, Ṣaḥīḥ, chapitre « Combattre les Khawārij », éd. as-Sulṭāniyya, t. 9 p. 16).',
      ar: 'قال ابن عمر: إنهم انطلقوا إلى آيات نزلت في الكفار فجعلوها على المؤمنين (البخاري، الصحيح، باب قتل الخوارج والملحدين، ط السلطانية، ج 9 ص 16).',
      en: '"They went to verses revealed about the disbelievers and applied them to the believers" (al-Bukhārī, Ṣaḥīḥ, chapter "Fighting the Khawārij", as-Sulṭāniyya ed., vol. 9 p. 16).',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-002',
    },
    points: 20,
    tags: ['sectes', 'khawarij', 'ibn-umar'],
  },
  {
    id: 'sectes-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Sur quoi tout enfant naît-il, d\'après le Prophète ﷺ ?',
      ar: 'على أي شيء يولد كل مولود بحسب قول النبي ﷺ؟',
      en: 'Upon what is every child born, according to the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: 'Sur le doute', ar: 'على الشك', en: 'Upon doubt' } },
      { id: 'b', text: { fr: 'Sur la religion de ses ancêtres', ar: 'على دين أجداده', en: 'Upon the religion of his ancestors' } },
      { id: 'c', text: { fr: 'Sans aucune disposition', ar: 'بلا فطرة', en: 'With no disposition at all' } },
      { id: 'd', text: { fr: 'Sur la fiṭra, la saine nature ; ce sont ses parents qui le font juif, chrétien ou mazdéen', ar: 'على الفطرة، فأبواه يهودانه أو ينصرانه أو يمجسانه', en: 'Upon the fiṭra, the sound nature; it is his parents who make him a Jew, a Christian or a Magian' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Il n\'est d\'enfant qui ne naisse sur la fiṭra ; ce sont ses parents qui le font juif, chrétien ou mazdéen » (al-Bukhārī 1358, Muslim 2658).',
      ar: 'قال النبي ﷺ: « مَا مِنْ مَوْلُودٍ إِلاَّ يُولَدُ عَلَى الْفِطْرَةِ، فَأَبَوَاهُ يُهَوِّدَانِهِ أَوْ يُنَصِّرَانِهِ أَوْ يُمَجِّسَانِهِ » (البخاري 1358، مسلم 2658).',
      en: '"There is no child but is born upon the fiṭra; it is his parents who make him a Jew, a Christian or a Magian" (al-Bukhārī 1358, Muslim 2658).',
    },
    reference: {
      courseSlug: 'sectes-refutations',
      lessonId: 'sectes-011',
    },
    points: 20,
    tags: ['sectes', 'fitra', 'atheisme'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizSectesRefutations: Quiz = {
  id: 'quiz-sectes-refutations',
  type: 'module',
  courseSlug: 'sectes-refutations',
  level: 'advanced',
  title: {
    fr: 'Quiz : Courants et Réfutations',
    ar: 'اختبار: الفرق والرد عليها',
    en: 'Quiz: Sects and Refutations',
  },
  description: {
    fr: 'Testez vos connaissances sur les grands courants apparus dans l\'histoire de l\'Islam, leurs thèses, les textes qui y répondent et la méthode juste pour réfuter.',
    ar: 'اختبر معلوماتك عن الفرق التي ظهرت في تاريخ الإسلام وأقوالها والنصوص التي ترد عليها والمنهج الصحيح في الرد.',
    en: 'Test your knowledge of the main sects that appeared in Islamic history, their claims, the texts that answer them and the right method of refutation.',
  },
  instructions: {
    fr: 'Chaque explication cite sa source : Coran, hadith numéroté, résolution de l\'Académie, ou ouvrage, tome et page. Pour approfondir ces questions délicates, rapproche-toi des savants et des enseignants de confiance.',
    ar: 'كل شرح يذكر مصدره: القرآن، أو حديثا برقمه، أو قرار المجمع، أو الكتاب والجزء والصفحة. وللتعمق في هذه المسائل الدقيقة ارجع إلى العلماء والمعلمين الموثوقين.',
    en: 'Each explanation gives its source: Quran, numbered hadith, Academy resolution, or book, volume and page. To go deeper into these delicate questions, turn to trusted scholars and teachers.',
  },
  questions,
  duration: 12,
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

export default quizSectesRefutations;
