/**
 * Quiz Seerah - Module 3 : Médine et l'État Islamique
 *
 * Ce quiz porte sur les onze leçons du module : la mosquée et la fraternité,
 * la Constitution de Médine, Badr, Uḥud, les Coalisés, al-Ḥudaybiya, Khaybar,
 * les épouses du Prophète ﷺ, les lettres aux rois, la conquête de La Mecque, Ḥunayn.
 * Chaque explication renvoie au Coran ou à un hadith authentique numéroté.
 *
 * Niveau : Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'seerah3-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Sa\'d ibn ar-Rabī\' offrit à son frère émigré la moitié de ses biens. Que lui répondit \'Abd ar-Raḥmān ibn \'Awf ?',
      ar: 'عرض سعد بن الربيع على أخيه المهاجر نصف ماله. فبم أجابه عبد الرحمن بن عوف؟',
      en: 'Sa\'d ibn ar-Rabī\' offered his emigrant brother half his wealth. What did \'Abd ar-Raḥmān ibn \'Awf answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Il accepta et partagea l\'argent avec la Ṣuffa', ar: 'قبل وقسم المال على أهل الصفة', en: 'He accepted and shared the money with the Ṣuffa' } },
      { id: 'b', text: { fr: 'Il demanda l\'avis du Prophète ﷺ', ar: 'استشار النبي ﷺ', en: 'He asked the Prophet ﷺ for advice' } },
      { id: 'c', text: { fr: 'Il demanda plutôt un terrain', ar: 'طلب أرضا بدل ذلك', en: 'He asked for land instead' } },
      { id: 'd', text: { fr: '« Qu\'Allah te bénisse dans ta famille et tes biens ! Où est votre marché ? »', ar: '« بَارَكَ اللَّهُ لَكَ فِي أَهْلِكَ وَمَالِكَ، أَيْنَ سُوقُكُمْ »', en: '"May Allah bless you in your family and your wealth! Where is your market?"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Il refusa d\'être une charge : il alla au marché des Banū Qaynuqā\', commerça, et finit par se marier (al-Bukhārī 3780).',
      ar: 'قال: « بَارَكَ اللَّهُ لَكَ فِي أَهْلِكَ وَمَالِكَ، أَيْنَ سُوقُكُمْ »، فدلّوه على سوق بني قينقاع (البخاري 3780).',
      en: 'He refused to be a burden: he went to the market of the Banū Qaynuqā\', traded, and in time got married (al-Bukhārī 3780).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-014',
    },
    points: 10,
    tags: ['seerah', 'fraternite', 'ansar'],
  },
  {
    id: 'seerah3-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Vers quelle direction les musulmans priaient-ils à Médine, avant de se tourner vers la Ka\'ba ?',
      ar: 'إلى أي جهة كان المسلمون يصلون في المدينة قبل التحول إلى الكعبة؟',
      en: 'In which direction did the Muslims pray in Medina before turning to the Ka\'ba?',
    },
    options: [
      { id: 'a', text: { fr: 'Vers le soleil levant', ar: 'إلى مطلع الشمس', en: 'Towards the rising sun' } },
      { id: 'b', text: { fr: 'Vers le mont Uḥud', ar: 'إلى جبل أحد', en: 'Towards Mount Uḥud' } },
      { id: 'c', text: { fr: 'Vers Bayt al-Maqdis (Jérusalem)', ar: 'إلى بيت المقدس', en: 'Towards Bayt al-Maqdis (Jerusalem)' } },
      { id: 'd', text: { fr: 'Vers le Yémen', ar: 'إلى اليمن', en: 'Towards Yemen' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Il pria vers Bayt al-Maqdis seize ou dix-sept mois, et il aimait que sa qibla soit tournée vers la Maison ; puis Allah le tourna vers la Ka\'ba (al-Bukhārī 40 ; Al-Baqarah 144).',
      ar: '« صَلَّى قِبَلَ بَيْتِ الْمَقْدِسِ سِتَّةَ عَشَرَ شَهْرًا، أَوْ سَبْعَةَ عَشَرَ شَهْرًا » (البخاري 40)، ثم حوّله الله إلى الكعبة [البقرة: 144].',
      en: 'He prayed towards Bayt al-Maqdis for sixteen or seventeen months, and he loved for his qibla to be towards the House; then Allah turned him towards the Ka\'ba (al-Bukhārī 40; Al-Baqarah 144).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-014',
    },
    points: 10,
    tags: ['seerah', 'qibla', 'medine'],
  },
  {
    id: 'seerah3-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Qui dit au Prophète ﷺ, avant Badr : « Nous combattrons à ta droite et à ta gauche, devant toi et derrière toi » ?',
      ar: 'من قال للنبي ﷺ قبل بدر: نقاتل عن يمينك وعن شمالك وبين يديك وخلفك؟',
      en: 'Who said to the Prophet ﷺ before Badr: "We will fight on your right and on your left, in front of you and behind you"?',
    },
    options: [
      { id: 'a', text: { fr: 'Khālid ibn al-Walīd', ar: 'خالد بن الوليد', en: 'Khālid ibn al-Walīd' } },
      { id: 'b', text: { fr: 'Al-Miqdād ibn al-Aswad', ar: 'المقداد بن الأسود', en: 'Al-Miqdād ibn al-Aswad' } },
      { id: 'c', text: { fr: 'Abū Sufyān', ar: 'أبو سفيان', en: 'Abū Sufyān' } },
      { id: 'd', text: { fr: '\'Abd Allāh ibn Ubayy', ar: 'عبد الله بن أبي', en: '\'Abd Allāh ibn Ubayy' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Mas\'ūd aurait voulu vivre cette scène plus que tout : le visage du Prophète ﷺ s\'illumina en entendant al-Miqdād (al-Bukhārī 3952).',
      ar: 'قال ابن مسعود: « فَرَأَيْتُ النَّبِيَّ ﷺ أَشْرَقَ وَجْهُهُ وَسَرَّهُ » (البخاري 3952).',
      en: 'Ibn Mas\'ūd would have loved to live that scene more than anything: the Prophet\'s ﷺ face lit up on hearing al-Miqdād (al-Bukhārī 3952).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-016',
    },
    points: 10,
    tags: ['seerah', 'badr', 'miqdad'],
  },
  {
    id: 'seerah3-q004',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'À al-Ḥudaybiya, le Prophète ﷺ accepta d\'écrire « En Ton nom, ô Allah » à la place de « Au nom d\'Allah, le Tout Miséricordieux, le Très Miséricordieux ».',
      ar: 'في الحديبية قبل النبي ﷺ أن يُكتب: باسمك اللهم، بدل: بسم الله الرحمن الرحيم.',
      en: 'At al-Ḥudaybiya, the Prophet ﷺ agreed to write "In Your name, O Allah" instead of "In the name of Allah, the Most Merciful, the Especially Merciful".',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. Suhayl refusa « le Tout Miséricordieux » ; les musulmans voulaient insister, mais le Prophète ﷺ dit : « Écris : En Ton nom, ô Allah » (al-Bukhārī 2731).',
      ar: 'صحيح: قال النبي ﷺ: « اكْتُبْ بِاسْمِكَ اللَّهُمَّ » (البخاري 2731).',
      en: 'True. Suhayl refused "the Most Merciful"; the Muslims wanted to insist, but the Prophet ﷺ said: "Write: In Your name, O Allah" (al-Bukhārī 2731).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-019',
    },
    points: 10,
    tags: ['seerah', 'hudaybiya', 'traite'],
  },
  {
    id: 'seerah3-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quel ordre le Prophète ﷺ donna-t-il aux archers, le jour d\'Uḥud ?',
      ar: 'بم أمر النبي ﷺ الرماة يوم أحد؟',
      en: 'What order did the Prophet ﷺ give the archers on the day of Uḥud?',
    },
    options: [
      { id: 'a', text: { fr: 'Poursuivre l\'ennemi dès qu\'il fuirait', ar: 'أن يلاحقوا العدو إذا فرّ', en: 'To chase the enemy as soon as it fled' } },
      { id: 'b', text: { fr: 'Ramasser le butin en premier', ar: 'أن يجمعوا الغنيمة أولا', en: 'To collect the spoils first' } },
      { id: 'c', text: { fr: 'Rentrer à Médine si la bataille tournait mal', ar: 'أن يرجعوا إلى المدينة إن ساءت المعركة', en: 'To go back to Medina if the battle went badly' } },
      { id: 'd', text: { fr: 'Ne pas quitter leur place, même s\'ils voyaient les oiseaux emporter les musulmans', ar: 'ألا يبرحوا مكانهم ولو رأوا الطير تخطف المسلمين', en: 'Not to leave their place, even if they saw birds snatching the Muslims' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Même si vous voyez les oiseaux nous emporter, ne quittez pas votre place » ; la plupart descendirent pour le butin, et soixante-dix musulmans tombèrent (al-Bukhārī 3039).',
      ar: 'قال: « إِنْ رَأَيْتُمُونَا تَخْطَفُنَا الطَّيْرُ، فَلاَ تَبْرَحُوا مَكَانَكُمْ هَذَا حَتَّى أُرْسِلَ إِلَيْكُمْ » (البخاري 3039).',
      en: '"Even if you see birds snatching us away, do not leave your place"; most of them went down for the spoils, and seventy Muslims fell (al-Bukhārī 3039).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-017',
    },
    points: 10,
    tags: ['seerah', 'uhud', 'archers'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'seerah3-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Un juif de Médine vint se plaindre qu\'un musulman l\'avait giflé. Qu\'a fait le Prophète ﷺ ?',
      ar: 'جاء يهودي من المدينة يشتكي أن مسلما لطمه. فماذا فعل النبي ﷺ؟',
      en: 'A Jew of Medina came to complain that a Muslim had slapped him. What did the Prophet ﷺ do?',
    },
    options: [
      { id: 'a', text: { fr: 'Il demanda au juif de quitter Médine', ar: 'أمر اليهودي بالخروج من المدينة', en: 'He told the Jew to leave Medina' } },
      { id: 'b', text: { fr: 'Il ne dit rien', ar: 'لم يقل شيئا', en: 'He said nothing' } },
      { id: 'c', text: { fr: 'Il fit venir le musulman, l\'interrogea et dit : « Ne me préférez pas à Moïse »', ar: 'دعا المسلم فسأله ثم قال: « لاَ تُخَيِّرُونِي عَلَى مُوسَى »', en: 'He summoned the Muslim, questioned him and said: "Do not prefer me over Moses"' } },
      { id: 'd', text: { fr: 'Il renvoya le juif sans l\'écouter', ar: 'صرف اليهودي ولم يسمع منه', en: 'He sent the Jew away without listening' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le juif fut écouté, le musulman interrogé, puis le Prophète ﷺ dit : « Ne me préférez pas à Moïse » (al-Bukhārī 2411).',
      ar: '« فَدَعَا النَّبِيُّ ﷺ الْمُسْلِمَ فَسَأَلَهُ عَنْ ذَلِكَ، فَأَخْبَرَهُ فَقَالَ النَّبِيُّ ﷺ لاَ تُخَيِّرُونِي عَلَى مُوسَى » (البخاري 2411).',
      en: 'The Jew was heard, the Muslim was questioned, then the Prophet ﷺ said: "Do not prefer me over Moses" (al-Bukhārī 2411).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-015',
    },
    points: 15,
    tags: ['seerah', 'medine', 'justice'],
  },
  {
    id: 'seerah3-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'La nuit des Coalisés, Ḥudhayfa avait Abū Sufyān à portée de flèche. Pourquoi ne tira-t-il pas ?',
      ar: 'في ليلة الأحزاب كان أبو سفيان في مرمى سهم حذيفة. فلماذا لم يرمه؟',
      en: 'On the night of the Confederates, Ḥudhayfa had Abū Sufyān within arrow range. Why did he not shoot?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Sufyān était déjà musulman', ar: 'كان أبو سفيان قد أسلم', en: 'Abū Sufyān was already Muslim' } },
      { id: 'b', text: { fr: 'Il se souvint de l\'ordre : « Ne les excite pas contre moi »', ar: 'تذكّر قوله: « وَلاَ تَذْعَرْهُمْ عَلَىَّ »', en: 'He remembered the order: "Do not stir them up against me"' } },
      { id: 'c', text: { fr: 'Il n\'avait plus de flèches', ar: 'لم يبق معه سهم', en: 'He had no arrows left' } },
      { id: 'd', text: { fr: 'Le vent l\'en empêcha', ar: 'منعته الريح', en: 'The wind prevented him' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Si je l\'avais visé, je l\'aurais atteint » ; mais il se souvint de la consigne du Prophète ﷺ (Muslim 1788).',
      ar: 'قال حذيفة: « فَذَكَرْتُ قَوْلَ رَسُولِ اللَّهِ ﷺ وَلاَ تَذْعَرْهُمْ عَلَىَّ . وَلَوْ رَمَيْتُهُ لأَصَبْتُهُ » (مسلم 1788).',
      en: '"Had I shot him, I would have hit him"; but he remembered the Prophet\'s ﷺ instruction (Muslim 1788).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-018',
    },
    points: 15,
    tags: ['seerah', 'ahzab', 'hudhayfa'],
  },
  {
    id: 'seerah3-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'À al-Ḥudaybiya, personne ne se levait pour sacrifier. Qui conseilla au Prophète ﷺ de sortir, de sacrifier ses bêtes et de se raser sans parler à personne ?',
      ar: 'في الحديبية لم يقم أحد لينحر. فمن أشار على النبي ﷺ أن يخرج فينحر بدنه ويحلق دون أن يكلم أحدا؟',
      en: 'At al-Ḥudaybiya, no one got up to sacrifice. Who advised the Prophet ﷺ to go out, sacrifice his animals and shave without speaking to anyone?',
    },
    options: [
      { id: 'a', text: { fr: 'Umm Salama', ar: 'أم سلمة', en: 'Umm Salama' } },
      { id: 'b', text: { fr: '\'Umar ibn al-Khaṭṭāb', ar: 'عمر بن الخطاب', en: '\'Umar ibn al-Khaṭṭāb' } },
      { id: 'c', text: { fr: 'Abū Bakr', ar: 'أبو بكر', en: 'Abū Bakr' } },
      { id: 'd', text: { fr: 'Suhayl ibn \'Amr', ar: 'سهيل بن عمرو', en: 'Suhayl ibn \'Amr' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Il suivit son conseil ; en le voyant, tous se levèrent, sacrifièrent et se rasèrent (al-Bukhārī 2731).',
      ar: 'قالت أم سلمة: « اخْرُجْ ثُمَّ لاَ تُكَلِّمْ أَحَدًا مِنْهُمْ كَلِمَةً حَتَّى تَنْحَرَ بُدْنَكَ، وَتَدْعُوَ حَالِقَكَ فَيَحْلِقَكَ » (البخاري 2731).',
      en: 'He followed her advice; seeing him, they all got up, sacrificed and shaved (al-Bukhārī 2731).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-019',
    },
    points: 15,
    tags: ['seerah', 'hudaybiya', 'umm-salama'],
  },
  {
    id: 'seerah3-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'En remettant l\'étendard de Khaybar à \'Alī, quelle mission le Prophète ﷺ lui donna-t-il d\'abord ?',
      ar: 'لما أعطى النبي ﷺ الراية عليا يوم خيبر، بم أوصاه أولا؟',
      en: 'When he gave \'Alī the banner at Khaybar, what mission did the Prophet ﷺ give him first?',
    },
    options: [
      { id: 'a', text: { fr: 'Détruire leurs forteresses', ar: 'أن يهدم حصونهم', en: 'To destroy their fortresses' } },
      { id: 'b', text: { fr: 'Capturer leurs chefs', ar: 'أن يأسر رؤساءهم', en: 'To capture their leaders' } },
      { id: 'c', text: { fr: 'Rapporter le butin', ar: 'أن يأتي بالغنيمة', en: 'To bring back the spoils' } },
      { id: 'd', text: { fr: 'Les appeler à l\'islam : guider un seul homme vaut mieux que les chameaux rouges', ar: 'أن يدعوهم إلى الإسلام، فلأن يهدي الله به رجلا واحدا خير له من حمر النعم', en: 'To call them to Islam: guiding a single man is better than red camels' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Appelle-les à l\'islam… Par Allah, qu\'Allah guide par toi un seul homme vaut mieux pour toi que de posséder les chameaux rouges » (al-Bukhārī 4210).',
      ar: '« ثُمَّ ادْعُهُمْ إِلَى الإِسْلاَمِ، وَأَخْبِرْهُمْ بِمَا يَجِبُ عَلَيْهِمْ مِنْ حَقِّ اللَّهِ فِيهِ، فَوَاللَّهِ لأَنْ يَهْدِيَ اللَّهُ بِكَ رَجُلاً وَاحِدًا خَيْرٌ لَكَ مِنْ أَنْ يَكُونَ لَكَ حُمْرُ النَّعَمِ » (البخاري 4210).',
      en: '"Call them to Islam… By Allah, that Allah should guide a single man through you is better for you than owning red camels" (al-Bukhārī 4210).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-020',
    },
    points: 15,
    tags: ['seerah', 'khaybar', 'ali'],
  },
  {
    id: 'seerah3-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quand le Prophète ﷺ laissa le choix à ses épouses entre la vie de ce monde et Allah, que répondit \'Ā\'isha ?',
      ar: 'لما خيّر النبي ﷺ أزواجه بين الحياة الدنيا وبين الله، بم أجابت عائشة؟',
      en: 'When the Prophet ﷺ gave his wives the choice between the life of this world and Allah, what did \'Ā\'isha answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle choisit la vie de ce monde', ar: 'اختارت الحياة الدنيا', en: 'She chose the life of this world' } },
      { id: 'b', text: { fr: 'Elle ne répondit pas', ar: 'لم تجب', en: 'She did not answer' } },
      { id: 'c', text: { fr: '« Je veux Allah, Son Messager et la Demeure dernière »', ar: '« فَإِنِّي أُرِيدُ اللَّهَ وَرَسُولَهُ وَالدَّارَ الآخِرَةَ »', en: '"I want Allah, His Messenger and the Home of the Hereafter"' } },
      { id: 'd', text: { fr: 'Elle demanda un délai pour réfléchir', ar: 'طلبت مهلة للتفكير', en: 'She asked for time to think' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Elle n\'eut pas besoin de consulter ses parents, et toutes les autres épouses firent comme elle (al-Bukhārī 4786 ; Al-Ahzab 28-29).',
      ar: 'قالت: « فَفِي أَىِّ هَذَا أَسْتَأْمِرُ أَبَوَىَّ فَإِنِّي أُرِيدُ اللَّهَ وَرَسُولَهُ وَالدَّارَ الآخِرَةَ، قَالَتْ ثُمَّ فَعَلَ أَزْوَاجُ النَّبِيِّ ﷺ مِثْلَ مَا فَعَلْتُ » (البخاري 4786).',
      en: 'She did not need to consult her parents, and all the other wives did as she did (al-Bukhārī 4786; Al-Ahzab 28-29).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-020b-epouses-prophete',
    },
    points: 15,
    tags: ['seerah', 'epouses', 'aicha'],
  },
  {
    id: 'seerah3-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Pourquoi le Prophète ﷺ se fit-il faire une bague en argent gravée « Muhammad, Messager d\'Allah » ?',
      ar: 'لماذا اتخذ النبي ﷺ خاتما من فضة نقشه محمد رسول الله؟',
      en: 'Why did the Prophet ﷺ have a silver ring engraved "Muhammad, the Messenger of Allah" made?',
    },
    options: [
      { id: 'a', text: { fr: 'Comme signe de royauté', ar: 'علامةً للملك', en: 'As a sign of kingship' } },
      { id: 'b', text: { fr: 'Parce qu\'on lui dit que les rois ne lisaient une lettre que si elle était scellée', ar: 'لأنه قيل له إنهم لا يقرؤون كتابا إلا مختوما', en: 'Because he was told that kings only read a letter if it was sealed' } },
      { id: 'c', text: { fr: 'Pour la porter pendant la prière', ar: 'ليلبسه في الصلاة', en: 'To wear it during prayer' } },
      { id: 'd', text: { fr: 'Pour l\'offrir au Négus', ar: 'ليهديه إلى النجاشي', en: 'To give it to the Negus' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« On lui dit : Ils ne lisent une lettre que si elle est scellée. Il se fit alors faire une bague en argent » (al-Bukhārī 65).',
      ar: '« فَقِيلَ لَهُ إِنَّهُمْ لاَ يَقْرَءُونَ كِتَابًا إِلاَّ مَخْتُومًا. فَاتَّخَذَ خَاتَمًا مِنْ فِضَّةٍ نَقْشُهُ مُحَمَّدٌ رَسُولُ اللَّهِ » (البخاري 65).',
      en: '"He was told: They only read a letter if it is sealed. So he had a silver ring made" (al-Bukhārī 65).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-021',
    },
    points: 15,
    tags: ['seerah', 'lettres', 'sceau'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'seerah3-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'D\'après Anas (Muslim 1774), le Négus à qui le Prophète ﷺ écrivit, avec Chosroès et César, est-il celui sur qui il pria à sa mort ?',
      ar: 'بحسب أنس (مسلم 1774)، هل النجاشي الذي كتب إليه النبي ﷺ مع كسرى وقيصر هو الذي صلى عليه؟',
      en: 'According to Anas (Muslim 1774), is the Negus to whom the Prophet ﷺ wrote, with Chosroes and Caesar, the one over whom he prayed at his death?',
    },
    options: [
      { id: 'a', text: { fr: 'Non : ce n\'est pas le Négus sur qui il pria', ar: 'لا، ليس هو النجاشي الذي صلى عليه', en: 'No: he is not the Negus over whom he prayed' } },
      { id: 'b', text: { fr: 'Oui, c\'est le même', ar: 'نعم، هو نفسه', en: 'Yes, it is the same' } },
      { id: 'c', text: { fr: 'Le Prophète ﷺ n\'a jamais écrit au Négus', ar: 'لم يكتب النبي ﷺ إلى النجاشي قط', en: 'The Prophet ﷺ never wrote to the Negus' } },
      { id: 'd', text: { fr: 'Les textes n\'en disent rien', ar: 'لا تذكر النصوص شيئا عن ذلك', en: 'The texts say nothing about it' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Anas précise : « ce n\'est pas le Négus sur qui le Prophète ﷺ a prié » (Muslim 1774). Celui sur qui il pria s\'appelait Aṣḥama (al-Bukhārī 3877).',
      ar: 'قال أنس: « وَلَيْسَ بِالنَّجَاشِيِّ الَّذِي صَلَّى عَلَيْهِ النَّبِيُّ ﷺ » (مسلم 1774)، والذي صلى عليه اسمه أصحمة (البخاري 3877).',
      en: 'Anas specifies: "he is not the Negus over whom the Prophet ﷺ prayed" (Muslim 1774). The one he prayed over was named Aṣḥama (al-Bukhārī 3877).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-021',
    },
    points: 20,
    tags: ['seerah', 'lettres', 'najashi'],
  },
  {
    id: 'seerah3-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'D\'après Muslim (1779), qui dit avant Badr : « si tu nous ordonnais de lancer nos montures dans la mer, nous les y lancerions » ?',
      ar: 'بحسب صحيح مسلم (1779)، من قال قبل بدر: لو أمرتنا أن نخيضها البحر لأخضناها؟',
      en: 'According to Muslim (1779), who said before Badr: "if you ordered us to plunge our mounts into the sea, we would plunge them in"?',
    },
    options: [
      { id: 'a', text: { fr: 'Sa\'d ibn Mu\'ādh', ar: 'سعد بن معاذ', en: 'Sa\'d ibn Mu\'ādh' } },
      { id: 'b', text: { fr: '\'Umar ibn al-Khaṭṭāb', ar: 'عمر بن الخطاب', en: '\'Umar ibn al-Khaṭṭāb' } },
      { id: 'c', text: { fr: 'Abū Bakr', ar: 'أبو بكر', en: 'Abū Bakr' } },
      { id: 'd', text: { fr: 'Sa\'d ibn \'Ubāda', ar: 'سعد بن عبادة', en: 'Sa\'d ibn \'Ubāda' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Le Prophète ﷺ attendait la réponse des Anṣār ; c\'est Sa\'d ibn \'Ubāda qui se leva (Muslim 1779). Les livres de Sîra prêtent un discours semblable à Sa\'d ibn Mu\'ādh.',
      ar: '« فَقَامَ سَعْدُ بْنُ عُبَادَةَ فَقَالَ إِيَّانَا تُرِيدُ يَا رَسُولَ اللَّهِ وَالَّذِي نَفْسِي بِيَدِهِ لَوْ أَمَرْتَنَا أَنْ نُخِيضَهَا الْبَحْرَ لأَخَضْنَاهَا » (مسلم 1779).',
      en: 'The Prophet ﷺ was waiting for the Anṣār\'s answer; it was Sa\'d ibn \'Ubāda who stood up (Muslim 1779). The books of Sīra attribute a similar speech to Sa\'d ibn Mu\'ādh.',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-016',
    },
    points: 20,
    tags: ['seerah', 'badr', 'ansar'],
  },
  {
    id: 'seerah3-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Le jour de la conquête de La Mecque, les Anṣār craignirent que le Prophète ﷺ reste dans sa ville. Que leur dit-il ?',
      ar: 'يوم فتح مكة خشي الأنصار أن يقيم النبي ﷺ في بلده. فماذا قال لهم؟',
      en: 'On the day of the conquest of Mecca, the Anṣār feared the Prophet ﷺ would stay in his town. What did he tell them?',
    },
    options: [
      { id: 'a', text: { fr: '« Rentrez à Médine sans moi »', ar: 'ارجعوا إلى المدينة دوني', en: '"Go back to Medina without me"' } },
      { id: 'b', text: { fr: '« Choisissez un autre chef »', ar: 'اختاروا أميرا غيري', en: '"Choose another leader"' } },
      { id: 'c', text: { fr: '« Ma vie est votre vie, et ma mort est votre mort »', ar: '« وَالْمَحْيَا مَحْيَاكُمْ وَالْمَمَاتُ مَمَاتُكُمْ »', en: '"My life is your life, and my death is your death"' } },
      { id: 'd', text: { fr: '« Je resterai à La Mecque »', ar: 'سأقيم بمكة', en: '"I will stay in Mecca"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« J\'ai émigré vers Allah et vers vous : ma vie est votre vie, et ma mort est votre mort. » Ils vinrent à lui en pleurant (Muslim 1780).',
      ar: 'قال: « إِنِّي عَبْدُ اللَّهِ وَرَسُولُهُ هَاجَرْتُ إِلَى اللَّهِ وَإِلَيْكُمْ وَالْمَحْيَا مَحْيَاكُمْ وَالْمَمَاتُ مَمَاتُكُمْ » (مسلم 1780).',
      en: '"I emigrated to Allah and to you: my life is your life, and my death is your death." They came to him weeping (Muslim 1780).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-022',
    },
    points: 20,
    tags: ['seerah', 'fath', 'ansar'],
  },
  {
    id: 'seerah3-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Après Ḥunayn, les Anṣār n\'avaient rien reçu du butin. Que leur dit le Prophète ﷺ ?',
      ar: 'بعد حنين لم ينل الأنصار من الغنائم شيئا. فماذا قال لهم النبي ﷺ؟',
      en: 'After Ḥunayn, the Anṣār had received nothing from the spoils. What did the Prophet ﷺ tell them?',
    },
    options: [
      { id: 'a', text: { fr: '« Allez réclamer votre part à Quraysh »', ar: 'اطلبوا نصيبكم من قريش', en: '"Go and claim your share from Quraysh"' } },
      { id: 'b', text: { fr: '« N\'êtes-vous pas satisfaits que les gens s\'en aillent avec les moutons et les chameaux, et que vous rentriez chez vous avec le Prophète ? »', ar: '« أَتَرْضَوْنَ أَنْ يَذْهَبَ النَّاسُ بِالشَّاةِ وَالْبَعِيرِ، وَتَذْهَبُونَ بِالنَّبِيِّ ﷺ إِلَى رِحَالِكُمْ »', en: '"Are you not content that people go away with sheep and camels, while you go back to your homes with the Prophet?"' } },
      { id: 'c', text: { fr: '« Vous recevrez le double au prochain butin »', ar: 'ستأخذون الضعف في الغنيمة القادمة', en: '"You will receive double from the next spoils"' } },
      { id: 'd', text: { fr: '« Le butin ne vous était pas destiné »', ar: 'لم تكن الغنيمة لكم', en: '"The spoils were not meant for you"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Il leur rappela ce qu\'Allah leur avait donné par lui, puis : « Les Anṣār sont le vêtement qui touche la peau… patientez jusqu\'à me retrouver au Bassin » (al-Bukhārī 4330).',
      ar: '« أَتَرْضَوْنَ أَنْ يَذْهَبَ النَّاسُ بِالشَّاةِ وَالْبَعِيرِ، وَتَذْهَبُونَ بِالنَّبِيِّ ﷺ إِلَى رِحَالِكُمْ » (البخاري 4330).',
      en: 'He reminded them of what Allah had given them through him, then: "The Anṣār are the garment next to the skin… be patient until you meet me at the Pool" (al-Bukhārī 4330).',
    },
    reference: {
      courseSlug: 'seerah-module-3',
      lessonId: 'seerah-023',
    },
    points: 20,
    tags: ['seerah', 'hunayn', 'ansar'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizSeerahModule3: Quiz = {
  id: 'quiz-seerah-module-3',
  type: 'module',
  courseSlug: 'seerah-module-3',
  title: {
    fr: 'Quiz : Seerah Module 3 - Médine et l\'État Islamique',
    ar: 'اختبار: السيرة الوحدة 3 - المدينة والدولة الإسلامية',
    en: 'Quiz: Seerah Module 3 - Medina and the Islamic State',
  },
  description: {
    fr: 'Testez vos connaissances sur la période médinoise : la fraternité, Badr, Uḥud, la Tranchée, al-Ḥudaybiya, Khaybar, les lettres aux rois, la conquête de La Mecque et Ḥunayn.',
    ar: 'اختبر معلوماتك عن المرحلة المدنية: المؤاخاة وبدر وأحد والخندق والحديبية وخيبر والرسائل إلى الملوك وفتح مكة وحنين.',
    en: 'Test your knowledge of the Medinan period: the brotherhood, Badr, Uḥud, the Trench, al-Ḥudaybiya, Khaybar, the letters to the kings, the conquest of Mecca and Ḥunayn.',
  },
  instructions: {
    fr: 'Chaque explication cite le Coran ou un hadith authentique, avec son numéro.',
    ar: 'كل شرح يستشهد بالقرآن أو بحديث صحيح مع رقمه.',
    en: 'Each explanation quotes the Quran or an authentic hadith, with its number.',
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
  createdAt: '2026-01-31',
  updatedAt: '2026-12-08',
};

export default quizSeerahModule3;
