/**
 * Quiz Fiqh - La Famille
 *
 * Ce quiz porte sur les quatorze leçons du cours vérifié (fiqh-famille) : le
 * mariage et ses piliers, les fiançailles, mariages valides et nuls, droits des
 * époux, désaccords, divorce et ses formes, 'idda, reprise, khul', garde des
 * enfants, entretien, filiation et allaitement. Chaque explication cite sa
 * preuve : Coran ou hadith authentique numéroté.
 *
 * Niveau : Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'famille-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'D\'après le verset de la sourate Ar-Rūm, qu\'Allah a-t-Il mis entre les époux ?',
      ar: 'ماذا جعل الله بين الزوجين بحسب آية سورة الروم؟',
      en: 'According to the verse of Sūrat Ar-Rūm, what has Allah placed between spouses?',
    },
    options: [
      { id: 'a', text: { fr: 'La rivalité', ar: 'التنافس', en: 'Rivalry' } },
      { id: 'b', text: { fr: 'De l\'affection et de la bonté', ar: 'مودة ورحمة', en: 'Affection and mercy' } },
      { id: 'c', text: { fr: 'La crainte', ar: 'الخوف', en: 'Fear' } },
      { id: 'd', text: { fr: 'Un contrat commercial', ar: 'عقد تجارة', en: 'A commercial contract' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Et parmi Ses signes Il a créé de vous, pour vous, des épouses pour que vous viviez en tranquillité avec elles et Il a mis entre vous de l\'affection et de la bonté » [Ar-Rum : 21].',
      ar: '﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً ﴾ [الروم: 21].',
      en: '"And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy" [Ar-Rum : 21].',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-001',
    },
    points: 10,
    tags: ['famille', 'mariage', 'coran'],
  },
  {
    id: 'famille-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'La jeune fille vierge n\'est mariée qu\'après avoir donné sa permission. Comment le Prophète ﷺ a-t-il dit que s\'exprime cette permission ?',
      ar: 'لا تُنكح البكر حتى تستأذن. فكيف بيّن النبي ﷺ إذنها؟',
      en: 'The virgin is not married until she gives her permission. How did the Prophet ﷺ say this permission is expressed?',
    },
    options: [
      { id: 'a', text: { fr: 'Par une signature devant notaire', ar: 'بتوقيع أمام موثق', en: 'By a signature before a notary' } },
      { id: 'b', text: { fr: 'Par la parole de son père seulement', ar: 'بقول أبيها وحده', en: 'By her father\'s word alone' } },
      { id: 'c', text: { fr: 'Par son silence', ar: 'أن تسكت', en: 'By her silence' } },
      { id: 'd', text: { fr: 'Elle n\'a pas à être consultée', ar: 'لا تُستأذن', en: 'She need not be consulted' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« La femme qui a déjà été mariée n\'est mariée qu\'après avoir été consultée, et la vierge n\'est mariée qu\'après avoir donné sa permission. » On demanda : « Comment est sa permission ? » Il dit : « Qu\'elle se taise » (al-Bukhārī 5136). Il annula le mariage imposé à Khansā\' (al-Bukhārī 5138).',
      ar: 'قالوا: يا رسول الله، وكيف إذنها؟ قال: « أَنْ تَسْكُتَ » (البخاري 5136)، وردّ النبي ﷺ نكاح خنساء التي زُوّجت وهي كارهة (البخاري 5138).',
      en: '"A previously married woman is not married until she is consulted, and a virgin is not married until she gives her permission." They asked: "How is her permission?" He said: "That she stays silent" (al-Bukhārī 5136). He annulled the marriage imposed on Khansā\' (al-Bukhārī 5138).',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-003',
    },
    points: 10,
    tags: ['famille', 'consentement'],
  },
  {
    id: 'famille-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'À qui l\'enfant est-il rattaché, d\'après la parole du Prophète ﷺ ?',
      ar: 'لمن يُنسب الولد بحسب قول النبي ﷺ؟',
      en: 'To whom is the child attributed, according to the Prophet\'s ﷺ statement?',
    },
    options: [
      { id: 'a', text: { fr: 'Au lit conjugal (al-firāsh)', ar: 'للفراش', en: 'To the marriage bed (al-firāsh)' } },
      { id: 'b', text: { fr: 'À celui qui le revendique en premier', ar: 'لمن ادّعاه أولا', en: 'To whoever claims him first' } },
      { id: 'c', text: { fr: 'À la ressemblance physique', ar: 'للشبه', en: 'To physical resemblance' } },
      { id: 'd', text: { fr: 'À la tribu de sa mère', ar: 'لقبيلة أمه', en: 'To his mother\'s tribe' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« L\'enfant appartient au lit conjugal, et au fornicateur la pierre » (al-Bukhārī 2053) : la filiation s\'établit par le mariage.',
      ar: 'قال النبي ﷺ: « الْوَلَدُ لِلْفِرَاشِ، وَلِلْعَاهِرِ الْحَجَرُ » (البخاري 2053).',
      en: '"The child belongs to the marriage bed, and the fornicator gets the stone" (al-Bukhārī 2053): filiation is established by marriage.',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-004',
    },
    points: 10,
    tags: ['famille', 'filiation'],
  },
  {
    id: 'famille-q004',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Pendant les fiançailles, le prétendant peut s\'isoler avec sa fiancée, puisqu\'ils vont se marier.',
      ar: 'يجوز للخاطب أن يخلو بمخطوبته لأنهما سيتزوجان.',
      en: 'During the engagement, the suitor may be alone with his fiancée, since they are going to marry.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: false,
    explanation: {
      fr: 'Faux. Les fiançailles ne sont pas le mariage : « Qu\'aucun homme ne s\'isole avec une femme, sauf en présence d\'un proche parent (maḥram) » (al-Bukhārī 5233).',
      ar: 'خطأ، فالخطبة ليست زواجا: « لاَ يَخْلُوَنَّ رَجُلٌ بِامْرَأَةٍ إِلاَّ مَعَ ذِي مَحْرَمٍ » (البخاري 5233).',
      en: 'False. Engagement is not marriage: "No man may be alone with a woman except in the presence of a maḥram" (al-Bukhārī 5233).',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-002',
    },
    points: 10,
    tags: ['famille', 'khitba'],
  },
  {
    id: 'famille-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que vaut la dépense qu\'un homme fait pour sa famille en espérant la récompense d\'Allah ?',
      ar: 'ما حكم نفقة الرجل على أهله يحتسبها عند الله؟',
      en: 'What is the spending a man makes on his family, hoping for Allah\'s reward, worth?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien de plus qu\'un devoir', ar: 'ليست إلا واجبا', en: 'Nothing more than a duty' } },
      { id: 'b', text: { fr: 'Elle annule ses autres aumônes', ar: 'تبطل صدقاته الأخرى', en: 'It cancels his other charity' } },
      { id: 'c', text: { fr: 'Elle n\'est récompensée que si la famille est pauvre', ar: 'لا يؤجر عليها إلا إن كان أهله فقراء', en: 'It is rewarded only if the family is poor' } },
      { id: 'd', text: { fr: 'C\'est pour lui une aumône', ar: 'هي له صدقة', en: 'It is charity for him' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Quand l\'homme dépense pour sa famille en espérant la récompense d\'Allah, c\'est pour lui une aumône » (al-Bukhārī 55).',
      ar: 'قال النبي ﷺ: « إِذَا أَنْفَقَ الرَّجُلُ عَلَى أَهْلِهِ يَحْتَسِبُهَا فَهُوَ لَهُ صَدَقَةٌ » (البخاري 55).',
      en: '"When a man spends on his family hoping for Allah\'s reward, it is charity for him" (al-Bukhārī 55).',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-013',
    },
    points: 10,
    tags: ['famille', 'nafaqa'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'famille-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'D\'après \'Ā\'isha, combien de tétées connues établissent la parenté de lait ?',
      ar: 'كم رضعة معلومة تحرّم بحسب حديث عائشة؟',
      en: 'According to \'Ā\'isha, how many known feedings establish milk kinship?',
    },
    options: [
      { id: 'a', text: { fr: 'Une seule succion', ar: 'مصة واحدة', en: 'A single suck' } },
      { id: 'b', text: { fr: 'Cinq tétées connues', ar: 'خمس رضعات معلومات', en: 'Five known feedings' } },
      { id: 'c', text: { fr: 'Dix tétées', ar: 'عشر رضعات', en: 'Ten feedings' } },
      { id: 'd', text: { fr: 'Un mois d\'allaitement', ar: 'رضاع شهر', en: 'A month of nursing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ā\'isha : il avait été révélé « dix tétées connues qui rendent interdit », puis elles furent abrogées par cinq tétées connues (Muslim 1452). Et « une ou deux succions ne rendent pas interdit » (Muslim 1450).',
      ar: 'قالت عائشة: « عَشْرُ رَضَعَاتٍ مَعْلُومَاتٍ يُحَرِّمْنَ ثُمَّ نُسِخْنَ بِخَمْسٍ مَعْلُومَاتٍ » (مسلم 1452)، و« لاَ تُحَرِّمُ الْمَصَّةُ وَالْمَصَّتَانِ » (مسلم 1450).',
      en: '\'Ā\'isha: it had been revealed "ten known feedings make unlawful", then they were abrogated by five known feedings (Muslim 1452). And "one or two sucks do not make unlawful" (Muslim 1450).',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-014',
    },
    points: 15,
    tags: ['famille', 'allaitement'],
  },
  {
    id: 'famille-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'est-ce que le mariage shighār, interdit par le Prophète ﷺ ?',
      ar: 'ما نكاح الشغار الذي نهى عنه النبي ﷺ؟',
      en: 'What is the shighār marriage forbidden by the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: 'Un homme marie sa fille à un autre, à condition que celui-ci lui marie la sienne, sans dot entre eux', ar: 'أن يزوّج الرجل ابنته على أن يزوّجه الآخر ابنته، ليس بينهما صداق', en: 'A man marries his daughter to another on condition that the other marries him his own, with no dowry between them' } },
      { id: 'b', text: { fr: 'Un mariage à durée limitée', ar: 'نكاح إلى أجل', en: 'A marriage for a limited time' } },
      { id: 'c', text: { fr: 'Un mariage sans témoins', ar: 'نكاح بلا شهود', en: 'A marriage without witnesses' } },
      { id: 'd', text: { fr: 'Un mariage avec deux femmes le même jour', ar: 'التزوج بامرأتين في يوم واحد', en: 'Marrying two women on the same day' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Prophète ﷺ interdit le shighār : « qu\'un homme marie sa fille à condition que l\'autre lui marie sa fille, sans dot entre eux » (al-Bukhārī 5112, Muslim 1415).',
      ar: 'نهى رسول الله ﷺ عن الشغار، « وَالشِّغَارُ أَنْ يُزَوِّجَ الرَّجُلُ ابْنَتَهُ عَلَى أَنْ يُزَوِّجَهُ الآخَرُ ابْنَتَهُ، لَيْسَ بَيْنَهُمَا صَدَاقٌ » (البخاري 5112، مسلم 1415).',
      en: 'The Prophet ﷺ forbade shighār: "that a man marries his daughter on condition that the other marries him his daughter, with no dowry between them" (al-Bukhārī 5112, Muslim 1415).',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-004',
    },
    points: 15,
    tags: ['famille', 'shighar'],
  },
  {
    id: 'famille-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Hind se plaignit qu\'Abū Sufyān ne lui donnait pas assez pour elle et son enfant. Que lui permit le Prophète ﷺ ?',
      ar: 'شكت هند أن أبا سفيان لا يعطيها ما يكفيها وولدها. فبم أذن لها النبي ﷺ؟',
      en: 'Hind complained that Abū Sufyān did not give her enough for herself and her child. What did the Prophet ﷺ allow her?',
    },
    options: [
      { id: 'a', text: { fr: 'De quitter le foyer', ar: 'أن تترك البيت', en: 'To leave the home' } },
      { id: 'b', text: { fr: 'De demander le divorce aussitôt', ar: 'أن تطلب الطلاق فورا', en: 'To ask for divorce at once' } },
      { id: 'c', text: { fr: 'De ne plus lui obéir', ar: 'ألا تطيعه', en: 'To stop obeying him' } },
      { id: 'd', text: { fr: 'De prendre ce qui lui suffit, à elle et à son enfant, selon l\'usage', ar: 'أن تأخذ ما يكفيها وولدها بالمعروف', en: 'To take what suffices her and her child, according to custom' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Prends ce qui te suffit, à toi et à ton enfant, selon l\'usage » (al-Bukhārī 5364). La dépense pour l\'épouse et les enfants est un droit, selon les moyens du mari [At-Talaq : 7].',
      ar: 'قال النبي ﷺ: « خُذِي مَا يَكْفِيكِ وَوَلَدَكِ بِالْمَعْرُوفِ » (البخاري 5364)، والنفقة على قدر سعة الزوج [الطلاق: 7].',
      en: '"Take what suffices you and your child, according to custom" (al-Bukhārī 5364). Spending on wife and children is a right, according to the husband\'s means [At-Talaq : 7].',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-005',
    },
    points: 15,
    tags: ['famille', 'droits', 'nafaqa'],
  },
  {
    id: 'famille-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que rapporte \'Ā\'isha sur la conduite du Prophète ﷺ envers les femmes et les serviteurs ?',
      ar: 'ماذا روت عائشة عن معاملة النبي ﷺ للنساء والخدم؟',
      en: 'What does \'Ā\'isha report about the Prophet\'s ﷺ conduct towards women and servants?',
    },
    options: [
      { id: 'a', text: { fr: 'Il n\'a jamais frappé de sa main ni une femme ni un serviteur', ar: 'ما ضرب بيده شيئا قط، ولا امرأة ولا خادما', en: 'He never struck anything with his hand, neither a woman nor a servant' } },
      { id: 'b', text: { fr: 'Il les corrigeait sévèrement', ar: 'كان يؤدّبهم بشدة', en: 'He disciplined them harshly' } },
      { id: 'c', text: { fr: 'Il ne leur adressait pas la parole', ar: 'كان لا يكلمهم', en: 'He did not speak to them' } },
      { id: 'd', text: { fr: 'Il laissait les autres les frapper', ar: 'كان يترك غيره يضربهم', en: 'He let others strike them' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Le Messager d\'Allah ﷺ n\'a jamais rien frappé de sa main, ni une femme ni un serviteur, sauf en combattant dans le sentier d\'Allah » (Muslim 2328).',
      ar: 'قالت عائشة: « مَا ضَرَبَ رَسُولُ اللَّهِ ﷺ شَيْئًا قَطُّ بِيَدِهِ وَلاَ امْرَأَةً وَلاَ خَادِمًا إِلاَّ أَنْ يُجَاهِدَ فِي سَبِيلِ اللَّهِ » (مسلم 2328).',
      en: '"The Messenger of Allah ﷺ never struck anything with his hand, neither a woman nor a servant, except when fighting in the path of Allah" (Muslim 2328).',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-006',
    },
    points: 15,
    tags: ['famille', 'nushuz', 'exemple-prophetique'],
  },
  {
    id: 'famille-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Un homme pense en lui-même à divorcer, sans le dire ni l\'écrire. Son divorce compte-t-il ?',
      ar: 'حدّث رجل نفسه بالطلاق ولم يتكلم به ولم يكتبه. فهل يقع طلاقه؟',
      en: 'A man thinks to himself of divorcing, without saying or writing it. Does his divorce count?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, dès qu\'il y pense', ar: 'نعم بمجرد التفكير', en: 'Yes, as soon as he thinks it' } },
      { id: 'b', text: { fr: 'Oui, s\'il y pense trois fois', ar: 'نعم إن فكر ثلاثا', en: 'Yes, if he thinks it three times' } },
      { id: 'c', text: { fr: 'Non : Allah a pardonné à cette communauté ce que les âmes se disent, tant qu\'on ne l\'a pas fait ou dit', ar: 'لا: تجاوز الله عن الأمة ما حدّثت به أنفسها ما لم تعمل أو تتكلم', en: 'No: Allah has pardoned this community what souls say to themselves, as long as it is not acted upon or spoken' } },
      { id: 'd', text: { fr: 'Cela dépend de l\'humeur de l\'épouse', ar: 'يتوقف على حال الزوجة', en: 'It depends on the wife\'s mood' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Allah a pardonné à ma communauté ce que leur âme leur suggère, tant qu\'ils ne l\'ont pas fait ou dit » (al-Bukhārī 5269, Muslim 127).',
      ar: 'قال النبي ﷺ: « إِنَّ اللَّهَ تَجَاوَزَ عَنْ أُمَّتِي مَا حَدَّثَتْ بِهِ أَنْفُسَهَا، مَا لَمْ تَعْمَلْ أَوْ تَتَكَلَّمْ » (البخاري 5269، مسلم 127).',
      en: '"Allah has pardoned my community what their souls whisper to them, as long as they do not act on it or speak of it" (al-Bukhārī 5269, Muslim 127).',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-007',
    },
    points: 15,
    tags: ['famille', 'talaq', 'intention'],
  },
  {
    id: 'famille-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quand prend fin la période d\'attente (\'idda) d\'une femme enceinte ?',
      ar: 'متى تنتهي عدة المرأة الحامل؟',
      en: 'When does the waiting period (\'idda) of a pregnant woman end?',
    },
    options: [
      { id: 'a', text: { fr: 'Après trois mois exactement', ar: 'بعد ثلاثة أشهر تماما', en: 'After exactly three months' } },
      { id: 'b', text: { fr: 'Après quatre mois et dix jours dans tous les cas', ar: 'بعد أربعة أشهر وعشر في كل حال', en: 'After four months and ten days in all cases' } },
      { id: 'c', text: { fr: 'Après trois cycles', ar: 'بعد ثلاثة قروء', en: 'After three cycles' } },
      { id: 'd', text: { fr: 'À l\'accouchement', ar: 'بوضع الحمل', en: 'At childbirth' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Et quant à celles qui sont enceintes, leur période d\'attente se terminera à leur accouchement » [At-Talaq : 4]. Subay\'a, veuve enceinte, accoucha peu après la mort de son mari, et le Prophète ﷺ lui permit de se remarier (Muslim 1484).',
      ar: '﴿ وَأُولَاتُ الْأَحْمَالِ أَجَلُهُنَّ أَنْ يَضَعْنَ حَمْلَهُنَّ ﴾ [الطلاق: 4]، وأفتى النبي ﷺ سبيعة، وقد وضعت بعد وفاة زوجها، بأنها قد حلّت (مسلم 1484).',
      en: '"And for those who are pregnant, their term is until they give birth" [At-Talaq : 4]. Subay\'a, a pregnant widow, gave birth shortly after her husband\'s death, and the Prophet ﷺ allowed her to remarry (Muslim 1484).',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-009',
    },
    points: 15,
    tags: ['famille', 'idda'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'famille-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Ibn \'Umar divorça sa femme pendant ses règles. Qu\'ordonna le Prophète ﷺ ?',
      ar: 'طلّق ابن عمر امرأته وهي حائض. فبم أمر النبي ﷺ؟',
      en: 'Ibn \'Umar divorced his wife during her menses. What did the Prophet ﷺ order?',
    },
    options: [
      { id: 'a', text: { fr: 'Que le divorce était nul et sans effet aucun', ar: 'أن الطلاق لغو لا أثر له', en: 'That the divorce was void with no effect at all' } },
      { id: 'b', text: { fr: 'Qu\'il la reprenne, la garde jusqu\'à ce qu\'elle soit pure, ait ses règles puis redevienne pure ; ensuite, qu\'il la garde ou divorce avant de la toucher', ar: 'أن يراجعها ثم يمسكها حتى تطهر ثم تحيض ثم تطهر، ثم إن شاء أمسك وإن شاء طلّق قبل أن يمس', en: 'That he take her back and keep her until she is pure, menstruates, then becomes pure again; then keep her or divorce her before touching her' } },
      { id: 'c', text: { fr: 'Qu\'il paie une expiation', ar: 'أن يكفّر', en: 'That he pay an expiation' } },
      { id: 'd', text: { fr: 'Qu\'elle commence aussitôt sa \'idda', ar: 'أن تبدأ عدتها فورا', en: 'That she begin her \'idda at once' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Ordonne-lui de la reprendre, puis de la garder jusqu\'à ce qu\'elle soit pure, puis qu\'elle ait ses règles, puis qu\'elle soit pure ; ensuite, s\'il veut, il la garde, et s\'il veut, il divorce avant de la toucher. C\'est la \'idda selon laquelle Allah a ordonné de divorcer des femmes » (al-Bukhārī 5251, Muslim 1471). Ce divorce lui fut compté (al-Bukhārī 5253).',
      ar: 'قال النبي ﷺ: « مُرْهُ فَلْيُرَاجِعْهَا، ثُمَّ لِيُمْسِكْهَا حَتَّى تَطْهُرَ، ثُمَّ تَحِيضَ، ثُمَّ تَطْهُرَ » (البخاري 5251، مسلم 1471)، وحُسبت عليه تطليقة (البخاري 5253).',
      en: '"Tell him to take her back, then keep her until she becomes pure, then menstruates, then becomes pure; then, if he wishes, he keeps her, and if he wishes, he divorces her before touching her. That is the \'idda by which Allah commanded that women be divorced" (al-Bukhārī 5251, Muslim 1471). The divorce was counted against him (al-Bukhārī 5253).',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-008',
    },
    points: 20,
    tags: ['famille', 'talaq-sunni'],
  },
  {
    id: 'famille-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'La femme de Thābit ibn Qays ne lui reprochait rien, mais ne pouvait plus vivre avec lui. Que lui demanda le Prophète ﷺ ?',
      ar: 'كانت امرأة ثابت بن قيس لا تعتب عليه في خلق ولا دين، لكنها لم تطق البقاء معه. فماذا سألها النبي ﷺ؟',
      en: 'Thābit ibn Qays\'s wife had nothing against him, but could no longer live with him. What did the Prophet ﷺ ask her?',
    },
    options: [
      { id: 'a', text: { fr: '« Rends-tu son jardin ? » Elle accepta, et il lui fut dit de la laisser par un divorce', ar: 'أتردّين عليه حديقته؟ فقالت: نعم، فأمره أن يطلقها', en: '"Will you give back his garden?" She agreed, and he was told to release her by a divorce' } },
      { id: 'b', text: { fr: 'De patienter une année encore', ar: 'أن تصبر سنة أخرى', en: 'To wait one more year' } },
      { id: 'c', text: { fr: 'De verser une amende au trésor', ar: 'أن تدفع غرامة لبيت المال', en: 'To pay a fine to the treasury' } },
      { id: 'd', text: { fr: 'De trouver d\'abord un autre mari', ar: 'أن تجد زوجا آخر أولا', en: 'To find another husband first' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Rends-tu son jardin ? » — « Oui. » Il dit à Thābit : « Accepte le jardin et divorce-la d\'un divorce » (al-Bukhārī 5273). C\'est le khul\' du verset : « alors ils ne commettent aucun péché si la femme se rachète avec quelque bien » [Al-Baqara : 229].',
      ar: 'قال النبي ﷺ: « أَتَرُدِّينَ عَلَيْهِ حَدِيقَتَهُ » قالت: نعم، فقال لثابت: « اقْبَلِ الْحَدِيقَةَ وَطَلِّقْهَا تَطْلِيقَةً » (البخاري 5273)، وهو الخلع ﴿ فَلَا جُنَاحَ عَلَيْهِمَا فِيمَا افْتَدَتْ بِهِ ﴾ [البقرة: 229].',
      en: '"Will you give back his garden?" — "Yes." He told Thābit: "Accept the garden and divorce her once" (al-Bukhārī 5273). This is the khul\' of the verse: "there is no blame upon either of them concerning that by which she ransoms herself" [Al-Baqara : 229].',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-011',
    },
    points: 20,
    tags: ['famille', 'khul'],
  },
  {
    id: 'famille-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'La fille de Ḥamza fut réclamée par \'Alī, Zayd et Ja\'far. À qui le Prophète ﷺ confia-t-il sa garde, et pourquoi ?',
      ar: 'اختصم في ابنة حمزة علي وزيد وجعفر. فلمن قضى بها النبي ﷺ، ولماذا؟',
      en: 'Ḥamza\'s daughter was claimed by \'Alī, Zayd and Ja\'far. To whom did the Prophet ﷺ give her custody, and why?',
    },
    options: [
      { id: 'a', text: { fr: 'À \'Alī, son cousin le plus âgé', ar: 'لعلي لأنه أكبرهم', en: 'To \'Alī, her eldest cousin' } },
      { id: 'b', text: { fr: 'À Zayd, parce qu\'il l\'avait ramenée', ar: 'لزيد لأنه حملها', en: 'To Zayd, because he had brought her' } },
      { id: 'c', text: { fr: 'À sa tante maternelle, épouse de Ja\'far : « La tante maternelle a le rang de la mère »', ar: 'لخالتها زوجة جعفر: « الخالة بمنزلة الأم »', en: 'To her maternal aunt, Ja\'far\'s wife: "The maternal aunt has the rank of the mother"' } },
      { id: 'd', text: { fr: 'Il la laissa choisir seule', ar: 'خيّرها وحدها', en: 'He let her choose alone' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Il trancha en faveur de sa tante maternelle et dit : « La tante maternelle a le rang de la mère » (al-Bukhārī 2699). La garde suit l\'intérêt de l\'enfant : « La mère n\'a pas à subir de dommage à cause de son enfant, ni le père, à cause de son enfant » [Al-Baqara : 233].',
      ar: 'قضى بها النبي ﷺ لخالتها وقال: « الْخَالَةُ بِمَنْزِلَةِ الأُمِّ » (البخاري 2699)، و﴿ لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا وَلَا مَوْلُودٌ لَهُ بِوَلَدِهِ ﴾ [البقرة: 233].',
      en: 'He ruled in favour of her maternal aunt and said: "The maternal aunt has the rank of the mother" (al-Bukhārī 2699). Custody follows the child\'s interest: "No mother should be harmed through her child, and no father through his child" [Al-Baqara : 233].',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-012',
    },
    points: 20,
    tags: ['famille', 'hadana'],
  },
  {
    id: 'famille-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'La sœur de Ma\'qil ibn Yasār fut divorcée ; sa \'idda terminée, son ancien mari la redemanda en mariage et Ma\'qil refusa. Que se passa-t-il ?',
      ar: 'طُلّقت أخت معقل بن يسار، فلما انقضت عدتها خطبها زوجها الأول فأبى معقل. فماذا حدث؟',
      en: 'Ma\'qil ibn Yasār\'s sister was divorced; when her \'idda ended her former husband asked for her hand again and Ma\'qil refused. What happened?',
    },
    options: [
      { id: 'a', text: { fr: 'Le Prophète ﷺ approuva son refus', ar: 'أقرّ النبي ﷺ رفضه', en: 'The Prophet ﷺ approved his refusal' } },
      { id: 'b', text: { fr: 'Allah révéla : « ne les empêchez pas de renouer avec leurs époux » ; Ma\'qil renonça à son orgueil et se soumit', ar: 'نزل قوله تعالى ﴿ فَلَا تَعْضُلُوهُنَّ ﴾، فترك معقل الحمية وانقاد لأمر الله', en: 'Allah revealed: "do not prevent them from remarrying their [former] husbands"; Ma\'qil gave up his pride and submitted' } },
      { id: 'c', text: { fr: 'Le mari reprit son épouse par simple raj\'a', ar: 'راجعها زوجها رجعة', en: 'The husband took her back by simple raj\'a' } },
      { id: 'd', text: { fr: 'Elle dut épouser un autre homme d\'abord', ar: 'لزمها أن تتزوج غيره أولا', en: 'She had to marry another man first' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Allah révéla : « alors ne les empêchez pas de renouer avec leurs époux, s\'ils s\'agréent l\'un l\'autre » [Al-Baqara : 232] ; le Prophète ﷺ le récita à Ma\'qil, qui renonça à sa colère (al-Bukhārī 5331). Après la \'idda, plus de raj\'a : il faut un nouveau mariage.',
      ar: 'فأنزل الله ﴿ وَإِذَا طَلَّقْتُمُ النِّسَاءَ فَبَلَغْنَ أَجَلَهُنَّ فَلَا تَعْضُلُوهُنَّ ﴾ [البقرة: 232]، فدعاه النبي ﷺ فقرأ عليه، « فَتَرَكَ الْحَمِيَّةَ وَاسْتَقَادَ لأَمْرِ اللَّهِ » (البخاري 5331).',
      en: 'Allah revealed: "do not prevent them from remarrying their [former] husbands if they agree among themselves on an acceptable basis" [Al-Baqara : 232]; the Prophet ﷺ recited it to Ma\'qil, who gave up his anger (al-Bukhārī 5331). After the \'idda there is no raj\'a: a new marriage is needed.',
    },
    reference: {
      courseSlug: 'fiqh-famille',
      lessonId: 'famille-010',
    },
    points: 20,
    tags: ['famille', 'raja', 'remariage'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizFamille: Quiz = {
  id: 'quiz-fiqh-famille',
  type: 'module',
  courseSlug: 'fiqh-famille',
  level: 'intermediate',
  title: {
    fr: 'Quiz : Le Fiqh de la Famille',
    ar: 'اختبار: فقه الأسرة',
    en: 'Quiz: Family Fiqh',
  },
  description: {
    fr: 'Testez vos connaissances sur le mariage, les droits des époux, le divorce, la \'idda, le khul\', la garde des enfants, l\'entretien, la filiation et l\'allaitement.',
    ar: 'اختبر معلوماتك عن الزواج وحقوق الزوجين والطلاق والعدة والخلع والحضانة والنفقة والنسب والرضاع.',
    en: 'Test your knowledge of marriage, spouses\' rights, divorce, \'idda, khul\', child custody, maintenance, filiation and nursing.',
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
  createdAt: '2026-12-08',
  updatedAt: '2026-12-08',
};

export default quizFamille;
