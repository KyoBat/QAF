/**
 * Examen Final - Fiqh du Hajj (Pèlerinage)
 *
 * Relu le 8 décembre 2026 sur le cours vérifié (fiqh-hajj, 16 leçons) : mêmes
 * 32 identifiants, catégories, niveaux et points ; chaque explication cite sa
 * preuve (Coran, hadith authentique numéroté, Al-Muwaṭṭa' de Mālik). Retirés :
 * les positions d'écoles sans source, l'année de l'obligation, les distances,
 * le Tamattu' présenté comme « recommandé » (le cours expose les trois façons
 * sans trancher), l'expiation des rapports avant la désacralisation (non sourcée).
 * - Définition et statut
 * - Conditions et types (Ifrād, Tamattu', Qirān)
 * - Miqāt et Iḥrām
 * - Rites du Hajj
 * - 'Umra
 * - Interdits et compensations
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Questions - Définition et Statut
// ============================================

const definitionQuestions: ExamQuestion[] = [
  {
    id: 'hajj-def-001',
    question: {
      fr: 'Qu\'est-ce que le Hajj ?',
      ar: 'ما الحج؟',
      en: 'What is Hajj?',
    },
    options: [
      { id: 'a', text: { fr: 'Le pèlerinage à la Maison d\'Allah, à La Mecque, avec des rites précis à des moments précis', ar: 'قصد بيت الله الحرام بمكة لأداء مناسك مخصوصة في وقت مخصوص', en: 'The pilgrimage to the House of Allah in Mecca, with specific rites at specific times' } },
      { id: 'b', text: { fr: 'Une visite libre de Médine', ar: 'زيارة حرة للمدينة', en: 'A free visit to Medina' } },
      { id: 'c', text: { fr: 'Une prière collective du vendredi', ar: 'صلاة الجمعة', en: 'The Friday congregational prayer' } },
      { id: 'd', text: { fr: 'Un jeûne de dix jours', ar: 'صيام عشرة أيام', en: 'A ten-day fast' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et c\'est un devoir envers Allah pour les gens qui ont les moyens, d\'aller faire le pèlerinage de la Maison » [Al \'Imran : 97]. Ses rites se prennent du Prophète ﷺ : « Prenez de moi vos rites » (Muslim 1297).',
      ar: '﴿ وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا ﴾ [آل عمران: 97]، والمناسك تؤخذ عن النبي ﷺ: « لِتَأْخُذُوا مَنَاسِكَكُمْ » (مسلم 1297).',
      en: '"And [due] to Allah from the people is a pilgrimage to the House - for whoever is able to find thereto a way" [Al \'Imran : 97]. Its rites are taken from the Prophet ﷺ: "Take your rites from me" (Muslim 1297).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'definition',
  },
  {
    id: 'hajj-def-002',
    question: {
      fr: 'Quel est le statut du Hajj ?',
      ar: 'ما حكم الحج؟',
      en: 'What is the status of Hajj?',
    },
    options: [
      { id: 'a', text: { fr: 'Recommandé seulement', ar: 'مستحب فقط', en: 'Only recommended' } },
      { id: 'b', text: { fr: 'Obligatoire chaque année', ar: 'واجب كل عام', en: 'Obligatory every year' } },
      { id: 'c', text: { fr: 'Un pilier de l\'Islam, dû une seule fois dans la vie par qui en a les moyens', ar: 'ركن من أركان الإسلام، يجب مرة في العمر على المستطيع', en: 'A pillar of Islam, due once in a lifetime by whoever is able' } },
      { id: 'd', text: { fr: 'Réservé aux habitants de La Mecque', ar: 'خاص بأهل مكة', en: 'Reserved for the people of Mecca' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le Hajj est l\'un des cinq piliers (al-Bukhārī 8, Muslim 16). À qui demandait « Chaque année ? », le Prophète ﷺ répondit : « Si j\'avais dit oui, cela serait devenu obligatoire, et vous n\'en auriez pas été capables » (Muslim 1337).',
      ar: 'الحج أحد أركان الإسلام (البخاري 8، مسلم 16)، وقال النبي ﷺ لمن سأل: أكلَّ عام؟ « لَوْ قُلْتُ نَعَمْ لَوَجَبَتْ وَلَمَا اسْتَطَعْتُمْ » (مسلم 1337).',
      en: 'Hajj is one of the five pillars (al-Bukhārī 8, Muslim 16). To one who asked "Every year?", the Prophet ﷺ answered: "Had I said yes, it would have become obligatory, and you would not have been able to" (Muslim 1337).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'definition',
  },
  {
    id: 'hajj-def-003',
    question: {
      fr: 'Quelle récompense le Prophète ﷺ promet-il au Hajj agréé (mabrūr) ?',
      ar: 'ما جزاء الحج المبرور؟',
      en: 'What reward did the Prophet ﷺ promise for an accepted Hajj (mabrūr)?',
    },
    options: [
      { id: 'a', text: { fr: 'Une longue vie', ar: 'طول العمر', en: 'A long life' } },
      { id: 'b', text: { fr: 'Le Paradis', ar: 'الجنة', en: 'Paradise' } },
      { id: 'c', text: { fr: 'La richesse', ar: 'الغنى', en: 'Wealth' } },
      { id: 'd', text: { fr: 'Le pardon des seuls péchés de l\'année', ar: 'مغفرة ذنوب السنة فقط', en: 'Forgiveness of that year\'s sins only' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le Hajj agréé n\'a d\'autre récompense que le Paradis » (al-Bukhārī 1773, Muslim 1349). Celui qui fait le pèlerinage sans obscénité ni perversité revient comme le jour où sa mère l\'a mis au monde (al-Bukhārī 1521).',
      ar: 'قال النبي ﷺ: « وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلاَّ الْجَنَّةُ » (البخاري 1773، مسلم 1349)، ومن حج فلم يرفث ولم يفسق رجع كيوم ولدته أمه (البخاري 1521).',
      en: '"An accepted Hajj has no reward but Paradise" (al-Bukhārī 1773, Muslim 1349). Whoever makes Hajj without obscenity or wrongdoing returns like the day his mother bore him (al-Bukhārī 1521).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'definition',
  },
  {
    id: 'hajj-def-004',
    question: {
      fr: 'Quels sont les mois du Hajj, d\'après Ibn \'Umar ?',
      ar: 'ما أشهر الحج بحسب ابن عمر؟',
      en: 'What are the months of Hajj, according to Ibn \'Umar?',
    },
    options: [
      { id: 'a', text: { fr: 'Ramadan, Shawwāl et Dhū l-Qa\'da', ar: 'رمضان وشوال وذو القعدة', en: 'Ramadan, Shawwāl and Dhū l-Qa\'da' } },
      { id: 'b', text: { fr: 'Muḥarram seulement', ar: 'المحرم وحده', en: 'Muḥarram only' } },
      { id: 'c', text: { fr: 'Rajab, Sha\'bān et Ramadan', ar: 'رجب وشعبان ورمضان', en: 'Rajab, Sha\'bān and Ramadan' } },
      { id: 'd', text: { fr: 'Shawwāl, Dhū l-Qa\'da et Dhū l-Ḥijja', ar: 'شوال وذو القعدة وذو الحجة', en: 'Shawwāl, Dhū l-Qa\'da and Dhū l-Ḥijja' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Le pèlerinage a lieu dans des mois connus » [Al-Baqara : 197] ; Ibn \'Umar : ce sont Shawwāl, Dhū l-Qa\'da et Dhū l-Ḥijja (Al-Muwaṭṭa\' 20, 61).',
      ar: '﴿ الْحَجُّ أَشْهُرٌ مَعْلُومَاتٌ ﴾ [البقرة: 197]، وقال ابن عمر: هي شوال وذو القعدة وذو الحجة (الموطأ 20، 61).',
      en: '"Hajj is [during] well-known months" [Al-Baqara : 197]; Ibn \'Umar: they are Shawwāl, Dhū l-Qa\'da and Dhū l-Ḥijja (Al-Muwaṭṭa\' 20, 61).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'definition',
  },
];

// ============================================
// Questions - Conditions du Hajj
// ============================================

const conditionsQuestions: ExamQuestion[] = [
  {
    id: 'hajj-cond-001',
    question: {
      fr: 'Sur qui le Hajj est-il obligatoire ?',
      ar: 'على من يجب الحج؟',
      en: 'On whom is Hajj obligatory?',
    },
    options: [
      { id: 'a', text: { fr: 'Sur tout musulman pubère, sain d\'esprit et qui en a les moyens', ar: 'على كل مسلم بالغ عاقل مستطيع', en: 'On every Muslim who is adult, of sound mind and able' } },
      { id: 'b', text: { fr: 'Sur les seuls hommes de plus de quarante ans', ar: 'على الرجال فوق الأربعين فقط', en: 'On men over forty only' } },
      { id: 'c', text: { fr: 'Sur l\'enfant dès sept ans', ar: 'على الصبي من سبع سنين', en: 'On a child from age seven' } },
      { id: 'd', text: { fr: 'Sur tous, même sans moyens', ar: 'على الجميع ولو بلا استطاعة', en: 'On everyone, even without means' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Il est dû par « les gens qui ont les moyens » [Al \'Imran : 97] ; la plume est levée de l\'enfant jusqu\'à sa puberté et de celui qui a perdu la raison (at-Tirmidhī 1423). Le Hajj de l\'enfant est valide, sans le dispenser du Hajj de l\'Islam (Muslim 1336).',
      ar: 'يجب على ﴿ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا ﴾ [آل عمران: 97]، والقلم مرفوع عن الصبي حتى يكبر وعن المجنون حتى يعقل (الترمذي 1423)، وحج الصبي صحيح (مسلم 1336).',
      en: 'It is due from "whoever is able to find thereto a way" [Al \'Imran : 97]; the pen is lifted from the child until puberty and from one who has lost his reason (at-Tirmidhī 1423). A child\'s Hajj is valid (Muslim 1336).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'conditions',
  },
  {
    id: 'hajj-cond-002',
    question: {
      fr: 'Une femme a demandé : « Ma mère avait fait vœu de faire le Hajj et elle est morte avant. Dois-je le faire pour elle ? » Qu\'a répondu le Prophète ﷺ ?',
      ar: 'سألت امرأة: إن أمي نذرت أن تحج فماتت قبل أن تحج، أفأحج عنها؟ فبم أجاب النبي ﷺ؟',
      en: 'A woman asked: "My mother vowed to make Hajj and died before doing so. Should I make it for her?" What did the Prophet ﷺ answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Non, chacun ne répond que de lui-même »', ar: 'لا، كل نفس بما كسبت', en: '"No, each answers only for himself"' } },
      { id: 'b', text: { fr: '« Oui, fais le Hajj pour elle ; si ta mère avait eu une dette, l\'aurais-tu remboursée ? Remboursez Allah »', ar: 'نعم حجي عنها، أرأيت لو كان على أمك دين أكنت قاضيته؟ اقضوا الله', en: '"Yes, make Hajj for her; had your mother owed a debt, would you have paid it? Pay Allah"' } },
      { id: 'c', text: { fr: '« Donne plutôt une aumône »', ar: 'تصدقي بدلا من ذلك', en: '"Give charity instead"' } },
      { id: 'd', text: { fr: '« Seulement si elle l\'a écrit dans son testament »', ar: 'إن أوصت به فقط', en: '"Only if she wrote it in her will"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Oui, fais le Hajj pour elle. Si ta mère avait eu une dette, ne l\'aurais-tu pas remboursée ? Remboursez Allah, car Allah a le plus droit à ce qu\'on s\'acquitte envers Lui » (al-Bukhārī 1852). On fait d\'abord son propre Hajj (Abū Dāwūd 1811).',
      ar: 'قال النبي ﷺ: « نَعَمْ، حُجِّي عَنْهَا... اقْضُوا اللَّهَ، فَاللَّهُ أَحَقُّ بِالْوَفَاءِ » (البخاري 1852)، ويحج المرء عن نفسه أولا (أبو داود 1811).',
      en: '"Yes, make Hajj for her. Had your mother owed a debt, would you not have paid it? Pay Allah, for Allah is most entitled to be paid" (al-Bukhārī 1852). One first makes one\'s own Hajj (Abū Dāwūd 1811).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'conditions',
  },
  {
    id: 'hajj-cond-003',
    question: {
      fr: 'Que dit Mālik de la femme qui n\'a jamais fait le Hajj et dont aucun proche (maḥram) ne peut l\'accompagner ?',
      ar: 'ماذا قال مالك في المرأة التي لم تحج قط ولا تجد ذا محرم يخرج معها؟',
      en: 'What does Mālik say about a woman who has never made Hajj and whom no maḥram can accompany?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle ne délaisse pas l\'obligation et part avec un groupe de femmes', ar: 'لا تترك فريضة الحج، وتخرج في جماعة النساء', en: 'She does not abandon the obligation and goes with a group of women' } },
      { id: 'b', text: { fr: 'Elle est définitivement dispensée', ar: 'يسقط عنها الحج أبدا', en: 'She is permanently exempt' } },
      { id: 'c', text: { fr: 'Elle doit envoyer quelqu\'un à sa place', ar: 'تنيب غيرها', en: 'She must send someone in her place' } },
      { id: 'd', text: { fr: 'Elle part seule sans condition', ar: 'تخرج وحدها بلا شرط', en: 'She goes alone without condition' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik : si elle n\'a pas de maḥram, ou si son maḥram ne peut l\'accompagner, elle ne délaisse pas l\'obligation du Hajj et part dans un groupe de femmes (Al-Muwaṭṭa\', livre du Hajj). Hors de ce cas, « une femme ne voyage qu\'avec un maḥram » (al-Bukhārī 1862, Muslim 1341).',
      ar: 'ذكر مالك أن المرأة التي لم تحج قط إن لم يكن لها ذو محرم أو لم يستطع أن يخرج معها لا تترك فريضة الحج وتخرج في جماعة النساء (الموطأ، كتاب الحج)، وقال النبي ﷺ: « لاَ تُسَافِرِ الْمَرْأَةُ إِلاَّ مَعَ ذِي مَحْرَمٍ » (البخاري 1862، مسلم 1341).',
      en: 'Mālik: if she has no maḥram, or her maḥram cannot accompany her, she does not abandon the obligation of Hajj and goes with a group of women (Al-Muwaṭṭa\', book of Hajj). Otherwise, "a woman does not travel except with a maḥram" (al-Bukhārī 1862, Muslim 1341).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'conditions',
  },
  {
    id: 'hajj-cond-004',
    question: {
      fr: 'Avant de faire le Hajj pour quelqu\'un d\'autre, que faut-il avoir fait ?',
      ar: 'ماذا يلزم قبل الحج عن الغير؟',
      en: 'Before making Hajj for someone else, what must one have done?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien de particulier', ar: 'لا شيء', en: 'Nothing in particular' } },
      { id: 'b', text: { fr: 'Avoir jeûné un mois', ar: 'صيام شهر', en: 'Having fasted a month' } },
      { id: 'c', text: { fr: 'Avoir fait son propre Hajj', ar: 'أن يكون قد حج عن نفسه', en: 'Having made one\'s own Hajj' } },
      { id: 'd', text: { fr: 'Avoir quarante ans', ar: 'أن يبلغ الأربعين', en: 'Being forty years old' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le Prophète ﷺ entendit un homme dire « Labbayka pour Shubruma » et lui demanda s\'il avait fait le Hajj pour lui-même ; puis : « Fais le Hajj pour toi-même, puis pour Shubruma » (Abū Dāwūd 1811).',
      ar: 'قال النبي ﷺ للرجل الذي لبّى عن شبرمة: « حُجَّ عَنْ نَفْسِكَ ثُمَّ حُجَّ عَنْ شُبْرُمَةَ » (أبو داود 1811).',
      en: 'The Prophet ﷺ heard a man say "Labbayka on behalf of Shubruma" and asked whether he had made Hajj for himself; then: "Make Hajj for yourself, then for Shubruma" (Abū Dāwūd 1811).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'conditions',
  },
];

// ============================================
// Questions - Types de Hajj
// ============================================

const typesQuestions: ExamQuestion[] = [
  {
    id: 'hajj-types-001',
    question: {
      fr: 'Quelles sont les trois façons d\'accomplir le Hajj ?',
      ar: 'ما الأنساك الثلاثة؟',
      en: 'What are the three ways of performing Hajj?',
    },
    options: [
      { id: 'a', text: { fr: 'Ifrād, Tamattu\' et Qirān', ar: 'الإفراد والتمتع والقران', en: 'Ifrād, Tamattu\' and Qirān' } },
      { id: 'b', text: { fr: 'Fard, Sunna et Nafl', ar: 'فرض وسنة ونفل', en: 'Fard, Sunna and Nafl' } },
      { id: 'c', text: { fr: 'Ṭawāf, Sa\'i et Ḥalq', ar: 'طواف وسعي وحلق', en: 'Ṭawāf, Sa\'i and Ḥalq' } },
      { id: 'd', text: { fr: 'Miqāt, Iḥrām et Talbiya', ar: 'ميقات وإحرام وتلبية', en: 'Miqāt, Iḥrām and Talbiya' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '\'Ā\'isha : « Parmi nous, certains entrèrent en iḥrām pour une \'Umra, d\'autres pour un Hajj et une \'Umra, d\'autres pour un Hajj seul » (al-Bukhārī 1562) : le Tamattu\', le Qirān et l\'Ifrād.',
      ar: 'قالت عائشة: « فَمِنَّا مَنْ أَهَلَّ بِعُمْرَةٍ، وَمِنَّا مَنْ أَهَلَّ بِحَجَّةٍ وَعُمْرَةٍ، وَمِنَّا مَنْ أَهَلَّ بِالْحَجِّ » (البخاري 1562).',
      en: '\'Ā\'isha: "Among us some entered iḥrām for \'Umra, some for Hajj and \'Umra, and some for Hajj alone" (al-Bukhārī 1562): Tamattu\', Qirān and Ifrād.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'types',
  },
  {
    id: 'hajj-types-002',
    question: {
      fr: 'Qu\'est-ce que le Tamattu\' ?',
      ar: 'ما التمتع؟',
      en: 'What is Tamattu\'?',
    },
    options: [
      { id: 'a', text: { fr: 'Faire le Hajj sans aucune \'Umra', ar: 'الحج بلا عمرة', en: 'Making Hajj without any \'Umra' } },
      { id: 'b', text: { fr: 'Faire la \'Umra dans les mois du Hajj, sortir de l\'iḥrām, puis entrer en iḥrām pour le Hajj le jour de la Tarwiya', ar: 'أن يعتمر في أشهر الحج ويحل، ثم يحرم بالحج يوم التروية', en: 'Making \'Umra in the Hajj months, leaving iḥrām, then entering iḥrām for Hajj on the day of Tarwiya' } },
      { id: 'c', text: { fr: 'Faire deux Hajj la même année', ar: 'أن يحج مرتين في عام', en: 'Making two Hajjs in one year' } },
      { id: 'd', text: { fr: 'Faire la \'Umra après le Hajj seulement', ar: 'أن يعتمر بعد الحج فقط', en: 'Making \'Umra only after Hajj' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Umar : celui qui fait la \'Umra en Shawwāl, Dhū l-Qa\'da ou Dhū l-Ḥijja puis reste à La Mecque jusqu\'au Hajj fait le Tamattu\' (Al-Muwaṭṭa\' 20, 61) ; les Compagnons sortis de l\'iḥrām y entrèrent pour le Hajj le jour de la Tarwiya (Muslim 1218). Il doit un sacrifice [Al-Baqara : 196].',
      ar: 'قال ابن عمر: من اعتمر في أشهر الحج ثم أقام بمكة حتى الحج فهو متمتع (الموطأ 20، 61)، وأحرم الصحابة بالحج يوم التروية (مسلم 1218)، وعليه الهدي [البقرة: 196].',
      en: 'Ibn \'Umar: whoever makes \'Umra in Shawwāl, Dhū l-Qa\'da or Dhū l-Ḥijja then stays in Mecca until Hajj performs Tamattu\' (Al-Muwaṭṭa\' 20, 61); the Companions who had left iḥrām entered it for Hajj on the day of Tarwiya (Muslim 1218). He owes a sacrifice [Al-Baqara : 196].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'types',
  },
  {
    id: 'hajj-types-003',
    question: {
      fr: 'Qu\'est-ce que le Qirān ?',
      ar: 'ما القران؟',
      en: 'What is Qirān?',
    },
    options: [
      { id: 'a', text: { fr: 'Faire la \'Umra en Ramadan', ar: 'العمرة في رمضان', en: 'Making \'Umra in Ramadan' } },
      { id: 'b', text: { fr: 'Faire le Hajj pour un défunt', ar: 'الحج عن الميت', en: 'Making Hajj for a deceased person' } },
      { id: 'c', text: { fr: 'Entrer en iḥrām pour la \'Umra et le Hajj ensemble, et rester en iḥrām jusqu\'au jour du Sacrifice', ar: 'أن يحرم بالعمرة والحج معا، ويبقى محرما إلى يوم النحر', en: 'Entering iḥrām for \'Umra and Hajj together, and remaining in iḥrām until the day of Sacrifice' } },
      { id: 'd', text: { fr: 'Faire le Ṭawāf sans Sa\'i', ar: 'الطواف بلا سعي', en: 'Making Ṭawāf without Sa\'i' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Anas entendit le Prophète ﷺ dire : « Labbayka \'umratan wa ḥajjan » (Muslim 1232). Ceux qui avaient joint la \'Umra et le Hajj restèrent en iḥrām jusqu\'au jour du Sacrifice (al-Bukhārī 1562).',
      ar: 'سمع أنس النبي ﷺ يقول: « لَبَّيْكَ عُمْرَةً وَحَجًّا » (مسلم 1232)، ومن جمع الحج والعمرة لم يحل حتى كان يوم النحر (البخاري 1562).',
      en: 'Anas heard the Prophet ﷺ say: "Labbayka \'umratan wa ḥajjan" (Muslim 1232). Those who had combined \'Umra and Hajj remained in iḥrām until the day of Sacrifice (al-Bukhārī 1562).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'types',
  },
  {
    id: 'hajj-types-004',
    question: {
      fr: 'Combien de ṭawāf firent ceux qui avaient joint la \'Umra et le Hajj (Qirān), d\'après \'Ā\'isha ?',
      ar: 'كم طوافا طاف الذين جمعوا الحج والعمرة بحسب عائشة؟',
      en: 'How many ṭawāfs did those who had combined \'Umra and Hajj (Qirān) perform, according to \'Ā\'isha?',
    },
    options: [
      { id: 'a', text: { fr: 'Deux : un pour la \'Umra, un pour le Hajj', ar: 'طوافين: للعمرة وللحج', en: 'Two: one for \'Umra, one for Hajj' } },
      { id: 'b', text: { fr: 'Aucun', ar: 'لا شيء', en: 'None' } },
      { id: 'c', text: { fr: 'Sept', ar: 'سبعة', en: 'Seven' } },
      { id: 'd', text: { fr: 'Un seul', ar: 'طوافا واحدا', en: 'Only one' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '\'Ā\'isha : « Quant à ceux qui avaient joint le Hajj et la \'Umra, ils ne firent qu\'un seul ṭawāf » (Muslim 1211) ; le Prophète ﷺ et ses Compagnons ne firent entre aṣ-Ṣafā et al-Marwa qu\'un seul parcours, le premier (Muslim 1215).',
      ar: 'قالت عائشة: « وَأَمَّا الَّذِينَ كَانُوا جَمَعُوا الْحَجَّ وَالْعُمْرَةَ فَإِنَّمَا طَافُوا طَوَافًا وَاحِدًا » (مسلم 1211)، ولم يطف النبي ﷺ وأصحابه بين الصفا والمروة إلا طوافا واحدا (مسلم 1215).',
      en: '\'Ā\'isha: "As for those who had combined Hajj and \'Umra, they made only one ṭawāf" (Muslim 1211); the Prophet ﷺ and his Companions made only one round between aṣ-Ṣafā and al-Marwa, the first (Muslim 1215).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'types',
  },
];

// ============================================
// Questions - Ihram et Miqat
// ============================================

const ihramQuestions: ExamQuestion[] = [
  {
    id: 'hajj-ihram-001',
    question: {
      fr: 'Qu\'est-ce que le Miqāt ?',
      ar: 'ما الميقات؟',
      en: 'What is the Miqāt?',
    },
    options: [
      { id: 'a', text: { fr: 'Le lieu fixé où l\'on entre en iḥrām quand on veut le Hajj ou la \'Umra', ar: 'المكان المحدد الذي يحرم منه من أراد الحج أو العمرة', en: 'The fixed place where one enters iḥrām when intending Hajj or \'Umra' } },
      { id: 'b', text: { fr: 'L\'heure de la prière à La Mecque', ar: 'وقت الصلاة بمكة', en: 'The prayer time in Mecca' } },
      { id: 'c', text: { fr: 'Le lieu du sacrifice', ar: 'مكان الذبح', en: 'The place of sacrifice' } },
      { id: 'd', text: { fr: 'Une mosquée de Médine', ar: 'مسجد بالمدينة', en: 'A mosque in Medina' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Prophète ﷺ fixa Dhū l-Ḥulayfa, al-Juḥfa, Qarn al-Manāzil et Yalamlam, « pour leurs habitants et pour quiconque y passe venant d\'ailleurs, s\'il veut le Hajj ou la \'Umra » (al-Bukhārī 1526) ; \'Umar fixa Dhāt \'Irq pour l\'Irak (al-Bukhārī 1531).',
      ar: 'وقّت النبي ﷺ المواقيت « فَهُنَّ لَهُنَّ وَلِمَنْ أَتَى عَلَيْهِنَّ مِنْ غَيْرِ أَهْلِهِنَّ، لِمَنْ كَانَ يُرِيدُ الْحَجَّ وَالْعُمْرَةَ » (البخاري 1526)، ووقّت عمر ذات عرق لأهل العراق (البخاري 1531).',
      en: 'The Prophet ﷺ fixed Dhū l-Ḥulayfa, al-Juḥfa, Qarn al-Manāzil and Yalamlam, "for their people and for whoever passes by them from elsewhere, intending Hajj or \'Umra" (al-Bukhārī 1526); \'Umar fixed Dhāt \'Irq for Iraq (al-Bukhārī 1531).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ihram',
  },
  {
    id: 'hajj-ihram-002',
    question: {
      fr: 'Quel est le Miqāt des gens de Médine ?',
      ar: 'ما ميقات أهل المدينة؟',
      en: 'What is the Miqāt of the people of Medina?',
    },
    options: [
      { id: 'a', text: { fr: 'Yalamlam', ar: 'يلملم', en: 'Yalamlam' } },
      { id: 'b', text: { fr: 'Dhū l-Ḥulayfa', ar: 'ذو الحليفة', en: 'Dhū l-Ḥulayfa' } },
      { id: 'c', text: { fr: 'Qarn al-Manāzil', ar: 'قرن المنازل', en: 'Qarn al-Manāzil' } },
      { id: 'd', text: { fr: 'Al-Juḥfa', ar: 'الجحفة', en: 'Al-Juḥfa' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le Messager d\'Allah ﷺ fixa pour les gens de Médine Dhū l-Ḥulayfa, pour le Shām al-Juḥfa, pour le Najd Qarn al-Manāzil et pour le Yémen Yalamlam » (al-Bukhārī 1526, Muslim 1181).',
      ar: 'قال ابن عباس: « وَقَّتَ رَسُولُ اللَّهِ ﷺ لأَهْلِ الْمَدِينَةِ ذَا الْحُلَيْفَةِ، وَلأَهْلِ الشَّأْمِ الْجُحْفَةَ » (البخاري 1526، مسلم 1181).',
      en: '"The Messenger of Allah ﷺ fixed Dhū l-Ḥulayfa for the people of Medina, al-Juḥfa for the Shām, Qarn al-Manāzil for Najd and Yalamlam for Yemen" (al-Bukhārī 1526, Muslim 1181).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ihram',
  },
  {
    id: 'hajj-ihram-003',
    question: {
      fr: 'Quels vêtements l\'homme en iḥrām ne porte-t-il pas, d\'après le hadith ?',
      ar: 'ما الثياب التي لا يلبسها المحرم بحسب الحديث؟',
      en: 'Which garments does the man in iḥrām not wear, according to the hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'La chemise, le turban, le pantalon, le burnous et les chaussons (khuff)', ar: 'القميص والعمامة والسراويل والبرنس والخفاف', en: 'The shirt, the turban, trousers, the burnous and leather socks (khuff)' } },
      { id: 'b', text: { fr: 'Les sandales', ar: 'النعال', en: 'Sandals' } },
      { id: 'c', text: { fr: 'Le pagne (izār)', ar: 'الإزار', en: 'The waist-wrap (izār)' } },
      { id: 'd', text: { fr: 'Le manteau (ridā\')', ar: 'الرداء', en: 'The upper wrap (ridā\')' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le muḥrim ne porte ni chemise, ni turban, ni pantalon, ni burnous, ni chaussons, sauf celui qui ne trouve pas de sandales, et aucun vêtement touché par le safran ou le wars (al-Bukhārī 1542). Le Prophète ﷺ partit vêtu de son izār et de son ridā\' (al-Bukhārī 1545).',
      ar: 'لا يلبس المحرم القميص ولا العمائم ولا السراويلات ولا البرانس ولا الخفاف إلا من لم يجد النعلين، ولا ثوبا مسه زعفران أو ورس (البخاري 1542)، وخرج النبي ﷺ في إزاره وردائه (البخاري 1545).',
      en: 'The muḥrim wears no shirt, turban, trousers, burnous or leather socks, except one who finds no sandals, and no garment touched by saffron or wars (al-Bukhārī 1542). The Prophet ﷺ set out wearing his izār and ridā\' (al-Bukhārī 1545).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ihram',
  },
  {
    id: 'hajj-ihram-004',
    question: {
      fr: 'Quelle est la Talbiya du Prophète ﷺ ?',
      ar: 'ما تلبية النبي ﷺ؟',
      en: 'What is the Talbiya of the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: '« Allāhu akbar, Allāhu akbar, lā ilāha illā Allāh »', ar: 'الله أكبر الله أكبر لا إله إلا الله', en: '"Allāhu akbar, Allāhu akbar, lā ilāha illā Allāh"' } },
      { id: 'b', text: { fr: '« Subḥāna rabbiya l-a\'lā »', ar: 'سبحان ربي الأعلى', en: '"Subḥāna rabbiya l-a\'lā"' } },
      { id: 'c', text: { fr: '« Labbayka Allāhumma labbayk, labbayka lā sharīka laka labbayk, inna l-ḥamda wa n-ni\'mata laka wa l-mulk, lā sharīka lak »', ar: 'لبيك اللهم لبيك، لبيك لا شريك لك لبيك، إن الحمد والنعمة لك والملك، لا شريك لك', en: '"Labbayka Allāhumma labbayk, labbayka lā sharīka laka labbayk, inna l-ḥamda wa n-ni\'mata laka wa l-mulk, lā sharīka lak"' } },
      { id: 'd', text: { fr: '« Astaghfiru llāh »', ar: 'أستغفر الله', en: '"Astaghfiru llāh"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn \'Umar : la Talbiya du Messager d\'Allah ﷺ était « Labbayka Allāhumma labbayk, labbayka lā sharīka laka labbayk, inna l-ḥamda wa n-ni\'mata laka wa l-mulk, lā sharīka lak » (al-Bukhārī 1549, Muslim 1184).',
      ar: 'قال ابن عمر: إن تلبية رسول الله ﷺ: « لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لاَ شَرِيكَ لَكَ » (البخاري 1549، مسلم 1184).',
      en: 'Ibn \'Umar: the Talbiya of the Messenger of Allah ﷺ was "Labbayka Allāhumma labbayk, labbayka lā sharīka laka labbayk, inna l-ḥamda wa n-ni\'mata laka wa l-mulk, lā sharīka lak" (al-Bukhārī 1549, Muslim 1184).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ihram',
  },
];

// ============================================
// Questions - Rites du Hajj
// ============================================

const ritesQuestions: ExamQuestion[] = [
  {
    id: 'hajj-rites-001',
    question: {
      fr: 'Quel rite le Prophète ﷺ a-t-il désigné en disant : « Le Hajj, c\'est… » ?',
      ar: 'أي منسك قال فيه النبي ﷺ: « الحج... »؟',
      en: 'Which rite did the Prophet ﷺ designate when he said: "Hajj is…"?',
    },
    options: [
      { id: 'a', text: { fr: 'Le jet des pierres', ar: 'رمي الجمار', en: 'The stoning' } },
      { id: 'b', text: { fr: 'Le sacrifice', ar: 'الذبح', en: 'The sacrifice' } },
      { id: 'c', text: { fr: 'La station à \'Arafa', ar: 'الوقوف بعرفة', en: 'Standing at \'Arafa' } },
      { id: 'd', text: { fr: 'Le rasage', ar: 'الحلق', en: 'Shaving' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Le Hajj, c\'est \'Arafa : celui qui atteint la nuit de \'Arafa avant l\'aube de la nuit de Muzdalifa, son Hajj est complet » (an-Nasā\'ī 3016). Ibn \'Umar : celui qui ne s\'y est pas tenu avant cette aube a manqué le Hajj (Al-Muwaṭṭa\' 20, 171).',
      ar: 'قال النبي ﷺ: « الْحَجُّ عَرَفَةُ » (النسائي 3016)، وقال ابن عمر: من لم يقف بعرفة من ليلة المزدلفة قبل أن يطلع الفجر فقد فاته الحج (الموطأ 20، 171).',
      en: '"Hajj is \'Arafa: whoever reaches the night of \'Arafa before the dawn of the night of Muzdalifa, his Hajj is complete" (an-Nasā\'ī 3016). Ibn \'Umar: whoever has not stood there before that dawn has missed the Hajj (Al-Muwaṭṭa\' 20, 171).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'rites',
  },
  {
    id: 'hajj-rites-002',
    question: {
      fr: 'Comment le Prophète ﷺ passa-t-il le jour de \'Arafa ?',
      ar: 'كيف قضى النبي ﷺ يوم عرفة؟',
      en: 'How did the Prophet ﷺ spend the day of \'Arafa?',
    },
    options: [
      { id: 'a', text: { fr: 'Il pria seulement le Maghrib à \'Arafa', ar: 'صلى المغرب بعرفة فقط', en: 'He only prayed Maghrib at \'Arafa' } },
      { id: 'b', text: { fr: 'Il quitta \'Arafa à midi', ar: 'دفع من عرفة عند الزوال', en: 'He left \'Arafa at midday' } },
      { id: 'c', text: { fr: 'Après le sermon, il pria le Dhuhr puis le \'Aṣr, et se tint face à la qibla en invoquant jusqu\'au coucher du soleil', ar: 'خطب ثم صلى الظهر ثم العصر، ووقف مستقبل القبلة حتى غربت الشمس', en: 'After the sermon he prayed Dhuhr then \'Aṣr, and stood facing the qibla in supplication until sunset' } },
      { id: 'd', text: { fr: 'Il jeûna et dormit', ar: 'صام ونام', en: 'He fasted and slept' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Après le sermon, on fit l\'adhān et l\'iqāma : il pria le Dhuhr, puis l\'iqāma et le \'Aṣr ; puis il se tint, face à la qibla, jusqu\'au coucher du soleil (Muslim 1218). Il ne jeûnait pas : il but devant les gens (al-Bukhārī 1988).',
      ar: 'قال جابر: ثم أذّن ثم أقام فصلى الظهر ثم أقام فصلى العصر، ثم وقف مستقبل القبلة « فَلَمْ يَزَلْ وَاقِفًا حَتَّى غَرَبَتِ الشَّمْسُ » (مسلم 1218)، ولم يكن صائما (البخاري 1988).',
      en: 'After the sermon, the adhān and iqāma were made: he prayed Dhuhr, then the iqāma and \'Aṣr; then he stood, facing the qibla, until sunset (Muslim 1218). He was not fasting: he drank in front of the people (al-Bukhārī 1988).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'rites',
  },
  {
    id: 'hajj-rites-003',
    question: {
      fr: 'Que fit le Prophète ﷺ à Muzdalifa ?',
      ar: 'ماذا فعل النبي ﷺ بالمزدلفة؟',
      en: 'What did the Prophet ﷺ do at Muzdalifa?',
    },
    options: [
      { id: 'a', text: { fr: 'Il y passa trois jours', ar: 'أقام بها ثلاثة أيام', en: 'He stayed three days' } },
      { id: 'b', text: { fr: 'Il pria le Maghrib et le \'Ishā\' ensemble, dormit jusqu\'à l\'aube, pria le Fajr, puis invoqua au Mash\'ar al-Ḥarām jusqu\'à la grande clarté', ar: 'جمع المغرب والعشاء، ونام حتى الفجر، وصلى الصبح، ثم دعا عند المشعر الحرام حتى أسفر جدا', en: 'He prayed Maghrib and \'Ishā\' together, slept until dawn, prayed Fajr, then supplicated at al-Mash\'ar al-Ḥarām until it was very bright' } },
      { id: 'c', text: { fr: 'Il fit le Ṭawāf', ar: 'طاف بالبيت', en: 'He made Ṭawāf' } },
      { id: 'd', text: { fr: 'Il sacrifia ses bêtes', ar: 'نحر هديه', en: 'He sacrificed his animals' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Il pria le Maghrib et le \'Ishā\' avec un adhān et deux iqāma, s\'allongea jusqu\'à l\'aube, pria le Fajr, puis vint au Mash\'ar al-Ḥarām et invoqua face à la qibla jusqu\'à la grande clarté, et partit avant le lever du soleil (Muslim 1218) ; « quand vous déferlez depuis \'Arafât, invoquez Allah, à Al-Mach\'ar-al-haram » [Al-Baqara : 198].',
      ar: 'جمع المغرب والعشاء بأذان وإقامتين، ثم اضطجع حتى طلع الفجر فصلى الصبح، ثم أتى المشعر الحرام فاستقبل القبلة « فَلَمْ يَزَلْ وَاقِفًا حَتَّى أَسْفَرَ جِدًّا » (مسلم 1218) [البقرة: 198].',
      en: 'He prayed Maghrib and \'Ishā\' with one adhān and two iqāmas, lay down until dawn, prayed Fajr, then came to al-Mash\'ar al-Ḥarām and supplicated facing the qibla until it was very bright, leaving before sunrise (Muslim 1218); "when you depart from \'Arafat, remember Allah at al- Mash\'ar al-Haram" [Al-Baqara : 198].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'rites',
  },
  {
    id: 'hajj-rites-004',
    question: {
      fr: 'Le jour du Sacrifice, un pèlerin inverse l\'ordre des rites (lapidation, sacrifice, rasage, ṭawāf). Que répondait le Prophète ﷺ ?',
      ar: 'قدّم حاج يوم النحر بعض المناسك على بعض. فبم كان النبي ﷺ يجيب؟',
      en: 'On the day of Sacrifice, a pilgrim changes the order of the rites (stoning, sacrifice, shaving, ṭawāf). What did the Prophet ﷺ answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Ton Hajj est annulé »', ar: 'بطل حجك', en: '"Your Hajj is void"' } },
      { id: 'b', text: { fr: '« Recommence tout »', ar: 'أعد كل شيء', en: '"Start all over"' } },
      { id: 'c', text: { fr: '« Fais-le, il n\'y a pas de mal »', ar: 'افعل ولا حرج', en: '"Do it, there is no harm"' } },
      { id: 'd', text: { fr: '« Jeûne dix jours »', ar: 'صم عشرة أيام', en: '"Fast ten days"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ce jour-là, il lapida la Jamra al-\'Aqaba de sept pierres, sacrifia, puis alla au Ṭawāf (Muslim 1218) ; interrogé sur ce qui avait été avancé ou retardé, il disait : « Fais-le, il n\'y a pas de mal » (Muslim 1306). Mālik : nul ne se rase avant d\'avoir sacrifié son animal, s\'il en a un (Al-Muwaṭṭa\' 20, 184).',
      ar: 'ما سئل النبي ﷺ يومئذ عن شيء قُدّم ولا أُخّر إلا قال: « افْعَلْ وَلاَ حَرَجَ » (مسلم 1306)، ورمى جمرة العقبة بسبع حصيات ثم نحر ثم أفاض إلى البيت (مسلم 1218)، وقال مالك: لا يحلق أحد حتى ينحر هديه إن كان معه هدي (الموطأ 20، 184).',
      en: 'That day he stoned Jamra al-\'Aqaba with seven pebbles, sacrificed, then went to the Ṭawāf (Muslim 1218); asked about anything done earlier or later, he would say: "Do it, there is no harm" (Muslim 1306). Mālik: no one shaves before sacrificing his animal, if he has one (Al-Muwaṭṭa\' 20, 184).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'rites',
  },
  {
    id: 'hajj-rites-005',
    question: {
      fr: 'Pendant combien de jours lapide-t-on à Minā ?',
      ar: 'كم يوما يرمي الحاج بمنى؟',
      en: 'For how many days does one stone at Minā?',
    },
    options: [
      { id: 'a', text: { fr: 'Un seul jour', ar: 'يوما واحدا', en: 'One day only' } },
      { id: 'b', text: { fr: 'Le 10 (la seule Jamra al-\'Aqaba), puis le 11 et le 12 les trois Jamarāt, et le 13 pour qui s\'attarde', ar: 'يوم العاشر جمرة العقبة وحدها، ثم الحادي عشر والثاني عشر الجمار الثلاث، والثالث عشر لمن تأخر', en: 'The 10th (Jamra al-\'Aqaba only), then the 11th and 12th the three Jamarāt, and the 13th for whoever stays' } },
      { id: 'c', text: { fr: 'Sept jours', ar: 'سبعة أيام', en: 'Seven days' } },
      { id: 'd', text: { fr: 'Tout le mois de Dhū l-Ḥijja', ar: 'شهر ذي الحجة كله', en: 'The whole month of Dhū l-Ḥijja' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le 10, la Jamra al-\'Aqaba seule (Muslim 1218) ; les jours suivants, la première, la moyenne puis al-\'Aqaba, sept pierres chacune (al-Bukhārī 1751). « Ensuite, il n\'y a pas de péché, pour qui se comporte en piété, à partir au bout de deux jours, à s\'attarder non plus » [Al-Baqara : 203].',
      ar: 'يرمي يوم النحر جمرة العقبة وحدها (مسلم 1218)، ثم الجمار الثلاث كل جمرة بسبع حصيات (البخاري 1751)، ﴿ فَمَنْ تَعَجَّلَ فِي يَوْمَيْنِ فَلَا إِثْمَ عَلَيْهِ وَمَنْ تَأَخَّرَ فَلَا إِثْمَ عَلَيْهِ ﴾ [البقرة: 203].',
      en: 'On the 10th, Jamra al-\'Aqaba alone (Muslim 1218); on the following days, the first, the middle then al-\'Aqaba, seven pebbles each (al-Bukhārī 1751). "Then whoever hastens [his departure] in two days - there is no sin upon him; and whoever delays [until the third] - there is no sin upon him" [Al-Baqara : 203].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'rites',
  },
  {
    id: 'hajj-rites-006',
    question: {
      fr: 'Le Ṭawāf d\'adieu : qui en est dispensé ?',
      ar: 'من يُعفى من طواف الوداع؟',
      en: 'Who is exempt from the farewell Ṭawāf?',
    },
    options: [
      { id: 'a', text: { fr: 'Le pèlerin pressé', ar: 'الحاج المستعجل', en: 'The pilgrim in a hurry' } },
      { id: 'b', text: { fr: 'La femme en règles', ar: 'الحائض', en: 'The menstruating woman' } },
      { id: 'c', text: { fr: 'Celui qui a fait le Tamattu\'', ar: 'المتمتع', en: 'Whoever performed Tamattu\'' } },
      { id: 'd', text: { fr: 'Personne', ar: 'لا أحد', en: 'No one' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Que personne ne parte avant que son dernier acte ne soit à la Maison » (Muslim 1327) ; « sauf qu\'il fut allégé pour la femme en règles » (al-Bukhārī 1755). Mālik : celui qui l\'ignorait et est parti ne doit rien, sauf s\'il est encore proche et peut revenir (Al-Muwaṭṭa\' 20, 119).',
      ar: 'قال النبي ﷺ: « لاَ يَنْفِرَنَّ أَحَدٌ حَتَّى يَكُونَ آخِرُ عَهْدِهِ بِالْبَيْتِ » (مسلم 1327)، « إِلاَّ أَنَّهُ خُفِّفَ عَنِ الْحَائِضِ » (البخاري 1755)، وقال مالك: « وَلَوْ أَنَّ رَجُلاً جَهِلَ أَنْ يَكُونَ آخِرُ عَهْدِهِ الطَّوَافَ بِالْبَيْتِ حَتَّى صَدَرَ لَمْ أَرَ عَلَيْهِ شَيْئًا إِلاَّ أَنْ يَكُونَ قَرِيبًا فَيَرْجِعَ » (الموطأ 20، 119).',
      en: '"Let no one depart until his last act is at the House" (Muslim 1327); "except that it was lightened for the menstruating woman" (al-Bukhārī 1755). Mālik: one who did not know and left owes nothing, unless he is still near and can return (Al-Muwaṭṭa\' 20, 119).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'rites',
  },
];

// ============================================
// Questions - Omra
// ============================================

const omraQuestions: ExamQuestion[] = [
  {
    id: 'hajj-omra-001',
    question: {
      fr: 'Qu\'est-ce qui distingue le Hajj de la \'Umra ?',
      ar: 'ما الفرق بين الحج والعمرة؟',
      en: 'What distinguishes Hajj from \'Umra?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien, ce sont deux noms du même rite', ar: 'لا فرق، اسمان لمنسك واحد', en: 'Nothing, they are two names for the same rite' } },
      { id: 'b', text: { fr: 'La \'Umra exige la station à \'Arafa', ar: 'العمرة يلزمها الوقوف بعرفة', en: '\'Umra requires standing at \'Arafa' } },
      { id: 'c', text: { fr: 'Le Hajj se fait en Ramadan seulement', ar: 'الحج في رمضان فقط', en: 'Hajj is only in Ramadan' } },
      { id: 'd', text: { fr: 'La \'Umra (iḥrām, ṭawāf, sa\'i, rasage) n\'est pas liée aux jours du Hajj ; le Hajj ajoute \'Arafa, Muzdalifa, Minā et les lapidations', ar: 'العمرة (إحرام وطواف وسعي وحلق) لا تختص بأيام الحج، ويزيد الحج الوقوف بعرفة والمزدلفة ومنى والرمي', en: '\'Umra (iḥrām, ṭawāf, sa\'i, shaving) is not tied to the days of Hajj; Hajj adds \'Arafa, Muzdalifa, Minā and the stoning' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Le Prophète ﷺ accomplit quatre \'Umra, en Dhū l-Qa\'da, hors des jours du Hajj (al-Bukhārī 1778). Ceux qui n\'avaient pas de bête firent le ṭawāf et le sa\'i, raccourcirent leurs cheveux et sortirent de l\'iḥrām ; puis vinrent \'Arafa, Muzdalifa et Minā (Muslim 1218).',
      ar: 'اعتمر النبي ﷺ أربع عمر كلهن في ذي القعدة (البخاري 1778)، وفي الحج زيادة الوقوف بعرفة والمبيت بمزدلفة ومنى والرمي (مسلم 1218).',
      en: 'The Prophet ﷺ performed four \'Umras, in Dhū l-Qa\'da, outside the days of Hajj (al-Bukhārī 1778). Those without animals made ṭawāf and sa\'i, shortened their hair and left iḥrām; then came \'Arafa, Muzdalifa and Minā (Muslim 1218).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'omra',
  },
  {
    id: 'hajj-omra-002',
    question: {
      fr: 'Que dit Mālik du statut de la \'Umra ?',
      ar: 'ما قول مالك في حكم العمرة؟',
      en: 'What does Mālik say about the status of \'Umra?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle est interdite hors de Ramadan', ar: 'محرمة في غير رمضان', en: 'It is forbidden outside Ramadan' } },
      { id: 'b', text: { fr: 'C\'est une sunna, et il ne connaît aucun musulman qui ait permis de la délaisser', ar: 'سنة، ولا يعلم أحدا من المسلمين أرخص في تركها', en: 'It is a sunna, and he knows of no Muslim who permitted abandoning it' } },
      { id: 'c', text: { fr: 'Elle remplace le Hajj', ar: 'تجزئ عن الحج', en: 'It replaces Hajj' } },
      { id: 'd', text: { fr: 'Elle se fait chaque mois', ar: 'تُفعل كل شهر', en: 'It is done every month' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : « La \'Umra est une sunna, et nous ne connaissons aucun musulman qui ait permis de la délaisser » ; il ne voit pas qu\'on la fasse plusieurs fois dans l\'année (Al-Muwaṭṭa\' 20, 66). « Et accomplissez pour Allah le pèlerinage et l\'Umra » [Al-Baqara : 196].',
      ar: 'قال مالك: العمرة سنة، ولا نعلم أحدا من المسلمين أرخص في تركها (الموطأ 20، 66)، ﴿ وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ ﴾ [البقرة: 196].',
      en: 'Mālik: "\'Umra is a sunna, and we know of no Muslim who permitted abandoning it"; he did not see it being done several times in a year (Al-Muwaṭṭa\' 20, 66). "And complete the Hajj and \'umrah for Allah" [Al-Baqara : 196].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'omra',
  },
  {
    id: 'hajj-omra-003',
    question: {
      fr: 'Quelles sont les étapes de la \'Umra ?',
      ar: 'ما أعمال العمرة؟',
      en: 'What are the steps of \'Umra?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'iḥrām au Miqāt, le ṭawāf de sept tours, le sa\'i entre aṣ-Ṣafā et al-Marwa, puis le rasage ou le raccourcissement', ar: 'الإحرام من الميقات، والطواف سبعا، والسعي بين الصفا والمروة، ثم الحلق أو التقصير', en: 'Iḥrām at the Miqāt, seven rounds of ṭawāf, sa\'i between aṣ-Ṣafā and al-Marwa, then shaving or shortening' } },
      { id: 'b', text: { fr: 'La station à \'Arafa puis la lapidation', ar: 'الوقوف بعرفة ثم الرمي', en: 'Standing at \'Arafa then stoning' } },
      { id: 'c', text: { fr: 'Le sacrifice seulement', ar: 'الذبح فقط', en: 'Only the sacrifice' } },
      { id: 'd', text: { fr: 'La prière de l\'Aïd', ar: 'صلاة العيد', en: 'The \'Eid prayer' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Iḥrām au Miqāt (al-Bukhārī 1526), ṭawāf de sept tours depuis la Pierre, deux rak\'at derrière le Maqām, sa\'i de sept parcours (Muslim 1218), puis rasage ou raccourcissement : ils raccourcirent leurs cheveux et sortirent de l\'iḥrām (Muslim 1218).',
      ar: 'الإحرام من الميقات (البخاري 1526)، ثم الطواف سبعا وركعتان خلف المقام، ثم السعي سبعا، ثم التقصير أو الحلق (مسلم 1218).',
      en: 'Iḥrām at the Miqāt (al-Bukhārī 1526), seven rounds of ṭawāf from the Stone, two rak\'as behind the Maqām, seven rounds of sa\'i (Muslim 1218), then shaving or shortening: they shortened their hair and left iḥrām (Muslim 1218).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'omra',
  },
  {
    id: 'hajj-omra-004',
    question: {
      fr: 'Que vaut une \'Umra accomplie en Ramadan ?',
      ar: 'ما فضل العمرة في رمضان؟',
      en: 'What is an \'Umra in Ramadan worth?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien de plus qu\'une autre', ar: 'كغيرها', en: 'No more than any other' } },
      { id: 'b', text: { fr: 'Elle dispense du Hajj de l\'Islam', ar: 'تسقط حجة الإسلام', en: 'It exempts from the Hajj of Islam' } },
      { id: 'c', text: { fr: 'Elle vaut un Hajj, « un Hajj avec moi »', ar: 'تعدل حجة، « تقضي حجة معي »', en: 'It equals a Hajj, "a Hajj with me"' } },
      { id: 'd', text: { fr: 'Elle est déconseillée', ar: 'مكروهة', en: 'It is disliked' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'À Umm Sinān, qui n\'avait pu faire le Hajj : « Une \'Umra en Ramadan vaut un Hajj avec moi » (al-Bukhārī 1863) ; et « une \'Umra en Ramadan est un Hajj » (al-Bukhārī 1782). Elle n\'acquitte pas pour autant le Hajj obligatoire.',
      ar: 'قال النبي ﷺ: « فَإِنَّ عُمْرَةً فِي رَمَضَانَ تَقْضِي حَجَّةً مَعِي » (البخاري 1863)، و« فَإِنَّ عُمْرَةً فِي رَمَضَانَ حَجَّةٌ » (البخاري 1782).',
      en: 'To Umm Sinān, who could not make Hajj: "An \'Umra in Ramadan equals a Hajj with me" (al-Bukhārī 1863); and "an \'Umra in Ramadan is a Hajj" (al-Bukhārī 1782). It does not, however, discharge the obligatory Hajj.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'omra',
  },
];

// ============================================
// Questions - Mahdhurat al-Ihram (Interdits) - NOUVEAU
// ============================================

const mahdhuratQuestions: ExamQuestion[] = [
  {
    id: 'hajj-mahdhurat-001',
    question: {
      fr: 'Que dit le Prophète ﷺ du mariage en état d\'iḥrām ?',
      ar: 'ماذا قال النبي ﷺ في النكاح حال الإحرام؟',
      en: 'What did the Prophet ﷺ say about marriage in the state of iḥrām?',
    },
    options: [
      { id: 'a', text: { fr: 'Il est recommandé pendant le Hajj', ar: 'مستحب في الحج', en: 'It is recommended during Hajj' } },
      { id: 'b', text: { fr: '« Le muḥrim ne se marie pas, ne donne pas en mariage et ne fait pas de demande en mariage »', ar: 'لا ينكح المحرم ولا يُنكح ولا يخطب', en: '"The muḥrim does not marry, is not given in marriage and does not propose"' } },
      { id: 'c', text: { fr: 'Il est permis seulement à \'Arafa', ar: 'جائز بعرفة فقط', en: 'It is permitted only at \'Arafa' } },
      { id: 'd', text: { fr: 'Il n\'a rien dit à ce sujet', ar: 'لم يقل فيه شيئا', en: 'He said nothing about it' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le muḥrim ne se marie pas, ne donne pas en mariage et ne fait pas de demande en mariage » (Muslim 1409 ; Al-Muwaṭṭa\' 20, 68). Les autres interdits : certains vêtements, le parfum, le rasage, les rapports et la chasse (al-Bukhārī 1542 ; Al-Baqara 197 ; Al-Ma\'ida 95).',
      ar: 'قال النبي ﷺ: « لاَ يَنْكِحُ الْمُحْرِمُ وَلاَ يُنْكَحُ وَلاَ يَخْطُبُ » (مسلم 1409؛ الموطأ 20، 68)، وسائر المحظورات: بعض الثياب والطيب والحلق والرفث والصيد (البخاري 1542؛ البقرة 197؛ المائدة 95).',
      en: '"The muḥrim does not marry, is not given in marriage and does not propose" (Muslim 1409; Al-Muwaṭṭa\' 20, 68). The other prohibitions: certain garments, perfume, shaving, relations and hunting (al-Bukhārī 1542; Al-Baqara 197; Al-Ma\'ida 95).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'mahdhurat',
  },
  {
    id: 'hajj-mahdhurat-002',
    question: {
      fr: 'Que ne porte pas la femme en iḥrām ?',
      ar: 'ما الذي لا تلبسه المرأة المحرمة؟',
      en: 'What does the woman in iḥrām not wear?',
    },
    options: [
      { id: 'a', text: { fr: 'Ses vêtements habituels', ar: 'ثيابها المعتادة', en: 'Her usual clothes' } },
      { id: 'b', text: { fr: 'Des vêtements de couleur', ar: 'الثياب الملونة', en: 'Coloured clothes' } },
      { id: 'c', text: { fr: 'Le niqab et les gants', ar: 'النقاب والقفازين', en: 'The niqab and gloves' } },
      { id: 'd', text: { fr: 'Des chaussures', ar: 'الأحذية', en: 'Shoes' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« La femme en iḥrām ne porte pas le niqab ni les gants » (al-Bukhārī 1838). Fāṭima bint al-Mundhir : « Nous nous couvrions le visage en iḥrām, en compagnie d\'Asmā\' bint Abī Bakr » (Al-Muwaṭṭa\', livre du Hajj).',
      ar: 'قال النبي ﷺ: « وَلاَ تَنْتَقِبِ الْمَرْأَةُ الْمُحْرِمَةُ وَلاَ تَلْبَسِ الْقُفَّازَيْنِ » (البخاري 1838)، وقالت فاطمة بنت المنذر: كنا نخمّر وجوهنا ونحن محرمات مع أسماء بنت أبي بكر (الموطأ، كتاب الحج).',
      en: '"The woman in iḥrām does not wear the niqab or gloves" (al-Bukhārī 1838). Fāṭima bint al-Mundhir: "We would cover our faces in iḥrām, in the company of Asmā\' bint Abī Bakr" (Al-Muwaṭṭa\', book of Hajj).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'mahdhurat',
  },
  {
    id: 'hajj-mahdhurat-003',
    question: {
      fr: 'Que doit celui qui, en iḥrām, tue délibérément un gibier ?',
      ar: 'ماذا على المحرم إذا قتل صيدا متعمدا؟',
      en: 'What does one owe who, in iḥrām, deliberately kills game?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien, s\'il en mange', ar: 'لا شيء إن أكله', en: 'Nothing, if he eats it' } },
      { id: 'b', text: { fr: 'Une compensation : une bête semblable jugée par deux hommes intègres, ou nourrir des pauvres, ou l\'équivalent en jeûne', ar: 'جزاء مثل ما قتل من النعم يحكم به ذوا عدل، أو كفارة طعام مساكين، أو عدل ذلك صياما', en: 'A compensation: a similar animal judged by two just men, or feeding the poor, or the equivalent in fasting' } },
      { id: 'c', text: { fr: 'Refaire son Hajj', ar: 'إعادة الحج', en: 'Repeating his Hajj' } },
      { id: 'd', text: { fr: 'Une amende en argent', ar: 'غرامة مالية', en: 'A money fine' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Ne tuez pas de gibier pendant que vous êtes en état d\'Ihram. Quiconque parmi vous en tue délibérément, qu\'il compense alors, soit par quelque bête de troupeau, semblable à ce qu\'il a tué, d\'après le jugement de deux personnes intègres parmi vous » [Al-Ma\'ida : 95].',
      ar: '﴿ لَا تَقْتُلُوا الصَّيْدَ وَأَنْتُمْ حُرُمٌ ۚ وَمَنْ قَتَلَهُ مِنْكُمْ مُتَعَمِّدًا فَجَزَاءٌ مِثْلُ مَا قَتَلَ مِنَ النَّعَمِ يَحْكُمُ بِهِ ذَوَا عَدْلٍ مِنْكُمْ ﴾ [المائدة: 95].',
      en: '"Do not kill game while you are in the state of ihram. And whoever of you kills it intentionally - the penalty is an equivalent from sacrificial animals to what he killed, as judged by two just men among you" [Al-Ma\'ida : 95].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'mahdhurat',
  },
];

// ============================================
// Questions - Fidya et Expiations - NOUVEAU
// ============================================

const fidyaQuestions: ExamQuestion[] = [
  {
    id: 'hajj-fidya-001',
    question: {
      fr: 'Ka\'b ibn \'Ujra, en iḥrām, dut se raser à cause d\'une gêne à la tête. Quel rachat le Prophète ﷺ lui laissa-t-il choisir ?',
      ar: 'اضطر كعب بن عجرة وهو محرم إلى حلق رأسه لأذى. فبم خيّره النبي ﷺ؟',
      en: 'Ka\'b ibn \'Ujra, in iḥrām, had to shave because of an ailment of the head. Which ransom did the Prophet ﷺ let him choose?',
    },
    options: [
      { id: 'a', text: { fr: 'Jeûner trois jours, ou nourrir six pauvres, ou sacrifier un mouton', ar: 'صيام ثلاثة أيام، أو إطعام ستة مساكين، أو ذبح شاة', en: 'Fasting three days, or feeding six poor people, or sacrificing a sheep' } },
      { id: 'b', text: { fr: 'Jeûner deux mois consécutifs', ar: 'صيام شهرين متتابعين', en: 'Fasting two consecutive months' } },
      { id: 'c', text: { fr: 'Refaire son Hajj', ar: 'إعادة الحج', en: 'Repeating his Hajj' } },
      { id: 'd', text: { fr: 'Rien : c\'était une nécessité', ar: 'لا شيء لأنه مضطر', en: 'Nothing: it was a necessity' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Rase ta tête et jeûne trois jours, ou nourris six pauvres, ou sacrifie un mouton » (al-Bukhārī 1814, 1816) : c\'est le rachat du verset « par un Siyâm ou par une aumône ou par un sacrifice » [Al-Baqara : 196].',
      ar: 'قال النبي ﷺ: « احْلِقْ رَأْسَكَ وَصُمْ ثَلاَثَةَ أَيَّامٍ، أَوْ أَطْعِمْ سِتَّةَ مَسَاكِينَ، أَوِ انْسُكْ بِشَاةٍ » (البخاري 1814، 1816) [البقرة: 196].',
      en: '"Shave your head and fast three days, or feed six poor people, or sacrifice a sheep" (al-Bukhārī 1814, 1816): the ransom of the verse "of fasting [three days] or charity or sacrifice" [Al-Baqara : 196].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'fidya',
  },
  {
    id: 'hajj-fidya-002',
    question: {
      fr: 'Que signifie « rafath », interdit au pèlerin dans le verset « point de rapport sexuel (rafath), point de perversité, point de dispute », selon Mālik ?',
      ar: 'ما معنى الرفث في قوله تعالى ﴿ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ ﴾ عند مالك؟',
      en: 'What does "rafath", forbidden to the pilgrim in the verse "no sexual relations (rafath), no disobedience and no disputing", mean according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Les rapports avec les femmes', ar: 'إصابة النساء', en: 'Relations with women' } },
      { id: 'b', text: { fr: 'Le commerce', ar: 'التجارة', en: 'Trade' } },
      { id: 'c', text: { fr: 'Le sommeil', ar: 'النوم', en: 'Sleep' } },
      { id: 'd', text: { fr: 'La lecture du Coran à voix haute', ar: 'الجهر بالقرآن', en: 'Reciting the Quran aloud' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Si l\'on se décide de l\'accomplir, alors point de rapport sexuel, point de perversité, point de dispute pendant le pèlerinage » [Al-Baqara : 197] ; Mālik explique le rafath par les rapports avec les femmes (Al-Muwaṭṭa\' 20, 170).',
      ar: '﴿ فَمَنْ فَرَضَ فِيهِنَّ الْحَجَّ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ ﴾ [البقرة: 197]، وفسّر مالك الرفث بإصابة النساء (الموطأ 20، 170).',
      en: '"whoever has made Hajj obligatory upon himself therein [by entering the state of ihram], there is [to be for him] no sexual relations and no disobedience and no disputing during Hajj" [Al-Baqara : 197]; Mālik explains rafath as relations with women (Al-Muwaṭṭa\' 20, 170).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'fidya',
  },
  {
    id: 'hajj-fidya-003',
    question: {
      fr: 'Que doit le pèlerin qui fait le Tamattu\' ?',
      ar: 'ماذا يلزم المتمتع؟',
      en: 'What does the pilgrim performing Tamattu\' owe?',
    },
    options: [
      { id: 'a', text: { fr: 'Un sacrifice qui lui soit facile ; s\'il n\'en a pas les moyens, trois jours de jeûne pendant le pèlerinage et sept une fois rentré', ar: 'ما استيسر من الهدي، فإن لم يجد فصيام ثلاثة أيام في الحج وسبعة إذا رجع', en: 'A sacrifice that is easy for him; if he cannot afford it, three days of fasting during the pilgrimage and seven once home' } },
      { id: 'b', text: { fr: 'Rien de particulier', ar: 'لا شيء', en: 'Nothing in particular' } },
      { id: 'c', text: { fr: 'Une deuxième \'Umra', ar: 'عمرة ثانية', en: 'A second \'Umra' } },
      { id: 'd', text: { fr: 'Nourrir soixante pauvres', ar: 'إطعام ستين مسكينا', en: 'Feeding sixty poor people' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Quiconque a joui d\'une vie normale après avoir fait l\'Umra en attendant le pèlerinage, doit faire un sacrifice qui lui soit facile. S\'il n\'a pas les moyens qu\'il jeûne trois jours pendant le pèlerinage et sept jours une fois rentré chez lui » [Al-Baqara : 196].',
      ar: '﴿ فَمَنْ تَمَتَّعَ بِالْعُمْرَةِ إِلَى الْحَجِّ فَمَا اسْتَيْسَرَ مِنَ الْهَدْيِ ۚ فَمَنْ لَمْ يَجِدْ فَصِيَامُ ثَلَاثَةِ أَيَّامٍ فِي الْحَجِّ وَسَبْعَةٍ إِذَا رَجَعْتُمْ ﴾ [البقرة: 196].',
      en: '"Whoever performs \'umrah [during the Hajj months] followed by Hajj [offers] what can be obtained with ease of sacrificial animals. And whoever cannot find [or afford such an animal] - then a fast of three days during Hajj and of seven when you have returned [home]" [Al-Baqara : 196].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'fidya',
  },
];

// ============================================
// Assemblage de l'examen COMPLET
// ============================================

const allQuestions: ExamQuestion[] = [
  ...definitionQuestions,    // 4 questions
  ...conditionsQuestions,    // 4 questions
  ...typesQuestions,         // 4 questions
  ...ihramQuestions,         // 4 questions
  ...ritesQuestions,         // 6 questions
  ...omraQuestions,          // 4 questions
  ...mahdhuratQuestions,     // 3 questions (NOUVEAU)
  ...fidyaQuestions,         // 3 questions (NOUVEAU)
  // Total : 32 questions
];

export const examHajjFinal: ExamConfig = {
  id: 'exam-hajj-final',
  type: 'course',
  level: 'intermediate',
  title: {
    fr: 'Examen Complet - Fiqh du Hajj',
    ar: 'الامتحان الشامل - فقه الحج',
    en: 'Complete Exam - Fiqh of Hajj',
  },
  description: {
    fr: 'Examen de 26 questions sélectionnées aléatoirement parmi une banque de 32 questions. Couvre le Hajj et la Omra.',
    ar: 'امتحان من 26 سؤالاً يتم اختيارها عشوائياً من بنك يضم 32 سؤالاً. يغطي الحج والعمرة.',
    en: 'Exam with 26 questions randomly selected from a pool of 32. Covers Hajj and Umrah.',
  },
  instructions: {
    fr: 'Vous avez 40 minutes pour répondre à 26 questions. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir.',
    ar: 'لديك 40 دقيقة للإجابة على 26 سؤالاً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح.',
    en: 'You have 40 minutes to answer 26 questions. Each question has one correct answer. A score of 70% is required to pass.',
  },
  courseSlug: 'hajj',
  questionPool: allQuestions,
  questionsPerExam: 26,
  categoryConfig: [
    { category: 'definition', count: 3 },
    { category: 'conditions', count: 3 },
    { category: 'types', count: 3 },
    { category: 'ihram', count: 4 },
    { category: 'rites', count: 5 },
    { category: 'omra', count: 3 },
    { category: 'mahdhurat', count: 3 },
    { category: 'fidya', count: 2 },
  ],
  questions: [],
  duration: 40,
  passingScore: 70,
  maxAttempts: 5,
  shuffleQuestions: true,
  shuffleOptions: true,
  showAnswersAfter: 'complete',
  hasCertificate: true,
  certificateName: {
    fr: 'Certificat de réussite - Fiqh al-Hajj',
    ar: 'شهادة النجاح - فقه الحج',
    en: 'Certificate of Achievement - Fiqh al-Hajj',
  },
  createdAt: '2026-01-31',
};

export default examHajjFinal;
