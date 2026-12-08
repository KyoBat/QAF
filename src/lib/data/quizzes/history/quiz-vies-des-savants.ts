/**
 * Quiz - Vies des Savants
 *
 * Ce quiz porte sur les six leçons du cours vérifié (vies-des-savants) : les vies
 * d'Abū Ḥanīfa, Mālik, ash-Shāfi'ī et Aḥmad, les femmes dans la vie des imams, les
 * femmes juristes. Chaque explication donne l'ouvrage, le tome et la page.
 *
 * Niveau : Débutant à Intermédiaire
 * Questions : 10
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (4) ---
  {
    id: 'vies-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Comment Abū Ḥanīfa gagnait-il sa vie ?',
      ar: 'كيف كان أبو حنيفة يكسب رزقه؟',
      en: 'How did Abū Ḥanīfa earn his living?',
    },
    options: [
      { id: 'a', text: { fr: 'Il était juge payé par l\'État', ar: 'كان قاضيا يأخذ أجرا من الدولة', en: 'He was a judge paid by the state' } },
      { id: 'b', text: { fr: 'Il vivait des dons de ses élèves', ar: 'كان يعيش من هدايا تلاميذه', en: 'He lived on his students\' gifts' } },
      { id: 'c', text: { fr: 'Il était marchand d\'étoffes (khazz), avec une boutique connue', ar: 'كان خزازا يبيع الخز، ودكانه معروف', en: 'He was a cloth merchant (khazz), with a well-known shop' } },
      { id: 'd', text: { fr: 'Il était soldat', ar: 'كان جنديا', en: 'He was a soldier' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Al-\'Ijlī : « Il était khazzāz : il vendait le khazz » ; son petit-fils ajoute : « Sa boutique était connue, dans la maison de \'Amr ibn Ḥurayth » (Siyar A\'lām an-Nubalā\', t. 6 p. 394).',
      ar: 'قال العجلي: كان خزازا يبيع الخز، وقال حفيده: وكان أبو حنيفة خزازا، ودكانه معروف في دار عمرو بن حريث (سير أعلام النبلاء، ج 6 ص 394).',
      en: 'Al-\'Ijlī: "He was a khazzāz: he sold khazz cloth"; his grandson adds: "His shop was well known, in the house of \'Amr ibn Ḥurayth" (Siyar A\'lām an-Nubalā\', vol. 6 p. 394).',
    },
    reference: {
      courseSlug: 'vies-des-savants',
      lessonId: '013-vie-abu-hanifa',
    },
    points: 10,
    tags: ['savants', 'abu-hanifa'],
  },
  {
    id: 'vies-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Qu\'a dit Mālik du moment où il commença à donner des fatwas ?',
      ar: 'ماذا قال مالك عن بدايته في الفتيا؟',
      en: 'What did Mālik say about when he began giving fatwas?',
    },
    options: [
      { id: 'a', text: { fr: 'Il répondait à tout dès l\'âge de quinze ans', ar: 'كان يجيب عن كل شيء منذ الخامسة عشرة', en: 'He answered everything from the age of fifteen' } },
      { id: 'b', text: { fr: 'Il n\'a donné de fatwa qu\'après que soixante-dix eurent témoigné qu\'il en était capable', ar: 'ما أفتى حتى شهد له سبعون أنه أهل لذلك', en: 'He gave no fatwa until seventy had testified that he was qualified' } },
      { id: 'c', text: { fr: 'Il n\'a jamais donné de fatwa', ar: 'لم يفت قط', en: 'He never gave a fatwa' } },
      { id: 'd', text: { fr: 'Le calife le nomma mufti', ar: 'عيّنه الخليفة مفتيا', en: 'The caliph appointed him mufti' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : « Je n\'ai donné de fatwa qu\'après que soixante-dix eurent témoigné que j\'en étais capable » (Siyar A\'lām an-Nubalā\', t. 8 p. 96).',
      ar: 'قال مالك: ما أفتيت حتى شهد لي سبعون أني أهل لذلك (سير أعلام النبلاء، ج 8 ص 96).',
      en: 'Mālik: "I did not give fatwas until seventy had testified that I was qualified for it" (Siyar A\'lām an-Nubalā\', vol. 8 p. 96).',
    },
    reference: {
      courseSlug: 'vies-des-savants',
      lessonId: '014-vie-malik',
    },
    points: 10,
    tags: ['savants', 'malik', 'fatwa'],
  },
  {
    id: 'vies-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Par respect pour le hadith, Mālik ne le rapportait qu\'en état de pureté rituelle.',
      ar: 'كان مالك لا يحدّث إلا على طهارة إجلالا للحديث.',
      en: 'Out of respect for hadith, Mālik only narrated it in a state of ritual purity.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. Son élève Abū Muṣ\'ab : « Mālik ne rapportait de hadith qu\'en état de pureté, par respect pour le hadith » (Siyar A\'lām an-Nubalā\', t. 8 p. 96).',
      ar: 'صحيح: قال أبو مصعب: كان مالك لا يحدث إلا وهو على طهارة؛ إجلالا للحديث (سير أعلام النبلاء، ج 8 ص 96).',
      en: 'True. His student Abū Muṣ\'ab: "Mālik only narrated hadith in a state of purity, out of respect for the hadith" (Siyar A\'lām an-Nubalā\', vol. 8 p. 96).',
    },
    reference: {
      courseSlug: 'vies-des-savants',
      lessonId: '014-vie-malik',
    },
    points: 10,
    tags: ['savants', 'malik', 'hadith'],
  },
  {
    id: 'vies-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Où et quand naquit ash-Shāfi\'ī, d\'après ce qu\'il dit lui-même ?',
      ar: 'أين ومتى وُلد الشافعي بحسب قوله هو؟',
      en: 'Where and when was ash-Shāfi\'ī born, according to his own words?',
    },
    options: [
      { id: 'a', text: { fr: 'À Gaza en 150, et on l\'emmena à La Mecque à deux ans', ar: 'بغزة سنة خمسين ومائة، وحُمل إلى مكة ابن سنتين', en: 'In Gaza in 150, and he was taken to Mecca at two' } },
      { id: 'b', text: { fr: 'À Bagdad en 164', ar: 'ببغداد سنة أربع وستين ومائة', en: 'In Baghdad in 164' } },
      { id: 'c', text: { fr: 'À Médine en 93', ar: 'بالمدينة سنة ثلاث وتسعين', en: 'In Medina in 93' } },
      { id: 'd', text: { fr: 'À Koufa en 80', ar: 'بالكوفة سنة ثمانين', en: 'In Kufa in 80' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ash-Shāfi\'ī : « Je suis né à Gaza en 150, et l\'on m\'emmena à La Mecque à deux ans » (Siyar A\'lām an-Nubalā\', t. 10 p. 10). Abū Ḥanīfa était né en 80, Mālik en 93, Aḥmad en 164.',
      ar: 'قال الشافعي: ولدت بغزة، سنة خمسين ومائة، وحملت إلى مكة ابن سنتين (سير أعلام النبلاء، ج 10 ص 10).',
      en: 'Ash-Shāfi\'ī: "I was born in Gaza in 150, and I was taken to Mecca at two years old" (Siyar A\'lām an-Nubalā\', vol. 10 p. 10). Abū Ḥanīfa was born in 80, Mālik in 93, Aḥmad in 164.',
    },
    reference: {
      courseSlug: 'vies-des-savants',
      lessonId: '015-vie-shafii',
    },
    points: 10,
    tags: ['savants', 'shafii'],
  },
  // --- Questions Moyennes (4) ---
  {
    id: 'vies-q005',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'À la demande de qui ash-Shāfi\'ī composa-t-il ar-Risāla ?',
      ar: 'بطلب من ألّف الشافعي الرسالة؟',
      en: 'At whose request did ash-Shāfi\'ī compose ar-Risāla?',
    },
    options: [
      { id: 'a', text: { fr: 'Du calife Hārūn ar-Rashīd', ar: 'الخليفة هارون الرشيد', en: 'The caliph Hārūn ar-Rashīd' } },
      { id: 'b', text: { fr: 'De son maître Mālik', ar: 'شيخه مالك', en: 'His teacher Mālik' } },
      { id: 'c', text: { fr: 'De son élève ar-Rabī\'', ar: 'تلميذه الربيع', en: 'His student ar-Rabī\'' } },
      { id: 'd', text: { fr: 'De \'Abd ar-Raḥmān ibn Mahdī', ar: 'عبد الرحمن بن مهدي', en: '\'Abd ar-Raḥmān ibn Mahdī' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'À la demande de \'Abd ar-Raḥmān ibn Mahdī, il composa ar-Risāla, sur les sens du Coran, l\'acceptation des récits, la preuve du consensus, l\'abrogeant et l\'abrogé (Siyar A\'lām an-Nubalā\', t. 10 p. 44).',
      ar: 'بطلب من عبد الرحمن بن مهدي وضع الشافعي الرسالة في معاني القرآن وقبول الأخبار وحجة الإجماع والناسخ والمنسوخ (سير أعلام النبلاء، ج 10 ص 44).',
      en: 'At the request of \'Abd ar-Raḥmān ibn Mahdī, he composed ar-Risāla, on the meanings of the Quran, the acceptance of reports, the proof of consensus, the abrogating and the abrogated (Siyar A\'lām an-Nubalā\', vol. 10 p. 44).',
    },
    reference: {
      courseSlug: 'vies-des-savants',
      lessonId: '015-vie-shafii',
    },
    points: 15,
    tags: ['savants', 'shafii', 'risala'],
  },
  {
    id: 'vies-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quand on voulut imposer aux savants de dire que le Coran est « créé », que répétait l\'imam Aḥmad sous les coups ?',
      ar: 'لما أراد السلطان حمل العلماء على القول بخلق القرآن، ماذا كان الإمام أحمد يردد وهو يُضرب؟',
      en: 'When scholars were to be forced to say that the Quran is "created", what did Imam Aḥmad repeat under the lash?',
    },
    options: [
      { id: 'a', text: { fr: '« Je dirai ce que veut le calife »', ar: 'أقول ما يريد الخليفة', en: '"I will say what the caliph wants"' } },
      { id: 'b', text: { fr: '« Donnez-moi quelque chose du Livre d\'Allah ou de la Sunna de Son Messager, et je le dirai »', ar: 'أعطوني شيئا من كتاب الله أو سنة رسول الله أقول به', en: '"Give me something from the Book of Allah or the Sunna of His Messenger, and I will say it"' } },
      { id: 'c', text: { fr: '« Laissez-moi quitter Bagdad »', ar: 'دعوني أخرج من بغداد', en: '"Let me leave Baghdad"' } },
      { id: 'd', text: { fr: 'Il garda un silence total', ar: 'سكت تماما', en: 'He kept total silence' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Aḥmad fut emprisonné vingt-huit mois et fouetté devant le calife al-Mu\'taṣim, en répétant : « Donnez-moi quelque chose du Livre d\'Allah ou de la Sunna de Son Messager, et je le dirai » (Siyar A\'lām an-Nubalā\', t. 11 p. 251-252).',
      ar: 'حُبس أحمد ثمانية وعشرين شهرا، وضُرب بين يدي المعتصم وهو يقول: أعطوني شيئا من كتاب الله أو سنة رسول الله أقول به (سير أعلام النبلاء، ج 11 ص 251-252).',
      en: 'Aḥmad was imprisoned twenty-eight months and flogged before the caliph al-Mu\'taṣim, repeating: "Give me something from the Book of Allah or the Sunna of His Messenger, and I will say it" (Siyar A\'lām an-Nubalā\', vol. 11 p. 251-252).',
    },
    reference: {
      courseSlug: 'vies-des-savants',
      lessonId: '016-vie-ahmad',
    },
    points: 15,
    tags: ['savants', 'ahmad', 'mihna'],
  },
  {
    id: 'vies-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Arrivé sans argent sur la route de Ṣan\'ā\', chez \'Abd ar-Razzāq, que fit l\'imam Aḥmad ?',
      ar: 'لما نفدت نفقة الإمام أحمد في طريقه إلى عبد الرزاق بصنعاء، ماذا فعل؟',
      en: 'Having run out of money on the road to \'Abd ar-Razzāq in Ṣan\'ā\', what did Imam Aḥmad do?',
    },
    options: [
      { id: 'a', text: { fr: 'Il abandonna son voyage', ar: 'رجع عن رحلته', en: 'He abandoned his journey' } },
      { id: 'b', text: { fr: 'Il emprunta à ses compagnons', ar: 'استدان من أصحابه', en: 'He borrowed from his companions' } },
      { id: 'c', text: { fr: 'Il se loua à des chameliers jusqu\'à Ṣan\'ā\', refusant l\'aide de ses compagnons', ar: 'أكرى نفسه من الجمالين حتى وافى صنعاء، وأبى أن يقبل مواساة أصحابه', en: 'He hired himself out to camel drivers until Ṣan\'ā\', refusing his companions\' help' } },
      { id: 'd', text: { fr: 'Il demanda l\'aumône à la mosquée', ar: 'سأل الناس في المسجد', en: 'He begged at the mosque' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Isḥāq ibn Rāhawayh : « Quand Aḥmad partit chez \'Abd ar-Razzāq, il n\'eut plus d\'argent ; il se loua alors à des chameliers jusqu\'à arriver à Ṣan\'ā\' », et refusa l\'aide de ses compagnons (Siyar A\'lām an-Nubalā\', t. 11 p. 214).',
      ar: 'قال إسحاق بن راهويه: لما خرج أحمد إلى عبد الرزاق، انقطعت به النفقة، فأكرى نفسه من بعض الجمالين إلى أن وافى صنعاء، وعرض عليه أصحابه المواساة، فلم يأخذ (سير أعلام النبلاء، ج 11 ص 214).',
      en: 'Isḥāq ibn Rāhawayh: "When Aḥmad set out for \'Abd ar-Razzāq, his money ran out; so he hired himself out to camel drivers until he reached Ṣan\'ā\'", and refused his companions\' help (Siyar A\'lām an-Nubalā\', vol. 11 p. 214).',
    },
    reference: {
      courseSlug: 'vies-des-savants',
      lessonId: '016-vie-ahmad',
    },
    points: 15,
    tags: ['savants', 'ahmad', 'voyage'],
  },
  {
    id: 'vies-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'a fait la mère d\'ash-Shāfi\'ī, veuve, quand son fils avait deux ans ?',
      ar: 'ماذا فعلت أم الشافعي، وقد ترمّلت، وابنها ابن سنتين؟',
      en: 'What did ash-Shāfi\'ī\'s widowed mother do when her son was two?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle le confia à un oncle à Bagdad', ar: 'تركته عند عمه ببغداد', en: 'She entrusted him to an uncle in Baghdad' } },
      { id: 'b', text: { fr: 'Elle le mit au service d\'un marchand', ar: 'جعلته في خدمة تاجر', en: 'She put him in a merchant\'s service' } },
      { id: 'c', text: { fr: 'Elle resta à Gaza', ar: 'بقيت في غزة', en: 'She stayed in Gaza' } },
      { id: 'd', text: { fr: 'Craignant qu\'il ne soit perdu, elle quitta Gaza avec lui pour La Mecque, le pays de ses ancêtres', ar: 'خافت عليه الضيعة فتحولت به من غزة إلى مكة بلد آبائه', en: 'Fearing he would be lost, she left Gaza with him for Mecca, the land of his ancestors' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Son mari mourut jeune ; « craignant que son fils ne soit perdu », elle quitta Gaza avec lui, à deux ans, pour La Mecque (Siyar A\'lām an-Nubalā\', t. 10 p. 6). Il grandit orphelin et pauvre, et devint l\'imam que l\'on connaît.',
      ar: 'مات أبوه شابا، فنشأ محمد يتيما في حجر أمه، فخافت عليه الضيعة، فتحولت به إلى محتده وهو ابن عامين (سير أعلام النبلاء، ج 10 ص 6).',
      en: 'Her husband died young; "fearing her son would be lost", she left Gaza with him, aged two, for Mecca (Siyar A\'lām an-Nubalā\', vol. 10 p. 6). He grew up an orphan and poor, and became the imam we know.',
    },
    reference: {
      courseSlug: 'vies-des-savants',
      lessonId: '017-femmes-vie-imams',
    },
    points: 15,
    tags: ['savants', 'meres', 'shafii'],
  },
  // --- Questions Difficiles (2) ---
  {
    id: 'vies-q009',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Qu\'écrit adh-Dhahabī de la science de \'Ā\'isha, mère des croyants ?',
      ar: 'ماذا كتب الذهبي في علم عائشة أم المؤمنين؟',
      en: 'What does adh-Dhahabī write about the knowledge of \'Ā\'isha, mother of the believers?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'elle rapportait peu de hadiths', ar: 'أنها كانت قليلة الرواية', en: 'That she narrated few hadiths' } },
      { id: 'b', text: { fr: 'Qu\'il ne connaît, dans la communauté et même parmi toutes les femmes, aucune femme plus savante qu\'elle ; son Musnad atteint 2 210 hadiths', ar: 'لا يعلم في أمة محمد ﷺ بل ولا في النساء مطلقا امرأة أعلم منها، وبلغ مسندها ألفين ومائتين وعشرة أحاديث', en: 'That he knows, in the community and even among all women, no woman more learned than her; her Musnad reaches 2,210 hadiths' } },
      { id: 'c', text: { fr: 'Qu\'elle n\'enseignait qu\'aux femmes', ar: 'أنها لم تعلّم إلا النساء', en: 'That she taught only women' } },
      { id: 'd', text: { fr: 'Qu\'elle n\'avait pas d\'élèves', ar: 'أنه لم يكن لها تلاميذ', en: 'That she had no students' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Adh-Dhahabī : « Je ne connais, dans la communauté de Muḥammad ﷺ, et même parmi toutes les femmes, aucune femme plus savante qu\'elle » ; son Musnad atteint 2 210 hadiths (Siyar A\'lām an-Nubalā\', t. 2 p. 139-140). Son élève \'Amra fut une source des maîtres de Mālik (t. 4 p. 507-508).',
      ar: 'قال الذهبي: ولا أعلم في أمة محمد ﷺ بل ولا في النساء مطلقا امرأة أعلم منها، وذكر أن مسندها يبلغ ألفين ومائتين وعشرة أحاديث (سير أعلام النبلاء، ج 2 ص 139-140).',
      en: 'Adh-Dhahabī: "I know of no woman in the community of Muḥammad ﷺ, nor indeed among all women, more learned than her"; her Musnad reaches 2,210 hadiths (Siyar A\'lām an-Nubalā\', vol. 2 p. 139-140). Her student \'Amra was a source for Mālik\'s teachers (vol. 4 p. 507-508).',
    },
    reference: {
      courseSlug: 'vies-des-savants',
      lessonId: '018-femmes-juristes',
    },
    points: 20,
    tags: ['savants', 'aisha', 'femmes-savantes'],
  },
  {
    id: 'vies-q010',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Auprès de quel maître Abū Ḥanīfa apprit-il le fiqh, en l\'accompagnant dix-huit ans ?',
      ar: 'عند أي شيخ تفقه أبو حنيفة ولازمه ثماني عشرة سنة؟',
      en: 'With which teacher did Abū Ḥanīfa learn fiqh, accompanying him for eighteen years?',
    },
    options: [
      { id: 'a', text: { fr: 'Ḥammād ibn Abī Sulaymān', ar: 'حماد بن أبي سليمان', en: 'Ḥammād ibn Abī Sulaymān' } },
      { id: 'b', text: { fr: 'Mālik ibn Anas', ar: 'مالك بن أنس', en: 'Mālik ibn Anas' } },
      { id: 'c', text: { fr: 'Ash-Shāfi\'ī', ar: 'الشافعي', en: 'Ash-Shāfi\'ī' } },
      { id: 'd', text: { fr: 'Aḥmad ibn Ḥanbal', ar: 'أحمد بن حنبل', en: 'Aḥmad ibn Ḥanbal' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Auprès de lui, il apprit le fiqh » : Ḥammād ibn Abī Sulaymān, qu\'il accompagna dix-huit ans ; son plus grand maître, selon ce qu\'il disait, était \'Aṭā\' ibn Abī Rabāḥ (Siyar A\'lām an-Nubalā\', t. 6 p. 391 et 398). Mālik, ash-Shāfi\'ī et Aḥmad vinrent après lui.',
      ar: 'قال أبو حنيفة: فجعلت على نفسي ألا أفارق حمادا حتى يموت، فصحبته ثماني عشرة سنة (سير أعلام النبلاء، ج 6 ص 398)، وكان أكبر شيوخه عنده عطاء بن أبي رباح (ج 6 ص 391).',
      en: '"With him he learned fiqh": Ḥammād ibn Abī Sulaymān, whom he accompanied for eighteen years; his greatest teacher, by his own account, was \'Aṭā\' ibn Abī Rabāḥ (Siyar A\'lām an-Nubalā\', vol. 6 p. 391 and 398). Mālik, ash-Shāfi\'ī and Aḥmad came after him.',
    },
    reference: {
      courseSlug: 'vies-des-savants',
      lessonId: '013-vie-abu-hanifa',
    },
    points: 20,
    tags: ['savants', 'abu-hanifa', 'maitres'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizViesDesSavants: Quiz = {
  id: 'quiz-vies-des-savants',
  type: 'module',
  courseSlug: 'vies-des-savants',
  level: 'beginner',
  title: {
    fr: 'Quiz : Vies des Savants',
    ar: 'اختبار: سير العلماء',
    en: 'Quiz: Lives of the Scholars',
  },
  description: {
    fr: 'Testez vos connaissances sur la vie des quatre imams, les femmes qui les ont élevés et accompagnés, et les femmes savantes des premiers siècles.',
    ar: 'اختبر معلوماتك عن سير الأئمة الأربعة والنساء اللاتي ربّينهم ورافقنهم والعالمات في القرون الأولى.',
    en: 'Test your knowledge of the lives of the four imams, the women who raised and supported them, and the women scholars of the first centuries.',
  },
  instructions: {
    fr: 'Chaque explication donne sa source : l\'ouvrage, le tome et la page (Siyar A\'lām an-Nubalā\', éd. ar-Risāla). Pour aller plus loin, étudie auprès des savants et des enseignants de confiance.',
    ar: 'كل شرح يذكر مصدره: الكتاب والجزء والصفحة (سير أعلام النبلاء، طبعة الرسالة). وللاستزادة ادرس على العلماء والمعلمين الموثوقين.',
    en: 'Each explanation gives its source: book, volume and page (Siyar A\'lām an-Nubalā\', ar-Risāla ed.). To go further, study with trusted scholars and teachers.',
  },
  questions,
  duration: 8,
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

export default quizViesDesSavants;
