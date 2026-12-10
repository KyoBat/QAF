/**
 * Quiz du Module Salat — Fiqh
 *
 * Ce quiz couvre le cours vérifié de la prière (bases-fiqh-ibadat-salat,
 * leçons 011 à 018 et 028 à 034) et la prière du voyageur
 * (bases-fiqh-salawat-khassa, leçon 019).
 * Chaque explication cite sa preuve (Coran, hadith numéroté, Muwaṭṭa').
 *
 * Niveau : Débutant
 * Questions : 20
 */

import { Quiz, Question } from '../types';

// ============================================
// Questions du Quiz
// ============================================

const questions: Question[] = [
  // --- Questions Faciles (7) ---
  {
    id: 'salat-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Combien de prières obligatoires le musulman doit-il accomplir chaque jour ?',
      ar: 'كم عدد الصلوات الواجبة التي يجب على المسلم أداؤها كل يوم؟',
      en: 'How many obligatory prayers must a Muslim perform each day?',
    },
    options: [
      { id: 'a', text: { fr: '3', ar: '٣', en: '3' } },
      { id: 'b', text: { fr: '4', ar: '٤', en: '4' } },
      { id: 'c', text: { fr: '5', ar: '٥', en: '5' } },
      { id: 'd', text: { fr: '7', ar: '٧', en: '7' } },
    ],
    correctAnswer: 2, // Index de 'c'
    explanation: {
      fr: '« Cinq prières dans le jour et la nuit » — « Ai-je d\'autres obligations ? » — « Non, sauf ce que tu fais volontairement » (Al-Bukhari 46). Elles furent prescrites lors du Voyage nocturne : cinquante furent ramenées à cinq, « elles sont cinq et elles valent cinquante » (Al-Bukhari 349).',
      ar: '« خَمْسُ صَلَوَاتٍ فِي الْيَوْمِ وَاللَّيْلَةِ . فَقَالَ هَلْ عَلَىَّ غَيْرُهَا قَالَ لاَ، إِلاَّ أَنْ تَطَوَّعَ » (البخاري 46). وفُرضت ليلة المعراج خمسين ثم خُففت إلى خمس: « هِيَ خَمْسٌ وَهْىَ خَمْسُونَ » (البخاري 349).',
      en: '"Five prayers in the day and the night" — "Is anything else due from me?" — "No, unless you do it voluntarily" (Al-Bukhari 46). They were prescribed during the Night Journey: fifty were reduced to five, "they are five and they are worth fifty" (Al-Bukhari 349).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '011-salat-introduction',
    },
    points: 10,
    tags: ['salat', 'obligations', 'base'],
  },
  {
    id: 'salat-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Laquelle de ces conditions faut-il remplir avant de commencer la prière ?',
      ar: 'أيّ هذه الشروط يجب تحقيقه قبل الدخول في الصلاة؟',
      en: 'Which of these conditions must be fulfilled before starting the prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'La pureté rituelle (Tahara)', ar: 'الطهارة', en: 'Ritual purity (Tahara)' } },
      { id: 'b', text: { fr: 'Être debout', ar: 'القيام', en: 'Standing' } },
      { id: 'c', text: { fr: 'Réciter le Coran', ar: 'قراءة القرآن', en: 'Reciting Quran' } },
      { id: 'd', text: { fr: 'Porter un vêtement neuf', ar: 'لبس ثوب جديد', en: 'Wearing new clothes' } },
    ],
    correctAnswer: 0, // La pureté rituelle
    explanation: {
      fr: 'La purification est une condition : « Aucune prière n\'est acceptée sans purification » (Muslim 224). Se tenir debout et réciter la Fatiha sont des actes de la prière elle-même (Al-Bukhari 1117, 756).',
      ar: 'الطهارة شرط: « لَا تُقْبَلُ صَلَاةٌ بِغَيْرِ طُهُورٍ » (مسلم 224). أما القيام وقراءة الفاتحة فمن أفعال الصلاة نفسها (البخاري 1117، 756).',
      en: 'Purification is a condition: "No prayer is accepted without purification" (Muslim 224). Standing and reciting Al-Fatiha are acts of the prayer itself (Al-Bukhari 1117, 756).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '012-salat-conditions',
    },
    points: 10,
    tags: ['salat', 'conditions', 'tahara'],
  },
  {
    id: 'salat-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Le Takbir al-Ihram (Allahu Akbar d\'entrée) est un pilier de la prière.',
      ar: 'تكبيرة الإحرام ركن من أركان الصلاة.',
      en: 'The Takbir al-Ihram (opening Allahu Akbar) is a pillar of prayer.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Le Prophète ﷺ l\'a enseigné à celui qui priait mal : « Quand tu te lèves pour la prière, parfais tes ablutions, puis tourne-toi vers la Qibla et fais le takbir » (Al-Bukhari 6251, Muslim 397).',
      ar: 'علّمه النبي ﷺ المسيءَ صلاته: « إِذَا قُمْتَ إِلَى الصَّلاَةِ فَأَسْبِغِ الْوُضُوءَ، ثُمَّ اسْتَقْبِلِ الْقِبْلَةَ فَكَبِّرْ » (البخاري 6251، مسلم 397).',
      en: 'The Prophet ﷺ taught it to the man who prayed badly: "When you stand for the prayer, perform ablution completely, then face the Qibla and say the takbir" (Al-Bukhari 6251, Muslim 397).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '013-salat-pillars',
    },
    points: 10,
    tags: ['salat', 'piliers', 'takbir'],
  },
  {
    id: 'salat-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quelle sourate doit-on obligatoirement réciter dans chaque rak\'a de la prière ?',
      ar: 'ما هي السورة التي يجب قراءتها في كل ركعة من الصلاة؟',
      en: 'Which surah must be recited in every rak\'a of the prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Sourate Al-Ikhlas', ar: 'سورة الإخلاص', en: 'Surah Al-Ikhlas' } },
      { id: 'b', text: { fr: 'Sourate Al-Fatiha', ar: 'سورة الفاتحة', en: 'Surah Al-Fatiha' } },
      { id: 'c', text: { fr: 'Sourate Al-Kawthar', ar: 'سورة الكوثر', en: 'Surah Al-Kawthar' } },
      { id: 'd', text: { fr: 'Sourate An-Nas', ar: 'سورة الناس', en: 'Surah An-Nas' } },
    ],
    correctAnswer: 1, // Al-Fatiha
    explanation: {
      fr: 'Le Prophète ﷺ a dit : « Pas de prière pour celui qui ne récite pas la Fatiha » (Al-Bukhari 756). Chez Mālik, réciter la Fatiha est une obligation, et ce qui s\'y ajoute une sunna appuyée (*Risāla* d\'Ibn Abī Zayd al-Qayrawānī, p. 146) ; celui qui prie derrière l\'imam ne récite pas avec lui quand l\'imam récite à voix haute (*Risāla* d\'Ibn Abī Zayd al-Qayrawānī, p. 35).',
      ar: 'قال النبي ﷺ: « لاَ صَلاَةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ » (البخاري 756). وقال ابن أبي زيد: والقراءة بأم القرآن في الصلاة فريضة وما زاد عليها سنة واجبة (رسالة ابن أبي زيد القيرواني، ص 146)؛ والمأموم يقرأ مع الإمام فيما يسر فيه ولا يقرأ معه فيما يجهر فيه (رسالة ابن أبي زيد القيرواني، ص 35).',
      en: 'The Prophet ﷺ said: "There is no prayer for the one who does not recite the Opening of the Book" (Al-Bukhari 756). For Mālik, reciting Al-Fatiha is an obligation, and what is added to it a stressed sunna (Ibn Abī Zayd al-Qayrawānī, *ar-Risāla*, p. 146); the one praying behind the imam does not recite with him when the imam recites aloud (Ibn Abī Zayd al-Qayrawānī, *ar-Risāla*, p. 35).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '013-salat-pillars',
    },
    points: 10,
    tags: ['salat', 'piliers', 'fatiha', 'recitation'],
  },
  {
    id: 'salat-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que doit faire celui qui a oublié une prière ?',
      ar: 'ماذا يفعل من نسي صلاة؟',
      en: 'What should one do who has forgotten a prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'La prier dès qu\'il s\'en souvient', ar: 'يصليها إذا ذكرها', en: 'Pray it as soon as he remembers it' } },
      { id: 'b', text: { fr: 'Attendre la même heure le lendemain', ar: 'ينتظر وقتها من الغد', en: 'Wait for the same time the next day' } },
      { id: 'c', text: { fr: 'Rien : elle est perdue', ar: 'لا شيء: فاتته', en: 'Nothing: it is lost' } },
      { id: 'd', text: { fr: 'Donner une aumône à la place', ar: 'يتصدق بدلها', en: 'Give charity instead' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Prophète ﷺ a dit : « Celui qui oublie une prière, qu\'il la prie quand il s\'en souvient » (Muslim 684). Ibn Abī Zayd : celui qui se souvient d\'une prière la prie dès qu\'il s\'en souvient, telle qu\'elle lui a échappé (*Risāla* d\'Ibn Abī Zayd al-Qayrawānī, p. 39).',
      ar: 'قال النبي ﷺ: « مَنْ نَسِيَ صَلاَةً فَلْيُصَلِّهَا إِذَا ذَكَرَهَا » (مسلم 684). وقال ابن أبي زيد: ومن ذكر صلاة صلاها متى ما ذكرها على نحو ما فاتته (رسالة ابن أبي زيد القيرواني، ص 39).',
      en: 'The Prophet ﷺ said: "Whoever forgets a prayer, let him pray it when he remembers it" (Muslim 684). Ibn Abī Zayd: whoever remembers a prayer prays it whenever he remembers it, as it was missed (Ibn Abī Zayd al-Qayrawānī, *ar-Risāla*, p. 39).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '012-salat-conditions',
    },
    points: 10,
    tags: ['salat', 'oubli', 'base'],
  },
  {
    id: 'salat-q006',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'La prière en groupe dépasse la prière individuelle de vingt-sept degrés.',
      ar: 'صلاة الجماعة تفضل صلاة الفذ بسبع وعشرين درجة.',
      en: 'Congregational prayer surpasses individual prayer by twenty-seven degrees.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Le Prophète ﷺ a dit : « La prière en groupe dépasse la prière individuelle de vingt-sept degrés » (Al-Bukhari 645, Muslim 650, Al-Muwaṭṭa\' 8, 1).',
      ar: 'قال النبي ﷺ: « صَلاَةُ الْجَمَاعَةِ تَفْضُلُ صَلاَةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً » (البخاري 645، مسلم 650، الموطأ 8، 1).',
      en: 'The Prophet ﷺ said: "Congregational prayer surpasses individual prayer by twenty-seven degrees" (Al-Bukhari 645, Muslim 650, Al-Muwatta\' 8, 1).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '018-salat-jamaa',
    },
    points: 10,
    tags: ['salat', 'jamaa', 'merite'],
  },
  {
    id: 'salat-q007',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Vers quelle direction les musulmans se tournent-ils pour prier ?',
      ar: 'ما هي القبلة التي يتجه إليها المسلمون في الصلاة؟',
      en: 'In which direction do Muslims face when praying?',
    },
    options: [
      { id: 'a', text: { fr: 'Vers Jérusalem', ar: 'نحو القدس', en: 'Towards Jerusalem' } },
      { id: 'b', text: { fr: 'Vers La Mecque (la Ka\'ba)', ar: 'نحو مكة (الكعبة)', en: 'Towards Mecca (the Ka\'ba)' } },
      { id: 'c', text: { fr: 'Vers Médine', ar: 'نحو المدينة', en: 'Towards Medina' } },
      { id: 'd', text: { fr: 'N\'importe quelle direction', ar: 'أي اتجاه', en: 'Any direction' } },
    ],
    correctAnswer: 1, // La Mecque
    explanation: {
      fr: '« Tourne donc ton visage vers la Mosquée sacrée » (Al-Baqara : 144). Auparavant, le Prophète ﷺ avait prié vers Jérusalem seize ou dix-sept mois (Al-Bukhari 399) ; les gens de Quba\' se tournèrent vers la Ka\'ba en pleine prière quand on le leur annonça (Al-Bukhari 403).',
      ar: '﴿ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ﴾ (البقرة: 144). وكان النبي ﷺ قد صلّى نحو بيت المقدس « سِتَّةَ عَشَرَ أَوْ سَبْعَةَ عَشَرَ شَهْرًا » (البخاري 399)، وتحوّل أهل قباء إلى الكعبة وهم في الصلاة لما بلغهم ذلك (البخاري 403).',
      en: '"So turn your face toward al-Masjid al-Haram" (Al-Baqara: 144). Before that, the Prophet ﷺ had prayed towards Jerusalem for sixteen or seventeen months (Al-Bukhari 399); the people of Quba\' turned towards the Ka\'ba in the middle of the prayer when they were told (Al-Bukhari 403).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '012-salat-conditions',
    },
    points: 10,
    tags: ['salat', 'qibla', 'conditions'],
  },

  // --- Questions Moyennes (8) ---
  {
    id: 'salat-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que dit l\'imam, ou celui qui prie seul, en se redressant de l\'inclinaison (ruku\') ?',
      ar: 'ماذا يقول الإمام أو المصلي وحده عند الرفع من الركوع؟',
      en: 'What does the imam, or one praying alone, say when rising from the bowing (ruku\')?',
    },
    options: [
      { id: 'a', text: { fr: 'Allahu akbar', ar: 'الله أكبر', en: 'Allahu akbar' } },
      { id: 'b', text: { fr: 'Sami\'a Allahu liman hamidah', ar: 'سمع الله لمن حمده', en: 'Sami\'a Allahu liman hamidah' } },
      { id: 'c', text: { fr: 'Subhana rabbiya al-a\'la', ar: 'سبحان ربي الأعلى', en: 'Subhana rabbiya al-a\'la' } },
      { id: 'd', text: { fr: 'As-salamu \'alaykum', ar: 'السلام عليكم', en: 'As-salamu \'alaykum' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Abu Hurayra : le Messager d\'Allah ﷺ faisait le takbir en se levant puis en s\'inclinant, « puis il disait : Sami\'a Allahu liman hamidah, en relevant son dos de l\'inclinaison » (Al-Bukhari 789, Muslim 392). Chez Mālik, celui qui prie seul ajoute « Allahumma rabbana wa laka l-hamd » ; l\'imam ne le dit pas, et celui qui prie derrière lui ne dit pas « Sami\'a Allahu liman hamidah » mais seulement « Allahumma rabbana wa laka l-hamd » (*Risāla* d\'Ibn Abī Zayd al-Qayrawānī, p. 27).',
      ar: 'قال أبو هريرة: كان رسول الله ﷺ يكبّر حين يقوم ثم حين يركع، « ثُمَّ يَقُولُ سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ. حِينَ يَرْفَعُ صُلْبَهُ مِنَ الرَّكْعَةِ » (البخاري 789، مسلم 392). وقال ابن أبي زيد: ثم تقول اللهم ربنا ولك الحمد إن كنت وحدك ولا يقولها الإمام ولا يقول المأموم سمع الله لمن حمده ويقول اللهم ربنا ولك الحمد (رسالة ابن أبي زيد القيرواني، ص 27).',
      en: 'Abu Hurayra: the Messenger of Allah ﷺ said the takbir when standing up and then when bowing, "then he would say: Sami\'a Allahu liman hamidah, when raising his back from the bowing" (Al-Bukhari 789, Muslim 392). For Mālik, one praying alone adds "Allahumma rabbana wa laka l-hamd"; the imam does not say it, and the one praying behind him does not say "Sami\'a Allahu liman hamidah" but only "Allahumma rabbana wa laka l-hamd" (Ibn Abī Zayd al-Qayrawānī, *ar-Risāla*, p. 27).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '014-salat-obligatory-actions',
    },
    points: 15,
    tags: ['salat', 'transitions', 'adhkar'],
  },
  {
    id: 'salat-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelle est la différence entre une condition (shart) et un pilier (rukn) de la prière ?',
      ar: 'ما الفرق بين الشرط والركن في الصلاة؟',
      en: 'What is the difference between a condition (shart) and a pillar (rukn) of prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucune différence', ar: 'لا فرق', en: 'No difference' } },
      { id: 'b', text: { fr: 'La condition est requise avant la prière et pendant toute sa durée (la purification) ; le pilier est une partie de la prière elle-même (la prosternation)', ar: 'الشرط يلزم قبل الصلاة ويستمر طوال أدائها (كالطهارة)، والركن جزء من الصلاة نفسها (كالسجود)', en: 'A condition is required before the prayer and throughout it (purification); a pillar is part of the prayer itself (prostration)' } },
      { id: 'c', text: { fr: 'La condition est facultative', ar: 'الشرط اختياري', en: 'A condition is optional' } },
      { id: 'd', text: { fr: 'Le pilier se fait après la prière', ar: 'الركن يكون بعد الصلاة', en: 'A pillar is done after the prayer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La purification précède la prière et dure avec elle : « Aucune prière n\'est acceptée sans purification » (Muslim 224). La prosternation fait partie de la prière : « J\'ai reçu l\'ordre de me prosterner sur sept os » (Al-Bukhari 812).',
      ar: 'الطهارة تسبق الصلاة وتستمر معها: « لَا تُقْبَلُ صَلَاةٌ بِغَيْرِ طُهُورٍ » (مسلم 224). والسجود جزء من الصلاة: « أُمِرْتُ أَنْ أَسْجُدَ عَلَى سَبْعَةِ أَعْظُمٍ » (البخاري 812).',
      en: 'Purification precedes the prayer and lasts throughout it: "No prayer is accepted without purification" (Muslim 224). Prostration is part of the prayer: "I have been commanded to prostrate on seven bones" (Al-Bukhari 812).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '012-salat-conditions',
    },
    points: 15,
    tags: ['salat', 'shart', 'rukn', 'difference'],
  },
  {
    id: 'salat-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quel mouvement vient DIRECTEMENT après le Ruku\' (inclinaison) dans une rak\'a ?',
      ar: 'ما الذي يأتي مباشرة بعد الركوع في الركعة؟',
      en: 'What movement comes DIRECTLY after the Ruku\' (bowing) in a rak\'a?',
    },
    options: [
      { id: 'a', text: { fr: 'La prosternation (Sujud)', ar: 'السجود', en: 'Prostration (Sujud)' } },
      { id: 'b', text: { fr: 'Le redressement (I\'tidal)', ar: 'الاعتدال', en: 'Rising (I\'tidal)' } },
      { id: 'c', text: { fr: 'La position assise', ar: 'الجلوس', en: 'Sitting position' } },
      { id: 'd', text: { fr: 'Le Tashahhud', ar: 'التشهد', en: 'Tashahhud' } },
    ],
    correctAnswer: 1, // b - Le redressement
    explanation: {
      fr: 'Le Prophète ﷺ enseigna : « Puis incline-toi jusqu\'à être tranquille dans ton inclinaison, puis relève-toi jusqu\'à te tenir droit, puis prosterne-toi jusqu\'à être tranquille dans ta prosternation, puis relève-toi jusqu\'à être tranquille assis » (Al-Bukhari 757).',
      ar: 'علّم النبي ﷺ: « ثُمَّ ارْكَعْ حَتَّى تَطْمَئِنَّ رَاكِعًا، ثُمَّ ارْفَعْ حَتَّى تَعْتَدِلَ قَائِمًا، ثُمَّ اسْجُدْ حَتَّى تَطْمَئِنَّ سَاجِدًا، ثُمَّ ارْفَعْ حَتَّى تَطْمَئِنَّ جَالِسًا » (البخاري 757).',
      en: 'The Prophet ﷺ taught: "Then bow until you are at rest in bowing, then rise until you stand straight, then prostrate until you are at rest in prostration, then rise until you are at rest sitting" (Al-Bukhari 757).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '013-salat-pillars',
    },
    points: 15,
    tags: ['salat', 'piliers', 'ordre', 'raka'],
  },
  {
    id: 'salat-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que fit le Prophète ﷺ quand il se releva pour la troisième rak\'a sans s\'asseoir pour le premier tashahhud ?',
      ar: 'ماذا فعل النبي ﷺ حين قام إلى الثالثة ولم يجلس للتشهد الأول؟',
      en: 'What did the Prophet ﷺ do when he stood up for the third rak\'a without sitting for the first tashahhud?',
    },
    options: [
      { id: 'a', text: { fr: 'Il recommença la prière', ar: 'أعاد الصلاة', en: 'He restarted the prayer' } },
      { id: 'b', text: { fr: 'Il continua, puis fit deux prosternations avant le salam', ar: 'أتمّ صلاته ثم سجد سجدتين قبل السلام', en: 'He continued, then made two prostrations before the salam' } },
      { id: 'c', text: { fr: 'Il revint s\'asseoir', ar: 'رجع فجلس', en: 'He went back to sit' } },
      { id: 'd', text: { fr: 'Il continua sans rien faire de plus', ar: 'أتمّ ولم يفعل شيئًا', en: 'He continued without doing anything more' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Buhayna : il se leva sans s\'asseoir, les gens se levèrent avec lui ; à la fin de la prière, avant le salam, il fit le takbir, se prosterna deux fois en étant assis, puis fit le salam (Al-Bukhari 1224, Muslim 570, Al-Muwaṭṭa\' 3, 49).',
      ar: 'عن ابن بحينة: « ثُمَّ قَامَ فَلَمْ يَجْلِسْ، فَقَامَ النَّاسُ مَعَهُ، فَلَمَّا قَضَى صَلاَتَهُ وَنَظَرْنَا تَسْلِيمَهُ كَبَّرَ قَبْلَ التَّسْلِيمِ فَسَجَدَ سَجْدَتَيْنِ وَهُوَ جَالِسٌ ثُمَّ سَلَّمَ » (البخاري 1224، مسلم 570، الموطأ 3، 49).',
      en: 'Ibn Buhayna: he stood up without sitting, and the people stood with him; at the end of the prayer, before the salam, he said the takbir, prostrated twice while sitting, then said the salam (Al-Bukhari 1224, Muslim 570, Al-Muwatta\' 3, 49).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '016-sujood-sahw',
    },
    points: 15,
    tags: ['salat', 'sujud-sahw', 'tashahhud', 'oubli'],
  },
  {
    id: 'salat-q012',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Combien de rak\'at comporte la prière du Witr au minimum ?',
      ar: 'ما أقل عدد ركعات صلاة الوتر؟',
      en: 'What is the minimum number of rak\'at for Witr prayer?',
    },
    options: [
      { id: 'a', text: { fr: '1 rak\'a', ar: 'ركعة واحدة', en: '1 rak\'a' } },
      { id: 'b', text: { fr: '2 rak\'at', ar: 'ركعتان', en: '2 rak\'at' } },
      { id: 'c', text: { fr: '3 rak\'at', ar: '٣ ركعات', en: '3 rak\'at' } },
      { id: 'd', text: { fr: '5 rak\'at', ar: '٥ ركعات', en: '5 rak\'at' } },
    ],
    correctAnswer: 0, // 1 rak'a
    explanation: {
      fr: 'Le Prophète ﷺ a dit : « Le Witr est une rak\'a à la fin de la nuit » (Muslim 752), et : « Faites du Witr la dernière de vos prières de la nuit » (Al-Bukhari 998). Chez Mālik, le Witr est d\'une rak\'a, précédée d\'au moins deux rak\'at (le shaf\') : « nul ne doit faire le Witr d\'une seule rak\'a sans rien avant elle » (*al-Mudawwana*, t. 1, p. 212 ; *Risāla* d\'Ibn Abī Zayd al-Qayrawānī, p. 34).',
      ar: 'قال النبي ﷺ: « الْوِتْرُ رَكْعَةٌ مِنْ آخِرِ اللَّيْلِ » (مسلم 752)، وقال: « اجْعَلُوا آخِرَ صَلاَتِكُمْ بِاللَّيْلِ وِتْرًا » (البخاري 998). والوتر عند مالك ركعة يسبقها شفع: لَا يَنْبَغِي لِأَحَدٍ أَنْ يُوتِرَ بِوَاحِدَةٍ لَيْسَ قَبْلَهَا شَيْءٌ لَا فِي حَضَرٍ وَلَا فِي سَفَرٍ (المدونة، ج 1 ص 212)؛ وقال ابن أبي زيد: وأقل الشفع ركعتان (رسالة ابن أبي زيد القيرواني، ص 34).',
      en: 'The Prophet ﷺ said: "Witr is one rak\'a at the end of the night" (Muslim 752), and: "Make Witr the last of your prayers at night" (Al-Bukhari 998). For Mālik, Witr is one rak\'a preceded by at least two rak\'at (the shaf\'): "no one should pray Witr as a single rak\'a with nothing before it" (*al-Mudawwana*, vol. 1, p. 212; Ibn Abī Zayd al-Qayrawānī, *ar-Risāla*, p. 34).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '028-salat-nawafil',
    },
    points: 15,
    tags: ['salat', 'witr', 'nawafil'],
  },
  {
    id: 'salat-q013',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Combien de rak\'at obligatoires compte la prière du Maghrib ?',
      ar: 'كم عدد ركعات صلاة المغرب الفرض؟',
      en: 'How many obligatory rak\'at does the Maghrib prayer have?',
    },
    options: [
      { id: 'a', text: { fr: '2 rak\'at', ar: 'ركعتان', en: '2 rak\'at' } },
      { id: 'b', text: { fr: '3 rak\'at', ar: '٣ ركعات', en: '3 rak\'at' } },
      { id: 'c', text: { fr: '4 rak\'at', ar: '٤ ركعات', en: '4 rak\'at' } },
      { id: 'd', text: { fr: '5 rak\'at', ar: '٥ ركعات', en: '5 rak\'at' } },
    ],
    correctAnswer: 1, // b - 3 rak'at
    explanation: {
      fr: 'Même en voyage, le Prophète ﷺ priait le Maghrib en trois rak\'at, puis l\'Isha en deux (Al-Bukhari 1091).',
      ar: 'حتى في السفر كان النبي ﷺ يصلي المغرب « فَيُصَلِّيهَا ثَلاَثًا ثُمَّ يُسَلِّمُ »، ثم « حَتَّى يُقِيمَ الْعِشَاءَ فَيُصَلِّيَهَا رَكْعَتَيْنِ » (البخاري 1091).',
      en: 'Even when travelling, the Prophet ﷺ prayed Maghrib in three rak\'at, then Isha in two (Al-Bukhari 1091).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: '019-salat-musafir',
    },
    points: 10,
    tags: ['salat', 'rakat', 'maghrib'],
  },
  {
    id: 'salat-q014',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'En voyage, comment Ibn \'Umar priait-il derrière un imam qui priait la prière complète ?',
      ar: 'كيف كان ابن عمر يصلي في سفره خلف إمام يُتمّ الصلاة؟',
      en: 'While travelling, how did Ibn \'Umar pray behind an imam who prayed the full prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Il raccourcissait à deux rak\'at malgré l\'imam', ar: 'يقصر ركعتين وإن أتمّ الإمام', en: 'He shortened to two rak\'at despite the imam' } },
      { id: 'b', text: { fr: 'Il priait comme l\'imam (quatre rak\'at), et deux quand il priait seul', ar: 'يصلي بصلاة الإمام أربعًا، وركعتين إذا صلى وحده', en: 'He prayed like the imam (four rak\'at), and two when praying alone' } },
      { id: 'c', text: { fr: 'Il ne priait jamais derrière l\'imam', ar: 'لا يصلي خلف الإمام أبدًا', en: 'He never prayed behind the imam' } },
      { id: 'd', text: { fr: 'Il priait trois rak\'at', ar: 'يصلي ثلاث ركعات', en: 'He prayed three rak\'at' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Umar séjourna dix nuits à La Mecque en raccourcissant, sauf quand il priait avec l\'imam : il priait alors comme lui (Al-Muwaṭṭa\' 9, 19). À Mina, il priait quatre rak\'at derrière l\'imam, et deux quand il priait seul (Al-Muwaṭṭa\' 9, 23).',
      ar: 'عن نافع « أَنَّ ابْنَ عُمَرَ، أَقَامَ بِمَكَّةَ عَشْرَ لَيَالٍ يَقْصُرُ الصَّلاَةَ إِلاَّ أَنْ يُصَلِّيَهَا مَعَ الإِمَامِ فَيُصَلِّيهَا بِصَلاَتِهِ » (الموطأ 9، 19)، و« كَانَ يُصَلِّي وَرَاءَ الإِمَامِ بِمِنًى أَرْبَعًا فَإِذَا صَلَّى لِنَفْسِهِ صَلَّى رَكْعَتَيْنِ » (الموطأ 9، 23).',
      en: 'Ibn \'Umar stayed ten nights in Mecca shortening the prayer, except when he prayed with the imam: he then prayed as the imam did (Al-Muwatta\' 9, 19). At Mina, he prayed four rak\'at behind the imam, and two when praying alone (Al-Muwatta\' 9, 23).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: '019-salat-musafir',
    },
    points: 15,
    tags: ['salat', 'imam', 'voyage'],
  },
  {
    id: 'salat-q015',
    type: 'boolean',
    difficulty: 'medium',
    question: {
      fr: 'Le voyageur peut raccourcir (qasr) les prières de 4 rak\'at à 2 rak\'at.',
      ar: 'يجوز للمسافر قصر الصلوات الرباعية إلى ركعتين.',
      en: 'A traveler can shorten (qasr) 4 rak\'at prayers to 2 rak\'at.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: '« Et quand vous parcourez la terre, ce n\'est pas un péché pour vous de raccourcir la Salât » (An-Nisa : 101). Ibn \'Umar : « J\'ai accompagné le Messager d\'Allah ﷺ : en voyage, il ne dépassait pas deux rak\'at » (Al-Bukhari 1102). Le Maghrib reste à trois rak\'at (Al-Bukhari 1091).',
      ar: '﴿ وَإِذَا ضَرَبْتُمْ فِي الْأَرْضِ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَنْ تَقْصُرُوا مِنَ الصَّلَاةِ ﴾ (النساء: 101). وقال ابن عمر: « صَحِبْتُ رَسُولَ اللَّهِ ﷺ فَكَانَ لاَ يَزِيدُ فِي السَّفَرِ عَلَى رَكْعَتَيْنِ » (البخاري 1102). وتبقى المغرب ثلاثًا (البخاري 1091).',
      en: '"And when you travel throughout the land, there is no blame upon you for shortening the prayer" (An-Nisa: 101). Ibn \'Umar: "I accompanied the Messenger of Allah ﷺ: when travelling, he did not exceed two rak\'at" (Al-Bukhari 1102). Maghrib remains three rak\'at (Al-Bukhari 1091).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: '019-salat-musafir',
    },
    points: 15,
    tags: ['salat', 'voyage', 'qasr'],
  },

  // --- Questions Difficiles (5) ---
  {
    id: 'salat-q016',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon le hadith de « celui qui a mal prié », qu\'a enseigné le Prophète ﷺ pour chaque position ?',
      ar: 'في حديث المسيء صلاته، ماذا علّم النبي ﷺ في كل ركن؟',
      en: 'According to the hadith of "the one who prayed badly", what did the Prophet ﷺ teach for each position?',
    },
    options: [
      { id: 'a', text: { fr: 'La récitation du Tashahhud', ar: 'قراءة التشهد', en: 'Reciting the Tashahhud' } },
      { id: 'b', text: { fr: 'La Tuma\'nina (être tranquille) dans chaque position', ar: 'الطمأنينة في كل ركن', en: 'Tuma\'nina (being at rest) in each position' } },
      { id: 'c', text: { fr: 'La récitation d\'une sourate après la Fatiha', ar: 'قراءة سورة بعد الفاتحة', en: 'Reciting a surah after Al-Fatiha' } },
      { id: 'd', text: { fr: 'Le Qunut dans le Witr', ar: 'القنوت في الوتر', en: 'Qunut in Witr' } },
    ],
    correctAnswer: 1, // La Tuma'nina
    explanation: {
      fr: 'À l\'homme qui priait vite, le Prophète ﷺ dit : « Retourne prier, car tu n\'as pas prié », puis lui enseigna d\'être tranquille dans l\'inclinaison, la prosternation et l\'assise (Al-Bukhari 757).',
      ar: 'قال النبي ﷺ للرجل الذي أسرع في صلاته: « ارْجِعْ فَصَلِّ، فَإِنَّكَ لَمْ تُصَلِّ »، ثم علّمه: « ثُمَّ ارْكَعْ حَتَّى تَطْمَئِنَّ رَاكِعًا، ثُمَّ ارْفَعْ حَتَّى تَعْتَدِلَ قَائِمًا، ثُمَّ اسْجُدْ حَتَّى تَطْمَئِنَّ سَاجِدًا، ثُمَّ ارْفَعْ حَتَّى تَطْمَئِنَّ جَالِسًا » (البخاري 757).',
      en: 'To the man who prayed hastily, the Prophet ﷺ said: "Go back and pray, for you have not prayed", then taught him to be at rest in bowing, prostration and sitting (Al-Bukhari 757).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '013-salat-pillars',
    },
    points: 20,
    tags: ['salat', 'tumanina', 'hadith', 'piliers'],
  },
  {
    id: 'salat-q017',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Que dit le Prophète ﷺ des paroles des gens dans la prière ?',
      ar: 'ماذا قال النبي ﷺ عن كلام الناس في الصلاة؟',
      en: 'What did the Prophet ﷺ say about people\'s speech in prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'On peut parler si on en a besoin', ar: 'يجوز الكلام للحاجة', en: 'One may speak if needed' } },
      { id: 'b', text: { fr: 'Elles n\'y conviennent pas : la prière n\'est que glorification, takbir et récitation du Coran', ar: 'لا يصلح فيها شيء من كلام الناس، إنما هي التسبيح والتكبير وقراءة القرآن', en: 'They have no place in it: prayer is only glorification, takbir and recitation of the Qur\'an' } },
      { id: 'c', text: { fr: 'On peut rendre le salut à voix haute', ar: 'يجوز رد السلام بالكلام', en: 'One may return a greeting aloud' } },
      { id: 'd', text: { fr: 'On peut parler à voix basse', ar: 'يجوز الكلام بصوت خافت', en: 'One may speak in a low voice' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Prophète ﷺ dit à Mu\'awiya ibn al-Hakam : « Cette prière ne convient à rien des paroles des gens ; elle n\'est que glorification, takbir et récitation du Coran » (Muslim 537). Pour signaler une erreur : « Le tasbih est pour les hommes, et le battement des mains pour les femmes » (Al-Bukhari 1203) ; Mālik était d\'avis que la glorification vaut pour les hommes et les femmes ensemble, d\'après la parole « Que celui à qui il arrive quelque chose dans sa prière dise Subḥān Allāh » (*al-Mudawwana*, t. 1, p. 190).',
      ar: 'قال النبي ﷺ لمعاوية بن الحكم: « إِنَّ هَذِهِ الصَّلاَةَ لاَ يَصْلُحُ فِيهَا شَىْءٌ مِنْ كَلاَمِ النَّاسِ إِنَّمَا هُوَ التَّسْبِيحُ وَالتَّكْبِيرُ وَقِرَاءَةُ الْقُرْآنِ » (مسلم 537). وللتنبيه على الخطأ: « التَّسْبِيحُ لِلرِّجَالِ وَالتَّصْفِيقُ لِلنِّسَاءِ » (البخاري 1203)؛ وقال ابن القاسم: كَانَ مَالِكٌ يُضَعِّفُ التَّصْفِيقَ لِلنِّسَاءِ… وَكَانَ يَرَى التَّسْبِيحَ لِلرِّجَالِ وَالنِّسَاءِ جَمِيعًا (المدونة، ج 1 ص 190).',
      en: 'The Prophet ﷺ said to Mu\'awiya ibn al-Hakam: "Nothing of people\'s speech is fitting in this prayer; it is only glorification, takbir and recitation of the Qur\'an" (Muslim 537). To point out a mistake: "Tasbih is for men, and clapping is for women" (Al-Bukhari 1203); Mālik held that glorification applies to men and women alike, on the basis of the saying "Whoever is troubled by something in his prayer, let him say Subḥān Allāh" (*al-Mudawwana*, vol. 1, p. 190).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '015-salat-sunan-nullifiers',
    },
    points: 15,
    tags: ['salat', 'mubtilat', 'annulatifs'],
  },
  {
    id: 'salat-q018',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Si quelqu\'un doute avoir prié 3 ou 4 rak\'at, que doit-il faire ?',
      ar: 'إذا شك المصلي هل صلى ٣ أم ٤ ركعات، ماذا يفعل؟',
      en: 'If someone doubts whether they prayed 3 or 4 rak\'at, what should they do?',
    },
    options: [
      { id: 'a', text: { fr: 'Recommencer la prière', ar: 'إعادة الصلاة', en: 'Restart the prayer' } },
      { id: 'b', text: { fr: 'Se baser sur le nombre le plus élevé (4) et faire sujud al-sahw', ar: 'البناء على الأكثر (٤) والسجود للسهو', en: 'Base on the higher number (4) and do sujud al-sahw' } },
      { id: 'c', text: { fr: 'Se baser sur le nombre le plus bas (3), compléter et faire sujud al-sahw', ar: 'البناء على الأقل (٣) والإتمام والسجود للسهو', en: 'Base on the lower number (3), complete and do sujud al-sahw' } },
      { id: 'd', text: { fr: 'Continuer sans rien faire de plus', ar: 'الاستمرار دون شيء', en: 'Continue without doing anything more' } },
    ],
    correctAnswer: 2, // Se baser sur le certain
    explanation: {
      fr: 'Le Prophète ﷺ a dit : « Quand l\'un de vous doute dans sa prière et ne sait pas combien il a prié, trois ou quatre, qu\'il rejette le doute et se base sur ce dont il est certain, puis qu\'il se prosterne deux fois avant de faire le salam » (Muslim 571). Ibn \'Umar disait de même : prier ce que l\'on pense avoir oublié, puis les deux prosternations (Al-Muwaṭṭa\' 3, 46). Chez Mālik, ces deux prosternations se font après le salam, car la rak\'a ajoutée est peut-être en trop : il se base sur le certain, ajoute une quatrième rak\'a et se prosterne après son salam (*Risāla* d\'Ibn Abī Zayd al-Qayrawānī, p. 38) ; al-Bājī comprend le « salam » du hadith comme celui du tashahhud (al-Bājī, *al-Muntaqā*, t. 1, p. 177).',
      ar: 'قال النبي ﷺ: « إِذَا شَكَّ أَحَدُكُمْ فِي صَلاَتِهِ فَلَمْ يَدْرِ كَمْ صَلَّى ثَلاَثًا أَمْ أَرْبَعًا فَلْيَطْرَحِ الشَّكَّ وَلْيَبْنِ عَلَى مَا اسْتَيْقَنَ ثُمَّ يَسْجُدُ سَجْدَتَيْنِ قَبْلَ أَنْ يُسَلِّمَ » (مسلم 571). وكذلك قال ابن عمر: يصلي ما ظنّ أنه نسيه ثم يسجد سجدتي السهو (الموطأ 3، 46). والسجود عند مالك هنا بعد السلام، قال ابن أبي زيد: ومن لم يدر ما صلى أثلاث ركعات أم أربعا بنى على اليقين وصلى ما شك فيه وأتى برابعة وسجد بعد سلامه (رسالة ابن أبي زيد القيرواني، ص 38)؛ وقال الباجي: إنْ كَانَتْ رَابِعَةً فَالسَّجْدَتَانِ تَرْغِيمُ الشَّيْطَانِ دَلِيلٌ أَيْضًا عَلَى أَنَّ السَّهْوَ بَعْدَ السَّلَامِ (الباجي، المنتقى، ج 1 ص 177).',
      en: 'The Prophet ﷺ said: "When one of you doubts in his prayer and does not know how much he has prayed, three or four, let him cast aside the doubt and build on what he is certain of, then prostrate twice before saying the salam" (Muslim 571). Ibn \'Umar said likewise: pray what one thinks one has forgotten, then the two prostrations (Al-Muwatta\' 3, 46). For Mālik, these two prostrations come after the salam, since the added rak\'a may be one too many: he builds on certainty, adds a fourth rak\'a and prostrates after his salam (Ibn Abī Zayd al-Qayrawānī, *ar-Risāla*, p. 38); al-Bājī understands the "salam" of the hadith as that of the tashahhud (al-Bājī, *al-Muntaqā*, vol. 1, p. 177).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '016-sujood-sahw',
    },
    points: 20,
    tags: ['salat', 'doute', 'sujud-sahw', 'yaqin'],
  },
  {
    id: 'salat-q019',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon l\'imam Mālik, quand fait-on les deux prosternations de l\'oubli APRÈS le salam ?',
      ar: 'متى يكون سجود السهو بعد السلام عند الإمام مالك؟',
      en: 'According to Imam Malik, when are the two prostrations of forgetfulness done AFTER the salam?',
    },
    options: [
      { id: 'a', text: { fr: 'En cas d\'ajout (زيادة) dans la prière', ar: 'في حالة الزيادة في الصلاة', en: 'In case of addition (ziyada) in the prayer' } },
      { id: 'b', text: { fr: 'En cas de manque dans la prière', ar: 'في حالة النقص في الصلاة', en: 'In case of something missing in the prayer' } },
      { id: 'c', text: { fr: 'Toujours', ar: 'دائماً', en: 'Always' } },
      { id: 'd', text: { fr: 'Jamais, c\'est toujours avant', ar: 'أبداً، دائماً قبل السلام', en: 'Never, it\'s always before' } },
    ],
    correctAnswer: 0, // En cas d'ajout
    explanation: {
      fr: 'Mālik : « Tout oubli qui est un manque dans la prière, sa prosternation est avant le salam ; et tout oubli qui est un ajout dans la prière, sa prosternation est après le salam » (Al-Muwaṭṭa\' 3, 44). Le Prophète ﷺ pria cinq rak\'at et se prosterna après le salam (Al-Bukhari 1226) ; il oublia le premier tashahhud et se prosterna avant (Al-Bukhari 1224).',
      ar: 'قال مالك: « كُلُّ سَهْوٍ كَانَ نُقْصَانًا مِنَ الصَّلاَةِ فَإِنَّ سُجُودَهُ قَبْلَ السَّلاَمِ وَكُلُّ سَهْوٍ كَانَ زِيَادَةً فِي الصَّلاَةِ فَإِنَّ سُجُودَهُ بَعْدَ السَّلاَمِ » (الموطأ 3، 44). وصلّى النبي ﷺ خمسًا فسجد بعد السلام (البخاري 1226)، ونسي التشهد الأول فسجد قبله (البخاري 1224).',
      en: 'Malik: "Every forgetfulness that is a deficiency in the prayer, its prostration is before the salam; and every forgetfulness that is an addition in the prayer, its prostration is after the salam" (Al-Muwatta\' 3, 44). The Prophet ﷺ prayed five rak\'at and prostrated after the salam (Al-Bukhari 1226); he forgot the first tashahhud and prostrated before it (Al-Bukhari 1224).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '016-sujood-sahw',
    },
    points: 20,
    tags: ['salat', 'sujud-sahw', 'maliki'],
  },
  {
    id: 'salat-q020',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon Ibn \'Umar, que manque le retardataire qui n\'a pas rattrapé l\'inclinaison (ruku\') avec l\'imam ?',
      ar: 'عند ابن عمر، ماذا يفوت المسبوق الذي لم يدرك الركوع مع الإمام؟',
      en: 'According to Ibn \'Umar, what does the latecomer miss who did not catch the bowing (ruku\') with the imam?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien : la rak\'a lui est comptée', ar: 'لا شيء: تُحسب له الركعة', en: 'Nothing: the rak\'a counts for him' } },
      { id: 'b', text: { fr: 'Il a manqué la rak\'a, qu\'il complète après le salam de l\'imam', ar: 'فاتته الركعة فيقضيها بعد سلام الإمام', en: 'He has missed the rak\'a, which he completes after the imam\'s salam' } },
      { id: 'c', text: { fr: 'Il doit recommencer toute la prière', ar: 'يعيد الصلاة كلها', en: 'He must restart the whole prayer' } },
      { id: 'd', text: { fr: 'Il est dispensé de compléter', ar: 'لا يلزمه القضاء', en: 'He is exempt from completing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Umar disait : « Si l\'inclinaison t\'a échappé, la prosternation t\'a échappé » (Al-Muwaṭṭa\' 1, 16). Et le Prophète ﷺ a dit : « Ce que vous attrapez, priez-le, et ce que vous avez manqué, complétez-le » (Al-Bukhari 636).',
      ar: 'كان ابن عمر يقول: « إِذَا فَاتَتْكَ الرَّكْعَةُ فَقَدْ فَاتَتْكَ السَّجْدَةُ » (الموطأ 1، 16). وقال النبي ﷺ: « فَمَا أَدْرَكْتُمْ فَصَلُّوا وَمَا فَاتَكُمْ فَأَتِمُّوا » (البخاري 636).',
      en: 'Ibn \'Umar used to say: "If the bowing has escaped you, the prostration has escaped you" (Al-Muwatta\' 1, 16). And the Prophet ﷺ said: "Pray what you catch, and complete what you have missed" (Al-Bukhari 636).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-salat',
      lessonId: '017-salat-masbuq',
    },
    points: 20,
    tags: ['salat', 'masbuq', 'jamaa', 'ruku'],
  },
];

