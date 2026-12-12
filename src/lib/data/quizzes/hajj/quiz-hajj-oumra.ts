/**
 * Quiz du Hajj et de la 'Umra
 *
 * Ce quiz porte sur les seize leçons du cours vérifié (fiqh-hajj) : obligation et
 * mérite, conditions, Miqat et Ihram, piliers, obligations, interdits, Tawaf et
 * Sa'i, 'Arafa, Muzdalifa et Mina, sacrifice, 'Umra, choix du type de Hajj,
 * compensations et empêchement, visite de Médine, dix jours de Dhul-Ḥijja.
 * Chaque explication cite sa preuve : Coran, hadith authentique numéroté,
 * Al-Muwaṭṭa' de Mālik, ou livre malikite avec tome et page (Risāla, al-Mudawwana,
 * al-Kāfī, al-Muntaqā).
 *
 * Revu le 12 décembre 2026 sur la version malikite sourcée du cours : station de
 * nuit à 'Arafa comme pilier, prières de Muzdalifa avec un adhān et une iqāma pour
 * chacune, hady (chameau, puis vache, puis mouton, sans association), uḍḥiya (le
 * mouton est le meilleur, pas d'uḍḥiya pour le pèlerin à Minā), empêchement par un
 * ennemi sans hady sauf s'il a été conduit, cheveux et ongles des dix jours
 * (recommandé, pas interdit). Retirés : an-Nasā'ī 3016 (« الحج عرفة »),
 * at-Tirmidhī 1423, an-Nasā'ī 699, et le chameau « pour sept » (Muslim 1318).
 *
 * Niveau : Débutant à Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'hajj-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Combien de fois le Hajj est-il obligatoire pour celui qui en a les moyens ?',
      ar: 'كم مرة يجب الحج على المستطيع؟',
      en: 'How many times is Hajj obligatory for one who is able?',
    },
    options: [
      { id: 'a', text: { fr: 'Chaque année', ar: 'كل عام', en: 'Every year' } },
      { id: 'b', text: { fr: 'Une seule fois dans la vie', ar: 'مرة واحدة في العمر', en: 'Once in a lifetime' } },
      { id: 'c', text: { fr: 'Trois fois', ar: 'ثلاث مرات', en: 'Three times' } },
      { id: 'd', text: { fr: 'Tous les cinq ans', ar: 'كل خمس سنين', en: 'Every five years' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Un homme demanda : « Chaque année ? » Le Prophète ﷺ se tut, puis dit : « Si j\'avais dit oui, cela serait devenu obligatoire, et vous n\'en auriez pas été capables » (Muslim 1337). Ibn Abī Zayd : le pèlerinage à la Maison sacrée d\'Allah est une obligation pour tout musulman libre et pubère qui en a les moyens, « une fois dans sa vie » (Risāla d\'Ibn Abī Zayd, p. 72).',
      ar: 'سأل رجل: أكلَّ عام؟ فقال النبي ﷺ: « لَوْ قُلْتُ نَعَمْ لَوَجَبَتْ وَلَمَا اسْتَطَعْتُمْ » (مسلم 1337). وقال ابن أبي زيد: وحج بيت الله الحرام الذي ببكة فريضة على كل من استطاع إلى ذلك سبيلا من المسلمين الأحرار البالغين مرة في عمره (رسالة ابن أبي زيد، ص 72).',
      en: 'A man asked: "Every year?" The Prophet ﷺ remained silent, then said: "Had I said yes, it would have become obligatory, and you would not have been able to do it" (Muslim 1337). Ibn Abī Zayd: pilgrimage to Allah\'s Sacred House is an obligation on every free, adult Muslim who is able, "once in his lifetime" (Ibn Abī Zayd, ar-Risāla, p. 72).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['hajj', 'obligation'],
  },
  {
    id: 'hajj-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Selon l\'école de Mālik, quelle bête est la meilleure pour le sacrifice de l\'Aïd (uḍḥiya) ?',
      ar: 'ما أفضل الأضحية في مذهب مالك؟',
      en: 'According to the school of Mālik, which animal is best for the \'Eid sacrifice (uḍḥiya)?',
    },
    options: [
      { id: 'a', text: { fr: 'Le chameau', ar: 'الإبل', en: 'The camel' } },
      { id: 'b', text: { fr: 'La vache', ar: 'البقر', en: 'The cow' } },
      { id: 'c', text: { fr: 'Le mouton, le bélier en premier', ar: 'الضأن، وفحولها أولا', en: 'The sheep, the ram first' } },
      { id: 'd', text: { fr: 'Peu importe, toutes se valent', ar: 'لا فرق بينها', en: 'It does not matter, they are all equal' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Abī Zayd : pour l\'uḍḥiya, le bélier est le meilleur, puis le mouton castré, puis la brebis, puis les caprins, et « les chèvres valent mieux que les chameaux et les vaches pour les uḍḥiya ; mais pour les hady, le chameau est le meilleur, puis la vache, puis le mouton, puis la chèvre » (Risāla d\'Ibn Abī Zayd, p. 79). Le Prophète ﷺ sacrifia de sa main deux béliers blanc et noir (al-Bukhārī 5558). Le pèlerin à Minā, lui, n\'a pas d\'uḍḥiya : sa sunna est le hady (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 418).',
      ar: 'قال ابن أبي زيد: وفحول الضأن في الضحايا أفضل من خصيانها وخصيانها أفضل من إناثها وإناثها أفضل من ذكور المعز ومن إناثها وفحول المعز أفضل من إناثها وإناث المعز أفضل من الإبل والبقر في الضحايا وأما في الهدايا فالإبل أفضل ثم البقر ثم الضأن ثم المعز (رسالة ابن أبي زيد، ص 79). وضحّى النبي ﷺ بكبشين أملحين ذبحهما بيده (البخاري 5558). أما الحاج بمنى فلا ضحية عليه وسنته الهدي (ابن عبد البر، الكافي، ج 1 ص 418).',
      en: 'Ibn Abī Zayd: for the uḍḥiya, the ram is best, then the castrated sheep, then the ewe, then goats, and "she-goats are better than camels and cows for the uḍḥiya; but for the hady, the camel is best, then the cow, then the sheep, then the goat" (Ibn Abī Zayd, ar-Risāla, p. 79). The Prophet ﷺ sacrificed with his own hand two black-and-white rams (al-Bukhārī 5558). The pilgrim at Minā, however, has no uḍḥiya: his sunna is the hady (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 418).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-016',
    },
    points: 10,
    tags: ['hajj', 'udhiya', 'sacrifice'],
  },
  {
    id: 'hajj-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'En Ihram, la femme porte le niqab et les gants.',
      ar: 'المرأة المحرمة تلبس النقاب والقفازين.',
      en: 'In Ihram, the woman wears the niqab and gloves.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: false,
    explanation: {
      fr: 'Faux. « La femme en Ihram ne porte pas le niqab ni les gants » (al-Bukhārī 1838). Ibn Abī Zayd : « La femme porte en iḥrām les chaussons (khuff) et les vêtements, et évite tout le reste de ce qu\'évite l\'homme ; l\'iḥrām de la femme est dans son visage et ses mains, et l\'iḥrām de l\'homme dans son visage et sa tête » (Risāla d\'Ibn Abī Zayd, p. 76). Si elle veut se cacher des hommes, elle laisse retomber son vêtement sur son visage depuis le haut de la tête (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 388).',
      ar: 'خطأ: « وَلاَ تَنْتَقِبِ الْمَرْأَةُ الْمُحْرِمَةُ وَلاَ تَلْبَسِ الْقُفَّازَيْنِ » (البخاري 1838). وقال ابن أبي زيد: وتلبس المرأة الخفين والثياب في إحرامها وتجتنب ما سوى ذلك مما يجتنبه الرجل وإحرام المرأة في وجهها وكفيها وإحرام الرجل في وجهه ورأسه (رسالة ابن أبي زيد، ص 76). وإن أرادت الستر سدلت ثوبها على وجهها من فوق رأسها (ابن عبد البر، الكافي، ج 1 ص 388).',
      en: 'False. "The woman in Ihram does not wear the niqab or gloves" (al-Bukhārī 1838). Ibn Abī Zayd: "In iḥrām the woman wears leather socks (khuff) and clothes, and avoids everything else the man avoids; the iḥrām of the woman is in her face and hands, and the iḥrām of the man in his face and head" (Ibn Abī Zayd, ar-Risāla, p. 76). If she wants to screen herself from men, she lets her garment fall over her face from the top of her head (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 388).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-006',
    },
    points: 10,
    tags: ['hajj', 'ihram', 'femme'],
  },
  {
    id: 'hajj-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quel est le Miqat des gens de Médine ?',
      ar: 'ما ميقات أهل المدينة؟',
      en: 'What is the Miqat of the people of Medina?',
    },
    options: [
      { id: 'a', text: { fr: 'Yalamlam', ar: 'يلملم', en: 'Yalamlam' } },
      { id: 'b', text: { fr: 'Al-Juḥfa', ar: 'الجحفة', en: 'Al-Juḥfa' } },
      { id: 'c', text: { fr: 'Qarn al-Manāzil', ar: 'قرن المنازل', en: 'Qarn al-Manāzil' } },
      { id: 'd', text: { fr: 'Dhū l-Ḥulayfa', ar: 'ذو الحليفة', en: 'Dhū l-Ḥulayfa' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Le Prophète ﷺ fixa pour les gens de Médine Dhū l-Ḥulayfa, pour le Shām al-Juḥfa, pour le Najd Qarn al-Manāzil et pour le Yémen Yalamlam ; ils valent aussi pour quiconque y passe en voulant le Hajj ou la \'Umra (al-Bukhārī 1526, Muslim 1181). Celui qui dépasse le miqāt sans iḥrām y retourne ; s\'il entre en iḥrām après lui, il doit un sang, qu\'il l\'ait fait exprès, par oubli ou par ignorance (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 380).',
      ar: 'قال ابن عباس: « وَقَّتَ رَسُولُ اللَّهِ ﷺ لأَهْلِ الْمَدِينَةِ ذَا الْحُلَيْفَةِ، وَلأَهْلِ الشَّأْمِ الْجُحْفَةَ، وَلأَهْلِ نَجْدٍ قَرْنَ الْمَنَازِلِ، وَلأَهْلِ الْيَمَنِ يَلَمْلَمَ » (البخاري 1526، مسلم 1181). ومن جاوز الميقات مريدا للحج أو العمرة رجع إلى ميقاته فأحرم منه فإن أحرم بعده فعليه دم وسواء تعمد ذلك أو نسيه أو جهله (ابن عبد البر، الكافي، ج 1 ص 380).',
      en: 'The Prophet ﷺ fixed Dhū l-Ḥulayfa for the people of Medina, al-Juḥfa for the Shām, Qarn al-Manāzil for Najd and Yalamlam for Yemen; they also apply to whoever passes by them intending Hajj or \'Umra (al-Bukhārī 1526, Muslim 1181). Whoever passes the miqāt without iḥrām goes back to it; if he enters iḥrām after it, he owes a blood-sacrifice, whether he did so deliberately, forgetfully or in ignorance (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 380).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-003',
    },
    points: 10,
    tags: ['hajj', 'miqat'],
  },
  {
    id: 'hajj-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Par quel mont le Sa\'i commence-t-il ?',
      ar: 'من أي جبل يبدأ السعي؟',
      en: 'From which hill does the Sa\'i begin?',
    },
    options: [
      { id: 'a', text: { fr: 'Aṣ-Ṣafā', ar: 'الصفا', en: 'Aṣ-Ṣafā' } },
      { id: 'b', text: { fr: 'Al-Marwa', ar: 'المروة', en: 'Al-Marwa' } },
      { id: 'c', text: { fr: '\'Arafa', ar: 'عرفة', en: '\'Arafa' } },
      { id: 'd', text: { fr: 'Peu importe', ar: 'لا فرق', en: 'It does not matter' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'En approchant d\'aṣ-Ṣafā, le Prophète ﷺ récita « AS-Safâ et Al-Marwah sont vraiment parmi les lieux sacrés d\'Allah » [Al-Baqara : 158] et dit : « Je commence par ce par quoi Allah a commencé » ; son dernier parcours s\'acheva sur al-Marwa (Muslim 1218). Ibn \'Abd al-Barr : « S\'il commence par al-Marwa, il ne compte pas ce parcours et reprend depuis aṣ-Ṣafā jusqu\'à achever sept parcours » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 368).',
      ar: 'لما دنا من الصفا قرأ ﴿ إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ ﴾ [البقرة: 158] وقال: « أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ » (مسلم 1218). وقال ابن عبد البر: وإن بدأ بالمروة ألقى ذلك الشوط وبنى على الصفا حتى يتم سعيه سبعا (ابن عبد البر، الكافي، ج 1 ص 368).',
      en: 'Approaching aṣ-Ṣafā, the Prophet ﷺ recited "Indeed, as-Safa and al-Marwah are among the symbols of Allah" [Al-Baqara : 158] and said: "I begin with what Allah began with"; his last lap ended on al-Marwa (Muslim 1218). Ibn \'Abd al-Barr: "If he begins with al-Marwa, he discards that lap and builds on from aṣ-Ṣafā until he completes seven laps" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 368).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-007',
    },
    points: 10,
    tags: ['hajj', 'sai'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'hajj-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Selon l\'école de Mālik, quel moment de la station à \'Arafa est le pilier sans lequel le Hajj est manqué ?',
      ar: 'ما الوقت الذي هو ركن الوقوف بعرفة عند مالك، فمن فاته فاته الحج؟',
      en: 'According to the school of Mālik, which part of the standing at \'Arafa is the pillar without which the Hajj is missed?',
    },
    options: [
      { id: 'a', text: { fr: 'Le matin du 9, avant midi', ar: 'ضحى اليوم التاسع قبل الزوال', en: 'The morning of the 9th, before midday' } },
      { id: 'b', text: { fr: 'Le sermon de l\'imam', ar: 'خطبة الإمام', en: 'The imam\'s sermon' } },
      { id: 'c', text: { fr: 'Un moment de la nuit, après le coucher du soleil et avant l\'aube du jour du Sacrifice', ar: 'جزء من الليل بعد غروب الشمس، قبل فجر يوم النحر', en: 'A moment of the night, after sunset and before the dawn of the day of Sacrifice' } },
      { id: 'd', text: { fr: 'La montée sur le mont de la Miséricorde', ar: 'صعود جبل الرحمة', en: 'Climbing the Mount of Mercy' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn \'Abd al-Barr : « Selon Mālik et ses compagnons, la station de jour ne suffit pas à la place de la station de nuit ; il faut soit réunir les deux, soit se tenir de nuit » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 359). Ibn \'Umar, un Compagnon, disait — ce sont ses paroles et non un hadith du Prophète ﷺ : « Celui qui ne s\'est pas tenu à \'Arafa pendant la nuit de Muzdalifa avant que l\'aube ne se lève a manqué le Hajj » (Al-Muwaṭṭa\' 20, 171). La station de jour, après le zénith, est une obligation : « celui qui a manqué la station de jour après le zénith et s\'est tenu de nuit doit un sang, s\'il était capable de se tenir » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 373).',
      ar: 'قال ابن عبد البر: ولا يجزأ عند مالك وأصحابه الوقوف بالنهار عن الوقوف بالليل ولا بد من الجمع بينهما بالوقوف أو الوقوف ليلا (ابن عبد البر، الكافي، ج 1 ص 359). وقال ابن عمر، وهو صحابي، وهذا قوله لا حديث عن النبي ﷺ: « مَنْ لَمْ يَقِفْ بِعَرَفَةَ مِنْ لَيْلَةِ الْمُزْدَلِفَةِ قَبْلَ أَنْ يَطْلُعَ الْفَجْرُ فَقَدْ فَاتَهُ الْحَجُّ » (الموطأ 20، 171). والوقوف نهارا بعد الزوال واجب: ومن فاته الوقوف بها نهارا بعد الزوال ووقف ليلا فعليه دم إذا كان قادرا على الوقوف (ابن عبد البر، الكافي، ج 1 ص 373).',
      en: 'Ibn \'Abd al-Barr: "According to Mālik and his companions, standing by day does not suffice in place of standing by night; one must either combine both or stand by night" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 359). Ibn \'Umar, a Companion, used to say — these are his words, not a hadith of the Prophet ﷺ: "Whoever has not stood at \'Arafa during the night of Muzdalifa before dawn rises has missed the Hajj" (Al-Muwaṭṭa\' 20, 171). Standing by day, after the zenith, is an obligation: "whoever missed standing there by day after the zenith and stood by night owes a blood-sacrifice, if he was able to stand" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 373).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-004',
    },
    points: 15,
    tags: ['hajj', 'arafat', 'piliers'],
  },
  {
    id: 'hajj-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Une femme leva un enfant vers le Prophète ﷺ et demanda : « A-t-il un Hajj ? » Que répondit-il ?',
      ar: 'رفعت امرأة صبيا إلى النبي ﷺ فقالت: ألهذا حج؟ فبم أجاب؟',
      en: 'A woman lifted a child towards the Prophet ﷺ and asked: "Does he have a Hajj?" What did he answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, pas avant la puberté', ar: 'لا حتى يبلغ', en: 'No, not before puberty' } },
      { id: 'b', text: { fr: 'Oui, et tu as une récompense', ar: 'نعم، ولك أجر', en: 'Yes, and you have a reward' } },
      { id: 'c', text: { fr: 'Oui, et il est dispensé du Hajj de l\'Islam', ar: 'نعم، ويسقط عنه حج الإسلام', en: 'Yes, and he is exempt from the Hajj of Islam' } },
      { id: 'd', text: { fr: 'Seulement s\'il a sept ans', ar: 'إن بلغ سبع سنين فقط', en: 'Only if he is seven' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Oui, et tu as une récompense » (Muslim 1336). Le Hajj de l\'enfant est valide, mais il ne lui compte pas pour le Hajj de l\'Islam : « si l\'enfant atteint la puberté pendant son Hajj, il le poursuit jusqu\'à l\'achever, et cela ne lui suffit pas pour son obligation » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 412). Le Hajj n\'est obligatoire qu\'après la puberté (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 411).',
      ar: 'قال ﷺ: « نَعَمْ وَلَكِ أَجْرٌ » (مسلم 1336). وحج الصبي صحيح، لكنه لا يجزئه عن حجة الإسلام: وإذا بلغ الصبي في حجته مضى عليها حتى يتمها ولا تجزئه عن فرضه (ابن عبد البر، الكافي، ج 1 ص 412)، و: لا يجب على من لم يبلغ من الرجال والنساء الحج (ابن عبد البر، الكافي، ج 1 ص 411).',
      en: '"Yes, and you have a reward" (Muslim 1336). The child\'s Hajj is valid, but it does not count for him as the Hajj of Islam: "if the child reaches puberty during his Hajj, he continues it until he completes it, and it does not suffice for his obligation" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 412). Hajj only becomes obligatory after puberty (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 411).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-002',
    },
    points: 15,
    tags: ['hajj', 'enfant'],
  },
  {
    id: 'hajj-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Ka\'b ibn \'Ujra, en Ihram, souffrait de sa tête. Quel rachat le Prophète ﷺ lui donna-t-il le choix d\'offrir en se rasant ?',
      ar: 'كان كعب بن عجرة محرما يؤذيه رأسه. فما الفدية التي خيّره فيها النبي ﷺ إذا حلق؟',
      en: 'Ka\'b ibn \'Ujra, in Ihram, was suffering from his head. What ransom did the Prophet ﷺ let him choose if he shaved?',
    },
    options: [
      { id: 'a', text: { fr: 'Jeûner un mois', ar: 'صيام شهر', en: 'Fasting a month' } },
      { id: 'b', text: { fr: 'Recommencer son Hajj l\'année suivante', ar: 'إعادة الحج من قابل', en: 'Repeating his Hajj the next year' } },
      { id: 'c', text: { fr: 'Nourrir soixante pauvres', ar: 'إطعام ستين مسكينا', en: 'Feeding sixty poor people' } },
      { id: 'd', text: { fr: 'Jeûner trois jours, ou nourrir six pauvres, ou sacrifier un mouton', ar: 'صيام ثلاثة أيام، أو إطعام ستة مساكين، أو ذبح شاة', en: 'Fasting three days, or feeding six poor people, or sacrificing a sheep' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Rase ta tête et jeûne trois jours, ou nourris six pauvres, ou sacrifie un mouton » (al-Bukhārī 1814, 1816). C\'est le rachat du verset : « qu\'il se rachète alors par un Siyâm ou par une aumône ou par un sacrifice » [Al-Baqara : 196]. Ibn \'Abd al-Barr : la fidya, c\'est nourrir six pauvres, deux mudd de blé chacun, ou jeûner trois jours, ou sacrifier un mouton, « et il a le choix en tout cela ; s\'il veut, il le fait où il veut » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 389).',
      ar: 'قال له النبي ﷺ: « احْلِقْ رَأْسَكَ وَصُمْ ثَلاَثَةَ أَيَّامٍ، أَوْ أَطْعِمْ سِتَّةَ مَسَاكِينَ، أَوِ انْسُكْ بِشَاةٍ » (البخاري 1814، 1816)، وهي فدية الآية ﴿ فَفِدْيَةٌ مِنْ صِيَامٍ أَوْ صَدَقَةٍ أَوْ نُسُكٍ ﴾ [البقرة: 196]. وقال ابن عبد البر: والفدية أن يطعم ستة مساكين مدين من حنطة لكل مسكين أو يصوم ثلاثة أيام أو ينسك بشاة وهو مخير في ذلك كله إن شاء فعل حيث شاء (ابن عبد البر، الكافي، ج 1 ص 389).',
      en: '"Shave your head and fast three days, or feed six poor people, or sacrifice a sheep" (al-Bukhārī 1814, 1816). It is the ransom of the verse: "a ransom of fasting [three days] or charity or sacrifice" [Al-Baqara : 196]. Ibn \'Abd al-Barr: the fidya is to feed six poor people, two mudd of wheat each, or to fast three days, or to sacrifice a sheep, "and he has the choice in all of that; if he wishes, he does it wherever he wishes" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 389).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-006',
    },
    points: 15,
    tags: ['hajj', 'fidya', 'ihram'],
  },
  {
    id: 'hajj-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'a dit \'Umar en embrassant la Pierre Noire ?',
      ar: 'ماذا قال عمر حين قبّل الحجر الأسود؟',
      en: 'What did \'Umar say when he kissed the Black Stone?',
    },
    options: [
      { id: 'a', text: { fr: '« Tu exauces les vœux de qui te touche »', ar: 'إنك تقضي حاجة من يلمسك', en: '"You grant the wishes of whoever touches you"' } },
      { id: 'b', text: { fr: '« Je sais que tu n\'es qu\'une pierre, qui ne nuit ni ne profite ; si je n\'avais pas vu le Prophète ﷺ t\'embrasser, je ne t\'embrasserais pas »', ar: 'إني أعلم أنك حجر لا تضر ولا تنفع، ولولا أني رأيت النبي ﷺ يقبّلك ما قبّلتك', en: '"I know you are only a stone that neither harms nor benefits; had I not seen the Prophet ﷺ kiss you, I would not kiss you"' } },
      { id: 'c', text: { fr: '« Tu effaces les péchés de qui t\'embrasse sept fois »', ar: 'إنك تمحو ذنوب من يقبّلك سبعا', en: '"You erase the sins of whoever kisses you seven times"' } },
      { id: 'd', text: { fr: 'Il ne dit rien', ar: 'لم يقل شيئا', en: 'He said nothing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Umar, un Compagnon, embrassa la Pierre et dit — ce sont ses paroles et non un hadith du Prophète ﷺ : « Je sais que tu n\'es qu\'une pierre, qui ne nuit ni ne profite ; si je n\'avais pas vu le Prophète ﷺ t\'embrasser, je ne t\'embrasserais pas » (al-Bukhārī 1597). Le Tawaf suit le Prophète ﷺ : ce n\'est pas la vénération d\'une pierre. Ibn Abī Zayd : on embrasse la Pierre Noire si on le peut, sinon on y pose la main puis on la porte à la bouche sans l\'embrasser (Risāla d\'Ibn Abī Zayd, p. 74).',
      ar: 'قبّل عمر الحجر، وهو صحابي، وقال، وهذا قوله لا حديث عن النبي ﷺ: « إِنِّي أَعْلَمُ أَنَّكَ حَجَرٌ لاَ تَضُرُّ وَلاَ تَنْفَعُ، وَلَوْلاَ أَنِّي رَأَيْتُ النَّبِيَّ ﷺ يُقَبِّلُكَ مَا قَبَّلْتُكَ » (البخاري 1597). وقال ابن أبي زيد: فيستلم الحجر الأسود بفيه إن قدر وإلا وضع يده عليه ثم وضعها على فيه من غير تقبيل (رسالة ابن أبي زيد، ص 74).',
      en: '\'Umar, a Companion, kissed the Stone and said — these are his words, not a hadith of the Prophet ﷺ: "I know you are only a stone that neither harms nor benefits; had I not seen the Prophet ﷺ kiss you, I would not kiss you" (al-Bukhārī 1597). The Tawaf follows the Prophet ﷺ: it is not the veneration of a stone. Ibn Abī Zayd: one kisses the Black Stone if one can; otherwise one places one\'s hand on it, then brings the hand to one\'s mouth without kissing it (Ibn Abī Zayd, ar-Risāla, p. 74).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-007',
    },
    points: 15,
    tags: ['hajj', 'tawaf', 'pierre-noire'],
  },
  {
    id: 'hajj-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Selon l\'école de Mālik, comment le pèlerin prie-t-il le Maghrib et le \'Ishā\' la nuit de Muzdalifa ?',
      ar: 'كيف يصلي الحاج المغرب والعشاء ليلة المزدلفة في مذهب مالك؟',
      en: 'According to the school of Mālik, how does the pilgrim pray Maghrib and \'Ishā\' on the night of Muzdalifa?',
    },
    options: [
      { id: 'a', text: { fr: 'Il attend d\'arriver à Muzdalifa et les y réunit, avec un adhān et une iqāma pour chacune', ar: 'يؤخرهما حتى يصل المزدلفة فيجمع بينهما، بأذان وإقامة لكل صلاة', en: 'He waits until he reaches Muzdalifa and joins them there, with an adhān and an iqāma for each' } },
      { id: 'b', text: { fr: 'Il prie le Maghrib à \'Arafa avant de partir', ar: 'يصلي المغرب بعرفة قبل أن يدفع', en: 'He prays Maghrib at \'Arafa before leaving' } },
      { id: 'c', text: { fr: 'Il les prie en route, chacune à son heure', ar: 'يصليهما في الطريق كل واحدة في وقتها', en: 'He prays them on the way, each at its time' } },
      { id: 'd', text: { fr: 'Il ne prie pas le \'Ishā\' cette nuit-là', ar: 'لا يصلي العشاء تلك الليلة', en: 'He does not pray \'Ishā\' that night' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'En chemin, Usāma dit au Prophète ﷺ : « La prière ! » Il répondit : « La prière est devant toi » (Al-Muwaṭṭa\' 20, 198). Mālik : « Celui qui n\'a pas d\'empêchement, ni lui ni sa monture, et qui avance au pas des gens, ne prie qu\'à Muzdalifa » ; et Ibn al-Qāsim : s\'il prie avant, il doit refaire ces prières en arrivant à Muzdalifa (al-Mudawwana, t. 1, p. 432). Arrivé, il réunit le Maghrib et le \'Ishā\' « avec l\'adhān et l\'iqāma pour chaque prière, et c\'est l\'avis de Mālik » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 373).',
      ar: 'قال أسامة للنبي ﷺ في الطريق: الصلاة، فقال: « الصَّلاَةُ أَمَامَكَ » (الموطأ 20، 198). وقال مالك: أما من لم تكن به علة ولا بدابته وهو يسير بسير الناس فلا يصلي إلا بالمزدلفة، وقال ابن القاسم: فإن صلى قبل ذلك فعليه أن يعيد إذا أتى المزدلفة (المدونة، ج 1 ص 432). فإذا وصل جمع المغرب والعشاء على ما ذكرنا من الأذان والإقامة لكل صلاة وهو قول مالك (ابن عبد البر، الكافي، ج 1 ص 373).',
      en: 'On the way, Usāma said to the Prophet ﷺ: "The prayer!" He answered: "The prayer is ahead of you" (Al-Muwaṭṭa\' 20, 198). Mālik: "Whoever has no impediment, neither he nor his mount, and moves at the pace of the people, prays only at Muzdalifa"; and Ibn al-Qāsim: if he prays before, he must repeat these prayers on reaching Muzdalifa (al-Mudawwana, vol. 1, p. 432). Once there, he joins Maghrib and \'Ishā\' "with the adhān and the iqāma for each prayer, and that is the view of Mālik" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 373).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-008',
    },
    points: 15,
    tags: ['hajj', 'muzdalifa'],
  },
  {
    id: 'hajj-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Selon l\'école de Mālik, quel est le meilleur hady, et plusieurs pèlerins peuvent-ils s\'associer pour une même bête ?',
      ar: 'ما أفضل الهدي في مذهب مالك؟ وهل يشترك الحجاج في هدي واحد؟',
      en: 'According to the school of Mālik, what is the best hady, and may several pilgrims share one animal?',
    },
    options: [
      { id: 'a', text: { fr: 'Le mouton est le meilleur, et sept peuvent s\'associer pour un chameau', ar: 'الشاة أفضل، ويشترك السبعة في البدنة', en: 'The sheep is best, and seven may share a camel' } },
      { id: 'b', text: { fr: 'Le chameau, puis la vache, puis le mouton ; chacun offre sa propre bête, sans association', ar: 'الإبل ثم البقر ثم الغنم، ولكل حاج هديه بلا اشتراك', en: 'The camel, then the cow, then the sheep; each offers his own animal, without sharing' } },
      { id: 'c', text: { fr: 'Une somme d\'argent donnée aux pauvres', ar: 'مال يتصدق به', en: 'A sum of money given to the poor' } },
      { id: 'd', text: { fr: 'La vache seulement, pour sept personnes', ar: 'البقرة وحدها عن سبعة', en: 'Only the cow, for seven people' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Abī Zayd : « Pour les hady, le chameau est le meilleur, puis la vache, puis le mouton, puis la chèvre » (Risāla d\'Ibn Abī Zayd, p. 79). Ibn \'Abd al-Barr : le hady du qārin, du mutamatti\' ou de celui qui a délaissé la lapidation est « un chameau ; s\'il n\'en trouve pas, une vache ; s\'il n\'en trouve pas, un mouton ; s\'il n\'en trouve pas, un jeûne, sans nourriture » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 403), et « les gens ne s\'associent ni dans les hady ni dans les uḍḥiya » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 404). On mange de son hady, sauf de quatre : la compensation du gibier, la fidya pour une gêne, le vœu fait aux pauvres et le hady surérogatoire qui périt avant son lieu (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 403).',
      ar: 'قال ابن أبي زيد: وأما في الهدايا فالإبل أفضل ثم البقر ثم الضأن ثم المعز (رسالة ابن أبي زيد، ص 79). وقال ابن عبد البر: والهدي على من قرن أو تمتع أو فسد حجه أو ترك الرمي أو نحو ذلك بدنة فإن لم يجد فبقرة فإن لم يجد فشاة فإن لم يجد فصيام دون إطعام (ابن عبد البر، الكافي، ج 1 ص 403)، وقال: ولا يشترك القوم في الهدايا ولا الضحايا (ابن عبد البر، الكافي، ج 1 ص 404). ويؤكل من الهدي كله واجبه وتطوعه إلا أربعة أشياء: جزاء الصيد، وفدية الأذى، ونذر المساكين، وهدي التطوع إذا عطب قبل محله (ابن عبد البر، الكافي، ج 1 ص 403).',
      en: 'Ibn Abī Zayd: "For the hady, the camel is best, then the cow, then the sheep, then the goat" (Ibn Abī Zayd, ar-Risāla, p. 79). Ibn \'Abd al-Barr: the hady of the qārin, of the mutamatti\' or of one who omitted the stoning is "a camel; if he finds none, a cow; if he finds none, a sheep; if he finds none, fasting, without feeding" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 403), and "people do not share in hady animals nor in uḍḥiya animals" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 404). One eats from one\'s hady, except from four: the compensation for game, the fidya for an ailment, a vow made to the poor, and a voluntary hady that perishes before reaching its place (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 403).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-009',
    },
    points: 15,
    tags: ['hajj', 'hady', 'sacrifice'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'hajj-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Le pèlerin qui fait le Tamattu\' (la \'Umra, puis le Hajj la même saison) ne trouve pas de bête à sacrifier. Que doit-il faire ?',
      ar: 'المتمتع الذي لم يجد هديا، ماذا يفعل؟',
      en: 'The pilgrim performing Tamattu\' (\'Umra, then Hajj in the same season) cannot find an animal to sacrifice. What must he do?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien, il est dispensé', ar: 'لا شيء عليه', en: 'Nothing, he is exempt' } },
      { id: 'b', text: { fr: 'Donner la valeur de la bête en argent', ar: 'يتصدق بقيمة الهدي نقدا', en: 'Give the value of the animal in money' } },
      { id: 'c', text: { fr: 'Refaire sa \'Umra', ar: 'يعيد عمرته', en: 'Repeat his \'Umra' } },
      { id: 'd', text: { fr: 'Jeûner trois jours pendant le Hajj, et sept après son retour de Minā', ar: 'يصوم ثلاثة أيام في الحج، وسبعة إذا رجع من منى', en: 'Fast three days during Hajj, and seven after returning from Minā' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Quiconque a joui d\'une vie normale après avoir fait l\'Umra en attendant le pèlerinage, doit faire un sacrifice qui lui soit facile. S\'il n\'a pas les moyens qu\'il jeûne trois jours pendant le pèlerinage et sept jours une fois rentré chez lui » [Al-Baqara : 196]. Ibn Abī Zayd : les trois jours se jeûnent depuis son entrée en iḥrām jusqu\'au jour de \'Arafa ; s\'il les a manqués, il les jeûne les jours de Minā (Risāla d\'Ibn Abī Zayd, p. 77). Le « retour », selon Mālik, est le retour de Minā, qu\'il reste à La Mecque ou non ; et il ne peut pas nourrir des pauvres à la place : « il n\'y a pas de nourriture dans ces sangs ; c\'est un hady ou un jeûne » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 383).',
      ar: '﴿ فَمَنْ تَمَتَّعَ بِالْعُمْرَةِ إِلَى الْحَجِّ فَمَا اسْتَيْسَرَ مِنَ الْهَدْيِ ۚ فَمَنْ لَمْ يَجِدْ فَصِيَامُ ثَلَاثَةِ أَيَّامٍ فِي الْحَجِّ وَسَبْعَةٍ إِذَا رَجَعْتُمْ ﴾ [البقرة: 196]. وقال ابن أبي زيد: فإن لم يجد هديا فصيام ثلاثة أيام في الحج يعني من وقت يحرم إلى يوم عرفة فإن فاته ذلك صام أيام منى وسبعة إذا رجع (رسالة ابن أبي زيد، ص 77). ومعنى الرجوع عند مالك: من منى، أقام بمكة أو لا، ولا إطعام في شيء من هذه الدماء وإنما هو هدي أو صيام (ابن عبد البر، الكافي، ج 1 ص 383).',
      en: '"Whoever performs \'umrah [during the Hajj months] followed by Hajj [offers] what can be obtained with ease of sacrificial animals. And whoever cannot find [or afford such an animal] - then a fast of three days during Hajj and of seven when you have returned [home]" [Al-Baqara : 196]. Ibn Abī Zayd: the three days are fasted from his entry into iḥrām until the day of \'Arafa; if he missed them, he fasts them on the days of Minā (Ibn Abī Zayd, ar-Risāla, p. 77). The "return", according to Mālik, is the return from Minā, whether he stays in Mecca or not; and he may not feed the poor instead: "there is no feeding in these blood-sacrifices; it is a hady or a fast" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 383).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-009',
    },
    points: 20,
    tags: ['hajj', 'tamattu', 'types'],
  },
  {
    id: 'hajj-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'À al-Ḥudaybiya, empêchés d\'atteindre la Maison, que firent le Prophète ﷺ et ses Compagnons pour sortir de l\'Ihram ?',
      ar: 'لما أُحصر النبي ﷺ وأصحابه بالحديبية، كيف تحللوا من الإحرام؟',
      en: 'At al-Ḥudaybiya, prevented from reaching the House, what did the Prophet ﷺ and his Companions do to leave Ihram?',
    },
    options: [
      { id: 'a', text: { fr: 'Ils sacrifièrent leurs bêtes et se rasèrent là où ils étaient retenus', ar: 'نحروا هديهم وحلقوا حيث أُحصروا', en: 'They sacrificed their animals and shaved where they were held back' } },
      { id: 'b', text: { fr: 'Ils restèrent en Ihram jusqu\'à l\'année suivante', ar: 'بقوا محرمين إلى العام القابل', en: 'They remained in Ihram until the next year' } },
      { id: 'c', text: { fr: 'Ils firent le Tawaf autour de leur campement', ar: 'طافوا حول معسكرهم', en: 'They made Tawaf around their camp' } },
      { id: 'd', text: { fr: 'Ils jeûnèrent dix jours', ar: 'صاموا عشرة أيام', en: 'They fasted ten days' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le traité conclu, le Prophète ﷺ dit : « Levez-vous, sacrifiez, puis rasez-vous » ; sur le conseil d\'Umm Salama, il sortit, sacrifia et se fit raser, et tous l\'imitèrent (al-Bukhārī 2731). Mālik : « Celui qui est empêché par un ennemi sort de l\'iḥrām à l\'endroit où il a été retenu, même hors du territoire sacré, et il se rase ou se raccourcit les cheveux » (al-Mudawwana, t. 1, p. 397). Selon lui, il ne doit pas de hady, sauf s\'il en a conduit un : il le sacrifie alors (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 400), comme les Compagnons à al-Ḥudaybiya.',
      ar: 'قال النبي ﷺ لأصحابه: « قُومُوا فَانْحَرُوا، ثُمَّ احْلِقُوا » (البخاري 2731). وقال مالك: والمحصور بعدو يحل بموضعه الذي حصر فيه وإن كان في غير الحرم ويحلق أو يقصر (المدونة، ج 1 ص 397)، ولا هدي عنده على من حصره العدو إلا أن يكون ساقه فينحره (ابن عبد البر، الكافي، ج 1 ص 400).',
      en: 'Once the treaty was concluded, the Prophet ﷺ said: "Get up, sacrifice, then shave"; on Umm Salama\'s advice he went out, sacrificed and had his head shaved, and they all followed him (al-Bukhārī 2731). Mālik: "Whoever is held back by an enemy leaves iḥrām at the place where he was held back, even outside the sacred territory, and he shaves or shortens his hair" (al-Mudawwana, vol. 1, p. 397). In his view he owes no hady, unless he had driven one: then he sacrifices it (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 400), as the Companions did at al-Ḥudaybiya.',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-013',
    },
    points: 20,
    tags: ['hajj', 'ihsar', 'hudaybiya'],
  },
  {
    id: 'hajj-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Que vaut une prière dans la mosquée du Prophète ﷺ à Médine ?',
      ar: 'ما فضل الصلاة في مسجد النبي ﷺ بالمدينة؟',
      en: 'What is a prayer in the Prophet\'s ﷺ mosque in Medina worth?',
    },
    options: [
      { id: 'a', text: { fr: 'Autant qu\'une \'Umra', ar: 'تعدل عمرة', en: 'As much as an \'Umra' } },
      { id: 'b', text: { fr: 'Elle vaut mieux que mille prières ailleurs, sauf la Mosquée sacrée', ar: 'خير من ألف صلاة فيما سواه إلا المسجد الحرام', en: 'It is better than a thousand prayers elsewhere, except the Sacred Mosque' } },
      { id: 'c', text: { fr: 'Elle remplace le Hajj', ar: 'تقوم مقام الحج', en: 'It replaces Hajj' } },
      { id: 'd', text: { fr: 'Elle vaut cent mille prières', ar: 'تعدل مائة ألف صلاة', en: 'It is worth a hundred thousand prayers' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Une prière dans ma mosquée que voici vaut mieux que mille prières ailleurs, sauf la Mosquée sacrée » (al-Bukhārī 1190). Ibn Abī Zayd : il n\'y a pas de divergence là-dessus ; puis il précise : « Tout cela concerne les prières obligatoires ; quant aux surérogatoires, elles sont meilleures à la maison » (Risāla d\'Ibn Abī Zayd, p. 149).',
      ar: 'قال النبي ﷺ: « صَلاَةٌ فِي مَسْجِدِي هَذَا خَيْرٌ مِنْ أَلْفِ صَلاَةٍ فِيمَا سِوَاهُ إِلاَّ الْمَسْجِدَ الْحَرَامَ » (البخاري 1190). وقال ابن أبي زيد: ولم يختلف أن الصلاة في مسجد الرسول ﷺ أفضل من ألف صلاة فيما سواه وسوى المسجد الحرام من المساجد، ثم قال: وهذا كله في الفرائض وأما النوافل ففي البيوت أفضل (رسالة ابن أبي زيد، ص 149).',
      en: '"A prayer in this mosque of mine is better than a thousand prayers elsewhere, except the Sacred Mosque" (al-Bukhārī 1190). Ibn Abī Zayd: there is no disagreement about this; then he specifies: "All of this concerns the obligatory prayers; as for the voluntary ones, they are better at home" (Ibn Abī Zayd, ar-Risāla, p. 149).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-015',
    },
    points: 20,
    tags: ['hajj', 'medine', 'mosquee-du-prophete'],
  },
  {
    id: 'hajj-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Celui qui veut sacrifier à l\'Aïd al-Aḍḥā voit le croissant de Dhul-Ḥijja. Selon l\'école de Mālik, que lui est-il demandé pour ses cheveux et ses ongles ?',
      ar: 'من أراد أن يضحي فرأى هلال ذي الحجة، فما حكم أخذه من شعره وأظفاره في مذهب مالك؟',
      en: 'Someone who intends to sacrifice at \'Eid al-Aḍḥā sees the crescent of Dhul-Ḥijja. According to the school of Mālik, what applies to his hair and nails?',
    },
    options: [
      { id: 'a', text: { fr: 'Il doit les couper avant l\'Aïd', ar: 'يجب عليه أن يأخذ منها قبل العيد', en: 'He must cut them before \'Eid' } },
      { id: 'b', text: { fr: 'Il lui est interdit d\'y toucher, et son sacrifice est annulé s\'il le fait', ar: 'يحرم عليه ذلك وتبطل أضحيته إن فعل', en: 'He is forbidden to touch them, and his sacrifice is void if he does' } },
      { id: 'c', text: { fr: 'Il lui est recommandé de ne pas y toucher jusqu\'à son sacrifice, sans que ce soit interdit', ar: 'يستحب له أن يمسك عنها حتى يضحي، ولا يحرم عليه ذلك', en: 'It is recommended that he leave them until he sacrifices, without it being forbidden' } },
      { id: 'd', text: { fr: 'Il doit jeûner les dix jours', ar: 'يجب عليه صيام العشر', en: 'He must fast the ten days' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quand vous voyez le croissant de Dhul-Ḥijja et que l\'un de vous veut sacrifier, qu\'il s\'abstienne de toucher à ses cheveux et à ses ongles » (Muslim 1977). Al-Bājī rapporte de deux maîtres malikites « qu\'il est recommandé à celui qui veut sacrifier, quand il voit le croissant de Dhul-Ḥijja, de ne pas couper ses cheveux ni tailler ses ongles jusqu\'à ce qu\'il sacrifie ; et ils dirent : cela ne lui est pas interdit » (al-Bājī, al-Muntaqā, t. 3, p. 90). On sacrifie après la prière de l\'Aïd et après le sacrifice de l\'imam (Risāla d\'Ibn Abī Zayd, p. 79).',
      ar: 'قال النبي ﷺ: « إِذَا رَأَيْتُمْ هِلاَلَ ذِي الْحِجَّةِ وَأَرَادَ أَحَدُكُمْ أَنْ يُضَحِّيَ فَلْيُمْسِكْ عَنْ شَعْرِهِ وَأَظْفَارِهِ » (مسلم 1977). ونقل الباجي عن شيخين من المالكية: أنه يستحب لمن أراد أن يضحي إذا رأى هلال ذي الحجة أن لا يقص من شعره ولا يقلم أظفاره حتى يضحي قالا: ولا يحرم ذلك عليه (الباجي، المنتقى، ج 3 ص 90). والذبح بعد الصلاة وبعد ذبح الإمام (رسالة ابن أبي زيد، ص 79).',
      en: '"When you see the crescent of Dhul-Ḥijja and one of you wants to sacrifice, let him refrain from his hair and his nails" (Muslim 1977). Al-Bājī reports from two Mālikī masters "that it is recommended for one who wants to sacrifice, when he sees the crescent of Dhul-Ḥijja, not to cut his hair or trim his nails until he sacrifices; and they said: it is not forbidden to him" (al-Bājī, al-Muntaqā, vol. 3, p. 90). The sacrifice comes after the \'Eid prayer and after the imam\'s sacrifice (Ibn Abī Zayd, ar-Risāla, p. 79).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-016',
    },
    points: 20,
    tags: ['hajj', 'dix-jours', 'udhiya'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizHajj: Quiz = {
  id: 'quiz-hajj-oumra',
  type: 'module',
  courseSlug: 'fiqh-hajj',
  title: {
    fr: 'Quiz : Le Pèlerinage (Hajj et \'Umra)',
    ar: 'اختبار: الحج والعمرة',
    en: 'Quiz: Pilgrimage (Hajj and \'Umra)',
  },
  description: {
    fr: 'Testez vos connaissances sur le Hajj et la \'Umra : Miqat et Ihram, piliers, Tawaf et Sa\'i, \'Arafa et Muzdalifa, hady et uḍḥiya, compensations, visite de Médine et dix jours de Dhul-Ḥijja.',
    ar: 'اختبر معلوماتك عن الحج والعمرة: المواقيت والإحرام والأركان والطواف والسعي وعرفة والمزدلفة والهدي والأضحية والفدية وزيارة المدينة وعشر ذي الحجة.',
    en: 'Test your knowledge of Hajj and \'Umra: Miqat and Ihram, pillars, Tawaf and Sa\'i, \'Arafa and Muzdalifa, hady and uḍḥiya, compensations, the visit to Medina and the ten days of Dhul-Ḥijja.',
  },
  instructions: {
    fr: 'Chaque explication cite sa preuve : le Coran, un hadith authentique avec son numéro, Al-Muwaṭṭa\' de Mālik, ou un livre malikite avec tome et page.',
    ar: 'كل شرح يذكر دليله: القرآن، أو حديثا صحيحا برقمه، أو موطأ مالك، أو كتابا مالكيا بجزئه وصفحته.',
    en: 'Each explanation gives its proof: the Quran, an authentic hadith with its number, Mālik\'s Al-Muwaṭṭa\', or a Mālikī book with volume and page.',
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
  createdAt: '2026-01-30',
  updatedAt: '2026-12-12',
};

export default quizHajj;
