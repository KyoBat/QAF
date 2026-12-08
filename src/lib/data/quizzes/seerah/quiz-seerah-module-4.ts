/**
 * Quiz Seerah - Module 4 : Les Dernières Années
 *
 * Ce quiz porte sur les six leçons du module vérifié : l'expédition de Tabūk,
 * l'année des délégations, le pèlerinage d'adieu, la maladie et le décès du
 * Prophète ﷺ, son caractère, ses enseignements. Chaque explication renvoie au
 * Coran ou à un hadith authentique numéroté.
 *
 * Niveau : Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'seerah4-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Comment les Compagnons appelaient-ils l\'armée de l\'expédition de Tabūk ?',
      ar: 'بم كان الصحابة يسمّون جيش غزوة تبوك؟',
      en: 'What did the Companions call the army of the Tabūk expedition?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'armée de la victoire', ar: 'جيش النصر', en: 'The army of victory' } },
      { id: 'b', text: { fr: 'L\'armée de la difficulté (jaysh al-\'usra)', ar: 'جيش العسرة', en: 'The army of hardship (jaysh al-\'usra)' } },
      { id: 'c', text: { fr: 'L\'armée des Anṣār', ar: 'جيش الأنصار', en: 'The army of the Anṣār' } },
      { id: 'd', text: { fr: 'L\'armée des chameaux', ar: 'جيش الإبل', en: 'The army of camels' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Abū Mūsā dit avoir été envoyé par ses compagnons demander des montures « pour l\'armée de la difficulté, qui est l\'expédition de Tabūk » (al-Bukhārī 4415) : la chaleur était forte et la route longue.',
      ar: 'قال أبو موسى إن أصحابه أرسلوه يسأل لهم الحملان « إِذْ هُمْ مَعَهُ فِي جَيْشِ الْعُسْرَةِ وَهْىَ غَزْوَةُ تَبُوكَ » (البخاري 4415).',
      en: 'Abū Mūsā said his companions sent him to ask for mounts "for the army of hardship, which was the expedition of Tabūk" (al-Bukhārī 4415): the heat was intense and the road long.',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-023b-expedition-tabuk',
    },
    points: 10,
    tags: ['seerah', 'tabuk'],
  },
  {
    id: 'seerah4-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Un homme entra à dos de chameau dans la mosquée et demanda : « Lequel d\'entre vous est Muḥammad ? », puis interrogea le Prophète ﷺ sur la prière, le jeûne et la zakat. Qui était-ce ?',
      ar: 'دخل رجل على جمل في المسجد وقال: أيكم محمد؟ ثم سأل النبي ﷺ عن الصلاة والصيام والزكاة. فمن هو؟',
      en: 'A man rode his camel into the mosque and asked: "Which of you is Muḥammad?", then asked the Prophet ﷺ about prayer, fasting and zakat. Who was he?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Sufyān', ar: 'أبو سفيان', en: 'Abū Sufyān' } },
      { id: 'b', text: { fr: 'Ka\'b ibn Mālik', ar: 'كعب بن مالك', en: 'Ka\'b ibn Mālik' } },
      { id: 'c', text: { fr: 'Ḍimām ibn Tha\'laba, des Banū Sa\'d ibn Bakr', ar: 'ضمام بن ثعلبة من بني سعد بن بكر', en: 'Ḍimām ibn Tha\'laba, of the Banū Sa\'d ibn Bakr' } },
      { id: 'd', text: { fr: 'Abū \'Ubayda ibn al-Jarrāḥ', ar: 'أبو عبيدة بن الجراح', en: 'Abū \'Ubayda ibn al-Jarrāḥ' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ḍimām prévint : « Je vais t\'interroger avec insistance, ne m\'en veuille pas », puis il crut et dit : « Je suis Ḍimām ibn Tha\'laba, frère des Banū Sa\'d ibn Bakr » (al-Bukhārī 63).',
      ar: 'قال: « إِنِّي سَائِلُكَ فَمُشَدِّدٌ عَلَيْكَ فِي الْمَسْأَلَةِ فَلاَ تَجِدْ عَلَىَّ فِي نَفْسِكَ »، ثم أسلم وقال: « وَأَنَا ضِمَامُ بْنُ ثَعْلَبَةَ أَخُو بَنِي سَعْدِ بْنِ بَكْرٍ » (البخاري 63).',
      en: 'Ḍimām warned: "I am going to question you insistently, do not hold it against me", then he believed and said: "I am Ḍimām ibn Tha\'laba, brother of the Banū Sa\'d ibn Bakr" (al-Bukhārī 63).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-024',
    },
    points: 10,
    tags: ['seerah', 'delegations', 'dimam'],
  },
  {
    id: 'seerah4-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Dans son sermon de \'Arafa, le Prophète ﷺ déclara que le sang et les biens des musulmans sont sacrés, comme ce jour, ce mois et cette cité.',
      ar: 'أعلن النبي ﷺ في خطبة عرفة أن دماء المسلمين وأموالهم حرام كحرمة ذلك اليوم والشهر والبلد.',
      en: 'In his sermon at \'Arafa, the Prophet ﷺ declared that the blood and property of the Muslims are sacred, like this day, this month and this city.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. « Votre sang et vos biens vous sont sacrés, comme est sacré ce jour qui est le vôtre, en ce mois qui est le vôtre, en cette cité qui est la vôtre » (Muslim 1218).',
      ar: 'صحيح: « إِنَّ دِمَاءَكُمْ وَأَمْوَالَكُمْ حَرَامٌ عَلَيْكُمْ كَحُرْمَةِ يَوْمِكُمْ هَذَا فِي شَهْرِكُمْ هَذَا فِي بَلَدِكُمْ هَذَا » (مسلم 1218).',
      en: 'True. "Your blood and your property are sacred to you, as sacred as this day of yours, in this month of yours, in this city of yours" (Muslim 1218).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-025',
    },
    points: 10,
    tags: ['seerah', 'pelerinage-adieu', 'sermon'],
  },
  {
    id: 'seerah4-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Pendant sa dernière maladie, à qui le Prophète ﷺ ordonna-t-il de diriger la prière ?',
      ar: 'من أمر النبي ﷺ أن يصلي بالناس في مرضه الأخير؟',
      en: 'During his final illness, whom did the Prophet ﷺ order to lead the prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Bakr', ar: 'أبو بكر', en: 'Abū Bakr' } },
      { id: 'b', text: { fr: '\'Umar', ar: 'عمر', en: '\'Umar' } },
      { id: 'c', text: { fr: '\'Alī', ar: 'علي', en: '\'Alī' } },
      { id: 'd', text: { fr: 'Bilāl', ar: 'بلال', en: 'Bilāl' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Dites à Abū Bakr de diriger la prière. » On objecta qu\'Abū Bakr était un homme au cœur tendre ; il répéta l\'ordre trois fois (al-Bukhārī 664, Muslim 418).',
      ar: 'قال النبي ﷺ: « مُرُوا أَبَا بَكْرٍ فَلْيُصَلِّ بِالنَّاسِ »، فقيل: « إِنَّ أَبَا بَكْرٍ رَجُلٌ أَسِيفٌ » (البخاري 664، مسلم 418).',
      en: '"Tell Abū Bakr to lead the people in prayer." It was objected that Abū Bakr was a tender-hearted man; he repeated the order three times (al-Bukhārī 664, Muslim 418).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-026',
    },
    points: 10,
    tags: ['seerah', 'maladie', 'abu-bakr'],
  },
  {
    id: 'seerah4-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Sa\'d ibn Hishām demanda à \'Ā\'isha de lui décrire le caractère du Prophète ﷺ. Que répondit-elle ?',
      ar: 'سأل سعد بن هشام عائشة عن خلق النبي ﷺ. فبم أجابت؟',
      en: 'Sa\'d ibn Hishām asked \'Ā\'isha to describe the character of the Prophet ﷺ. What did she answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Il ne se mettait jamais en colère »', ar: 'كان لا يغضب أبدا', en: '"He never became angry"' } },
      { id: 'b', text: { fr: '« Il riait beaucoup »', ar: 'كان كثير الضحك', en: '"He laughed a lot"' } },
      { id: 'c', text: { fr: '« Son caractère était le Coran »', ar: 'كان خلقه القرآن', en: '"His character was the Quran"' } },
      { id: 'd', text: { fr: '« Il jeûnait tous les jours »', ar: 'كان يصوم كل يوم', en: '"He fasted every day"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Ne lis-tu pas le Coran ? » — « Si. » — « Le caractère du Prophète d\'Allah ﷺ était le Coran » (Muslim 746). Allah dit : « Et tu es certes, d\'une moralité éminente » [Al-Qalam : 4].',
      ar: 'قالت: « أَلَسْتَ تَقْرَأُ الْقُرْآنَ » قال: بلى، قالت: « فَإِنَّ خُلُقَ نَبِيِّ اللَّهِ ﷺ كَانَ الْقُرْآنَ » (مسلم 746)، وقال تعالى ﴿ وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ ﴾ [القلم: 4].',
      en: '"Do you not read the Quran?" — "Yes." — "The character of the Prophet of Allah ﷺ was the Quran" (Muslim 746). Allah says: "And indeed, you are of a great moral character" [Al-Qalam : 4].',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-027',
    },
    points: 10,
    tags: ['seerah', 'caractere'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'seerah4-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Ka\'b ibn Mālik était resté à Médine sans excuse. Au retour du Prophète ﷺ, que choisit-il de lui dire ?',
      ar: 'تخلّف كعب بن مالك بالمدينة بغير عذر. فماذا اختار أن يقول للنبي ﷺ عند رجوعه؟',
      en: 'Ka\'b ibn Mālik had stayed behind in Medina without excuse. When the Prophet ﷺ returned, what did he choose to tell him?',
    },
    options: [
      { id: 'a', text: { fr: 'Il prétexta une maladie', ar: 'اعتذر بمرض', en: 'He claimed an illness' } },
      { id: 'b', text: { fr: 'Il jura avoir été retenu par ses affaires', ar: 'حلف أن تجارته حبسته', en: 'He swore his business had held him back' } },
      { id: 'c', text: { fr: 'Il ne vint pas le voir', ar: 'لم يأته', en: 'He did not come to see him' } },
      { id: 'd', text: { fr: 'La vérité : il n\'avait aucune excuse', ar: 'الصدق: أنه لم يكن له عذر', en: 'The truth: he had no excuse' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Plus de quatre-vingts hommes vinrent s\'excuser en jurant ; Ka\'b dit la vérité. Après cinquante nuits de mise à l\'écart, Allah accepta son repentir, et il dit : « Allah ne m\'a sauvé que par la véracité » (al-Bukhārī 4418 ; At-Tawba 118).',
      ar: 'جاء المخلفون يعتذرون ويحلفون، « وَكَانُوا بِضْعَةً وَثَمَانِينَ رَجُلاً »، وصدق كعب، فتاب الله عليه بعد خمسين ليلة، فقال: « إِنَّ اللَّهَ إِنَّمَا نَجَّانِي بِالصِّدْقِ » (البخاري 4418؛ التوبة 118).',
      en: 'More than eighty men came to excuse themselves under oath; Ka\'b told the truth. After fifty nights of being shunned, Allah accepted his repentance, and he said: "Allah saved me only through truthfulness" (al-Bukhārī 4418; At-Tawba 118).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-023b-expedition-tabuk',
    },
    points: 15,
    tags: ['seerah', 'tabuk', 'kab-ibn-malik', 'sincerite'],
  },
  {
    id: 'seerah4-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Les chrétiens de Najrān demandèrent « un homme de confiance ». Qui le Prophète ﷺ envoya-t-il avec eux, et comment l\'appela-t-il ?',
      ar: 'طلب نصارى نجران رجلا أمينا. فمن بعث النبي ﷺ معهم، وبم سمّاه؟',
      en: 'The Christians of Najrān asked for "a trustworthy man". Whom did the Prophet ﷺ send with them, and what did he call him?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū \'Ubayda : « l\'homme de confiance de cette communauté »', ar: 'أبا عبيدة: « أمين هذه الأمة »', en: 'Abū \'Ubayda: "the trustworthy one of this community"' } },
      { id: 'b', text: { fr: 'Khālid ibn al-Walīd : « l\'épée d\'Allah »', ar: 'خالد بن الوليد: « سيف الله »', en: 'Khālid ibn al-Walīd: "the sword of Allah"' } },
      { id: 'c', text: { fr: 'Mu\'ādh ibn Jabal : « le plus savant du licite »', ar: 'معاذ بن جبل: « أعلم بالحلال »', en: 'Mu\'ādh ibn Jabal: "the most knowledgeable of the lawful"' } },
      { id: 'd', text: { fr: '\'Uthmān : « l\'homme aux deux lumières »', ar: 'عثمان: « ذو النورين »', en: '\'Uthmān: "the man of the two lights"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« J\'enverrai avec vous un homme vraiment digne de confiance. » Les Compagnons espéraient être choisis ; il dit : « Lève-toi, Abū \'Ubayda », puis : « Voici l\'homme de confiance de cette communauté » (al-Bukhārī 4380).',
      ar: 'قال: « لأَبْعَثَنَّ مَعَكُمْ رَجُلاً أَمِينًا حَقَّ أَمِينٍ »، ثم قال: « قُمْ يَا أَبَا عُبَيْدَةَ »، فلما قام قال: « هَذَا أَمِينُ هَذِهِ الأُمَّةِ » (البخاري 4380).',
      en: '"I will send with you a man who is truly trustworthy." The Companions hoped to be chosen; he said: "Stand up, Abū \'Ubayda", then: "This is the trustworthy one of this community" (al-Bukhārī 4380).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-024',
    },
    points: 15,
    tags: ['seerah', 'najran', 'abu-ubayda'],
  },
  {
    id: 'seerah4-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quel verset descendit sur le Prophète ﷺ alors qu\'il se tenait à \'Arafa, un vendredi ?',
      ar: 'أي آية نزلت على النبي ﷺ وهو قائم بعرفة يوم جمعة؟',
      en: 'Which verse was revealed to the Prophet ﷺ while he was standing at \'Arafa, on a Friday?',
    },
    options: [
      { id: 'a', text: { fr: '« Lis, au nom de ton Seigneur qui a créé »', ar: '﴿ اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ﴾', en: '"Recite in the name of your Lord who created"' } },
      { id: 'b', text: { fr: 'Le verset du Trône', ar: 'آية الكرسي', en: 'The verse of the Throne' } },
      { id: 'c', text: { fr: '« Aujourd\'hui, J\'ai parachevé pour vous votre religion »', ar: '﴿ الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ ﴾', en: '"This day I have perfected for you your religion"' } },
      { id: 'd', text: { fr: 'La sourate al-Fātiḥa', ar: 'سورة الفاتحة', en: 'Sūrat al-Fātiḥa' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Aujourd\'hui, J\'ai parachevé pour vous votre religion, et accompli sur vous Mon bienfait. Et J\'agrée l\'Islam comme religion pour vous » [Al-Ma\'ida : 3]. \'Umar : « Nous connaissons ce jour et le lieu où il est descendu : il se tenait debout à \'Arafa, un vendredi » (al-Bukhārī 45).',
      ar: '﴿ الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا ﴾ [المائدة: 3]، قال عمر: نزلت والنبي ﷺ قائم بعرفة يوم جمعة (البخاري 45).',
      en: '"This day I have perfected for you your religion and completed My favor upon you and have approved for you Islam as religion" [Al-Ma\'ida : 3]. \'Umar: "We know that day and the place where it was revealed: he was standing at \'Arafa, on a Friday" (al-Bukhārī 45).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-025',
    },
    points: 15,
    tags: ['seerah', 'pelerinage-adieu', 'coran'],
  },
  {
    id: 'seerah4-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Pendant sa maladie, le Prophète ﷺ parla deux fois à l\'oreille de Fāṭima : elle pleura, puis elle rit. Pourquoi rit-elle ?',
      ar: 'أسرّ النبي ﷺ في مرضه إلى فاطمة مرتين: فبكت ثم ضحكت. فلماذا ضحكت؟',
      en: 'During his illness, the Prophet ﷺ whispered to Fāṭima twice: she wept, then she laughed. Why did she laugh?',
    },
    options: [
      { id: 'a', text: { fr: 'Il lui annonça sa guérison', ar: 'أخبرها بشفائه', en: 'He announced his recovery to her' } },
      { id: 'b', text: { fr: 'Il lui apprit qu\'elle serait la première de sa famille à le suivre', ar: 'أخبرها أنها أول أهله لحوقا به', en: 'He told her she would be the first of his family to follow him' } },
      { id: 'c', text: { fr: 'Il lui légua sa maison', ar: 'أوصى لها ببيته', en: 'He bequeathed his house to her' } },
      { id: 'd', text: { fr: 'Il plaisanta sur \'Alī', ar: 'مازحها في شأن علي', en: 'He joked about \'Alī' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Il me confia qu\'il allait mourir, et je pleurai. Puis il me confia que je serais la première de sa famille à le suivre, et je ris » (Muslim 2450 ; al-Bukhārī 3625).',
      ar: 'قالت فاطمة: « سَارَّنِي فَأَخْبَرَنِي بِمَوْتِهِ فَبَكَيْتُ ثُمَّ سَارَّنِي فَأَخْبَرَنِي أَنِّي أَوَّلُ مَنْ يَتْبَعُهُ مِنْ أَهْلِهِ فَضَحِكْتُ » (مسلم 2450؛ البخاري 3625).',
      en: '"He told me in secret that he would die, and I wept. Then he told me in secret that I would be the first of his family to follow him, and I laughed" (Muslim 2450; al-Bukhārī 3625).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-026',
    },
    points: 15,
    tags: ['seerah', 'fatima', 'deces'],
  },
  {
    id: 'seerah4-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'On demanda à \'Ā\'isha ce que le Prophète ﷺ faisait chez lui. Que répondit-elle ?',
      ar: 'سُئلت عائشة: ما كان النبي ﷺ يصنع في بيته؟ فبم أجابت؟',
      en: '\'Ā\'isha was asked what the Prophet ﷺ did at home. What did she answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Il restait seul à méditer', ar: 'كان يخلو للتفكر', en: 'He stayed alone to meditate' } },
      { id: 'b', text: { fr: 'Il recevait les délégations', ar: 'كان يستقبل الوفود', en: 'He received the delegations' } },
      { id: 'c', text: { fr: 'Il dormait jusqu\'à la prière', ar: 'كان ينام حتى الصلاة', en: 'He slept until the prayer' } },
      { id: 'd', text: { fr: 'Il était au service de sa famille, et à l\'heure de la prière il sortait prier', ar: 'كان في مهنة أهله، فإذا حضرت الصلاة خرج إلى الصلاة', en: 'He was in the service of his family, and when prayer time came he went out to pray' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Il était au service de sa famille ; et quand venait l\'heure de la prière, il sortait prier » (al-Bukhārī 676). Anas, qui le servit dix ans, ne l\'entendit jamais lui dire « ouf » (al-Bukhārī 6038).',
      ar: 'قالت عائشة: « كَانَ يَكُونُ فِي مِهْنَةِ أَهْلِهِ ـ تَعْنِي خِدْمَةَ أَهْلِهِ ـ فَإِذَا حَضَرَتِ الصَّلاَةُ خَرَجَ إِلَى الصَّلاَةِ » (البخاري 676)، وخدمه أنس عشر سنين فما قال له أف قط (البخاري 6038).',
      en: '"He was in the service of his family; and when prayer time came, he went out to pray" (al-Bukhārī 676). Anas, who served him ten years, never heard him say "uff" to him (al-Bukhārī 6038).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-027',
    },
    points: 15,
    tags: ['seerah', 'caractere', 'humilite'],
  },
  {
    id: 'seerah4-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Dans la parabole de la pluie et des terres, à quoi le Prophète ﷺ compare-t-il la guidance et la science qu\'il a apportées ?',
      ar: 'في مثل الغيث والأرض، بم شبّه النبي ﷺ ما بعثه الله به من الهدى والعلم؟',
      en: 'In the parable of the rain and the lands, to what does the Prophet ﷺ compare the guidance and knowledge he brought?',
    },
    options: [
      { id: 'a', text: { fr: 'À une pluie abondante tombée sur des terres différentes', ar: 'بغيث كثير أصاب أرضا مختلفة', en: 'To abundant rain falling on different lands' } },
      { id: 'b', text: { fr: 'À un trésor caché', ar: 'بكنز مدفون', en: 'To a hidden treasure' } },
      { id: 'c', text: { fr: 'À un arbre sans fruits', ar: 'بشجرة بلا ثمر', en: 'To a fruitless tree' } },
      { id: 'd', text: { fr: 'À une lampe éteinte', ar: 'بسراج مطفأ', en: 'To an extinguished lamp' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Une terre boit l\'eau et fait pousser l\'herbe, une autre la retient pour les gens, une autre ne retient rien : « Tel est l\'exemple de celui qui comprend la religion d\'Allah, profite de ce avec quoi Allah m\'a envoyé, apprend et enseigne, et de celui qui n\'y lève pas la tête » (al-Bukhārī 79, Muslim 2282).',
      ar: 'قال النبي ﷺ: « فَذَلِكَ مَثَلُ مَنْ فَقِهَ فِي دِينِ اللَّهِ وَنَفَعَهُ مَا بَعَثَنِي اللَّهُ بِهِ، فَعَلِمَ وَعَلَّمَ، وَمَثَلُ مَنْ لَمْ يَرْفَعْ بِذَلِكَ رَأْسًا » (البخاري 79، مسلم 2282).',
      en: 'One land drinks the water and grows grass, another holds it for the people, another holds nothing: "That is the example of the one who understands the religion of Allah, benefits from what Allah sent me with, learns and teaches, and of the one who does not raise his head for it" (al-Bukhārī 79, Muslim 2282).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-028',
    },
    points: 15,
    tags: ['seerah', 'science', 'parabole'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'seerah4-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Le Prophète ﷺ laissa \'Alī à Médine pendant Tabūk. \'Alī s\'en attrista ; que lui dit le Prophète ﷺ ?',
      ar: 'خلّف النبي ﷺ عليا في المدينة في غزوة تبوك فحزن. فماذا قال له؟',
      en: 'The Prophet ﷺ left \'Alī in Medina during Tabūk. \'Alī was saddened; what did the Prophet ﷺ tell him?',
    },
    options: [
      { id: 'a', text: { fr: '« Tu es mon successeur désigné »', ar: 'أنت خليفتي من بعدي', en: '"You are my designated successor"' } },
      { id: 'b', text: { fr: '« Tu viendras à la prochaine expédition »', ar: 'تخرج في الغزوة القادمة', en: '"You will come on the next expedition"' } },
      { id: 'c', text: { fr: '« Ne veux-tu pas être pour moi ce qu\'Aaron était pour Moïse, sauf qu\'il n\'y a pas de prophète après moi ? »', ar: 'ألا ترضى أن تكون مني بمنزلة هارون من موسى إلا أنه ليس نبي بعدي', en: '"Are you not pleased to be to me as Aaron was to Moses, except that there is no prophet after me?"' } },
      { id: 'd', text: { fr: '« Garde la mosquée jusqu\'à mon retour »', ar: 'احفظ المسجد حتى أرجع', en: '"Guard the mosque until I return"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '\'Alī dit : « Me laisses-tu avec les enfants et les femmes ? » Il répondit : « Ne veux-tu pas être pour moi ce qu\'Aaron était pour Moïse, sauf qu\'il n\'y a pas de prophète après moi ? » (al-Bukhārī 4416, Muslim 2404).',
      ar: 'قال علي: أتخلّفني في الصبيان والنساء؟ قال: « أَلاَ تَرْضَى أَنْ تَكُونَ مِنِّي بِمَنْزِلَةِ هَارُونَ مِنْ مُوسَى إِلاَّ أَنَّهُ لَيْسَ نَبِيٌّ بَعْدِي » (البخاري 4416، مسلم 2404).',
      en: '\'Alī said: "Are you leaving me with the children and the women?" He answered: "Are you not pleased to be to me as Aaron was to Moses, except that there is no prophet after me?" (al-Bukhārī 4416, Muslim 2404).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-023b-expedition-tabuk',
    },
    points: 20,
    tags: ['seerah', 'tabuk', 'ali'],
  },
  {
    id: 'seerah4-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quand la délégation de \'Abd al-Qays arriva, que lui ordonna le Prophète ﷺ en premier ?',
      ar: 'لما قدم وفد عبد القيس، بم أمرهم النبي ﷺ أولا؟',
      en: 'When the delegation of \'Abd al-Qays arrived, what did the Prophet ﷺ first order them?',
    },
    options: [
      { id: 'a', text: { fr: 'De construire une mosquée chez eux', ar: 'أن يبنوا مسجدا عندهم', en: 'To build a mosque at home' } },
      { id: 'b', text: { fr: 'De rester à Médine un an', ar: 'أن يقيموا بالمدينة سنة', en: 'To stay in Medina for a year' } },
      { id: 'c', text: { fr: 'De payer un tribut', ar: 'أن يدفعوا الجزية', en: 'To pay a tribute' } },
      { id: 'd', text: { fr: 'De croire en Allah seul : attester qu\'il n\'y a de divinité qu\'Allah et que Muḥammad est Son Messager, prier, donner la zakat, jeûner Ramadan et donner le cinquième du butin', ar: 'بالإيمان بالله وحده: شهادة أن لا إله إلا الله وأن محمدا رسول الله، وإقام الصلاة، وإيتاء الزكاة، وصيام رمضان، وأن يعطوا من المغنم الخمس', en: 'To believe in Allah alone: to testify that there is no god but Allah and that Muḥammad is His Messenger, to pray, give zakat, fast Ramadan and give a fifth of the spoils' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Il les accueillit par : « Bienvenue à la délégation, sans honte ni regret », puis « il leur ordonna quatre choses et leur en interdit quatre : il leur ordonna la foi en Allah seul », et l\'expliqua (al-Bukhārī 53, Muslim 17).',
      ar: 'قال: « مَرْحَبًا بِالْقَوْمِ ـ أَوْ بِالْوَفْدِ ـ غَيْرَ خَزَايَا وَلاَ نَدَامَى »، « فَأَمَرَهُمْ بِأَرْبَعٍ، وَنَهَاهُمْ عَنْ أَرْبَعٍ، أَمَرَهُمْ بِالإِيمَانِ بِاللَّهِ وَحْدَهُ » (البخاري 53، مسلم 17).',
      en: 'He welcomed them with: "Welcome to the delegation, neither disgraced nor regretful", then "he ordered them four things and forbade them four: he ordered them to believe in Allah alone", and explained it (al-Bukhārī 53, Muslim 17).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-024',
    },
    points: 20,
    tags: ['seerah', 'abd-al-qays', 'iman'],
  },
  {
    id: 'seerah4-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Pendant le pèlerinage d\'adieu, en lapidant, que dit le Prophète ﷺ sur ce pèlerinage ?',
      ar: 'ماذا قال النبي ﷺ عن حجته وهو يرمي في حجة الوداع؟',
      en: 'During the Farewell Pilgrimage, while stoning, what did the Prophet ﷺ say about this pilgrimage?',
    },
    options: [
      { id: 'a', text: { fr: '« Prenez de moi vos rites, car je ne sais pas : peut-être ne ferai-je plus de pèlerinage après celui-ci »', ar: 'لتأخذوا مناسككم فإني لا أدري لعلي لا أحج بعد حجتي هذه', en: '"Take your rites from me, for I do not know: perhaps I will not make pilgrimage after this one"' } },
      { id: 'b', text: { fr: '« C\'est mon dernier pèlerinage, je mourrai dans trois mois »', ar: 'هذه آخر حجة لي، وأموت بعد ثلاثة أشهر', en: '"This is my last pilgrimage, I will die in three months"' } },
      { id: 'c', text: { fr: '« Je reviendrai l\'an prochain »', ar: 'أعود في العام القابل', en: '"I will come back next year"' } },
      { id: 'd', text: { fr: 'Il ne dit rien sur ce sujet', ar: 'لم يقل في ذلك شيئا', en: 'He said nothing on the matter' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Jābir le vit lapider le jour du Sacrifice en disant : « Prenez de moi vos rites, car je ne sais pas : peut-être ne ferai-je plus de pèlerinage après celui-ci » (Muslim 1297). Il ne l\'a pas affirmé : il a dit « je ne sais pas ».',
      ar: 'قال جابر: رأيت النبي ﷺ يرمي يوم النحر ويقول: « لِتَأْخُذُوا مَنَاسِكَكُمْ فَإِنِّي لاَ أَدْرِي لَعَلِّي لاَ أَحُجُّ بَعْدَ حَجَّتِي هَذِهِ » (مسلم 1297).',
      en: 'Jābir saw him stoning on the day of Sacrifice and saying: "Take your rites from me, for I do not know: perhaps I will not make pilgrimage after this one" (Muslim 1297). He did not assert it: he said "I do not know".',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-025',
    },
    points: 20,
    tags: ['seerah', 'pelerinage-adieu', 'manasik'],
  },
  {
    id: 'seerah4-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'De combien de degrés la prière en commun surpasse-t-elle la prière faite seul ?',
      ar: 'بكم درجة تفضل صلاة الجماعة صلاة الفذ؟',
      en: 'By how many degrees does congregational prayer surpass prayer offered alone?',
    },
    options: [
      { id: 'a', text: { fr: 'Dix', ar: 'عشر', en: 'Ten' } },
      { id: 'b', text: { fr: 'Sept', ar: 'سبع', en: 'Seven' } },
      { id: 'c', text: { fr: 'Soixante-dix', ar: 'سبعين', en: 'Seventy' } },
      { id: 'd', text: { fr: 'Vingt-sept', ar: 'سبع وعشرين', en: 'Twenty-seven' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« La prière en commun surpasse la prière seul de vingt-sept degrés » (al-Bukhārī 645).',
      ar: 'قال النبي ﷺ: « صَلاَةُ الْجَمَاعَةِ تَفْضُلُ صَلاَةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً » (البخاري 645).',
      en: '"Congregational prayer surpasses prayer alone by twenty-seven degrees" (al-Bukhārī 645).',
    },
    reference: {
      courseSlug: 'seerah-module-4',
      lessonId: 'seerah-028',
    },
    points: 20,
    tags: ['seerah', 'priere', 'jamaa'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizSeerahModule4: Quiz = {
  id: 'quiz-seerah-module-4',
  type: 'module',
  courseSlug: 'seerah-module-4',
  title: {
    fr: 'Quiz : Seerah Module 4 - Les Dernières Années',
    ar: 'اختبار: السيرة الوحدة 4 - السنوات الأخيرة',
    en: 'Quiz: Seerah Module 4 - The Final Years',
  },
  description: {
    fr: 'Testez vos connaissances sur les dernières années : Tabūk, les délégations, le pèlerinage d\'adieu, la maladie et le décès du Prophète ﷺ, son caractère et ses enseignements.',
    ar: 'اختبر معلوماتك عن السنوات الأخيرة: تبوك والوفود وحجة الوداع ومرض النبي ﷺ ووفاته وخلقه وتعاليمه.',
    en: 'Test your knowledge of the final years: Tabūk, the delegations, the Farewell Pilgrimage, the illness and death of the Prophet ﷺ, his character and his teachings.',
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

export default quizSeerahModule4;
