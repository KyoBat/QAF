/**
 * Examen Final - Aqeedah (Croyance Islamique)
 *
 * Réécrit le 8 décembre 2026 sur les trois cours d'aqîda vérifiés (niveau 1,
 * niveau 2 et Aqîda avancée, fr/ar/en alignés) : 65 questions, mêmes
 * identifiants, niveaux et points ; chaque explication cite sa preuve (Coran,
 * hadith numéroté du corpus, ou ouvrage nommé : al-Ibāna al-Kubrā d'Ibn Baṭṭa,
 * al-'Aqīda al-Wāsiṭiyya et Qā'ida Jalīla d'Ibn Taymiyya, Shifā' al-'Alīl
 * d'Ibn al-Qayyim, al-I'tiṣām d'ash-Shāṭibī). Les questions que les cours
 * n'enseignent pas (théorie de l'évolution, laïcité, jihad, Mawlid, Mahdi,
 * chiisme, écoles théologiques) sont remplacées par des questions du cours ;
 * les catégories « defis-modernes » et « soufisme » deviennent « doutes » et
 * « tawassul ».
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Tawḥīd (Aqîda 1, leçon 14 ; Aqîda 2, leçons 2 et 3 ; Aqîda avancée, leçon 2)
// ============================================

const tawhidQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-tawhid-001',
    question: {
      fr: 'Selon Ibn Baṭṭa (al-Ibāna al-Kubrā), sur quelles trois choses repose la foi en Allah ?',
      ar: 'على أي ثلاثة أمور يقوم الإيمان بالله عند ابن بطة في الإبانة الكبرى؟',
      en: 'According to Ibn Baṭṭa (al-Ibāna al-Kubrā), on which three things does faith in Allah rest?',
    },
    options: [
      { id: 'a', text: { fr: 'Croire qu\'Il existe, qu\'Il est Unique, et qu\'Il est décrit par Ses attributs', ar: 'الإيمان بوجوده، وبوحدانيته، وبأنه موصوف بصفاته', en: 'Believing that He exists, that He is One, and that He is described by His attributes' } },
      { id: 'b', text: { fr: 'Croire seulement qu\'Il existe', ar: 'الإيمان بوجوده فقط', en: 'Believing only that He exists' } },
      { id: 'c', text: { fr: 'Prier, jeûner et donner l\'aumône', ar: 'الصلاة والصيام والصدقة', en: 'Praying, fasting and giving charity' } },
      { id: 'd', text: { fr: 'Connaître la langue arabe, la grammaire et la poésie', ar: 'معرفة اللغة العربية والنحو والشعر', en: 'Knowing the Arabic language, grammar and poetry' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Baṭṭa (mort en 387 H) écrit que la foi en Allah repose sur trois choses : croire qu\'Il existe, contre ceux qui nient tout Créateur ; croire qu\'Il est Unique, contre ceux qui Lui associent d\'autres dans l\'adoration ; et Le croire décrit par les attributs par lesquels Il S\'est décrit dans Son Livre (al-Ibāna al-Kubrā). Ce sont les trois catégories du Tawḥīd.',
      ar: 'ذكر ابن بطة (ت 387 هـ) في الإبانة الكبرى أن الإيمان بالله يقوم على ثلاثة أشياء: إثبات وجوده خلافًا لمن نفى الصانع، وإثبات وحدانيته خلافًا لمن أشرك معه غيره في العبادة، وإثبات أنه موصوف بالصفات التي وصف بها نفسه في كتابه. وهذه أقسام التوحيد الثلاثة.',
      en: 'Ibn Baṭṭa (d. 387 AH) writes that faith in Allah rests on three things: believing that He exists, against those who deny any Creator; believing that He is One, against those who associate others with Him in worship; and believing Him to be described by the attributes with which He described Himself in His Book (al-Ibāna al-Kubrā). These are the three categories of Tawḥīd.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tawhid',
  },
  {
    id: 'aqeedah-tawhid-002',
    question: {
      fr: 'Quel verset réunit, selon la leçon, les trois catégories du Tawḥīd ?',
      ar: 'ما الآية التي تجمع أقسام التوحيد الثلاثة كما في الدرس؟',
      en: 'Which verse, according to the lesson, brings together the three categories of Tawḥīd?',
    },
    options: [
      { id: 'a', text: { fr: 'Le verset du Trône (Al-Baqara 255)', ar: 'آية الكرسي (البقرة: 255)', en: 'The Verse of the Throne (Al-Baqarah 255)' } },
      { id: 'b', text: { fr: 'Le premier verset de la Fātiḥa', ar: 'الآية الأولى من الفاتحة', en: 'The first verse of al-Fātiḥah' } },
      { id: 'c', text: { fr: 'Maryam 65 : le Seigneur des cieux et de la terre, « adore-Le donc », « Lui connais-tu un homonyme ? »', ar: 'مريم: 65: رب السماوات والأرض، فاعبده، هل تعلم له سميًّا', en: 'Maryam 65: the Lord of the heavens and the earth, "so worship Him", "Do you know of any similarity to Him?"' } },
      { id: 'd', text: { fr: 'Le dernier verset de la sourate al-Baqara', ar: 'آخر آية من سورة البقرة', en: 'The last verse of Sūrat al-Baqarah' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Maryam 65 nomme Allah « Seigneur des cieux et de la terre » (la seigneurie), ordonne « adore-Le donc, et sois constant dans Son adoration » (la divinité), puis demande « Lui connais-tu un homonyme ? » (les noms et attributs). La leçon 14 le cite juste après la division d\'Ibn Baṭṭa.',
      ar: 'في قوله تعالى في سورة مريم (65): رب السماوات والأرض (الربوبية)، ثم: فاعبده واصطبر لعبادته (الألوهية)، ثم: هل تعلم له سميًّا (الأسماء والصفات). وذكرها الدرس الرابع عشر بعد تقسيم ابن بطة.',
      en: 'Maryam 65 calls Allah "Lord of the heavens and the earth" (Lordship), commands "so worship Him and have patience for His worship" (divinity), then asks "Do you know of any similarity to Him?" (names and attributes). Lesson 14 cites it right after Ibn Baṭṭa\'s division.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'tawhid',
  },
  {
    id: 'aqeedah-tawhid-003',
    question: {
      fr: 'Qu\'est-ce que le Tawḥīd ar-rubūbiyya ?',
      ar: 'ما توحيد الربوبية؟',
      en: 'What is Tawḥīd ar-Rubūbiyyah?',
    },
    options: [
      { id: 'a', text: { fr: 'Adorer Allah seul', ar: 'عبادة الله وحده', en: 'Worshipping Allah alone' } },
      { id: 'b', text: { fr: 'Croire qu\'Allah seul crée, possède et dirige toute chose', ar: 'الإيمان بأن الله وحده الخالق المالك المدبر لكل شيء', en: 'Believing that Allah alone creates, owns and directs all things' } },
      { id: 'c', text: { fr: 'Connaître les quatre-vingt-dix-neuf noms par cœur', ar: 'حفظ الأسماء التسعة والتسعين', en: 'Knowing the ninety-nine names by heart' } },
      { id: 'd', text: { fr: 'Croire en tous les prophètes', ar: 'الإيمان بجميع الأنبياء', en: 'Believing in all the prophets' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Devant Pharaon, Moïse le résuma en une phrase : « Notre Seigneur, dit Moïse, est Celui qui a donné à chaque chose sa propre nature puis l\'a dirigée » (Ṭā-Hā 50). Les polythéistes le reconnaissaient dans leur talbiya, tout en associant (Muslim 1185) : il ne suffit donc pas sans le Tawḥīd de l\'adoration.',
      ar: 'لخّصه موسى عليه السلام أمام فرعون: ﴿ رَبُّنَا الَّذِي أَعْطَىٰ كُلَّ شَيْءٍ خَلْقَهُ ثُمَّ هَدَىٰ ﴾ (طه: 50). وكان المشركون يقرّون به في تلبيتهم مع شركهم (مسلم 1185)، فلا يكفي وحده دون توحيد العبادة.',
      en: 'Before Pharaoh, Moses summed it up in one sentence: "Our Lord is He who gave each thing its form and then guided [it]" (Ta-Ha 50). The polytheists acknowledged it in their talbiyah while associating partners (Muslim 1185): so it is not enough without the Tawḥīd of worship.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tawhid',
  },
  {
    id: 'aqeedah-tawhid-004',
    question: {
      fr: 'Quel est, selon le Prophète ﷺ, le plus grave des péchés ?',
      ar: 'ما أعظم الذنب عند النبي ﷺ؟',
      en: 'According to the Prophet ﷺ, what is the gravest sin?',
    },
    options: [
      { id: 'a', text: { fr: 'Mentir', ar: 'الكذب', en: 'Lying' } },
      { id: 'b', text: { fr: 'Voler', ar: 'السرقة', en: 'Stealing' } },
      { id: 'c', text: { fr: 'Délaisser une prière surérogatoire', ar: 'ترك صلاة النافلة', en: 'Leaving a voluntary prayer' } },
      { id: 'd', text: { fr: 'Donner à Allah un égal, alors que c\'est Lui qui t\'a créé', ar: 'أن تجعل لله ندًّا وهو خلقك', en: 'Setting up a rival to Allah, while He created you' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Interrogé sur le péché le plus grave, le Prophète ﷺ répondit : « Que tu donnes à Allah un égal, alors que c\'est Lui qui t\'a créé » (al-Bukhārī 4477, Muslim 86). C\'est le shirk, que le Coran appelle « une injustice énorme » (Luqmān 13).',
      ar: 'سُئل النبي ﷺ: أي الذنب أعظم؟ فقال: « أَنْ تَجْعَلَ لِلَّهِ نِدًّا وَهْوَ خَلَقَكَ » (البخاري 4477، مسلم 86). وهذا هو الشرك، وقد سماه القرآن ظلمًا عظيمًا (لقمان: 13).',
      en: 'Asked about the gravest sin, the Prophet ﷺ answered: "That you set up a rival to Allah, while He created you" (al-Bukhārī 4477, Muslim 86). This is shirk, which the Qur\'an calls "great injustice" (Luqman 13).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'tawhid',
  },
  {
    id: 'aqeedah-tawhid-005',
    question: {
      fr: 'Quelle différence les textes font-ils entre le shirk majeur et le shirk mineur ?',
      ar: 'ما الفرق بين الشرك الأكبر والشرك الأصغر في النصوص؟',
      en: 'What difference do the texts make between major and minor shirk?',
    },
    options: [
      { id: 'a', text: { fr: 'Le majeur n\'est pas pardonné et interdit le Paradis ; le mineur, comme l\'ostentation, fait rejeter l\'œuvre où il entre', ar: 'الأكبر لا يُغفر ويحرّم الجنة، والأصغر كالرياء يُردّ به العمل الذي دخله', en: 'Major shirk is not forgiven and Paradise is forbidden by it; minor shirk, like showing off, causes the deed it enters to be rejected' } },
      { id: 'b', text: { fr: 'Il n\'y a aucune différence entre eux', ar: 'لا فرق بينهما', en: 'There is no difference between them' } },
      { id: 'c', text: { fr: 'Le shirk mineur est permis s\'il est caché', ar: 'الشرك الأصغر جائز إذا كان خفيًّا', en: 'Minor shirk is permitted if it is hidden' } },
      { id: 'd', text: { fr: 'Le shirk majeur ne concerne que les statues', ar: 'الشرك الأكبر خاص بالأصنام', en: 'Major shirk only concerns statues' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le shirk majeur n\'est pas pardonné (An-Nisā\' 48) et Allah interdit le Paradis à celui qui le commet (Al-Mā\'ida 72). Le shirk mineur, comme l\'ostentation, le serment par autre qu\'Allah ou le présage, touche l\'œuvre : « quiconque fait une œuvre en M\'y associant un autre, Je le laisse, lui et son association » (Muslim 2985 ; Aqîda avancée, leçon 2).',
      ar: 'الشرك الأكبر لا يغفره الله (النساء: 48) ويحرّم الجنة على صاحبه (المائدة: 72). والشرك الأصغر كالرياء والحلف بغير الله والطيرة يحبط العمل الذي دخله، وفي الحديث القدسي: من عمل عملًا أشرك فيه معي غيري تركته وشركه (مسلم 2985، العقيدة المتقدمة، الدرس 2).',
      en: 'Major shirk is not forgiven (An-Nisa\' 48) and Allah forbids Paradise to the one who commits it (Al-Ma\'idah 72). Minor shirk, like showing off, swearing by other than Allah or taking omens, affects the deed: "whoever does a deed in which he associates another with Me, I leave him and his association" (Muslim 2985; Advanced Aqeedah, lesson 2).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'tawhid',
  },
];

// ============================================
// Piliers de la foi (Aqîda 1, leçon 1 ; Aqîda 2, leçons 5 à 7)
// ============================================

const imanQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-iman-001',
    question: {
      fr: 'Combien de piliers de la foi le hadith de Jibrīl énumère-t-il ?',
      ar: 'كم ركنًا من أركان الإيمان عدّها حديث جبريل؟',
      en: 'How many pillars of faith does the hadith of Jibrīl list?',
    },
    options: [
      { id: 'a', text: { fr: 'Quatre', ar: 'أربعة', en: 'Four' } },
      { id: 'b', text: { fr: 'Cinq', ar: 'خمسة', en: 'Five' } },
      { id: 'c', text: { fr: 'Six', ar: 'ستة', en: 'Six' } },
      { id: 'd', text: { fr: 'Sept', ar: 'سبعة', en: 'Seven' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Que tu croies en Allah, en Ses anges, en Ses Livres, en Ses messagers et au Jour dernier, et que tu croies au destin, en son bien et en son mal » (Muslim 8) : six piliers.',
      ar: 'قال ﷺ: « أَنْ تُؤْمِنَ بِاللَّهِ وَمَلاَئِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ » (مسلم 8): ستة أركان.',
      en: '"That you believe in Allah, His angels, His Books, His messengers and the Last Day, and that you believe in the decree, its good and its evil" (Muslim 8): six pillars.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'iman',
  },
  {
    id: 'aqeedah-iman-002',
    question: {
      fr: 'Qui raconta le hadith de Jibrīl à Ibn \'Umar, quand Yaḥyā ibn Ya\'mar l\'interrogea sur ceux qui niaient le destin ?',
      ar: 'ممن سمع ابن عمر حديث جبريل الذي حدّث به يحيى بن يعمر لما سأله عن نفاة القدر؟',
      en: 'Who told Ibn \'Umar the hadith of Jibrīl, when Yaḥyā ibn Ya\'mar asked him about those who denied the decree?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Hurayra', ar: 'أبو هريرة', en: 'Abū Hurayrah' } },
      { id: 'b', text: { fr: 'Son père, \'Umar ibn al-Khaṭṭāb', ar: 'أبوه عمر بن الخطاب', en: 'His father, \'Umar ibn al-Khaṭṭāb' } },
      { id: 'c', text: { fr: '\'Ā\'isha, la Mère des croyants', ar: 'عائشة أم المؤمنين', en: '\'Ā\'ishah, the Mother of the Believers' } },
      { id: 'd', text: { fr: 'Anas ibn Mālik', ar: 'أنس بن مالك', en: 'Anas ibn Mālik' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'À Bassora, Ma\'bad al-Juhanī niait le destin. Yaḥyā ibn Ya\'mar et Ḥumayd ibn \'Abd ar-Raḥmān interrogèrent Ibn \'Umar, qui se déclara innocent de ces gens puis dit : « Mon père, \'Umar ibn al-Khaṭṭāb, m\'a raconté… », et rapporta le hadith de Jibrīl (Muslim 8).',
      ar: 'كان معبد الجهني بالبصرة ينفي القدر، فسأل يحيى بن يعمر وحميد بن عبد الرحمن ابنَ عمر، فتبرأ منهم ثم قال: حدثني أبي عمر بن الخطاب، وذكر حديث جبريل (مسلم 8).',
      en: 'In Basra, Ma\'bad al-Juhanī denied the decree. Yaḥyā ibn Ya\'mar and Ḥumayd ibn \'Abd ar-Raḥmān asked Ibn \'Umar, who declared himself innocent of these people, then said: "My father, \'Umar ibn al-Khaṭṭāb, told me…", and related the hadith of Jibrīl (Muslim 8).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'iman',
  },
  {
    id: 'aqeedah-iman-003',
    question: {
      fr: 'Que disent les textes des anges, auxquels le croyant doit croire ?',
      ar: 'ماذا تقول النصوص عن الملائكة الذين يجب الإيمان بهم؟',
      en: 'What do the texts say about the angels, in whom the believer must believe?',
    },
    options: [
      { id: 'a', text: { fr: 'Ce sont des êtres réels qui ne désobéissent pas à Allah et font ce qu\'on leur ordonne', ar: 'خلق حقيقيون لا يعصون الله ما أمرهم ويفعلون ما يؤمرون', en: 'They are real beings who do not disobey Allah and do what they are commanded' } },
      { id: 'b', text: { fr: 'Ce sont des symboles du bien', ar: 'هم رموز للخير', en: 'They are symbols of goodness' } },
      { id: 'c', text: { fr: 'Ce sont les âmes des hommes pieux', ar: 'هم أرواح الصالحين', en: 'They are the souls of pious people' } },
      { id: 'd', text: { fr: 'Ce sont des filles d\'Allah', ar: 'هم بنات الله', en: 'They are daughters of Allah' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Coran décrit les anges « ne désobéissant jamais à Allah en ce qu\'Il leur commande, et faisant strictement ce qu\'on leur ordonne » (At-Taḥrīm 6) ; « Ils exaltent Sa Gloire nuit et jour et ne s\'interrompent point » (Al-Anbiyā\' 20). Ils ont des ailes (Fāṭir 1) et le Prophète ﷺ a vu Jibrīl avec ses six cents ailes (al-Bukhārī 3232). Le Coran condamne ceux qui en font des êtres féminins (Az-Zukhruf 19).',
      ar: 'الملائكة ﴿ لَا يَعْصُونَ اللَّهَ مَا أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ ﴾ (التحريم: 6)، يسبحون الليل والنهار لا يفترون (الأنبياء: 20)، لهم أجنحة (فاطر: 1)، ورأى النبي ﷺ جبريل له ستمائة جناح (البخاري 3232). وأنكر القرآن على من جعلهم إناثًا (الزخرف: 19).',
      en: 'The angels "do not disobey Allah in what He commands them but do what they are commanded" (At-Tahrim 6); "they exalt [Him] night and day [and] do not slacken" (Al-Anbiya\' 20). They have wings (Fatir 1), and the Prophet ﷺ saw Jibrīl with his six hundred wings (al-Bukhārī 3232). The Qur\'an condemns those who make them females (Az-Zukhruf 19).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'iman',
  },
  {
    id: 'aqeedah-iman-004',
    question: {
      fr: 'Quels Livres le Coran nomme-t-il, en plus du Coran lui-même ?',
      ar: 'ما الكتب التي سمّاها القرآن سوى القرآن نفسه؟',
      en: 'Which Books does the Qur\'an name, besides the Qur\'an itself?',
    },
    options: [
      { id: 'a', text: { fr: 'Seulement la Torah', ar: 'التوراة فقط', en: 'Only the Torah' } },
      { id: 'b', text: { fr: 'La Torah et le Talmud', ar: 'التوراة والتلمود', en: 'The Torah and the Talmud' } },
      { id: 'c', text: { fr: 'L\'Évangile et les épîtres de Paul', ar: 'الإنجيل ورسائل بولس', en: 'The Gospel and the epistles of Paul' } },
      { id: 'd', text: { fr: 'La Torah, l\'Évangile, les Psaumes (Zabūr) et les Feuilles d\'Abraham et de Moïse', ar: 'التوراة والإنجيل والزبور وصحف إبراهيم وموسى', en: 'The Torah, the Gospel, the Psalms (Zabūr) and the Scriptures of Abraham and Moses' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'La Torah, « guide et lumière » (Al-Mā\'ida 44) ; l\'Évangile donné à Jésus (Al-Mā\'ida 46) ; le Zabūr donné à David (An-Nisā\' 163) ; les Feuilles d\'Abraham et de Moïse (Al-A\'lā 18-19). Le Coran les confirme et prévaut sur eux (Al-Mā\'ida 48).',
      ar: 'التوراة فيها هدى ونور (المائدة: 44)، والإنجيل أوتيه عيسى (المائدة: 46)، والزبور أوتيه داود (النساء: 163)، وصحف إبراهيم وموسى (الأعلى: 18-19). والقرآن مصدّق لها ومهيمن عليها (المائدة: 48).',
      en: 'The Torah, "guidance and light" (Al-Ma\'idah 44); the Gospel given to Jesus (Al-Ma\'idah 46); the Zabūr given to David (An-Nisa\' 163); the Scriptures of Abraham and Moses (Al-A\'la 18-19). The Qur\'an confirms them and is a criterion over them (Al-Ma\'idah 48).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'iman',
  },
  {
    id: 'aqeedah-iman-005',
    question: {
      fr: 'Le Coran raconte-t-il l\'histoire de tous les messagers ?',
      ar: 'هل قصّ القرآن خبر جميع الرسل؟',
      en: 'Does the Qur\'an relate the story of every messenger?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, il les nomme tous', ar: 'نعم، سمّاهم جميعًا', en: 'Yes, it names them all' } },
      { id: 'b', text: { fr: 'Oui, et ils sont exactement vingt-cinq', ar: 'نعم، وهم خمسة وعشرون بالضبط', en: 'Yes, and there are exactly twenty-five' } },
      { id: 'c', text: { fr: 'Non : il y a des messagers dont Allah n\'a pas raconté l\'histoire à Son Prophète ﷺ', ar: 'لا، فمن الرسل من لم يقصصه الله على نبيه ﷺ', en: 'No: there are messengers whose stories Allah did not relate to His Prophet ﷺ' } },
      { id: 'd', text: { fr: 'Il ne parle que de Muhammad ﷺ', ar: 'لا يذكر إلا محمدًا ﷺ', en: 'It only speaks of Muhammad ﷺ' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Et il y a des messagers dont Nous t\'avons raconté l\'histoire précédemment, et des messagers dont Nous ne t\'avons point raconté l\'histoire » (An-Nisā\' 164). On croit en tous, et en ceux qu\'Allah a nommés par leur nom, comme les dix-huit des versets 83 à 86 d\'al-An\'ām.',
      ar: 'قال تعالى: ﴿ وَرُسُلًا قَدْ قَصَصْنَاهُمْ عَلَيْكَ مِنْ قَبْلُ وَرُسُلًا لَمْ نَقْصُصْهُمْ عَلَيْكَ ﴾ (النساء: 164). فنؤمن بهم جميعًا، وبمن سمّاه الله منهم بعينه، كالثمانية عشر في آيات الأنعام (83-86).',
      en: '"And [We sent] messengers about whom We have related [their stories] to you before and messengers about whom We have not related to you" (An-Nisa\' 164). We believe in all of them, and in those Allah has named, such as the eighteen in verses 83 to 86 of al-An\'am.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'iman',
  },
];

// ============================================
// Noms et attributs (Aqîda 2, leçon 4)
// ============================================

const asmaQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-asma-001',
    question: {
      fr: 'Combien de noms d\'Allah le hadith d\'Abū Hurayra mentionne-t-il, avec la promesse du Paradis à qui les recense ?',
      ar: 'كم اسمًا لله ذكر حديث أبي هريرة مع وعد من أحصاها بالجنة؟',
      en: 'How many names of Allah does the hadith of Abū Hurayrah mention, with the promise of Paradise to whoever enumerates them?',
    },
    options: [
      { id: 'a', text: { fr: 'Cinquante', ar: 'خمسون', en: 'Fifty' } },
      { id: 'b', text: { fr: 'Quatre-vingt-dix-neuf, cent moins un', ar: 'تسعة وتسعون، مائة إلا واحدًا', en: 'Ninety-nine, one hundred minus one' } },
      { id: 'c', text: { fr: 'Cent', ar: 'مائة', en: 'One hundred' } },
      { id: 'd', text: { fr: 'Mille et un', ar: 'ألف وواحد', en: 'One thousand and one' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Allah a quatre-vingt-dix-neuf noms, cent moins un : quiconque les recense entre au Paradis » (al-Bukhārī 2736, Muslim 2677). Et Allah dit : « C\'est à Allah qu\'appartiennent les noms les plus beaux. Invoquez-Le par ces noms » (Al-A\'rāf 180).',
      ar: 'قال ﷺ: « إِنَّ لِلَّهِ تِسْعَةً وَتِسْعِينَ اسْمَا مِائَةً إِلاَّ وَاحِدًا مَنْ أَحْصَاهَا دَخَلَ الْجَنَّةَ » (البخاري 2736، مسلم 2677). وقال تعالى: ﴿ وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا ﴾ (الأعراف: 180).',
      en: '"Allah has ninety-nine names, one hundred minus one: whoever enumerates them enters Paradise" (al-Bukhārī 2736, Muslim 2677). And Allah says: "And to Allah belong the best names, so invoke Him by them" (Al-A\'raf 180).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'asma',
  },
  {
    id: 'aqeedah-asma-002',
    question: {
      fr: 'Comment Ibn Taymiyya formule-t-il, dans al-\'Aqīda al-Wāsiṭiyya, la croyance aux attributs d\'Allah ?',
      ar: 'كيف صاغ ابن تيمية في العقيدة الواسطية الإيمان بصفات الله؟',
      en: 'How does Ibn Taymiyyah, in al-\'Aqīdah al-Wāsiṭiyyah, formulate belief in Allah\'s attributes?',
    },
    options: [
      { id: 'a', text: { fr: 'Interpréter chaque attribut au sens figuré', ar: 'تأويل كل صفة على المجاز', en: 'Interpreting every attribute figuratively' } },
      { id: 'b', text: { fr: 'Se taire sur les attributs sans y croire', ar: 'السكوت عن الصفات دون الإيمان بها', en: 'Remaining silent about the attributes without believing in them' } },
      { id: 'c', text: { fr: 'Croire en ce par quoi Allah S\'est décrit et Son Messager ﷺ L\'a décrit, sans déformation ni négation, sans en chercher le comment ni Le comparer', ar: 'الإيمان بما وصف الله به نفسه ووصفه به رسوله ﷺ من غير تحريف ولا تعطيل ومن غير تكييف ولا تمثيل', en: 'Believing in what Allah described Himself with and His Messenger ﷺ described Him with, without distortion or negation, without asking how or likening Him' } },
      { id: 'd', text: { fr: 'Comparer les attributs d\'Allah à ceux de l\'homme', ar: 'تشبيه صفات الله بصفات الإنسان', en: 'Comparing Allah\'s attributes to man\'s' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Taymiyya : « Fait partie de la foi en Allah : croire en ce par quoi Il S\'est décrit dans Son Livre et en ce par quoi Son Messager Muhammad ﷺ L\'a décrit, sans déformation ni négation, et sans en chercher le comment ni Le comparer » (al-\'Aqīda al-Wāsiṭiyya). D\'où les quatre choses évitées : taḥrīf, ta\'ṭīl, takyīf, tamthīl.',
      ar: 'قال ابن تيمية في العقيدة الواسطية: ومن الإيمان بالله الإيمان بما وصف به نفسه في كتابه وبما وصفه به رسوله محمد ﷺ من غير تحريف ولا تعطيل ومن غير تكييف ولا تمثيل. فهي أربعة يُجتنب: التحريف والتعطيل والتكييف والتمثيل.',
      en: 'Ibn Taymiyyah: "Part of faith in Allah is to believe in what He has described Himself with in His Book and in what His Messenger Muhammad ﷺ has described Him with, without distortion or negation, and without asking how or likening Him" (al-\'Aqīdah al-Wāsiṭiyyah). Hence the four things avoided: taḥrīf, ta\'ṭīl, takyīf, tamthīl.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'asma',
  },
  {
    id: 'aqeedah-asma-003',
    question: {
      fr: 'Que demande le verset d\'al-A\'rāf (180) de faire des plus beaux noms d\'Allah ?',
      ar: 'بمَ أمرت آية الأعراف (180) في أسماء الله الحسنى؟',
      en: 'What does the verse of al-A\'raf (180) command concerning Allah\'s most beautiful names?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'invoquer par eux', ar: 'أن يُدعى بها', en: 'To invoke Him by them' } },
      { id: 'b', text: { fr: 'Les écrire sur les murs pour se protéger', ar: 'أن تُكتب على الجدران للحماية', en: 'To write them on walls for protection' } },
      { id: 'c', text: { fr: 'Les répéter sans en connaître le sens', ar: 'أن تُردّد دون فهم معناها', en: 'To repeat them without knowing their meaning' } },
      { id: 'd', text: { fr: 'En inventer de nouveaux', ar: 'أن يُخترع غيرها', en: 'To invent new ones' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« C\'est à Allah qu\'appartiennent les noms les plus beaux. Invoquez-Le par ces noms » (Al-A\'rāf 180). L\'Aqîda avancée en fait la première forme de tawassul légitime : « Ô Miséricordieux, fais-moi miséricorde ». Et on ne Lui donne un nom que par un texte (Al-Isrā\' 36).',
      ar: 'قال تعالى: ﴿ وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا ﴾ (الأعراف: 180). وجعلها درس العقيدة المتقدمة أول أنواع التوسل المشروع: يا رحيم ارحمني. ولا يُسمّى الله إلا بما ورد به النص (الإسراء: 36).',
      en: '"And to Allah belong the best names, so invoke Him by them" (Al-A\'raf 180). The Advanced Aqeedah course makes it the first form of legitimate tawassul: "O Most Merciful, have mercy on me". And He is named only through a text (Al-Isra\' 36).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'asma',
  },
  {
    id: 'aqeedah-asma-004',
    question: {
      fr: 'Quel verset nie toute ressemblance tout en affirmant l\'ouïe et la vue d\'Allah ?',
      ar: 'ما الآية التي تنفي المماثلة وتثبت السمع والبصر لله؟',
      en: 'Which verse denies any likeness while affirming Allah\'s hearing and sight?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Ikhlāṣ 1', ar: 'الإخلاص: 1', en: 'Al-Ikhlas 1' } },
      { id: 'b', text: { fr: 'Al-Fātiḥa 2', ar: 'الفاتحة: 2', en: 'Al-Fatihah 2' } },
      { id: 'c', text: { fr: 'Al-Baqara 286', ar: 'البقرة: 286', en: 'Al-Baqarah 286' } },
      { id: 'd', text: { fr: 'Ash-Shūrā 11', ar: 'الشورى: 11', en: 'Ash-Shura 11' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Il n\'y a rien qui Lui ressemble ; et c\'est Lui l\'Audient, le Clairvoyant » (Ash-Shūrā 11). La première moitié nie toute ressemblance, la seconde affirme l\'ouïe et la vue : c\'est la règle entre ceux qui assimilent et ceux qui nient.',
      ar: 'قال تعالى: ﴿ لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ ﴾ (الشورى: 11). فأوّلها ينفي المماثلة، وآخرها يثبت السمع والبصر، وهي القاعدة بين المشبّهة والمعطّلة.',
      en: '"There is nothing like unto Him, and He is the Hearing, the Seeing" (Ash-Shura 11). The first half denies any likeness, the second affirms hearing and sight: it is the rule between those who liken and those who deny.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'asma',
  },
];

// ============================================
// Jour dernier (Aqîda 2, leçon 8)
// ============================================

const akhiraQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-akhira-001',
    question: {
      fr: 'Quelles questions les deux anges posent-ils au défunt dans la tombe, selon le hadith d\'al-Barā\' ?',
      ar: 'ما الأسئلة التي يسألها الملكان الميت في قبره في حديث البراء؟',
      en: 'What questions do the two angels ask the deceased in the grave, according to the hadith of al-Barā\'?',
    },
    options: [
      { id: 'a', text: { fr: 'Combien as-tu gagné ? Où as-tu vécu ?', ar: 'كم كسبت؟ وأين عشت؟', en: 'How much did you earn? Where did you live?' } },
      { id: 'b', text: { fr: 'Qui est ton Seigneur ? Quelle est ta religion ? Qui est cet homme qui a été envoyé parmi vous ?', ar: 'من ربك؟ ما دينك؟ من هذا الرجل الذي بُعث فيكم؟', en: 'Who is your Lord? What is your religion? Who is this man who was sent among you?' } },
      { id: 'c', text: { fr: 'Combien de prières as-tu faites ?', ar: 'كم صليت؟', en: 'How many prayers did you pray?' } },
      { id: 'd', text: { fr: 'Aucune : il n\'y a pas d\'interrogatoire', ar: 'لا شيء، فلا سؤال في القبر', en: 'None: there is no questioning' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Deux anges font asseoir le défunt et lui demandent : « Qui est ton Seigneur ? », « Quelle est ta religion ? », « Qui est cet homme qui a été envoyé parmi vous ? ». Quand le croyant répond, un crieur appelle du ciel : « Mon serviteur a dit vrai » (Abū Dāwūd 4753).',
      ar: 'يأتيه ملكان فيُجلسانه فيقولان: من ربك؟ ما دينك؟ ما هذا الرجل الذي بُعث فيكم؟ فإذا أجاب المؤمن نادى منادٍ من السماء: « أَنْ قَدْ صَدَقَ عَبْدِي » (أبو داود 4753).',
      en: 'Two angels sit the deceased up and ask him: "Who is your Lord?", "What is your religion?", "Who is this man who was sent among you?". When the believer answers, a caller calls out from the heaven: "My servant has spoken the truth" (Abū Dāwūd 4753).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'akhira',
  },
  {
    id: 'aqeedah-akhira-002',
    question: {
      fr: 'Combien de grands signes le Prophète ﷺ a-t-il annoncés avant l\'Heure, d\'après Ḥudhayfa ibn Asīd ?',
      ar: 'كم آية كبرى ذكرها النبي ﷺ قبل الساعة في حديث حذيفة بن أسيد؟',
      en: 'How many major signs did the Prophet ﷺ announce before the Hour, according to Ḥudhayfah ibn Asīd?',
    },
    options: [
      { id: 'a', text: { fr: 'Dix : la fumée, le Dajjāl, la Bête, le lever du soleil à l\'Occident, la descente de Jésus, Gog et Magog, trois effondrements de terre et un feu sortant du Yémen', ar: 'عشر: الدخان، والدجال، والدابة، وطلوع الشمس من مغربها، ونزول عيسى، ويأجوج ومأجوج، وثلاثة خسوف، ونار تخرج من اليمن', en: 'Ten: the smoke, the Dajjāl, the Beast, the rising of the sun from the West, the descent of Jesus, Gog and Magog, three collapses of the earth and a fire coming out of Yemen' } },
      { id: 'b', text: { fr: 'Trois : la guerre, la famine et l\'épidémie', ar: 'ثلاث: الحرب والمجاعة والوباء', en: 'Three: war, famine and epidemic' } },
      { id: 'c', text: { fr: 'Sept, tous déjà apparus', ar: 'سبع، ظهرت كلها', en: 'Seven, all of which have already appeared' } },
      { id: 'd', text: { fr: 'Aucun : l\'Heure vient sans signe', ar: 'لا شيء، فالساعة تأتي بلا علامة', en: 'None: the Hour comes without any sign' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Elle ne viendra pas avant que vous ne voyiez dix signes » (Muslim 2901). Ḥudhayfa ibn Asīd rapporte que le Prophète ﷺ les nomma : la fumée, le Dajjāl, la Bête, le lever du soleil à l\'Occident, la descente de Jésus fils de Marie, Gog et Magog, trois effondrements de terre (à l\'Orient, à l\'Occident et dans la péninsule Arabique), et un feu sortant du Yémen.',
      ar: 'قال ﷺ: « إِنَّهَا لَنْ تَقُومَ حَتَّى تَرَوْنَ قَبْلَهَا عَشْرَ آيَاتٍ » (مسلم 2901)، فذكر الدخان والدجال والدابة وطلوع الشمس من مغربها ونزول عيسى ابن مريم ويأجوج ومأجوج وثلاثة خسوف: خسف بالمشرق وخسف بالمغرب وخسف بجزيرة العرب، وآخر ذلك نار تخرج من اليمن.',
      en: '"It will not come until you see ten signs before it" (Muslim 2901). Ḥudhayfah ibn Asīd relates that the Prophet ﷺ named them: the smoke, the Dajjāl, the Beast, the rising of the sun from the West, the descent of Jesus son of Mary, Gog and Magog, three collapses of the earth (in the East, in the West and in the Arabian Peninsula), and a fire coming out of Yemen.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'akhira',
  },
  {
    id: 'aqeedah-akhira-003',
    question: {
      fr: 'Qu\'est-ce que le Ṣirāṭ ?',
      ar: 'ما الصراط؟',
      en: 'What is the Ṣirāṭ?',
    },
    options: [
      { id: 'a', text: { fr: 'Le livre des œuvres de chacun', ar: 'كتاب أعمال كل إنسان', en: 'Each person\'s record of deeds' } },
      { id: 'b', text: { fr: 'Le Bassin du Prophète ﷺ', ar: 'حوض النبي ﷺ', en: 'The Prophet\'s ﷺ Basin' } },
      { id: 'c', text: { fr: 'Un pont dressé au-dessus de l\'Enfer, que le Prophète ﷺ et sa communauté seront les premiers à franchir', ar: 'جسر يُضرب على متن جهنم، يكون النبي ﷺ وأمته أول من يجيزه', en: 'A bridge set up over Hell, which the Prophet ﷺ and his community will be the first to cross' } },
      { id: 'd', text: { fr: 'Une montagne du Paradis', ar: 'جبل في الجنة', en: 'A mountain in Paradise' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Le Pont sera dressé au-dessus de l\'Enfer, et nous serons, moi et ma communauté, les premiers à le franchir » (al-Bukhārī 7437). Et : « Il n\'y a personne parmi vous qui ne passera pas par [L\'Enfer] » (Maryam 71).',
      ar: 'قال ﷺ: « وَيُضْرَبُ الصِّرَاطُ بَيْنَ ظَهْرَىْ جَهَنَّمَ، فَأَكُونُ أَنَا وَأُمَّتِي أَوَّلَ مَنْ يُجِيزُهَا » (البخاري 7437). وقال تعالى: ﴿ وَإِنْ مِنْكُمْ إِلَّا وَارِدُهَا ﴾ (مريم: 71).',
      en: '"The Bridge will be set up over Hell, and my community and I will be the first to cross it" (al-Bukhārī 7437). And: "And there is none of you except he will come to it" (Maryam 71).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'akhira',
  },
  {
    id: 'aqeedah-akhira-004',
    question: {
      fr: 'Qu\'Allah a-t-Il préparé pour Ses serviteurs vertueux, selon le hadith qudsī ?',
      ar: 'ماذا أعدّ الله لعباده الصالحين في الحديث القدسي؟',
      en: 'What has Allah prepared for His righteous servants, according to the ḥadīth qudsī?',
    },
    options: [
      { id: 'a', text: { fr: 'Des palais semblables à ceux de ce monde', ar: 'قصورًا كقصور الدنيا', en: 'Palaces like those of this world' } },
      { id: 'b', text: { fr: 'Rien qui dépasse l\'imagination humaine', ar: 'شيئًا لا يتجاوز خيال البشر', en: 'Nothing beyond human imagination' } },
      { id: 'c', text: { fr: 'Une récompense réservée aux seuls prophètes', ar: 'جزاءً خاصًّا بالأنبياء', en: 'A reward reserved for the prophets alone' } },
      { id: 'd', text: { fr: 'Ce qu\'aucun œil n\'a vu, ce qu\'aucune oreille n\'a entendu et ce qui n\'est jamais venu à l\'esprit d\'un être humain', ar: 'ما لا عين رأت ولا أذن سمعت ولا خطر على قلب بشر', en: 'What no eye has seen, no ear has heard, and what has never occurred to the heart of a human being' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Allah a dit : J\'ai préparé pour Mes serviteurs vertueux ce qu\'aucun œil n\'a vu, ce qu\'aucune oreille n\'a entendu et ce qui n\'est jamais venu à l\'esprit d\'un être humain » (al-Bukhārī 3244). Et le plus grand bonheur sera de voir Allah (Al-Qiyāma 22-23).',
      ar: 'قال ﷺ: « قَالَ اللَّهُ أَعْدَدْتُ لِعِبَادِي الصَّالِحِينَ مَا لاَ عَيْنَ رَأَتْ، وَلاَ أُذُنَ سَمِعَتْ، وَلاَ خَطَرَ عَلَى قَلْبِ بَشَرٍ » (البخاري 3244). وأعظم النعيم رؤية الله (القيامة: 22-23).',
      en: '"Allah said: I have prepared for My righteous servants what no eye has seen, no ear has heard, and what has never occurred to the heart of a human being" (al-Bukhārī 3244). And the greatest joy will be to see Allah (Al-Qiyamah 22-23).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'akhira',
  },
];

// ============================================
// Destin (Aqîda 2, leçon 9)
// ============================================

const qadarQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-qadar-001',
    question: {
      fr: 'Quels sont les quatre degrés du destin selon Ibn al-Qayyim (Shifā\' al-\'Alīl, chapitre 10) ?',
      ar: 'ما مراتب القدر الأربع عند ابن القيم في شفاء العليل (الباب العاشر)؟',
      en: 'What are the four levels of the decree according to Ibn al-Qayyim (Shifā\' al-\'Alīl, chapter 10)?',
    },
    options: [
      { id: 'a', text: { fr: 'Le passé, le présent, l\'avenir et l\'éternité', ar: 'الماضي والحاضر والمستقبل والأبد', en: 'The past, the present, the future and eternity' } },
      { id: 'b', text: { fr: 'La science d\'Allah, Son écriture, Sa volonté et Sa création', ar: 'العلم، والكتابة، والمشيئة، والخلق', en: 'Allah\'s knowledge, His writing, His will and His creation' } },
      { id: 'c', text: { fr: 'La prière, le jeûne, l\'aumône et le pèlerinage', ar: 'الصلاة والصيام والزكاة والحج', en: 'Prayer, fasting, charity and pilgrimage' } },
      { id: 'd', text: { fr: 'La naissance, la vie, la mort et la résurrection', ar: 'الولادة والحياة والموت والبعث', en: 'Birth, life, death and resurrection' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn al-Qayyim consacre le chapitre 10 de Shifā\' al-\'Alīl aux degrés du destin, « auxquels quiconque n\'y croit pas ne croit pas au destin » : la science d\'Allah des choses avant qu\'elles soient (Al-An\'ām 59), Son écriture (Al-Ḥajj 70, Muslim 2653), Sa volonté (At-Takwīr 28-29) et Sa création (Aṣ-Ṣāffāt 96).',
      ar: 'قال ابن القيم في الباب العاشر من شفاء العليل: في مراتب القضاء والقدر التي من لم يؤمن بها لم يؤمن بالقضاء والقدر، وهي أربع: علم الرب بالأشياء قبل كونها (الأنعام: 59)، وكتابته لها (الحج: 70، مسلم 2653)، ومشيئته (التكوير: 28-29)، وخلقه لها (الصافات: 96).',
      en: 'Ibn al-Qayyim devotes chapter 10 of Shifā\' al-\'Alīl to the levels of the decree, "in which whoever does not believe does not believe in the decree": Allah\'s knowledge of things before they exist (Al-An\'am 59), His writing (Al-Hajj 70, Muslim 2653), His will (At-Takwir 28-29) and His creation (As-Saffat 96).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'qadar',
  },
  {
    id: 'aqeedah-qadar-002',
    question: {
      fr: 'Quand Allah a-t-Il écrit les destinées des créatures ?',
      ar: 'متى كتب الله مقادير الخلائق؟',
      en: 'When did Allah write the decrees of the creatures?',
    },
    options: [
      { id: 'a', text: { fr: 'Cinquante mille ans avant de créer les cieux et la terre', ar: 'قبل أن يخلق السماوات والأرض بخمسين ألف سنة', en: 'Fifty thousand years before creating the heavens and the earth' } },
      { id: 'b', text: { fr: 'Au moment de la naissance de chacun seulement', ar: 'عند ولادة كل إنسان فقط', en: 'Only at the birth of each person' } },
      { id: 'c', text: { fr: 'Chaque année, la nuit du destin, sans écrit antérieur', ar: 'كل سنة في ليلة القدر دون كتابة سابقة', en: 'Every year on the Night of Decree, with nothing written before' } },
      { id: 'd', text: { fr: 'Il ne les a pas écrites', ar: 'لم يكتبها', en: 'He did not write them' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Allah a écrit les destinées des créatures cinquante mille ans avant de créer les cieux et la terre » (Muslim 2653). C\'est le deuxième degré du destin, l\'écriture : « Tout cela est dans un Livre » (Al-Ḥajj 70).',
      ar: 'قال ﷺ: « كَتَبَ اللَّهُ مَقَادِيرَ الْخَلاَئِقِ قَبْلَ أَنْ يَخْلُقَ السَّمَوَاتِ وَالأَرْضَ بِخَمْسِينَ أَلْفَ سَنَةٍ » (مسلم 2653). وهي المرتبة الثانية: الكتابة، ﴿ إِنَّ ذَٰلِكَ فِي كِتَابٍ ﴾ (الحج: 70).',
      en: '"Allah wrote the decrees of the creatures fifty thousand years before He created the heavens and the earth" (Muslim 2653). This is the second level of the decree, writing: "Indeed, that is in a Record" (Al-Hajj 70).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'qadar',
  },
  {
    id: 'aqeedah-qadar-003',
    question: {
      fr: 'L\'homme a-t-il une volonté propre selon le Coran ?',
      ar: 'هل للإنسان مشيئة حقيقية في القرآن؟',
      en: 'Does man have a will of his own according to the Qur\'an?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, il est contraint comme une plume dans le vent', ar: 'لا، هو مجبور كالريشة في مهب الريح', en: 'No, he is compelled like a feather in the wind' } },
      { id: 'b', text: { fr: 'Oui, et sa volonté échappe entièrement à celle d\'Allah', ar: 'نعم، ومشيئته خارجة عن مشيئة الله', en: 'Yes, and his will lies entirely outside Allah\'s will' } },
      { id: 'c', text: { fr: 'Seulement dans les petites choses', ar: 'في الأمور الصغيرة فقط', en: 'Only in small matters' } },
      { id: 'd', text: { fr: 'Oui : il veut et choisit réellement, et sa volonté ne sort pas de la volonté d\'Allah', ar: 'نعم، يشاء ويختار حقًّا، ولا تخرج مشيئته عن مشيئة الله', en: 'Yes: he truly wills and chooses, and his will does not go beyond Allah\'s will' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Quiconque le veut, qu\'il croie, quiconque le veut qu\'il mécroie » (Al-Kahf 29) ; et : « Mais vous ne pouvez vouloir, que si Allah veut » (At-Takwīr 29). La leçon sur la modération place Ahl as-Sunna entre les Jabriyya et les Qadariyya : le serviteur a une volonté, soumise à celle d\'Allah.',
      ar: 'قال تعالى: ﴿ فَمَنْ شَاءَ فَلْيُؤْمِنْ وَمَنْ شَاءَ فَلْيَكْفُرْ ﴾ (الكهف: 29)، وقال: ﴿ وَمَا تَشَاءُونَ إِلَّا أَنْ يَشَاءَ اللَّهُ رَبُّ الْعَالَمِينَ ﴾ (التكوير: 29). وأهل السنة وسط بين الجبرية والقدرية: للعبد مشيئة تابعة لمشيئة الله.',
      en: '"So whoever wills - let him believe; and whoever wills - let him disbelieve" (Al-Kahf 29); and: "And you do not will except that Allah wills" (At-Takwir 29). The lesson on moderation places Ahl as-Sunnah between the Jabriyyah and the Qadariyyah: the servant has a will, subject to Allah\'s.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'qadar',
  },
  {
    id: 'aqeedah-qadar-004',
    question: {
      fr: 'Que faut-il dire quand une épreuve nous atteint, selon le Prophète ﷺ ?',
      ar: 'ماذا نقول إذا أصابتنا مصيبة كما علّم النبي ﷺ؟',
      en: 'What should we say when a hardship befalls us, according to the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: '« Si j\'avais fait ceci, il en aurait été ainsi »', ar: 'لو أني فعلت كذا لكان كذا', en: '"If only I had done this, it would have been so"' } },
      { id: 'b', text: { fr: 'Rien : se plaindre aux gens', ar: 'لا شيء، بل الشكوى إلى الناس', en: 'Nothing: complain to people' } },
      { id: 'c', text: { fr: '« C\'est le destin d\'Allah, et Il fait ce qu\'Il veut »', ar: 'قدر الله وما شاء فعل', en: '"It is the decree of Allah, and He does what He wills"' } },
      { id: 'd', text: { fr: '« C\'est la faute du hasard »', ar: 'هذا من الصدفة', en: '"It is the fault of chance"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Si quelque chose t\'atteint, ne dis pas : « Si j\'avais fait ceci, il en aurait été ainsi », mais dis : « C\'est le destin d\'Allah, et Il fait ce qu\'Il veut », car « si » ouvre la porte à l\'œuvre du démon » (Muslim 2664). Ce qui nous a atteints était écrit, « afin que vous ne vous tourmentiez pas au sujet de ce qui vous a échappé » (Al-Ḥadīd 22-23).',
      ar: 'قال ﷺ: « وَإِنْ أَصَابَكَ شَىْءٌ فَلاَ تَقُلْ لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا وَلَكِنْ قُلْ قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ فَإِنَّ لَوْ تَفْتَحُ عَمَلَ الشَّيْطَانِ » (مسلم 2664). وما أصابنا كان مكتوبًا ﴿ لِكَيْلَا تَأْسَوْا عَلَىٰ مَا فَاتَكُمْ ﴾ (الحديد: 23).',
      en: '"If something befalls you, do not say: \'If only I had done such-and-such, it would have been so-and-so\', but say: \'It is the decree of Allah, and He does what He wills\', for \'if\' opens the door to the work of Satan" (Muslim 2664). What befell us was written, "in order that you not despair over what has eluded you" (Al-Hadid 23).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'qadar',
  },
];

// ============================================
// Prophètes et messagers (Aqîda 2, leçon 7)
// ============================================

const nubuwwahQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-nubuwwah-001',
    question: {
      fr: 'Quel verset montre que le Coran distingue le messager (rasūl) du prophète (nabī) ?',
      ar: 'ما الآية التي تدل على أن القرآن يفرّق بين الرسول والنبي؟',
      en: 'Which verse shows that the Qur\'an distinguishes the messenger (rasūl) from the prophet (nabī)?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Ḥajj 52 : « Nous n\'avons envoyé, avant toi, ni Messager ni prophète »', ar: 'الحج: 52: ﴿ وَمَا أَرْسَلْنَا مِنْ قَبْلِكَ مِنْ رَسُولٍ وَلَا نَبِيٍّ ﴾', en: 'Al-Hajj 52: "And We did not send before you any messenger or prophet"' } },
      { id: 'b', text: { fr: 'Al-Fātiḥa 5', ar: 'الفاتحة: 5', en: 'Al-Fatihah 5' } },
      { id: 'c', text: { fr: 'Al-Kawthar 1', ar: 'الكوثر: 1', en: 'Al-Kawthar 1' } },
      { id: 'd', text: { fr: 'Aucun : les deux mots sont toujours synonymes', ar: 'لا شيء، فاللفظان مترادفان دائمًا', en: 'None: the two words are always synonyms' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le verset nomme les deux séparément : « Nous n\'avons envoyé, avant toi, ni Messager ni prophète » (Al-Ḥajj 52). Et il donne à Moïse les deux qualités : « c\'était un Messager et un prophète » (Maryam 51).',
      ar: 'ذكرهما القرآن متغايرين في قوله: ﴿ وَمَا أَرْسَلْنَا مِنْ قَبْلِكَ مِنْ رَسُولٍ وَلَا نَبِيٍّ ﴾ (الحج: 52)، ووصف موسى بالوصفين: ﴿ وَكَانَ رَسُولًا نَبِيًّا ﴾ (مريم: 51).',
      en: 'The verse names the two separately: "And We did not send before you any messenger or prophet" (Al-Hajj 52). And it gives Moses both qualities: "he was a messenger and a prophet" (Maryam 51).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'nubuwwah',
  },
  {
    id: 'aqeedah-nubuwwah-002',
    question: {
      fr: 'Qui est le dernier des prophètes ?',
      ar: 'من خاتم النبيين؟',
      en: 'Who is the last of the prophets?',
    },
    options: [
      { id: 'a', text: { fr: 'Jésus عليه السلام', ar: 'عيسى عليه السلام', en: 'Jesus (peace be upon him)' } },
      { id: 'b', text: { fr: 'Moïse عليه السلام', ar: 'موسى عليه السلام', en: 'Moses (peace be upon him)' } },
      { id: 'c', text: { fr: 'Muhammad ﷺ', ar: 'محمد ﷺ', en: 'Muhammad ﷺ' } },
      { id: 'd', text: { fr: 'Abraham عليه السلام', ar: 'إبراهيم عليه السلام', en: 'Abraham (peace be upon him)' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Muhammad n\'a jamais été le père de l\'un de vos hommes, mais le messager d\'Allah et le dernier des prophètes » (Al-Aḥzāb 40). Il se compara à la brique qui manquait à une maison : « Je suis cette brique, et je suis le dernier des prophètes » (al-Bukhārī 3535) ; et : « il n\'y a pas de prophète après moi » (al-Bukhārī 3455).',
      ar: 'قال تعالى: ﴿ وَلَٰكِنْ رَسُولَ اللَّهِ وَخَاتَمَ النَّبِيِّينَ ﴾ (الأحزاب: 40). وضرب ﷺ مثل اللبنة: « فَأَنَا اللَّبِنَةُ، وَأَنَا خَاتِمُ النَّبِيِّينَ » (البخاري 3535)، وقال: « وَإِنَّهُ لاَ نَبِيَّ بَعْدِي » (البخاري 3455).',
      en: '"Muhammad is not the father of [any] one of your men, but [he is] the Messenger of Allah and last of the prophets" (Al-Ahzab 40). He compared himself to the brick missing from a house: "I am that brick, and I am the last of the prophets" (al-Bukhārī 3535); and: "there is no prophet after me" (al-Bukhārī 3455).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'nubuwwah',
  },
  {
    id: 'aqeedah-nubuwwah-003',
    question: {
      fr: 'Quels sont les cinq messagers qu\'un même verset nomme ensemble, ceux que le Coran appelle « doués de fermeté » ?',
      ar: 'من الرسل الخمسة الذين جمعتهم آية واحدة، وهم أولو العزم؟',
      en: 'Who are the five messengers named together in one verse, those the Qur\'an calls "of firm resolve"?',
    },
    options: [
      { id: 'a', text: { fr: 'Adam, Seth, Idrīs, Hūd et Ṣāliḥ', ar: 'آدم وشيث وإدريس وهود وصالح', en: 'Adam, Seth, Idrīs, Hūd and Ṣāliḥ' } },
      { id: 'b', text: { fr: 'Noé, Abraham, Moïse, Jésus et Muhammad ﷺ', ar: 'نوح وإبراهيم وموسى وعيسى ومحمد ﷺ', en: 'Noah, Abraham, Moses, Jesus and Muhammad ﷺ' } },
      { id: 'c', text: { fr: 'David, Salomon, Job, Jonas et Zacharie', ar: 'داود وسليمان وأيوب ويونس وزكريا', en: 'David, Solomon, Job, Jonah and Zechariah' } },
      { id: 'd', text: { fr: 'Isaac, Jacob, Joseph, Aaron et Élie', ar: 'إسحاق ويعقوب ويوسف وهارون وإلياس', en: 'Isaac, Jacob, Joseph, Aaron and Elias' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Endure (Muhammad) donc, comme ont enduré les messagers doués de fermeté » (Al-Aḥqāf 35). Un verset nomme ensemble cinq d\'entre eux, avec qui Allah a pris un engagement solennel : « de toi, de Noé, d\'Abraham, de Moïse, et de Jésus fils de Marie » (Al-Aḥzāb 7).',
      ar: 'قال تعالى: ﴿ فَاصْبِرْ كَمَا صَبَرَ أُولُو الْعَزْمِ مِنَ الرُّسُلِ ﴾ (الأحقاف: 35)، وجمع خمسة منهم في آية الميثاق: ﴿ وَمِنْكَ وَمِنْ نُوحٍ وَإِبْرَاهِيمَ وَمُوسَىٰ وَعِيسَى ابْنِ مَرْيَمَ ﴾ (الأحزاب: 7).',
      en: '"So be patient, [O Muhammad], as were those of determination among the messengers" (Al-Ahqaf 35). One verse names five of them together, from whom Allah took a solemn covenant: "and from you and from Noah and Abraham and Moses and Jesus, the son of Mary" (Al-Ahzab 7).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'nubuwwah',
  },
  {
    id: 'aqeedah-nubuwwah-004',
    question: {
      fr: 'Que faisaient les prophètes quand ils commettaient une faute, d\'après le Coran ?',
      ar: 'ماذا كان الأنبياء يفعلون إذا وقعوا في خطأ كما في القرآن؟',
      en: 'What did the prophets do when they made a mistake, according to the Qur\'an?',
    },
    options: [
      { id: 'a', text: { fr: 'Ils persistaient et la justifiaient', ar: 'يصرّون عليه ويبررونه', en: 'They persisted in it and justified it' } },
      { id: 'b', text: { fr: 'Ils la cachaient avec une partie du message', ar: 'يكتمونه مع شيء من الرسالة', en: 'They hid it along with part of the message' } },
      { id: 'c', text: { fr: 'Ils demandaient aux gens de leur pardonner à la place d\'Allah', ar: 'يطلبون المغفرة من الناس دون الله', en: 'They asked people to forgive them instead of Allah' } },
      { id: 'd', text: { fr: 'Ils revenaient aussitôt vers Allah en demandant pardon, comme Adam et Ève, et Moïse', ar: 'يرجعون إلى الله فورًا مستغفرين، كآدم وحواء وموسى', en: 'They turned back to Allah at once seeking forgiveness, like Adam and Eve, and Moses' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Adam et Ève dirent : « O notre Seigneur, nous avons fait du tort à nous-mêmes » (Al-A\'rāf 23), et Moïse : « Seigneur, je me suis fait du tort à moi-même ; pardonne-moi » (Al-Qaṣaṣ 16). Et ils ont transmis le message sans en rien retenir : « O Messager, transmets ce qui t\'a été descendu » (Al-Mā\'ida 67).',
      ar: 'قال آدم وحواء: ﴿ رَبَّنَا ظَلَمْنَا أَنْفُسَنَا ﴾ (الأعراف: 23)، وقال موسى: ﴿ رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي ﴾ (القصص: 16). وبلّغوا الرسالة كاملة: ﴿ يَا أَيُّهَا الرَّسُولُ بَلِّغْ مَا أُنْزِلَ إِلَيْكَ مِنْ رَبِّكَ ﴾ (المائدة: 67).',
      en: 'Adam and Eve said: "Our Lord, we have wronged ourselves" (Al-A\'raf 23), and Moses: "My Lord, indeed I have wronged myself, so forgive me" (Al-Qasas 16). And they conveyed the message without holding anything back: "O Messenger, announce that which has been revealed to you from your Lord" (Al-Ma\'idah 67).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'nubuwwah',
  },
];

// ============================================
// Anges (Aqîda 2, leçon 5)
// ============================================

const malaikaQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-malaika-001',
    question: {
      fr: 'De quoi les anges ont-ils été créés ?',
      ar: 'مِمَّ خُلقت الملائكة؟',
      en: 'What were the angels created from?',
    },
    options: [
      { id: 'a', text: { fr: 'De lumière', ar: 'من نور', en: 'From light' } },
      { id: 'b', text: { fr: 'De feu', ar: 'من نار', en: 'From fire' } },
      { id: 'c', text: { fr: 'D\'argile', ar: 'من طين', en: 'From clay' } },
      { id: 'd', text: { fr: 'D\'eau', ar: 'من ماء', en: 'From water' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Les anges ont été créés de lumière, les djinns d\'une flamme de feu, et Adam de ce qui vous a été décrit » (Muslim 2996). Iblīs n\'était donc pas un ange : il « était du nombre des djinns » (Al-Kahf 50).',
      ar: 'قال ﷺ: « خُلِقَتِ الْمَلاَئِكَةُ مِنْ نُورٍ وَخُلِقَ الْجَانُّ مِنْ مَارِجٍ مِنْ نَارٍ وَخُلِقَ آدَمُ مِمَّا وُصِفَ لَكُمْ » (مسلم 2996). فإبليس ليس من الملائكة: ﴿ كَانَ مِنَ الْجِنِّ ﴾ (الكهف: 50).',
      en: '"The angels were created from light, the jinn from a smokeless flame of fire, and Adam from what has been described to you" (Muslim 2996). So Iblīs was not an angel: "He was of the jinn" (Al-Kahf 50).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'malaika',
  },
  {
    id: 'aqeedah-malaika-002',
    question: {
      fr: 'Quelle est la mission de Jibrīl عليه السلام mentionnée dans le Coran ?',
      ar: 'ما مهمة جبريل عليه السلام المذكورة في القرآن؟',
      en: 'What mission of Jibrīl (peace be upon him) does the Qur\'an mention?',
    },
    options: [
      { id: 'a', text: { fr: 'Garder l\'Enfer', ar: 'خزانة النار', en: 'Guarding Hell' } },
      { id: 'b', text: { fr: 'Porter le Trône', ar: 'حمل العرش', en: 'Bearing the Throne' } },
      { id: 'c', text: { fr: 'Faire descendre la révélation sur le cœur du Prophète ﷺ', ar: 'إنزال الوحي على قلب النبي ﷺ', en: 'Bringing the revelation down upon the Prophet\'s ﷺ heart' } },
      { id: 'd', text: { fr: 'Interroger les morts dans la tombe', ar: 'سؤال الموتى في القبور', en: 'Questioning the dead in the grave' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quiconque est ennemi de Gabriel doit connaître que c\'est lui qui, avec la permission d\'Allah, a fait descendre sur ton cœur cette révélation » (Al-Baqara 97). Sa première venue fut à la grotte de Ḥirā\' : « Lis ! » (al-Bukhārī 3).',
      ar: 'قال تعالى: ﴿ قُلْ مَنْ كَانَ عَدُوًّا لِجِبْرِيلَ فَإِنَّهُ نَزَّلَهُ عَلَىٰ قَلْبِكَ بِإِذْنِ اللَّهِ ﴾ (البقرة: 97). وأول مجيئه كان في غار حراء (البخاري 3).',
      en: '"Whoever is an enemy to Gabriel - it is [none but] he who has brought the Qur\'an down upon your heart, [O Muhammad], by permission of Allah" (Al-Baqarah 97). His first coming was at the cave of Ḥirā\': "Read!" (al-Bukhārī 3).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'malaika',
  },
  {
    id: 'aqeedah-malaika-003',
    question: {
      fr: 'Qui sont al-Munkar et an-Nakīr ?',
      ar: 'من المنكر والنكير؟',
      en: 'Who are al-Munkar and an-Nakīr?',
    },
    options: [
      { id: 'a', text: { fr: 'Les gardiens du Paradis', ar: 'خزنة الجنة', en: 'The keepers of Paradise' } },
      { id: 'b', text: { fr: 'Les deux anges qui viennent interroger le mort quand il est enterré', ar: 'الملكان اللذان يأتيان الميت إذا قُبر فيسألانه', en: 'The two angels who come to question the deceased when he is buried' } },
      { id: 'c', text: { fr: 'Deux prophètes de Banū Isrā\'īl', ar: 'نبيان من بني إسرائيل', en: 'Two prophets of the Children of Israel' } },
      { id: 'd', text: { fr: 'Les noms des deux scribes du bien et du mal', ar: 'اسما كاتبي الحسنات والسيئات', en: 'The names of the two scribes of good and evil' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Quand le mort est enterré, deux anges noirs aux yeux bleus viennent à lui ; l\'un s\'appelle al-Munkar et l\'autre an-Nakīr. Ils lui disent : « Que disais-tu de cet homme ? » » (at-Tirmidhī 1071). Le mort entend encore le bruit des sandales de ceux qui s\'éloignent (al-Bukhārī 1374).',
      ar: 'قال ﷺ: « إِذَا قُبِرَ الْمَيِّتُ - أَوْ قَالَ أَحَدُكُمْ - أَتَاهُ مَلَكَانِ أَسْوَدَانِ أَزْرَقَانِ يُقَالُ لأَحَدِهِمَا الْمُنْكَرُ وَالآخَرُ النَّكِيرُ » (الترمذي 1071). وهو يسمع قرع نعال أصحابه إذا انصرفوا (البخاري 1374).',
      en: '"When the deceased is buried, two black angels with blue eyes come to him; one is called al-Munkar and the other an-Nakīr. They say to him: \'What did you used to say about this man?\'" (at-Tirmidhī 1071). The deceased still hears the footsteps of those walking away (al-Bukhārī 1374).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'malaika',
  },
  {
    id: 'aqeedah-malaika-004',
    question: {
      fr: 'Combien d\'ailes avait Jibrīl quand le Prophète ﷺ le vit ?',
      ar: 'كم جناحًا كان لجبريل لما رآه النبي ﷺ؟',
      en: 'How many wings did Jibrīl have when the Prophet ﷺ saw him?',
    },
    options: [
      { id: 'a', text: { fr: 'Deux', ar: 'جناحان', en: 'Two' } },
      { id: 'b', text: { fr: 'Quatre', ar: 'أربعة', en: 'Four' } },
      { id: 'c', text: { fr: 'Soixante-dix', ar: 'سبعون', en: 'Seventy' } },
      { id: 'd', text: { fr: 'Six cents', ar: 'ستمائة', en: 'Six hundred' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn Mas\'ūd rapporte que le Prophète ﷺ « vit Jibrīl, qui avait six cents ailes » (al-Bukhārī 3232, Muslim 174) ; et \'Ā\'isha rapporte qu\'il dit : « Je l\'ai vu descendre du ciel : l\'immensité de sa création remplissait l\'espace entre le ciel et la terre » (Muslim 177).',
      ar: 'عن ابن مسعود: « رَأَى جِبْرِيلَ لَهُ سِتُّمِائَةِ جَنَاحٍ » (البخاري 3232، مسلم 174). وعن عائشة أنه قال: « رَأَيْتُهُ مُنْهَبِطًا مِنَ السَّمَاءِ سَادًّا عِظَمُ خَلْقِهِ مَا بَيْنَ السَّمَاءِ إِلَى الأَرْضِ » (مسلم 177).',
      en: 'Ibn Mas\'ūd reports that the Prophet ﷺ "saw Jibrīl, who had six hundred wings" (al-Bukhārī 3232, Muslim 174); and \'Ā\'ishah reports that he said: "I saw him descending from the heaven, the immensity of his form filling the space between the heaven and the earth" (Muslim 177).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'malaika',
  },
];

// ============================================
// Livres (Aqîda 2, leçon 6)
// ============================================

const kutubQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-kutub-001',
    question: {
      fr: 'À quel prophète la Torah a-t-elle été donnée ?',
      ar: 'على أي نبي أُنزلت التوراة؟',
      en: 'To which prophet was the Torah given?',
    },
    options: [
      { id: 'a', text: { fr: 'Jésus', ar: 'عيسى', en: 'Jesus' } },
      { id: 'b', text: { fr: 'Moïse', ar: 'موسى', en: 'Moses' } },
      { id: 'c', text: { fr: 'David', ar: 'داود', en: 'David' } },
      { id: 'd', text: { fr: 'Abraham', ar: 'إبراهيم', en: 'Abraham' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Allah donna rendez-vous à Moïse quarante nuits (Al-A\'rāf 142) et lui dit : « Je t\'ai préféré à tous les hommes, par Mes messages et par Ma parole » (Al-A\'rāf 144) ; « Nous avons fait descendre la Thora dans laquelle il y a guide et lumière » (Al-Mā\'ida 44).',
      ar: 'واعد الله موسى أربعين ليلة (الأعراف: 142)، وقال: ﴿ يَا مُوسَىٰ إِنِّي اصْطَفَيْتُكَ عَلَى النَّاسِ بِرِسَالَاتِي وَبِكَلَامِي ﴾ (الأعراف: 144)، وقال: ﴿ إِنَّا أَنْزَلْنَا التَّوْرَاةَ فِيهَا هُدًى وَنُورٌ ﴾ (المائدة: 44).',
      en: 'Allah made an appointment with Moses for forty nights (Al-A\'raf 142) and said to him: "O Moses, I have chosen you over the people with My messages and My words" (Al-A\'raf 144); "Indeed, We sent down the Torah, in which was guidance and light" (Al-Ma\'idah 44).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'kutub',
  },
  {
    id: 'aqeedah-kutub-002',
    question: {
      fr: 'Quel Livre a été donné à David عليه السلام ?',
      ar: 'ما الكتاب الذي أوتيه داود عليه السلام؟',
      en: 'Which Book was given to David (peace be upon him)?',
    },
    options: [
      { id: 'a', text: { fr: 'Le Zabūr (les Psaumes)', ar: 'الزبور', en: 'The Zabūr (the Psalms)' } },
      { id: 'b', text: { fr: 'La Torah', ar: 'التوراة', en: 'The Torah' } },
      { id: 'c', text: { fr: 'L\'Évangile', ar: 'الإنجيل', en: 'The Gospel' } },
      { id: 'd', text: { fr: 'Les Feuilles d\'Abraham', ar: 'صحف إبراهيم', en: 'The Scriptures of Abraham' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et Nous avons donné le Zabour à David » (An-Nisā\' 163). Les montagnes et les oiseaux répétaient avec lui les louanges d\'Allah (Saba\' 10), et le Prophète ﷺ dit à Abū Mūsā, qui récitait le Coran : « il t\'a été donné une des belles voix de la famille de David » (al-Bukhārī 5048).',
      ar: 'قال تعالى: ﴿ وَآتَيْنَا دَاوُودَ زَبُورًا ﴾ (النساء: 163)، وكانت الجبال والطير تؤوّب معه (سبأ: 10)، وقال ﷺ لأبي موسى: « لَقَدْ أُوتِيتَ مِزْمَارًا مِنْ مَزَامِيرِ آلِ دَاوُدَ » (البخاري 5048).',
      en: '"And to David We gave the book [of Psalms]" (An-Nisa\' 163). The mountains and the birds repeated Allah\'s praises with him (Saba\' 10), and the Prophet ﷺ said to Abū Mūsā, who was reciting the Qur\'an: "you have been given one of the beautiful voices of the family of David" (al-Bukhārī 5048).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'kutub',
  },
  {
    id: 'aqeedah-kutub-003',
    question: {
      fr: 'Quelle attitude enseigne la Sunna face à ce que rapportent les gens du Livre de leurs Écritures ?',
      ar: 'ما الموقف الذي علّمته السنة تجاه ما يحدّث به أهل الكتاب من كتبهم؟',
      en: 'What attitude does the Sunnah teach towards what the People of the Book report from their Scriptures?',
    },
    options: [
      { id: 'a', text: { fr: 'Tout accepter, car ce sont des Livres révélés', ar: 'قبول كل شيء لأنها كتب منزلة', en: 'Accept everything, since they are revealed Books' } },
      { id: 'b', text: { fr: 'Tout rejeter et brûler leurs livres', ar: 'رد كل شيء وإحراق كتبهم', en: 'Reject everything and burn their books' } },
      { id: 'c', text: { fr: 'Ne pas les croire et ne pas les démentir, et dire : « Nous croyons en Allah et en ce qu\'on a fait descendre »', ar: 'لا نصدقهم ولا نكذبهم، ونقول: آمنا بالله وما أُنزل', en: 'Neither believe nor deny them, and say: "We believe in Allah and what has been revealed"' } },
      { id: 'd', text: { fr: 'Les préférer au Coran, car ils sont plus anciens', ar: 'تقديمها على القرآن لأنها أقدم', en: 'Prefer them to the Qur\'an, since they are older' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Ne croyez pas les gens du Livre et ne les démentez pas, et dites : « Nous croyons en Allah et en ce qu\'on a fait descendre… » » (al-Bukhārī 4485). On croit aux Livres tels qu\'Allah les a révélés, en sachant que certains en ont altéré le texte : « Malheur, donc, à ceux qui de leurs propres mains composent un livre puis le présentent comme venant d\'Allah » (Al-Baqara 79 ; An-Nisā\' 46).',
      ar: 'قال ﷺ: « لاَ تُصَدِّقُوا أَهْلَ الْكِتَابِ وَلاَ تُكَذِّبُوهُمْ، وَقُولُوا آمَنَّا بِاللَّهِ وَمَا أُنْزِلَ » (البخاري 4485). فنؤمن بالكتب كما أنزلها الله، مع العلم بأن منهم من حرّفها: ﴿ فَوَيْلٌ لِلَّذِينَ يَكْتُبُونَ الْكِتَابَ بِأَيْدِيهِمْ ﴾ (البقرة: 79، النساء: 46).',
      en: '"Do not believe the People of the Book and do not deny them, and say: \'We believe in Allah and what has been revealed…\'" (al-Bukhārī 4485). We believe in the Books as Allah revealed them, knowing that some altered their text: "So woe to those who write the \'scripture\' with their own hands, then say, \'This is from Allah\'" (Al-Baqarah 79; An-Nisa\' 46).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'kutub',
  },
  {
    id: 'aqeedah-kutub-004',
    question: {
      fr: 'Qu\'est-ce qui distingue le Coran des Livres révélés avant lui ?',
      ar: 'ما الذي يميّز القرآن عن الكتب المنزلة قبله؟',
      en: 'What distinguishes the Qur\'an from the Books revealed before it?',
    },
    options: [
      { id: 'a', text: { fr: 'Il a été révélé en une seule fois, d\'un bloc', ar: 'أنه نزل جملة واحدة', en: 'It was revealed all at once, in one block' } },
      { id: 'b', text: { fr: 'Il ne s\'adresse qu\'aux Arabes', ar: 'أنه للعرب خاصة', en: 'It addresses only the Arabs' } },
      { id: 'c', text: { fr: 'Il annule la foi aux prophètes précédents', ar: 'أنه يلغي الإيمان بالأنبياء السابقين', en: 'It cancels faith in the previous prophets' } },
      { id: 'd', text: { fr: 'Allah S\'est chargé Lui-même de le préserver, et il confirme les Livres antérieurs et prévaut sur eux', ar: 'تكفّل الله بحفظه، وهو مصدّق لما قبله ومهيمن عليه', en: 'Allah Himself has undertaken to preserve it, and it confirms the earlier Books and is a criterion over them' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« En vérité c\'est Nous qui avons fait descendre le Coran, et c\'est Nous qui en sommes gardien » (Al-Ḥijr 9) ; « Le faux ne l\'atteint [d\'aucune part] » (Fuṣṣilat 42) ; il a été descendu « pour confirmer le Livre qui était là avant lui et pour prévaloir sur lui » (Al-Mā\'ida 48).',
      ar: 'قال تعالى: ﴿ إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ ﴾ (الحجر: 9)، و﴿ لَا يَأْتِيهِ الْبَاطِلُ مِنْ بَيْنِ يَدَيْهِ وَلَا مِنْ خَلْفِهِ ﴾ (فصلت: 42)، وأُنزل ﴿ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ مِنَ الْكِتَابِ وَمُهَيْمِنًا عَلَيْهِ ﴾ (المائدة: 48).',
      en: '"Indeed, it is We who sent down the Qur\'an and indeed, We will be its guardian" (Al-Hijr 9); "Falsehood cannot approach it from before it or from behind it" (Fussilat 42); it was sent down "confirming that which preceded it of the Scripture and as a criterion over it" (Al-Ma\'idah 48).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'kutub',
  },
];

// ============================================
// Compagnons (Aqîda 1, leçon 11 ; Aqîda avancée, leçon 12)
// ============================================

const sahabaQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-sahaba-001',
    question: {
      fr: 'Quelle est la position d\'Ahl as-Sunna envers les Compagnons, selon al-\'Aqīda al-Wāsiṭiyya ?',
      ar: 'ما موقف أهل السنة من الصحابة كما في العقيدة الواسطية؟',
      en: 'What is the position of Ahl as-Sunnah towards the Companions, according to al-\'Aqīdah al-Wāsiṭiyyah?',
    },
    options: [
      { id: 'a', text: { fr: 'Ne pas les insulter et reconnaître leur rang, à égale distance des Rāfiḍa et des Khawārij ; le meilleur après le Prophète ﷺ est Abū Bakr, puis \'Umar, puis \'Uthmān, puis \'Alī', ar: 'لا يسبّونهم ويعرفون لهم قدرهم، وسط بين الرافضة والخوارج، وخير الأمة بعد نبيها أبو بكر ثم عمر ثم عثمان ثم علي', en: 'Not insulting them and recognising their rank, midway between the Rāfiḍah and the Khawārij; the best after the Prophet ﷺ is Abū Bakr, then \'Umar, then \'Uthmān, then \'Alī' } },
      { id: 'b', text: { fr: 'N\'aimer que certains d\'entre eux et maudire les autres', ar: 'محبة بعضهم ولعن الآخرين', en: 'Loving only some of them and cursing the others' } },
      { id: 'c', text: { fr: 'Les considérer comme des prophètes', ar: 'اعتبارهم أنبياء', en: 'Considering them prophets' } },
      { id: 'd', text: { fr: 'Ne rien savoir d\'eux, car ils n\'ont pas d\'importance', ar: 'الجهل بهم إذ لا أهمية لهم', en: 'Knowing nothing about them, as they do not matter' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'La leçon sur la modération (Aqîda avancée, leçon 12) place Ahl as-Sunna entre les Rāfiḍa et les Khawārij envers les Compagnons, d\'après al-\'Aqīda al-Wāsiṭiyya : « N\'insultez pas mes Compagnons » (al-Bukhārī 3673), et le meilleur après le Prophète ﷺ est Abū Bakr, puis \'Umar, puis \'Uthmān, puis \'Alī.',
      ar: 'في درس الوسطية (العقيدة المتقدمة، الدرس 12) عن العقيدة الواسطية: أهل السنة وسط في الصحابة بين الرافضة والخوارج، لقوله ﷺ: لا تسبوا أصحابي (البخاري 3673)، وخير هذه الأمة بعد نبيها أبو بكر ثم عمر ثم عثمان ثم علي.',
      en: 'The lesson on moderation (Advanced Aqeedah, lesson 12) places Ahl as-Sunnah between the Rāfiḍah and the Khawārij regarding the Companions, after al-\'Aqīdah al-Wāsiṭiyyah: "Do not insult my Companions" (al-Bukhārī 3673), and the best after the Prophet ﷺ is Abū Bakr, then \'Umar, then \'Uthmān, then \'Alī.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'sahaba',
  },
  {
    id: 'aqeedah-sahaba-002',
    question: {
      fr: 'Dans l\'exhortation d\'adieu, à quoi le Prophète ﷺ ordonne-t-il de s\'attacher quand viendront les divergences ?',
      ar: 'بمَ أمر النبي ﷺ في الموعظة المودِّعة عند ظهور الاختلاف؟',
      en: 'In the farewell exhortation, what did the Prophet ﷺ command people to hold on to when disagreements come?',
    },
    options: [
      { id: 'a', text: { fr: 'Aux coutumes de chaque pays', ar: 'بأعراف كل بلد', en: 'The customs of each country' } },
      { id: 'b', text: { fr: 'À l\'avis de la majorité des gens', ar: 'برأي أكثر الناس', en: 'The opinion of most people' } },
      { id: 'c', text: { fr: 'À sa Sunna et à la Sunna des califes bien guidés, en se gardant des choses inventées', ar: 'بسنته وسنة الخلفاء الراشدين المهديين، مع الحذر من محدثات الأمور', en: 'His Sunnah and the Sunnah of the rightly guided caliphs, while guarding against newly invented matters' } },
      { id: 'd', text: { fr: 'Aux rêves des hommes pieux', ar: 'برؤى الصالحين', en: 'The dreams of pious people' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Al-\'Irbāḍ ibn Sāriya rapporte : « Tenez-vous donc à ma Sunna et à la Sunna des califes bien guidés, bien dirigés : attachez-vous-y et mordez-y avec vos molaires. Et gardez-vous des choses inventées, car toute chose inventée est une innovation, et toute innovation est un égarement » (Abū Dāwūd 4607).',
      ar: 'عن العرباض بن سارية قال ﷺ: « فَعَلَيْكُمْ بِسُنَّتِي وَسُنَّةِ الْخُلَفَاءِ الْمَهْدِيِّينَ الرَّاشِدِينَ تَمَسَّكُوا بِهَا وَعَضُّوا عَلَيْهَا بِالنَّوَاجِذِ وَإِيَّاكُمْ وَمُحْدَثَاتِ الأُمُورِ » (أبو داود 4607).',
      en: 'Al-\'Irbāḍ ibn Sāriyah reports: "Hold on to my Sunnah and the Sunnah of the rightly guided, well-directed caliphs: cling to it and bite onto it with your molar teeth. And beware of newly invented matters, for every invented matter is an innovation, and every innovation is misguidance" (Abū Dāwūd 4607).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'sahaba',
  },
];

// ============================================
// Réponses aux doutes (Aqîda 1, leçon 10 ; Aqîda 2, leçons 6 à 9) ; identifiants hérités « moderne »
// ============================================

const doutesQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-moderne-001',
    question: {
      fr: 'Que répond le Coran à la question « Pourquoi Allah permet-Il le mal ? » ?',
      ar: 'بمَ يجيب القرآن عن سؤال: لماذا يأذن الله بالشر؟',
      en: 'How does the Qur\'an answer the question "Why does Allah permit evil?"?',
    },
    options: [
      { id: 'a', text: { fr: 'Le mal prouve qu\'Allah n\'existe pas', ar: 'الشر دليل على عدم وجود الله', en: 'Evil proves that Allah does not exist' } },
      { id: 'b', text: { fr: 'Il se peut que nous détestions une chose alors qu\'elle est un bien pour nous ; Allah sait et nous ne savons pas', ar: 'عسى أن نكره شيئًا وهو خير لنا، والله يعلم ونحن لا نعلم', en: 'Perhaps we hate a thing and it is good for us; Allah knows and we do not know' } },
      { id: 'c', text: { fr: 'Allah ne connaît pas le mal avant qu\'il arrive', ar: 'الله لا يعلم الشر قبل وقوعه', en: 'Allah does not know evil before it happens' } },
      { id: 'd', text: { fr: 'Le mal vient d\'un second dieu', ar: 'الشر من إله آخر', en: 'Evil comes from a second god' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Or, il se peut que vous ayez de l\'aversion pour une chose alors qu\'elle vous est un bien » (Al-Baqara 216), verset cité dans la leçon sur le destin. Et ce qui atteint l\'homme est écrit, « afin que vous ne vous tourmentiez pas au sujet de ce qui vous a échappé » (Al-Ḥadīd 22-23).',
      ar: 'قال تعالى: ﴿ وَعَسَىٰ أَنْ تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَكُمْ ﴾ (البقرة: 216)، وهي الآية المذكورة في درس القدر. وما يصيب الإنسان مكتوب ﴿ لِكَيْلَا تَأْسَوْا عَلَىٰ مَا فَاتَكُمْ ﴾ (الحديد: 23).',
      en: '"But perhaps you hate a thing and it is good for you" (Al-Baqarah 216), the verse cited in the lesson on the decree. And what befalls man is written, "in order that you not despair over what has eluded you" (Al-Hadid 22-23).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'doutes',
  },
  {
    id: 'aqeedah-moderne-002',
    question: {
      fr: 'Quels versets firent sentir à Jubayr ibn Muṭ\'im, encore polythéiste, que son cœur allait s\'envoler ?',
      ar: 'ما الآيات التي كاد قلب جبير بن مطعم أن يطير عند سماعها وهو مشرك؟',
      en: 'Which verses made Jubayr ibn Muṭ\'im, still a polytheist, feel that his heart was about to fly away?',
    },
    options: [
      { id: 'a', text: { fr: '« Ont-ils été créé à partir de rien ou sont-ils eux les créateurs ? Ou ont-ils créé les cieux et la terre ? » (aṭ-Ṭūr 35-36)', ar: '﴿ أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ﴾ (الطور: 35-36)', en: '"Or were they created by nothing, or were they the creators [of themselves]? Or did they create the heavens and the earth?" (At-Tur 35-36)' } },
      { id: 'b', text: { fr: 'Le verset de l\'héritage', ar: 'آية المواريث', en: 'The verse of inheritance' } },
      { id: 'c', text: { fr: 'Le verset de la dette', ar: 'آية الدين', en: 'The verse of debt' } },
      { id: 'd', text: { fr: 'Le verset du jeûne', ar: 'آية الصيام', en: 'The verse of fasting' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'À Médine après Badr, Jubayr entendit le Prophète ﷺ réciter la sourate aṭ-Ṭūr au Maghrib ; arrivé à ces versets, il sentit que son cœur allait s\'envoler (al-Bukhārī 3050, 4854), et dit plus tard : « Ce fut la première fois que la foi s\'installa dans mon cœur » (al-Bukhārī 4023). Rien ne vient de rien, et nul ne se crée lui-même.',
      ar: 'سمع جبير بن مطعم بالمدينة بعد بدر النبيَّ ﷺ يقرأ في المغرب بالطور، فلما بلغ هذه الآيات كاد قلبه أن يطير (البخاري 3050، 4854)، وقال: وذلك أول ما وقر الإيمان في قلبي (البخاري 4023). فلا شيء يأتي من لا شيء، ولا أحد يخلق نفسه.',
      en: 'In Medina after Badr, Jubayr heard the Prophet ﷺ recite Sūrat aṭ-Ṭūr at Maghrib; on reaching these verses, he felt his heart was about to fly away (al-Bukhārī 3050, 4854), and later said: "That was the first time faith settled in my heart" (al-Bukhārī 4023). Nothing comes from nothing, and no one creates himself.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'doutes',
  },
  {
    id: 'aqeedah-moderne-003',
    question: {
      fr: 'Que faire quand le démon souffle : « Qui a créé ton Seigneur ? » ?',
      ar: 'ماذا يفعل المسلم إذا وسوس له الشيطان: من خلق ربك؟',
      en: 'What should one do when Satan whispers: "Who created your Lord?"?',
    },
    options: [
      { id: 'a', text: { fr: 'Chercher une réponse dans les livres de philosophie', ar: 'البحث عن جواب في كتب الفلسفة', en: 'Look for an answer in philosophy books' } },
      { id: 'b', text: { fr: 'Douter jusqu\'à trouver une preuve', ar: 'الشك حتى يجد دليلًا', en: 'Doubt until finding a proof' } },
      { id: 'c', text: { fr: 'Cacher cette pensée et cesser de prier', ar: 'كتمان ذلك وترك الصلاة', en: 'Hide this thought and stop praying' } },
      { id: 'd', text: { fr: 'Chercher refuge auprès d\'Allah et s\'arrêter', ar: 'الاستعاذة بالله والانتهاء', en: 'Seek refuge with Allah and stop' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Le démon vient à l\'un de vous et lui dit : « Qui a créé ceci ? Qui a créé cela ? », jusqu\'à lui dire : « Qui a créé ton Seigneur ? » Quand il en arrive là, qu\'il cherche refuge auprès d\'Allah et qu\'il s\'arrête » (al-Bukhārī 3276, Muslim 134). Et celui qui rejette ces pensées et en souffre : « C\'est là la foi pure » (Muslim 132).',
      ar: 'قال ﷺ: « يَأْتِي الشَّيْطَانُ أَحَدَكُمْ فَيَقُولُ مَنْ خَلَقَ كَذَا مَنْ خَلَقَ كَذَا حَتَّى يَقُولَ مَنْ خَلَقَ رَبَّكَ فَإِذَا بَلَغَهُ فَلْيَسْتَعِذْ بِاللَّهِ، وَلْيَنْتَهِ » (البخاري 3276، مسلم 134). ومن وجد ذلك فكرهه: « ذَاكَ صَرِيحُ الإِيمَانِ » (مسلم 132).',
      en: '"Satan comes to one of you and says: \'Who created this? Who created that?\', until he says: \'Who created your Lord?\' When he reaches that, let him seek refuge with Allah and stop" (al-Bukhārī 3276, Muslim 134). And of the one who rejects such thoughts and suffers from them: "That is pure faith" (Muslim 132).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'doutes',
  },
  {
    id: 'aqeedah-moderne-004',
    question: {
      fr: 'Toutes les religions mènent-elles à Dieu, selon le Coran ?',
      ar: 'هل كل الأديان توصل إلى الله كما في القرآن؟',
      en: 'Do all religions lead to God, according to the Qur\'an?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, toutes se valent', ar: 'نعم، كلها سواء', en: 'Yes, they are all equal' } },
      { id: 'b', text: { fr: 'Oui, si l\'on est sincère, quelle que soit la croyance', ar: 'نعم إذا كان صادقًا مهما كان معتقده', en: 'Yes, if one is sincere, whatever the belief' } },
      { id: 'c', text: { fr: 'Non : quiconque désire une religion autre que l\'Islam, elle ne sera point agréée de lui', ar: 'لا، فمن يبتغ غير الإسلام دينًا فلن يُقبل منه', en: 'No: whoever desires a religion other than Islam, it will never be accepted from him' } },
      { id: 'd', text: { fr: 'Le Coran ne dit rien à ce sujet', ar: 'لم يذكر القرآن شيئًا في ذلك', en: 'The Qur\'an says nothing about it' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Et quiconque désire une religion autre que l\'Islam, ne sera point agréé, et il sera, dans l\'au-delà, parmi les perdants » (Āl \'Imrān 85). Tous les messagers ont appelé à la même chose : « Adorez Allah et écartez-vous du Tâgût » (An-Naḥl 36).',
      ar: 'قال تعالى: ﴿ وَمَنْ يَبْتَغِ غَيْرَ الْإِسْلَامِ دِينًا فَلَنْ يُقْبَلَ مِنْهُ وَهُوَ فِي الْآخِرَةِ مِنَ الْخَاسِرِينَ ﴾ (آل عمران: 85). ودعا الرسل كلهم إلى شيء واحد: عبادة الله واجتناب الطاغوت (النحل: 36).',
      en: '"And whoever desires other than Islam as religion - never will it be accepted from him, and he, in the Hereafter, will be among the losers" (Al \'Imran 85). All the messengers called to the same thing: "Worship Allah and avoid Taghut" (An-Nahl 36).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'doutes',
  },
  {
    id: 'aqeedah-moderne-005',
    question: {
      fr: 'Que criaient les marins du navire de \'Ikrima, pris dans la tempête le jour de la conquête de La Mecque ?',
      ar: 'بمَ صاح أصحاب السفينة التي ركبها عكرمة لما عصفت بهم الريح يوم الفتح؟',
      en: 'What did the sailors on \'Ikrimah\'s ship cry out, caught in the storm on the day of the conquest of Mecca?',
    },
    options: [
      { id: 'a', text: { fr: '« Invoquez vos idoles, elles vous sauveront ! »', ar: 'ادعوا أصنامكم تنجكم', en: '"Call upon your idols, they will save you!"' } },
      { id: 'b', text: { fr: '« Vouez votre invocation à Allah seul : ici, vos divinités ne vous servent à rien ! »', ar: 'أخلصوا فإن آلهتكم لا تغني عنكم شيئًا ها هنا', en: '"Be sincere to Allah alone: here your gods are of no use to you!"' } },
      { id: 'c', text: { fr: '« Jetez \'Ikrima à la mer ! »', ar: 'ألقوا عكرمة في البحر', en: '"Throw \'Ikrimah into the sea!"' } },
      { id: 'd', text: { fr: 'Rien : ils restèrent silencieux', ar: 'لا شيء، سكتوا', en: 'Nothing: they remained silent' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les marins, polythéistes, crièrent : « Vouez votre invocation à Allah seul : ici, vos divinités ne vous servent à rien ! » \'Ikrima se dit que si seule la sincérité envers Allah pouvait le sauver de la mer, rien d\'autre ne le sauverait sur la terre ferme ; il vint et embrassa l\'Islam (an-Nasā\'ī 4067). Le danger fait remonter la croyance en Allah seul (Al-\'Ankabūt 65).',
      ar: 'صاح أصحاب السفينة: « أَخْلِصُوا فَإِنَّ آلِهَتَكُمْ لاَ تُغْنِي عَنْكُمْ شَيْئًا هَا هُنَا »، فقال عكرمة: لئن لم ينجني في البحر إلا الإخلاص لا ينجيني في البر غيره، فجاء فأسلم (النسائي 4067). فالشدة تردّ الفطرة إلى توحيد الله (العنكبوت: 65).',
      en: 'The polytheist sailors cried: "Be sincere to Allah alone: here your gods are of no use to you!" \'Ikrimah said to himself that if only sincerity to Allah could save him at sea, nothing else would save him on land; he came and embraced Islam (an-Nasā\'ī 4067). Danger brings belief in Allah alone back to the surface (Al-\'Ankabut 65).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'doutes',
  },
  {
    id: 'aqeedah-moderne-006',
    question: {
      fr: 'Que répond le Coran à celui qui demande qui redonnera vie aux ossements réduits en poussière ?',
      ar: 'بمَ أجاب القرآن من سأل: من يحيي العظام وهي رميم؟',
      en: 'How does the Qur\'an answer the one who asks who will give life to bones that have crumbled to dust?',
    },
    options: [
      { id: 'a', text: { fr: 'Celui qui les a créés une première fois', ar: 'يحييها الذي أنشأها أول مرة', en: 'He who produced them the first time' } },
      { id: 'b', text: { fr: 'Personne : la mort est la fin de tout', ar: 'لا أحد، فالموت نهاية كل شيء', en: 'No one: death is the end of everything' } },
      { id: 'c', text: { fr: 'Les savants, un jour, par la médecine', ar: 'العلماء يومًا ما بالطب', en: 'Scientists, one day, through medicine' } },
      { id: 'd', text: { fr: 'Seules les âmes revivent, pas les corps', ar: 'تُبعث الأرواح دون الأجساد', en: 'Only souls live again, not bodies' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Il dit : « Qui va redonner la vie à des ossements une fois réduits en poussière ? » Dis : « Celui qui les a créés une première fois, leur redonnera la vie. Il Se connaît parfaitement à toute création » » (Yā-Sīn 78-79).',
      ar: 'قال تعالى: ﴿ قَالَ مَنْ يُحْيِي الْعِظَامَ وَهِيَ رَمِيمٌ ۝ قُلْ يُحْيِيهَا الَّذِي أَنْشَأَهَا أَوَّلَ مَرَّةٍ ۖ وَهُوَ بِكُلِّ خَلْقٍ عَلِيمٌ ﴾ (يس: 78-79).',
      en: '"He says, \'Who will give life to bones while they are disintegrated?\' Say, \'He will give them life who produced them the first time; and He is, of all creation, Knowing\'" (Ya-Sin 78-79).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'doutes',
  },
  {
    id: 'aqeedah-moderne-007',
    question: {
      fr: 'Le Coran a-t-il été altéré comme les Livres antérieurs ?',
      ar: 'هل حُرّف القرآن كما حُرّفت الكتب السابقة؟',
      en: 'Was the Qur\'an altered like the earlier Books?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, il en existe plusieurs versions contradictoires', ar: 'نعم، له نسخ متناقضة', en: 'Yes, there are several contradictory versions of it' } },
      { id: 'b', text: { fr: 'Oui, il a été réécrit sous les Omeyyades', ar: 'نعم، أعيدت كتابته زمن الأمويين', en: 'Yes, it was rewritten under the Umayyads' } },
      { id: 'c', text: { fr: 'On ne peut pas le savoir', ar: 'لا يمكن معرفة ذلك', en: 'It cannot be known' } },
      { id: 'd', text: { fr: 'Non : Allah S\'est chargé de le garder, et les Compagnons l\'ont rassemblé avec une extrême rigueur', ar: 'لا، فقد تكفّل الله بحفظه، وجمعه الصحابة بتثبّت شديد', en: 'No: Allah has undertaken to guard it, and the Companions collected it with extreme rigour' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« C\'est Nous qui avons fait descendre le Coran, et c\'est Nous qui en sommes gardien » (Al-Ḥijr 9). Chargé de le rassembler sous Abū Bakr, Zayd ibn Thābit dit : « Par Allah, s\'ils m\'avaient chargé de déplacer une montagne, cela ne m\'aurait pas été plus lourd » (al-Bukhārī 4986) ; puis \'Uthmān fit recopier ces feuillets en un seul Muṣḥaf (al-Bukhārī 4987).',
      ar: 'قال تعالى: ﴿ إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ ﴾ (الحجر: 9). ولما كُلّف زيد بن ثابت بجمعه زمن أبي بكر قال: فوالله لو كلفوني نقل جبل من الجبال ما كان أثقل عليّ مما أمرني به من جمع القرآن (البخاري 4986)، ثم نسخ عثمان الصحف في المصاحف (البخاري 4987).',
      en: '"Indeed, it is We who sent down the Qur\'an and indeed, We will be its guardian" (Al-Hijr 9). Charged with collecting it under Abū Bakr, Zayd ibn Thābit said: "By Allah, had they asked me to move a mountain, it would not have been heavier for me" (al-Bukhārī 4986); then \'Uthmān had these sheets copied into one Muṣḥaf (al-Bukhārī 4987).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'doutes',
  },
  {
    id: 'aqeedah-moderne-008',
    question: {
      fr: '« Si tout est écrit, pourquoi agir ? » Que répondit le Prophète ﷺ à cette question des Compagnons ?',
      ar: 'إذا كان كل شيء مكتوبًا فلماذا العمل؟ بمَ أجاب النبي ﷺ الصحابة عن هذا السؤال؟',
      en: '"If everything is written, why act?" How did the Prophet ﷺ answer this question from the Companions?',
    },
    options: [
      { id: 'a', text: { fr: '« Laissez les œuvres et fiez-vous à ce qui est écrit »', ar: 'دعوا العمل واتكلوا على الكتاب', en: '"Leave deeds and rely on what is written"' } },
      { id: 'b', text: { fr: '« Le destin n\'existe pas »', ar: 'لا قدر', en: '"There is no decree"' } },
      { id: 'c', text: { fr: '« Œuvrez, car chacun est facilité vers ce pour quoi il a été créé »', ar: 'اعملوا فكل ميسّر لما خُلق له', en: '"Strive, for each one is eased towards what he was created for"' } },
      { id: 'd', text: { fr: 'Il ne répondit pas', ar: 'لم يُجب', en: 'He did not answer' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Au cimetière d\'al-Baqī\', le Prophète ﷺ dit que la place de chacun au Paradis et en Enfer est écrite. Les Compagnons demandèrent s\'ils devaient s\'en remettre à ce qui est écrit et délaisser les œuvres ; il répondit : « Œuvrez, car chacun est facilité vers ce pour quoi il a été créé » (al-Bukhārī 4949, Muslim 2647).',
      ar: 'في بقيع الغرقد أخبر النبي ﷺ أن مقعد كل أحد من الجنة والنار مكتوب، فقالوا: أفلا نتكل على كتابنا وندع العمل؟ فقال: « اعْمَلُوا فَكُلٌّ مُيَسَّرٌ لِمَا خُلِقَ لَهُ » (البخاري 4949، مسلم 2647).',
      en: 'At the cemetery of al-Baqī\', the Prophet ﷺ said that everyone\'s place in Paradise and in Hell is written. The Companions asked whether they should rely on what is written and abandon deeds; he answered: "Strive, for each one is eased towards what he was created for" (al-Bukhārī 4949, Muslim 2647).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'doutes',
  },
];

// ============================================
// Excès et takfir (Aqîda avancée, leçons 7, 8 et 12)
// ============================================

const takfirQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-takfir-001',
    question: {
      fr: 'Quels empêchements interdisent de déclarer mécréante une personne précise, même si elle a dit ou fait une chose de mécréance ?',
      ar: 'ما موانع تكفير المعيَّن ولو قال أو فعل ما هو كفر؟',
      en: 'Which impediments prevent declaring a specific person a disbeliever, even if they said or did something of disbelief?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucun : l\'acte suffit toujours', ar: 'لا مانع، فالفعل كافٍ دائمًا', en: 'None: the act is always enough' } },
      { id: 'b', text: { fr: 'Seulement le fait d\'être riche ou puissant', ar: 'الغنى أو السلطان فقط', en: 'Only being rich or powerful' } },
      { id: 'c', text: { fr: 'L\'ignorance, la contrainte, l\'erreur et l\'oubli, la folie et l\'enfance', ar: 'الجهل، والإكراه، والخطأ والنسيان، والجنون والصغر', en: 'Ignorance, coercion, error and forgetfulness, insanity and childhood' } },
      { id: 'd', text: { fr: 'Le fait d\'appartenir à une autre école de fiqh', ar: 'الانتساب إلى مذهب فقهي آخر', en: 'Belonging to another school of fiqh' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'La leçon sur les règles du takfir (Aqîda avancée, leçon 7) distingue le jugement sur l\'acte et le jugement sur la personne, et énumère les empêchements : l\'ignorance (« Et Nous n\'avons jamais puni [un peuple] avant de [lui] avoir envoyé un Messager », Al-Isrā\' 15), la contrainte (An-Naḥl 106), l\'erreur et l\'oubli (Ibn Mājah 2045 ; Muslim 126), la folie et l\'enfance (at-Tirmidhī 1423). L\'homme qui doutait qu\'Allah puisse le ressusciter a été pardonné (al-Bukhārī 3481).',
      ar: 'فرّق درس ضوابط التكفير (العقيدة المتقدمة، الدرس 7) بين الحكم على الفعل والحكم على المعيّن، وذكر الموانع: الجهل ﴿ وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا ﴾ (الإسراء: 15)، والإكراه (النحل: 106)، والخطأ والنسيان (ابن ماجه 2045، مسلم 126)، والجنون والصغر (الترمذي 1423). وقد غفر الله للرجل الذي شكّ في قدرته على بعثه (البخاري 3481).',
      en: 'The lesson on the rules of takfir (Advanced Aqeedah, lesson 7) distinguishes the ruling on the act from the ruling on the person, and lists the impediments: ignorance ("And never would We punish until We sent a messenger", Al-Isra\' 15), coercion (An-Nahl 106), error and forgetfulness (Ibn Mājah 2045; Muslim 126), insanity and childhood (at-Tirmidhī 1423). The man who doubted that Allah could resurrect him was forgiven (al-Bukhārī 3481).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'extremisme-takfir',
  },
  {
    id: 'aqeedah-takfir-002',
    question: {
      fr: 'Que reprochait Ibn \'Umar aux Khawārij, selon le propos cité par al-Bukhārī ?',
      ar: 'ماذا أنكر ابن عمر على الخوارج فيما ذكره البخاري؟',
      en: 'What did Ibn \'Umar reproach the Khawārij for, according to the statement cited by al-Bukhārī?',
    },
    options: [
      { id: 'a', text: { fr: 'D\'avoir pris des versets révélés au sujet des mécréants et de les avoir appliqués aux croyants', ar: 'أنهم انطلقوا إلى آيات نزلت في الكفار فجعلوها على المؤمنين', en: 'Taking verses revealed about the disbelievers and applying them to the believers' } },
      { id: 'b', text: { fr: 'D\'avoir trop prié la nuit', ar: 'كثرة قيام الليل', en: 'Praying too much at night' } },
      { id: 'c', text: { fr: 'D\'avoir appris le Coran par cœur', ar: 'حفظ القرآن', en: 'Memorising the Qur\'an' } },
      { id: 'd', text: { fr: 'D\'avoir combattu les Byzantins', ar: 'قتال الروم', en: 'Fighting the Byzantines' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn \'Umar : « Ils sont allés vers des versets révélés au sujet des mécréants et les ont appliqués aux croyants » (cité par al-Bukhārī, livre de l\'appel au repentir des apostats). Pour Ahl as-Sunna, les grands péchés ne font pas sortir de l\'Islam : « même s\'il a forniqué et volé » (al-Bukhārī 1237).',
      ar: 'قال ابن عمر في الخوارج: إنهم انطلقوا إلى آيات نزلت في الكفار فجعلوها على المؤمنين (ذكره البخاري في كتاب استتابة المرتدين). وعند أهل السنة لا يُخرج الكبيرة صاحبها من الإسلام: « وَإِنْ زَنَى وَإِنْ سَرَقَ » (البخاري 1237).',
      en: 'Ibn \'Umar: "They went to verses revealed about the disbelievers and applied them to the believers" (cited by al-Bukhārī, book of calling apostates to repent). For Ahl as-Sunnah, major sins do not take one out of Islam: "even if he committed fornication and theft" (al-Bukhārī 1237).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'extremisme-takfir',
  },
  {
    id: 'aqeedah-takfir-003',
    question: {
      fr: 'Que dit le Prophète ﷺ à Usāma, qui avait tué un homme après qu\'il eut dit « Lā ilāha illā Allāh », pensant qu\'il le disait par peur des armes ?',
      ar: 'ماذا قال النبي ﷺ لأسامة لما قتل رجلًا بعد أن قال: لا إله إلا الله، ظانًّا أنه قالها خوفًا من السلاح؟',
      en: 'What did the Prophet ﷺ say to Usāmah, who had killed a man after he said "Lā ilāha illā Allāh", thinking he said it out of fear of weapons?',
    },
    options: [
      { id: 'a', text: { fr: 'Il le félicita de sa vigilance', ar: 'أثنى على يقظته', en: 'He praised him for his vigilance' } },
      { id: 'b', text: { fr: '« Lui as-tu ouvert le cœur pour savoir s\'il l\'avait dit ou non ? »', ar: 'أفلا شققت عن قلبه حتى تعلم أقالها أم لا', en: '"Did you cut open his heart to know whether he said it or not?"' } },
      { id: 'c', text: { fr: 'Il ne lui dit rien', ar: 'لم يقل له شيئًا', en: 'He said nothing to him' } },
      { id: 'd', text: { fr: '« Tu as bien fait, car il mentait »', ar: 'أحسنت، فقد كان كاذبًا', en: '"You did well, for he was lying"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Lui as-tu ouvert le cœur pour savoir s\'il l\'avait dit ou non ? » (Muslim 96). On ne fouille pas les cœurs : on juge sur l\'apparent, et l\'on vérifie les nouvelles avant de juger (Al-Ḥujurāt 6 ; Aqîda avancée, leçon 7).',
      ar: 'قال ﷺ لأسامة: « أَفَلاَ شَقَقْتَ عَنْ قَلْبِهِ حَتَّى تَعْلَمَ أَقَالَهَا أَمْ لاَ » (مسلم 96). فلا يُفتَّش عن القلوب، ويُحكم بالظاهر، ويُتبيَّن قبل الحكم (الحجرات: 6؛ العقيدة المتقدمة، الدرس 7).',
      en: '"Did you cut open his heart to know whether he said it or not?" (Muslim 96). Hearts are not searched: one judges by what is apparent, and verifies news before judging (Al-Hujurat 6; Advanced Aqeedah, lesson 7).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'extremisme-takfir',
  },
  {
    id: 'aqeedah-takfir-004',
    question: {
      fr: 'Comment le Prophète ﷺ traita-t-il Ḥāṭib, qui avait informé Quraysh et que \'Umar voulait tuer comme hypocrite ?',
      ar: 'كيف عامل النبي ﷺ حاطبًا الذي أخبر قريشًا وأراد عمر قتله لنفاقه؟',
      en: 'How did the Prophet ﷺ treat Ḥāṭib, who had informed Quraysh and whom \'Umar wanted to kill as a hypocrite?',
    },
    options: [
      { id: 'a', text: { fr: 'Il ordonna de le tuer sur-le-champ', ar: 'أمر بقتله فورًا', en: 'He ordered him killed on the spot' } },
      { id: 'b', text: { fr: 'Il le déclara mécréant sans l\'entendre', ar: 'كفّره دون أن يسمع منه', en: 'He declared him a disbeliever without hearing him' } },
      { id: 'c', text: { fr: 'Il le bannit de Médine', ar: 'نفاه من المدينة', en: 'He banished him from Medina' } },
      { id: 'd', text: { fr: 'Il écouta son excuse, dit « il a dit vrai », et rappela qu\'il avait assisté à Badr', ar: 'سمع عذره وقال: صدق، وذكّر بأنه شهد بدرًا', en: 'He listened to his excuse, said "he has told the truth", and recalled that he had been present at Badr' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '\'Umar voulut tuer Ḥāṭib en disant qu\'il était hypocrite ; le Prophète ﷺ écouta Ḥāṭib, dit « il a dit vrai », et rappela qu\'il avait assisté à Badr (al-Bukhārī 3007). C\'est la règle « écouter l\'excuse » de la méthodologie sunnite du takfir (Aqîda avancée, leçon 7).',
      ar: 'أراد عمر قتل حاطب قائلًا إنه منافق، فسمع النبي ﷺ من حاطب وقال: صدق، وذكّر بأنه شهد بدرًا (البخاري 3007). وهذه قاعدة سماع العذر في منهج أهل السنة في التكفير (العقيدة المتقدمة، الدرس 7).',
      en: '\'Umar wanted to kill Ḥāṭib, saying he was a hypocrite; the Prophet ﷺ listened to Ḥāṭib, said "he has told the truth", and recalled that he had been present at Badr (al-Bukhārī 3007). This is the rule of "hearing the excuse" in the Sunni method of takfir (Advanced Aqeedah, lesson 7).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'extremisme-takfir',
  },
  {
    id: 'aqeedah-takfir-005',
    question: {
      fr: 'Selon le hadith rapporté par an-Nasā\'ī, qu\'est-ce qui a fait périr ceux qui étaient avant nous ?',
      ar: 'ما الذي أهلك من كان قبلنا في الحديث الذي رواه النسائي؟',
      en: 'According to the hadith reported by an-Nasā\'ī, what destroyed those who came before us?',
    },
    options: [
      { id: 'a', text: { fr: 'La pauvreté', ar: 'الفقر', en: 'Poverty' } },
      { id: 'b', text: { fr: 'Les guerres extérieures', ar: 'الحروب الخارجية', en: 'External wars' } },
      { id: 'c', text: { fr: 'L\'excès en religion (al-ghuluw)', ar: 'الغلو في الدين', en: 'Excess in religion (al-ghuluw)' } },
      { id: 'd', text: { fr: 'Le manque de savants', ar: 'قلة العلماء', en: 'The lack of scholars' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Gardez-vous de l\'excès en religion, car c\'est l\'excès en religion qui a fait périr ceux qui étaient avant vous » (an-Nasā\'ī 3057). Et : « La religion est facilité, et nul ne s\'y montre excessif sans qu\'elle le vainque » (al-Bukhārī 39) ; « Accuser un croyant de mécréance équivaut à le tuer » (al-Bukhārī 6105).',
      ar: 'قال ﷺ: « وَإِيَّاكُمْ وَالْغُلُوَّ فِي الدِّينِ فَإِنَّمَا أَهْلَكَ مَنْ كَانَ قَبْلَكُمُ الْغُلُوُّ فِي الدِّينِ » (النسائي 3057). وقال: إن الدين يسر ولن يشادّ الدين أحد إلا غلبه (البخاري 39)، ومن رمى مؤمنًا بكفر فهو كقتله (البخاري 6105).',
      en: '"Beware of excess in religion, for it was excess in religion that destroyed those before you" (an-Nasā\'ī 3057). And: "Religion is ease, and no one makes it hard upon himself without it overcoming him" (al-Bukhārī 39); "Accusing a believer of disbelief is like killing him" (al-Bukhārī 6105).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'extremisme-takfir',
  },
  {
    id: 'aqeedah-takfir-006',
    question: {
      fr: 'Comment ash-Shāṭibī (al-I\'tiṣām) définit-il l\'innovation (bid\'a) ?',
      ar: 'كيف عرّف الشاطبي البدعة في الاعتصام؟',
      en: 'How does ash-Shāṭibī (al-I\'tiṣām) define innovation (bid\'ah)?',
    },
    options: [
      { id: 'a', text: { fr: 'Une voie inventée dans la religion, qui imite la Loi, et par laquelle on vise l\'excès dans l\'adoration d\'Allah', ar: 'طريقة في الدين مخترعة تضاهي الشرعية يُقصد بالسلوك عليها المبالغة في التعبد لله', en: 'An invented path in the religion, imitating the Law, by which one aims at excess in worshipping Allah' } },
      { id: 'b', text: { fr: 'Toute chose nouvelle, même dans les affaires du monde', ar: 'كل جديد ولو في أمور الدنيا', en: 'Anything new, even in worldly affairs' } },
      { id: 'c', text: { fr: 'Toute pratique qu\'un savant n\'aime pas', ar: 'كل عمل لا يحبه عالم', en: 'Any practice a scholar dislikes' } },
      { id: 'd', text: { fr: 'Ce que fait la majorité des gens', ar: 'ما يفعله أكثر الناس', en: 'What most people do' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ash-Shāṭibī : « une voie inventée dans la religion, qui imite la Loi, et par laquelle on vise l\'excès dans l\'adoration d\'Allah » (al-I\'tiṣām). « Toute innovation est égarement » (Muslim 867). Le mot de \'Umar sur la prière en groupe en Ramadan, « quelle bonne innovation » (al-Bukhārī 2010), est pris au sens linguistique selon Ibn Rajab (Aqîda avancée, leçon 8).',
      ar: 'قال الشاطبي في الاعتصام: البدعة طريقة في الدين مخترعة تضاهي الشرعية يُقصد بالسلوك عليها المبالغة في التعبد لله سبحانه. وقال ﷺ: وكل بدعة ضلالة (مسلم 867). وقول عمر في جمع الناس في رمضان: نعم البدعة هذه (البخاري 2010) بدعة لغوية عند ابن رجب (العقيدة المتقدمة، الدرس 8).',
      en: 'Ash-Shāṭibī: "an invented path in the religion, imitating the Law, by which one aims at excess in worshipping Allah" (al-I\'tiṣām). "Every innovation is misguidance" (Muslim 867). \'Umar\'s words on the congregational prayer in Ramadan, "what a good innovation" (al-Bukhārī 2010), are taken in the linguistic sense according to Ibn Rajab (Advanced Aqeedah, lesson 8).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'extremisme-takfir',
  },
];

// ============================================
// Tawassul, tombes et karāmāt (Aqîda avancée, leçons 2, 9 et 10) ; identifiants hérités « soufisme »
// ============================================

const tawassulQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-soufisme-001',
    question: {
      fr: 'Quelles formes de tawassul la leçon de l\'Aqîda avancée présente-t-elle comme légitimes ?',
      ar: 'ما أنواع التوسل المشروع التي ذكرها درس العقيدة المتقدمة؟',
      en: 'Which forms of tawassul does the Advanced Aqeedah lesson present as legitimate?',
    },
    options: [
      { id: 'a', text: { fr: 'Par le rang d\'un saint enterré', ar: 'بجاه الولي المقبور', en: 'By the rank of a buried saint' } },
      { id: 'b', text: { fr: 'Par les noms et attributs d\'Allah, par ses bonnes œuvres, par sa foi, et par l\'invocation d\'un pieux vivant', ar: 'بأسماء الله وصفاته، وبالعمل الصالح، وبالإيمان، وبدعاء الصالح الحي', en: 'By Allah\'s names and attributes, by one\'s good deeds, by one\'s faith, and by the supplication of a living pious person' } },
      { id: 'c', text: { fr: 'En demandant directement aux morts', ar: 'بسؤال الأموات مباشرة', en: 'By asking the dead directly' } },
      { id: 'd', text: { fr: 'Aucune : tout tawassul est interdit', ar: 'لا شيء، فكل توسل ممنوع', en: 'None: all tawassul is forbidden' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Par les noms d\'Allah (Al-A\'rāf 180) ; par les bonnes œuvres, comme les trois hommes de la grotte (al-Bukhārī 2272) ; par la foi (Āl \'Imrān 16, 53) ; par l\'invocation d\'un pieux vivant : l\'homme qui demanda au Prophète ﷺ d\'invoquer pour la pluie (al-Bukhārī 1013), \'Umar et al-\'Abbās (al-Bukhārī 1010), Uways (Muslim 2542). Le tawassul par le rang de la créature n\'est pas rapporté des Compagnons (Ibn Taymiyya, Qā\'ida Jalīla).',
      ar: 'بأسماء الله (الأعراف: 180)، وبالعمل الصالح كأصحاب الغار (البخاري 2272)، وبالإيمان (آل عمران: 16، 53)، وبدعاء الصالح الحي: الرجل الذي سأل النبي ﷺ أن يستسقي (البخاري 1013)، وعمر والعباس (البخاري 1010)، وأويس (مسلم 2542). أما التوسل بجاه المخلوق فلم يُنقل عن الصحابة (ابن تيمية، قاعدة جليلة).',
      en: 'By Allah\'s names (Al-A\'raf 180); by good deeds, like the three men of the cave (al-Bukhārī 2272); by faith (Al \'Imran 16, 53); by the supplication of a living pious person: the man who asked the Prophet ﷺ to pray for rain (al-Bukhārī 1013), \'Umar and al-\'Abbās (al-Bukhārī 1010), Uways (Muslim 2542). Tawassul by the rank of a creature is not reported from the Companions (Ibn Taymiyyah, Qā\'idah Jalīlah).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'tawassul',
  },
  {
    id: 'aqeedah-soufisme-002',
    question: {
      fr: 'Après la mort du Prophète ﷺ, par quoi \'Umar demanda-t-il la pluie, et qu\'en conclut Ibn Taymiyya ?',
      ar: 'بمَ استسقى عمر بعد وفاة النبي ﷺ، وماذا استنتج ابن تيمية من ذلك؟',
      en: 'After the Prophet\'s ﷺ death, through what did \'Umar ask for rain, and what did Ibn Taymiyyah conclude from it?',
    },
    options: [
      { id: 'a', text: { fr: 'Par la tombe du Prophète ﷺ, ce qui montre qu\'on peut invoquer près des tombes', ar: 'بقبر النبي ﷺ، فيجوز الدعاء عند القبور', en: 'By the Prophet\'s ﷺ grave, which shows one may supplicate at graves' } },
      { id: 'b', text: { fr: 'Par un objet ayant appartenu au Prophète ﷺ', ar: 'بأثر من آثار النبي ﷺ', en: 'By an object that belonged to the Prophet ﷺ' } },
      { id: 'c', text: { fr: 'Par le rang des anges', ar: 'بجاه الملائكة', en: 'By the rank of the angels' } },
      { id: 'd', text: { fr: 'Par l\'invocation d\'al-\'Abbās, vivant ; s\'ils avaient pratiqué le tawassul par la personne du Prophète ﷺ après sa mort, ils ne l\'auraient pas délaissé', ar: 'بدعاء العباس الحي، ولو كان التوسل بذات النبي ﷺ بعد موته من عملهم لما تركوه', en: 'By the supplication of al-\'Abbās, who was alive; had tawassul through the Prophet\'s ﷺ person after his death been their practice, they would not have abandoned it' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '\'Umar dit : « Ô Allah, nous faisions le tawassul vers Toi par notre Prophète et Tu nous donnais la pluie ; nous faisons le tawassul vers Toi par l\'oncle de notre Prophète : donne-nous la pluie » (al-Bukhārī 1010). Ibn Taymiyya : ils se sont tournés vers l\'invocation d\'al-\'Abbās vivant ; si le tawassul par la personne du Prophète ﷺ après sa mort avait été leur pratique, ils ne l\'auraient pas délaissé (Qā\'ida Jalīla).',
      ar: 'قال عمر: « اللَّهُمَّ إِنَّا كُنَّا نَتَوَسَّلُ إِلَيْكَ بِنَبِيِّنَا فَتَسْقِينَا وَإِنَّا نَتَوَسَّلُ إِلَيْكَ بِعَمِّ نَبِيِّنَا فَاسْقِنَا » (البخاري 1010). قال ابن تيمية: عدلوا إلى دعاء العباس وهو حي، ولو كان التوسل بذات النبي ﷺ بعد موته مشروعًا عندهم لما تركوه (قاعدة جليلة).',
      en: '\'Umar said: "O Allah, we used to seek a means to You through our Prophet and You would give us rain; now we seek a means to You through our Prophet\'s uncle, so give us rain" (al-Bukhārī 1010). Ibn Taymiyyah: they turned to the supplication of al-\'Abbās while he was alive; had tawassul through the Prophet\'s ﷺ person after his death been their practice, they would not have abandoned it (Qā\'idah Jalīlah).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'tawassul',
  },
  {
    id: 'aqeedah-soufisme-003',
    question: {
      fr: 'Que dit le Coran de ceux que l\'on invoque en dehors d\'Allah, parmi les morts ?',
      ar: 'ماذا يقول القرآن عمن يُدعى من دون الله من الأموات؟',
      en: 'What does the Qur\'an say about those who are invoked besides Allah among the dead?',
    },
    options: [
      { id: 'a', text: { fr: 'Si on les invoque, ils n\'entendent pas l\'invocation ; or l\'invocation, c\'est l\'adoration', ar: 'إن تدعوهم لا يسمعوا دعاءكم، والدعاء هو العبادة', en: 'If you invoke them, they do not hear your supplication; and supplication is worship' } },
      { id: 'b', text: { fr: 'Ils répondent mieux que les vivants', ar: 'يستجيبون أكثر من الأحياء', en: 'They answer better than the living' } },
      { id: 'c', text: { fr: 'On peut les invoquer s\'ils étaient pieux', ar: 'يجوز دعاؤهم إن كانوا صالحين', en: 'One may invoke them if they were pious' } },
      { id: 'd', text: { fr: 'Le Coran n\'en parle pas', ar: 'لم يذكر القرآن ذلك', en: 'The Qur\'an does not speak of it' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Si vous les invoquez, ils n\'entendent pas votre invocation » (Fāṭir 14) ; « N\'invoquez donc personne avec Allah » (Al-Jinn 18). Et : « L\'invocation, c\'est l\'adoration » (Abū Dāwūd 1479, at-Tirmidhī 2969). Les idoles du peuple de Noé étaient au départ des hommes pieux, dont on dressa les stèles après leur mort (al-Bukhārī 4920).',
      ar: 'قال تعالى: ﴿ إِنْ تَدْعُوهُمْ لَا يَسْمَعُوا دُعَاءَكُمْ ﴾ (فاطر: 14)، و﴿ فَلَا تَدْعُوا مَعَ اللَّهِ أَحَدًا ﴾ (الجن: 18). وقال ﷺ: الدعاء هو العبادة (أبو داود 1479، الترمذي 2969). وكانت أصنام قوم نوح رجالًا صالحين نُصبت أنصابهم بعد موتهم (البخاري 4920).',
      en: '"If you invoke them, they do not hear your supplication" (Fatir 14); "so do not invoke with Allah anyone" (Al-Jinn 18). And: "Supplication is worship" (Abū Dāwūd 1479, at-Tirmidhī 2969). The idols of Noah\'s people were originally pious men whose memorial stones were set up after their death (al-Bukhārī 4920).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'tawassul',
  },
  {
    id: 'aqeedah-soufisme-004',
    question: {
      fr: 'Pour quelle raison le Prophète ﷺ a-t-il maudit les Juifs et les Chrétiens, dans le hadith rapporté par al-Bukhārī ?',
      ar: 'لماذا لعن النبي ﷺ اليهود والنصارى في الحديث الذي رواه البخاري؟',
      en: 'Why did the Prophet ﷺ curse the Jews and the Christians, in the hadith reported by al-Bukhārī?',
    },
    options: [
      { id: 'a', text: { fr: 'Parce qu\'ils commerçaient avec les Arabes', ar: 'لأنهم تاجروا مع العرب', en: 'Because they traded with the Arabs' } },
      { id: 'b', text: { fr: 'Parce qu\'ils voyageaient beaucoup', ar: 'لكثرة أسفارهم', en: 'Because they travelled a lot' } },
      { id: 'c', text: { fr: 'Parce qu\'ils ont pris les tombes de leurs prophètes pour lieux de prière', ar: 'لأنهم اتخذوا قبور أنبيائهم مساجد', en: 'Because they took the graves of their prophets as places of prayer' } },
      { id: 'd', text: { fr: 'Parce qu\'ils parlaient une autre langue', ar: 'لأنهم يتكلمون لغة أخرى', en: 'Because they spoke another language' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Malédiction d\'Allah sur les Juifs et les Chrétiens : ils ont pris les tombes de leurs prophètes pour lieux de prière » (al-Bukhārī 435). La leçon sur les karāmāt (Aqîda avancée, leçon 10) le cite parmi les formes d\'excès envers les pieux, avec le fait de leur demander secours (Al-Jinn 18).',
      ar: 'قال ﷺ: « لَعْنَةُ اللَّهِ عَلَى الْيَهُودِ وَالنَّصَارَى اتَّخَذُوا قُبُورَ أَنْبِيَائِهِمْ مَسَاجِدَ » (البخاري 435). وذكره درس الكرامات (العقيدة المتقدمة، الدرس 10) من صور الغلو في الصالحين، مع الاستغاثة بهم (الجن: 18).',
      en: '"Allah\'s curse be upon the Jews and the Christians: they took the graves of their prophets as places of prayer" (al-Bukhārī 435). The lesson on karāmāt (Advanced Aqeedah, lesson 10) cites it among the forms of excess towards the pious, along with asking them for help (Al-Jinn 18).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'tawassul',
  },
  {
    id: 'aqeedah-soufisme-005',
    question: {
      fr: 'Que croient Ahl as-Sunna au sujet des karāmāt (prodiges des alliés d\'Allah) ?',
      ar: 'ما معتقد أهل السنة في كرامات الأولياء؟',
      en: 'What do Ahl as-Sunnah believe about karāmāt (wonders of Allah\'s allies)?',
    },
    options: [
      { id: 'a', text: { fr: 'Ils les nient toutes', ar: 'ينكرونها كلها', en: 'They deny all of them' } },
      { id: 'b', text: { fr: 'Ils y croient : Allah fait advenir de l\'extraordinaire par la main de Ses alliés, comme la lumière qui précéda Usayd et \'Abbād, ou le raisin de Khubayb captif', ar: 'يؤمنون بها: ما يُجريه الله من خوارق على أيدي أوليائه، كالنور الذي أضاء لأسيد وعباد، وعنب خبيب وهو أسير', en: 'They believe in them: Allah brings about the extraordinary at the hands of His allies, like the light that went before Usayd and \'Abbād, or the grapes of the captive Khubayb' } },
      { id: 'c', text: { fr: 'Ils en font une preuve que le saint peut être invoqué', ar: 'يجعلونها دليلًا على جواز دعاء الولي', en: 'They take them as proof that the saint may be invoked' } },
      { id: 'd', text: { fr: 'Ils pensent que tout prodige prouve la sainteté', ar: 'يرون أن كل خارق دليل على الولاية', en: 'They think every wonder proves sainthood' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Taymiyya compte parmi les fondements d\'Ahl as-Sunna la foi aux karāmāt des alliés d\'Allah (al-\'Aqīda al-Wāsiṭiyya) : la subsistance de Maryam (Āl \'Imrān 37), les gens de la caverne (Al-Kahf 25), la lumière d\'Usayd ibn Ḥuḍayr et \'Abbād ibn Bishr (al-Bukhārī 3805), le raisin de Khubayb (al-Bukhārī 3045). Mais les nouvelles des devins ne sont pas des karāmāt (al-Bukhārī 5762), et l\'allié d\'Allah est celui qui croit et craint Allah (Yūnus 63).',
      ar: 'عدّ ابن تيمية في العقيدة الواسطية من أصول أهل السنة التصديق بكرامات الأولياء: رزق مريم (آل عمران: 37)، وأهل الكهف (الكهف: 25)، والنور الذي أضاء لأسيد بن حضير وعباد بن بشر (البخاري 3805)، وعنب خبيب (البخاري 3045). وليست أخبار الكهان كرامة (البخاري 5762)، والولي هو المؤمن التقي (يونس: 63).',
      en: 'Ibn Taymiyyah counts among the foundations of Ahl as-Sunnah belief in the karāmāt of Allah\'s allies (al-\'Aqīdah al-Wāsiṭiyyah): Maryam\'s provision (Al \'Imran 37), the people of the cave (Al-Kahf 25), the light of Usayd ibn Ḥuḍayr and \'Abbād ibn Bishr (al-Bukhārī 3805), Khubayb\'s grapes (al-Bukhārī 3045). But the reports of soothsayers are not karāmāt (al-Bukhārī 5762), and Allah\'s ally is the one who believes and fears Allah (Yunus 63).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'tawassul',
  },
];

// ============================================
// Groupes théologiques (Aqîda 1, leçon 1 ; Aqîda 2, leçon 4 ; Aqîda avancée, leçon 12)
// ============================================

const sectesQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-sectes-001',
    question: {
      fr: 'Selon al-\'Aqīda al-Wāsiṭiyya, entre quels groupes Ahl as-Sunna se tiennent-ils dans la question des noms de la foi et de la religion ?',
      ar: 'بين أي الفرق يقف أهل السنة في باب أسماء الإيمان والدين كما في العقيدة الواسطية؟',
      en: 'According to al-\'Aqīdah al-Wāsiṭiyyah, between which groups do Ahl as-Sunnah stand on the names of faith and religion?',
    },
    options: [
      { id: 'a', text: { fr: 'Entre les chrétiens et les juifs', ar: 'بين النصارى واليهود', en: 'Between the Christians and the Jews' } },
      { id: 'b', text: { fr: 'Entre les Arabes et les non-Arabes', ar: 'بين العرب والعجم', en: 'Between Arabs and non-Arabs' } },
      { id: 'c', text: { fr: 'Entre les Ḥarūriyya (Khawārij) et les Mu\'tazila d\'un côté, les Murji\'a et les Jahmiyya de l\'autre', ar: 'بين الحرورية والمعتزلة من جهة، والمرجئة والجهمية من جهة أخرى', en: 'Between the Ḥarūriyyah (Khawārij) and the Mu\'tazilah on one side, the Murji\'ah and the Jahmiyyah on the other' } },
      { id: 'd', text: { fr: 'Entre les savants et les gens du commun', ar: 'بين العلماء والعامة', en: 'Between scholars and common people' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'D\'après al-\'Aqīda al-Wāsiṭiyya, résumée dans la leçon sur la modération (Aqîda avancée, leçon 12) : les Ḥarūriyya et les Mu\'tazila font sortir de la foi pour les grands péchés ; les Murji\'a et les Jahmiyya séparent l\'action de la foi ; Ahl as-Sunna disent que la foi est parole et action, qu\'elle augmente et diminue (al-Bukhārī, livre de la foi), et que le grand pécheur reste croyant (al-Bukhārī 1237).',
      ar: 'في العقيدة الواسطية كما لخّصها درس الوسطية (العقيدة المتقدمة، الدرس 12): الحرورية والمعتزلة يُخرجون صاحب الكبيرة من الإيمان، والمرجئة والجهمية يفصلون العمل عن الإيمان، وأهل السنة يقولون: الإيمان قول وعمل يزيد وينقص (البخاري، كتاب الإيمان)، وصاحب الكبيرة لا يخرج من الإيمان (البخاري 1237).',
      en: 'According to al-\'Aqīdah al-Wāsiṭiyyah, summarised in the lesson on moderation (Advanced Aqeedah, lesson 12): the Ḥarūriyyah and the Mu\'tazilah expel people from faith for major sins; the Murji\'ah and the Jahmiyyah separate action from faith; Ahl as-Sunnah say that faith is word and action, that it increases and decreases (al-Bukhārī, book of faith), and that the major sinner remains a believer (al-Bukhārī 1237).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'sectes-theologiques',
  },
  {
    id: 'aqeedah-sectes-002',
    question: {
      fr: 'Pour les attributs d\'Allah, entre quels groupes Ahl as-Sunna se tiennent-ils, selon al-\'Aqīda al-Wāsiṭiyya ?',
      ar: 'بين أي الفرق يقف أهل السنة في باب الصفات كما في العقيدة الواسطية؟',
      en: 'On Allah\'s attributes, between which groups do Ahl as-Sunnah stand, according to al-\'Aqīdah al-Wāsiṭiyyah?',
    },
    options: [
      { id: 'a', text: { fr: 'Entre les Mushabbiha, qui assimilent Allah à Sa création, et les Jahmiyya, qui nient les attributs', ar: 'بين المشبّهة الذين يشبهون الله بخلقه، والجهمية الذين ينفون الصفات', en: 'Between the Mushabbihah, who liken Allah to His creation, and the Jahmiyyah, who deny the attributes' } },
      { id: 'b', text: { fr: 'Entre les Qadariyya et les Jabriyya', ar: 'بين القدرية والجبرية', en: 'Between the Qadariyyah and the Jabriyyah' } },
      { id: 'c', text: { fr: 'Entre les Rāfiḍa et les Khawārij', ar: 'بين الرافضة والخوارج', en: 'Between the Rāfiḍah and the Khawārij' } },
      { id: 'd', text: { fr: 'Entre les philosophes grecs et les juifs', ar: 'بين فلاسفة اليونان واليهود', en: 'Between the Greek philosophers and the Jews' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ahl as-Sunna affirment sans assimiler : « Il n\'y a rien qui Lui ressemble ; et c\'est Lui l\'Audient, le Clairvoyant » (Ash-Shūrā 11). Les Mushabbiha assimilent Allah à Sa création ; les Jahmiyya nient les attributs (al-\'Aqīda al-Wāsiṭiyya ; Aqîda avancée, leçon 12).',
      ar: 'أهل السنة يثبتون بلا تمثيل: ﴿ لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ ﴾ (الشورى: 11). والمشبّهة يشبهون الله بخلقه، والجهمية ينفون الصفات (العقيدة الواسطية؛ العقيدة المتقدمة، الدرس 12).',
      en: 'Ahl as-Sunnah affirm without likening: "There is nothing like unto Him, and He is the Hearing, the Seeing" (Ash-Shura 11). The Mushabbihah liken Allah to His creation; the Jahmiyyah deny the attributes (al-\'Aqīdah al-Wāsiṭiyyah; Advanced Aqeedah, lesson 12).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'sectes-theologiques',
  },
  {
    id: 'aqeedah-sectes-003',
    question: {
      fr: 'Qui se mit le premier, à Bassora, à dire qu\'il n\'y a pas de destin, et que répondit Ibn \'Umar ?',
      ar: 'من أول من قال في القدر بالبصرة، وبمَ أجاب ابن عمر؟',
      en: 'Who was the first, in Basra, to say there is no decree, and what did Ibn \'Umar answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Jahm ibn Ṣafwān ; Ibn \'Umar garda le silence', ar: 'جهم بن صفوان، وسكت ابن عمر', en: 'Jahm ibn Ṣafwān; Ibn \'Umar remained silent' } },
      { id: 'b', text: { fr: 'Al-Ḥasan al-Baṣrī ; Ibn \'Umar l\'approuva', ar: 'الحسن البصري، ووافقه ابن عمر', en: 'Al-Ḥasan al-Baṣrī; Ibn \'Umar approved of him' } },
      { id: 'c', text: { fr: 'Wāṣil ibn \'Aṭā\' ; Ibn \'Umar ne le connaissait pas', ar: 'واصل بن عطاء، ولم يعرفه ابن عمر', en: 'Wāṣil ibn \'Aṭā\'; Ibn \'Umar did not know him' } },
      { id: 'd', text: { fr: 'Ma\'bad al-Juhanī ; Ibn \'Umar se déclara innocent de ces gens : Allah n\'accepterait d\'eux même une montagne d\'or dépensée tant qu\'ils ne croient pas au destin', ar: 'معبد الجهني، فتبرأ منهم ابن عمر وقال: لو أنفق أحدهم مثل أحد ذهبًا ما قبله الله منه حتى يؤمن بالقدر', en: 'Ma\'bad al-Juhanī; Ibn \'Umar declared himself innocent of these people: Allah would not accept from them even a mountain of gold spent, until they believe in the decree' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Yaḥyā ibn Ya\'mar rapporte que le premier à parler du destin (pour le nier) à Bassora fut Ma\'bad al-Juhanī. Ibn \'Umar répondit : « Si tu rencontres ces gens, dis-leur que je suis innocent d\'eux et qu\'ils sont innocents de moi », puis jura qu\'Allah n\'accepterait pas d\'eux l\'équivalent du mont Uḥud en or dépensé tant qu\'ils ne croient pas au destin (Muslim 8). La leçon sur la modération nomme ce groupe les Qadariyya.',
      ar: 'قال يحيى بن يعمر: كان أول من قال في القدر بالبصرة معبد الجهني. فقال ابن عمر: « فَإِذَا لَقِيتَ أُولَئِكَ فَأَخْبِرْهُمْ أَنِّي بَرِيءٌ مِنْهُمْ وَأَنَّهُمْ بُرَآءُ مِنِّي »، وحلف أن لو أنفق أحدهم مثل أحد ذهبًا ما قبله الله منه حتى يؤمن بالقدر (مسلم 8). وهؤلاء هم القدرية في درس الوسطية.',
      en: 'Yaḥyā ibn Ya\'mar reports that the first to speak about the decree (to deny it) in Basra was Ma\'bad al-Juhanī. Ibn \'Umar answered: "If you meet these people, tell them that I am innocent of them and they are innocent of me", then swore that Allah would not accept from them the equivalent of Mount Uḥud in gold spent until they believe in the decree (Muslim 8). The lesson on moderation calls this group the Qadariyyah.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'sectes-theologiques',
  },
  {
    id: 'aqeedah-sectes-004',
    question: {
      fr: 'Abū Hurayra récita « Allah est, en vérité, Celui qui entend et qui voit tout » en posant le pouce sur son oreille et le doigt suivant sur son œil. À qui Abū Dāwūd dit-il que c\'est une réponse ?',
      ar: 'قرأ أبو هريرة آية السمع والبصر ووضع إبهامه على أذنه والتي تليها على عينه. على من قال أبو داود إن هذا ردّ؟',
      en: 'Abū Hurayrah recited "Allah is ever Hearing and Seeing" placing his thumb on his ear and the next finger on his eye. To whom did Abū Dāwūd say this was a refutation?',
    },
    options: [
      { id: 'a', text: { fr: 'Aux Khawārij, qui excommunient les pécheurs', ar: 'على الخوارج الذين يكفّرون بالذنوب', en: 'The Khawārij, who excommunicate sinners' } },
      { id: 'b', text: { fr: 'Aux Jahmiyya, qui niaient l\'ouïe et la vue d\'Allah', ar: 'على الجهمية الذين ينفون السمع والبصر', en: 'The Jahmiyyah, who denied Allah\'s hearing and sight' } },
      { id: 'c', text: { fr: 'Aux Qadariyya, qui niaient le destin', ar: 'على القدرية نفاة القدر', en: 'The Qadariyyah, who denied the decree' } },
      { id: 'd', text: { fr: 'Aux Murji\'a, qui séparaient l\'action de la foi', ar: 'على المرجئة الذين فصلوا العمل عن الإيمان', en: 'The Murji\'ah, who separated action from faith' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Abū Hurayra récita le verset (An-Nisā\' 58) et dit : « J\'ai vu le Messager d\'Allah ﷺ poser son pouce sur son oreille et le doigt suivant sur son œil » (Abū Dāwūd 4728). Le rapporteur explique que cela signifie qu\'Allah a une ouïe et une vue, et Abū Dāwūd ajoute que c\'est une réponse aux Jahmiyya (leçon 4 du niveau 2).',
      ar: 'قرأ أبو هريرة الآية (النساء: 58) وقال: « رَأَيْتُ رَسُولَ اللَّهِ يَضَعُ إِبْهَامَهُ عَلَى أُذُنِهِ وَالَّتِي تَلِيهَا عَلَى عَيْنِهِ » (أبو داود 4728). قال الراوي: يعني أن لله سمعًا وبصرًا، وقال أبو داود: وهذا ردّ على الجهمية (الدرس الرابع من المستوى الثاني).',
      en: 'Abū Hurayrah recited the verse (An-Nisa\' 58) and said: "I saw the Messenger of Allah ﷺ place his thumb on his ear and the next finger on his eye" (Abū Dāwūd 4728). The narrator explains that this means Allah has hearing and sight, and Abū Dāwūd adds that it is a refutation of the Jahmiyyah (level 2, lesson 4).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'sectes-theologiques',
  },
  {
    id: 'aqeedah-sectes-005',
    question: {
      fr: 'Quelle est l\'erreur des Murji\'a sur la foi, selon la leçon sur la modération ?',
      ar: 'ما خطأ المرجئة في الإيمان كما في درس الوسطية؟',
      en: 'What is the error of the Murji\'ah concerning faith, according to the lesson on moderation?',
    },
    options: [
      { id: 'a', text: { fr: 'Ils font sortir de l\'Islam pour tout péché', ar: 'يكفّرون بكل ذنب', en: 'They expel people from Islam for every sin' } },
      { id: 'b', text: { fr: 'Ils nient l\'existence d\'Allah', ar: 'ينكرون وجود الله', en: 'They deny Allah\'s existence' } },
      { id: 'c', text: { fr: 'Ils séparent l\'action de la foi', ar: 'يفصلون العمل عن الإيمان', en: 'They separate action from faith' } },
      { id: 'd', text: { fr: 'Ils imposent des prières supplémentaires', ar: 'يوجبون صلوات زائدة', en: 'They impose extra prayers' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Selon al-\'Aqīda al-Wāsiṭiyya (Aqîda avancée, leçon 12), les Murji\'a et les Jahmiyya séparent l\'action de la foi. Al-Bukhārī ouvre pourtant son livre de la foi en disant que la foi est parole et action, qu\'elle augmente et diminue ; la leçon 6 de l\'Aqîda avancée le cite à son texte.',
      ar: 'في العقيدة الواسطية (العقيدة المتقدمة، الدرس 12): المرجئة والجهمية يفصلون العمل عن الإيمان. وقد افتتح البخاري كتاب الإيمان بأن الإيمان قول وفعل يزيد وينقص، وذكره الدرس السادس من العقيدة المتقدمة بنصه.',
      en: 'According to al-\'Aqīdah al-Wāsiṭiyyah (Advanced Aqeedah, lesson 12), the Murji\'ah and the Jahmiyyah separate action from faith. Yet al-Bukhārī opens his book of faith by saying that faith is word and deed, that it increases and decreases; lesson 6 of the Advanced Aqeedah cites it in full.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'sectes-theologiques',
  },
  {
    id: 'aqeedah-sectes-006',
    question: {
      fr: 'Dans les actes d\'Allah (le destin), entre quels groupes Ahl as-Sunna se tiennent-ils, selon al-\'Aqīda al-Wāsiṭiyya ?',
      ar: 'بين أي الفرق يقف أهل السنة في باب أفعال الله (القدر) كما في العقيدة الواسطية؟',
      en: 'In Allah\'s acts (the decree), between which groups do Ahl as-Sunnah stand, according to al-\'Aqīdah al-Wāsiṭiyyah?',
    },
    options: [
      { id: 'a', text: { fr: 'Entre les Jabriyya et les Qadariyya : le serviteur a une volonté, soumise à celle d\'Allah', ar: 'بين الجبرية والقدرية: للعبد مشيئة تابعة لمشيئة الله', en: 'Between the Jabriyyah and the Qadariyyah: the servant has a will, subject to Allah\'s will' } },
      { id: 'b', text: { fr: 'Entre les Mushabbiha et les Jahmiyya', ar: 'بين المشبّهة والجهمية', en: 'Between the Mushabbihah and the Jahmiyyah' } },
      { id: 'c', text: { fr: 'Entre les Rāfiḍa et les Khawārij', ar: 'بين الرافضة والخوارج', en: 'Between the Rāfiḍah and the Khawārij' } },
      { id: 'd', text: { fr: 'Entre les Mu\'tazila et les Murji\'a', ar: 'بين المعتزلة والمرجئة', en: 'Between the Mu\'tazilah and the Murji\'ah' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Les Jabriyya disent l\'homme contraint, les Qadariyya nient le destin ; Ahl as-Sunna disent que le serviteur a une volonté, soumise à celle d\'Allah : « pour celui d\'entre vous qui veut suivre le chemin droit. Mais vous ne pouvez vouloir, que si Allah veut, [Lui], le Seigneur de l\'Univers » (At-Takwīr 28-29 ; Aqîda avancée, leçon 12).',
      ar: 'الجبرية يقولون إن العبد مجبور، والقدرية ينفون القدر، وأهل السنة يقولون: للعبد مشيئة تابعة لمشيئة الله: ﴿ لِمَنْ شَاءَ مِنْكُمْ أَنْ يَسْتَقِيمَ ۝ وَمَا تَشَاءُونَ إِلَّا أَنْ يَشَاءَ اللَّهُ رَبُّ الْعَالَمِينَ ﴾ (التكوير: 28-29؛ العقيدة المتقدمة، الدرس 12).',
      en: 'The Jabriyyah say man is compelled, the Qadariyyah deny the decree; Ahl as-Sunnah say the servant has a will, subject to Allah\'s: "For whoever wills among you to take a right course. And you do not will except that Allah wills - Lord of the worlds" (At-Takwir 28-29; Advanced Aqeedah, lesson 12).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'sectes-theologiques',
  },
];

// ============================================
// Fin des temps (Aqîda 2, leçon 8)
// ============================================

const eschatologieQuestions: ExamQuestion[] = [
  {
    id: 'aqeedah-eschatologie-001',
    question: {
      fr: 'Lequel de ces signes le Prophète ﷺ a-t-il annoncé parmi les signes de l\'Heure, sans qu\'il fasse partie des dix grands signes ?',
      ar: 'أي هذه العلامات ذكرها النبي ﷺ من أشراط الساعة وليست من الآيات العشر الكبرى؟',
      en: 'Which of these signs did the Prophet ﷺ announce among the signs of the Hour, without it being one of the ten major signs?',
    },
    options: [
      { id: 'a', text: { fr: 'La fumée', ar: 'الدخان', en: 'The smoke' } },
      { id: 'b', text: { fr: 'Les bergers qui rivalisent dans la hauteur des constructions', ar: 'تطاول الرعاء في البنيان', en: 'Shepherds competing in the height of buildings' } },
      { id: 'c', text: { fr: 'Le lever du soleil à l\'Occident', ar: 'طلوع الشمس من مغربها', en: 'The rising of the sun from the West' } },
      { id: 'd', text: { fr: 'Gog et Magog', ar: 'يأجوج ومأجوج', en: 'Gog and Magog' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Dans le hadith de Jibrīl, parmi les signes de l\'Heure : les bergers qui rivalisent dans la hauteur des constructions (Muslim 8). Le Prophète ﷺ annonça aussi sa propre mort puis la conquête de Jérusalem (al-Bukhārī 3176), et le retrait de la science, les tremblements de terre nombreux et les meurtres (al-Bukhārī 1036). La fumée, le soleil à l\'Occident et Gog et Magog font partie des dix grands signes (Muslim 2901).',
      ar: 'في حديث جبريل من أشراط الساعة: أن ترى الحفاة العراة العالة رعاء الشاء يتطاولون في البنيان (مسلم 8). وذكر ﷺ موته ثم فتح بيت المقدس (البخاري 3176)، وقبض العلم وكثرة الزلازل والقتل (البخاري 1036). أما الدخان وطلوع الشمس من مغربها ويأجوج ومأجوج فمن الآيات العشر (مسلم 2901).',
      en: 'In the hadith of Jibrīl, among the signs of the Hour: shepherds competing in the height of buildings (Muslim 8). The Prophet ﷺ also announced his own death, then the conquest of Jerusalem (al-Bukhārī 3176), and the taking away of knowledge, many earthquakes and much killing (al-Bukhārī 1036). The smoke, the sun rising from the West and Gog and Magog are among the ten major signs (Muslim 2901).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'eschatologie',
  },
  {
    id: 'aqeedah-eschatologie-002',
    question: {
      fr: 'Que dit le Prophète ﷺ de son Bassin (al-Ḥawḍ) ?',
      ar: 'ماذا قال النبي ﷺ في وصف حوضه؟',
      en: 'What did the Prophet ﷺ say about his Basin (al-Ḥawḍ)?',
    },
    options: [
      { id: 'a', text: { fr: 'C\'est une rivière de ce monde, près de Médine', ar: 'نهر في الدنيا قرب المدينة', en: 'It is a river of this world, near Medina' } },
      { id: 'b', text: { fr: 'Seuls les prophètes y boiront', ar: 'لا يشرب منه إلا الأنبياء', en: 'Only the prophets will drink from it' } },
      { id: 'c', text: { fr: 'Son eau est salée', ar: 'ماؤه مالح', en: 'Its water is salty' } },
      { id: 'd', text: { fr: 'Il s\'étend sur un mois de marche ; son eau est plus blanche que le lait, son parfum meilleur que le musc, et qui y boit n\'aura plus jamais soif', ar: 'مسيرة شهر، ماؤه أبيض من اللبن، وريحه أطيب من المسك، ومن شرب منه لا يظمأ أبدًا', en: 'It is a month\'s journey across; its water is whiter than milk, its scent finer than musk, and whoever drinks from it will never be thirsty again' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Mon Bassin s\'étend sur un mois de marche ; son eau est plus blanche que le lait, son parfum meilleur que le musc, ses coupes aussi nombreuses que les étoiles du ciel. Qui y boit n\'aura plus jamais soif » (al-Bukhārī 6579).',
      ar: 'قال ﷺ: « حَوْضِي مَسِيرَةُ شَهْرٍ، مَاؤُهُ أَبْيَضُ مِنَ اللَّبَنِ، وَرِيحُهُ أَطْيَبُ مِنَ الْمِسْكِ، وَكِيزَانُهُ كَنُجُومِ السَّمَاءِ، مَنْ شَرِبَ مِنْهَا فَلاَ يَظْمَأُ أَبَدًا » (البخاري 6579).',
      en: '"My Basin is a month\'s journey across; its water is whiter than milk, its scent finer than musk, its cups as many as the stars of the sky. Whoever drinks from it will never be thirsty again" (al-Bukhārī 6579).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'eschatologie',
  },
  {
    id: 'aqeedah-eschatologie-003',
    question: {
      fr: 'Contre quelles épreuves le Prophète ﷺ cherchait-il refuge auprès d\'Allah, dans l\'invocation rapportée par al-Bukhārī (1377) ?',
      ar: 'من أي الفتن كان النبي ﷺ يستعيذ بالله في الدعاء الذي رواه البخاري (1377)؟',
      en: 'From which trials did the Prophet ﷺ seek refuge with Allah, in the supplication reported by al-Bukhārī (1377)?',
    },
    options: [
      { id: 'a', text: { fr: 'Le châtiment de la tombe, le châtiment du Feu, l\'épreuve de la vie et de la mort, et l\'épreuve du Faux Messie (ad-Dajjāl)', ar: 'عذاب القبر، وعذاب النار، وفتنة المحيا والممات، وفتنة المسيح الدجال', en: 'The punishment of the grave, the punishment of the Fire, the trial of life and death, and the trial of the False Messiah (ad-Dajjāl)' } },
      { id: 'b', text: { fr: 'La pauvreté, la maladie et la vieillesse seulement', ar: 'الفقر والمرض والهرم فقط', en: 'Poverty, illness and old age only' } },
      { id: 'c', text: { fr: 'Les ennemis de Médine', ar: 'أعداء المدينة', en: 'The enemies of Medina' } },
      { id: 'd', text: { fr: 'Les djinns du désert', ar: 'جن الصحراء', en: 'The jinn of the desert' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Ô Allah, je cherche refuge auprès de Toi contre le châtiment de la tombe, contre le châtiment du Feu, contre l\'épreuve de la vie et de la mort, et contre l\'épreuve du Faux Messie » (al-Bukhārī 1377). Le Dajjāl est aussi l\'un des dix grands signes (Muslim 2901).',
      ar: 'كان ﷺ يدعو: « اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ عَذَابِ النَّارِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ » (البخاري 1377). والدجال من الآيات العشر الكبرى (مسلم 2901).',
      en: '"O Allah, I seek refuge in You from the punishment of the grave, from the punishment of the Fire, from the trials of life and death, and from the trial of the False Messiah" (al-Bukhārī 1377). The Dajjāl is also one of the ten major signs (Muslim 2901).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'eschatologie',
  },
  {
    id: 'aqeedah-eschatologie-004',
    question: {
      fr: 'Que pèse dans la Balance la carte où est écrite l\'attestation de foi, face à quatre-vingt-dix-neuf registres de fautes ?',
      ar: 'ماذا تزن البطاقة المكتوب فيها الشهادة في الميزان أمام تسعة وتسعين سجلًّا من الذنوب؟',
      en: 'What does the card bearing the testimony of faith weigh in the Balance, against ninety-nine scrolls of misdeeds?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien : les registres l\'emportent', ar: 'لا شيء، فالسجلات أثقل', en: 'Nothing: the scrolls outweigh it' } },
      { id: 'b', text: { fr: 'Autant que les registres', ar: 'مثل السجلات', en: 'As much as the scrolls' } },
      { id: 'c', text: { fr: 'Elle l\'emporte : rien ne pèse face au nom d\'Allah', ar: 'ثقلت البطاقة، فلا يثقل مع اسم الله شيء', en: 'It outweighs them: nothing is heavy against the name of Allah' } },
      { id: 'd', text: { fr: 'La Balance n\'existe pas', ar: 'لا ميزان', en: 'There is no Balance' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Les registres sont placés dans un plateau et la carte dans l\'autre : les registres s\'envolent et la carte l\'emporte. Rien ne pèse face au nom d\'Allah » (at-Tirmidhī 2639). « Au Jour de la Résurrection, Nous placerons les balances exactes. Nulle âme ne sera lésée en rien » (Al-Anbiyā\' 47).',
      ar: 'قال ﷺ: « فَتُوضَعُ السِّجِلاَّتُ فِي كِفَّةٍ وَالْبِطَاقَةُ فِي كِفَّةٍ فَطَاشَتِ السِّجِلاَّتُ وَثَقُلَتِ الْبِطَاقَةُ فَلاَ يَثْقُلُ مَعَ اسْمِ اللَّهِ شَيْءٌ » (الترمذي 2639). وقال تعالى: ﴿ وَنَضَعُ الْمَوَازِينَ الْقِسْطَ لِيَوْمِ الْقِيَامَةِ فَلَا تُظْلَمُ نَفْسٌ شَيْئًا ﴾ (الأنبياء: 47).',
      en: '"The scrolls are placed in one pan and the card in the other: the scrolls fly up and the card outweighs them. Nothing is heavy against the name of Allah" (at-Tirmidhī 2639). "And We place the scales of justice for the Day of Resurrection, so no soul will be treated unjustly at all" (Al-Anbiya\' 47).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'eschatologie',
  },
];

const allQuestions: ExamQuestion[] = [
  ...tawhidQuestions,
  ...imanQuestions,
  ...asmaQuestions,
  ...akhiraQuestions,
  ...qadarQuestions,
  ...nubuwwahQuestions,
  ...malaikaQuestions,
  ...kutubQuestions,
  ...sahabaQuestions,
  ...doutesQuestions,
  ...takfirQuestions,
  ...tawassulQuestions,
  ...sectesQuestions,
  ...eschatologieQuestions,
];

export const examAqeedahFinal: ExamConfig = {
  id: 'exam-aqeedah-final',
  type: 'course',
  level: 'intermediate',
  title: {
    fr: 'Examen Complet - Aqeedah (Croyance)',
    ar: 'الامتحان الشامل - العقيدة',
    en: 'Complete Exam - Aqeedah (Creed)',
  },
  description: {
    fr: 'Examen de 55 questions tirées d\'une banque de 65 questions écrites sur les cours vérifiés de l\'Aqîda (niveaux 1 et 2, Aqîda avancée) : Tawḥīd, piliers de la foi, noms et attributs, réponses aux doutes, règles du takfir, tawassul, groupes théologiques et fin des temps.',
    ar: 'امتحان من 55 سؤالاً تُختار من بنك يضم 65 سؤالاً كُتبت على دروس العقيدة (المستويان الأول والثاني، والعقيدة المتقدمة): التوحيد، وأركان الإيمان، والأسماء والصفات، والجواب عن الشبهات، وضوابط التكفير، والتوسل، والفرق، وأشراط الساعة.',
    en: 'Exam with 55 questions drawn from a pool of 65 written on the verified Aqeedah courses (levels 1 and 2, Advanced Aqeedah): Tawḥīd, pillars of faith, names and attributes, answering doubts, rules of takfir, tawassul, theological groups and the end of times.',
  },
  instructions: {
    fr: 'Vous avez 80 minutes pour répondre à 55 questions. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir.',
    ar: 'لديك 80 دقيقة للإجابة على 55 سؤالاً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح.',
    en: 'You have 80 minutes to answer 55 questions. Each question has one correct answer. A score of 70% is required to pass.',
  },
  courseSlug: 'aqeedah',
  questionPool: allQuestions,
  questionsPerExam: 55,
  categoryConfig: [
    { category: 'tawhid', count: 4 },
    { category: 'iman', count: 4 },
    { category: 'asma', count: 3 },
    { category: 'akhira', count: 3 },
    { category: 'qadar', count: 3 },
    { category: 'nubuwwah', count: 3 },
    { category: 'malaika', count: 3 },
    { category: 'kutub', count: 3 },
    { category: 'sahaba', count: 2 },
    { category: 'doutes', count: 7 },
    { category: 'extremisme-takfir', count: 6 },
    { category: 'tawassul', count: 5 },
    { category: 'sectes-theologiques', count: 5 },
    { category: 'eschatologie', count: 4 },
  ],
  questions: [],
  duration: 80,
  passingScore: 70,
  maxAttempts: 5,
  shuffleQuestions: true,
  shuffleOptions: true,
  showAnswersAfter: 'complete',
  hasCertificate: true,
  certificateName: {
    fr: 'Certificat de réussite - Al-\'Aqeedah al-Islamiyyah',
    ar: 'شهادة النجاح - العقيدة الإسلامية',
    en: 'Certificate of Achievement - Islamic Creed',
  },
  createdAt: '2026-01-31',
};

export default examAqeedahFinal;
