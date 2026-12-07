/**
 * Quiz Sciences du Hadith (Mustalah al-Hadith)
 *
 * Réécrit le 7 décembre 2026 sur le cours mustalah-hadith vérifié : chaque
 * explication cite sa preuve (Coran, hadith numéroté du corpus, ou ouvrage
 * nommé : Muqaddima d'Ibn as-Salah, Nukhba et Nuzha d'Ibn Hajar, Taqrib,
 * introduction du Sahih de Muslim). Rattaché au cours mustalah-hadith.
 *
 * Niveau : Débutant à Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'hadith-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith ?',
      ar: 'ما هو الحديث؟',
      en: 'What is a hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un verset du Coran', ar: 'آية من القرآن', en: 'A verse from the Qur\'an' } },
      { id: 'b', text: { fr: 'Ce qui est attribué au Prophète ﷺ : parole, acte ou approbation', ar: 'ما أُضيف إلى النبي ﷺ من قول أو فعل أو تقرير', en: 'What is attributed to the Prophet ﷺ: a saying, an action or an approval' } },
      { id: 'c', text: { fr: 'Un poème arabe ancien', ar: 'شعر عربي قديم', en: 'An ancient Arabic poem' } },
      { id: 'd', text: { fr: 'Une loi islamique', ar: 'قانون إسلامي', en: 'An Islamic law' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Hajar (Nukhbat al-Fikar) : l\'isnad aboutit au Prophète ﷺ, « à sa parole, son acte ou son approbation ». Les recueils rapportent aussi sa description, comme al-Bukhari 3549 : « Le Messager d\'Allah ﷺ était le plus beau des hommes de visage et le mieux fait ».',
      ar: 'قال ابن حجر في نخبة الفكر: ثم الإسناد إما أن ينتهي إلى النبي ﷺ تصريحًا أو حكمًا: من قوله أو فعله أو تقريره. وتروي كتب الحديث صفته كذلك، كقول البراء: « كَانَ رَسُولُ اللَّهِ ﷺ أَحْسَنَ النَّاسِ وَجْهًا وَأَحْسَنَهُ خَلْقًا » [البخاري 3549].',
      en: 'Ibn Hajar (Nukhbat al-Fikar): the isnad ends at the Prophet ﷺ, "at his saying, his action or his approval". The collections also report his description, as in al-Bukhari 3549: "The Messenger of Allah ﷺ was the most handsome of people in face and the best in form".',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '001-introduction',
    },
    points: 10,
    tags: ['hadith', 'definition', 'sunna'],
  },
  {
    id: 'hadith-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quelles sont les deux parties d\'un hadith ?',
      ar: 'ما جزءا الحديث؟',
      en: 'What are the two parts of a hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Introduction et conclusion', ar: 'مقدمة وخاتمة', en: 'Introduction and conclusion' } },
      { id: 'b', text: { fr: 'L\'isnad (la chaîne) et le matn (le texte)', ar: 'الإسناد (السلسلة) والمتن (النص)', en: 'The isnad (the chain) and the matn (the text)' } },
      { id: 'c', text: { fr: 'Question et réponse', ar: 'سؤال وجواب', en: 'Question and answer' } },
      { id: 'd', text: { fr: 'Titre et contenu', ar: 'عنوان ومحتوى', en: 'Title and content' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Hajar (Nuzhat an-Nazar) : « L\'isnad, c\'est le chemin qui mène au texte » ; « le matn, ce sont les paroles auxquelles aboutit l\'isnad ».',
      ar: 'قال ابن حجر في نزهة النظر: الإسناد: وهو الطريق الموصلة إلى المتن. والمتن: هو غاية ما ينتهي إليه الإسناد من الكلام.',
      en: 'Ibn Hajar (Nuzhat an-Nazar): "The isnad is the path that leads to the text"; "the matn is the words at which the isnad ends".',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '001-introduction',
    },
    points: 10,
    tags: ['hadith', 'isnad', 'matn'],
  },
  {
    id: 'hadith-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quel est le recueil de hadiths le plus authentique selon Ibn as-Salah ?',
      ar: 'ما أصح كتب الحديث عند ابن الصلاح؟',
      en: 'Which hadith collection is the most authentic according to Ibn as-Salah?',
    },
    options: [
      { id: 'a', text: { fr: 'Les Sunan d\'Abu Dawud', ar: 'سنن أبي داود', en: 'Sunan Abi Dawud' } },
      { id: 'b', text: { fr: 'Le Sahih d\'al-Bukhari', ar: 'صحيح البخاري', en: 'Sahih al-Bukhari' } },
      { id: 'c', text: { fr: 'Le Muwatta\' de Malik', ar: 'موطأ مالك', en: 'Malik\'s Muwatta\'' } },
      { id: 'd', text: { fr: 'Le Musnad d\'Ahmad', ar: 'مسند أحمد', en: 'Ahmad\'s Musnad' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn as-Salah : les deux Sahih sont « les plus authentiques des livres après le Livre d\'Allah », puis : « Le livre d\'al-Bukhari est le plus authentique des deux et le plus riche en enseignements. » Il compte 7 275 hadiths, répétitions comprises.',
      ar: 'قال ابن الصلاح: وكتاباهما أصح الكتب بعد كتاب الله العزيز، ثم قال: ثم إن كتاب البخاري أصح الكتابين صحيحًا، وأكثرهما فوائد. وجملة ما فيه سبعة آلاف ومائتان وخمسة وسبعون حديثًا بالمكرر.',
      en: 'Ibn as-Salah: the two Sahihs are "the most authentic books after the Book of Allah", then: "The book of al-Bukhari is the more authentic of the two and the richer in benefits." It contains 7,275 hadiths, repetitions included.',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '004-recueils',
    },
    points: 10,
    tags: ['hadith', 'bukhari', 'sahih'],
  },
  {
    id: 'hadith-q004',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Certains savants ont été indulgents pour rapporter un hadith da\'if (faible) dans les mérites des œuvres (fada\'il al-a\'mal).',
      ar: 'تساهل بعض العلماء في رواية الحديث الضعيف في فضائل الأعمال.',
      en: 'Some scholars were lenient in narrating a da\'if (weak) hadith about the merits of deeds (fada\'il al-a\'mal).',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. Ibn as-Salah : « Il est permis, chez les gens du hadith et d\'autres, d\'être indulgent sur les isnads et de rapporter les hadiths faibles autres que le fabriqué… en dehors des attributs d\'Allah et des règles de la Loi », comme les exhortations et les mérites des œuvres ; on dit alors « il est rapporté », jamais « le Prophète ﷺ a dit ». Sur ce site, nous nous en tenons au sahih et au hasan.',
      ar: 'صحيح. قال ابن الصلاح: يجوز عند أهل الحديث وغيرهم التساهل في الأسانيد ورواية ما سوى الموضوع من أنواع الأحاديث الضعيفة… فيما سوى صفات الله تعالى وأحكام الشريعة، كالمواعظ وفضائل الأعمال، ويقال فيه: رُوي، لا: قال رسول الله ﷺ. ونحن في هذا الموقع نكتفي بالصحيح والحسن.',
      en: 'True. Ibn as-Salah: "It is permitted, among the people of hadith and others, to be lenient regarding chains and to narrate the weak hadiths other than the fabricated… outside the attributes of Allah and the rulings of the Shari\'ah", such as exhortations and the merits of deeds; one then says "it is narrated", never "the Prophet ﷺ said". On this site, we keep to the sahih and the hasan.',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '002-classification',
    },
    points: 10,
    tags: ['hadith', 'daif', 'fadail'],
  },
  {
    id: 'hadith-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Combien y a-t-il de recueils dans les « six livres » (al-Kutub as-Sitta) ?',
      ar: 'كم عدد الكتب الستة؟',
      en: 'How many collections are in the "six books" (al-Kutub as-Sitta)?',
    },
    options: [
      { id: 'a', text: { fr: '4', ar: '4', en: '4' } },
      { id: 'b', text: { fr: '5', ar: '5', en: '5' } },
      { id: 'c', text: { fr: '6', ar: '6', en: '6' } },
      { id: 'd', text: { fr: '9', ar: '9', en: '9' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Les deux Sahih (al-Bukhari, m. 256 H ; Muslim, m. 261 H) et les quatre Sunan (Abu Dawud, m. 275 ; at-Tirmidhi, m. 279 ; an-Nasa\'i, m. 303 ; Ibn Majah, m. 273), d\'après les dates du Taqrib at-Tahdhib.',
      ar: 'الصحيحان (البخاري ت 256 هـ، ومسلم ت 261 هـ) والسنن الأربع (أبو داود ت 275، والترمذي ت 279، والنسائي ت 303، وابن ماجه ت 273)، والوفيات من تقريب التهذيب.',
      en: 'The two Sahihs (al-Bukhari, d. 256 AH; Muslim, d. 261 AH) and the four Sunan (Abu Dawud, d. 275; at-Tirmidhi, d. 279; an-Nasa\'i, d. 303; Ibn Majah, d. 273), with the dates of Taqrib at-Tahdhib.',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '004-recueils',
    },
    points: 10,
    tags: ['hadith', 'sitta', 'collections'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'hadith-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith mutawatir ?',
      ar: 'ما الحديث المتواتر؟',
      en: 'What is a mutawatir hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith rapporté par un seul transmetteur', ar: 'حديث رواه راوٍ واحد', en: 'A hadith reported by a single transmitter' } },
      { id: 'b', text: { fr: 'Un hadith rapporté par des voies sans nombre déterminé, qui donne une connaissance certaine', ar: 'حديث له طرق بلا عدد معين، يفيد العلم اليقيني', en: 'A hadith reported through routes without a fixed number, which gives certain knowledge' } },
      { id: 'c', text: { fr: 'Un hadith fabriqué', ar: 'حديث موضوع', en: 'A fabricated hadith' } },
      { id: 'd', text: { fr: 'Un hadith à la chaîne brisée', ar: 'حديث منقطع السند', en: 'A hadith with a broken chain' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : le récit qui a « des voies sans nombre déterminé » est « le mutawatir, qui donne une connaissance certaine à ses conditions ». Exemple d\'Ibn as-Salah : « Celui qui ment sur moi délibérément, qu\'il prenne place en Enfer » (al-Bukhari 110).',
      ar: 'قال ابن حجر في النخبة: الخبر إما أن يكون له طرق بلا عدد معين… فالأول: المتواتر المفيد للعلم اليقيني بشروطه. ومثَّل له ابن الصلاح بحديث « مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ » [البخاري 110].',
      en: 'Ibn Hajar (Nukhba): the report with "routes without a fixed number" is "the mutawatir, which gives certain knowledge under its conditions". Ibn as-Salah\'s example: "Whoever lies about me deliberately, let him take his seat in the Fire" (al-Bukhari 110).',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '003-isnad',
    },
    points: 15,
    tags: ['hadith', 'mutawatir', 'classification'],
  },
  {
    id: 'hadith-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith ahad ?',
      ar: 'ما حديث الآحاد؟',
      en: 'What is an ahad hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith qui n\'atteint pas le rang du mutawatir', ar: 'ما لم يبلغ حد التواتر', en: 'A hadith that does not reach the level of the mutawatir' } },
      { id: 'b', text: { fr: 'Un hadith rapporté par un seul Compagnon', ar: 'حديث رواه صحابي واحد', en: 'A hadith reported by a single Companion' } },
      { id: 'c', text: { fr: 'Un hadith fabriqué', ar: 'حديث موضوع', en: 'A fabricated hadith' } },
      { id: 'd', text: { fr: 'Un verset du Coran', ar: 'آية من القرآن', en: 'A verse of the Qur\'an' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : mashhur (plus de deux voies), \'aziz (deux), gharib (une) ; « Tous, sauf le premier (le mutawatir), sont des ahad. » On y trouve l\'accepté et le rejeté, selon l\'état de leurs transmetteurs.',
      ar: 'قال ابن حجر في النخبة: والثاني: المشهور، والثالث: العزيز، والرابع: الغريب، وكلها سوى الأول آحاد، وفيها المقبول والمردود لتوقف الاستدلال بها على البحث عن أحوال رواتها.',
      en: 'Ibn Hajar (Nukhba): mashhur (more than two routes), \'aziz (two), gharib (one); "All of them, except the first (the mutawatir), are ahad." Among them are the accepted and the rejected, depending on the state of their transmitters.',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '003-isnad',
    },
    points: 15,
    tags: ['hadith', 'ahad', 'classification'],
  },
  {
    id: 'hadith-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelles sont les cinq conditions du hadith sahih (authentique) ?',
      ar: 'ما شروط الحديث الصحيح الخمسة؟',
      en: 'What are the five conditions of a sahih (authentic) hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Chaîne continue, transmetteurs probes et précis, sans anomalie ni défaut caché', ar: 'اتصال السند، وعدالة الرواة وضبطهم، وعدم الشذوذ والعلة', en: 'A connected chain, upright and precise transmitters, no anomaly and no hidden defect' } },
      { id: 'b', text: { fr: 'Écrit par un Compagnon', ar: 'كتبه صحابي', en: 'Written by a Companion' } },
      { id: 'c', text: { fr: 'Mentionné dans le Coran', ar: 'مذكور في القرآن', en: 'Mentioned in the Qur\'an' } },
      { id: 'd', text: { fr: 'Rapporté par al-Bukhari seulement', ar: 'رواه البخاري وحده', en: 'Reported by al-Bukhari only' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Définition d\'Ibn as-Salah : « le hadith musnad dont l\'isnad est continu, par la transmission d\'un homme probe et précis, d\'après un homme probe et précis, jusqu\'à son terme, et qui n\'est ni anormal (shadhdh) ni défectueux (mu\'allal) ».',
      ar: 'قال ابن الصلاح: أما الحديث الصحيح: فهو الحديث المسند الذي يتصل إسناده بنقل العدل الضابط عن العدل الضابط إلى منتهاه، ولا يكون شاذًّا، ولا معلَّلًا.',
      en: 'Ibn as-Salah\'s definition: "the musnad hadith whose isnad is connected, through the transmission of an upright and precise person from an upright and precise person, up to its end, and which is neither anomalous (shadhdh) nor defective (mu\'allal)".',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '002-classification',
    },
    points: 15,
    tags: ['hadith', 'sahih', 'conditions'],
  },
  {
    id: 'hadith-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith hasan ?',
      ar: 'ما الحديث الحسن؟',
      en: 'What is a hasan hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith avec un défaut grave', ar: 'حديث فيه علة قادحة', en: 'A hadith with a serious defect' } },
      { id: 'b', text: { fr: 'Un hadith qui remplit les conditions du sahih, mais dont un transmetteur est d\'une précision moindre', ar: 'حديث استوفى شروط الصحيح إلا أن في رواته من خفَّ ضبطه', en: 'A hadith that meets the conditions of the sahih, but one of whose transmitters is of lighter precision' } },
      { id: 'c', text: { fr: 'Un hadith fabriqué', ar: 'حديث موضوع', en: 'A fabricated hadith' } },
      { id: 'd', text: { fr: 'Un verset du Coran', ar: 'آية من القرآن', en: 'A verse of the Qur\'an' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : « Si la précision est moindre : c\'est le hasan par lui-même ; et, par la multiplicité de ses voies, il devient sahih. » Al-Khattabi, cité par Ibn as-Salah : c\'est le hadith « que la plupart des savants acceptent et que l\'ensemble des juristes utilisent ».',
      ar: 'قال ابن حجر في النخبة: فإن خفَّ الضبط: فالحسن لذاته، وبكثرة طرقه يُصحَّح. وقال الخطابي فيما نقله ابن الصلاح: وهو الذي يقبله أكثر العلماء، ويستعمله عامة الفقهاء.',
      en: 'Ibn Hajar (Nukhba): "If the precision is lighter: it is the hasan in itself; and, through the multiplicity of its routes, it becomes sahih." Al-Khattabi, quoted by Ibn as-Salah: it is the hadith "that most scholars accept and the jurists generally use".',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '002-classification',
    },
    points: 15,
    tags: ['hadith', 'hasan', 'classification'],
  },
  {
    id: 'hadith-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith mursal ?',
      ar: 'ما الحديث المرسل؟',
      en: 'What is a mursal hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith où un Successeur dit « Le Prophète ﷺ a dit » sans nommer le Compagnon', ar: 'أن يقول التابعي: قال رسول الله ﷺ، دون ذكر الصحابي', en: 'A hadith in which a Successor says "The Prophet ﷺ said" without naming the Companion' } },
      { id: 'b', text: { fr: 'Un hadith très authentique', ar: 'حديث صحيح جدًّا', en: 'A very authentic hadith' } },
      { id: 'c', text: { fr: 'Un hadith envoyé par écrit', ar: 'حديث أُرسل كتابة', en: 'A hadith sent in writing' } },
      { id: 'd', text: { fr: 'Un hadith long', ar: 'حديث طويل', en: 'A long hadith' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nukhba) : la chute « à la fin de la chaîne, après le Successeur » donne le mursal. Muslim, dans l\'introduction de son Sahih : « Le mursal, selon notre principe et celui des savants des récits, n\'est pas une preuve. »',
      ar: 'قال ابن حجر في النخبة: أو من آخره بعد التابعي… والثاني: هو المرسل. وقال مسلم في مقدمة صحيحه: والمرسل من الروايات في أصل قولنا وقول أهل العلم بالأخبار ليس بحجة.',
      en: 'Ibn Hajar (Nukhba): a gap "at the end of the chain, after the Successor" gives the mursal. Muslim, in the introduction to his Sahih: "The mursal, according to our principle and that of the scholars of reports, is not evidence."',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '003-isnad',
    },
    points: 15,
    tags: ['hadith', 'mursal', 'defects'],
  },
  {
    id: 'hadith-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qui a compilé le Sahih de Muslim ?',
      ar: 'من صنَّف صحيح مسلم؟',
      en: 'Who compiled Sahih Muslim?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'imam al-Bukhari', ar: 'الإمام البخاري', en: 'Imam al-Bukhari' } },
      { id: 'b', text: { fr: 'L\'imam Muslim ibn al-Hajjaj', ar: 'الإمام مسلم بن الحجاج', en: 'Imam Muslim ibn al-Hajjaj' } },
      { id: 'c', text: { fr: 'L\'imam Abu Dawud', ar: 'الإمام أبو داود', en: 'Imam Abu Dawud' } },
      { id: 'd', text: { fr: 'L\'imam Ahmad', ar: 'الإمام أحمد', en: 'Imam Ahmad' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Hajar (Taqrib) : « Muslim ibn al-Hajjaj ibn Muslim al-Qushayri an-Naysaburi, fiable, mémorisateur, imam… il mourut en l\'an 61, à cinquante-sept ans. » Ibn as-Salah : il « a pris d\'al-Bukhari et profité de lui », et son livre vient après celui d\'al-Bukhari en authenticité.',
      ar: 'قال ابن حجر في تقريب التهذيب: مسلم بن الحجاج بن مسلم القشيري النيسابوري، ثقة حافظ إمام مصنف عالم بالفقه، مات سنة إحدى وستين وله سبع وخمسون سنة. وقال ابن الصلاح: ومسلم مع أنه أخذ عن البخاري واستفاد منه يشاركه في أكثر شيوخه.',
      en: 'Ibn Hajar (Taqrib): "Muslim ibn al-Hajjaj ibn Muslim al-Qushayri an-Naysaburi, reliable, a hafiz, an imam… he died in the year 61, aged fifty-seven." Ibn as-Salah: he "took from al-Bukhari and benefited from him", and his book comes after al-Bukhari\'s in authenticity.',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '004-recueils',
    },
    points: 15,
    tags: ['hadith', 'muslim', 'collections'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'hadith-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith mawdu\' (موضوع) ?',
      ar: 'ما الحديث الموضوع؟',
      en: 'What is a mawdu\' (موضوع) hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Un hadith authentique', ar: 'حديث صحيح', en: 'An authentic hadith' } },
      { id: 'b', text: { fr: 'Un hadith inventé et faussement attribué au Prophète ﷺ', ar: 'حديث مختلق منسوب كذبًا إلى النبي ﷺ', en: 'A hadith invented and falsely attributed to the Prophet ﷺ' } },
      { id: 'c', text: { fr: 'Un hadith sur un sujet particulier', ar: 'حديث في موضوع معيَّن', en: 'A hadith on a particular subject' } },
      { id: 'd', text: { fr: 'Un hadith placé dans un livre', ar: 'حديث موضوع في كتاب', en: 'A hadith placed in a book' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn as-Salah : « Le hadith fabriqué est le pire des hadiths faibles ; il n\'est permis à personne qui connaît son état de le rapporter… sans dire en même temps qu\'il est fabriqué. » On le reconnaît « à l\'aveu de celui qui l\'a fabriqué » ou à un indice dans le transmetteur ou dans le texte.',
      ar: 'قال ابن الصلاح: اعلم أن الحديث الموضوع شر الأحاديث الضعيفة، ولا تحل روايته لأحد علم حاله في أي معنى كان إلا مقرونًا ببيان وضعه. وإنما يُعرف بإقرار واضعه أو ما يتنزل منزلة إقراره، أو بقرينة في حال الراوي أو المروي.',
      en: 'Ibn as-Salah: "The fabricated hadith is the worst of the weak hadiths; it is not permitted for anyone who knows its status to narrate it… without stating at the same time that it is fabricated." It is recognised "by the admission of its fabricator" or by an indication in the transmitter or in the text.',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '006-mawdu',
    },
    points: 20,
    tags: ['hadith', 'mawdu', 'fabricated'],
  },
  {
    id: 'hadith-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Qu\'est-ce que le jarh wa ta\'dil (الجرح والتعديل) ?',
      ar: 'ما الجرح والتعديل؟',
      en: 'What is jarh wa ta\'dil (الجرح والتعديل)?',
    },
    options: [
      { id: 'a', text: { fr: 'La science de la récitation coranique', ar: 'علم التجويد', en: 'The science of Qur\'anic recitation' } },
      { id: 'b', text: { fr: 'La science qui juge les transmetteurs : fiables ou faibles', ar: 'علم الحكم على الرواة توثيقًا وتضعيفًا', en: 'The science of judging transmitters: reliable or weak' } },
      { id: 'c', text: { fr: 'L\'étude du fiqh', ar: 'دراسة الفقه', en: 'The study of fiqh' } },
      { id: 'd', text: { fr: 'La médecine islamique', ar: 'الطب الإسلامي', en: 'Islamic medicine' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Sirin : « Quand la discorde est survenue, ils ont dit : Nommez-nous vos hommes ! » (introduction du Sahih de Muslim). Ibn Hajar range les jugements en douze rangs dans le Taqrib at-Tahdhib, de l\'éloge renforcé (« thiqa thiqa ») jusqu\'au menteur (« kadhdhab »).',
      ar: 'قال محمد بن سيرين: فلما وقعت الفتنة قالوا: سمُّوا لنا رجالكم (مقدمة صحيح مسلم). ورتَّب ابن حجر ألفاظ الحكم على الرواة في اثنتي عشرة مرتبة في تقريب التهذيب، من ثقة ثقة إلى كذاب.',
      en: 'Ibn Sirin: "When the fitna occurred, they said: Name your men to us!" (introduction to Sahih Muslim). Ibn Hajar arranges the verdicts in twelve ranks in Taqrib at-Tahdhib, from emphasised praise ("thiqa thiqa") to the liar ("kadhdhab").',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '002-classification',
    },
    points: 20,
    tags: ['hadith', 'jarh', 'tadil'],
  },
  {
    id: 'hadith-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelle est la différence entre hadith qudsi et hadith nabawi ?',
      ar: 'ما الفرق بين الحديث القدسي والحديث النبوي؟',
      en: 'What is the difference between a hadith qudsi and a hadith nabawi?',
    },
    options: [
      { id: 'a', text: { fr: 'Qudsi : ce que le Prophète ﷺ rapporte de son Seigneur ; nabawi : ses propres paroles', ar: 'القدسي: ما يرويه النبي ﷺ عن ربه، والنبوي: كلامه ﷺ', en: 'Qudsi: what the Prophet ﷺ narrates from his Lord; nabawi: his own words' } },
      { id: 'b', text: { fr: 'Ils sont identiques', ar: 'هما سواء', en: 'They are identical' } },
      { id: 'c', text: { fr: 'Le qudsi fait partie du Coran', ar: 'القدسي من القرآن', en: 'The qudsi is part of the Qur\'an' } },
      { id: 'd', text: { fr: 'Le nabawi est toujours plus authentique', ar: 'النبوي أصح دائمًا', en: 'The nabawi is always more authentic' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Exemple de hadith qudsi : « D\'après le Prophète ﷺ, dans ce qu\'il rapporte d\'Allah : Ô Mes serviteurs, Je Me suis interdit l\'injustice » (Muslim 2577). Chaque hadith qudsi se juge par son isnad, comme tous les hadiths.',
      ar: 'مثال الحديث القدسي: عن النبي ﷺ فيما روى عن الله تبارك وتعالى أنه قال: « يَا عِبَادِي إِنِّي حَرَّمْتُ الظُّلْمَ عَلَى نَفْسِي » [مسلم 2577]. ويُحكم على كل حديث قدسي بإسناده كسائر الأحاديث.',
      en: 'Example of a hadith qudsi: "From the Prophet ﷺ, in what he narrated from Allah: O My servants, I have forbidden injustice for Myself" (Muslim 2577). Each hadith qudsi is judged by its isnad, like all hadiths.',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '001-introduction',
    },
    points: 20,
    tags: ['hadith', 'qudsi', 'nabawi'],
  },
  {
    id: 'hadith-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Le hadith « Les actes ne valent que par les intentions » n\'a été transmis que par \'Umar, puis par un seul transmetteur à chaque étage jusqu\'à Yahya ibn Sa\'id. Que peut-on en conclure ?',
      ar: 'حديث « إنما الأعمال بالنيات » تفرد به عمر، ثم راوٍ واحد في كل طبقة إلى يحيى بن سعيد. فما حكمه؟',
      en: 'The hadith "Actions are only by intentions" was transmitted only by \'Umar, then by a single transmitter at each level up to Yahya ibn Sa\'id. What can be concluded?',
    },
    options: [
      { id: 'a', text: { fr: 'C\'est un gharib, et il est pourtant au plus haut degré d\'authenticité', ar: 'هو غريب، وهو مع ذلك في أعلى الصحة', en: 'It is a gharib, and yet it is at the highest level of authenticity' } },
      { id: 'b', text: { fr: 'Il est faible, car rapporté par une seule voie', ar: 'ضعيف لأنه من طريق واحد', en: 'It is weak, because it has only one route' } },
      { id: 'c', text: { fr: 'Il est mutawatir', ar: 'هو متواتر', en: 'It is mutawatir' } },
      { id: 'd', text: { fr: 'Il est fabriqué', ar: 'هو موضوع', en: 'It is fabricated' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Hajar (Nuzhat an-Nazar) rapporte que ce hadith a été transmis par \'Umar seul, puis par \'Alqama seul, puis par Muhammad ibn Ibrahim seul, puis par Yahya ibn Sa\'id seul. Il ouvre le Sahih d\'al-Bukhari (al-Bukhari 1) : l\'authenticité n\'exige pas plusieurs voies, et Ibn Hajar précise dans la Nukhba que le \'aziz (deux voies) « n\'est pas une condition du sahih ».',
      ar: 'ذكر ابن حجر في نزهة النظر أنه تفرد به عمر، ثم علقمة عن عمر، ثم محمد بن إبراهيم عن علقمة، ثم يحيى بن سعيد عن محمد. وهو أول حديث في صحيح البخاري [البخاري 1]: فالصحة لا يُشترط فيها تعدد الطرق، وقال ابن حجر في النخبة عن العزيز: وليس شرطًا للصحيح خلافًا لمن زعمه.',
      en: 'Ibn Hajar (Nuzhat an-Nazar) reports that this hadith was transmitted by \'Umar alone, then \'Alqama alone, then Muhammad ibn Ibrahim alone, then Yahya ibn Sa\'id alone. It opens Sahih al-Bukhari (al-Bukhari 1): authenticity does not require several routes, and Ibn Hajar states in the Nukhba that the \'aziz (two routes) "is not a condition of the sahih".',
    },
    reference: {
      courseSlug: 'mustalah-hadith',
      lessonId: '003-isnad',
    },
    points: 20,
    tags: ['hadith', 'isnad', 'gharib'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizHadithSciences: Quiz = {
  id: 'quiz-hadith-sciences',
  type: 'module',
  courseSlug: 'mustalah-hadith',
  title: {
    fr: 'Quiz : Sciences du Hadith',
    ar: 'اختبار: علوم الحديث',
    en: 'Quiz: Hadith Sciences',
  },
  description: {
    fr: 'Testez vos connaissances sur la terminologie, la classification et la critique des hadiths.',
    ar: 'اختبر معلوماتك عن مصطلح الحديث وتصنيفه ونقده.',
    en: 'Test your knowledge of hadith terminology, classification, and criticism.',
  },
  instructions: {
    fr: 'Comprenez les fondements de la science qui protège la Sunna du Prophète ﷺ.',
    ar: 'افهم أسس العلم الذي يحفظ سنة النبي ﷺ.',
    en: 'Understand the foundations of the science that protects the Prophet\'s ﷺ Sunnah.',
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
  updatedAt: '2026-12-07',
};

export default quizHadithSciences;
