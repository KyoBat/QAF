/**
 * Quiz Approfondissement de la Foi — Aqeedah Niveau 2
 *
 * Écrit le 8 décembre 2026 sur le cours aqeedah-niveau-2 vérifié (leçons 2 à 9
 * du dossier aqeedah, fr/ar/en alignés) : deux questions environ par leçon,
 * le plus souvent sur la scène qui l'ouvre. Chaque explication cite sa preuve :
 * Coran, hadith numéroté du corpus, ou ouvrage nommé (al-'Ubūdiyya d'Ibn
 * Taymiyya).
 *
 * Niveau : Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  {
    id: 'aqeedah2-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Pharaon demanda : « Qui donc est votre Seigneur, ô Moïse ? » Que répondit Moïse ?',
      ar: 'قال فرعون: ﴿ فَمَنْ رَبُّكُمَا يَا مُوسَىٰ ﴾، فبمَ أجاب موسى؟',
      en: 'Pharaoh asked: "So who is the Lord of you two, O Moses?" What did Moses answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Notre Seigneur est le soleil qui donne la vie »', ar: 'ربنا الشمس التي تهب الحياة', en: '"Our Lord is the sun that gives life"' } },
      { id: 'b', text: { fr: '« Notre Seigneur est Celui qui a donné à chaque chose sa propre nature puis l\'a dirigée »', ar: 'ربنا الذي أعطى كل شيء خلقه ثم هدى', en: '"Our Lord is He who gave each thing its form and then guided it"' } },
      { id: 'c', text: { fr: '« Notre Seigneur est le roi d\'Égypte »', ar: 'ربنا ملك مصر', en: '"Our Lord is the king of Egypt"' } },
      { id: 'd', text: { fr: 'Il refusa de répondre', ar: 'رفض أن يجيب', en: 'He refused to answer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Notre Seigneur, dit Moïse, est Celui qui a donné à chaque chose sa propre nature puis l\'a dirigée » [Ta-Ha : 50]. C\'est le Tawḥīd ar-rubūbiyya : Allah seul crée, possède et dirige toute chose.',
      ar: 'قال تعالى: ﴿ قَالَ رَبُّنَا الَّذِي أَعْطَىٰ كُلَّ شَيْءٍ خَلْقَهُ ثُمَّ هَدَىٰ ﴾ [طه: 50]. وهذا توحيد الربوبية: الله وحده الخالق المالك المدبر.',
      en: '"Our Lord is He who gave each thing its form and then guided [it]" [Ta-Ha : 50]. This is Tawḥīd ar-Rubūbiyyah: Allah alone creates, owns and directs all things.',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-002',
    },
    points: 10,
    tags: ['aqeedah', 'rububiyya', 'moise'],
  },
  {
    id: 'aqeedah2-q002',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Autour de la Ka\'ba, les polythéistes disaient dans leur talbiya « Me voici, Tu n\'as pas d\'associé ». Qu\'ajoutaient-ils, et que montre cet ajout ?',
      ar: 'كان المشركون يقولون في تلبيتهم حول الكعبة: لبيك لا شريك لك. فماذا كانوا يزيدون، وعلامَ يدل ذلك؟',
      en: 'Around the Ka\'bah, the polytheists said in their talbiyah "Here I am, You have no partner". What did they add, and what does this addition show?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien : ils étaient monothéistes', ar: 'لا شيء، فقد كانوا موحدين', en: 'Nothing: they were monotheists' } },
      { id: 'b', text: { fr: '« Et Muhammad est Ton messager »', ar: 'وأن محمدًا رسولك', en: '"And Muhammad is Your messenger"' } },
      { id: 'c', text: { fr: 'Ils niaient ensuite l\'existence d\'Allah', ar: 'ثم ينكرون وجود الله', en: 'They then denied Allah\'s existence' } },
      { id: 'd', text: { fr: '« Sauf un associé qui T\'appartient : Tu le possèdes, lui et ce qu\'il possède » : ils reconnaissaient la seigneurie d\'Allah tout en Lui associant d\'autres dans l\'adoration', ar: 'إلا شريكًا هو لك تملكه وما ملك: فكانوا يقرّون بالربوبية ويشركون في العبادة', en: '"Except a partner who belongs to You: You own him and whatever he owns": they acknowledged Allah\'s Lordship while associating others with Him in worship' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Le Prophète ﷺ les entendait et disait : « Malheur à vous ! Arrêtez-vous là, arrêtez-vous là ! » Mais ils ajoutaient : « … sauf un associé qui T\'appartient : Tu le possèdes, lui et ce qu\'il possède » (Muslim 1185). Reconnaître qu\'Allah crée et possède ne suffit donc pas sans L\'adorer seul.',
      ar: 'كان النبي ﷺ يسمعهم فيقول: ويلكم قد قد، فيزيدون: « إِلاَّ شَرِيكًا هُوَ لَكَ تَمْلِكُهُ وَمَا مَلَكَ » (مسلم 1185). فالإقرار بأن الله الخالق المالك لا يكفي دون إفراده بالعبادة.',
      en: 'The Prophet ﷺ heard them and said: "Woe to you! Stop there, stop there!" But they added: "…except a partner who belongs to You: You own him and whatever he owns" (Muslim 1185). So acknowledging that Allah creates and owns is not enough without worshipping Him alone.',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-002',
    },
    points: 15,
    tags: ['aqeedah', 'rububiyya', 'talbiya'],
  },
  {
    id: 'aqeedah2-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Pour quelle raison Allah a-t-Il créé les djinns et les hommes ?',
      ar: 'لماذا خلق الله الجن والإنس؟',
      en: 'Why did Allah create the jinn and mankind?',
    },
    options: [
      { id: 'a', text: { fr: 'Pour qu\'ils L\'adorent', ar: 'ليعبدوه', en: 'To worship Him' } },
      { id: 'b', text: { fr: 'Pour qu\'ils construisent des villes', ar: 'ليبنوا المدن', en: 'To build cities' } },
      { id: 'c', text: { fr: 'Pour qu\'Il ait besoin d\'eux', ar: 'لحاجته إليهم', en: 'Because He needs them' } },
      { id: 'd', text: { fr: 'Sans raison', ar: 'بلا حكمة', en: 'For no reason' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Je n\'ai créé les djinns et les hommes que pour qu\'ils M\'adorent » [Adh-Dhariyat : 56]. Le croyant le redit dans chaque rak\'a : « C\'est Toi que nous adorons » (Al-Fātiḥa 5).',
      ar: 'قال تعالى: ﴿ وَمَا خَلَقْتُ الْجِنَّ وَالْإِنْسَ إِلَّا لِيَعْبُدُونِ ﴾ [الذاريات: 56]، ويقول المؤمن في كل ركعة: ﴿ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴾ (الفاتحة: 5).',
      en: '"And I did not create the jinn and mankind except to worship Me" [Adh-Dhariyat : 56]. The believer repeats it in every rak\'ah: "It is You we worship" (Al-Fatihah 5).',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-003',
    },
    points: 10,
    tags: ['aqeedah', 'uluhiyya', 'adoration'],
  },
  {
    id: 'aqeedah2-q004',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Comment Ibn Taymiyya définit-il l\'adoration (\'ibāda) dans son épître al-\'Ubūdiyya ?',
      ar: 'كيف عرّف ابن تيمية العبادة في رسالة العبودية؟',
      en: 'How does Ibn Taymiyyah define worship (\'ibādah) in his epistle al-\'Ubūdiyyah?',
    },
    options: [
      { id: 'a', text: { fr: 'Les cinq prières, et rien d\'autre', ar: 'الصلوات الخمس لا غير', en: 'The five prayers, and nothing else' } },
      { id: 'b', text: { fr: 'Les seuls actes du corps', ar: 'أعمال الجوارح وحدها', en: 'Only the actions of the body' } },
      { id: 'c', text: { fr: 'Un nom qui rassemble tout ce qu\'Allah aime et agrée, en paroles et en actes, intérieurs et apparents', ar: 'اسم جامع لكل ما يحبه الله ويرضاه من الأقوال والأعمال الباطنة والظاهرة', en: 'A comprehensive term for everything Allah loves and is pleased with, of sayings and deeds, inward and outward' } },
      { id: 'd', text: { fr: 'Ce que la coutume d\'un pays considère comme religieux', ar: 'ما يعدّه عرف البلد دينًا', en: 'Whatever a country\'s custom considers religious' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Taymiyya : « L\'adoration est un nom qui rassemble tout ce qu\'Allah aime et agrée, en paroles et en actes, intérieurs et apparents. » Il cite ensuite la prière, la zakāt, le jeûne, le pèlerinage, la parole véridique, la bonté envers les parents, l\'invocation, puis l\'amour d\'Allah, la crainte, la confiance, l\'espoir (al-\'Ubūdiyya).',
      ar: 'قال ابن تيمية: العبادة هي اسم جامع لكل ما يحبه الله ويرضاه من الأقوال والأعمال الباطنة والظاهرة، ثم ذكر الصلاة والزكاة والصيام والحج وصدق الحديث وبر الوالدين والدعاء، ثم حب الله وخشيته والتوكل عليه والرجاء (العبودية).',
      en: 'Ibn Taymiyyah: "Worship is a comprehensive term for everything Allah loves and is pleased with, of sayings and deeds, inward and outward." He then lists the prayer, the zakāh, fasting, pilgrimage, truthful speech, kindness to parents, supplication, then love of Allah, fear, reliance and hope (al-\'Ubūdiyyah).',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-003',
    },
    points: 20,
    tags: ['aqeedah', 'uluhiyya', 'ibn-taymiyya'],
  },
  {
    id: 'aqeedah2-q005',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Avant de dire « Affranchis-la, car elle est croyante », quelles deux questions le Prophète ﷺ posa-t-il à la jeune bergère de Mu\'āwiya ibn al-Ḥakam ?',
      ar: 'ما السؤالان اللذان سألهما النبي ﷺ جارية معاوية بن الحكم قبل أن يقول: أعتقها فإنها مؤمنة؟',
      en: 'Before saying "Free her, for she is a believer", which two questions did the Prophet ﷺ ask Mu\'āwiyah ibn al-Ḥakam\'s young shepherdess?',
    },
    options: [
      { id: 'a', text: { fr: '« Où est Allah ? » et « Qui suis-je ? »', ar: 'أين الله؟ ومن أنا؟', en: '"Where is Allah?" and "Who am I?"' } },
      { id: 'b', text: { fr: '« Combien de prières fais-tu ? » et « Jeûnes-tu ? »', ar: 'كم تصلين؟ وهل تصومين؟', en: '"How many prayers do you pray?" and "Do you fast?"' } },
      { id: 'c', text: { fr: '« Quel est ton nom ? » et « Quelle est ta tribu ? »', ar: 'ما اسمك؟ وما قبيلتك؟', en: '"What is your name?" and "What is your tribe?"' } },
      { id: 'd', text: { fr: '« Connais-tu la Fātiḥa ? » et « Sais-tu lire ? »', ar: 'أتحفظين الفاتحة؟ وهل تقرئين؟', en: '"Do you know al-Fātiḥah?" and "Can you read?"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Il lui demanda : « Où est Allah ? » Elle répondit : « Au ciel. » — « Qui suis-je ? » — « Tu es le Messager d\'Allah. » Il dit alors : « Affranchis-la, car elle est croyante » (Muslim 537). La leçon le cite avec les versets de l\'élévation (Ta-Ha 5, Al-Mulk 16).',
      ar: 'قال لها: « أَيْنَ اللَّهُ »، قالت: في السماء. قال: « مَنْ أَنَا »، قالت: أنت رسول الله. قال: « أَعْتِقْهَا فَإِنَّهَا مُؤْمِنَةٌ » (مسلم 537). وذكره الدرس مع آيات العلو (طه: 5، الملك: 16).',
      en: 'He asked her: "Where is Allah?" She answered: "In the heaven." — "Who am I?" — "You are the Messenger of Allah." He then said: "Free her, for she is a believer" (Muslim 537). The lesson cites it with the verses of elevation (Ta-Ha 5, Al-Mulk 16).',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-004',
    },
    points: 15,
    tags: ['aqeedah', 'asma-sifat', 'elevation'],
  },
  {
    id: 'aqeedah2-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: '\'Ā\'isha, dans un coin de la pièce, n\'entendait pas toute la plainte de Khawla. Que dit-elle quand Allah révéla le début de la sourate al-Mujādila ?',
      ar: 'كانت عائشة في ناحية البيت يخفى عليها بعض كلام خولة. فماذا قالت لما أنزل الله أول سورة المجادلة؟',
      en: '\'Ā\'ishah, in a corner of the room, could not hear all of Khawlah\'s complaint. What did she say when Allah revealed the opening of Sūrat al-Mujādilah?',
    },
    options: [
      { id: 'a', text: { fr: '« Allah a pardonné à Khawla »', ar: 'غفر الله لخولة', en: '"Allah has forgiven Khawlah"' } },
      { id: 'b', text: { fr: '« Je n\'ai rien compris »', ar: 'لم أفهم شيئًا', en: '"I did not understand anything"' } },
      { id: 'c', text: { fr: '« Louange à Allah, dont l\'ouïe embrasse toutes les voix ! »', ar: 'الحمد لله الذي وسع سمعه الأصوات', en: '"Praise be to Allah, whose hearing encompasses all voices!"' } },
      { id: 'd', text: { fr: 'Elle se tut', ar: 'سكتت', en: 'She remained silent' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Louange à Allah, dont l\'ouïe embrasse toutes les voix ! » (an-Nasā\'ī 3460, Ibn Mājah 188). Allah avait révélé : « Allah a bien entendu la parole de celle qui discutait avec toi à propos de son époux et se plaignait à Allah » [Al-Mujadilah : 1].',
      ar: 'قالت عائشة: « الْحَمْدُ لِلَّهِ الَّذِي وَسِعَ سَمْعُهُ الأَصْوَاتَ » (النسائي 3460، ابن ماجه 188)، وقد أنزل الله: ﴿ قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا وَتَشْتَكِي إِلَى اللَّهِ ﴾ [المجادلة: 1].',
      en: '"Praise be to Allah, whose hearing encompasses all voices!" (an-Nasā\'ī 3460, Ibn Mājah 188). Allah had revealed: "Certainly has Allah heard the speech of the one who argues with you, [O Muhammad], concerning her husband and directs her complaint to Allah" [Al-Mujadilah : 1].',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-004',
    },
    points: 15,
    tags: ['aqeedah', 'asma-sifat', 'ouie'],
  },
  {
    id: 'aqeedah2-q007',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quel fut le premier mot de l\'ange au Prophète ﷺ dans la grotte de Ḥirā\' ?',
      ar: 'ما أول كلمة قالها الملك للنبي ﷺ في غار حراء؟',
      en: 'What was the angel\'s first word to the Prophet ﷺ in the cave of Ḥirā\'?',
    },
    options: [
      { id: 'a', text: { fr: '« Prie ! »', ar: 'صلِّ', en: '"Pray!"' } },
      { id: 'b', text: { fr: '« Lis ! »', ar: 'اقرأ', en: '"Read!"' } },
      { id: 'c', text: { fr: '« Lève-toi ! »', ar: 'قم', en: '"Arise!"' } },
      { id: 'd', text: { fr: '« Paix sur toi ! »', ar: 'السلام عليك', en: '"Peace be upon you!"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'L\'ange lui dit : « Lis ! » — « Je ne sais pas lire. » Il le serra jusqu\'à l\'épuisement, trois fois, puis récita : « Lis, au nom de ton Seigneur qui a créé ». Le Prophète ﷺ rentra chez Khadīja le cœur tremblant : « Couvrez-moi ! » (al-Bukhārī 3). C\'était sa première rencontre avec Jibrīl.',
      ar: 'جاءه الملك فقال: « اقْرَأْ »، قال: « مَا أَنَا بِقَارِئٍ »، فغطّه ثلاثًا ثم قال: ﴿ اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ﴾، فرجع بها يرجف فؤاده إلى خديجة فقال: « زَمِّلُونِي زَمِّلُونِي » (البخاري 3). وكان ذلك أول لقائه بجبريل.',
      en: 'The angel said to him: "Read!" — "I cannot read." He pressed him until he could bear no more, three times, then recited: "Read in the name of your Lord who created". The Prophet ﷺ returned to Khadījah with his heart trembling: "Cover me!" (al-Bukhārī 3). It was his first encounter with Jibrīl.',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-005',
    },
    points: 10,
    tags: ['aqeedah', 'anges', 'jibril'],
  },
  {
    id: 'aqeedah2-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Comment Abraham comprit-il que ses hôtes, venus lui annoncer une bonne nouvelle, n\'étaient pas des hommes ordinaires ?',
      ar: 'كيف عرف إبراهيم أن ضيوفه الذين جاؤوه بالبشرى ليسوا بشرًا عاديين؟',
      en: 'How did Abraham understand that his guests, who came with good tidings, were not ordinary men?',
    },
    options: [
      { id: 'a', text: { fr: 'Ils avaient des ailes visibles', ar: 'كانت لهم أجنحة ظاهرة', en: 'They had visible wings' } },
      { id: 'b', text: { fr: 'Ils parlaient une langue inconnue', ar: 'كانوا يتكلمون لغة مجهولة', en: 'They spoke an unknown language' } },
      { id: 'c', text: { fr: 'Ils arrivèrent du ciel sous ses yeux', ar: 'نزلوا من السماء أمام عينيه', en: 'They came down from the sky before his eyes' } },
      { id: 'd', text: { fr: 'Leurs mains n\'approchaient pas du veau rôti qu\'il leur avait servi', ar: 'رأى أيديهم لا تصل إلى العجل الحنيذ الذي قدّمه لهم', en: 'Their hands did not reach for the roasted calf he had served them' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Il apporta aussitôt un veau rôti (Hūd 69). « Puis, lorsqu\'il vit que leurs mains ne l\'approchaient pas, il fut pris de suspicion à leur égard et ressentit de la peur vis-à-vis d\'eux. Ils dirent: «N\'aie pas peur, nous sommes envoyés au peuple de Lot». » [Hud : 70]. C\'étaient des anges : ils peuvent prendre forme humaine.',
      ar: 'جاءهم بعجل حنيذ (هود: 69)، ﴿ فَلَمَّا رَأَىٰ أَيْدِيَهُمْ لَا تَصِلُ إِلَيْهِ نَكِرَهُمْ وَأَوْجَسَ مِنْهُمْ خِيفَةً ۚ قَالُوا لَا تَخَفْ إِنَّا أُرْسِلْنَا إِلَىٰ قَوْمِ لُوطٍ ﴾ [هود: 70]. وكانوا ملائكة، والملائكة تتمثل بصورة البشر.',
      en: 'He promptly brought a roasted calf (Hud 69). "But when he saw their hands not reaching for it, he distrusted them and felt from them apprehension. They said, \'Fear not. We have been sent to the people of Lot\'" [Hud : 70]. They were angels: angels can take human form.',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-005',
    },
    points: 15,
    tags: ['aqeedah', 'anges', 'abraham'],
  },
  {
    id: 'aqeedah2-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Pourquoi Abū Bakr chargea-t-il Zayd ibn Thābit de rassembler le Coran ?',
      ar: 'لماذا كلّف أبو بكر زيد بن ثابت بجمع القرآن؟',
      en: 'Why did Abū Bakr charge Zayd ibn Thābit with collecting the Qur\'an?',
    },
    options: [
      { id: 'a', text: { fr: 'Parce que le Coran n\'avait jamais été écrit', ar: 'لأن القرآن لم يُكتب قط', en: 'Because the Qur\'an had never been written down' } },
      { id: 'b', text: { fr: 'Après la bataille de Yamāma, où beaucoup de récitateurs avaient été tués ; Zayd, jeune et intelligent, écrivait la révélation pour le Prophète ﷺ', ar: 'بعد اليمامة وقد استحرّ القتل بالقرّاء، وكان زيد شابًّا عاقلًا يكتب الوحي للنبي ﷺ', en: 'After the battle of Yamāmah, where many reciters had been killed; Zayd, young and intelligent, used to write the revelation for the Prophet ﷺ' } },
      { id: 'c', text: { fr: 'Pour le traduire en persan', ar: 'لترجمته إلى الفارسية', en: 'To translate it into Persian' } },
      { id: 'd', text: { fr: 'Parce que Zayd le lui avait demandé', ar: 'لأن زيدًا طلب ذلك', en: 'Because Zayd had asked him to' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Abū Bakr lui dit : « Tu es un homme jeune, intelligent, nous n\'avons rien à te reprocher, et tu écrivais la révélation pour le Messager d\'Allah ﷺ : recherche le Coran et rassemble-le. » Zayd dit : « Par Allah, s\'ils m\'avaient chargé de déplacer une montagne, cela ne m\'aurait pas été plus lourd » (al-Bukhārī 4986).',
      ar: 'قال له أبو بكر: « إِنَّكَ رَجُلٌ شَابٌّ عَاقِلٌ لاَ نَتَّهِمُكَ، وَقَدْ كُنْتَ تَكْتُبُ الْوَحْىَ لِرَسُولِ اللَّهِ فَتَتَبَّعِ الْقُرْآنَ فَاجْمَعْهُ »، قال زيد: « فَوَاللَّهِ لَوْ كَلَّفُونِي نَقْلَ جَبَلٍ مِنَ الْجِبَالِ مَا كَانَ أَثْقَلَ عَلَىَّ مِمَّا أَمَرَنِي مِنْ جَمْعِ الْقُرْآنِ » (البخاري 4986).',
      en: 'Abū Bakr told him: "You are a young, intelligent man, we have nothing to reproach you with, and you used to write the revelation for the Messenger of Allah ﷺ: search out the Qur\'an and collect it." Zayd said: "By Allah, had they asked me to move a mountain, it would not have been heavier for me" (al-Bukhārī 4986).',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-006',
    },
    points: 15,
    tags: ['aqeedah', 'livres', 'coran'],
  },
  {
    id: 'aqeedah2-q010',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Pourquoi \'Uthmān fit-il recopier les feuillets d\'Abū Bakr en un seul Muṣḥaf envoyé dans chaque région ?',
      ar: 'لماذا نسخ عثمان صحف أبي بكر في مصحف واحد أرسله إلى كل أفق؟',
      en: 'Why did \'Uthmān have Abū Bakr\'s sheets copied into one Muṣḥaf sent to every region?',
    },
    options: [
      { id: 'a', text: { fr: 'Ḥudhayfa, alarmé par les divergences de récitation entre les combattants de Syrie et d\'Irak, lui demanda de rattraper la communauté avant qu\'elle ne diverge sur le Livre', ar: 'فزع حذيفة من اختلاف أهل الشام والعراق في القراءة، فطلب منه أن يدرك الأمة قبل أن تختلف في الكتاب', en: 'Ḥudhayfah, alarmed by the differences in recitation between the fighters of Syria and Iraq, asked him to save the community before it differed over the Book' } },
      { id: 'b', text: { fr: 'Parce que les feuillets avaient été perdus', ar: 'لأن الصحف ضاعت', en: 'Because the sheets had been lost' } },
      { id: 'c', text: { fr: 'Pour ajouter des sourates oubliées', ar: 'لإضافة سور منسية', en: 'To add forgotten sūrahs' } },
      { id: 'd', text: { fr: 'Pour remplacer l\'arabe de Quraysh par d\'autres dialectes', ar: 'لإبدال لسان قريش بلهجات أخرى', en: 'To replace the tongue of Quraysh with other dialects' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ḥudhayfa ibn al-Yamān, revenu d\'Arménie et d\'Azerbaïdjan, dit à \'Uthmān : « Ô Commandeur des croyants, rattrape cette communauté avant qu\'elle ne diverge sur le Livre comme ont divergé les juifs et les chrétiens ! » (al-Bukhārī 4987). \'Uthmān fit recopier les feuillets gardés par Ḥafṣa et dit : « Si vous divergez avec Zayd, écrivez-le dans la langue de Quraysh, car c\'est dans leur langue qu\'il est descendu. »',
      ar: 'قال حذيفة بن اليمان لعثمان: « يَا أَمِيرَ الْمُؤْمِنِينَ أَدْرِكْ هَذِهِ الأُمَّةَ قَبْلَ أَنْ يَخْتَلِفُوا فِي الْكِتَابِ اخْتِلاَفَ الْيَهُودِ وَالنَّصَارَى » (البخاري 4987)، فنسخ عثمان الصحف التي كانت عند حفصة، وقال للرهط القرشيين: إذا اختلفتم أنتم وزيد في شيء فاكتبوه بلسان قريش فإنما نزل بلسانهم.',
      en: 'Ḥudhayfah ibn al-Yamān, back from Armenia and Azerbaijan, said to \'Uthmān: "O Commander of the Believers, save this community before they differ over the Book as the Jews and the Christians differed!" (al-Bukhārī 4987). \'Uthmān had the sheets kept by Ḥafṣah copied and said: "If you differ with Zayd, write it in the tongue of Quraysh, for it was revealed in their tongue."',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-006',
    },
    points: 20,
    tags: ['aqeedah', 'livres', 'mushaf'],
  },
  {
    id: 'aqeedah2-q011',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'À Ṭā\'if, l\'ange des montagnes proposa de refermer les deux montagnes sur ceux qui avaient repoussé le Prophète ﷺ. Que répondit-il ?',
      ar: 'عرض ملك الجبال أن يطبق الأخشبين على من ردّ النبي ﷺ بالطائف. فبمَ أجاب؟',
      en: 'At Ṭā\'if, the angel of the mountains offered to close the two mountains over those who had rejected the Prophet ﷺ. What did he answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Fais-le, ils le méritent »', ar: 'افعل فإنهم يستحقون', en: '"Do it, they deserve it"' } },
      { id: 'b', text: { fr: '« Attends qu\'ils s\'excusent »', ar: 'انتظر حتى يعتذروا', en: '"Wait until they apologise"' } },
      { id: 'c', text: { fr: '« J\'espère plutôt qu\'Allah fera sortir de leurs reins des gens qui adoreront Allah seul, sans rien Lui associer »', ar: 'بل أرجو أن يخرج الله من أصلابهم من يعبد الله وحده لا يشرك به شيئًا', en: '"Rather, I hope that Allah will bring forth from their loins people who will worship Allah alone, associating nothing with Him"' } },
      { id: 'd', text: { fr: 'Il ne répondit pas', ar: 'لم يُجب', en: 'He did not answer' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Il raconta ce jour à \'Ā\'isha comme plus dur que celui d\'Uḥud. À l\'offre de l\'ange des montagnes, il répondit : « J\'espère plutôt qu\'Allah fera sortir de leurs reins des gens qui adoreront Allah seul, sans rien Lui associer » (al-Bukhārī 3231, Muslim 1795).',
      ar: 'حدّث عائشة أنه أشد عليه من يوم أحد، ولما عرض عليه ملك الجبال قال: « بَلْ أَرْجُو أَنْ يُخْرِجَ اللَّهُ مِنْ أَصْلاَبِهِمْ مَنْ يَعْبُدُ اللَّهَ وَحْدَهُ لاَ يُشْرِكُ بِهِ شَيْئًا » (البخاري 3231، مسلم 1795).',
      en: 'He told \'Ā\'ishah that this day was harder for him than the day of Uḥud. To the angel of the mountains\' offer, he answered: "Rather, I hope that Allah will bring forth from their loins people who will worship Allah alone, associating nothing with Him" (al-Bukhārī 3231, Muslim 1795).',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-007',
    },
    points: 10,
    tags: ['aqeedah', 'messagers', 'taif'],
  },
  {
    id: 'aqeedah2-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon Ibn \'Abbās, quelle parole Abraham prononça-t-il quand il fut jeté dans le feu ?',
      ar: 'ما الكلمة التي قالها إبراهيم حين أُلقي في النار كما قال ابن عباس؟',
      en: 'According to Ibn \'Abbās, what did Abraham say when he was thrown into the fire?',
    },
    options: [
      { id: 'a', text: { fr: '« Seigneur, pourquoi m\'as-Tu abandonné ? »', ar: 'رب لماذا تركتني', en: '"Lord, why have You forsaken me?"' } },
      { id: 'b', text: { fr: '« Ḥasbunā Allāhu wa ni\'ma l-wakīl : Allah nous suffit, et quel excellent Garant ! »', ar: 'حسبنا الله ونعم الوكيل', en: '"Ḥasbunā Allāhu wa ni\'ma l-wakīl: Allah is sufficient for us, and He is the best Disposer of affairs!"' } },
      { id: 'c', text: { fr: '« Ô Jibrīl, sauve-moi ! »', ar: 'يا جبريل أنقذني', en: '"O Jibrīl, save me!"' } },
      { id: 'd', text: { fr: 'Il ne dit rien', ar: 'لم يقل شيئًا', en: 'He said nothing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Abbās rapporte qu\'Abraham dit « Ḥasbunā Allāhu wa ni\'ma l-wakīl » quand il fut jeté dans le feu (al-Bukhārī 4563). Et Allah dit : « O feu, sois pour Abraham une fraîcheur salutaire » [Al-Anbiya\' : 69]. Le récit de Jibrīl lui proposant son aide n\'a pas de source sûre : il a été retiré du cours.',
      ar: 'قال ابن عباس: ﴿ حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ ﴾ قالها إبراهيم حين أُلقي في النار (البخاري 4563). وقال الله: ﴿ قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ ﴾ [الأنبياء: 69]. أما قصة عرض جبريل عليه المساعدة فلا تثبت، وقد حُذفت من الدرس.',
      en: 'Ibn \'Abbās reports that Abraham said "Ḥasbunā Allāhu wa ni\'ma l-wakīl" when he was thrown into the fire (al-Bukhārī 4563). And Allah said: "O fire, be coolness and safety upon Abraham" [Al-Anbiya\' : 69]. The story of Jibrīl offering him help has no sound source: it was removed from the course.',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-007',
    },
    points: 20,
    tags: ['aqeedah', 'messagers', 'abraham'],
  },
  {
    id: 'aqeedah2-q013',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Un Bédouin demanda : « Quand viendra l\'Heure ? » Que lui répondit d\'abord le Prophète ﷺ ?',
      ar: 'سأل أعرابي: متى الساعة؟ فبمَ أجابه النبي ﷺ أولًا؟',
      en: 'A Bedouin asked: "When will the Hour come?" What did the Prophet ﷺ answer him first?',
    },
    options: [
      { id: 'a', text: { fr: '« Et qu\'as-tu préparé pour elle ? »', ar: 'وماذا أعددت لها؟', en: '"And what have you prepared for it?"' } },
      { id: 'b', text: { fr: '« Dans cent ans »', ar: 'بعد مائة سنة', en: '"In a hundred years"' } },
      { id: 'c', text: { fr: '« Demain »', ar: 'غدًا', en: '"Tomorrow"' } },
      { id: 'd', text: { fr: '« Ne pose pas de questions »', ar: 'لا تسأل', en: '"Do not ask questions"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et qu\'as-tu préparé pour elle ? » L\'homme dit : « Rien de grand… sinon que j\'aime Allah et Son Messager. » — « Tu seras avec ceux que tu aimes. » Anas dit : « Rien ne nous a autant réjouis que cette parole » (al-Bukhārī 3688, Muslim 2639). Seul Allah connaît l\'Heure (Al-A\'rāf 187).',
      ar: 'قال: « وَمَاذَا أَعْدَدْتَ لَهَا »، قال: « لاَ شَىْءَ إِلاَّ أَنِّي أُحِبُّ اللَّهَ وَرَسُولَهُ »، قال: « أَنْتَ مَعَ مَنْ أَحْبَبْتَ ». قال أنس: « فَمَا فَرِحْنَا بِشَىْءٍ فَرَحَنَا بِقَوْلِ النَّبِيِّ » (البخاري 3688، مسلم 2639). وعلم الساعة عند الله وحده (الأعراف: 187).',
      en: '"And what have you prepared for it?" The man said: "Nothing great… except that I love Allah and His Messenger." — "You will be with those you love." Anas said: "Nothing ever made us as happy as that saying" (al-Bukhārī 3688, Muslim 2639). Allah alone knows the Hour (Al-A\'raf 187).',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-008',
    },
    points: 10,
    tags: ['aqeedah', 'jour-dernier', 'heure'],
  },
  {
    id: 'aqeedah2-q014',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que dit le Prophète ﷺ du soleil le Jour de la Résurrection ?',
      ar: 'ماذا أخبر النبي ﷺ عن الشمس يوم القيامة؟',
      en: 'What did the Prophet ﷺ say about the sun on the Day of Resurrection?',
    },
    options: [
      { id: 'a', text: { fr: 'Il disparaîtra pour toujours', ar: 'تختفي إلى الأبد', en: 'It will disappear forever' } },
      { id: 'b', text: { fr: 'Il ne changera pas', ar: 'لا تتغير', en: 'It will not change' } },
      { id: 'c', text: { fr: 'Il sera rapproché des créatures jusqu\'à la distance d\'un mīl, et les gens seront dans la sueur selon leurs œuvres', ar: 'تُدنى من الخلق حتى تكون منهم كمقدار ميل، ويكون الناس في العرق على قدر أعمالهم', en: 'It will be brought near the creatures until it is only a mīl away, and people will be in sweat according to their deeds' } },
      { id: 'd', text: { fr: 'Il se lèvera deux fois par jour', ar: 'تطلع مرتين في اليوم', en: 'It will rise twice a day' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Le Jour de la Résurrection, le soleil sera rapproché des créatures jusqu\'à n\'être plus qu\'à la distance d\'un mīl. » Les gens seront dans la sueur selon leurs œuvres : les uns jusqu\'aux chevilles, d\'autres jusqu\'aux genoux, d\'autres jusqu\'à la taille, et d\'autres en seront bridés jusqu\'à la bouche (Muslim 2864).',
      ar: 'قال ﷺ: « تُدْنَى الشَّمْسُ يَوْمَ الْقِيَامَةِ مِنَ الْخَلْقِ حَتَّى تَكُونَ مِنْهُمْ كَمِقْدَارِ مِيلٍ »، ويكون الناس في العرق على قدر أعمالهم: فمنهم إلى كعبيه، ومنهم إلى ركبتيه، ومنهم إلى حقويه، ومنهم من يلجمه العرق إلجامًا (مسلم 2864).',
      en: '"On the Day of Resurrection, the sun will be brought near to the creatures until it is only the distance of a mīl from them." People will be in sweat according to their deeds: some up to their ankles, others up to their knees, others up to their waists, and others bridled by it up to their mouths (Muslim 2864).',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-008',
    },
    points: 15,
    tags: ['aqeedah', 'jour-dernier', 'rassemblement'],
  },
  {
    id: 'aqeedah2-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'À Sargh, Abū \'Ubayda reprocha à \'Umar de « fuir le destin d\'Allah » en renonçant à entrer dans la région de l\'épidémie. Comment \'Umar justifia-t-il le retour ?',
      ar: 'في سرغ قال أبو عبيدة لعمر: أفرارًا من قدر الله؟ فكيف علّل عمر الرجوع؟',
      en: 'At Sargh, Abū \'Ubaydah reproached \'Umar for "fleeing from Allah\'s decree" by not entering the plague-stricken region. How did \'Umar justify turning back?',
    },
    options: [
      { id: 'a', text: { fr: 'Il dit que le destin n\'existe pas', ar: 'قال: لا قدر', en: 'He said there is no decree' } },
      { id: 'b', text: { fr: 'Il dit qu\'il avait eu un rêve', ar: 'قال إنه رأى رؤيا', en: 'He said he had had a dream' } },
      { id: 'c', text: { fr: 'Il ne répondit pas et partit', ar: 'لم يُجب وانصرف', en: 'He did not answer and left' } },
      { id: 'd', text: { fr: '« Nous fuyons le destin d\'Allah vers le destin d\'Allah » : faire paître ses chameaux sur le versant fertile d\'une vallée plutôt que sur l\'aride, c\'est aussi le destin d\'Allah', ar: 'نفرّ من قدر الله إلى قدر الله: من رعى إبله في العدوة الخصبة دون الجدبة رعاها بقدر الله', en: '"We flee from Allah\'s decree to Allah\'s decree": grazing one\'s camels on the fertile slope of a valley rather than the barren one is also by Allah\'s decree' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '\'Umar : « Oui, nous fuyons le destin d\'Allah vers le destin d\'Allah. Dis-moi : si tu avais des chameaux descendus dans une vallée aux deux versants, l\'un fertile et l\'autre aride, ne serait-ce pas par le destin d\'Allah que tu les ferais paître sur le versant fertile ? » Puis \'Abd ar-Raḥmān ibn \'Awf rapporta : « Si vous apprenez qu\'elle est dans une terre, n\'y allez pas » (al-Bukhārī 5729). Les moyens font partie du destin.',
      ar: 'قال عمر: « نَعَمْ نَفِرُّ مِنْ قَدَرِ اللَّهِ إِلَى قَدَرِ اللَّهِ، أَرَأَيْتَ لَوْ كَانَ لَكَ إِبِلٌ هَبَطَتْ وَادِيًا لَهُ عُدْوَتَانِ، إِحْدَاهُمَا خَصِبَةٌ، وَالأُخْرَى جَدْبَةٌ، أَلَيْسَ إِنْ رَعَيْتَ الْخَصْبَةَ رَعَيْتَهَا بِقَدَرِ اللَّهِ »، ثم جاء عبد الرحمن بن عوف بقوله ﷺ: « إِذَا سَمِعْتُمْ بِهِ بِأَرْضٍ فَلاَ تَقْدَمُوا عَلَيْهِ » (البخاري 5729). فالأسباب من القدر.',
      en: '\'Umar: "Yes, we flee from Allah\'s decree to Allah\'s decree. Tell me: if you had camels that went down into a valley with two slopes, one fertile and the other barren, would it not be by Allah\'s decree that you grazed them on the fertile slope?" Then \'Abd ar-Raḥmān ibn \'Awf reported: "If you hear that it is in a land, do not go to it" (al-Bukhārī 5729). The means are part of the decree.',
    },
    reference: {
      courseSlug: 'aqeedah-niveau-2',
      lessonId: 'lesson-009',
    },
    points: 20,
    tags: ['aqeedah', 'destin', 'causes'],
  },
];

export const quizAqeedahNiveau2: Quiz = {
  id: 'quiz-aqeedah-niveau-2',
  type: 'module',
  courseSlug: 'aqeedah-niveau-2',
  title: {
    fr: 'Quiz : Approfondissement de la Foi',
    ar: 'اختبار: تفصيل العقيدة',
    en: 'Quiz: Deepening Faith',
  },
  description: {
    fr: 'Testez vos connaissances sur les trois catégories du Tawḥīd et les six piliers de la foi, à travers les scènes et les preuves du cours.',
    ar: 'اختبر معلوماتك عن أقسام التوحيد الثلاثة وأركان الإيمان الستة، من خلال مشاهد الدروس وأدلتها.',
    en: 'Test your knowledge of the three categories of Tawḥīd and the six pillars of faith, through the scenes and proofs of the course.',
  },
  instructions: {
    fr: 'Répondez à chaque question en choisissant la meilleure réponse. Prenez le temps de lire les explications pour approfondir votre compréhension.',
    ar: 'أجب على كل سؤال باختيار أفضل إجابة. خذ وقتك في قراءة الشروحات لتعميق فهمك.',
    en: 'Answer each question by choosing the best answer. Take time to read the explanations to deepen your understanding.',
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

export default quizAqeedahNiveau2;
