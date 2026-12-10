/**
 * Quiz du Jeûne (Siyam)
 *
 * Ce quiz porte sur les dix leçons du cours vérifié (fiqh-siyam) : définition et
 * but du jeûne, conditions, piliers, annulatifs, actes permis, dispenses et
 * rattrapage, expiation et fidya, jeûnes surérogatoires, Laylat al-Qadr et
 * i'tikāf, zakat al-fitr et Aïd. Chaque explication cite sa preuve : Coran,
 * hadith authentique numéroté, Al-Muwaṭṭa' de Mālik, ou livre malikite avec tome
 * et page (Risāla, al-Mudawwana, al-Kāfī, al-Muntaqā).
 *
 * Revu le 10 décembre 2026 sur la version malikite sourcée du cours : expiation au
 * choix avec préférence pour la nourriture, baiser déconseillé par Mālik, jeûne
 * préféré en voyage, femme enceinte et fidya, zakat al-fitr en nourriture du pays,
 * retard du rattrapage, i'tikāf avec jeûne.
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
      fr: '« Mangez et buvez jusqu\'à ce que se distingue, pour vous, le fil blanc de l\'aube du fil noir de la nuit. Puis accomplissez le jeûne jusqu\'à la nuit » [Al-Baqara : 187]. La blancheur allongée qui précède l\'aube ne compte pas : « Que ne vous trompent, pour votre saḥūr, ni l\'appel de Bilāl, ni cette blancheur de l\'horizon allongée ainsi, jusqu\'à ce qu\'elle se répande ainsi » (Muslim 1094). Mālik dit que cette blancheur « n\'empêche pas le jeûneur de manger », et qu\'il mange « jusqu\'à ce que se distingue l\'aube étendue en travers de l\'horizon » (al-Mudawwana, t. 1, p. 265).',
      ar: '﴿ وَكُلُوا وَاشْرَبُوا حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ ۖ ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ ﴾ [البقرة: 187]. ولا عبرة بالبياض المستطيل قبله: « لاَ يَغُرَّنَّكُمْ مِنْ سَحُورِكُمْ أَذَانُ بِلاَلٍ وَلاَ بَيَاضُ الأُفُقِ الْمُسْتَطِيلُ هَكَذَا حَتَّى يَسْتَطِيرَ هَكَذَا » (مسلم 1094). وذكر مالك أن قبل الفجر بياضا ساطعا لا يمنع الصائم من الأكل، فيأكل حتى يتبين الفجر المعترض في الأفق (المدونة، ج 1 ص 265).',
      en: '"And eat and drink until the white thread of dawn becomes distinct to you from the black thread [of night]. Then complete the fast until the sunset" [Al-Baqara : 187]. The elongated whiteness before dawn does not count: "Do not let the call of Bilāl deceive you about your saḥūr, nor the whiteness of the horizon stretched up like this, until it spreads out like this" (Muslim 1094). Mālik says this whiteness "does not stop the fasting person from eating", and he eats "until the dawn spreading across the horizon becomes distinct" (al-Mudawwana, vol. 1, p. 265).',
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
      fr: 'Faux. \'Ā\'isha et Umm Salama ont dit : « Le Messager d\'Allah ﷺ se levait au matin en état de janâba, après un rapport et non un rêve, en Ramadan, puis il jeûnait » (Al-Muwaṭṭa\' 18, 11). Pour Ibn Abī Zayd, celui qui se lève en état de janâba et ne se lave qu\'après l\'aube a un jeûne valide ce jour-là (Risāla d\'Ibn Abī Zayd, p. 60), et Mālik dit : « Il n\'y a pas de mal à ce que l\'homme se lève exprès en état de janāba en Ramadan » (al-Mudawwana, t. 1, p. 275).',
      ar: 'خطأ: قالت عائشة وأم سلمة: « كَانَ رَسُولُ اللَّهِ ﷺ يُصْبِحُ جُنُبًا مِنْ جِمَاعٍ غَيْرِ احْتِلاَمٍ فِي رَمَضَانَ ثُمَّ يَصُومُ » (الموطأ 18، 11). وعند ابن أبي زيد أن من أصبح جنبا فلم يغتسل إلا بعد الفجر أجزأه صوم ذلك اليوم (رسالة ابن أبي زيد، ص 60)، وقال مالك: لا بأس أن يتعمد الرجل أن يصبح جنبا في رمضان (المدونة، ج 1 ص 275).',
      en: 'False. \'Ā\'isha and Umm Salama said: "The Messenger of Allah ﷺ would wake in a state of janāba, from intercourse and not a dream, in Ramadan, then fast" (Al-Muwaṭṭa\' 18, 11). For Ibn Abī Zayd, whoever wakes in a state of janāba and only washes after dawn has a valid fast that day (Ibn Abī Zayd, ar-Risāla, p. 60), and Mālik said: "There is no harm in a man deliberately waking in a state of janāba in Ramadan" (al-Mudawwana, vol. 1, p. 275).',
    },
    reference: {
      courseSlug: 'fiqh-siyam',
      lessonId: 'lesson-005',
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
      { id: 'c', text: { fr: 'Il poursuit son jeûne, car c\'est Allah qui l\'a nourri, puis il rattrape ce jour selon Mālik', ar: 'يُتمّ صومه، فإنما أطعمه الله وسقاه، ثم يقضي يوما مكانه عند مالك', en: 'He completes his fast, for it is Allah who fed him, then makes up that day according to Mālik' } },
      { id: 'd', text: { fr: 'Il vomit ce qu\'il a mangé', ar: 'يتقيأ ما أكل', en: 'He vomits what he ate' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Si l\'un de vous oublie, mange et boit, qu\'il achève son jeûne, car c\'est Allah qui l\'a nourri et abreuvé » (al-Bukhārī 1933, Muslim 1155). Mālik demande en plus de rattraper un jour à sa place s\'il s\'agit d\'un jeûne obligatoire (Al-Muwaṭṭa\' 18, 49), et Ibn Abī Zayd dit : « Celui qui rompt le jeûne en journée de Ramadan par oubli ne doit que le rattrapage » (Risāla d\'Ibn Abī Zayd, p. 61). Dans le jeûne surérogatoire, l\'oublieux ne rattrape pas (Risāla d\'Ibn Abī Zayd, p. 60).',
      ar: 'قال النبي ﷺ: « فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ » (البخاري 1933، مسلم 1155)، ويقضي عند مالك يوما مكانه إن كان الصوم واجبا (الموطأ 18، 49)، وقال ابن أبي زيد: ومن أفطر في نهار رمضان ناسيا فعليه القضاء فقط (رسالة ابن أبي زيد، ص 61). وفي التطوع لا قضاء على الناسي (رسالة ابن أبي زيد، ص 60).',
      en: '"If one of you forgets and eats or drinks, let him complete his fast, for it is Allah who fed him and gave him drink" (al-Bukhārī 1933, Muslim 1155). Mālik also asks him to make up a day in its place if the fast was obligatory (Al-Muwaṭṭa\' 18, 49), and Ibn Abī Zayd said: "Whoever breaks the fast during a day of Ramadan out of forgetfulness owes only the make-up" (Ibn Abī Zayd, ar-Risāla, p. 61). In a voluntary fast, the forgetful person does not make up (Ibn Abī Zayd, ar-Risāla, p. 60).',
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
      fr: 'Faux. Il a le choix : « Si tu veux, jeûne, et si tu veux, romps le jeûne » (Muslim 1121 ; Al-Muwaṭṭa\' 18, 26), dans un voyage où l\'on raccourcit la prière (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 337). S\'il rompt, il rattrape un nombre égal d\'autres jours [Al-Baqara : 185]. Mālik dit : « Jeûner en Ramadan pendant le voyage m\'est préférable, pour celui qui en a la force » (al-Mudawwana, t. 1, p. 272 ; Risāla d\'Ibn Abī Zayd, p. 61).',
      ar: 'خطأ، فهو مخيّر: « إِنْ شِئْتَ فَصُمْ وَإِنْ شِئْتَ فَأَفْطِرْ » (مسلم 1121؛ الموطأ 18، 26)، في سفر تقصر في مثله الصلاة (ابن عبد البر، الكافي، ج 1 ص 337)، فإن أفطر قضى عدة من أيام أخر [البقرة: 185]. وقال مالك: الصيام في رمضان في السفر أحب إلي لمن قوي عليه (المدونة، ج 1 ص 272؛ رسالة ابن أبي زيد، ص 61).',
      en: 'False. He has the choice: "If you wish, fast, and if you wish, break the fast" (Muslim 1121; Al-Muwaṭṭa\' 18, 26), on a journey where the prayer is shortened (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 337). If he breaks it, he makes up the same number of other days [Al-Baqara : 185]. Mālik said: "Fasting in Ramadan while travelling is dearer to me, for whoever has the strength for it" (al-Mudawwana, vol. 1, p. 272; Ibn Abī Zayd, ar-Risāla, p. 61).',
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
      fr: '« Il embrassait et avait des contacts en jeûnant, et il était le plus maître de son désir » (al-Bukhārī 1927). Mālik, lui, déconseillait le baiser au jeûneur (al-Mudawwana, t. 1, p. 268) : qui d\'entre nous se maîtrise comme il se maîtrisait ﷺ ? Ibn \'Abbās le permettait au vieillard et le déconseillait au jeune (Al-Muwaṭṭa\' 18, 21). Celui qui embrasse et en sort indemne ne doit rien (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 346) ; s\'il émet du madhy, il rattrape un jour (al-Mudawwana, t. 1, p. 268).',
      ar: 'قالت عائشة: « كَانَ النَّبِيُّ ﷺ يُقَبِّلُ وَيُبَاشِرُ، وَهُوَ صَائِمٌ، وَكَانَ أَمْلَكَكُمْ لإِرْبِهِ » (البخاري 1927). وكان مالك يكره القبلة للصائم (المدونة، ج 1 ص 268)، فمن منا يملك إربه كما كان ﷺ يملكه؟ وأرخص فيها ابن عباس للشيخ وكرهها للشاب (الموطأ 18، 21). فإن قبّل وسلم فلا شيء عليه (ابن عبد البر، الكافي، ج 1 ص 346)، وإن أمذى صام يوما مكانه (المدونة، ج 1 ص 268).',
      en: '"He used to kiss and embrace while fasting, and he was the most in control of his desire among you" (al-Bukhārī 1927). Mālik, however, disliked kissing for the fasting person (al-Mudawwana, vol. 1, p. 268): who among us controls himself as he ﷺ did? Ibn \'Abbās allowed it for the old man and disliked it for the young (Al-Muwaṭṭa\' 18, 21). Whoever kisses and comes out safe owes nothing (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 346); if he releases madhy, he makes up a day (al-Mudawwana, vol. 1, p. 268).',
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
      fr: 'Celui qui rompt délibérément son jeûne de Ramadan, en mangeant, en buvant ou par un rapport, doit une expiation. Comment Mālik la comprend-il ?',
      ar: 'من أفطر في نهار رمضان متعمدا بأكل أو شرب أو جماع فعليه الكفارة. فكيف هي عند مالك؟',
      en: 'Whoever deliberately breaks his Ramadan fast, by eating, drinking or intercourse, owes an expiation. How does Mālik understand it?',
    },
    options: [
      { id: 'a', text: { fr: 'Un mudd de nourriture pour ce jour', ar: 'مدّ من طعام عن ذلك اليوم', en: 'One mudd of food for that day' } },
      { id: 'b', text: { fr: 'Au choix : nourrir soixante pauvres, jeûner deux mois consécutifs ou affranchir un esclave ; il préfère la nourriture', ar: 'على التخيير: إطعام ستين مسكينا أو صيام شهرين متتابعين أو عتق رقبة، والإطعام أحب إليه', en: 'A free choice: feeding sixty poor people, fasting two consecutive months or freeing a slave; he prefers the feeding' } },
      { id: 'c', text: { fr: 'Rattraper le jour seulement', ar: 'قضاء ذلك اليوم فقط', en: 'Only making up the day' } },
      { id: 'd', text: { fr: 'Dans un ordre imposé : un esclave, sinon deux mois de jeûne, sinon la nourriture', ar: 'على الترتيب: عتق رقبة، فإن لم يجد فصيام شهرين، فإن لم يستطع فالإطعام', en: 'In a fixed order: a slave, otherwise two months of fasting, otherwise the feeding' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Dans le hadith rapporté par Mālik, les trois expiations sont reliées par « ou » : le Messager d\'Allah ﷺ ordonna à l\'homme d\'expier en affranchissant un esclave, ou en jeûnant deux mois consécutifs, ou en nourrissant soixante pauvres (Al-Muwaṭṭa\' 18, 30). Al-Bājī dit : « Mālik a dit qu\'il s\'agit d\'un choix » (al-Bājī, al-Muntaqā, t. 2, p. 54), et Ibn Abī Zayd : nourrir soixante pauvres, un mudd par pauvre, « c\'est ce que nous préférons » (Risāla d\'Ibn Abī Zayd, p. 61 ; Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 341-342). Il rattrape aussi le jour (Risāla d\'Ibn Abī Zayd, p. 61). L\'ordre « sinon… sinon » vient du hadith d\'al-Bukhārī (1936) ; c\'est l\'avis d\'Ibn Ḥabīb, et non celui de Mālik (al-Bājī, al-Muntaqā, t. 2, p. 54).',
      ar: 'في حديث مالك جاءت الكفارات الثلاث معطوفة بأو: « أَنَّ رَجُلاً، أَفْطَرَ فِي رَمَضَانَ فَأَمَرَهُ رَسُولُ اللَّهِ ﷺ أَنْ يُكَفِّرَ بِعِتْقِ رَقَبَةٍ أَوْ صِيَامِ شَهْرَيْنِ مُتَتَابِعَيْنِ أَوْ إِطْعَامِ سِتِّينَ مِسْكِينًا » (الموطأ 18، 30). قال الباجي: فقال مالك هي على التخيير (الباجي، المنتقى، ج 2 ص 54)، وقال ابن أبي زيد: والكفارة في ذلك إطعام ستين مسكينا لكل مسكين مد بمد النبي ﷺ فذلك أحب إلينا (رسالة ابن أبي زيد، ص 61؛ ابن عبد البر، الكافي، ج 1 ص 341-342)، وعليه القضاء مع الكفارة (رسالة ابن أبي زيد، ص 61). وأما الترتيب الذي في حديث البخاري (البخاري 1936) فهو قول ابن حبيب، لا قول مالك (الباجي، المنتقى، ج 2 ص 54).',
      en: 'In the hadith reported by Mālik, the three expiations are joined by "or": the Messenger of Allah ﷺ ordered the man to expiate by freeing a slave, or fasting two consecutive months, or feeding sixty poor people (Al-Muwaṭṭa\' 18, 30). Al-Bājī said: "Mālik said it is a matter of choice" (al-Bājī, al-Muntaqā, vol. 2, p. 54), and Ibn Abī Zayd: feeding sixty poor people, one mudd each, "is what we prefer" (Ibn Abī Zayd, ar-Risāla, p. 61; Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 341-342). He also makes up the day (Ibn Abī Zayd, ar-Risāla, p. 61). The order "otherwise… otherwise" comes from the hadith in al-Bukhārī (1936); it is the view of Ibn Ḥabīb, not that of Mālik (al-Bājī, al-Muntaqā, vol. 2, p. 54).',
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
      fr: 'Al-Qāsim ibn Muḥammad : celui qui n\'a pas rattrapé avant le Ramadan suivant, alors qu\'il pouvait jeûner, nourrit pour chaque jour un pauvre d\'un mudd de blé, et le rattrapage reste dû (Al-Muwaṭṭa\' 18, 54). C\'est aussi l\'avis de Mālik : il rattrape, et nourrit avec ce qu\'il rattrape un mudd pour chaque jour (al-Mudawwana, t. 1, p. 285). Celui qu\'une maladie ou un voyage a empêché jusqu\'au Ramadan suivant rattrape sans nourrir (al-Mudawwana, t. 1, p. 285 ; Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 339). \'Ā\'isha, elle, rattrapait parfois ses jours jusqu\'en Sha\'bān (al-Bukhārī 1950).',
      ar: 'قال القاسم بن محمد: « مَنْ كَانَ عَلَيْهِ قَضَاءُ رَمَضَانَ فَلَمْ يَقْضِهِ - وَهُوَ قَوِيٌّ عَلَى صِيَامِهِ - حَتَّى جَاءَ رَمَضَانُ آخَرُ فَإِنَّهُ يُطْعِمُ مَكَانَ كُلِّ يَوْمٍ مِسْكِينًا مُدًّا مِنْ حِنْطَةٍ وَعَلَيْهِ مَعَ ذَلِكَ الْقَضَاءُ » (الموطأ 18، 54). وهو قول مالك: يقضي ويطعم مع ما يقضيه مدا لكل يوم (المدونة، ج 1 ص 285). ومن منعه مرض أو سفر حتى دخل رمضان آخر قضى ولا إطعام عليه (المدونة، ج 1 ص 285؛ ابن عبد البر، الكافي، ج 1 ص 339). وكانت عائشة تقول: « فَمَا أَسْتَطِيعُ أَنْ أَقْضِيَ إِلاَّ فِي شَعْبَانَ » (البخاري 1950).',
      en: 'Al-Qāsim ibn Muḥammad: whoever did not make up his days before the next Ramadan, while able to fast, feeds for each day a poor person one mudd of wheat, and still owes the make-up (Al-Muwaṭṭa\' 18, 54). This is also Mālik\'s view: he makes up the days, and with what he makes up he feeds one mudd for each day (al-Mudawwana, vol. 1, p. 285). Whoever was prevented by illness or travel until the next Ramadan makes up without feeding (al-Mudawwana, vol. 1, p. 285; Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 339). \'Ā\'isha would sometimes make up her days as late as Sha\'bān (al-Bukhārī 1950).',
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
      fr: '« Cherchez Laylat al-Qadr dans les nuits impaires des dix dernières de Ramadan » (al-Bukhārī 2017). Al-Bājī explique que le Prophète ﷺ a encouragé à veiller les dix dernières nuits pour la chercher, puis a précisé les nuits impaires pour celui qui n\'a pas la force de veiller les dix (al-Bājī, al-Muntaqā, t. 2, p. 87). La connaissance de sa date a été retirée (al-Bukhārī 2023 ; al-Bājī, al-Muntaqā, t. 2, p. 89) : se limiter au 27 fait manquer les autres nuits.',
      ar: 'قال النبي ﷺ: « تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الأَوَاخِرِ مِنْ رَمَضَانَ » (البخاري 2017). قال الباجي: حض على قيام العشر الأواخر تحريا لها، ثم بين أنها إنما تكون في الوتر منه ليتحراها في الوتر من عجز عن قيام جميع العشر (الباجي، المنتقى، ج 2 ص 87). وقد رُفع علم تعيينها (البخاري 2023؛ الباجي، المنتقى، ج 2 ص 89).',
      en: '"Seek Laylat al-Qadr in the odd nights of the last ten of Ramadan" (al-Bukhārī 2017). Al-Bājī explains that the Prophet ﷺ urged us to stand the last ten nights in search of it, then specified the odd nights for whoever lacks the strength to stand all ten (al-Bājī, al-Muntaqā, vol. 2, p. 87). The knowledge of its date was taken away (al-Bukhārī 2023; al-Bājī, al-Muntaqā, vol. 2, p. 89): limiting oneself to the 27th misses the other nights.',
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
      fr: '« Le jeûne du jour de \'Arafa, j\'espère d\'Allah qu\'il expie l\'année qui le précède et l\'année qui le suit ; et le jeûne de \'Āshūrā\', qu\'il expie l\'année qui le précède » (Muslim 1162). Ibn \'Abd al-Barr cite le mérite du jeûne de \'Arafa ailleurs qu\'à \'Arafa, et dit que pour le pèlerin, ne pas jeûner est meilleur, pour avoir la force d\'invoquer (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 350 ; Risāla d\'Ibn Abī Zayd, p. 148). Le Prophète ﷺ but du lait devant les gens à \'Arafa (al-Bukhārī 1988).',
      ar: 'قال النبي ﷺ: « صِيَامُ يَوْمِ عَرَفَةَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ وَالسَّنَةَ الَّتِي بَعْدَهُ » (مسلم 1162). وقال ابن عبد البر: وكذلك الترغيب والفضل في صوم يوم عرفة بغير عرفة، وجائز صيام يوم عرفة وفطره للحاج أفضل للقوة على الدعاء (ابن عبد البر، الكافي، ج 1 ص 350؛ رسالة ابن أبي زيد، ص 148). وقد شرب النبي ﷺ اللبن بعرفة والناس ينظرون (البخاري 1988).',
      en: '"Fasting the day of \'Arafa, I hope from Allah that it expiates the year before it and the year after it; and fasting \'Āshūrā\', that it expiates the year before it" (Muslim 1162). Ibn \'Abd al-Barr mentions the merit of fasting the day of \'Arafa away from \'Arafa, and says that for the pilgrim not fasting is better, to have the strength for supplication (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 350; Ibn Abī Zayd, ar-Risāla, p. 148). The Prophet ﷺ drank milk in front of the people at \'Arafa (al-Bukhārī 1988).',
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
      { id: 'c', text: { fr: 'Un ṣā\' de la nourriture principale du pays (blé, orge, dattes…), au ṣā\' du Prophète ﷺ', ar: 'صاع من غالب قوت البلد (قمح، شعير، تمر...) بصاع النبي ﷺ', en: 'One ṣā\' of the country\'s staple food (wheat, barley, dates…), by the ṣā\' of the Prophet ﷺ' } },
      { id: 'd', text: { fr: 'Un dixième de ce que l\'on possède', ar: 'عُشر ما يملك', en: 'A tenth of what one owns' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn \'Umar : « Le Messager d\'Allah ﷺ a prescrit la zakat al-fitr : un ṣā\' de dattes ou un ṣā\' d\'orge », pour chaque musulman, homme ou femme, libre ou esclave, petit ou grand (al-Bukhārī 1503, Muslim 984). On la donne au ṣā\' du Prophète ﷺ (Al-Muwaṭṭa\' 17, 50), de la nourriture principale du pays : Mālik voulait du blé pour les gens d\'Égypte, car c\'est l\'essentiel de leur nourriture (al-Mudawwana, t. 1, p. 391). Selon l\'avis connu de l\'école, la valeur en argent ne suffit pas (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 323 ; al-Mudawwana, t. 1, p. 392).',
      ar: 'قال ابن عمر: « فَرَضَ رَسُولُ اللَّهِ ﷺ زَكَاةَ الْفِطْرِ صَاعًا مِنْ تَمْرٍ، أَوْ صَاعًا مِنْ شَعِيرٍ » (البخاري 1503، مسلم 984)، بصاع النبي ﷺ (الموطأ 17، 50)، من غالب قوت البلد: قال مالك: لا أرى لأهل مصر أن يدفعوا إلا القمح لأن ذلك جل عيشهم (المدونة، ج 1 ص 391). والمشهور في المذهب أن القيمة لا تجزئ (ابن عبد البر، الكافي، ج 1 ص 323؛ المدونة، ج 1 ص 392).',
      en: 'Ibn \'Umar: "The Messenger of Allah ﷺ prescribed zakat al-fitr: one ṣā\' of dates or one ṣā\' of barley", for every Muslim, male or female, free or slave, young or old (al-Bukhārī 1503, Muslim 984). It is given by the ṣā\' of the Prophet ﷺ (Al-Muwaṭṭa\' 17, 50), from the country\'s staple food: Mālik wanted wheat from the people of Egypt, since it is the bulk of their food (al-Mudawwana, vol. 1, p. 391). According to the established view of the school, giving its value in money does not suffice (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 323; al-Mudawwana, vol. 1, p. 392).',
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
      fr: 'Mālik : « Les gens de science considèrent qu\'elle doit rattraper », et « ils considèrent cela comme une maladie parmi d\'autres, avec la crainte pour son enfant » (Al-Muwaṭṭa\' 18, 53). Elle rattrape donc ses jours après la naissance. Selon l\'avis connu, elle ne nourrit pas (al-Mudawwana, t. 1, p. 278 ; Risāla d\'Ibn Abī Zayd, p. 60) ; une autre version rapporte de Mālik qu\'elle nourrit (al-Mudawwana, t. 1, p. 279), et Ibn \'Abd al-Barr dit : « si elle nourrissait en plus, ce serait mieux » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 340).',
      ar: 'قال مالك: « وَأَهْلُ الْعِلْمِ يَرَوْنَ عَلَيْهَا الْقَضَاءَ »، « وَيَرَوْنَ ذَلِكَ مَرَضًا مِنَ الأَمْرَاضِ مَعَ الْخَوْفِ عَلَى وَلَدِهَا » (الموطأ 18، 53). والمشهور أنه لا إطعام عليها (المدونة، ج 1 ص 278؛ رسالة ابن أبي زيد، ص 60)، وفي رواية عن مالك أنها تطعم (المدونة، ج 1 ص 279)، وقال ابن عبد البر: ولو أطعمت مع ذلك كان أحسن (ابن عبد البر، الكافي، ج 1 ص 340).',
      en: 'Mālik: "the people of knowledge consider that she must make up the days", and "they regard it as one illness among others, with the fear for her child" (Al-Muwaṭṭa\' 18, 53). She therefore makes up her days after giving birth. According to the established view, she does not feed (al-Mudawwana, vol. 1, p. 278; Ibn Abī Zayd, ar-Risāla, p. 60); another report from Mālik says she feeds (al-Mudawwana, vol. 1, p. 279), and Ibn \'Abd al-Barr said: "if she fed as well, it would be better" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 340).',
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
      fr: 'Mālik dit : « Je ne vois pas cela comme obligatoire, mais je préfère qu\'il le fasse s\'il en a les moyens ; celui qui donne une compensation nourrit, pour chaque jour, un mudd au mudd du Prophète ﷺ » (Al-Muwaṭṭa\' 18, 52). Ibn Abī Zayd : « Il est recommandé au vieillard, quand il rompt le jeûne, de nourrir » (Risāla d\'Ibn Abī Zayd, p. 60). Ibn \'Abd al-Barr précise : un mudd de blé si c\'est sa nourriture, sinon de sa nourriture ; c\'est chez Mālik une recommandation, et chez d\'autres une obligation (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 340). C\'est une nourriture, pas une somme d\'argent.',
      ar: 'قال مالك: « وَلاَ أَرَى ذَلِكَ وَاجِبًا وَأَحَبُّ إِلَىَّ أَنْ يَفْعَلَهُ إِذَا كَانَ قَوِيًّا عَلَيْهِ فَمَنْ فَدَى فَإِنَّمَا يُطْعِمُ مَكَانَ كُلِّ يَوْمٍ مُدًّا بِمُدِّ النَّبِيِّ ﷺ » (الموطأ 18، 52). وعند ابن أبي زيد أنه يستحب للشيخ الكبير إذا أفطر أن يطعم (رسالة ابن أبي زيد، ص 60)، وقال ابن عبد البر: يطعم عن كل يوم مد قمح إن كان قوته وإلا فمن قوته، وذلك عند مالك استحباب وعند غيره إيجاب (ابن عبد البر، الكافي، ج 1 ص 340).',
      en: 'Mālik said: "I do not see this as obligatory, but I prefer that he do it if he is able; whoever gives a compensation feeds, for each day, one mudd by the mudd of the Prophet ﷺ" (Al-Muwaṭṭa\' 18, 52). Ibn Abī Zayd: "It is recommended for the old man, when he breaks the fast, to feed" (Ibn Abī Zayd, ar-Risāla, p. 60). Ibn \'Abd al-Barr specifies: one mudd of wheat if that is his food, otherwise of his food; for Mālik it is a recommendation, and for others an obligation (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 340). It is food, not a sum of money.',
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
      fr: 'Ibn \'Umar : « Celui qui se fait vomir alors qu\'il jeûne doit le rattrapage, et celui qui est pris de vomissement ne doit pas de rattrapage » (Al-Muwaṭṭa\' 18, 48). Mālik l\'a adopté : « S\'il est pris de vomissement en Ramadan, il ne doit rien ; s\'il se fait vomir, il doit le rattrapage » (al-Mudawwana, t. 1, p. 271), et Ibn \'Abd al-Barr précise : pourvu qu\'il n\'en ravale rien (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 345).',
      ar: 'كان ابن عمر يقول: « مَنِ اسْتَقَاءَ وَهُوَ صَائِمٌ فَعَلَيْهِ الْقَضَاءُ وَمَنْ ذَرَعَهُ الْقَىْءُ فَلَيْسَ عَلَيْهِ الْقَضَاءُ » (الموطأ 18، 48). وبه أخذ مالك: إن ذرعه القيء في رمضان فلا شيء عليه، وإن استقاء فعليه القضاء (المدونة، ج 1 ص 271)، وقيّده ابن عبد البر بألا يزدرد شيئا منه إلى جوفه (ابن عبد البر، الكافي، ج 1 ص 345).',
      en: 'Ibn \'Umar: "Whoever makes himself vomit while fasting must make it up, and whoever is overcome by vomiting does not have to make it up" (Al-Muwaṭṭa\' 18, 48). Mālik adopted it: "If he is overcome by vomiting in Ramadan, he owes nothing; if he makes himself vomit, he must make it up" (al-Mudawwana, vol. 1, p. 271), and Ibn \'Abd al-Barr specifies: as long as he swallows none of it back (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 345).',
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
      fr: 'Mālik : « C\'est la règle chez nous : il n\'y a pas d\'i\'tikāf sans jeûne » (Al-Muwaṭṭa\' 19, 4). Dans al-Mudawwana, on demanda à Ibn al-Qāsim si l\'i\'tikāf peut se faire sans jeûne selon Mālik ; il répondit : « Il ne se fait qu\'avec le jeûne » (al-Mudawwana, t. 1, p. 290). Le Prophète ﷺ faisait l\'i\'tikāf des dix derniers jours de Ramadan, jusqu\'à sa mort (al-Bukhārī 2026).',
      ar: 'قال مالك: « وَعَلَى ذَلِكَ الأَمْرُ عِنْدَنَا أَنَّهُ لاَ اعْتِكَافَ إِلاَّ بِصِيَامٍ » (الموطأ 19، 4)، وسئل ابن القاسم: أيكون الاعتكاف بغير صوم في قول مالك؟ فقال: لا يكون إلا بصوم (المدونة، ج 1 ص 290). وكان النبي ﷺ يعتكف العشر الأواخر من رمضان حتى توفاه الله (البخاري 2026).',
      en: 'Mālik: "That is the practice with us: there is no i\'tikāf without fasting" (Al-Muwaṭṭa\' 19, 4). In al-Mudawwana, Ibn al-Qāsim was asked whether i\'tikāf can be done without fasting according to Mālik; he answered: "It is only done with fasting" (al-Mudawwana, vol. 1, p. 290). The Prophet ﷺ made i\'tikāf in the last ten days of Ramadan until his death (al-Bukhārī 2026).',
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
  updatedAt: '2026-12-10',
};

export default quizSiyamRamadan;
