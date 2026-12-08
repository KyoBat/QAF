/**
 * Quiz Histoire - Les Femmes Héroïques de l'Islam
 *
 * Ce quiz porte sur les six leçons du cours vérifié : Khadīja, 'Ā'isha, Fāṭima,
 * les premières croyantes et les opprimées, les croyantes au cœur des batailles,
 * les savantes. Chaque explication renvoie au Coran ou à un hadith authentique
 * numéroté, tel que la leçon le cite.
 *
 * Niveau : Débutant
 * Questions : 18
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (6) ---
  {
    id: 'heroines-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Le soir de la première révélation, le Prophète ﷺ dit à Khadīja : « J\'ai eu peur pour moi-même. » Que lui répondit-elle ?',
      ar: 'ليلة أول الوحي قال النبي ﷺ لخديجة: « لَقَدْ خَشِيتُ عَلَى نَفْسِي ». فبمَ أجابته؟',
      en: 'On the night of the first revelation, the Prophet ﷺ said to Khadīja: "I feared for myself." What did she answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle lui demanda d\'abord une preuve de ce qu\'il avait vu', ar: 'طلبت منه أولا دليلا على ما رأى', en: 'She first asked him for proof of what he had seen' } },
      { id: 'b', text: { fr: '« Jamais, par Allah ! Allah ne te couvrira jamais d\'opprobre », puis elle lui rappela le bien qu\'il faisait', ar: '« كَلاَّ وَاللَّهِ مَا يُخْزِيكَ اللَّهُ أَبَدًا »، ثم ذكّرته بما يصنع من خير', en: '"Never, by Allah! Allah will never disgrace you", then she reminded him of the good he did' } },
      { id: 'c', text: { fr: 'Elle lui conseilla de ne plus retourner à la grotte', ar: 'نصحته ألا يعود إلى الغار', en: 'She advised him never to go back to the cave' } },
      { id: 'd', text: { fr: 'Elle alla aussitôt prévenir les chefs de Quraysh', ar: 'ذهبت في الحال تخبر سادة قريش', en: 'She went at once to tell the chiefs of Quraysh' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Khadīja dit : « Jamais, par Allah ! Allah ne te couvrira jamais d\'opprobre. Tu maintiens les liens de parenté, tu portes la charge du faible, tu procures au démuni ce qui lui manque, tu honores l\'hôte, et tu secours ceux que frappent les épreuves du destin » (al-Bukhārī 3). Elle ne lui demanda pas de preuve : elle regarda la vie qu\'il menait sous ses yeux.',
      ar: 'قالت خديجة: « كَلاَّ وَاللَّهِ مَا يُخْزِيكَ اللَّهُ أَبَدًا، إِنَّكَ لَتَصِلُ الرَّحِمَ، وَتَحْمِلُ الْكَلَّ، وَتَكْسِبُ الْمَعْدُومَ، وَتَقْرِي الضَّيْفَ، وَتُعِينُ عَلَى نَوَائِبِ الْحَقِّ » (البخاري 3). لم تطلب منه دليلا، بل نظرت إلى سيرته التي تراها بعينها.',
      en: 'Khadīja said: "Never, by Allah! Allah will never disgrace you. You keep the ties of kinship, you carry the burden of the weak, you provide the destitute with what they lack, you honour the guest, and you help those struck by the trials of fate" (al-Bukhārī 3). She did not ask him for proof: she looked at the life he led before her eyes.',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-001-khadija',
    },
    points: 10,
    tags: ['khadija', 'soutien'],
  },
  {
    id: 'heroines-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quand Allah fit descendre l\'innocence de \'Ā\'isha, sa mère lui dit : « Lève-toi vers lui. » Que répondit \'Ā\'isha ?',
      ar: 'لما أنزل الله براءة عائشة قالت لها أمها: قومي إليه. فبمَ أجابت عائشة؟',
      en: 'When Allah sent down \'Ā\'isha\'s innocence, her mother said to her: "Get up and go to him." What did \'Ā\'isha answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Je remercie d\'abord mon père »', ar: '"أشكر أبي أولا"', en: '"I thank my father first"' } },
      { id: 'b', text: { fr: 'Elle ne dit rien et se remit à pleurer', ar: 'سكتت وعادت إلى البكاء', en: 'She said nothing and began to weep again' } },
      { id: 'c', text: { fr: '« Que ceux qui m\'ont accusée soient punis »', ar: '"ليُعاقَب الذين اتهموني"', en: '"Let those who accused me be punished"' } },
      { id: 'd', text: { fr: '« Par Allah, je ne me lèverai pas vers lui : je ne louerai qu\'Allah »', ar: '« وَاللَّهِ لاَ أَقُومُ إِلَيْهِ، فَإِنِّي لاَ أَحْمَدُ إِلاَّ اللَّهَ »', en: '"By Allah, I will not get up and go to him: I will praise none but Allah"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Elle dit : « Par Allah, je ne me lèverai pas vers lui : je ne louerai qu\'Allah » (al-Bukhārī 4141). C\'est Allah qui l\'avait innocentée : c\'est Lui seul qu\'elle remercia.',
      ar: 'قالت: « وَاللَّهِ لاَ أَقُومُ إِلَيْهِ، فَإِنِّي لاَ أَحْمَدُ إِلاَّ اللَّهَ عَزَّ وَجَلَّ » (البخاري 4141). الله هو الذي برّأها، فلم تحمد إلا إياه.',
      en: 'She said: "By Allah, I will not get up and go to him: I will praise none but Allah" (al-Bukhārī 4141). It was Allah who had declared her innocent: it was Him alone that she thanked.',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-002-aisha',
    },
    points: 10,
    tags: ['aisha', 'gratitude'],
  },
  {
    id: 'heroines-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'À la Kaaba, on jeta des entrailles de chamelle sur le dos du Prophète ﷺ pendant qu\'il était prosterné. Qui vint l\'en débarrasser ?',
      ar: 'عند الكعبة أُلقي سلى الجزور على ظهر النبي ﷺ وهو ساجد. من جاء فألقاه عنه؟',
      en: 'At the Kaaba, a she-camel\'s entrails were thrown on the back of the Prophet ﷺ while he was prostrating. Who came to remove them from him?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Ṭālib, son oncle', ar: 'أبو طالب عمه', en: 'Abū Ṭālib, his uncle' } },
      { id: 'b', text: { fr: '\'Alī ibn Abī Ṭālib', ar: 'علي بن أبي طالب', en: '\'Alī ibn Abī Ṭālib' } },
      { id: 'c', text: { fr: 'Fāṭima, qui n\'était encore qu\'une petite fille', ar: 'فاطمة، وهي جارية صغيرة', en: 'Fāṭima, who was still only a little girl' } },
      { id: 'd', text: { fr: 'Khadīja, son épouse', ar: 'خديجة زوجه', en: 'Khadīja, his wife' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Mas\'ūd, témoin de la scène, raconte : « Elle arriva en courant, alors que le Prophète ﷺ restait prosterné, et elle le débarrassa de ce qu\'on lui avait jeté ; puis elle se tourna vers eux et les apostropha » (al-Bukhārī 520). Une petite fille seule, face aux chefs de La Mecque.',
      ar: 'قال ابن مسعود وقد شهد المشهد: « فَأَقْبَلَتْ تَسْعَى وَثَبَتَ النَّبِيُّ ﷺ سَاجِدًا حَتَّى أَلْقَتْهُ عَنْهُ، وَأَقْبَلَتْ عَلَيْهِمْ تَسُبُّهُمْ » (البخاري 520). جارية صغيرة وحدها أمام سادة مكة.',
      en: 'Ibn Mas\'ūd, who witnessed the scene, relates: "She came running, while the Prophet ﷺ remained in prostration, and she removed from him what had been thrown on him; then she turned on them and berated them" (al-Bukhārī 520). A little girl alone, facing the chiefs of Mecca.',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-003-fatima',
    },
    points: 10,
    tags: ['fatima', 'courage'],
  },
  {
    id: 'heroines-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'D\'après \'Abd Allāh ibn Mas\'ūd, quelle femme fut parmi les sept premiers à montrer publiquement leur Islam ?',
      ar: 'بحسب عبد الله بن مسعود، أي امرأة كانت من السبعة الذين كانوا أول من أظهر إسلامه؟',
      en: 'According to \'Abd Allāh ibn Mas\'ūd, which woman was among the first seven to show their Islam openly?',
    },
    options: [
      { id: 'a', text: { fr: 'Sumayya, la mère de \'Ammār', ar: 'سمية أم عمار', en: 'Sumayya, the mother of \'Ammār' } },
      { id: 'b', text: { fr: 'Umm Salama', ar: 'أم سلمة', en: 'Umm Salama' } },
      { id: 'c', text: { fr: 'Asmā\' bint \'Umays', ar: 'أسماء بنت عميس', en: 'Asmā\' bint \'Umays' } },
      { id: 'd', text: { fr: 'Umm Kulthūm bint \'Uqba', ar: 'أم كلثوم بنت عقبة', en: 'Umm Kulthūm bint \'Uqba' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Les premiers à montrer publiquement leur Islam furent sept : le Messager d\'Allah ﷺ, Abū Bakr, \'Ammār et sa mère Sumayya, Ṣuhayb, Bilāl et al-Miqdād » (Ibn Mājah 150). Le Prophète ﷺ était protégé par son oncle, Abū Bakr par son clan ; Sumayya n\'avait personne. Al-Albānī, al-Arna\'ūṭ et Zubayr \'Alī Zay jugent cette chaîne bonne.',
      ar: '« كَانَ أَوَّلَ مَنْ أَظْهَرَ إِسْلاَمَهُ سَبْعَةٌ رَسُولُ اللَّهِ ـ ﷺ ـ وَأَبُو بَكْرٍ وَعَمَّارٌ وَأُمُّهُ سُمَيَّةُ وَصُهَيْبٌ وَبِلاَلٌ وَالْمِقْدَادُ » (ابن ماجه 150). النبي ﷺ منعه عمه، وأبو بكر منعه قومه، وسمية لا أحد لها. وحسّن إسناده الألباني والأرناؤوط وزبير علي زئي.',
      en: '"The first to show their Islam openly were seven: the Messenger of Allah ﷺ, Abū Bakr, \'Ammār and his mother Sumayya, Ṣuhayb, Bilāl and al-Miqdād" (Ibn Mājah 150). The Prophet ﷺ was protected by his uncle, Abū Bakr by his clan; Sumayya had no one. Al-Albānī, al-Arna\'ūṭ and Zubayr \'Alī Zay judge this chain good.',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-004-martyres',
    },
    points: 10,
    tags: ['sumayya', 'premieres-croyantes'],
  },
  {
    id: 'heroines-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Le jour d\'Uhud, quand des gens se débandèrent loin du Prophète ﷺ, que faisaient \'Ā\'isha et Umm Sulaym, selon Anas ?',
      ar: 'يوم أحد لما انهزم الناس عن النبي ﷺ، ماذا كانت تفعل عائشة وأم سليم كما روى أنس؟',
      en: 'On the day of Uhud, when people fled away from the Prophet ﷺ, what were \'Ā\'isha and Umm Sulaym doing, according to Anas?',
    },
    options: [
      { id: 'a', text: { fr: 'Elles gardaient les montures à l\'arrière de l\'armée', ar: 'كانتا تحرسان الدواب خلف الجيش', en: 'They were guarding the mounts at the rear of the army' } },
      { id: 'b', text: { fr: 'Elles portaient des outres sur leur dos et les vidaient dans la bouche des combattants', ar: 'كانتا تنقلان القرب على متونهما وتفرغانها في أفواه القوم', en: 'They carried waterskins on their backs and emptied them into the mouths of the fighters' } },
      { id: 'c', text: { fr: 'Elles étaient restées à Médine pour prier', ar: 'بقيتا في المدينة تصليان', en: 'They had stayed in Medina to pray' } },
      { id: 'd', text: { fr: 'Elles tenaient l\'étendard des musulmans', ar: 'كانتا تحملان راية المسلمين', en: 'They were holding the banner of the Muslims' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Anas raconte : « Elles transportaient les outres sur leur dos, les vidaient dans la bouche des combattants, puis repartaient les remplir » (al-Bukhārī 2880). Elles ne portaient pas d\'épée : elles portaient de l\'eau, au milieu de la bataille.',
      ar: 'قال أنس إنهما كانتا تنقلان القرب على متونهما « ثُمَّ تُفْرِغَانِهِ فِي أَفْوَاهِ الْقَوْمِ » (البخاري 2880). لم تحملا سيفا، بل حملتا الماء في قلب المعركة.',
      en: 'Anas relates: "They carried the waterskins on their backs, emptied them into the mouths of the fighters, then went back to fill them" (al-Bukhārī 2880). They carried no sword: they carried water, in the middle of the battle.',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-005-combattantes',
    },
    points: 10,
    tags: ['umm-sulaym', 'uhud', 'service'],
  },
  {
    id: 'heroines-q006',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'D\'après Abū Sa\'īd al-Khudrī, que demandèrent un jour les femmes au Prophète ﷺ ?',
      ar: 'بحسب أبي سعيد الخدري، ماذا طلبت النساء يوما من النبي ﷺ؟',
      en: 'According to Abū Sa\'īd al-Khudrī, what did the women once ask of the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: 'Une part du butin des expéditions', ar: 'نصيبا من غنائم الغزوات', en: 'A share of the spoils of the expeditions' } },
      { id: 'b', text: { fr: 'Le droit de prier à la mosquée', ar: 'أن يُؤذن لهن بالصلاة في المسجد', en: 'The right to pray in the mosque' } },
      { id: 'c', text: { fr: 'Un jour à lui, pour elles, parce que les hommes les avaient devancées auprès de lui', ar: 'يوما من نفسه لهن، لأن الرجال غلبوهن عليه', en: 'A day of his for them, because the men had got ahead of them with him' } },
      { id: 'd', text: { fr: 'Qu\'il nomme une femme pour les instruire', ar: 'أن يعيّن امرأة تعلّمهن', en: 'That he appoint a woman to teach them' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Elles dirent : « Les hommes nous ont devancées auprès de toi : fixe-nous un jour à toi, pour nous. » Il leur promit un jour, vint à elles, les exhorta et les instruisit (al-Bukhārī 101). Ces femmes voulaient apprendre.',
      ar: 'قالت النساء: « غَلَبَنَا عَلَيْكَ الرِّجَالُ، فَاجْعَلْ لَنَا يَوْمًا مِنْ نَفْسِكَ »، فوعدهن يوما لقيهن فيه، فوعظهن وأمرهن (البخاري 101). أردن أن يتعلّمن.',
      en: 'They said: "The men have got ahead of us with you: set aside a day of yours for us." He promised them a day, came to them, exhorted them and instructed them (al-Bukhārī 101). These women wanted to learn.',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-006-savantes',
    },
    points: 10,
    tags: ['savantes', 'apprendre'],
  },
  // --- Questions Moyennes (7) ---
  {
    id: 'heroines-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Jibrīl vit Khadīja arriver avec un récipient de nourriture. Que demanda-t-il au Prophète ﷺ de lui transmettre ?',
      ar: 'رأى جبريل خديجة مقبلة ومعها إناء فيه طعام. ماذا طلب من النبي ﷺ أن يبلّغها؟',
      en: 'Jibrīl saw Khadīja coming with a vessel of food. What did he ask the Prophet ﷺ to convey to her?',
    },
    options: [
      { id: 'a', text: { fr: 'Le salut de son Seigneur et le sien, et l\'annonce d\'une maison au Paradis, de perles creuses, sans bruit ni fatigue', ar: 'السلام من ربها ومنه، والبشرى ببيت في الجنة من قصب لا صخب فيه ولا نصب', en: 'The greeting of her Lord and his own, and the glad tidings of a house in Paradise of hollow pearl, without noise or fatigue' } },
      { id: 'b', text: { fr: 'L\'ordre de distribuer ce repas aux pauvres de La Mecque', ar: 'الأمر بتوزيع ذلك الطعام على فقراء مكة', en: 'The order to give that meal to the poor of Mecca' } },
      { id: 'c', text: { fr: 'L\'annonce d\'une sourate révélée à son sujet', ar: 'البشرى بسورة نزلت في شأنها', en: 'The news of a surah revealed about her' } },
      { id: 'd', text: { fr: 'La nouvelle qu\'elle vivrait jusqu\'à l\'émigration', ar: 'الخبر بأنها ستعيش إلى الهجرة', en: 'The news that she would live until the emigration' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Jibrīl dit : « Quand elle sera auprès de toi, transmets-lui le salut de son Seigneur et le mien, et annonce-lui une maison au Paradis, de perles creuses, où il n\'y a ni bruit ni fatigue » (al-Bukhārī 3820, Muslim 2432). Le Seigneur des mondes lui adressait Son salut alors qu\'elle portait un repas à son époux.',
      ar: 'قال جبريل: « فَإِذَا هِيَ أَتَتْكَ فَاقْرَأْ عَلَيْهَا السَّلاَمَ مِنْ رَبِّهَا وَمِنِّي، وَبَشِّرْهَا بِبَيْتٍ فِي الْجَنَّةِ مِنْ قَصَبٍ، لاَ صَخَبَ فِيهِ وَلاَ نَصَبَ » (البخاري 3820، مسلم 2432). سلّم عليها رب العالمين وهي تحمل الطعام إلى زوجها.',
      en: 'Jibrīl said: "When she reaches you, convey to her the greeting of her Lord and my own, and give her the glad tidings of a house in Paradise made of hollow pearl, where there is neither noise nor fatigue" (al-Bukhārī 3820, Muslim 2432). The Lord of the worlds sent her His greeting while she was carrying a meal to her husband.',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-001-khadija',
    },
    points: 15,
    tags: ['khadija', 'paradis'],
  },
  {
    id: 'heroines-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Selon \'Ā\'isha, comment le Prophète ﷺ restait-il fidèle à Khadīja après sa mort ?',
      ar: 'بحسب عائشة، كيف كان وفاء النبي ﷺ لخديجة بعد موتها؟',
      en: 'According to \'Ā\'isha, how did the Prophet ﷺ stay faithful to Khadīja after her death?',
    },
    options: [
      { id: 'a', text: { fr: 'Il ne prononçait plus son nom devant ses épouses', ar: 'كان لا يذكر اسمها أمام أزواجه', en: 'He no longer said her name in front of his wives' } },
      { id: 'b', text: { fr: 'Il retournait chaque année dans sa maison de La Mecque', ar: 'كان يرجع كل سنة إلى بيتها بمكة', en: 'He went back every year to her house in Mecca' } },
      { id: 'c', text: { fr: 'Il égorgeait parfois une brebis et en envoyait des morceaux aux amies de Khadīja', ar: 'كان ربما ذبح الشاة ثم بعث أعضاءها إلى صدائق خديجة', en: 'He would sometimes slaughter a sheep and send pieces of it to Khadīja\'s friends' } },
      { id: 'd', text: { fr: 'Il donna son nom à l\'une des portes de sa mosquée', ar: 'سمّى باسمها بابا من أبواب مسجده', en: 'He named one of the doors of his mosque after her' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '\'Ā\'isha raconte : « Parfois il égorgeait une brebis, la découpait en morceaux, puis les envoyait aux amies de Khadīja. » Quand elle s\'en étonnait, il répondait : « Elle était ceci, elle était cela, et c\'est d\'elle que j\'ai eu des enfants » (al-Bukhārī 3818).',
      ar: 'قالت عائشة: « وَرُبَّمَا ذَبَحَ الشَّاةَ، ثُمَّ يُقَطِّعُهَا أَعْضَاءً، ثُمَّ يَبْعَثُهَا فِي صَدَائِقِ خَدِيجَةَ »، وكان يقول: « إِنَّهَا كَانَتْ وَكَانَتْ، وَكَانَ لِي مِنْهَا وَلَدٌ » (البخاري 3818).',
      en: '\'Ā\'isha relates: "Sometimes he would slaughter a sheep, cut it into pieces and send them to Khadīja\'s friends." When she wondered at it, he would answer: "She was this and she was that, and it was from her that I had children" (al-Bukhārī 3818).',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-001-khadija',
    },
    points: 15,
    tags: ['khadija', 'fidelite'],
  },
  {
    id: 'heroines-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que disait Abū Mūsā al-Ash\'arī de \'Ā\'isha ?',
      ar: 'ماذا كان يقول أبو موسى الأشعري عن عائشة؟',
      en: 'What did Abū Mūsā al-Ash\'arī say about \'Ā\'isha?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'elle n\'enseignait qu\'aux femmes', ar: 'أنها لم تكن تعلّم إلا النساء', en: 'That she taught only women' } },
      { id: 'b', text: { fr: 'Qu\'elle refusait de répondre aux questions de fiqh', ar: 'أنها كانت تمتنع عن الجواب في مسائل الفقه', en: 'That she refused to answer questions of fiqh' } },
      { id: 'c', text: { fr: 'Qu\'elle avait appris le Coran avant tous les Compagnons', ar: 'أنها حفظت القرآن قبل جميع الصحابة', en: 'That she had learned the Quran before all the Companions' } },
      { id: 'd', text: { fr: 'Qu\'aucun hadith ne posait de difficulté aux Compagnons sans qu\'ils trouvent chez elle une science à son sujet', ar: 'أنه ما أشكل على الصحابة حديث فسألوها إلا وجدوا عندها منه علما', en: 'That no hadith caused the Companions difficulty without their finding knowledge about it with her' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Abū Mūsā disait : « Jamais un hadith ne nous a posé de difficulté, à nous les Compagnons du Messager d\'Allah ﷺ, sans que nous interrogions \'Ā\'isha et trouvions chez elle une science à son sujet » (at-Tirmidhī 3883). Après le Prophète ﷺ, sa maison devint une école.',
      ar: 'قال أبو موسى: « مَا أَشْكَلَ عَلَيْنَا أَصْحَابَ رَسُولِ اللَّهِ ﷺ حَدِيثٌ قَطُّ فَسَأَلْنَا عَائِشَةَ إِلاَّ وَجَدْنَا عِنْدَهَا مِنْهُ عِلْمًا » (الترمذي 3883). وصار بيتها بعد النبي ﷺ مدرسة.',
      en: 'Abū Mūsā said: "Never did a hadith cause us difficulty, we the Companions of the Messenger of Allah ﷺ, without our asking \'Ā\'isha and finding knowledge about it with her" (at-Tirmidhī 3883). After the Prophet ﷺ, her house became a school.',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-002-aisha',
    },
    points: 15,
    tags: ['aisha', 'science'],
  },
  {
    id: 'heroines-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Fāṭima alla demander un serviteur à son père. Que leur enseigna-t-il, à elle et à \'Alī, comme « meilleur qu\'un serviteur » ?',
      ar: 'جاءت فاطمة تسأل أباها خادما. فماذا علّمها هي وعليا مما هو « خَيْرٌ لَكُمَا مِنْ خَادِمٍ »؟',
      en: 'Fāṭima went to ask her father for a servant. What did he teach her and \'Alī as "better than a servant"?',
    },
    options: [
      { id: 'a', text: { fr: 'Faire l\'aumône d\'un repas chaque soir', ar: 'التصدق بطعام كل ليلة', en: 'To give a meal in charity every evening' } },
      { id: 'b', text: { fr: 'Dire en se couchant Allāhu akbar 34 fois, Subḥān Allāh 33 fois et al-ḥamdu lillāh 33 fois', ar: 'التكبير أربعا وثلاثين والتسبيح ثلاثا وثلاثين والتحميد ثلاثا وثلاثين عند أخذ المضجع', en: 'To say on going to bed Allāhu akbar 34 times, Subḥān Allāh 33 times and al-ḥamdu lillāh 33 times' } },
      { id: 'c', text: { fr: 'Dire en se couchant Subḥān Allāh cent fois, sans rien d\'autre', ar: 'التسبيح مئة مرة عند النوم لا غير', en: 'To say Subḥān Allāh a hundred times on going to bed, and nothing else' } },
      { id: 'd', text: { fr: 'Se lever chaque nuit pour prier jusqu\'à l\'aube', ar: 'القيام كل ليلة للصلاة حتى الفجر', en: 'To rise every night to pray until dawn' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Il vint chez eux la nuit, s\'assit entre eux et dit : « Quand vous vous couchez, dites Allāhu akbar trente-quatre fois, Subḥān Allāh trente-trois fois et al-ḥamdu lillāh trente-trois fois : c\'est meilleur pour vous qu\'un serviteur » (al-Bukhārī 3705, Muslim 2727).',
      ar: 'جاءهم ليلا فقعد بينهما وقال: « إِذَا أَخَذْتُمَا مَضَاجِعَكُمَا تُكَبِّرَا أَرْبَعًا وَثَلاَثِينَ، وَتُسَبِّحَا ثَلاَثًا وَثَلاَثِينَ، وَتَحْمَدَا ثَلاَثَةً وَثَلاَثِينَ، فَهْوَ خَيْرٌ لَكُمَا مِنْ خَادِمٍ » (البخاري 3705، مسلم 2727).',
      en: 'He came to them at night, sat between them and said: "When you go to bed, say Allāhu akbar thirty-four times, Subḥān Allāh thirty-three times and al-ḥamdu lillāh thirty-three times: that is better for you than a servant" (al-Bukhārī 3705, Muslim 2727).',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-003-fatima',
    },
    points: 15,
    tags: ['fatima', 'dhikr'],
  },
  {
    id: 'heroines-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: '\'Umar dit à Asmā\' bint \'Umays qu\'il les avait devancés, elle et les émigrés d\'Abyssinie, dans l\'émigration. Que répondit ensuite le Prophète ﷺ aux gens du bateau ?',
      ar: 'قال عمر لأسماء بنت عميس إنهم سبقوها ومن هاجر إلى الحبشة بالهجرة. فبمَ أجاب النبي ﷺ بعد ذلك أهل السفينة؟',
      en: '\'Umar told Asmā\' bint \'Umays that he had preceded her and the emigrants to Abyssinia in emigration. What did the Prophet ﷺ then answer the people of the ship?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'ils avaient deux émigrations, alors que \'Umar et ses compagnons n\'en avaient qu\'une', ar: 'أن لهم هجرتين، ولعمر وأصحابه هجرة واحدة', en: 'That they had two emigrations, while \'Umar and his companions had only one' } },
      { id: 'b', text: { fr: 'Que \'Umar avait raison, car il avait émigré le premier', ar: 'أن عمر محق لأنه هاجر أولا', en: 'That \'Umar was right, since he had emigrated first' } },
      { id: 'c', text: { fr: 'Que l\'émigration en Abyssinie ne comptait pas comme une émigration', ar: 'أن الهجرة إلى الحبشة لا تُعدّ هجرة', en: 'That the emigration to Abyssinia did not count as an emigration' } },
      { id: 'd', text: { fr: 'Qu\'ils devaient repartir en Abyssinie', ar: 'أن عليهم الرجوع إلى الحبشة', en: 'That they had to go back to Abyssinia' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Il dit : « Il n\'a pas plus de droit sur moi que vous. Lui et ses compagnons ont une seule émigration ; vous, les gens du bateau, vous en avez deux. » Les compagnons du bateau venaient par groupes se faire répéter cette parole : rien au monde ne les réjouissait davantage (al-Bukhārī 4231).',
      ar: 'قال: « لَيْسَ بِأَحَقَّ بِي مِنْكُمْ، وَلَهُ وَلأَصْحَابِهِ هِجْرَةٌ وَاحِدَةٌ، وَلَكُمْ أَنْتُمْ أَهْلَ السَّفِينَةِ هِجْرَتَانِ ». وكان أصحاب السفينة يأتونها أرسالا يسألونها عن هذا الحديث، ما من الدنيا شيء هم به أفرح منه (البخاري 4231).',
      en: 'He said: "He has no more right to me than you. He and his companions have one emigration; you, the people of the ship, have two." The companions of the ship came to her in groups to have her repeat these words: nothing in the world made them happier (al-Bukhārī 4231).',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-004-martyres',
    },
    points: 15,
    tags: ['asma-bint-umays', 'hijra'],
  },
  {
    id: 'heroines-q012',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Pourquoi Asmā\' bint Abī Bakr fut-elle appelée « celle aux deux ceintures » ?',
      ar: 'لماذا سُمّيت أسماء بنت أبي بكر « ذَاتَ النِّطَاقَيْنِ »؟',
      en: 'Why was Asmā\' bint Abī Bakr called "the one with the two belts"?',
    },
    options: [
      { id: 'a', text: { fr: 'Parce qu\'elle portait deux ceintures pour combattre', ar: 'لأنها كانت تلبس نطاقين للقتال', en: 'Because she wore two belts for fighting' } },
      { id: 'b', text: { fr: 'Parce que le Prophète ﷺ lui offrit deux ceintures', ar: 'لأن النبي ﷺ أهدى إليها نطاقين', en: 'Because the Prophet ﷺ gave her two belts' } },
      { id: 'c', text: { fr: 'Parce qu\'elle cousit deux ceintures pour ses fils', ar: 'لأنها خاطت نطاقين لابنيها', en: 'Because she sewed two belts for her sons' } },
      { id: 'd', text: { fr: 'Parce qu\'elle coupa sa ceinture en deux pour attacher l\'outre et le sac de provisions du Prophète ﷺ, au départ de l\'émigration', ar: 'لأنها شقّت نطاقها نصفين فربطت بهما سقاء النبي ﷺ وسفرته عند الهجرة', en: 'Because she cut her belt in two to tie the waterskin and the food bag of the Prophet ﷺ when he set out on the emigration' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ne trouvant rien pour attacher les provisions, elle dit à Abū Bakr qu\'elle n\'avait que sa ceinture. Il lui dit : « Coupe-la en deux : attache l\'outre avec l\'une, et le sac avec l\'autre. » Elle le fit, « et c\'est pour cela qu\'on m\'appela "celle aux deux ceintures" » (al-Bukhārī 2979). Des années plus tard, elle revendiqua ce nom en face d\'al-Ḥajjāj (Muslim 2545).',
      ar: 'لم تجد ما تربط به الزاد إلا نطاقها، فقال لها أبو بكر: « فَشُقِّيهِ بِاثْنَيْنِ، فَارْبِطِيهِ بِوَاحِدٍ السِّقَاءَ وَبِالآخَرِ السُّفْرَةَ »، قالت: « فَفَعَلْتُ، فَلِذَلِكَ سُمِّيَتْ ذَاتَ النِّطَاقَيْنِ » (البخاري 2979). وبعد سنين اعتزّت بهذا الاسم في وجه الحجاج (مسلم 2545).',
      en: 'Finding nothing to tie the provisions with but her belt, she told Abū Bakr so. He said to her: "Cut it in two: tie the waterskin with one and the bag with the other." She did so, "and that is why I was called \'the one with the two belts\'" (al-Bukhārī 2979). Years later, she claimed this name to al-Ḥajjāj\'s face (Muslim 2545).',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-005-combattantes',
    },
    points: 15,
    tags: ['asma-bint-abi-bakr', 'hijra'],
  },
  {
    id: 'heroines-q013',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: '\'Ā\'isha et Umm Salama rapportèrent que le Prophète ﷺ, surpris par l\'aube en état de grande impureté, se lavait et jeûnait. Abū Hurayra enseignait le contraire. Que dit-il quand on le lui rapporta ?',
      ar: 'روت عائشة وأم سلمة أن النبي ﷺ كان يدركه الفجر وهو جنب ثم يغتسل ويصوم، وكان أبو هريرة يفتي بخلاف ذلك. فماذا قال لما بلغه قولهما؟',
      en: '\'Ā\'isha and Umm Salama reported that the Prophet ﷺ, overtaken by dawn in a state of major impurity, would bathe and fast. Abū Hurayra taught the opposite. What did he say when it was reported to him?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'il maintenait son avis', ar: 'أنه باقٍ على قوله', en: 'That he kept to his view' } },
      { id: 'b', text: { fr: 'Qu\'il fallait jeûner un jour de plus pour compenser', ar: 'أنه يلزم صيام يوم آخر احتياطا', en: 'That one had to fast an extra day to make up for it' } },
      { id: 'c', text: { fr: '« C\'est ce que m\'avait rapporté al-Faḍl ibn \'Abbās ; et elles savent mieux »', ar: '« كَذَلِكَ حَدَّثَنِي الْفَضْلُ بْنُ عَبَّاسٍ، وَهُنَّ أَعْلَمُ »', en: '"That is what al-Faḍl ibn \'Abbās told me; and they know better"' } },
      { id: 'd', text: { fr: 'Qu\'il demanderait l\'avis du calife', ar: 'أنه سيسأل الخليفة', en: 'That he would ask the caliph\'s opinion' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Il répondit : « C\'est ce que m\'avait rapporté al-Faḍl ibn \'Abbās ; et elles savent mieux » (al-Bukhārī 1925, 1926, Muslim 1109). Le grand transmetteur du hadith s\'inclina devant celles qui vivaient dans la maison du Prophète ﷺ.',
      ar: 'قال: « كَذَلِكَ حَدَّثَنِي الْفَضْلُ بْنُ عَبَّاسٍ، وَهُنَّ أَعْلَمُ » (البخاري 1925، 1926، مسلم 1109). رجع راوية الحديث الكبير إلى من كنّ في بيت النبي ﷺ.',
      en: 'He answered: "That is what al-Faḍl ibn \'Abbās told me; and they know better" (al-Bukhārī 1925, 1926, Muslim 1109). The great transmitter of hadith deferred to those who lived in the Prophet\'s ﷺ house.',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-006-savantes',
    },
    points: 15,
    tags: ['savantes', 'aisha', 'umm-salama', 'humilite'],
  },
  // --- Questions Difficiles (5) ---
  {
    id: 'heroines-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Son neveu \'Urwa concluait d\'un verset qu\'on pouvait se dispenser de parcourir aṣ-Ṣafā et al-Marwa. Que lui expliqua \'Ā\'isha ?',
      ar: 'فهم عروة ابن أختها من آية أنه لا حرج في ترك الطواف بالصفا والمروة. فماذا بيّنت له عائشة؟',
      en: 'Her nephew \'Urwa concluded from a verse that one could do without going between aṣ-Ṣafā and al-Marwa. What did \'Ā\'isha explain to him?',
    },
    options: [
      { id: 'a', text: { fr: 'Que ce verset avait été abrogé par un autre', ar: 'أن الآية منسوخة بآية أخرى', en: 'That the verse had been abrogated by another' } },
      { id: 'b', text: { fr: 'Que le verset était descendu au sujet des Anṣār, qui se gênaient de les parcourir, et que le Prophète ﷺ avait établi ce parcours : nul n\'a le droit de le délaisser', ar: 'أن الآية نزلت في الأنصار وكانوا يتحرّجون من الطواف بهما، وأن النبي ﷺ سنّ الطواف بينهما فليس لأحد أن يتركه', en: 'That the verse came down about the Anṣār, who felt uneasy about going between them, and that the Prophet ﷺ established this going: no one has the right to abandon it' } },
      { id: 'c', text: { fr: 'Que le parcours n\'était demandé qu\'au pèlerinage, pas à la \'umra', ar: 'أن الطواف بهما لا يُطلب إلا في الحج دون العمرة', en: 'That the going was required only in Hajj, not in \'Umra' } },
      { id: 'd', text: { fr: 'Qu\'il avait raison, mais qu\'il valait mieux les parcourir quand même', ar: 'أنه محق، لكن الأفضل أن يطوف بهما', en: 'That he was right, but that it was better to go between them anyway' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Elle dit que le verset était descendu au sujet des Anṣār : avant l\'Islam, ils se sacralisaient pour l\'idole Manāt, puis se gênaient de parcourir aṣ-Ṣafā et al-Marwa. Et elle ajouta : « Le Messager d\'Allah ﷺ a établi le parcours entre les deux : nul n\'a le droit de le délaisser » (al-Bukhārī 1643). Le savant Abū Bakr ibn \'Abd ar-Raḥmān dit de cette explication : « Voilà une science que je n\'avais jamais entendue. »',
      ar: 'قالت إن الآية نزلت في الأنصار، كانوا قبل أن يسلموا يهلّون لمناة، فكان من أهلّ يتحرّج أن يطوف بالصفا والمروة. ثم قالت: « وَقَدْ سَنَّ رَسُولُ اللَّهِ ﷺ الطَّوَافَ بَيْنَهُمَا، فَلَيْسَ لأَحَدٍ أَنْ يَتْرُكَ الطَّوَافَ بَيْنَهُمَا » (البخاري 1643). وقال العالم أبو بكر بن عبد الرحمن لما سمع ذلك: « إِنَّ هَذَا لَعِلْمٌ مَا كُنْتُ سَمِعْتُهُ ».',
      en: 'She said that the verse came down about the Anṣār: before Islam they entered the sacred state for the idol Manāt, and then felt uneasy about going between aṣ-Ṣafā and al-Marwa. And she added: "The Messenger of Allah ﷺ established the going between the two: no one has the right to abandon it" (al-Bukhārī 1643). The scholar Abū Bakr ibn \'Abd ar-Raḥmān said of this explanation: "This is knowledge I had never heard."',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-002-aisha',
    },
    points: 20,
    tags: ['aisha', 'hajj', 'comprendre'],
  },
  {
    id: 'heroines-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Pendant sa dernière maladie, le Prophète ﷺ dit deux secrets à l\'oreille de Fāṭima : elle pleura, puis elle rit. Qu\'est-ce qui la fit rire ?',
      ar: 'في مرضه الأخير أسرّ النبي ﷺ إلى فاطمة مرتين: فبكت ثم ضحكت. فما الذي أضحكها؟',
      en: 'During his last illness, the Prophet ﷺ whispered two secrets to Fāṭima: she wept, then she laughed. What made her laugh?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'annonce qu\'il guérirait de sa maladie', ar: 'الخبر بأنه سيشفى من مرضه', en: 'The news that he would recover from his illness' } },
      { id: 'b', text: { fr: 'L\'annonce qu\'elle vivrait longtemps après lui', ar: 'الخبر بأنها ستعيش بعده طويلا', en: 'The news that she would live long after him' } },
      { id: 'c', text: { fr: 'L\'annonce que ses fils gouverneraient Médine', ar: 'الخبر بأن ابنيها سيحكمان المدينة', en: 'The news that her sons would govern Medina' } },
      { id: 'd', text: { fr: 'L\'annonce qu\'elle serait la maîtresse des femmes des gens du Paradis, ou des femmes des croyants', ar: 'البشرى بأنها سيدة نساء أهل الجنة أو نساء المؤمنين', en: 'The news that she would be the mistress of the women of the people of Paradise, or of the women of the believers' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Il lui annonça d\'abord l\'approche de son terme, et qu\'elle serait la première de sa famille à le rejoindre : elle pleura. Puis il dit : « Ne serais-tu pas satisfaite d\'être la maîtresse des femmes des gens du Paradis, ou des femmes des croyants ? » Et elle rit (al-Bukhārī 3624, Muslim 2450). Elle garda le secret jusqu\'à la mort du Prophète ﷺ, et vécut six mois après lui (al-Bukhārī 4240).',
      ar: 'أخبرها أولا بقرب أجله، وأنها أول أهل بيته لحاقا به، فبكت. ثم قال: « أَمَا تَرْضَيْنَ أَنْ تَكُونِي سَيِّدَةَ نِسَاءِ أَهْلِ الْجَنَّةِ » أو نساء المؤمنين، فضحكت (البخاري 3624، مسلم 2450). وكتمت السر حتى قُبض النبي ﷺ، وعاشت بعده ستة أشهر (البخاري 4240).',
      en: 'He first told her of the approach of his term, and that she would be the first of his family to join him: she wept. Then he said: "Would you not be pleased to be the mistress of the women of the people of Paradise, or of the women of the believers?" And she laughed (al-Bukhārī 3624, Muslim 2450). She kept the secret until the Prophet ﷺ died, and lived six months after him (al-Bukhārī 4240).',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-003-fatima',
    },
    points: 20,
    tags: ['fatima', 'paradis'],
  },
  {
    id: 'heroines-q016',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Le traité d\'al-Ḥudaybiya obligeait à rendre à La Mecque tout homme venu d\'elle. Pourquoi le Prophète ﷺ ne rendit-il pas Umm Kulthūm bint \'Uqba à sa famille ?',
      ar: 'كان صلح الحديبية يلزم بردّ كل رجل جاء من مكة. فلماذا لم يردّ النبي ﷺ أم كلثوم بنت عقبة إلى أهلها؟',
      en: 'The treaty of al-Ḥudaybiya required that every man who came from Mecca be returned. Why did the Prophet ﷺ not return Umm Kulthūm bint \'Uqba to her family?',
    },
    options: [
      { id: 'a', text: { fr: 'Parce qu\'Allah avait fait descendre au sujet des croyantes émigrées l\'ordre de ne pas les renvoyer aux mécréants', ar: 'لأن الله أنزل في المؤمنات المهاجرات ألا يُرجعن إلى الكفار', en: 'Because Allah had sent down, about the believing women who emigrated, the command not to return them to the disbelievers' } },
      { id: 'b', text: { fr: 'Parce que sa famille n\'avait pas signé le traité', ar: 'لأن أهلها لم يكونوا من أهل الصلح', en: 'Because her family had not signed the treaty' } },
      { id: 'c', text: { fr: 'Parce qu\'elle s\'était déjà mariée à Médine', ar: 'لأنها كانت قد تزوجت بالمدينة', en: 'Because she had already married in Medina' } },
      { id: 'd', text: { fr: 'Parce que sa famille ne la réclama jamais', ar: 'لأن أهلها لم يطلبوها قط', en: 'Because her family never claimed her' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Sa famille vint demander qu\'on la lui rende. Il ne la leur rendit pas, « à cause de ce qu\'Allah avait fait descendre à leur sujet » (al-Bukhārī 2711) : ﴿ si vous constatez qu\'elles sont croyantes, ne les renvoyez pas aux mécréants ﴾ [Al-Mumtahanah : 10]. Jeune fille, elle quitta tout pour Allah, et un verset la protégea.',
      ar: 'جاء أهلها يسألون النبي ﷺ أن يرجعها إليهم، « فَلَمْ يَرْجِعْهَا إِلَيْهِمْ لِمَا أَنْزَلَ اللَّهُ فِيهِنَّ » (البخاري 2711): ﴿ فَإِنْ عَلِمْتُمُوهُنَّ مُؤْمِنَاتٍ فَلَا تَرْجِعُوهُنَّ إِلَى الْكُفَّارِ ﴾ [الممتحنة: 10]. جارية تركت كل شيء لله، فحمتها آية.',
      en: 'Her family came to ask for her to be returned to them. He did not return her, "because of what Allah had sent down about them" (al-Bukhārī 2711): ﴿ And if you know them to be believers, then do not return them to the disbelievers ﴾ [Al-Mumtahanah : 10]. A young girl, she left everything for Allah, and a verse protected her.',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-004-martyres',
    },
    points: 20,
    tags: ['umm-kulthum', 'hudaybiya', 'hijra'],
  },
  {
    id: 'heroines-q017',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Le Prophète ﷺ se réveilla en souriant près d\'Umm Ḥarām bint Milḥān. Que lui annonça-t-il quand elle lui demanda d\'invoquer Allah pour elle ?',
      ar: 'استيقظ النبي ﷺ يتبسّم عند أم حرام بنت ملحان. فبمَ أخبرها لما سألته أن يدعو الله لها؟',
      en: 'The Prophet ﷺ woke up smiling near Umm Ḥarām bint Milḥān. What did he tell her when she asked him to supplicate Allah for her?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'elle verrait le Paradis en rêve avant de mourir', ar: 'أنها سترى الجنة في المنام قبل موتها', en: 'That she would see Paradise in a dream before she died' } },
      { id: 'b', text: { fr: 'Qu\'un de ses fils deviendrait un grand savant', ar: 'أن أحد أبنائها سيكون عالما كبيرا', en: 'That one of her sons would become a great scholar' } },
      { id: 'c', text: { fr: 'Qu\'elle serait parmi les premiers de sa communauté à faire campagne sur la mer', ar: 'أنها من الأولين من أمته الذين يغزون البحر', en: 'That she would be among the first of his community to campaign on the sea' } },
      { id: 'd', text: { fr: 'Qu\'elle serait la dernière des Compagnes à mourir', ar: 'أنها آخر الصحابيات موتا', en: 'That she would be the last of the women Companions to die' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Il lui dit : « Tu es parmi les premiers. » Elle partit avec son mari \'Ubāda ibn aṣ-Ṣāmit la première fois que les musulmans prirent la mer ; au retour, en Syrie, sa monture la jeta à terre et elle mourut (al-Bukhārī 2799). Il avait dit aussi que la première armée de sa communauté qui ferait campagne sur mer s\'était rendu le Paradis obligatoire, et à sa question il avait répondu : « Tu en fais partie » (al-Bukhārī 2924).',
      ar: 'قال لها: « أَنْتِ مِنَ الأَوَّلِينَ ». فخرجت مع زوجها عبادة بن الصامت أول ما ركب المسلمون البحر، فلما انصرفوا ونزلوا الشام صرعتها دابتها فماتت (البخاري 2799). وقال ﷺ: « أَوَّلُ جَيْشٍ مِنْ أُمَّتِي يَغْزُونَ الْبَحْرَ قَدْ أَوْجَبُوا »، فسألته: أنا فيهم؟ قال إنها فيهم (البخاري 2924).',
      en: 'He said to her: "You are among the first." She set out with her husband \'Ubāda ibn aṣ-Ṣāmit the first time the Muslims took to the sea; on the way back, in Syria, her mount threw her and she died (al-Bukhārī 2799). He had also said that the first army of his community to campaign on the sea had made Paradise obligatory for itself, and to her question he had answered: "You are among them" (al-Bukhārī 2924).',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-005-combattantes',
    },
    points: 20,
    tags: ['umm-haram', 'mer'],
  },
  {
    id: 'heroines-q018',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'On rapporta à Ḥafṣa bint Sīrīn, de seconde main, une parole du Prophète ﷺ sur la sortie des jeunes filles aux deux fêtes. Que fit-elle ?',
      ar: 'بلغ حفصة بنت سيرين بالواسطة قول للنبي ﷺ في خروج العواتق في العيدين. فماذا فعلت؟',
      en: 'A saying of the Prophet ﷺ about young girls going out on the two festivals reached Ḥafṣa bint Sīrīn second-hand. What did she do?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle l\'enseigna aussitôt, sans chercher plus loin', ar: 'علّمته في الحال دون أن تتثبّت', en: 'She taught it at once, without looking further' } },
      { id: 'b', text: { fr: 'Elle attendit l\'arrivée d\'Umm \'Aṭiyya pour lui demander si elle l\'avait entendu du Prophète ﷺ', ar: 'انتظرت قدوم أم عطية فسألتها: أسمعتِ النبي ﷺ؟', en: 'She waited for Umm \'Aṭiyya to arrive and asked her whether she had heard it from the Prophet ﷺ' } },
      { id: 'c', text: { fr: 'Elle le rejeta, parce qu\'il venait d\'une femme', ar: 'ردّته لأن من روته امرأة', en: 'She rejected it, because it came from a woman' } },
      { id: 'd', text: { fr: 'Elle écrivit au gouverneur pour qu\'il tranche', ar: 'كتبت إلى الأمير ليفصل فيه', en: 'She wrote to the governor for him to decide' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ḥafṣa raconte : « Quand Umm \'Aṭiyya arriva, je lui demandai : "L\'as-tu entendu du Prophète ﷺ ?" Elle dit : "Par mon père, oui !" » (al-Bukhārī 324). Elle ne se contenta pas d\'un « on dit » : elle remonta à celle qui avait entendu.',
      ar: 'قالت حفصة: « فَلَمَّا قَدِمَتْ أُمُّ عَطِيَّةَ سَأَلْتُهَا أَسَمِعْتِ النَّبِيَّ ﷺ قَالَتْ بِأَبِي نَعَمْ » (البخاري 324). لم تكتف بخبر بالواسطة، بل رجعت إلى من سمعت بنفسها.',
      en: 'Ḥafṣa relates: "When Umm \'Aṭiyya came, I asked her: \'Did you hear it from the Prophet ﷺ?\' She said: \'By my father, yes!\'" (al-Bukhārī 324). She was not content with hearsay: she went back to the one who had heard it.',
    },
    reference: {
      courseSlug: 'femmes-heroiques-islam',
      lessonId: 'heroines-006-savantes',
    },
    points: 20,
    tags: ['hafsa-bint-sirin', 'verifier'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizHeroines: Quiz = {
  id: 'quiz-history-heroines',
  type: 'module',
  courseSlug: 'femmes-heroiques-islam',
  level: 'beginner',
  title: {
    fr: 'Quiz : Les Femmes Héroïques de l\'Islam',
    ar: 'اختبار: النساء البطلات في الإسلام',
    en: 'Quiz: The Heroic Women of Islam',
  },
  description: {
    fr: 'Testez vos connaissances sur Khadīja, \'Ā\'isha, Fāṭima, les premières croyantes, les croyantes au cœur des batailles et les savantes, d\'après le Coran et les hadiths authentiques.',
    ar: 'اختبر معلوماتك عن خديجة وعائشة وفاطمة والمؤمنات الأوائل والمؤمنات في قلب المعارك والعالمات، من خلال القرآن والأحاديث الصحيحة.',
    en: 'Test your knowledge of Khadīja, \'Ā\'isha, Fāṭima, the first believing women, the believing women at the heart of the battles and the women scholars, from the Quran and the authentic hadiths.',
  },
  instructions: {
    fr: 'Chaque explication cite le Coran ou un hadith authentique, avec son numéro. Pour aller plus loin, rapprochez-vous des savants et des enseignants de confiance.',
    ar: 'كل شرح يستشهد بالقرآن أو بحديث صحيح مع رقمه. وللاستزادة اقترب من العلماء والمعلمين الموثوقين.',
    en: 'Each explanation quotes the Quran or an authentic hadith, with its number. To go further, turn to trusted scholars and teachers.',
  },
  questions,
  duration: 15,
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

export default quizHeroines;