// ============================================
// Configuration du Quiz
// ============================================

export const quizSalatModule: Quiz = {
  id: 'quiz-fiqh-salat-module',
  type: 'module',
  courseSlug: 'bases-fiqh-ibadat-salat',
  moduleId: 'salat',
  title: {
    fr: 'Quiz du Module Salat',
    ar: 'اختبار وحدة الصلاة',
    en: 'Salat Module Quiz',
  },
  description: {
    fr: 'Testez vos connaissances sur la prière : conditions, piliers, transitions, oubli, retardataire et prière du voyageur.',
    ar: 'اختبر معلوماتك عن الصلاة: شروطها وأركانها والانتقالات والسهو والمسبوق وصلاة المسافر.',
    en: 'Test your knowledge on prayer: conditions, pillars, transitions, forgetfulness, the latecomer and the traveller\'s prayer.',
  },
  instructions: {
    fr: 'Ce quiz contient 20 questions de difficulté variée. Lisez chaque question attentivement. Vous avez le droit à 2 tentatives. Bonne chance !',
    ar: 'يحتوي هذا الاختبار على ٢٠ سؤالاً متفاوتة الصعوبة. اقرأ كل سؤال بعناية. لديك محاولتان. بالتوفيق!',
    en: 'This quiz contains 20 questions of varying difficulty. Read each question carefully. You have 2 attempts. Good luck!',
  },
  level: 'beginner',
  duration: 25, // minutes
  passingScore: 70,
  maxAttempts: 2,
  shuffleQuestions: true,
  shuffleOptions: true,
  showExplanation: 'after_submit',
  showCorrectAnswer: true,
  questions,
  createdAt: '2026-01-30',
  updatedAt: '2026-12-07',
  version: '1.1.0',
};

export default quizSalatModule;
