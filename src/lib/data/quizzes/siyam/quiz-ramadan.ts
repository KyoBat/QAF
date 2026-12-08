/**
 * Quiz du Jeûne (Siyam)
 *
 * Ce quiz porte sur les dix leçons du cours vérifié (fiqh-siyam) : définition et
 * but du jeûne, conditions, piliers, annulatifs, actes permis, dispenses et
 * rattrapage, expiation et fidya, jeûnes surérogatoires, Laylat al-Qadr et
 * i'tikāf, zakat al-fitr et Aïd. Chaque explication cite sa preuve : Coran,
 * hadith authentique numéroté ou Al-Muwaṭṭa' de Mālik.
 *
 * Niveau : Débutant
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'siyam-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'D\'après le verset qui prescrit le jeûne, quel en est le but ?',
      ar: 'ما الغاية من الصيام بحسب الآية التي فرضته؟',
      en: 'According to the verse that prescribes fasting, what is its purpose?',
    },
    options: [
      { id: 'a', text: { fr: 'Atteindre la piété', ar: 'التقوى', en: 'To become righteous' } },
      { id: 'b', text: { fr: 'Perdre du poids', ar: 'إنقاص الوزن', en: 'To lose weight' } },
      { id: 'c', text: { fr: 'Imiter les peuples voisins', ar: 'التشبه بالأمم المجاورة', en: 'To imitate neighbouring peoples' } },
      { id: 'd', text: { fr: 'Économiser la nourriture', ar: 'توفير الطعام', en: 'To save food' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Ô les croyants ! On vous a prescrit as-Siyâm comme on l\'a prescrit à ceux d\'avant vous, ainsi atteindrez-vous la piété » [Al-Baqara : 183].',
      ar: '﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ ﴾ [البقرة: 183].',
      en: '"O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous" [Al-Baqara : 183].',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['siyam', 'definition', 'taqwa'],
  },
  {
    id: 'siyam-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'À partir de quand le jeûneur doit-il cesser de manger ?',
      ar: 'متى يجب على الصائم أن يمسك عن الأكل؟',
      en: 'From when must the fasting person stop eating?',
    },
    options: [
      { id: 'a', text: { fr: 'Dès minuit', ar: 'من منتصف الليل', en: 'From midnight' } },
      { id: 'b', text: { fr: 'Quand le fil blanc de l\'aube se distingue du fil noir de la nuit', ar: 'إذا تبيّن الخيط الأبيض من الخيط الأسود من الفجر', en: 'When the white thread of dawn becomes distinct from the black thread' } },
      { id: 'c', text: { fr: 'Au lever du soleil', ar: 'عند طلوع الشمس', en: 'At sunrise' } },
      { id: 'd', text: { fr: 'Dès la première lueur verticale, la « fausse aube »', ar: 'عند أول بياض مستطيل، وهو الفجر الكاذب', en: 'At the first vertical glow, the "false dawn"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Mangez et buvez jusqu\'à ce que se distingue, pour vous, le fil blanc de l\'aube du fil noir de la nuit. Puis accomplissez le jeûne jusqu\'à la nuit » [Al-Baqara : 187]. La lueur verticale, « la colonne de l\'aube », ne compte pas ; c\'est la lumière qui se répand à l\'horizon (Muslim 1094).',
      ar: '﴿ وَكُلُوا وَاشْرَبُوا حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ ۖ ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ ﴾ [البقرة: 187]. والبياض المستطيل، « عمود الصبح »، لا عبرة به، وإنما الفجر الذي يستطير في الأفق (مسلم 1094).',
      en: '"And eat and drink until the white thread of dawn becomes distinct to you from the black thread [of night]. Then complete the fast until the sunset" [Al-Baqara : 187]. The vertical glow, "the pillar of dawn", does not count; it is the light that spreads across the horizon (Muslim 1094).',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-003',
    },
    points: 10,
    tags: ['siyam', 'fajr', 'horaires'],
  },
  {
    id: 'siyam-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Celui que l\'aube surprend en état de janâba (impureté majeure) a perdu son jeûne de ce jour.',
      ar: 'من أدركه الفجر وهو جنب فقد فسد صومه ذلك اليوم.',
      en: 'Whoever is overtaken by dawn in a state of janāba (major impurity) has lost that day\'s fast.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: false,
    explanation: {
      fr: 'Faux. Le Prophète ﷺ était parfois surpris par l\'aube en état de janâba ; il faisait le ghusl et jeûnait (al-Bukhārī 1925).',
      ar: 'خطأ: « كَانَ يُدْرِكُهُ الْفَجْرُ وَهُوَ جُنُبٌ مِنْ أَهْلِهِ، ثُمَّ يَغْتَسِلُ وَيَصُومُ » (البخاري 1925).',
      en: 'False. Dawn would sometimes overtake the Prophet ﷺ in a state of janāba; he would take the ghusl and fast (al-Bukhārī 1925).',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-003',
    },
    points: 10,
    tags: ['siyam', 'janaba'],
  },
  {
    id: 'siyam-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Un jeûneur mange par oubli, puis s\'en souvient. Que doit-il faire ?',
      ar: 'أكل صائم ناسيا ثم تذكّر. فماذا يفعل؟',
      en: 'A fasting person eats out of forgetfulness, then remembers. What should he do?',
    },
    options: [
      { id: 'a', text: { fr: 'Il cesse de jeûner, sa journée est perdue', ar: 'يترك الصوم لأن يومه فسد', en: 'He stops fasting: his day is lost' } },
      { id: 'b', text: { fr: 'Il doit une expiation de soixante pauvres', ar: 'عليه كفارة إطعام ستين مسكينا', en: 'He owes an expiation of sixty poor people' } },
      { id: 'c', text: { fr: 'Il poursuit son jeûne : c\'est Allah qui l\'a nourri et abreuvé', ar: 'يُتمّ صومه، فإنما أطعمه الله وسقاه', en: 'He completes his fast: it is Allah who fed him and gave him drink' } },
      { id: 'd', text: { fr: 'Il vomit ce qu\'il a mangé', ar: 'يتقيأ ما أكل', en: 'He vomits what he ate' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Si l\'un de vous oublie, mange et boit, qu\'il achève son jeûne, car c\'est Allah qui l\'a nourri et abreuvé » (al-Bukhārī 1933, Muslim 1155). Mālik demande de rattraper ce jour s\'il s\'agit d\'un jeûne obligatoire (Al-Muwaṭṭa\' 18, 49).',
      ar: 'قال النبي ﷺ: « فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ » (البخاري 1933، مسلم 1155)، ويقضي عند مالك إن كان الصوم واجبا (الموطأ 18، 49).',
      en: '"If one of you forgets and eats or drinks, let him complete his fast, for it is Allah who fed him and gave him drink" (al-Bukhārī 1933, Muslim 1155). Mālik asks him to make up that day if the fast was obligatory (Al-Muwaṭṭa\' 18, 49).',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-004',
    },
    points: 10,
    tags: ['siyam', 'oubli', 'annulatifs'],
  },
  {
    id: 'siyam-q005',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Le voyageur est obligé de rompre son jeûne de Ramadan.',
      ar: 'يجب على المسافر أن يفطر في رمضان.',
      en: 'The traveller is obliged to break his Ramadan fast.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: false,
    explanation: {
      fr: 'Faux. Il a le choix : « Si tu veux, jeûne, et si tu veux, romps le jeûne » (Muslim 1121 ; Al-Muwaṭṭa\' 18, 26). S\'il rompt, il rattrape un nombre égal d\'autres jours [Al-Baqara : 185].',
      ar: 'خطأ، فهو مخيّر: « إِنْ شِئْتَ فَصُمْ وَإِنْ شِئْتَ فَأَفْطِرْ » (مسلم 1121؛ الموطأ 18، 26)، فإن أفطر قضى عدة من أيام أخر [البقرة: 185].',
      en: 'False. He has the choice: "If you wish, fast, and if you wish, break the fast" (Muslim 1121; Al-Muwaṭṭa\' 18, 26). If he breaks it, he makes up the same number of other days [Al-Baqara : 185].',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-006',
    },
    points: 10,
    tags: ['siyam', 'voyage', 'dispenses'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'siyam-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que rapporte \'Ā\'isha sur le baiser du Prophète ﷺ à son épouse pendant le jeûne ?',
      ar: 'ماذا روت عائشة عن تقبيل النبي ﷺ وهو صائم؟',
      en: 'What does \'Ā\'isha report about the Prophet ﷺ kissing while fasting?',
    },
    options: [
      { id: 'a', text: { fr: 'Il ne l\'a jamais fait pendant Ramadan', ar: 'لم يفعله قط في رمضان', en: 'He never did so during Ramadan' } },
      { id: 'b', text: { fr: 'Il le faisait, puis rattrapait la journée', ar: 'كان يفعله ثم يقضي ذلك اليوم', en: 'He did so, then made up the day' } },
      { id: 'c', text: { fr: 'Il l\'interdisait à tous les jeûneurs', ar: 'كان ينهى عنه كل صائم', en: 'He forbade it to every fasting person' } },
      { id: 'd', text: { fr: 'Il embrassait et avait des contacts en jeûnant, et il était le plus maître de son désir', ar: 'كان يقبّل ويباشر وهو صائم، وكان أملككم لإربه', en: 'He kissed and embraced while fasting, and he was the most in control of his desire' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Il embrassait et avait des contacts en jeûnant, et il était le plus maître de son désir » (al-Bukhārī 1927). Ibn \'Abbās le permettait au vieillard et le déconseillait au jeune (Al-Muwaṭṭa\' 18, 21).',
      ar: 'قالت عائشة: « كَانَ النَّبِيُّ ﷺ يُقَبِّلُ وَيُبَاشِرُ، وَهُوَ صَائِمٌ، وَكَانَ أَمْلَكَكُمْ لإِرْبِهِ » (البخاري 1927)، وأرخص فيها ابن عباس للشيخ وكرهها للشاب (الموطأ 18، 21).',
      en: '"He used to kiss and embrace while fasting, and he was the most in control of his desire among you" (al-Bukhārī 1927). Ibn \'Abbās allowed it for the old man and disliked it for the young (Al-Muwaṭṭa\' 18, 21).',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-005',
    },
    points: 15,
    tags: ['siyam', 'epoux', 'permis'],
  },
  {
    id: 'siyam-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Un homme vint dire qu\'il avait eu un rapport avec sa femme un jour de Ramadan. Quelle expiation le Prophète ﷺ lui proposa-t-il ?',
      ar: 'جاء رجل فأخبر أنه وقع على امرأته في نهار رمضان. فما الكفارة التي عرضها عليه النبي ﷺ؟',
      en: 'A man came and said he had relations with his wife during a day of Ramadan. What expiation did the Prophet ﷺ put to him?',
    },
    options: [
      { id: 'a', text: { fr: 'Un mudd de nourriture pour ce jour', ar: 'مدّ من طعام عن ذلك اليوم', en: 'One mudd of food for that day' } },
      { id: 'b', text: { fr: 'Affranchir un esclave, sinon jeûner deux mois consécutifs, sinon nourrir soixante pauvres', ar: 'عتق رقبة، فإن لم يجد فصيام شهرين متتابعين، فإن لم يستطع فإطعام ستين مسكينا', en: 'Freeing a slave, otherwise fasting two consecutive months, otherwise feeding sixty poor people' } },
      { id: 'c', text: { fr: 'Rattraper le jour seulement', ar: 'قضاء ذلك اليوم فقط', en: 'Only making up the day' } },
      { id: 'd', text: { fr: 'Jeûner trois jours', ar: 'صيام ثلاثة أيام', en: 'Fasting three days' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Prophète ﷺ lui demanda : « Trouves-tu un esclave à affranchir ? », puis « Peux-tu jeûner deux mois consécutifs ? », puis « Trouves-tu de quoi nourrir soixante pauvres ? » (al-Bukhārī 1936, Muslim 1111). Dans le hadith rapporté par Mālik, les trois sont reliées par « ou » (Al-Muwaṭṭa\' 18, 30).',
      ar: 'قال له النبي ﷺ: « هَلْ تَجِدُ رَقَبَةً تُعْتِقُهَا »، ثم: « فَهَلْ تَسْتَطِيعُ أَنْ تَصُومَ شَهْرَيْنِ مُتَتَابِعَيْنِ »، ثم: « فَهَلْ تَجِدُ إِطْعَامَ سِتِّينَ مِسْكِينًا » (البخاري 1936، مسلم 1111)، وفي حديث مالك جاءت الثلاث بـ« أو » (الموطأ 18، 30).',
      en: 'The Prophet ﷺ asked him: "Can you find a slave to free?", then "Can you fast two consecutive months?", then "Can you find food for sixty poor people?" (al-Bukhārī 1936, Muslim 1111). In the hadith reported by Mālik, the three are joined by "or" (Al-Muwaṭṭa\' 18, 30).',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-007',
    },
    points: 15,
    tags: ['siyam', 'kaffara'],
  },
  {
    id: 'siyam-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelqu\'un pouvait rattraper ses jours de Ramadan mais a laissé arriver le Ramadan suivant. Que dit al-Qāsim ibn Muḥammad, rapporté par Mālik ?',
      ar: 'كان قادرا على قضاء أيام رمضان فتركها حتى دخل رمضان التالي. فما قال القاسم بن محمد فيما رواه مالك؟',
      en: 'Someone could have made up his Ramadan days but let the next Ramadan arrive. What does al-Qāsim ibn Muḥammad say, as reported by Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Il rattrape, et nourrit en plus un pauvre d\'un mudd par jour', ar: 'يقضي، ويطعم مع ذلك مكان كل يوم مسكينا مدّا', en: 'He makes up the days, and also feeds a poor person one mudd per day' } },
      { id: 'b', text: { fr: 'Il n\'a plus rien à faire', ar: 'لا شيء عليه', en: 'He no longer owes anything' } },
      { id: 'c', text: { fr: 'Il paie la fidya sans rattraper', ar: 'يفدي ولا يقضي', en: 'He pays the fidya without making up the days' } },
      { id: 'd', text: { fr: 'Il doit l\'expiation de soixante pauvres pour chaque jour', ar: 'عليه عن كل يوم كفارة ستين مسكينا', en: 'He owes the expiation of sixty poor people for each day' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Al-Qāsim ibn Muḥammad : celui qui n\'a pas rattrapé avant le Ramadan suivant, alors qu\'il pouvait jeûner, nourrit un pauvre d\'un mudd pour chaque jour, et le rattrapage reste dû (Al-Muwaṭṭa\' 18, 54). \'Ā\'isha, elle, rattrapait parfois ses jours jusqu\'en Sha\'bān (al-Bukhārī 1950).',
      ar: 'قال القاسم بن محمد: من كان عليه قضاء رمضان فلم يقضه وهو قوي على صيامه حتى جاء رمضان آخر أطعم مكان كل يوم مسكينا مدّا وعليه القضاء (الموطأ 18، 54). وكانت عائشة تقول: « فَمَا أَسْتَطِيعُ أَنْ أَقْضِيَ إِلاَّ فِي شَعْبَانَ » (البخاري 1950).',
      en: 'Al-Qāsim ibn Muḥammad: whoever did not make up his days before the next Ramadan, while able to fast, feeds a poor person one mudd for each day, and still owes the make-up (Al-Muwaṭṭa\' 18, 54). \'Ā\'isha would sometimes make up her days as late as Sha\'bān (al-Bukhārī 1950).',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-006',
    },
    points: 15,
    tags: ['siyam', 'qada', 'fidya'],
  },
  {
    id: 'siyam-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Où le Prophète ﷺ a-t-il demandé de chercher Laylat al-Qadr ?',
      ar: 'أين أمر النبي ﷺ بتحرّي ليلة القدر؟',
      en: 'Where did the Prophet ﷺ tell us to seek Laylat al-Qadr?',
    },
    options: [
      { id: 'a', text: { fr: 'Uniquement la nuit du 27', ar: 'ليلة السابع والعشرين وحدها', en: 'Only on the night of the 27th' } },
      { id: 'b', text: { fr: 'La première nuit de Ramadan', ar: 'أول ليلة من رمضان', en: 'The first night of Ramadan' } },
      { id: 'c', text: { fr: 'La nuit du milieu de Sha\'bān', ar: 'ليلة النصف من شعبان', en: 'The night of mid-Sha\'bān' } },
      { id: 'd', text: { fr: 'Dans les nuits impaires des dix dernières nuits de Ramadan', ar: 'في الوتر من العشر الأواخر من رمضان', en: 'In the odd nights of the last ten nights of Ramadan' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Cherchez Laylat al-Qadr dans les nuits impaires des dix dernières de Ramadan » (al-Bukhārī 2017). Sa date précise a été levée (al-Bukhārī 2023) : se limiter au 27 fait manquer les autres nuits.',
      ar: 'قال النبي ﷺ: « تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الأَوَاخِرِ مِنْ رَمَضَانَ » (البخاري 2017)، وقد رُفع تعيينها (البخاري 2023).',
      en: '"Seek Laylat al-Qadr in the odd nights of the last ten of Ramadan" (al-Bukhārī 2017). Its exact date was taken away (al-Bukhārī 2023): limiting oneself to the 27th misses the other nights.',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-009',
    },
    points: 15,
    tags: ['siyam', 'laylat-al-qadr'],
  },
  {
    id: 'siyam-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que dit le Prophète ﷺ du jeûne du jour de \'Arafa, pour celui qui n\'est pas en pèlerinage ?',
      ar: 'ماذا قال النبي ﷺ في صيام يوم عرفة لغير الحاج؟',
      en: 'What did the Prophet ﷺ say about fasting the day of \'Arafa, for one who is not on pilgrimage?',
    },
    options: [
      { id: 'a', text: { fr: 'Il est interdit', ar: 'هو محرّم', en: 'It is forbidden' } },
      { id: 'b', text: { fr: 'Il expie l\'année passée et l\'année suivante', ar: 'يكفّر السنة التي قبله والسنة التي بعده', en: 'It expiates the past year and the coming year' } },
      { id: 'c', text: { fr: 'Il vaut un mois de jeûne', ar: 'يعدل صيام شهر', en: 'It equals a month of fasting' } },
      { id: 'd', text: { fr: 'Il n\'a aucun mérite particulier', ar: 'لا فضل له', en: 'It has no particular merit' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le jeûne du jour de \'Arafa, j\'espère d\'Allah qu\'il expie l\'année qui le précède et l\'année qui le suit ; et le jeûne de \'Āshūrā\', qu\'il expie l\'année qui le précède » (Muslim 1162). Le pèlerin, lui, ne jeûne pas ce jour-là : le Prophète ﷺ but devant les gens à \'Arafa (al-Bukhārī 1988).',
      ar: 'قال النبي ﷺ: « صِيَامُ يَوْمِ عَرَفَةَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ وَالسَّنَةَ الَّتِي بَعْدَهُ » (مسلم 1162)، وأما الحاج فقد شرب النبي ﷺ بعرفة والناس ينظرون (البخاري 1988).',
      en: '"Fasting the day of \'Arafa, I hope from Allah that it expiates the year before it and the year after it; and fasting \'Āshūrā\', that it expiates the year before it" (Muslim 1162). The pilgrim does not fast that day: the Prophet ﷺ drank in front of the people at \'Arafa (al-Bukhārī 1988).',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-008',
    },
    points: 15,
    tags: ['siyam', 'arafa', 'achoura'],
  },
  {
    id: 'siyam-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelle quantité de zakat al-fitr faut-il donner par personne ?',
      ar: 'كم مقدار زكاة الفطر عن كل شخص؟',
      en: 'How much zakat al-fitr must be given per person?',
    },
    options: [
      { id: 'a', text: { fr: 'Un mudd', ar: 'مدّ واحد', en: 'One mudd' } },
      { id: 'b', text: { fr: 'Le prix d\'un repas au restaurant', ar: 'ثمن وجبة في مطعم', en: 'The price of a restaurant meal' } },
      { id: 'c', text: { fr: 'Un ṣā\' de nourriture (dattes, orge…), au ṣā\' du Prophète ﷺ', ar: 'صاع من طعام (تمر، شعير...) بصاع النبي ﷺ', en: 'One ṣā\' of food (dates, barley…), by the ṣā\' of the Prophet ﷺ' } },
      { id: 'd', text: { fr: 'Un dixième de ce que l\'on possède', ar: 'عُشر ما يملك', en: 'A tenth of what one owns' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn \'Umar : « Le Messager d\'Allah ﷺ a prescrit la zakat al-fitr : un ṣā\' de dattes ou un ṣā\' d\'orge », pour chaque musulman, homme ou femme, libre ou esclave, petit ou grand (al-Bukhārī 1503, Muslim 984). Elle est ordonnée avant que les gens ne sortent pour la prière (al-Bukhārī 1509).',
      ar: 'قال ابن عمر: « فَرَضَ رَسُولُ اللَّهِ ﷺ زَكَاةَ الْفِطْرِ صَاعًا مِنْ تَمْرٍ، أَوْ صَاعًا مِنْ شَعِيرٍ » (البخاري 1503، مسلم 984)، وأمر بها « قَبْلَ خُرُوجِ النَّاسِ إِلَى الصَّلاَةِ » (البخاري 1509).',
      en: 'Ibn \'Umar: "The Messenger of Allah ﷺ prescribed zakat al-fitr: one ṣā\' of dates or one ṣā\' of barley", for every Muslim, male or female, free or slave, young or old (al-Bukhārī 1503, Muslim 984). It is to be given before the people go out to the prayer (al-Bukhārī 1509).',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-010',
    },
    points: 15,
    tags: ['siyam', 'zakat-al-fitr'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'siyam-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'La femme enceinte a rompu son jeûne par crainte pour son enfant. Que demandent les savants que cite Mālik ?',
      ar: 'أفطرت الحامل خوفا على ولدها. فماذا يرى أهل العلم الذين ذكرهم مالك؟',
      en: 'A pregnant woman broke her fast out of fear for her child. What do the scholars cited by Mālik require?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien : elle est dispensée pour toujours', ar: 'لا شيء عليها، فهي معفاة أبدا', en: 'Nothing: she is exempt forever' } },
      { id: 'b', text: { fr: 'L\'expiation de soixante pauvres', ar: 'كفارة إطعام ستين مسكينا', en: 'The expiation of sixty poor people' } },
      { id: 'c', text: { fr: 'La fidya seulement, sans rattrapage', ar: 'الفدية وحدها دون قضاء', en: 'Only the fidya, without making up' } },
      { id: 'd', text: { fr: 'Le rattrapage, sa grossesse étant traitée comme une maladie', ar: 'القضاء، ويرون الحمل مرضا من الأمراض', en: 'Making up the days, her pregnancy being treated as an illness' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Mālik : « les gens de science lui demandent le rattrapage » ; ils considèrent la grossesse comme une maladie parmi les maladies (Al-Muwaṭṭa\' 18, 53). Elle rattrape donc ses jours après la naissance.',
      ar: 'قال مالك: « وَأَهْلُ الْعِلْمِ يَرَوْنَ عَلَيْهَا الْقَضَاءَ »، ويرون الحمل مرضا من الأمراض (الموطأ 18، 53).',
      en: 'Mālik: "the people of knowledge require her to make up the days"; they regard pregnancy as one illness among others (Al-Muwaṭṭa\' 18, 53). She therefore makes up her days after giving birth.',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-006',
    },
    points: 20,
    tags: ['siyam', 'femme-enceinte', 'malikite'],
  },
  {
    id: 'siyam-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Que dit l\'imam Mālik de la fidya du vieillard devenu trop âgé pour jeûner ?',
      ar: 'ما قول الإمام مالك في فدية الشيخ الذي كبر عن الصيام؟',
      en: 'What does Imam Mālik say about the fidya of the old man who has become too old to fast?',
    },
    options: [
      { id: 'a', text: { fr: 'Il ne la juge pas obligatoire, mais celui qui la donne nourrit un mudd par jour, au mudd du Prophète ﷺ', ar: 'لا يراها واجبة، ومن فعل أطعم عن كل يوم مدّا بمدّ النبي ﷺ', en: 'He does not consider it obligatory, but whoever gives it feeds one mudd per day, by the mudd of the Prophet ﷺ' } },
      { id: 'b', text: { fr: 'Elle est obligatoire, en argent', ar: 'واجبة نقدا', en: 'It is obligatory, in money' } },
      { id: 'c', text: { fr: 'Elle remplace aussi la prière', ar: 'تقوم مقام الصلاة أيضا', en: 'It also replaces the prayer' } },
      { id: 'd', text: { fr: 'Le vieillard doit jeûner malgré tout', ar: 'يلزم الشيخ الصيام على كل حال', en: 'The old man must fast regardless' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik dit de la fidya du vieillard : « Je ne la considère pas obligatoire », et il préfère qu\'on la donne : un mudd par jour, au mudd du Prophète ﷺ (Al-Muwaṭṭa\' 18, 52). C\'est une nourriture, pas une somme d\'argent.',
      ar: 'قال مالك في فدية الشيخ الكبير: لا أرى ذلك واجبا، وأحبّ إليّ أن يفعله، فيطعم عن كل يوم مدّا بمدّ النبي ﷺ (الموطأ 18، 52).',
      en: 'Mālik says of the old man\'s fidya: "I do not consider it obligatory", and he prefers that it be given: one mudd per day, by the mudd of the Prophet ﷺ (Al-Muwaṭṭa\' 18, 52). It is food, not a sum of money.',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-002',
    },
    points: 20,
    tags: ['siyam', 'vieillard', 'fidya', 'malikite'],
  },
  {
    id: 'siyam-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon Ibn \'Umar (Al-Muwaṭṭa\'), quelle est la règle du vomissement pour le jeûneur ?',
      ar: 'ما حكم القيء للصائم عند ابن عمر (الموطأ)؟',
      en: 'According to Ibn \'Umar (Al-Muwaṭṭa\'), what is the ruling on vomiting for the fasting person?',
    },
    options: [
      { id: 'a', text: { fr: 'Tout vomissement annule le jeûne et oblige à l\'expiation', ar: 'كل قيء يفسد الصوم ويوجب الكفارة', en: 'Any vomiting breaks the fast and requires expiation' } },
      { id: 'b', text: { fr: 'Le vomissement n\'a aucun effet, même provoqué', ar: 'لا أثر للقيء ولو تعمّده', en: 'Vomiting has no effect, even if induced' } },
      { id: 'c', text: { fr: 'Celui qui se fait vomir rattrape ; celui que le vomissement surprend n\'a rien à rattraper', ar: 'من استقاء فعليه القضاء، ومن ذرعه القيء فلا قضاء عليه', en: 'Whoever makes himself vomit makes up the day; whoever is overcome by vomiting owes nothing' } },
      { id: 'd', text: { fr: 'Il faut rattraper deux jours', ar: 'يقضي يومين', en: 'Two days must be made up' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn \'Umar : celui qui se fait vomir volontairement doit rattraper ; celui que le vomissement surprend n\'a rien à rattraper (Al-Muwaṭṭa\' 18, 48). C\'est une parole d\'Ibn \'Umar, rapportée par Mālik avec une chaîne authentique.',
      ar: 'قال ابن عمر: من استقاء وهو صائم فعليه القضاء، ومن ذرعه القيء فليس عليه القضاء (الموطأ 18، 48).',
      en: 'Ibn \'Umar: whoever deliberately makes himself vomit must make up the day; whoever is overcome by vomiting owes nothing (Al-Muwaṭṭa\' 18, 48). It is a statement of Ibn \'Umar, reported by Mālik with an authentic chain.',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-004',
    },
    points: 20,
    tags: ['siyam', 'vomissement', 'annulatifs'],
  },
  {
    id: 'siyam-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Pour Mālik, quelle condition accompagne toujours l\'i\'tikāf (retraite à la mosquée) ?',
      ar: 'ما الشرط الملازم للاعتكاف عند مالك؟',
      en: 'For Mālik, what condition always accompanies i\'tikāf (retreat in the mosque)?',
    },
    options: [
      { id: 'a', text: { fr: 'Le jeûne', ar: 'الصوم', en: 'Fasting' } },
      { id: 'b', text: { fr: 'Une durée minimale de quarante jours', ar: 'أن يدوم أربعين يوما على الأقل', en: 'A minimum of forty days' } },
      { id: 'c', text: { fr: 'La présence d\'un imam', ar: 'حضور إمام', en: 'The presence of an imam' } },
      { id: 'd', text: { fr: 'Le silence complet', ar: 'الصمت التام', en: 'Complete silence' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik : « C\'est ce que nous suivons ici : pas d\'i\'tikāf sans jeûne » (Al-Muwaṭṭa\' 19, 4). Le Prophète ﷺ faisait l\'i\'tikāf des dix derniers jours de Ramadan, jusqu\'à sa mort (al-Bukhārī 2026).',
      ar: 'قال مالك: « وَعَلَى ذَلِكَ الأَمْرُ عِنْدَنَا أَنَّهُ لاَ اعْتِكَافَ إِلاَّ بِصِيَامٍ » (الموطأ 19، 4)، وكان النبي ﷺ يعتكف العشر الأواخر من رمضان حتى توفاه الله (البخاري 2026).',
      en: 'Mālik: "That is the practice with us: there is no i\'tikāf without fasting" (Al-Muwaṭṭa\' 19, 4). The Prophet ﷺ made i\'tikāf in the last ten days of Ramadan until his death (al-Bukhārī 2026).',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-009',
    },
    points: 20,
    tags: ['siyam', 'itikaf', 'malikite'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizSiyamRamadan: Quiz = {
  id: 'quiz-siyam-ramadan',
  type: 'module',
  courseSlug: 'fiqh-siyam',
  title: {
    fr: 'Quiz : Le Jeûne du Ramadan',
    ar: 'اختبار: صيام رمضان',
    en: 'Quiz: Ramadan Fasting',
  },
  description: {
    fr: 'Testez vos connaissances sur le jeûne : son but, ses piliers, ce qui l\'annule, les dispenses et le rattrapage, l\'expiation, les jeûnes recommandés, Laylat al-Qadr, l\'i\'tikāf et la zakat al-fitr.',
    ar: 'اختبر معلوماتك عن الصيام: غايته وأركانه ومفطراته والرخص والقضاء والكفارة وصيام التطوع وليلة القدر والاعتكاف وزكاة الفطر.',
    en: 'Test your knowledge of fasting: its purpose, pillars, what breaks it, dispensations and making up, expiation, recommended fasts, Laylat al-Qadr, i\'tikāf and zakat al-fitr.',
  },
  instructions: {
    fr: 'Chaque explication cite sa preuve : le Coran, un hadith authentique avec son numéro, ou Al-Muwaṭṭa\' de Mālik.',
    ar: 'كل شرح يذكر دليله: القرآن، أو حديثا صحيحا برقمه، أو موطأ مالك.',
    en: 'Each explanation gives its proof: the Quran, an authentic hadith with its number, or Mālik\'s Al-Muwaṭṭa\'.',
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
  updatedAt: '2026-12-08',
};

export default quizSiyamRamadan;
