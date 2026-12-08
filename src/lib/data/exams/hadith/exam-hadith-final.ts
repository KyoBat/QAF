/**
 * Examen Final - Sciences du Hadith (Mustalah al-Hadith)
 *
 * Banque de 60 questions (40 tirées par examen), réécrite le 7 décembre 2026
 * sur le cours mustalah-hadith vérifié : chaque explication cite sa preuve
 * (Coran, hadith numéroté du corpus, ou ouvrage nommé : Muqaddima d'Ibn as-Salah,
 * Nukhbat al-Fikar et Nuzhat an-Nazar d'Ibn Hajar, Taqrib at-Tahdhib, Siyar,
 * introduction du Sahih de Muslim, al-Maqasid d'as-Sakhawi).
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Questions - Définitions de base
// ============================================

const definitionsQuestions: ExamQuestion[] = [
  {
    id: 'hadith-def-001',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith ?',
      ar: 'ما هو الحديث؟',
      en: 'What is a hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Ce qui est attribué au Prophète ﷺ : parole, acte ou approbation ; on rapporte aussi sa description', ar: 'ما أُضيف إلى النبي ﷺ من قول أو فعل أو تقرير، وتُروى صفته كذلك', en: 'What is attributed to the Prophet ﷺ: a saying, an action or an approval; his description is also reported' } },
      { id: 'b', text: { fr: 'Un verset du Coran', ar: 'آية من القرآن', en: 'A verse of the Qur\'an' } },
      { id: 'c', text: { fr: 'Les paroles des Compagnons uniquement', ar: 'أقوال الصحابة فقط', en: 'The Companions\' sayings only' } },
      { id: 'd', text: { fr: 'Les commentaires du Coran', ar: 'تفاسير القرآن', en: 'Commentaries on the Qur\'an' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nukhbat al-Fikar) : l\'isnad aboutit au Prophète ﷺ, « à sa parole, son acte ou son approbation ». Exemples : la parole « Les actes ne valent que par les intentions » (al-Bukhari 1), un acte (al-Bukhari 168), l\'approbation de Khalid mangeant du lézard devant lui (al-Bukhari 5391), la description (al-Bukhari 3549).',
      ar: 'قال ابن حجر في نخبة الفكر: ثم الإسناد إما أن ينتهي إلى النبي ﷺ تصريحًا أو حكمًا: من قوله أو فعله أو تقريره. أمثلة: القول « إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ » [البخاري 1]، والفعل [البخاري 168]، والتقرير في أكل خالد الضب أمامه [البخاري 5391]، والصفة [البخاري 3549].',
      en: 'Ibn Hajar (Nukhbat al-Fikar): the isnad ends at the Prophet ﷺ, "at his saying, his action or his approval". Examples: the saying "Actions are only by intentions" (al-Bukhari 1), an action (al-Bukhari 168), the approval of Khalid eating a lizard in front of him (al-Bukhari 5391), the description (al-Bukhari 3549).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'definitions',
  },
  {
    id: 'hadith-def-002',
    question: {
      fr: 'Quelle est la différence entre hadith et Sunna ?',
      ar: 'ما الفرق بين الحديث والسنة؟',
      en: 'What is the difference between hadith and Sunnah?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucune différence', ar: 'لا فرق', en: 'No difference' } },
      { id: 'b', text: { fr: 'La Sunna est plus importante', ar: 'السنة أهم', en: 'The Sunnah is more important' } },
      { id: 'c', text: { fr: 'Le hadith est ce qui est rapporté ; la Sunna est la voie (la pratique) du Prophète ﷺ', ar: 'الحديث ما يُروى، والسنة طريقة النبي ﷺ وهديه', en: 'The hadith is what is reported; the Sunnah is the way (the practice) of the Prophet ﷺ' } },
      { id: 'd', text: { fr: 'Le hadith est réservé aux savants', ar: 'الحديث للعلماء فقط', en: 'The hadith is for scholars only' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le hadith est ce qui est attribué au Prophète ﷺ ; la Sunna est sa voie, comme dans « Celui qui se détourne de ma Sunna n\'est pas des miens » (al-Bukhari 5063). Dans l\'usage, les mots se recouvrent : Ibn Hajar note que le khabar est synonyme de hadith (Nuzhat an-Nazar), et Muslim appelle un hadith du Prophète « l\'athar connu ».',
      ar: 'الحديث: ما أُضيف إلى النبي ﷺ، والسنة: طريقته وهديه، كما في « فَمَنْ رَغِبَ عَنْ سُنَّتِي فَلَيْسَ مِنِّي » [البخاري 5063]. وتتداخل الألفاظ في الاستعمال: قال ابن حجر في نزهة النظر إن الخبر عند علماء هذا الفن مرادف للحديث، وسمَّى مسلم حديثًا نبويًّا الأثر المشهور.',
      en: 'The hadith is what is attributed to the Prophet ﷺ; the Sunnah is his way, as in "Whoever turns away from my Sunnah is not of me" (al-Bukhari 5063). In usage the words overlap: Ibn Hajar notes that khabar is a synonym of hadith (Nuzhat an-Nazar), and Muslim calls a hadith of the Prophet "the well-known athar".',
    },
    points: 2,
    difficulty: 'medium',
    category: 'definitions',
  },
  {
    id: 'hadith-def-003',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith qudsi ?',
      ar: 'ما هو الحديث القدسي؟',
      en: 'What is a hadith qudsi?',
    },
    options: [
      { id: 'a', text: { fr: 'Un verset du Coran', ar: 'آية من القرآن', en: 'A verse of the Qur\'an' } },
      { id: 'b', text: { fr: 'Un hadith inventé', ar: 'حديث مكذوب', en: 'An invented hadith' } },
      { id: 'c', text: { fr: 'Un hadith forcément faible', ar: 'حديث ضعيف دائمًا', en: 'A hadith that is always weak' } },
      { id: 'd', text: { fr: 'Ce que le Prophète ﷺ rapporte de son Seigneur', ar: 'ما يرويه النبي ﷺ عن ربه عز وجل', en: 'What the Prophet ﷺ narrates from his Lord' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Exemple : « D\'après le Prophète ﷺ, dans ce qu\'il rapporte d\'Allah, béni et exalté soit-Il : Ô Mes serviteurs, Je Me suis interdit l\'injustice » (Muslim 2577). Chaque hadith qudsi se juge par son isnad, comme tous les hadiths : il y en a d\'authentiques et de faibles.',
      ar: 'مثاله: عن النبي ﷺ فيما روى عن الله تبارك وتعالى أنه قال: « يَا عِبَادِي إِنِّي حَرَّمْتُ الظُّلْمَ عَلَى نَفْسِي » [مسلم 2577]. ويُحكم على كل حديث قدسي بإسناده كسائر الأحاديث: فمنه الصحيح ومنه الضعيف.',
      en: 'Example: "From the Prophet ﷺ, in what he narrated from Allah, Blessed and Exalted: O My servants, I have forbidden injustice for Myself" (Muslim 2577). Each hadith qudsi is judged by its isnad, like all hadiths: some are authentic and some are weak.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'definitions',
  },
  {
    id: 'hadith-def-004',
    question: {
      fr: 'Quelles sont les deux parties d\'un hadith ?',
      ar: 'ما جزءا الحديث؟',
      en: 'What are the two parts of a hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'isnad (la chaîne) et le matn (le texte)', ar: 'الإسناد (السلسلة) والمتن (النص)', en: 'The isnad (the chain) and the matn (the text)' } },
      { id: 'b', text: { fr: 'Le début et la fin', ar: 'البداية والنهاية', en: 'The beginning and the end' } },
      { id: 'c', text: { fr: 'La question et la réponse', ar: 'السؤال والجواب', en: 'The question and the answer' } },
      { id: 'd', text: { fr: 'L\'arabe et la traduction', ar: 'العربية والترجمة', en: 'The Arabic and the translation' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nuzhat an-Nazar) : « L\'isnad, c\'est le chemin qui mène au texte » ; « le matn, ce sont les paroles auxquelles aboutit l\'isnad ».',
      ar: 'قال ابن حجر في نزهة النظر: الإسناد: وهو الطريق الموصلة إلى المتن. والمتن: هو غاية ما ينتهي إليه الإسناد من الكلام.',
      en: 'Ibn Hajar (Nuzhat an-Nazar): "The isnad is the path that leads to the text"; "the matn is the words at which the isnad ends".',
    },
    points: 2,
    difficulty: 'easy',
    category: 'definitions',
  },
];

// ============================================
// Questions - Classement des hadiths
// ============================================

const classificationQuestions: ExamQuestion[] = [
  {
    id: 'hadith-class-001',
    question: {
      fr: 'Quelles sont les trois classes du hadith selon Ibn as-Salah ?',
      ar: 'ما أقسام الحديث الثلاثة عند ابن الصلاح؟',
      en: 'What are the three classes of hadith according to Ibn as-Salah?',
    },
    options: [
      { id: 'a', text: { fr: 'Bon, moyen, mauvais', ar: 'جيد، متوسط، سيئ', en: 'Good, average, bad' } },
      { id: 'b', text: { fr: 'Ancien, nouveau, récent', ar: 'قديم، جديد، حديث', en: 'Old, new, recent' } },
      { id: 'c', text: { fr: 'Sahih (authentique), hasan (bon), da\'if (faible)', ar: 'صحيح، حسن، ضعيف', en: 'Sahih (authentic), hasan (good), da\'if (weak)' } },
      { id: 'd', text: { fr: 'Court, moyen, long', ar: 'قصير، متوسط، طويل', en: 'Short, medium, long' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn as-Salah ouvre son livre ainsi : « Le hadith, chez ses spécialistes, se divise en sahih, hasan et da\'if. » Le fabriqué (mawdu\') est, dit-il, « le pire des hadiths faibles ».',
      ar: 'قال ابن الصلاح: اعلم أن الحديث عند أهله ينقسم إلى: صحيح، وحسن، وضعيف. وقال: الحديث الموضوع شر الأحاديث الضعيفة.',
      en: 'Ibn as-Salah opens his book: "The hadith, according to its specialists, is divided into sahih, hasan and da\'if." The fabricated (mawdu\'), he says, is "the worst of the weak hadiths".',
    },
    points: 2,
    difficulty: 'easy',
    category: 'classification',
  },
  {
    id: 'hadith-class-002',
    question: {
      fr: 'Quelles sont les cinq conditions du hadith sahih ?',
      ar: 'ما شروط الحديث الصحيح الخمسة؟',
      en: 'What are the five conditions of a sahih hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Chaîne continue, transmetteurs probes, précis, sans anomalie (shudhudh), sans défaut caché (\'illa)', ar: 'اتصال السند، وعدالة الرواة، وضبطهم، وعدم الشذوذ، وعدم العلة', en: 'A connected chain, upright and precise transmitters, no anomaly (shudhudh), no hidden defect (\'illa)' } },
      { id: 'b', text: { fr: 'Long, en arabe, ancien, connu, répété', ar: 'طويل، عربي، قديم، مشهور، مكرر', en: 'Long, in Arabic, old, well known, repeated' } },
      { id: 'c', text: { fr: 'Rapporté par cinq personnes', ar: 'رواه خمسة أشخاص', en: 'Reported by five people' } },
      { id: 'd', text: { fr: 'Présent dans al-Bukhari uniquement', ar: 'في البخاري فقط', en: 'Found in al-Bukhari only' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Définition d\'Ibn as-Salah : « le hadith musnad dont l\'isnad est continu, par la transmission d\'un homme probe et précis, d\'après un homme probe et précis, jusqu\'à son terme, et qui n\'est ni anormal (shadhdh) ni défectueux (mu\'allal) ».',
      ar: 'قال ابن الصلاح: أما الحديث الصحيح: فهو الحديث المسند الذي يتصل إسناده بنقل العدل الضابط عن العدل الضابط إلى منتهاه، ولا يكون شاذًّا، ولا معلَّلًا.',
      en: 'Ibn as-Salah\'s definition: "the musnad hadith whose isnad is connected, through the transmission of an upright and precise person from an upright and precise person, up to its end, and which is neither anomalous (shadhdh) nor defective (mu\'allal)".',
    },
    points: 3,
    difficulty: 'hard',
    category: 'classification',
  },
  {
    id: 'hadith-class-003',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith mutawatir ?',
      ar: 'ما الحديث المتواتر؟',
      en: 'What is a mutawatir hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith rapporté par une seule personne', ar: 'حديث رواه شخص واحد', en: 'A hadith reported by one person' } },
      { id: 'b', text: { fr: 'Un hadith faible', ar: 'حديث ضعيف', en: 'A weak hadith' } },
      { id: 'c', text: { fr: 'Un hadith de Médine uniquement', ar: 'حديث أهل المدينة فقط', en: 'A hadith of Madinah only' } },
      { id: 'd', text: { fr: 'Un hadith rapporté par des voies sans nombre déterminé, qui donne une connaissance certaine', ar: 'حديث له طرق بلا عدد معين، يفيد العلم اليقيني', en: 'A hadith reported through routes without a fixed number, which gives certain knowledge' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : le récit qui a « des voies sans nombre déterminé » est « le mutawatir, qui donne une connaissance certaine à ses conditions ». Ibn as-Salah en donne pour exemple « Celui qui ment sur moi délibérément, qu\'il prenne place en Enfer » (al-Bukhari 110), transmis par un très grand nombre de Compagnons.',
      ar: 'قال ابن حجر في النخبة: الخبر إما أن يكون له طرق بلا عدد معين… فالأول: المتواتر المفيد للعلم اليقيني بشروطه. ومثَّل له ابن الصلاح بحديث « مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ » [البخاري 110]، فإنه نقله من الصحابة العدد الجم.',
      en: 'Ibn Hajar (Nukhba): the report with "routes without a fixed number" is "the mutawatir, which gives certain knowledge under its conditions". Ibn as-Salah gives as an example "Whoever lies about me deliberately, let him take his seat in the Fire" (al-Bukhari 110), transmitted by a great number of Companions.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'classification',
  },
  {
    id: 'hadith-class-004',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith ahad ?',
      ar: 'ما حديث الآحاد؟',
      en: 'What is an ahad hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith qui n\'atteint pas le rang du mutawatir', ar: 'ما لم يبلغ حد التواتر', en: 'A hadith that does not reach the level of the mutawatir' } },
      { id: 'b', text: { fr: 'Un hadith sur le tawhid', ar: 'حديث في التوحيد', en: 'A hadith about tawhid' } },
      { id: 'c', text: { fr: 'Un hadith inventé', ar: 'حديث مكذوب', en: 'An invented hadith' } },
      { id: 'd', text: { fr: 'Un verset du Coran', ar: 'آية من القرآن', en: 'A verse of the Qur\'an' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) classe les récits par le nombre de leurs voies : mashhur (plus de deux), \'aziz (deux), gharib (une), puis : « Tous, sauf le premier (le mutawatir), sont des ahad. » On y trouve l\'accepté et le rejeté.',
      ar: 'قال ابن حجر في النخبة: والثاني: المشهور، والثالث: العزيز، والرابع: الغريب، وكلها سوى الأول آحاد. وفيها المقبول والمردود.',
      en: 'Ibn Hajar (Nukhba) classifies reports by the number of their routes: mashhur (more than two), \'aziz (two), gharib (one), then: "All of them, except the first (the mutawatir), are ahad." Among them are the accepted and the rejected.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'classification',
  },
  {
    id: 'hadith-class-005',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith mawdu\' (fabriqué) ?',
      ar: 'ما الحديث الموضوع؟',
      en: 'What is a mawdu\' (fabricated) hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith très authentique', ar: 'حديث صحيح جدًّا', en: 'A very authentic hadith' } },
      { id: 'b', text: { fr: 'Un hadith court', ar: 'حديث قصير', en: 'A short hadith' } },
      { id: 'c', text: { fr: 'Un mensonge attribué au Prophète ﷺ', ar: 'كذب منسوب إلى النبي ﷺ', en: 'A lie attributed to the Prophet ﷺ' } },
      { id: 'd', text: { fr: 'Un hadith répété', ar: 'حديث مكرر', en: 'A repeated hadith' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn as-Salah : « Le hadith fabriqué est le pire des hadiths faibles ; il n\'est permis à personne qui connaît son état de le rapporter, dans quelque sens que ce soit, sans dire en même temps qu\'il est fabriqué. » Le Prophète ﷺ a dit : « Celui qui ment sur moi délibérément, qu\'il prenne place en Enfer » (al-Bukhari 110).',
      ar: 'قال ابن الصلاح: اعلم أن الحديث الموضوع شر الأحاديث الضعيفة، ولا تحل روايته لأحد علم حاله في أي معنى كان إلا مقرونًا ببيان وضعه. وقال النبي ﷺ: « مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ » [البخاري 110].',
      en: 'Ibn as-Salah: "The fabricated hadith is the worst of the weak hadiths; it is not permitted for anyone who knows its status to narrate it, in any sense whatsoever, without stating at the same time that it is fabricated." The Prophet ﷺ said: "Whoever lies about me deliberately, let him take his seat in the Fire" (al-Bukhari 110).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'classification',
  },
];

// ============================================
// Questions - La chaîne de transmission (Isnad)
// ============================================

const isnadQuestions: ExamQuestion[] = [
  {
    id: 'hadith-isnad-001',
    question: {
      fr: 'Qu\'est-ce que la \'adala (probité) d\'un transmetteur ?',
      ar: 'ما عدالة الراوي؟',
      en: 'What is a transmitter\'s \'adala (uprightness)?',
    },
    options: [
      { id: 'a', text: { fr: 'Sa richesse', ar: 'غناه', en: 'His wealth' } },
      { id: 'b', text: { fr: 'Être arabe', ar: 'أن يكون عربيًّا', en: 'Being an Arab' } },
      { id: 'c', text: { fr: 'Avoir beaucoup de hadiths', ar: 'كثرة أحاديثه', en: 'Having many hadiths' } },
      { id: 'd', text: { fr: 'Être musulman, pubère, sain d\'esprit, exempt des causes de perversité et de ce qui ruine la dignité', ar: 'أن يكون مسلمًا، بالغًا، عاقلًا، سالمًا من أسباب الفسق وخوارم المروءة', en: 'Being Muslim, adult, of sound mind, free of the causes of sinfulness and of what ruins dignity' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn as-Salah : on exige de celui dont la transmission fait preuve « qu\'il soit musulman, pubère, sain d\'esprit, exempt des causes de perversité et de ce qui ruine la dignité ».',
      ar: 'قال ابن الصلاح فيمن يُحتج بروايته: أن يكون مسلمًا، بالغًا، عاقلًا، سالمًا من أسباب الفسق وخوارم المروءة.',
      en: 'Ibn as-Salah: the one whose narration is evidence must be "Muslim, adult, of sound mind, free of the causes of sinfulness and of what ruins dignity".',
    },
    points: 2,
    difficulty: 'medium',
    category: 'isnad',
  },
  {
    id: 'hadith-isnad-002',
    question: {
      fr: 'Qu\'est-ce que le dabt (précision) d\'un transmetteur ?',
      ar: 'ما ضبط الراوي؟',
      en: 'What is a transmitter\'s dabt (precision)?',
    },
    options: [
      { id: 'a', text: { fr: 'Sa capacité à garder et transmettre exactement ce qu\'il a reçu', ar: 'قدرته على حفظ ما تحمَّله وأدائه كما سمعه', en: 'His ability to keep and transmit exactly what he received' } },
      { id: 'b', text: { fr: 'Sa belle écriture', ar: 'حسن خطه', en: 'His fine handwriting' } },
      { id: 'c', text: { fr: 'Son âge', ar: 'سنه', en: 'His age' } },
      { id: 'd', text: { fr: 'Le nombre de ses élèves', ar: 'عدد تلاميذه', en: 'The number of his students' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn as-Salah : il doit être « éveillé et non distrait ; mémorisant bien s\'il rapporte de mémoire ; gardien exact de son livre s\'il rapporte de son livre ».',
      ar: 'قال ابن الصلاح: متيقِّظًا غير مغفَّل، حافظًا إن حدَّث من حفظه، ضابطًا لكتابه إن حدَّث من كتابه.',
      en: 'Ibn as-Salah: he must be "alert and not heedless; memorising well if he narrates from memory; keeping his book accurately if he narrates from his book".',
    },
    points: 2,
    difficulty: 'medium',
    category: 'isnad',
  },
  {
    id: 'hadith-isnad-003',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith mursal ?',
      ar: 'ما الحديث المرسل؟',
      en: 'What is a mursal hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith où le Successeur dit « Le Prophète ﷺ a dit » sans nommer le Compagnon', ar: 'أن يقول التابعي: قال رسول الله ﷺ، دون ذكر الصحابي', en: 'A hadith in which the Successor says "The Prophet ﷺ said" without naming the Companion' } },
      { id: 'b', text: { fr: 'Un hadith très long', ar: 'حديث طويل جدًّا', en: 'A very long hadith' } },
      { id: 'c', text: { fr: 'Un hadith envoyé par lettre', ar: 'حديث أُرسل بالبريد', en: 'A hadith sent by letter' } },
      { id: 'd', text: { fr: 'Un hadith répété', ar: 'حديث مكرر', en: 'A repeated hadith' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : quand la chute est « à la fin de la chaîne, après le Successeur », c\'est le mursal. Muslim, dans l\'introduction de son Sahih : « Le mursal, selon notre principe et celui des savants des récits, n\'est pas une preuve. »',
      ar: 'قال ابن حجر في النخبة: والسقط إما أن يكون من مبادئ السند… أو من آخره بعد التابعي… والثاني: هو المرسل. وقال مسلم في مقدمة صحيحه: والمرسل من الروايات في أصل قولنا وقول أهل العلم بالأخبار ليس بحجة.',
      en: 'Ibn Hajar (Nukhba): when the gap is "at the end of the chain, after the Successor", it is the mursal. Muslim, in the introduction to his Sahih: "The mursal, according to our principle and that of the scholars of reports, is not evidence."',
    },
    points: 2,
    difficulty: 'hard',
    category: 'isnad',
  },
  {
    id: 'hadith-isnad-004',
    question: {
      fr: 'Qui sont les Successeurs (tabi\'un) ?',
      ar: 'من التابعون؟',
      en: 'Who are the Successors (tabi\'un)?',
    },
    options: [
      { id: 'a', text: { fr: 'Les Compagnons du Prophète ﷺ', ar: 'أصحاب النبي ﷺ', en: 'The Companions of the Prophet ﷺ' } },
      { id: 'b', text: { fr: 'Les savants modernes', ar: 'العلماء المعاصرون', en: 'Modern scholars' } },
      { id: 'c', text: { fr: 'Ceux qui ont rencontré un Compagnon en croyant', ar: 'من لقي الصحابي مؤمنًا', en: 'Those who met a Companion as believers' } },
      { id: 'd', text: { fr: 'Les ennemis de l\'Islam', ar: 'أعداء الإسلام', en: 'The enemies of Islam' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : le Compagnon est « celui qui a rencontré le Prophète ﷺ en croyant en lui et qui est mort musulman », et le Successeur « celui qui a rencontré un Compagnon de la même manière ». Exemples du Taqrib : Ibn al-Musayyab, al-Hasan, Ibn Sirin.',
      ar: 'قال ابن حجر في النخبة: الصحابي: من لقي النبي ﷺ مؤمنًا به ومات على الإسلام. والتابعي: من لقي الصحابي كذلك. ومن أمثلته في تقريب التهذيب: ابن المسيب، والحسن، وابن سيرين.',
      en: 'Ibn Hajar (Nukhba): the Companion is "one who met the Prophet ﷺ believing in him and died a Muslim", and the Successor "one who met a Companion in the same way". Examples from the Taqrib: Ibn al-Musayyab, al-Hasan, Ibn Sirin.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'isnad',
  },
];

// ============================================
// Questions - Les recueils
// ============================================

const recueilsQuestions: ExamQuestion[] = [
  {
    id: 'hadith-recueil-001',
    question: {
      fr: 'Quels sont les deux recueils les plus authentiques (les Sahihayn) ?',
      ar: 'ما الصحيحان؟',
      en: 'Which are the two most authentic collections (the Sahihayn)?',
    },
    options: [
      { id: 'a', text: { fr: 'Le Muwatta\' et le Musnad d\'Ahmad', ar: 'الموطأ ومسند أحمد', en: 'The Muwatta\' and Ahmad\'s Musnad' } },
      { id: 'b', text: { fr: 'Les Sunan d\'Abu Dawud et le Jami\' d\'at-Tirmidhi', ar: 'سنن أبي داود وجامع الترمذي', en: 'Sunan Abi Dawud and Jami\' at-Tirmidhi' } },
      { id: 'c', text: { fr: 'Les Sunan d\'an-Nasa\'i et d\'Ibn Majah', ar: 'سنن النسائي وابن ماجه', en: 'Sunan an-Nasa\'i and Ibn Majah' } },
      { id: 'd', text: { fr: 'Le Sahih d\'al-Bukhari et le Sahih de Muslim', ar: 'صحيح البخاري وصحيح مسلم', en: 'Sahih al-Bukhari and Sahih Muslim' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn as-Salah : « Leurs deux livres sont les plus authentiques des livres après le Livre d\'Allah », la communauté ayant reçu chacun d\'eux avec acceptation. Al-Bukhari est mort en 256 H, Muslim en 261 H (Taqrib at-Tahdhib).',
      ar: 'قال ابن الصلاح: وكتاباهما أصح الكتب بعد كتاب الله العزيز، لتلقي الأمة كل واحد من كتابيهما بالقبول. توفي البخاري سنة 256 هـ ومسلم سنة 261 هـ (تقريب التهذيب).',
      en: 'Ibn as-Salah: "Their two books are the most authentic books after the Book of Allah", the ummah having received each of them with acceptance. Al-Bukhari died in 256 AH, Muslim in 261 AH (Taqrib at-Tahdhib).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'recueils',
  },
  {
    id: 'hadith-recueil-002',
    question: {
      fr: 'Que sont les « six recueils » (al-Kutub as-Sitta) ?',
      ar: 'ما الكتب الستة؟',
      en: 'What are the "six collections" (al-Kutub as-Sitta)?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Bukhari, Muslim, Abu Dawud, at-Tirmidhi, an-Nasa\'i, Ibn Majah', ar: 'البخاري، مسلم، أبو داود، الترمذي، النسائي، ابن ماجه', en: 'Al-Bukhari, Muslim, Abu Dawud, at-Tirmidhi, an-Nasa\'i, Ibn Majah' } },
      { id: 'b', text: { fr: 'Six volumes du Coran', ar: 'ستة مجلدات من القرآن', en: 'Six volumes of the Qur\'an' } },
      { id: 'c', text: { fr: 'Six histoires de prophètes', ar: 'ست قصص للأنبياء', en: 'Six stories of prophets' } },
      { id: 'd', text: { fr: 'Six livres de fiqh', ar: 'ستة كتب في الفقه', en: 'Six books of fiqh' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Les deux Sahih (al-Bukhari, Muslim) et les quatre Sunan (Abu Dawud, at-Tirmidhi, an-Nasa\'i, Ibn Majah), composés au 3ᵉ siècle de l\'Hégire. Pour les Sunan, on examine le jugement de chaque hadith.',
      ar: 'الصحيحان (البخاري ومسلم) والسنن الأربع (أبو داود، الترمذي، النسائي، ابن ماجه)، صُنِّفت في القرن الثالث الهجري. وفي السنن يُنظر في حكم كل حديث بعينه.',
      en: 'The two Sahihs (al-Bukhari, Muslim) and the four Sunan (Abu Dawud, at-Tirmidhi, an-Nasa\'i, Ibn Majah), compiled in the 3rd century of the Hijra. In the Sunan, the verdict on each hadith is examined.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'recueils',
  },
  {
    id: 'hadith-recueil-003',
    question: {
      fr: 'Combien de hadiths le Sahih d\'al-Bukhari compte-t-il, répétitions comprises, selon Ibn as-Salah ?',
      ar: 'كم عدد أحاديث صحيح البخاري بالمكرر عند ابن الصلاح؟',
      en: 'How many hadiths does Sahih al-Bukhari contain, repetitions included, according to Ibn as-Salah?',
    },
    options: [
      { id: 'a', text: { fr: 'Environ 1 000', ar: 'نحو ألف', en: 'About 1,000' } },
      { id: 'b', text: { fr: 'Environ 50 000', ar: 'نحو خمسين ألفًا', en: 'About 50,000' } },
      { id: 'c', text: { fr: '7 275', ar: '7275', en: '7,275' } },
      { id: 'd', text: { fr: 'Environ 100', ar: 'نحو مائة', en: 'About 100' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn as-Salah : « Sept mille deux cent soixante-quinze hadiths, en comptant les hadiths répétés. » Dans la numérotation courante, le dernier numéro est 7563.',
      ar: 'قال ابن الصلاح: وجملة ما في كتابه الصحيح سبعة آلاف ومائتان وخمسة وسبعون حديثًا بالأحاديث المتكررة. وآخر رقم في الترقيم المتداول 7563.',
      en: 'Ibn as-Salah: "Seven thousand two hundred and seventy-five hadiths, counting the repeated hadiths." In the common numbering, the last number is 7563.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'recueils',
  },
  {
    id: 'hadith-recueil-004',
    question: {
      fr: 'Lequel de ces recueils a été composé le plus tôt ?',
      ar: 'أيُّ هذه الكتب أقدم تصنيفًا؟',
      en: 'Which of these collections was compiled earliest?',
    },
    options: [
      { id: 'a', text: { fr: 'Le Sahih d\'al-Bukhari', ar: 'صحيح البخاري', en: 'Sahih al-Bukhari' } },
      { id: 'b', text: { fr: 'Le Musnad d\'Ahmad', ar: 'مسند أحمد', en: 'Ahmad\'s Musnad' } },
      { id: 'c', text: { fr: 'Le Sahih de Muslim', ar: 'صحيح مسلم', en: 'Sahih Muslim' } },
      { id: 'd', text: { fr: 'Le Muwatta\' de l\'imam Malik', ar: 'موطأ الإمام مالك', en: 'The Muwatta\' of Imam Malik' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Malik est mort en 179 H, Ahmad en 241, al-Bukhari en 256, Muslim en 261. Ibn as-Salah rapporte qu\'ash-Shafi\'i a dit : « Je ne connais pas sur terre de livre de science plus juste que le livre de Malik », et précise : « Il ne l\'a dit qu\'avant l\'existence des deux livres d\'al-Bukhari et de Muslim. »',
      ar: 'توفي مالك سنة 179 هـ، وأحمد سنة 241، والبخاري سنة 256، ومسلم سنة 261. ونقل ابن الصلاح عن الشافعي: ما أعلم في الأرض كتابًا في العلم أكثر صوابًا من كتاب مالك، ثم قال: فإنما قال ذلك قبل وجود كتابي البخاري ومسلم.',
      en: 'Malik died in 179 AH, Ahmad in 241, al-Bukhari in 256, Muslim in 261. Ibn as-Salah reports that ash-Shafi\'i said: "I know of no book of knowledge on earth more correct than the book of Malik", and adds: "He only said that before the two books of al-Bukhari and Muslim existed."',
    },
    points: 2,
    difficulty: 'medium',
    category: 'recueils',
  },
];

// ============================================
// Questions - Les savants
// ============================================

const savantsQuestions: ExamQuestion[] = [
  {
    id: 'hadith-savant-001',
    question: {
      fr: 'Qui est l\'imam al-Bukhari ?',
      ar: 'من الإمام البخاري؟',
      en: 'Who is Imam al-Bukhari?',
    },
    options: [
      { id: 'a', text: { fr: 'Muhammad ibn Isma\'il (m. 256 H), auteur du Sahih', ar: 'محمد بن إسماعيل (ت 256 هـ)، صاحب الصحيح', en: 'Muhammad ibn Isma\'il (d. 256 AH), author of the Sahih' } },
      { id: 'b', text: { fr: 'Un Compagnon du Prophète ﷺ', ar: 'صحابي', en: 'A Companion of the Prophet ﷺ' } },
      { id: 'c', text: { fr: 'Un savant contemporain', ar: 'عالم معاصر', en: 'A contemporary scholar' } },
      { id: 'd', text: { fr: 'Le fondateur d\'une école juridique', ar: 'مؤسس مذهب فقهي', en: 'The founder of a legal school' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Taqrib at-Tahdhib) : « Muhammad ibn Isma\'il ibn Ibrahim ibn al-Mughira al-Ju\'fi, Abu \'Abdillah al-Bukhari, montagne de mémoire et imam du monde dans la compréhension du hadith, de la onzième génération ; il mourut en l\'an 56, en shawwal, à soixante-deux ans. »',
      ar: 'قال ابن حجر في تقريب التهذيب: محمد بن إسماعيل بن إبراهيم بن المغيرة الجعفي، أبو عبد الله البخاري، جبل الحفظ وإمام الدنيا في فقه الحديث، من الحادية عشرة، مات سنة ست وخمسين في شوال وله اثنتان وستون سنة.',
      en: 'Ibn Hajar (Taqrib at-Tahdhib): "Muhammad ibn Isma\'il ibn Ibrahim ibn al-Mughira al-Ju\'fi, Abu \'Abdillah al-Bukhari, a mountain of memory and the imam of the world in understanding hadith, of the eleventh generation; he died in the year 56, in Shawwal, aged sixty-two."',
    },
    points: 2,
    difficulty: 'easy',
    category: 'savants',
  },
  {
    id: 'hadith-savant-002',
    question: {
      fr: 'Comment Ibn Hajar décrit-il al-Bukhari dans le Taqrib at-Tahdhib ?',
      ar: 'كيف وصف ابن حجر البخاري في تقريب التهذيب؟',
      en: 'How does Ibn Hajar describe al-Bukhari in Taqrib at-Tahdhib?',
    },
    options: [
      { id: 'a', text: { fr: 'Un juriste qui ne connaissait pas les chaînes', ar: 'فقيه لا يعرف الأسانيد', en: 'A jurist who did not know the chains' } },
      { id: 'b', text: { fr: 'Un historien des Arabes', ar: 'مؤرخ العرب', en: 'A historian of the Arabs' } },
      { id: 'c', text: { fr: '« Montagne de mémoire et imam du monde dans la compréhension du hadith »', ar: 'جبل الحفظ وإمام الدنيا في فقه الحديث', en: '"A mountain of memory and the imam of the world in understanding hadith"' } },
      { id: 'd', text: { fr: 'Un poète de Boukhara', ar: 'شاعر من بخارى', en: 'A poet from Bukhara' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'C\'est le texte de sa notice dans le Taqrib : « montagne de mémoire et imam du monde dans la compréhension du hadith, de la onzième génération ».',
      ar: 'هذا نص ترجمته في تقريب التهذيب: جبل الحفظ وإمام الدنيا في فقه الحديث، من الحادية عشرة.',
      en: 'This is the text of his entry in the Taqrib: "a mountain of memory and the imam of the world in understanding hadith, of the eleventh generation".',
    },
    points: 2,
    difficulty: 'medium',
    category: 'savants',
  },
  {
    id: 'hadith-savant-003',
    question: {
      fr: 'Dans le Taqrib d\'Ibn Hajar, quel rang vient juste après les Compagnons ?',
      ar: 'في تقريب التهذيب، ما المرتبة التي تلي الصحابة؟',
      en: 'In Ibn Hajar\'s Taqrib, which rank comes right after the Companions?',
    },
    options: [
      { id: 'a', text: { fr: 'Ceux qu\'on a dits faibles (da\'if)', ar: 'من أُطلق فيه الضعف', en: 'Those described as weak (da\'if)' } },
      { id: 'b', text: { fr: 'Les inconnus (majhul)', ar: 'المجاهيل', en: 'The unknown (majhul)' } },
      { id: 'c', text: { fr: 'Les véridiques (saduq)', ar: 'الصدوق', en: 'The truthful (saduq)' } },
      { id: 'd', text: { fr: 'Ceux dont l\'éloge est renforcé : « le plus fiable des gens », « thiqa thiqa », « thiqa hafiz »', ar: 'من أُكِّد مدحه: أوثق الناس، ثقة ثقة، ثقة حافظ', en: 'Those whose praise is emphasised: "the most reliable of people", "thiqa thiqa", "thiqa hafiz"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Taqrib at-Tahdhib : 1) les Compagnons ; 2) « celui dont l\'éloge est renforcé » (le plus fiable des gens, thiqa thiqa, thiqa hafiz) ; 3) « celui qui reçoit un seul qualificatif » (thiqa, mutqin, thabt, \'adl) ; 4) saduq, la ba\'sa bihi…',
      ar: 'تقريب التهذيب: أولها الصحابة، الثانية: من أُكِّد مدحه: كأوثق الناس، أو ثقة ثقة، أو ثقة حافظ، الثالثة: من أُفرد بصفة: كثقة، أو متقن، أو ثبت، أو عدل، الرابعة: صدوق، لا بأس به…',
      en: 'Taqrib at-Tahdhib: 1) the Companions; 2) "one whose praise is emphasised" (the most reliable of people, thiqa thiqa, thiqa hafiz); 3) "one given a single qualifier" (thiqa, mutqin, thabt, \'adl); 4) saduq, la ba\'sa bihi…',
    },
    points: 3,
    difficulty: 'hard',
    category: 'savants',
  },
];

// ============================================
// Questions - Critique des transmetteurs
// ============================================

const critiqueQuestions: ExamQuestion[] = [
  {
    id: 'hadith-critique-001',
    question: {
      fr: 'Qu\'est-ce que le jarh wa ta\'dil ?',
      ar: 'ما الجرح والتعديل؟',
      en: 'What is jarh wa ta\'dil?',
    },
    options: [
      { id: 'a', text: { fr: 'La science qui juge les transmetteurs : fiables ou faibles', ar: 'علم الحكم على الرواة توثيقًا وتضعيفًا', en: 'The science of judging transmitters: reliable or weak' } },
      { id: 'b', text: { fr: 'La médecine prophétique', ar: 'الطب النبوي', en: 'Prophetic medicine' } },
      { id: 'c', text: { fr: 'L\'explication du Coran', ar: 'تفسير القرآن', en: 'Explaining the Qur\'an' } },
      { id: 'd', text: { fr: 'Les règles de grammaire', ar: 'قواعد النحو', en: 'Rules of grammar' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Sirin a dit : « Ils ne demandaient pas l\'isnad. Puis, quand la discorde est survenue, ils ont dit : Nommez-nous vos hommes ! » (introduction du Sahih de Muslim). Ibn Hajar classe les jugements en douze rangs dans le Taqrib at-Tahdhib, de « thiqa » à « kadhdhab ».',
      ar: 'قال محمد بن سيرين: لم يكونوا يسألون عن الإسناد، فلما وقعت الفتنة قالوا: سمُّوا لنا رجالكم (مقدمة صحيح مسلم). ورتَّب ابن حجر ألفاظ الحكم على الرواة في اثنتي عشرة مرتبة في تقريب التهذيب، من ثقة إلى كذاب.',
      en: 'Ibn Sirin said: "They used not to ask about the isnad. Then, when the fitna occurred, they said: Name your men to us!" (introduction to Sahih Muslim). Ibn Hajar arranges the verdicts in twelve ranks in Taqrib at-Tahdhib, from "thiqa" to "kadhdhab".',
    },
    points: 2,
    difficulty: 'medium',
    category: 'critique',
  },
  {
    id: 'hadith-critique-002',
    question: {
      fr: 'Pourquoi l\'isnad est-il au cœur de la science du hadith ?',
      ar: 'لماذا كان الإسناد قلب علم الحديث؟',
      en: 'Why is the isnad at the heart of the hadith sciences?',
    },
    options: [
      { id: 'a', text: { fr: 'Il ne l\'est pas', ar: 'ليس كذلك', en: 'It is not' } },
      { id: 'b', text: { fr: 'Pour embellir le texte', ar: 'لتزيين النص', en: 'To embellish the text' } },
      { id: 'c', text: { fr: 'Parce que, sans lui, n\'importe qui dirait ce qu\'il veut', ar: 'لأنه لولا الإسناد لقال من شاء ما شاء', en: 'Because without it, anyone would say whatever he wished' } },
      { id: 'd', text: { fr: 'Pour connaître la date du hadith', ar: 'لمعرفة تاريخ الحديث', en: 'To know the date of the hadith' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '\'Abdullah ibn al-Mubarak a dit : « L\'isnad fait partie de la religion ; sans l\'isnad, n\'importe qui dirait ce qu\'il veut. » Et : « Entre nous et ces gens, il y a les piliers », c\'est-à-dire l\'isnad (introduction du Sahih de Muslim).',
      ar: 'قال عبد الله بن المبارك: الإسناد من الدين، ولولا الإسناد لقال من شاء ما شاء. وقال: بيننا وبين القوم القوائم، يعني الإسناد (مقدمة صحيح مسلم).',
      en: '\'Abdullah ibn al-Mubarak said: "The isnad is part of the religion; were it not for the isnad, anyone would say whatever he wished." And: "Between us and those people are the pillars", meaning the isnad (introduction to Sahih Muslim).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'critique',
  },
  {
    id: 'hadith-critique-003',
    question: {
      fr: 'Qu\'est-ce qu\'une \'illa (défaut caché) dans un hadith ?',
      ar: 'ما العلة في الحديث؟',
      en: 'What is an \'illa (hidden defect) in a hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Une faute de grammaire', ar: 'خطأ نحوي', en: 'A grammatical mistake' } },
      { id: 'b', text: { fr: 'Un hadith court', ar: 'حديث قصير', en: 'A short hadith' } },
      { id: 'c', text: { fr: 'Un hadith ancien', ar: 'حديث قديم', en: 'An old hadith' } },
      { id: 'd', text: { fr: 'Une méprise cachée, découverte par les indices et la réunion des voies', ar: 'وهمٌ خفي يُطَّلع عليه بالقرائن وجمع الطرق', en: 'A hidden mistake, discovered through indications and by gathering the routes' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : « Si la méprise est découverte par les indices et la réunion des voies : c\'est le mu\'allal. » L\'absence de \'illa est l\'une des cinq conditions du sahih (Ibn as-Salah).',
      ar: 'قال ابن حجر في النخبة: ثم الوهم: إن اطُّلع عليه بالقرائن وجمع الطرق فالمعلَّل. وعدم العلة أحد شروط الصحيح الخمسة عند ابن الصلاح.',
      en: 'Ibn Hajar (Nukhba): "If the mistake is discovered through indications and by gathering the routes: it is the mu\'allal." The absence of an \'illa is one of the five conditions of the sahih (Ibn as-Salah).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'critique',
  },
];

// ============================================
// Questions - Hadiths célèbres
// ============================================

const hadithsCelebresQuestions: ExamQuestion[] = [
  {
    id: 'hadith-celebre-001',
    question: {
      fr: 'Quel hadith commence par « Les actes ne valent que par les intentions » ?',
      ar: 'ما الحديث الذي يبدأ بـ « إنما الأعمال بالنيات »؟',
      en: 'Which hadith begins with "Actions are only by intentions"?',
    },
    options: [
      { id: 'a', text: { fr: 'Le hadith de l\'intention, rapporté par \'Umar', ar: 'حديث النية، رواه عمر', en: 'The hadith of intention, narrated by \'Umar' } },
      { id: 'b', text: { fr: 'Le hadith de Jibril', ar: 'حديث جبريل', en: 'The hadith of Jibril' } },
      { id: 'c', text: { fr: 'Le hadith du bon conseil', ar: 'حديث النصيحة', en: 'The hadith of sincere advice' } },
      { id: 'd', text: { fr: 'Le hadith du jeûne', ar: 'حديث الصيام', en: 'The hadith of fasting' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'C\'est le premier hadith du Sahih d\'al-Bukhari (al-Bukhari 1), rapporté par \'Umar ibn al-Khattab. Ibn Hajar (Nuzhat an-Nazar) explique qu\'il n\'a été rapporté que par \'Umar, puis par \'Alqama seul, puis par Muhammad ibn Ibrahim seul, puis par Yahya ibn Sa\'id seul : un gharib au plus haut degré d\'authenticité.',
      ar: 'هو أول حديث في صحيح البخاري [البخاري 1]، رواه عمر بن الخطاب. وذكر ابن حجر في نزهة النظر أنه تفرد به عمر، ثم علقمة عن عمر، ثم محمد بن إبراهيم عن علقمة، ثم يحيى بن سعيد عن محمد: غريب في أعلى الصحة.',
      en: 'It is the first hadith of Sahih al-Bukhari (al-Bukhari 1), narrated by \'Umar ibn al-Khattab. Ibn Hajar (Nuzhat an-Nazar) explains that only \'Umar reported it, then \'Alqama alone, then Muhammad ibn Ibrahim alone, then Yahya ibn Sa\'id alone: a gharib at the highest level of authenticity.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'hadiths-celebres',
  },
  {
    id: 'hadith-celebre-002',
    question: {
      fr: 'Dans le hadith de Jibril, combien de piliers de l\'Islam sont cités ?',
      ar: 'كم ركنًا للإسلام في حديث جبريل؟',
      en: 'In the hadith of Jibril, how many pillars of Islam are mentioned?',
    },
    options: [
      { id: 'a', text: { fr: '3 piliers', ar: '3 أركان', en: '3 pillars' } },
      { id: 'b', text: { fr: '4 piliers', ar: '4 أركان', en: '4 pillars' } },
      { id: 'c', text: { fr: '5 piliers', ar: '5 أركان', en: '5 pillars' } },
      { id: 'd', text: { fr: '6 piliers', ar: '6 أركان', en: '6 pillars' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« L\'Islam, c\'est que tu attestes qu\'il n\'y a de divinité qu\'Allah et que Muhammad est le Messager d\'Allah, que tu accomplisses la prière, que tu acquittes la zakat, que tu jeûnes Ramadan et que tu fasses le pèlerinage à la Maison si tu en as les moyens » (Muslim 8).',
      ar: '« الْإِسْلَامُ أَنْ تَشْهَدَ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ وَتُقِيمَ الصَّلَاةَ وَتُؤْتِيَ الزَّكَاةَ وَتَصُومَ رَمَضَانَ وَتَحُجَّ الْبَيْتَ » [مسلم 8].',
      en: '"Islam is that you testify that there is no god but Allah and that Muhammad is the Messenger of Allah, that you establish the prayer, pay the zakat, fast Ramadan and make the pilgrimage to the House if you are able" (Muslim 8).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'hadiths-celebres',
  },
  {
    id: 'hadith-celebre-003',
    question: {
      fr: 'Quelle est la définition de l\'ihsan dans le hadith de Jibril ?',
      ar: 'ما تعريف الإحسان في حديث جبريل؟',
      en: 'What is the definition of ihsan in the hadith of Jibril?',
    },
    options: [
      { id: 'a', text: { fr: 'Faire beaucoup de bonnes actions', ar: 'الإكثار من الأعمال الصالحة', en: 'Doing many good deeds' } },
      { id: 'b', text: { fr: 'Adorer Allah comme si tu Le voyais ; si tu ne Le vois pas, Lui te voit', ar: 'أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك', en: 'To worship Allah as if you see Him; and if you do not see Him, He sees you' } },
      { id: 'c', text: { fr: 'Donner beaucoup en aumône', ar: 'كثرة الصدقة', en: 'Giving much in charity' } },
      { id: 'd', text: { fr: 'Prier toute la nuit', ar: 'قيام الليل كله', en: 'Praying the whole night' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'C\'est la réponse du Prophète ﷺ à Jibril : « Que tu adores Allah comme si tu Le voyais ; et si tu ne Le vois pas, Lui te voit » (Muslim 8).',
      ar: 'جواب النبي ﷺ لجبريل: « أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ » [مسلم 8].',
      en: 'The Prophet\'s ﷺ answer to Jibril: "That you worship Allah as if you see Him; and if you do not see Him, He sees you" (Muslim 8).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'hadiths-celebres',
  },
  {
    id: 'hadith-celebre-004',
    question: {
      fr: '« La religion, c\'est le bon conseil (an-nasiha). » Envers qui le Prophète ﷺ l\'a-t-il précisé ?',
      ar: '« الدين النصيحة »: لمن ذكرها النبي ﷺ؟',
      en: '"Religion is sincere advice (an-nasiha)." To whom did the Prophet ﷺ specify it?',
    },
    options: [
      { id: 'a', text: { fr: 'Les gouvernants uniquement', ar: 'الحكام فقط', en: 'Rulers only' } },
      { id: 'b', text: { fr: 'Allah, Son Livre, Son Messager, les dirigeants des musulmans et l\'ensemble des musulmans', ar: 'لله ولكتابه ولرسوله ولأئمة المسلمين وعامتهم', en: 'Allah, His Book, His Messenger, the leaders of the Muslims and the Muslims in general' } },
      { id: 'c', text: { fr: 'La famille seulement', ar: 'الأهل فقط', en: 'Family only' } },
      { id: 'd', text: { fr: 'Les non-musulmans', ar: 'غير المسلمين', en: 'Non-Muslims' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« La religion, c\'est le bon conseil. » Nous avons dit : envers qui ? Il dit : « Envers Allah, Son Livre, Son Messager, les dirigeants des musulmans et l\'ensemble des musulmans » (Muslim 55).',
      ar: '« الدِّينُ النَّصِيحَةُ »، قلنا: لمن؟ قال: « لِلَّهِ وَلِكِتَابِهِ وَلِرَسُولِهِ وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ » [مسلم 55].',
      en: '"Religion is sincere advice." We said: to whom? He said: "To Allah, His Book, His Messenger, the leaders of the Muslims and the Muslims in general" (Muslim 55).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'hadiths-celebres',
  },
  {
    id: 'hadith-celebre-005',
    question: {
      fr: '« Laisse ce qui te fait douter pour ce qui ne te fait pas douter. » Quel principe ce hadith enseigne-t-il ?',
      ar: '« دع ما يريبك إلى ما لا يريبك »: ماذا يعلِّمنا هذا الحديث؟',
      en: '"Leave what makes you doubt for what does not make you doubt." What principle does this hadith teach?',
    },
    options: [
      { id: 'a', text: { fr: 'La prudence face à ce qui est douteux', ar: 'الاحتياط فيما يُشكُّ فيه', en: 'Caution regarding what is doubtful' } },
      { id: 'b', text: { fr: 'Éviter tout ce qui est licite', ar: 'اجتناب الحلال كله', en: 'Avoiding everything lawful' } },
      { id: 'c', text: { fr: 'Ne jamais prendre de décision', ar: 'ترك اتخاذ القرار', en: 'Never making a decision' } },
      { id: 'd', text: { fr: 'Suivre ses désirs', ar: 'اتباع الهوى', en: 'Following one\'s desires' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'At-Tirmidhi 2518 (jugé sahih par Ahmad Shakir et al-Albani). Dans le même sens : « Le licite est clair et l\'illicite est clair, et entre les deux il y a des choses ambiguës que beaucoup de gens ne connaissent pas » (al-Bukhari 52).',
      ar: '« دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ » [الترمذي 2518]، صححه أحمد شاكر والألباني. وفي معناه: « الْحَلَالُ بَيِّنٌ وَالْحَرَامُ بَيِّنٌ، وَبَيْنَهُمَا مُشَبَّهَاتٌ لَا يَعْلَمُهَا كَثِيرٌ مِنَ النَّاسِ » [البخاري 52].',
      en: 'At-Tirmidhi 2518 (graded sahih by Ahmad Shakir and al-Albani). In the same sense: "The lawful is clear and the unlawful is clear, and between them are ambiguous matters that many people do not know" (al-Bukhari 52).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'hadiths-celebres',
  },
  {
    id: 'hadith-celebre-006',
    question: {
      fr: '« Le fort n\'est pas celui qui terrasse les gens ; le fort est celui qui se maîtrise dans la colère. » De quoi parle ce hadith ?',
      ar: '« ليس الشديد بالصرعة »: عمَّ يتحدث هذا الحديث؟',
      en: '"The strong one is not the one who overpowers people; the strong one is he who controls himself when angry." What is this hadith about?',
    },
    options: [
      { id: 'a', text: { fr: 'La force physique', ar: 'القوة البدنية', en: 'Physical strength' } },
      { id: 'b', text: { fr: 'La maîtrise de soi dans la colère', ar: 'ملك النفس عند الغضب', en: 'Self-control in anger' } },
      { id: 'c', text: { fr: 'Les arts martiaux', ar: 'فنون القتال', en: 'Martial arts' } },
      { id: 'd', text: { fr: 'Le sport', ar: 'الرياضة', en: 'Sport' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le fort n\'est pas celui qui terrasse les gens ; le fort est celui qui se maîtrise dans la colère » (al-Bukhari 6114).',
      ar: '« لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ » [البخاري 6114].',
      en: '"The strong one is not the one who overpowers people; the strong one is he who controls himself when angry" (al-Bukhari 6114).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'hadiths-celebres',
  },
  {
    id: 'hadith-celebre-007',
    question: {
      fr: '« Aucun de vous ne croit vraiment tant qu\'il n\'aime pas pour son frère ce qu\'il aime pour lui-même. » Quel principe ce hadith enseigne-t-il ?',
      ar: '« لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه »: ماذا يعلِّمنا؟',
      en: '"None of you truly believes until he loves for his brother what he loves for himself." What principle does this hadith teach?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'égoïsme', ar: 'الأنانية', en: 'Selfishness' } },
      { id: 'b', text: { fr: 'La fraternité : vouloir pour son frère le bien qu\'on veut pour soi', ar: 'الأخوة: أن تحب لأخيك ما تحب لنفسك', en: 'Brotherhood: wanting for your brother the good you want for yourself' } },
      { id: 'c', text: { fr: 'La compétition', ar: 'التنافس', en: 'Competition' } },
      { id: 'd', text: { fr: 'L\'isolement', ar: 'العزلة', en: 'Isolation' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Aucun de vous ne croit vraiment tant qu\'il n\'aime pas pour son frère ce qu\'il aime pour lui-même » (al-Bukhari 13).',
      ar: '« لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ » [البخاري 13].',
      en: '"None of you truly believes until he loves for his brother what he loves for himself" (al-Bukhari 13).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'hadiths-celebres',
  },
  {
    id: 'hadith-celebre-008',
    question: {
      fr: '« Si vous placiez votre confiance en Allah comme il se doit, Il vous nourrirait comme Il nourrit les oiseaux : ils partent le matin le ventre vide et reviennent le soir rassasiés. » Que nous apprend ce hadith ?',
      ar: '« لو أنكم كنتم توكلون على الله حق توكله لرزقتم كما ترزق الطير »: ماذا يعلِّمنا هذا الحديث؟',
      en: '"If you relied on Allah as He should be relied upon, He would provide for you as He provides for the birds: they go out hungry in the morning and return full in the evening." What does this hadith teach?',
    },
    options: [
      { id: 'a', text: { fr: 'Que l\'effort ne sert à rien', ar: 'أن السعي لا فائدة منه', en: 'That effort is useless' } },
      { id: 'b', text: { fr: 'La confiance en Allah (tawakkul) : l\'oiseau part le matin chercher sa subsistance, et Allah le nourrit', ar: 'التوكل على الله: الطير تغدو في طلب رزقها والله يرزقها', en: 'Reliance on Allah (tawakkul): the bird goes out in the morning seeking its provision, and Allah provides for it' } },
      { id: 'c', text: { fr: 'Qu\'il faut se fier à ses seuls efforts', ar: 'الاعتماد على السعي وحده', en: 'That one should rely on one\'s efforts alone' } },
      { id: 'd', text: { fr: 'Qu\'il faut cesser de travailler', ar: 'ترك العمل', en: 'That one should stop working' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'At-Tirmidhi 2344 (« hasan sahih » selon at-Tirmidhi ; sahih pour Ahmad Shakir et al-Albani). La phrase « Attache-la et remets-toi en Allah » (at-Tirmidhi 2517) n\'est pas retenue : at-Tirmidhi la dit gharib et rapporte que Yahya la jugeait munkar.',
      ar: '« لَوْ أَنَّكُمْ كُنْتُمْ تَوَكَّلُونَ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرُزِقْتُمْ كَمَا تُرْزَقُ الطَّيْرُ تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا » [الترمذي 2344]، وقال: حسن صحيح. ولم نذكر حديث اعقلها وتوكل [الترمذي 2517]: قال الترمذي إنه غريب، ونقل عن يحيى أنه منكر.',
      en: 'At-Tirmidhi 2344 ("hasan sahih" according to at-Tirmidhi; sahih for Ahmad Shakir and al-Albani). The phrase "Tie it and rely on Allah" (at-Tirmidhi 2517) is not used: at-Tirmidhi calls it gharib and reports that Yahya judged it munkar.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'hadiths-celebres',
  },
];

// ============================================
// Questions - Types de faiblesses
// ============================================

const typesFaiblessesQuestions: ExamQuestion[] = [
  {
    id: 'hadith-faiblesse-001',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith munkar ?',
      ar: 'ما الحديث المنكر؟',
      en: 'What is a munkar hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Le récit d\'un transmetteur faible qui contredit un transmetteur plus solide', ar: 'رواية الضعيف مخالفًا لمن هو أرجح منه', en: 'The report of a weak transmitter who contradicts a stronger one' } },
      { id: 'b', text: { fr: 'Un hadith très court', ar: 'حديث قصير جدًّا', en: 'A very short hadith' } },
      { id: 'c', text: { fr: 'Un hadith sur le combat', ar: 'حديث في الجهاد', en: 'A hadith about fighting' } },
      { id: 'd', text: { fr: 'Un hadith mutawatir', ar: 'حديث متواتر', en: 'A mutawatir hadith' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nuzhat an-Nazar, éd. \'Itr, p. 72) : « Si la contradiction s\'accompagne de faiblesse, le préféré est appelé le ma\'ruf, et son opposé est appelé le munkar. »',
      ar: 'قال ابن حجر في نزهة النظر (ت عتر، ص 72): وإن وقعت المخالفة مع الضعف فالراجح يقال له المعروف، ومقابله يقال له المنكر.',
      en: 'Ibn Hajar (Nuzhat an-Nazar, \'Itr ed., p. 72): "If the contradiction comes with weakness, the preferred one is called the ma\'ruf, and its opposite is called the munkar."',
    },
    points: 3,
    difficulty: 'hard',
    category: 'types-faiblesses',
  },
  {
    id: 'hadith-faiblesse-002',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith shadhdh (anormal) ?',
      ar: 'ما الحديث الشاذ؟',
      en: 'What is a shadhdh (anomalous) hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith rapporté par un seul Compagnon', ar: 'حديث رواه صحابي واحد', en: 'A hadith reported by a single Companion' } },
      { id: 'b', text: { fr: 'Le récit d\'un transmetteur fiable contredit par un plus solide que lui', ar: 'رواية الثقة مخالفًا لمن هو أرجح منه', en: 'The report of a reliable transmitter contradicted by someone more solid' } },
      { id: 'c', text: { fr: 'Un hadith inventé', ar: 'حديث مكذوب', en: 'An invented hadith' } },
      { id: 'd', text: { fr: 'Un hadith long', ar: 'حديث طويل', en: 'A long hadith' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : « S\'il est contredit par plus solide : le préféré est le mahfuz, et son opposé le shadhdh. » L\'absence d\'anomalie est l\'une des cinq conditions du sahih.',
      ar: 'قال ابن حجر في النخبة: فإن خولف بأرجح فالراجح المحفوظ، ومقابله الشاذ. وعدم الشذوذ أحد شروط الصحيح الخمسة.',
      en: 'Ibn Hajar (Nukhba): "If he is contradicted by someone more solid: the preferred one is the mahfuz, and its opposite the shadhdh." The absence of anomaly is one of the five conditions of the sahih.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'types-faiblesses',
  },
  {
    id: 'hadith-faiblesse-003',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith mu\'allaq (suspendu) ?',
      ar: 'ما الحديث المعلَّق؟',
      en: 'What is a mu\'allaq (suspended) hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith dont le début de la chaîne, du côté de l\'auteur, manque', ar: 'ما سقط من مبادئ سنده من جهة المصنف', en: 'A hadith whose chain is missing at the beginning, on the author\'s side' } },
      { id: 'b', text: { fr: 'Un hadith très authentique', ar: 'حديث صحيح جدًّا', en: 'A very authentic hadith' } },
      { id: 'c', text: { fr: 'Un hadith sur la prière', ar: 'حديث في الصلاة', en: 'A hadith about prayer' } },
      { id: 'd', text: { fr: 'Un hadith de l\'enfance du Prophète', ar: 'حديث عن طفولة النبي', en: 'A hadith about the Prophet\'s childhood' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : la chute « au début de la chaîne, du côté de l\'auteur » donne le mu\'allaq. Ibn as-Salah relève qu\'al-Bukhari en met dans les titres de ses chapitres, alors que le livre de Muslim, après son introduction, ne contient que le hadith authentique présenté à la suite.',
      ar: 'قال ابن حجر في النخبة: فالسقط إما أن يكون من مبادئ السند من مصنِّف… فالأول: المعلَّق. وذكر ابن الصلاح أن في تراجم أبواب البخاري أشياء لم يسندها، وأن كتاب مسلم ليس فيه بعد خطبته إلا الحديث الصحيح مسرودًا.',
      en: 'Ibn Hajar (Nukhba): a gap "at the beginning of the chain, on the author\'s side" gives the mu\'allaq. Ibn as-Salah notes that al-Bukhari places such reports in his chapter titles, whereas Muslim\'s book, after its introduction, contains only authentic hadith set out in sequence.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'types-faiblesses',
  },
  {
    id: 'hadith-faiblesse-004',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith mu\'dal ?',
      ar: 'ما الحديث المعضل؟',
      en: 'What is a mu\'dal hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith où un seul transmetteur manque', ar: 'ما سقط منه راوٍ واحد', en: 'A hadith with only one transmitter missing' } },
      { id: 'b', text: { fr: 'Un hadith où deux transmetteurs ou plus manquent à la suite', ar: 'ما سقط منه اثنان فصاعدًا على التوالي', en: 'A hadith with two or more transmitters missing in a row' } },
      { id: 'c', text: { fr: 'Un hadith sahih', ar: 'حديث صحيح', en: 'A sahih hadith' } },
      { id: 'd', text: { fr: 'Un hadith difficile à comprendre', ar: 'حديث صعب الفهم', en: 'A hadith that is hard to understand' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : quand la chute est au milieu, « si elle porte sur deux transmetteurs ou plus à la suite, c\'est le mu\'dal ; sinon, c\'est le munqati\' ».',
      ar: 'قال ابن حجر في النخبة: والثالث: إن كان باثنين فصاعدًا مع التوالي فهو المعضل، وإلا فالمنقطع.',
      en: 'Ibn Hajar (Nukhba): when the gap is elsewhere, "if it is two or more transmitters in a row, it is the mu\'dal; otherwise, it is the munqati\'".',
    },
    points: 3,
    difficulty: 'hard',
    category: 'types-faiblesses',
  },
  {
    id: 'hadith-faiblesse-005',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith mudraj (interpolé) ?',
      ar: 'ما الحديث المدرج؟',
      en: 'What is a mudraj (interpolated) hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith où l\'on a mêlé ce qui n\'en fait pas partie, dans la chaîne ou dans le texte', ar: 'ما أُدخل فيه ما ليس منه، في الإسناد أو في المتن', en: 'A hadith into which something not part of it was mixed, in the chain or in the text' } },
      { id: 'b', text: { fr: 'Un hadith très long', ar: 'حديث طويل جدًّا', en: 'A very long hadith' } },
      { id: 'c', text: { fr: 'Un hadith traduit', ar: 'حديث مترجم', en: 'A translated hadith' } },
      { id: 'd', text: { fr: 'Un hadith abrogé', ar: 'حديث منسوخ', en: 'An abrogated hadith' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : quand la contradiction vient « d\'un changement du contexte de la chaîne : c\'est le mudraj de l\'isnad ; ou de l\'insertion d\'une parole de Compagnon (mawquf) dans la parole du Prophète (marfu\') : c\'est le mudraj du texte ».',
      ar: 'قال ابن حجر في النخبة: ثم المخالفة: إن كانت بتغيير السياق فمدرج الإسناد، أو بدمج موقوف بمرفوع فمدرج المتن.',
      en: 'Ibn Hajar (Nukhba): when the contradiction comes "from a change in the context of the chain: it is the mudraj of the isnad; or from merging a Companion\'s words (mawquf) into the Prophet\'s words (marfu\'): it is the mudraj of the text".',
    },
    points: 3,
    difficulty: 'hard',
    category: 'types-faiblesses',
  },
  {
    id: 'hadith-faiblesse-006',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith maqlub (inversé) ?',
      ar: 'ما الحديث المقلوب؟',
      en: 'What is a maqlub (inverted) hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith où un élément a été avancé ou reculé (un nom, un mot)', ar: 'ما وقع فيه تقديم أو تأخير', en: 'A hadith in which an element was moved forward or back (a name, a word)' } },
      { id: 'b', text: { fr: 'Un hadith lu à l\'envers', ar: 'حديث يُقرأ معكوسًا', en: 'A hadith read backwards' } },
      { id: 'c', text: { fr: 'Un hadith sur le Jour dernier', ar: 'حديث عن يوم القيامة', en: 'A hadith about the Last Day' } },
      { id: 'd', text: { fr: 'Un hadith qui en abroge un autre', ar: 'حديث ناسخ', en: 'A hadith that abrogates another' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : quand la contradiction vient « d\'un avancement ou d\'un recul : c\'est le maqlub ».',
      ar: 'قال ابن حجر في النخبة: أو بتقديم أو تأخير فالمقلوب.',
      en: 'Ibn Hajar (Nukhba): when the contradiction comes "from moving something forward or back: it is the maqlub".',
    },
    points: 3,
    difficulty: 'hard',
    category: 'types-faiblesses',
  },
];

// ============================================
// Questions - Savants et ouvrages
// ============================================

const savantsDetaillesQuestions: ExamQuestion[] = [
  {
    id: 'hadith-savant-detail-001',
    question: {
      fr: 'Quelle est la particularité de l\'organisation du Sahih de Muslim par rapport à celui d\'al-Bukhari ?',
      ar: 'ما الذي يميز ترتيب صحيح مسلم عن صحيح البخاري؟',
      en: 'What distinguishes the arrangement of Sahih Muslim from that of al-Bukhari?',
    },
    options: [
      { id: 'a', text: { fr: 'Muslim est moins strict', ar: 'مسلم أقل تشددًا', en: 'Muslim is less strict' } },
      { id: 'b', text: { fr: 'Muslim réunit les voies d\'un hadith au même endroit ; al-Bukhari le répète dans plusieurs chapitres', ar: 'مسلم يجمع طرق الحديث في موضع واحد، والبخاري يكرره في أبواب مختلفة', en: 'Muslim gathers a hadith\'s routes in one place; al-Bukhari repeats it in several chapters' } },
      { id: 'c', text: { fr: 'Muslim n\'a pas de chaînes', ar: 'مسلم بلا أسانيد', en: 'Muslim has no chains' } },
      { id: 'd', text: { fr: 'Muslim ne contient que des hadiths qudsi', ar: 'مسلم لا يحوي إلا الأحاديث القدسية', en: 'Muslim contains only hadith qudsi' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Muslim réunit les voies et les variantes d\'un hadith au même endroit, et place une introduction sur la méthode de transmission ; al-Bukhari répète un hadith dans plusieurs chapitres et met des athar dans les titres. Ibn as-Salah : le livre de Muslim, après son introduction, ne contient que le hadith authentique présenté à la suite.',
      ar: 'يجمع مسلم طرق الحديث وألفاظه في موضع واحد، وقدَّم لكتابه مقدمة في منهج الرواية، ويكرر البخاري الحديث في أبواب مختلفة ويذكر في التراجم آثارًا. قال ابن الصلاح: ليس في كتاب مسلم بعد خطبته إلا الحديث الصحيح مسرودًا.',
      en: 'Muslim gathers the routes and wordings of a hadith in one place and opens with an introduction on the method of transmission; al-Bukhari repeats a hadith in several chapters and puts athar in his chapter titles. Ibn as-Salah: after its introduction, Muslim\'s book contains only authentic hadith set out in sequence.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'savants-detailles',
  },
  {
    id: 'hadith-savant-detail-002',
    question: {
      fr: 'Qui est Ibn Hajar al-\'Asqalani ?',
      ar: 'من ابن حجر العسقلاني؟',
      en: 'Who is Ibn Hajar al-\'Asqalani?',
    },
    options: [
      { id: 'a', text: { fr: 'Un Compagnon', ar: 'صحابي', en: 'A Companion' } },
      { id: 'b', text: { fr: 'Le hafiz auteur de Fath al-Bari (commentaire du Sahih d\'al-Bukhari), de Nukhbat al-Fikar et du Taqrib at-Tahdhib', ar: 'الحافظ صاحب فتح الباري (شرح صحيح البخاري) ونخبة الفكر وتقريب التهذيب', en: 'The hafiz who wrote Fath al-Bari (commentary on Sahih al-Bukhari), Nukhbat al-Fikar and Taqrib at-Tahdhib' } },
      { id: 'c', text: { fr: 'Le fondateur de l\'école hanafite', ar: 'مؤسس المذهب الحنفي', en: 'The founder of the Hanafi school' } },
      { id: 'd', text: { fr: 'Un philosophe grec', ar: 'فيلسوف يوناني', en: 'A Greek philosopher' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ses ouvrages sont au cœur de ce cours : Nukhbat al-Fikar et son commentaire Nuzhat an-Nazar (définitions et classement), Taqrib at-Tahdhib (douze rangs et douze générations des transmetteurs), Fath al-Bari (commentaire du Sahih d\'al-Bukhari).',
      ar: 'كتبه في قلب هذا الدرس: نخبة الفكر وشرحها نزهة النظر (التعريفات والتقسيم)، وتقريب التهذيب (مراتب الرواة الاثنتا عشرة وطبقاتهم)، وفتح الباري (شرح صحيح البخاري).',
      en: 'His works are at the heart of this course: Nukhbat al-Fikar and its commentary Nuzhat an-Nazar (definitions and classification), Taqrib at-Tahdhib (the twelve ranks and twelve generations of transmitters), Fath al-Bari (commentary on Sahih al-Bukhari).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'savants-detailles',
  },
  {
    id: 'hadith-savant-detail-003',
    question: {
      fr: 'Quel ouvrage de l\'imam an-Nawawi commente le Sahih de Muslim ?',
      ar: 'ما كتاب النووي في شرح صحيح مسلم؟',
      en: 'Which work of Imam an-Nawawi is a commentary on Sahih Muslim?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Minhaj, sharh Sahih Muslim', ar: 'المنهاج شرح صحيح مسلم', en: 'Al-Minhaj, sharh Sahih Muslim' } },
      { id: 'b', text: { fr: 'Fath al-Bari', ar: 'فتح الباري', en: 'Fath al-Bari' } },
      { id: 'c', text: { fr: 'Tuhfat al-Ahwadhi', ar: 'تحفة الأحوذي', en: 'Tuhfat al-Ahwadhi' } },
      { id: 'd', text: { fr: 'Tahdhib al-Kamal', ar: 'تهذيب الكمال', en: 'Tahdhib al-Kamal' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Al-Minhaj est le commentaire d\'an-Nawawi sur le Sahih de Muslim ; Fath al-Bari est celui d\'Ibn Hajar sur al-Bukhari, Tuhfat al-Ahwadhi celui d\'al-Mubarakfuri sur at-Tirmidhi, et Tahdhib al-Kamal l\'encyclopédie des transmetteurs d\'al-Mizzi.',
      ar: 'المنهاج شرح النووي على صحيح مسلم؛ وفتح الباري شرح ابن حجر على البخاري، وتحفة الأحوذي شرح المباركفوري على الترمذي، وتهذيب الكمال موسوعة المزي في الرواة.',
      en: 'Al-Minhaj is an-Nawawi\'s commentary on Sahih Muslim; Fath al-Bari is Ibn Hajar\'s on al-Bukhari, Tuhfat al-Ahwadhi al-Mubarakfuri\'s on at-Tirmidhi, and Tahdhib al-Kamal al-Mizzi\'s encyclopaedia of transmitters.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'savants-detailles',
  },
  {
    id: 'hadith-savant-detail-004',
    question: {
      fr: 'Comment le Musnad de l\'imam Ahmad est-il organisé ?',
      ar: 'كيف رُتِّب مسند الإمام أحمد؟',
      en: 'How is Imam Ahmad\'s Musnad arranged?',
    },
    options: [
      { id: 'a', text: { fr: 'Par chapitres de fiqh', ar: 'على أبواب الفقه', en: 'By fiqh chapters' } },
      { id: 'b', text: { fr: 'Selon les noms des Compagnons qui rapportent les hadiths', ar: 'على أسماء الصحابة الرواة', en: 'By the names of the Companions who narrate the hadiths' } },
      { id: 'c', text: { fr: 'Par sourates du Coran', ar: 'على سور القرآن', en: 'By surahs of the Qur\'an' } },
      { id: 'd', text: { fr: 'Par ordre alphabétique des mots', ar: 'على حروف المعجم', en: 'In alphabetical order of words' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Un musnad rassemble les hadiths de chaque Compagnon. L\'imam Ahmad ibn Hanbal est mort en 241 H ; Ibn Hajar le cite en exemple de la dixième génération du Taqrib : « les grands élèves des Successeurs des Successeurs ».',
      ar: 'المسند يجمع أحاديث كل صحابي على حدة. توفي الإمام أحمد بن حنبل سنة 241 هـ، ومثَّل به ابن حجر للطبقة العاشرة في تقريب التهذيب: كبار الآخذين عن تبع الأتباع.',
      en: 'A musnad gathers the hadiths of each Companion. Imam Ahmad ibn Hanbal died in 241 AH; Ibn Hajar gives him as the example of the tenth generation in the Taqrib: "the senior students of the followers of the Successors".',
    },
    points: 2,
    difficulty: 'medium',
    category: 'savants-detailles',
  },
  {
    id: 'hadith-savant-detail-005',
    question: {
      fr: 'Qui est ad-Daraqutni ?',
      ar: 'من الدارقطني؟',
      en: 'Who is ad-Daraqutni?',
    },
    options: [
      { id: 'a', text: { fr: 'Un astronome', ar: 'فلكي', en: 'An astronomer' } },
      { id: 'b', text: { fr: 'Un hafiz critique, qui a relevé quelques passages des deux Sahih', ar: 'حافظ ناقد تكلم في أحرف يسيرة من الصحيحين', en: 'A hafiz critic who pointed out a few passages of the two Sahihs' } },
      { id: 'c', text: { fr: 'Un poète', ar: 'شاعر', en: 'A poet' } },
      { id: 'd', text: { fr: 'Un architecte de mosquées', ar: 'مهندس مساجد', en: 'A mosque architect' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn as-Salah tient pour authentique le contenu des deux Sahih, « sauf quelques passages critiqués par certains critiques parmi les hafiz, comme ad-Daraqutni et d\'autres, connus des spécialistes ». Il cite aussi ses Sunan.',
      ar: 'قال ابن الصلاح عن الصحيحين: سوى أحرف يسيرة تكلم عليها بعض أهل النقد من الحفاظ، كالدارقطني وغيره، وهي معروفة عند أهل هذا الشأن. وذكر سننه أيضًا.',
      en: 'Ibn as-Salah holds the content of the two Sahihs to be authentic, "except for a few passages criticised by some critics among the hafiz, such as ad-Daraqutni and others, known to the specialists". He also cites his Sunan.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'savants-detailles',
  },
];

// ============================================
// Questions - Méthodologie
// ============================================

const methodologieQuestions: ExamQuestion[] = [
  {
    id: 'hadith-methodo-001',
    question: {
      fr: 'Quelle condition de continuité distingue al-Bukhari de Muslim ?',
      ar: 'ما شرط الاتصال الذي يميز البخاري عن مسلم؟',
      en: 'Which condition of connection distinguishes al-Bukhari from Muslim?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Bukhari exige que la rencontre des deux transmetteurs soit établie, ne serait-ce qu\'une fois ; Muslim se contente de la contemporanéité avec possibilité de rencontre', ar: 'البخاري يشترط ثبوت اللقاء ولو مرة، ومسلم يكتفي بالمعاصرة مع إمكان اللقاء', en: 'Al-Bukhari requires the two transmitters\' meeting to be established, even once; Muslim is content with being contemporaries with the possibility of meeting' } },
      { id: 'b', text: { fr: 'Al-Bukhari a plus de hadiths', ar: 'البخاري أكثر أحاديث', en: 'Al-Bukhari has more hadiths' } },
      { id: 'c', text: { fr: 'Muslim est plus ancien', ar: 'مسلم أقدم', en: 'Muslim is older' } },
      { id: 'd', text: { fr: 'Aucune différence', ar: 'لا فرق', en: 'No difference' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nuzhat an-Nazar) : exiger que la rencontre soit établie « ne serait-ce qu\'une seule fois » est l\'avis retenu, « à la suite de \'Ali ibn al-Madini, d\'al-Bukhari et d\'autres critiques ». Muslim, dans son introduction, tient pour établie la transmission d\'un homme fiable d\'après un contemporain qu\'il pouvait rencontrer.',
      ar: 'قال ابن حجر في نزهة النظر: وقيل: يشترط في حمل عنعنة المعاصر على السماع ثبوت لقائهما ولو مرة واحدة… وهو المختار، تبعًا لعلي بن المديني والبخاري وغيرهما من النقاد. واكتفى مسلم في مقدمته بالمعاصرة مع إمكان اللقاء.',
      en: 'Ibn Hajar (Nuzhat an-Nazar): requiring the meeting to be established "even only once" is the preferred view, "following \'Ali ibn al-Madini, al-Bukhari and other critics". Muslim, in his introduction, holds as established the narration of a reliable man from a contemporary he could have met.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'methodologie',
  },
  {
    id: 'hadith-methodo-002',
    question: {
      fr: 'Qu\'est-ce que le tadlis (dissimulation) ?',
      ar: 'ما التدليس؟',
      en: 'What is tadlis (concealment)?',
    },
    options: [
      { id: 'a', text: { fr: 'Masquer un défaut de la chaîne par une formule ambiguë ou un nom peu connu', ar: 'إخفاء عيب في السند بصيغة محتملة أو باسم غير مشهور', en: 'Hiding a defect in the chain with an ambiguous formula or a little-known name' } },
      { id: 'b', text: { fr: 'Traduire un hadith', ar: 'ترجمة الحديث', en: 'Translating a hadith' } },
      { id: 'c', text: { fr: 'Écrire un hadith en arabe', ar: 'كتابة الحديث بالعربية', en: 'Writing a hadith in Arabic' } },
      { id: 'd', text: { fr: 'Réciter un hadith à voix haute', ar: 'قراءة الحديث جهرًا', en: 'Reciting a hadith aloud' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn as-Salah : « Le tadlis est de deux sortes » : le tadlis de l\'isnad, « rapporter de quelqu\'un qu\'il a rencontré ce qu\'il n\'a pas entendu de lui, en laissant croire qu\'il l\'a entendu » ; et le tadlis des maîtres, nommer son maître « par ce qui ne le fait pas connaître, pour qu\'on ne le reconnaisse pas ».',
      ar: 'قال ابن الصلاح: التدليس قسمان: تدليس الإسناد: أن يروي عمَّن لقيه ما لم يسمع منه موهمًا أنه سمعه منه… وتدليس الشيوخ: أن يروي عن شيخ حديثًا سمعه منه فيسميه أو يكنيه أو ينسبه أو يصفه بما لا يُعرف به كي لا يُعرف.',
      en: 'Ibn as-Salah: "Tadlis is of two kinds": tadlis of the isnad, "narrating from someone he met what he did not hear from him, giving the impression that he heard it"; and tadlis of the teachers, naming one\'s teacher "by what he is not known by, so that he is not recognised".',
    },
    points: 3,
    difficulty: 'hard',
    category: 'methodologie',
  },
  {
    id: 'hadith-methodo-003',
    question: {
      fr: 'Qu\'est-ce que l\'ikhtilat d\'un transmetteur ?',
      ar: 'ما اختلاط الراوي؟',
      en: 'What is a transmitter\'s ikhtilat?',
    },
    options: [
      { id: 'a', text: { fr: 'Un mélange de hadiths dans un livre', ar: 'خلط الأحاديث في كتاب', en: 'A mix of hadiths in a book' } },
      { id: 'b', text: { fr: 'Une mauvaise mémoire survenue chez un transmetteur qui était précis', ar: 'سوء حفظ طارئ على راوٍ كان ضابطًا', en: 'Poor memory that appears in a transmitter who used to be precise' } },
      { id: 'c', text: { fr: 'Un transmetteur qui voyage beaucoup', ar: 'راوٍ كثير الأسفار', en: 'A transmitter who travels a lot' } },
      { id: 'd', text: { fr: 'Un transmetteur bilingue', ar: 'راوٍ يتكلم لغتين', en: 'A bilingual transmitter' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : la mauvaise mémoire, « si elle survient, c\'est le mukhtalit ». Et dans Nuzhat an-Nazar : « Ce qu\'il a rapporté avant la confusion, s\'il se distingue, est accepté ; sinon, on suspend le jugement. »',
      ar: 'قال ابن حجر في النخبة: ثم سوء الحفظ: إن كان لازمًا فهو الشاذ على رأي، أو طارئًا فالمختلط. وقال في نزهة النظر: والحكم فيه أن ما حدَّث به قبل الاختلاط إذا تميَّز قُبل، وإذا لم يتميَّز تُوُقِّف فيه.',
      en: 'Ibn Hajar (Nukhba): poor memory, "if it occurs later, it is the mukhtalit". And in Nuzhat an-Nazar: "What he narrated before the confusion, if it can be distinguished, is accepted; otherwise judgement is suspended."',
    },
    points: 3,
    difficulty: 'hard',
    category: 'methodologie',
  },
  {
    id: 'hadith-methodo-004',
    question: {
      fr: 'Quelles sont les formules de transmission les plus fortes ?',
      ar: 'ما أعلى صيغ الأداء؟',
      en: 'Which transmission formulas are the strongest?',
    },
    options: [
      { id: 'a', text: { fr: '« On dit que… »', ar: 'قيل', en: '"It is said that…"' } },
      { id: 'b', text: { fr: '« J\'ai entendu » (sami\'tu) et « il m\'a rapporté » (haddathani)', ar: 'سمعت، وحدَّثني', en: '"I heard" (sami\'tu) and "he narrated to me" (haddathani)' } },
      { id: 'c', text: { fr: '« D\'après un tel » (\'an)', ar: 'عن فلان', en: '"From so-and-so" (\'an)' } },
      { id: 'd', text: { fr: 'Toutes se valent', ar: 'كلها سواء', en: 'They are all equal' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : « Les formules de transmission : sami\'tu et haddathani ; puis akhbarani et qara\'tu \'alayhi ; puis "on a lu devant lui et j\'écoutais" ; puis anba\'ani ; puis nawalani ; puis shafahani ; puis kataba ilayya ; puis \'an et semblables. »',
      ar: 'قال ابن حجر في النخبة: وصيغ الأداء: سمعتُ وحدَّثني، ثم أخبرني وقرأتُ عليه، ثم قُرئ عليه وأنا أسمع، ثم أنبأني، ثم ناولني، ثم شافهني، ثم كتب إليَّ، ثم عن ونحوها.',
      en: 'Ibn Hajar (Nukhba): "The transmission formulas: sami\'tu and haddathani; then akhbarani and qara\'tu \'alayhi; then \'it was read to him while I listened\'; then anba\'ani; then nawalani; then shafahani; then kataba ilayya; then \'an and the like."',
    },
    points: 3,
    difficulty: 'hard',
    category: 'methodologie',
  },
];

// ============================================
// Questions - 'Ilm ar-Rijal
// ============================================

const ilmRijalQuestions: ExamQuestion[] = [
  {
    id: 'hadith-rijal-001',
    question: {
      fr: 'Qu\'est-ce que \'ilm ar-rijal (la science des hommes) ?',
      ar: 'ما علم الرجال؟',
      en: 'What is \'ilm ar-rijal (the science of men)?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'étude des biographies et de la fiabilité des transmetteurs', ar: 'دراسة تراجم الرواة وأحوالهم', en: 'The study of the biographies and reliability of the transmitters' } },
      { id: 'b', text: { fr: 'L\'étude de l\'anatomie', ar: 'دراسة التشريح', en: 'The study of anatomy' } },
      { id: 'c', text: { fr: 'L\'histoire des rois', ar: 'تاريخ الملوك', en: 'The history of kings' } },
      { id: 'd', text: { fr: 'La généalogie des Arabes', ar: 'أنساب العرب', en: 'The genealogy of the Arabs' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Exemple : pour chaque transmetteur, le Taqrib at-Tahdhib d\'Ibn Hajar donne son jugement, sa génération et sa mort, comme pour al-Bukhari : « montagne de mémoire… de la onzième génération ; il mourut en l\'an 56 ».',
      ar: 'مثاله: يذكر ابن حجر في تقريب التهذيب لكل راوٍ حكمه وطبقته ووفاته، كقوله في البخاري: جبل الحفظ… من الحادية عشرة، مات سنة ست وخمسين.',
      en: 'Example: for each transmitter, Ibn Hajar\'s Taqrib at-Tahdhib gives his verdict, his generation and his death, as for al-Bukhari: "a mountain of memory… of the eleventh generation; he died in the year 56".',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ilm-rijal',
  },
  {
    id: 'hadith-rijal-002',
    question: {
      fr: 'Qu\'est-ce que Tahdhib al-Kamal ?',
      ar: 'ما كتاب تهذيب الكمال؟',
      en: 'What is Tahdhib al-Kamal?',
    },
    options: [
      { id: 'a', text: { fr: 'Un livre de cuisine', ar: 'كتاب طبخ', en: 'A cookbook' } },
      { id: 'b', text: { fr: 'L\'encyclopédie d\'al-Mizzi sur les transmetteurs des six recueils', ar: 'موسوعة المزي في رواة الكتب الستة', en: 'Al-Mizzi\'s encyclopaedia of the transmitters of the six collections' } },
      { id: 'c', text: { fr: 'Un recueil de poésie', ar: 'ديوان شعر', en: 'A collection of poetry' } },
      { id: 'd', text: { fr: 'Un traité de médecine', ar: 'كتاب في الطب', en: 'A medical treatise' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Tahdhib al-Kamal d\'al-Mizzi est l\'encyclopédie des transmetteurs des six recueils ; on y ajoute, pour les transmetteurs critiqués, Mizan al-I\'tidal d\'adh-Dhahabi, et pour des notices brèves le Taqrib at-Tahdhib d\'Ibn Hajar.',
      ar: 'تهذيب الكمال للمزي موسوعة رواة الكتب الستة، ويُضاف إليه للرواة المتكلم فيهم ميزان الاعتدال للذهبي، وللتراجم المختصرة تقريب التهذيب لابن حجر.',
      en: 'Al-Mizzi\'s Tahdhib al-Kamal is the encyclopaedia of the transmitters of the six collections; for criticised transmitters one adds adh-Dhahabi\'s Mizan al-I\'tidal, and for short entries Ibn Hajar\'s Taqrib at-Tahdhib.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'ilm-rijal',
  },
  {
    id: 'hadith-rijal-003',
    question: {
      fr: 'Dans le Taqrib d\'Ibn Hajar, quel ordre va de la critique la plus légère à la plus grave ?',
      ar: 'في تقريب التهذيب، ما ترتيب ألفاظ الجرح من الأخف إلى الأشد؟',
      en: 'In Ibn Hajar\'s Taqrib, which order goes from the lightest criticism to the most serious?',
    },
    options: [
      { id: 'a', text: { fr: 'Layyin al-hadith → da\'if → matruk → kadhdhab', ar: 'ليِّن الحديث ← ضعيف ← متروك ← كذاب', en: 'Layyin al-hadith → da\'if → matruk → kadhdhab' } },
      { id: 'b', text: { fr: 'Thiqa → saduq', ar: 'ثقة ← صدوق', en: 'Thiqa → saduq' } },
      { id: 'c', text: { fr: 'Tous les transmetteurs se valent', ar: 'الرواة كلهم سواء', en: 'All transmitters are equal' } },
      { id: 'd', text: { fr: 'Grand → moyen → petit', ar: 'كبير ← متوسط ← صغير', en: 'Big → medium → small' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Rangs du Taqrib : 6) maqbul s\'il est corroboré, sinon layyin al-hadith ; 8) da\'if ; 10) matruk, wahi al-hadith, saqit ; 11) muttaham bil-kadhib ; 12) « celui qu\'on a qualifié de menteur et de fabricateur » (kadhdhab, wadda\').',
      ar: 'مراتب تقريب التهذيب: السادسة: مقبول حيث يُتابع وإلا فليِّن الحديث، الثامنة: ضعيف، العاشرة: متروك، أو واهي الحديث، أو ساقط، الحادية عشرة: من اتُّهم بالكذب، الثانية عشرة: من أُطلق عليه اسم الكذب والوضع.',
      en: 'Taqrib ranks: 6) maqbul if corroborated, otherwise layyin al-hadith; 8) da\'if; 10) matruk, wahi al-hadith, saqit; 11) muttaham bil-kadhib; 12) "one described as a liar and fabricator" (kadhdhab, wadda\').',
    },
    points: 3,
    difficulty: 'hard',
    category: 'ilm-rijal',
  },
  {
    id: 'hadith-rijal-004',
    question: {
      fr: 'Que signifie « thiqa » (ثقة) pour un transmetteur ?',
      ar: 'ما معنى « ثقة » في الراوي؟',
      en: 'What does "thiqa" (ثقة) mean for a transmitter?',
    },
    options: [
      { id: 'a', text: { fr: 'Un transmetteur qui réunit la probité (\'adala) et la précision (dabt)', ar: 'راوٍ جمع العدالة والضبط', en: 'A transmitter who combines uprightness (\'adala) and precision (dabt)' } },
      { id: 'b', text: { fr: 'Un transmetteur riche', ar: 'راوٍ غني', en: 'A wealthy transmitter' } },
      { id: 'c', text: { fr: 'Un transmetteur âgé', ar: 'راوٍ كبير السن', en: 'An elderly transmitter' } },
      { id: 'd', text: { fr: 'Un transmetteur qui voyage', ar: 'راوٍ كثير الأسفار', en: 'A transmitter who travels' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn as-Salah : « On exige de celui dont la transmission fait preuve qu\'il soit probe (\'adl) et précis pour ce qu\'il rapporte. » Dans le Taqrib, « thiqa » est le troisième rang ; au-dessus, le deuxième, pour l\'éloge renforcé : « thiqa thiqa », « thiqa hafiz ».',
      ar: 'قال ابن الصلاح: أجمع جماهير أئمة الحديث والفقه على أنه يشترط فيمن يحتج بروايته أن يكون عدلًا، ضابطًا لما يرويه. وفي تقريب التهذيب: ثقة في المرتبة الثالثة، وفوقها الثانية لمن أُكِّد مدحه: ثقة ثقة، ثقة حافظ.',
      en: 'Ibn as-Salah: "The one whose narration is evidence must be upright (\'adl) and precise in what he narrates." In the Taqrib, "thiqa" is the third rank; above it, the second, for emphasised praise: "thiqa thiqa", "thiqa hafiz".',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ilm-rijal',
  },
];

// ============================================
// Questions - Hadiths fabriqués
// ============================================

const fabricationQuestions: ExamQuestion[] = [
  {
    id: 'hadith-fabr-001',
    question: {
      fr: 'D\'après Ibn as-Salah, quels fabricateurs ont fait le plus de tort ?',
      ar: 'مَن أعظم الوضَّاعين ضررًا عند ابن الصلاح؟',
      en: 'According to Ibn as-Salah, which fabricators did the most harm?',
    },
    options: [
      { id: 'a', text: { fr: 'Les marchands', ar: 'التجار', en: 'Merchants' } },
      { id: 'b', text: { fr: 'Des gens rattachés à l\'ascèse, qui fabriquaient « pour la récompense »', ar: 'قوم من المنسوبين إلى الزهد، وضعوا الحديث احتسابًا فيما زعموا', en: 'People affiliated with asceticism, who fabricated "for the reward"' } },
      { id: 'c', text: { fr: 'Les poètes', ar: 'الشعراء', en: 'Poets' } },
      { id: 'd', text: { fr: 'Les voyageurs', ar: 'المسافرون', en: 'Travellers' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn as-Salah : « Les plus nuisibles sont des gens rattachés à l\'ascèse, qui ont fabriqué des hadiths en espérant, prétendaient-ils, une récompense : les gens ont accepté leurs inventions par confiance en eux. » Ainsi Nuh ibn Abi Maryam avoua avoir fabriqué des hadiths sur les mérites des sourates.',
      ar: 'قال ابن الصلاح: والواضعون للحديث أصناف، وأعظمهم ضررًا قوم من المنسوبين إلى الزهد، وضعوا الحديث احتسابًا فيما زعموا، فتقبَّل الناس موضوعاتهم ثقةً منهم بهم. ومنهم نوح بن أبي مريم الذي اعترف بوضع أحاديث في فضائل السور.',
      en: 'Ibn as-Salah: "The most harmful are people affiliated with asceticism, who fabricated hadiths hoping, as they claimed, for reward: people accepted their inventions out of trust in them." Thus Nuh ibn Abi Maryam confessed to fabricating hadiths on the merits of the surahs.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'fabrication',
  },
  {
    id: 'hadith-fabr-002',
    question: {
      fr: 'Comment reconnaît-on un hadith fabriqué, selon Ibn as-Salah ?',
      ar: 'بمَ يُعرف الحديث الموضوع عند ابن الصلاح؟',
      en: 'How is a fabricated hadith recognised, according to Ibn as-Salah?',
    },
    options: [
      { id: 'a', text: { fr: 'À l\'aveu du fabricateur, ou à un indice tiré de l\'état du transmetteur ou du texte (mots et sens pauvres)', ar: 'بإقرار واضعه، أو بقرينة في حال الراوي أو المروي (ركاكة اللفظ والمعنى)', en: 'By the fabricator\'s admission, or by an indication in the state of the transmitter or of the text (poor wording and meaning)' } },
      { id: 'b', text: { fr: 'Le hadith est court', ar: 'قِصَر الحديث', en: 'The hadith is short' } },
      { id: 'c', text: { fr: 'Le hadith parle de la prière', ar: 'كونه في الصلاة', en: 'The hadith is about prayer' } },
      { id: 'd', text: { fr: 'On ne peut pas le reconnaître', ar: 'لا يمكن معرفته', en: 'It cannot be recognised' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn as-Salah : « On reconnaît qu\'un hadith est fabriqué à l\'aveu de celui qui l\'a fabriqué, ou à ce qui équivaut à son aveu ; les savants comprennent aussi la fabrication à un indice tiré de l\'état du transmetteur ou de ce qui est rapporté : des hadiths longs ont été fabriqués, dont la pauvreté des mots et des sens témoigne de la fabrication. »',
      ar: 'قال ابن الصلاح: وإنما يُعرف كون الحديث موضوعًا بإقرار واضعه، أو ما يتنزل منزلة إقراره، وقد يفهمون الوضع من قرينة حال الراوي أو المروي، فقد وُضعت أحاديث طويلة يشهد بوضعها ركاكة ألفاظها ومعانيها.',
      en: 'Ibn as-Salah: "A hadith is known to be fabricated by the admission of its fabricator, or by what amounts to his admission; the scholars also understand fabrication from an indication in the state of the transmitter or of what is narrated: long hadiths have been fabricated whose poor wording and meaning bear witness to their fabrication."',
    },
    points: 3,
    difficulty: 'hard',
    category: 'fabrication',
  },
  {
    id: 'hadith-fabr-003',
    question: {
      fr: 'Que doit faire un musulman qui sait qu\'un hadith est fabriqué ?',
      ar: 'ماذا يفعل المسلم إذا علم أن الحديث موضوع؟',
      en: 'What should a Muslim do who knows a hadith is fabricated?',
    },
    options: [
      { id: 'a', text: { fr: 'Le transmettre quand même', ar: 'يرويه مع ذلك', en: 'Pass it on anyway' } },
      { id: 'b', text: { fr: 'Ne le rapporter qu\'en disant qu\'il est fabriqué', ar: 'لا يرويه إلا مع بيان وضعه', en: 'Only narrate it while stating that it is fabricated' } },
      { id: 'c', text: { fr: 'Le modifier', ar: 'يعدِّله', en: 'Modify it' } },
      { id: 'd', text: { fr: 'L\'enseigner comme preuve', ar: 'يحتج به', en: 'Teach it as evidence' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn as-Salah : « Il n\'est permis à personne qui connaît son état de le rapporter, dans quelque sens que ce soit, sans dire en même temps qu\'il est fabriqué. » Et dans l\'introduction du Sahih de Muslim : « Celui qui rapporte de moi un hadith en sachant que c\'est un mensonge est l\'un des menteurs. »',
      ar: 'قال ابن الصلاح: ولا تحل روايته لأحد علم حاله في أي معنى كان إلا مقرونًا ببيان وضعه. وفي مقدمة صحيح مسلم: « مَنْ حَدَّثَ عَنِّي بِحَدِيثٍ يُرَى أَنَّهُ كَذِبٌ فَهُوَ أَحَدُ الْكَاذِبِينَ ».',
      en: 'Ibn as-Salah: "It is not permitted for anyone who knows its status to narrate it, in any sense whatsoever, without stating at the same time that it is fabricated." And in the introduction to Sahih Muslim: "Whoever narrates from me a hadith knowing that it is a lie is one of the liars."',
    },
    points: 2,
    difficulty: 'medium',
    category: 'fabrication',
  },
];

// ============================================
// Questions - Autres recueils
// ============================================

const recueilsSecondairesQuestions: ExamQuestion[] = [
  {
    id: 'hadith-recueil-sec-001',
    question: {
      fr: 'Qu\'apporte le Jami\' d\'at-Tirmidhi, selon Ibn as-Salah ?',
      ar: 'ما الذي يميز جامع الترمذي عند ابن الصلاح؟',
      en: 'What does Jami\' at-Tirmidhi offer, according to Ibn as-Salah?',
    },
    options: [
      { id: 'a', text: { fr: 'Il ne contient que des hadiths faibles', ar: 'لا يحوي إلا الضعيف', en: 'It contains only weak hadiths' } },
      { id: 'b', text: { fr: 'C\'est une référence pour connaître le hadith hasan', ar: 'هو أصل في معرفة الحديث الحسن', en: 'It is a reference for knowing the hasan hadith' } },
      { id: 'c', text: { fr: 'Il n\'a pas de chaînes', ar: 'بلا أسانيد', en: 'It has no chains' } },
      { id: 'd', text: { fr: 'C\'est le plus ancien recueil', ar: 'أقدم المصنفات', en: 'It is the oldest collection' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn as-Salah : « Le livre d\'Abu \'Isa at-Tirmidhi est une référence pour connaître le hadith hasan : c\'est lui qui en a fait connaître le nom et l\'a souvent mentionné dans son Jami\'. »',
      ar: 'قال ابن الصلاح: كتاب أبي عيسى الترمذي أصل في معرفة الحديث الحسن، وهو الذي نوَّه باسمه، وأكثر من ذكره في جامعه.',
      en: 'Ibn as-Salah: "The book of Abu \'Isa at-Tirmidhi is a reference for knowing the hasan hadith: he is the one who made its name known and mentioned it often in his Jami\'."',
    },
    points: 3,
    difficulty: 'hard',
    category: 'recueils-secondaires',
  },
  {
    id: 'hadith-recueil-sec-002',
    question: {
      fr: 'Qu\'est-ce que le Mustadrak d\'al-Hakim ?',
      ar: 'ما المستدرك للحاكم؟',
      en: 'What is al-Hakim\'s Mustadrak?',
    },
    options: [
      { id: 'a', text: { fr: 'Un recueil de hadiths que l\'auteur juge authentiques et qui manquent aux deux Sahih', ar: 'كتاب جمع فيه مؤلفه أحاديث رآها صحيحة مما فات الصحيحين', en: 'A collection of hadiths the author considers authentic and which are missing from the two Sahihs' } },
      { id: 'b', text: { fr: 'Une critique du Sahih d\'al-Bukhari', ar: 'نقد لصحيح البخاري', en: 'A critique of Sahih al-Bukhari' } },
      { id: 'c', text: { fr: 'Un livre de fiqh malikite', ar: 'كتاب في الفقه المالكي', en: 'A book of Maliki fiqh' } },
      { id: 'd', text: { fr: 'Un commentaire du Coran', ar: 'تفسير للقرآن', en: 'A commentary on the Qur\'an' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn as-Salah : « Un grand livre qui contient beaucoup de ce qui leur a échappé ; même si certaines parties sont critiquées, il en reste beaucoup d\'authentique. » Al-Hakim est mort en 405 H.',
      ar: 'قال ابن الصلاح: المستدرك على الصحيحين للحاكم كتاب كبير، يشتمل مما فاتهما على شيء كثير، وإن يكن عليه في بعضه مقال فإنه يصفو له منه صحيح كثير. توفي الحاكم سنة 405 هـ.',
      en: 'Ibn as-Salah: "A large book containing much of what they missed; even if parts of it are criticised, much authentic material remains." Al-Hakim died in 405 AH.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'recueils-secondaires',
  },
  {
    id: 'hadith-recueil-sec-003',
    question: {
      fr: 'Que contient le Muwatta\' de Malik, en plus des hadiths du Prophète ﷺ ?',
      ar: 'ماذا يحوي موطأ مالك مع الأحاديث المرفوعة؟',
      en: 'What does Malik\'s Muwatta\' contain besides the hadiths of the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien d\'autre', ar: 'لا شيء غيرها', en: 'Nothing else' } },
      { id: 'b', text: { fr: 'Des poèmes', ar: 'أشعارًا', en: 'Poems' } },
      { id: 'c', text: { fr: 'Des récits sans chaîne (balaghat), des paroles de Compagnons et de Successeurs, et le fiqh de Malik', ar: 'بلاغات، وأقوالًا للصحابة والتابعين، وفقه مالك', en: 'Reports without a chain (balaghat), sayings of Companions and Successors, and Malik\'s fiqh' } },
      { id: 'd', text: { fr: 'Uniquement des hadiths qudsi', ar: 'الأحاديث القدسية فقط', en: 'Only hadith qudsi' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le Muwatta\', classé par chapitres, réunit le marfu\', des balaghat (« il lui est parvenu que… »), les paroles des Compagnons et des Successeurs, et les avis de Malik lui-même. Ibn as-Salah rapporte qu\'ash-Shafi\'i en faisait l\'éloge avant l\'existence des deux Sahih.',
      ar: 'الموطأ مرتب على الأبواب، يجمع المرفوع والبلاغات (بلغه أن…) وأقوال الصحابة والتابعين وفقه مالك نفسه. ونقل ابن الصلاح ثناء الشافعي عليه قبل وجود الصحيحين.',
      en: 'The Muwatta\', arranged by chapters, gathers the marfu\', balaghat ("it reached him that…"), the sayings of the Companions and Successors, and Malik\'s own views. Ibn as-Salah reports that ash-Shafi\'i praised it before the two Sahihs existed.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'recueils-secondaires',
  },
];

// ============================================
// Questions - Femmes savantes et réponses aux critiques
// ============================================

const femmesModerneQuestions: ExamQuestion[] = [
  {
    id: 'hadith-femmes-001',
    question: {
      fr: 'Combien de hadiths compte le musnad de \'Aisha, d\'après adh-Dhahabi ?',
      ar: 'كم يبلغ مسند عائشة عند الذهبي؟',
      en: 'How many hadiths does \'Aisha\'s musnad contain, according to adh-Dhahabi?',
    },
    options: [
      { id: 'a', text: { fr: 'Environ 100', ar: 'نحو مائة', en: 'About 100' } },
      { id: 'b', text: { fr: 'Environ 500', ar: 'نحو خمسمائة', en: 'About 500' } },
      { id: 'c', text: { fr: '2 210', ar: '2210', en: '2,210' } },
      { id: 'd', text: { fr: 'Aucun', ar: 'لا شيء', en: 'None' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Adh-Dhahabi (Siyar A\'lam an-Nubala\') : « Le musnad de \'Aisha atteint deux mille deux cent dix hadiths. » Abu Musa al-Ash\'ari a dit : « Jamais un hadith ne nous a posé de difficulté, à nous les Compagnons, sans que nous trouvions auprès de \'Aisha une science à son sujet » (at-Tirmidhi 3883).',
      ar: 'قال الذهبي في سير أعلام النبلاء: مسند عائشة يبلغ ألفين ومائتين وعشرة أحاديث. وقال أبو موسى الأشعري: « مَا أَشْكَلَ عَلَيْنَا أَصْحَابَ رَسُولِ اللَّهِ ﷺ حَدِيثٌ قَطُّ فَسَأَلْنَا عَائِشَةَ إِلَّا وَجَدْنَا عِنْدَهَا مِنْهُ عِلْمًا » [الترمذي 3883].',
      en: 'Adh-Dhahabi (Siyar A\'lam an-Nubala\'): "The musnad of \'Aisha reaches two thousand two hundred and ten hadiths." Abu Musa al-Ash\'ari said: "Never did a hadith cause us, the Companions, any difficulty, but we found that \'Aisha had knowledge about it" (at-Tirmidhi 3883).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'femmes-savantes',
  },
  {
    id: 'hadith-femmes-002',
    question: {
      fr: 'Ibn \'Umar rapportait : « Le mort est puni pour les pleurs des vivants. » Qu\'a dit \'Aisha ?',
      ar: 'روى ابن عمر « إن الميت ليعذب ببكاء الحي »، فماذا قالت عائشة؟',
      en: 'Ibn \'Umar reported: "The dead person is punished for the weeping of the living." What did \'Aisha say?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'il avait menti', ar: 'إنه كذب', en: 'That he had lied' } },
      { id: 'b', text: { fr: 'Qu\'il avait raison, sans réserve', ar: 'إنه أصاب بلا تحفظ', en: 'That he was right, without reservation' } },
      { id: 'c', text: { fr: 'Qu\'elle ne connaissait pas ce sujet', ar: 'إنها لا تعرف المسألة', en: 'That she did not know the matter' } },
      { id: 'd', text: { fr: '« Il n\'a pas menti, mais il a oublié ou s\'est trompé »', ar: '« أَمَا إِنَّهُ لَمْ يَكْذِبْ، وَلَكِنَّهُ نَسِيَ أَوْ أَخْطَأَ »', en: '"He did not lie, but he forgot or made a mistake"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '\'Aisha dit : « Qu\'Allah pardonne à Abu \'Abd ar-Rahman ! Il n\'a pas menti, mais il a oublié ou s\'est trompé » (Muslim 932). Az-Zarkashi a réuni ses corrections des Compagnons dans al-Ijaba li-irad ma istadrakathu \'Aisha \'ala as-Sahaba.',
      ar: 'قالت عائشة: « يَغْفِرُ اللَّهُ لِأَبِي عَبْدِ الرَّحْمَنِ، أَمَا إِنَّهُ لَمْ يَكْذِبْ، وَلَكِنَّهُ نَسِيَ أَوْ أَخْطَأَ » [مسلم 932]. وقد جمع الزركشي استدراكاتها في كتاب الإجابة لإيراد ما استدركته عائشة على الصحابة.',
      en: '\'Aisha said: "May Allah forgive Abu \'Abd ar-Rahman! He did not lie, but he forgot or made a mistake" (Muslim 932). Az-Zarkashi gathered her corrections of the Companions in al-Ijaba li-irad ma istadrakathu \'Aisha \'ala as-Sahaba.',
    },
    points: 3,
    difficulty: 'medium',
    category: 'femmes-savantes',
  },
  {
    id: 'hadith-critique-moderne-001',
    question: {
      fr: 'Comment répondre à : « Les hadiths ont été écrits deux cents ans après le Prophète ﷺ, donc ils ne sont pas fiables » ?',
      ar: 'كيف نجيب عن قول: كُتبت الأحاديث بعد مئتي سنة فلا يُوثق بها؟',
      en: 'How should one answer: "The hadiths were written two hundred years after the Prophet ﷺ, so they are unreliable"?',
    },
    options: [
      { id: 'a', text: { fr: 'C\'est vrai, les hadiths ne sont pas fiables', ar: 'صحيح، لا يوثق بها', en: 'True, the hadiths are unreliable' } },
      { id: 'b', text: { fr: 'C\'est faux : on écrivait dès l\'époque du Prophète ﷺ, \'Umar ibn \'Abd al-\'Aziz a fait mettre le hadith par écrit, et chaque récit garde son isnad', ar: 'غير صحيح: كانت الكتابة في العهد النبوي، وأمر عمر بن عبد العزيز بكتابة الحديث، ولكل خبر إسناده', en: 'False: writing existed in the Prophet\'s ﷺ time, \'Umar ibn \'Abd al-\'Aziz had the hadith written down, and every report keeps its isnad' } },
      { id: 'c', text: { fr: 'On ne peut pas répondre', ar: 'لا جواب', en: 'It cannot be answered' } },
      { id: 'd', text: { fr: 'Les hadiths sont inventés', ar: 'الأحاديث مختلقة', en: 'The hadiths are invented' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Abu Hurayra disait de \'Abdullah ibn \'Amr : « Car lui écrivait, et moi je n\'écrivais pas » (al-Bukhari 113) ; le Prophète ﷺ a dit : « Écrivez pour Abu Shah » (al-Bukhari 2434) ; et \'Umar ibn \'Abd al-\'Aziz a écrit à Abu Bakr ibn Hazm de mettre par écrit le hadith du Prophète ﷺ (al-Bukhari, Livre de la science).',
      ar: 'قال أبو هريرة عن عبد الله بن عمرو: « فَإِنَّهُ كَانَ يَكْتُبُ وَلَا أَكْتُبُ » [البخاري 113]، وقال النبي ﷺ: « اكْتُبُوا لِأَبِي شَاهٍ » [البخاري 2434]، وكتب عمر بن عبد العزيز إلى أبي بكر بن حزم: انظر ما كان من حديث رسول الله ﷺ فاكتبه (صحيح البخاري، كتاب العلم).',
      en: 'Abu Hurayra said of \'Abdullah ibn \'Amr: "For he used to write and I did not write" (al-Bukhari 113); the Prophet ﷺ said: "Write for Abu Shah" (al-Bukhari 2434); and \'Umar ibn \'Abd al-\'Aziz wrote to Abu Bakr ibn Hazm to write down the hadith of the Prophet ﷺ (al-Bukhari, Book of Knowledge).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'critique-moderne',
  },
  {
    id: 'hadith-critique-moderne-002',
    question: {
      fr: 'Comment répondre à : « Le Coran suffit, les hadiths n\'y ajoutent rien » ?',
      ar: 'كيف نجيب عن قول: القرآن يكفي ولا حاجة إلى الحديث؟',
      en: 'How should one answer: "The Qur\'an is enough, the hadiths add nothing to it"?',
    },
    options: [
      { id: 'a', text: { fr: 'Les hadiths contredisent le Coran', ar: 'الأحاديث تخالف القرآن', en: 'The hadiths contradict the Qur\'an' } },
      { id: 'b', text: { fr: 'La Sunna authentique explique le Coran : le seuil du vol, par exemple, est précisé par la Sunna', ar: 'السنة الصحيحة تبيِّن القرآن، ومن ذلك بيان حدِّ السرقة', en: 'The authentic Sunnah explains the Qur\'an: the threshold for theft, for example, is specified by the Sunnah' } },
      { id: 'c', text: { fr: 'Le Coran peut être contredit', ar: 'يمكن مخالفة القرآن', en: 'The Qur\'an can be contradicted' } },
      { id: 'd', text: { fr: 'Il n\'y a aucune règle', ar: 'لا قاعدة', en: 'There is no rule' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Allah dit : ﴿ Et vers toi, Nous avons fait descendre le Coran, pour que tu exposes clairement aux gens ce qu\'on a fait descendre pour eux ﴾ (An-Nahl : 44). Le verset dit : ﴿ Le voleur et la voleuse, à tous deux coupez la main ﴾ (Al-Ma\'idah : 38), et la Sunna précise : « La main est coupée pour un quart de dinar et plus » (al-Bukhari 6789).',
      ar: 'قال تعالى: ﴿وَأَنْزَلْنَا إِلَيْكَ الذِّكْرَ لِتُبَيِّنَ لِلنَّاسِ مَا نُزِّلَ إِلَيْهِمْ﴾ [النحل: 44]. وفي القرآن: ﴿وَالسَّارِقُ وَالسَّارِقَةُ فَاقْطَعُوا أَيْدِيَهُمَا﴾ [المائدة: 38]، وبيَّنت السنة: « تُقْطَعُ الْيَدُ فِي رُبُعِ دِينَارٍ فَصَاعِدًا » [البخاري 6789].',
      en: 'Allah says: ﴿ And We revealed to you the message that you may make clear to the people what was sent down to them ﴾ (An-Nahl: 44). The verse says: ﴿ [As for] the thief, the male and the female, amputate their hands ﴾ (Al-Ma\'idah: 38), and the Sunnah specifies: "The hand is cut off for a quarter of a dinar and upwards" (al-Bukhari 6789).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'critique-moderne',
  },
];

// ============================================
// Assemblage de l'examen complet (60 questions)
// ============================================

const allQuestions: ExamQuestion[] = [
  ...definitionsQuestions, // 4 questions
  ...classificationQuestions, // 5 questions
  ...isnadQuestions, // 4 questions
  ...recueilsQuestions, // 4 questions
  ...savantsQuestions, // 3 questions
  ...critiqueQuestions, // 3 questions
  ...hadithsCelebresQuestions, // 8 questions
  ...typesFaiblessesQuestions, // 6 questions
  ...savantsDetaillesQuestions, // 5 questions
  ...methodologieQuestions, // 4 questions
  ...ilmRijalQuestions, // 4 questions
  ...fabricationQuestions, // 3 questions
  ...recueilsSecondairesQuestions, // 3 questions
  ...femmesModerneQuestions, // 4 questions
];

export const examHadithFinal: ExamConfig = {
  id: 'exam-hadith-final',
  type: 'course',
  level: 'intermediate',
  title: {
    fr: 'Examen Complet - Sciences du Hadith',
    ar: 'الامتحان الشامل - علوم الحديث',
    en: 'Complete Exam - Hadith Sciences',
  },
  description: {
    fr: 'Examen de 40 questions sélectionnées aléatoirement parmi une banque de 60 questions. Couvre Mustalah al-Hadith, hadiths célèbres, types de faiblesses, savants, méthodologie, \'Ilm ar-Rijal et critique moderne.',
    ar: 'امتحان من 40 سؤالاً يتم اختيارها عشوائياً من بنك يضم 60 سؤالاً. يغطي مصطلح الحديث والأحاديث المشهورة وأنواع الضعف والعلماء والمنهجية وعلم الرجال والنقد الحديث.',
    en: 'Exam with 40 questions randomly selected from a pool of 60. Covers Mustalah al-Hadith, famous hadiths, types of weaknesses, scholars, methodology, \'Ilm ar-Rijal and modern critique.',
  },
  instructions: {
    fr: 'Vous avez 60 minutes pour répondre à 40 questions. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir.',
    ar: 'لديك 60 دقيقة للإجابة على 40 سؤالاً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح.',
    en: 'You have 60 minutes to answer 40 questions. Each question has one correct answer. A score of 70% is required to pass.',
  },
  courseSlug: 'hadith',
  questionPool: allQuestions,
  questionsPerExam: 40,
  categoryConfig: [
    { category: 'definitions', count: 3 },
    { category: 'classification', count: 4 },
    { category: 'isnad', count: 3 },
    { category: 'recueils', count: 3 },
    { category: 'savants', count: 2 },
    { category: 'critique', count: 2 },
    { category: 'hadiths-celebres', count: 6 },
    { category: 'femmes-savantes', count: 2 },
    { category: 'critique-moderne', count: 1 },
    // Phase 4 categories
    { category: 'types-faiblesses', count: 4 },
    { category: 'savants-detailles', count: 3 },
    { category: 'methodologie', count: 3 },
    { category: 'ilm-rijal', count: 2 },
    { category: 'fabrication', count: 1 },
    { category: 'recueils-secondaires', count: 1 },
  ],
  questions: [],
  duration: 60,
  passingScore: 70,
  maxAttempts: 5,
  shuffleQuestions: true,
  shuffleOptions: true,
  showAnswersAfter: 'complete',
  hasCertificate: true,
  certificateName: {
    fr: 'Certificat de réussite - Mustalah al-Hadith',
    ar: 'شهادة النجاح - مصطلح الحديث',
    en: 'Certificate of Achievement - Hadith Terminology',
  },
  createdAt: '2026-02-01',
};

export default examHadithFinal;
