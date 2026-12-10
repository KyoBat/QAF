/**
 * Quiz Fiqh - Prières Spéciales
 *
 * Ce quiz porte sur les neuf leçons du cours vérifié (bases-fiqh-salawat-khassa,
 * leçons 019 à 027) : prière du voyageur et du malade, vendredi, deux fêtes,
 * prière funéraire, éclipse, demande de pluie, prosternations de récitation et
 * de gratitude, rattrapage des prières manquées. Chaque explication cite sa
 * preuve : Coran, hadith authentique numéroté ou Al-Muwaṭṭa' de Mālik ; les
 * réponses suivent la position malikite des leçons (al-Mudawwana, ar-Risāla,
 * al-Kāfī, al-Istidhkār).
 *
 * Niveau : Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'salawat-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'En voyage, quelles prières le voyageur raccourcit-il ?',
      ar: 'ما الصلوات التي يقصرها المسافر؟',
      en: 'Which prayers does the traveller shorten?',
    },
    options: [
      { id: 'a', text: { fr: 'Toutes les prières, y compris le Fajr', ar: 'كل الصلوات حتى الفجر', en: 'All prayers, including Fajr' } },
      { id: 'b', text: { fr: 'Seulement le Maghrib', ar: 'المغرب وحدها', en: 'Only Maghrib' } },
      { id: 'c', text: { fr: 'Les prières de quatre rak\'at, ramenées à deux ; le Fajr et le Maghrib ne changent pas', ar: 'الرباعية تصير ركعتين، ولا يتغير الفجر ولا المغرب', en: 'The four-rak\'a prayers, brought down to two; Fajr and Maghrib do not change' } },
      { id: 'd', text: { fr: 'Aucune : il les regroupe seulement', ar: 'لا شيء، وإنما يجمع', en: 'None: he only combines them' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '\'Ā\'isha : « La prière fut prescrite deux rak\'at par deux rak\'at, en résidence et en voyage ; la prière du voyage fut maintenue et celle de la résidence augmentée » (Muslim 685 ; al-Bukhārī 350).',
      ar: 'قالت عائشة: « فُرِضَتِ الصَّلاَةُ رَكْعَتَيْنِ رَكْعَتَيْنِ فِي الْحَضَرِ وَالسَّفَرِ فَأُقِرَّتْ صَلاَةُ السَّفَرِ وَزِيدَ فِي صَلاَةِ الْحَضَرِ » (مسلم 685؛ البخاري 350).',
      en: '\'Ā\'isha: "Prayer was prescribed as two rak\'as and two rak\'as, at home and on journeys; the travel prayer was kept and the resident\'s prayer was increased" (Muslim 685; al-Bukhārī 350).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-019',
    },
    points: 10,
    tags: ['salat', 'voyage', 'qasr'],
  },
  {
    id: 'salawat-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: '\'Imrān ibn Ḥuṣayn, malade, demanda comment prier. Que lui répondit le Prophète ﷺ ?',
      ar: 'سأل عمران بن حصين، وكان مريضا، عن الصلاة. فبم أجابه النبي ﷺ؟',
      en: '\'Imrān ibn Ḥuṣayn, who was ill, asked how to pray. What did the Prophet ﷺ answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Prie debout ; si tu ne peux pas, assis ; si tu ne peux pas, sur le côté »', ar: 'صل قائما، فإن لم تستطع فقاعدا، فإن لم تستطع فعلى جنب', en: '"Pray standing; if you cannot, sitting; if you cannot, on your side"' } },
      { id: 'b', text: { fr: '« Reporte tes prières jusqu\'à ta guérison »', ar: 'أخّر صلاتك حتى تشفى', en: '"Postpone your prayers until you recover"' } },
      { id: 'c', text: { fr: '« Le malade est dispensé de prière »', ar: 'المريض لا صلاة عليه', en: '"The sick person is exempt from prayer"' } },
      { id: 'd', text: { fr: '« Prie assis seulement s\'il fait froid »', ar: 'صل قاعدا إن اشتد البرد فقط', en: '"Pray sitting only if it is cold"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Prie debout ; si tu ne peux pas, assis ; si tu ne peux pas, sur le côté » (al-Bukhārī 1117). La maladie ne fait pas tomber la prière : chacun prie selon sa capacité.',
      ar: 'قال النبي ﷺ: « صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا، فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ » (البخاري 1117).',
      en: '"Pray standing; if you cannot, then sitting; if you cannot, then on your side" (al-Bukhārī 1117). Illness does not remove the prayer: each prays according to his ability.',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-020',
    },
    points: 10,
    tags: ['salat', 'malade'],
  },
  {
    id: 'salawat-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Pendant le prêche du vendredi, dire « Tais-toi » à son voisin qui parle est une bonne action.',
      ar: 'قول المصلي لصاحبه يوم الجمعة « أنصت » والإمام يخطب عمل حسن.',
      en: 'During the Friday sermon, telling one\'s neighbour who is talking "Be quiet" is a good deed.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: false,
    explanation: {
      fr: 'Faux. « Si tu dis à ton compagnon, le vendredi, « Tais-toi » pendant que l\'imam prêche, tu as parlé pour rien » (al-Bukhārī 934). On écoute en silence.',
      ar: 'خطأ: « إِذَا قُلْتَ لِصَاحِبِكَ يَوْمَ الْجُمُعَةِ أَنْصِتْ وَالإِمَامُ يَخْطُبُ فَقَدْ لَغَوْتَ » (البخاري 934).',
      en: 'False. "If you say to your companion on Friday \'Be quiet\' while the imam is preaching, you have spoken idly" (al-Bukhārī 934). One listens in silence.',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-021',
    },
    points: 10,
    tags: ['salat', 'jumua', 'khutba'],
  },
  {
    id: 'salawat-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Comment commence la prière de l\'Aïd ?',
      ar: 'كيف تبدأ صلاة العيد؟',
      en: 'How does the \'Eid prayer begin?',
    },
    options: [
      { id: 'a', text: { fr: 'Par l\'adhān puis l\'iqāma, comme le vendredi', ar: 'بالأذان ثم الإقامة كالجمعة', en: 'With the adhān then the iqāma, as on Friday' } },
      { id: 'b', text: { fr: 'Par le prêche, puis la prière', ar: 'بالخطبة ثم الصلاة', en: 'With the sermon, then the prayer' } },
      { id: 'c', text: { fr: 'Par quatre rak\'at surérogatoires', ar: 'بأربع ركعات نافلة', en: 'With four voluntary rak\'as' } },
      { id: 'd', text: { fr: 'Par la prière, avant le prêche, sans adhān ni iqāma', ar: 'بالصلاة قبل الخطبة بغير أذان ولا إقامة', en: 'With the prayer, before the sermon, without adhān or iqāma' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Jābir : il commença par la prière avant le prêche, sans adhān ni iqāma (Muslim 885). « La première chose par laquelle il commençait était la prière », puis il exhortait les gens (al-Bukhārī 956).',
      ar: 'قال جابر: « فَبَدَأَ بِالصَّلاَةِ قَبْلَ الْخُطْبَةِ بِغَيْرِ أَذَانٍ وَلاَ إِقَامَةٍ » (مسلم 885)، وكان أول ما يبدأ به الصلاة ثم يعظ الناس (البخاري 956).',
      en: 'Jābir: he began with the prayer before the sermon, without adhān or iqāma (Muslim 885). "The first thing he began with was the prayer", then he exhorted the people (al-Bukhārī 956).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-022',
    },
    points: 10,
    tags: ['salat', 'eid'],
  },
  {
    id: 'salawat-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Celui qui oublie une prière ou s\'endort sans la faire, que doit-il faire ?',
      ar: 'من نسي صلاة أو نام عنها، فماذا يفعل؟',
      en: 'Whoever forgets a prayer or sleeps through it, what must he do?',
    },
    options: [
      { id: 'a', text: { fr: 'Jeûner un jour en expiation', ar: 'يصوم يوما كفارة', en: 'Fast a day as expiation' } },
      { id: 'b', text: { fr: 'La prier dès qu\'il s\'en souvient : il n\'y a pas d\'autre expiation', ar: 'يصليها إذا ذكرها، لا كفارة لها إلا ذلك', en: 'Pray it as soon as he remembers: there is no other expiation' } },
      { id: 'c', text: { fr: 'Attendre le lendemain à la même heure', ar: 'ينتظر الغد في الوقت نفسه', en: 'Wait until the next day at the same time' } },
      { id: 'd', text: { fr: 'Rien : elle est perdue', ar: 'لا شيء، فقد فاتت', en: 'Nothing: it is lost' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Celui qui oublie une prière, qu\'il la prie quand il s\'en souvient ; il n\'y a pas d\'autre expiation que cela » (al-Bukhārī 597, Muslim 684). « Il n\'y a pas de négligence dans le sommeil » (Muslim 681).',
      ar: 'قال النبي ﷺ: « مَنْ نَسِيَ صَلاَةً فَلْيُصَلِّ إِذَا ذَكَرَهَا، لاَ كَفَّارَةَ لَهَا إِلاَّ ذَلِكَ » (البخاري 597، مسلم 684)، و« لَيْسَ فِي النَّوْمِ تَفْرِيطٌ » (مسلم 681).',
      en: '"Whoever forgets a prayer, let him pray it when he remembers it; there is no expiation for it other than that" (al-Bukhārī 597, Muslim 684). "There is no negligence in sleep" (Muslim 681).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-027',
    },
    points: 10,
    tags: ['salat', 'qada', 'oubli'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'salawat-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: '\'Umar s\'étonnait que l\'on raccourcisse la prière alors que les gens étaient en sécurité. Que lui répondit le Prophète ﷺ ?',
      ar: 'تعجّب عمر من قصر الصلاة وقد أمن الناس. فبم أجابه النبي ﷺ؟',
      en: '\'Umar wondered why people shortened the prayer when they were safe. What did the Prophet ﷺ answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Ce n\'est permis qu\'en temps de guerre »', ar: 'لا يجوز إلا في الحرب', en: '"It is only allowed in wartime"' } },
      { id: 'b', text: { fr: '« Raccourcis seulement si tu as peur »', ar: 'اقصر إن خفت فقط', en: '"Shorten only if you are afraid"' } },
      { id: 'c', text: { fr: '« C\'est une aumône qu\'Allah vous a faite : acceptez donc Son aumône »', ar: 'صدقة تصدق الله بها عليكم فاقبلوا صدقته', en: '"It is a charity Allah has given you: so accept His charity"' } },
      { id: 'd', text: { fr: '« Complétez plutôt vos prières »', ar: 'بل أتمّوا صلاتكم', en: '"Rather, complete your prayers"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« C\'est une aumône qu\'Allah vous a faite : acceptez donc Son aumône » (Muslim 686). Le verset parle de raccourcir « si vous craignez » [An-Nisa : 101], mais la facilité reste après la peur.',
      ar: 'قال النبي ﷺ: « صَدَقَةٌ تَصَدَّقَ اللَّهُ بِهَا عَلَيْكُمْ فَاقْبَلُوا صَدَقَتَهُ » (مسلم 686)، والآية ذكرت الخوف [النساء: 101].',
      en: '"It is a charity Allah has given you: so accept His charity" (Muslim 686). The verse mentions shortening "if you fear" [An-Nisa : 101], but the ease remains once fear is gone.',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-019',
    },
    points: 15,
    tags: ['salat', 'voyage', 'qasr'],
  },
  {
    id: 'salawat-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelle récompense reçoit celui que la maladie ou le voyage empêche de faire ses œuvres habituelles ?',
      ar: 'ما أجر من منعه المرض أو السفر من أعماله المعتادة؟',
      en: 'What reward does one receive whom illness or travel prevents from his usual deeds?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucune, puisqu\'il ne les a pas faites', ar: 'لا أجر له لأنه لم يعملها', en: 'None, since he did not do them' } },
      { id: 'b', text: { fr: 'Il lui est inscrit ce qu\'il faisait quand il était résident et en bonne santé', ar: 'يُكتب له مثل ما كان يعمل مقيما صحيحا', en: 'What he used to do when resident and healthy is recorded for him' } },
      { id: 'c', text: { fr: 'La moitié de la récompense', ar: 'نصف الأجر', en: 'Half the reward' } },
      { id: 'd', text: { fr: 'Il doit tout rattraper ensuite', ar: 'يقضي ذلك كله بعد', en: 'He must make it all up afterwards' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Quand le serviteur tombe malade ou voyage, il lui est inscrit l\'équivalent de ce qu\'il faisait quand il était résident et en bonne santé » (al-Bukhārī 2996).',
      ar: 'قال النبي ﷺ: « إِذَا مَرِضَ الْعَبْدُ أَوْ سَافَرَ، كُتِبَ لَهُ مِثْلُ مَا كَانَ يَعْمَلُ مُقِيمًا صَحِيحًا » (البخاري 2996).',
      en: '"When the servant falls ill or travels, the like of what he used to do when resident and healthy is recorded for him" (al-Bukhārī 2996).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-020',
    },
    points: 15,
    tags: ['salat', 'malade', 'recompense'],
  },
  {
    id: 'salawat-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Selon l\'imam Mālik, que fait celui qui entre à la mosquée le vendredi alors que l\'imam est sorti pour le prêche ?',
      ar: 'على مذهب الإمام مالك، ماذا يفعل من دخل المسجد يوم الجمعة بعد خروج الإمام للخطبة؟',
      en: 'According to Imam Mālik, what does someone do who enters the mosque on Friday after the imam has come out for the sermon?',
    },
    options: [
      { id: 'a', text: { fr: 'Il s\'assoit et ne prie pas', ar: 'يجلس ولا يركع', en: 'He sits and does not pray' } },
      { id: 'b', text: { fr: 'Il prie quatre rak\'at avant de s\'asseoir', ar: 'يصلي أربعا ثم يجلس', en: 'He prays four rak\'as before sitting' } },
      { id: 'c', text: { fr: 'Il reste debout au fond jusqu\'à la prière', ar: 'يبقى قائما في آخر المسجد حتى الصلاة', en: 'He stays standing at the back until the prayer' } },
      { id: 'd', text: { fr: 'Il ressort et revient après le prêche', ar: 'يخرج ثم يرجع بعد الخطبة', en: 'He goes out and comes back after the sermon' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik : « Celui qui entre après que l\'imam est sorti s\'assoit et ne prie pas » (*al-Mudawwana*, t. 1, p. 229). Leur fondement : au temps de \'Umar, on priait jusqu\'à ce qu\'il sorte, et Ibn Shihāb dit : « La sortie de l\'imam interrompt la prière, et sa parole interrompt la parole » (Al-Muwaṭṭa\' 5, 7). Ibn \'Abd al-Barr cite le hadith de Sulayk, puis rapporte que Mālik tient que celui qui vient pendant le prêche s\'assoit sans prier, à cause de ce que dit Ibn Shihāb, une pratique répandue au temps de \'Umar (Ibn \'Abd al-Barr, *al-Istidhkār*, t. 2, p. 24).',
      ar: 'قال مالك: وَمَنْ دَخَلَ بَعْدَمَا خَرَجَ الْإِمَامُ فَلْيَجْلِسْ وَلَا يَرْكَعْ (المدونة، ج 1 ص 229). وأصله ما كانوا عليه زمن عمر، قال ابن شهاب: « فَخُرُوجُ الإِمَامِ يَقْطَعُ الصَّلاَةَ وَكَلاَمُهُ يَقْطَعُ الْكَلاَمَ » (الموطأ 5، 7). وذكر ابن عبد البر حديث سليك، ثم قال: فذهب مالك وأبو حنيفة وأصحابهما والثوري والليث بن سعد إلى أن من جاء يوم الجمعة والإمام يخطب ودخل المسجد أن يجلس ولا يركع لحديث ابن شهاب هذا وهو سنة وعمل مستفيض في زمن عمر وغيره (ابن عبد البر، الاستذكار، ج 2 ص 24).',
      en: 'Mālik: "Whoever enters after the imam has come out sits and does not pray" (*al-Mudawwana*, vol. 1, p. 229). Their basis: in the time of \'Umar people prayed until he came out, and Ibn Shihāb said: "The imam\'s coming out ends the prayer, and his speaking ends the talk" (Al-Muwatta\' 5, 7). Ibn \'Abd al-Barr cites the hadith of Sulayk, then reports that Mālik holds that whoever comes during the sermon sits without praying, because of what Ibn Shihāb said, a widespread practice in the time of \'Umar (Ibn \'Abd al-Barr, *al-Istidhkār*, vol. 2, p. 24).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-021',
    },
    points: 15,
    tags: ['salat', 'jumua', 'khutba'],
  },
  {
    id: 'salawat-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Le matin de l\'Aïd al-Fitr, que faisait le Prophète ﷺ avant de sortir à l\'esplanade ?',
      ar: 'ماذا كان النبي ﷺ يفعل صباح عيد الفطر قبل أن يخرج إلى المصلى؟',
      en: 'On the morning of \'Eid al-Fitr, what did the Prophet ﷺ do before going out to the prayer ground?',
    },
    options: [
      { id: 'a', text: { fr: 'Il jeûnait jusqu\'après la prière', ar: 'كان يصوم حتى يصلي', en: 'He fasted until after the prayer' } },
      { id: 'b', text: { fr: 'Il mangeait quelques dattes, en nombre impair', ar: 'كان يأكل تمرات وترا', en: 'He ate a few dates, an odd number' } },
      { id: 'c', text: { fr: 'Il priait quatre rak\'at à la maison', ar: 'كان يصلي أربعا في البيت', en: 'He prayed four rak\'as at home' } },
      { id: 'd', text: { fr: 'Il sacrifiait un mouton', ar: 'كان يذبح شاة', en: 'He sacrificed a sheep' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le Messager d\'Allah ﷺ ne sortait pas le jour du Fitr avant d\'avoir mangé quelques dattes », et il les mangeait en nombre impair (al-Bukhārī 953).',
      ar: 'قال أنس: « كَانَ رَسُولُ اللَّهِ ﷺ لاَ يَغْدُو يَوْمَ الْفِطْرِ حَتَّى يَأْكُلَ تَمَرَاتٍ » ويأكلهن وترا (البخاري 953).',
      en: '"The Messenger of Allah ﷺ would not go out on the day of Fitr until he had eaten some dates", and he ate them in an odd number (al-Bukhārī 953).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-022',
    },
    points: 15,
    tags: ['salat', 'eid', 'sunna'],
  },
  {
    id: 'salawat-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Combien de takbīr le Prophète ﷺ prononça-t-il dans la prière funéraire sur an-Najāshī ?',
      ar: 'كم كبّر النبي ﷺ في صلاته على النجاشي؟',
      en: 'How many takbīrs did the Prophet ﷺ say in the funeral prayer for an-Najāshī?',
    },
    options: [
      { id: 'a', text: { fr: 'Deux', ar: 'تكبيرتين', en: 'Two' } },
      { id: 'b', text: { fr: 'Sept', ar: 'سبعا', en: 'Seven' } },
      { id: 'c', text: { fr: 'Quatre', ar: 'أربعا', en: 'Four' } },
      { id: 'd', text: { fr: 'Une seule', ar: 'واحدة', en: 'Only one' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Il annonça la mort d\'an-Najāshī le jour même, sortit à l\'esplanade, aligna les gens et dit quatre takbīr (al-Bukhārī 1245).',
      ar: 'نعى النبي ﷺ النجاشي في اليوم الذي مات فيه، « خَرَجَ إِلَى الْمُصَلَّى، فَصَفَّ بِهِمْ وَكَبَّرَ أَرْبَعًا » (البخاري 1245).',
      en: 'He announced the death of an-Najāshī on the very day, went out to the prayer ground, lined the people up and said four takbīrs (al-Bukhārī 1245).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-023',
    },
    points: 15,
    tags: ['salat', 'janaza'],
  },
  {
    id: 'salawat-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quand il sortit demander la pluie, quel geste le Prophète ﷺ fit-il en se tournant vers la qibla ?',
      ar: 'لما خرج النبي ﷺ يستسقي، ماذا فعل حين استقبل القبلة؟',
      en: 'When he went out to pray for rain, what did the Prophet ﷺ do as he turned towards the qibla?',
    },
    options: [
      { id: 'a', text: { fr: 'Il retourna son manteau, puis pria deux rak\'at', ar: 'قلب رداءه وصلى ركعتين', en: 'He turned his cloak around, then prayed two rak\'as' } },
      { id: 'b', text: { fr: 'Il alluma un feu', ar: 'أوقد نارا', en: 'He lit a fire' } },
      { id: 'c', text: { fr: 'Il frappa la terre de son bâton', ar: 'ضرب الأرض بعصاه', en: 'He struck the ground with his staff' } },
      { id: 'd', text: { fr: 'Il fit l\'adhān lui-même', ar: 'أذّن بنفسه', en: 'He made the adhān himself' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '\'Abd Allāh ibn Zayd : il sortit à l\'esplanade et demanda la pluie ; il se tourna vers la qibla, retourna son manteau et pria deux rak\'at (al-Bukhārī 1012). Dans l\'école de Mālik, l\'imam prie d\'abord deux rak\'at, puis fait deux prêches ; ensuite il fait face à la qibla et retourne son manteau : « Il met ce qui est sur sa droite sur sa gauche, et ce qui est sur sa gauche sur sa droite […] ; il ne le renverse pas en mettant le bas en haut et le haut en bas » (*al-Mudawwana*, t. 1, p. 244 ; Ibn \'Abd al-Barr, *al-Kāfī fī fiqh ahl al-Madīna*, t. 1, p. 268).',
      ar: 'قال عبد الله بن زيد: « خَرَجَ إِلَى الْمُصَلَّى فَاسْتَسْقَى، فَاسْتَقْبَلَ الْقِبْلَةَ، وَقَلَبَ رِدَاءَهُ، وَصَلَّى رَكْعَتَيْنِ » (البخاري 1012). وفي مذهب مالك يصلي الإمام ركعتين ثم يخطب خطبتين، ثم يستقبل القبلة ويحوّل رداءه، قال مالك: يَجْعَلُ الَّذِي عَلَى يَمِينِهِ عَلَى شِمَالِهِ وَاَلَّذِي عَلَى شِمَالِهِ عَلَى يَمِينِهِ حِينَ يَسْتَقْبِلُ الْقِبْلَةَ، وَلَا يَقْلِبْهُ فَيَجْعَلْ الْأَسْفَلَ الْأَعْلَى وَالْأَعْلَى الْأَسْفَلَ (المدونة، ج 1 ص 244؛ ابن عبد البر، الكافي في فقه أهل المدينة، ج 1 ص 268).',
      en: '\'Abd Allāh ibn Zayd: he went out to the prayer ground and prayed for rain; he turned towards the qibla, turned his cloak around and prayed two rak\'as (al-Bukhārī 1012). In Mālik\'s school the imam first prays two rak\'as, then gives two sermons; then he faces the qibla and turns his cloak around: "He puts what is on his right onto his left, and what is on his left onto his right […]; he does not turn it upside down, putting the bottom at the top and the top at the bottom" (*al-Mudawwana*, vol. 1, p. 244; Ibn \'Abd al-Barr, *al-Kāfī*, vol. 1, p. 268).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-025',
    },
    points: 15,
    tags: ['salat', 'istisqa'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'salawat-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Le jour où mourut Ibrāhīm, fils du Prophète ﷺ, le soleil s\'éclipsa et les gens dirent que c\'était pour sa mort. Que répondit le Prophète ﷺ ?',
      ar: 'يوم مات إبراهيم ابن النبي ﷺ كسفت الشمس، فقال الناس: كسفت لموته. فبم أجاب النبي ﷺ؟',
      en: 'On the day Ibrāhīm, the Prophet\'s ﷺ son, died, the sun was eclipsed and people said it was for his death. What did the Prophet ﷺ answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Que le ciel pleurait son fils', ar: 'أن السماء تبكي ابنه', en: 'That the heavens were weeping for his son' } },
      { id: 'b', text: { fr: 'Que le soleil et la lune sont deux signes d\'Allah qui ne s\'éclipsent pour la mort ni pour la vie de personne', ar: 'أن الشمس والقمر آيتان من آيات الله لا يخسفان لموت أحد ولا لحياته', en: 'That the sun and moon are two signs of Allah, eclipsed neither for anyone\'s death nor for anyone\'s life' } },
      { id: 'c', text: { fr: 'Qu\'une éclipse annonce une guerre', ar: 'أن الكسوف ينذر بحرب', en: 'That an eclipse foretells a war' } },
      { id: 'd', text: { fr: 'Il garda le silence', ar: 'سكت', en: 'He remained silent' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le soleil et la lune sont deux signes parmi les signes d\'Allah ; ils ne s\'éclipsent pas pour la mort ni pour la vie de quelqu\'un. Quand vous voyez cela, invoquez Allah, dites le takbir, priez et faites l\'aumône » (al-Bukhārī 1044).',
      ar: 'قال النبي ﷺ: « إِنَّ الشَّمْسَ وَالْقَمَرَ آيَتَانِ مِنْ آيَاتِ اللَّهِ، لاَ يَخْسِفَانِ لِمَوْتِ أَحَدٍ وَلاَ لِحَيَاتِهِ » (البخاري 1044).',
      en: '"The sun and the moon are two of the signs of Allah; they are not eclipsed for anyone\'s death or life. When you see that, invoke Allah, say takbīr, pray and give charity" (al-Bukhārī 1044).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-024',
    },
    points: 20,
    tags: ['salat', 'kusuf'],
  },
  {
    id: 'salawat-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Qu\'a de particulier la prière de l\'éclipse décrite par \'Abd Allāh ibn \'Amr ?',
      ar: 'ما الذي تتميز به صلاة الكسوف كما وصفها عبد الله بن عمرو؟',
      en: 'What is distinctive about the eclipse prayer as described by \'Abd Allāh ibn \'Amr?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle se prie sans inclinaison', ar: 'تُصلّى بلا ركوع', en: 'It is prayed without bowing' } },
      { id: 'b', text: { fr: 'Elle compte quatre rak\'at avec un seul salut au milieu', ar: 'أربع ركعات بتسليمة في وسطها', en: 'It has four rak\'as with one salām in the middle' } },
      { id: 'c', text: { fr: 'Deux inclinaisons dans chaque rak\'a, sur deux rak\'at', ar: 'ركوعان في كل ركعة، في ركعتين', en: 'Two bowings in each rak\'a, over two rak\'as' } },
      { id: 'd', text: { fr: 'Elle se prie assis', ar: 'تُصلّى جالسا', en: 'It is prayed sitting' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'On appela : « La prière en assemblée ! » ; il fit deux inclinaisons dans une rak\'a, se releva, puis deux inclinaisons dans l\'autre, et le soleil se découvrit ; \'Ā\'isha dit n\'avoir jamais fait de prosternation plus longue (al-Bukhārī 1051).',
      ar: 'قال عبد الله بن عمرو: « فَرَكَعَ النَّبِيُّ ﷺ رَكْعَتَيْنِ فِي سَجْدَةٍ ثُمَّ قَامَ فَرَكَعَ رَكْعَتَيْنِ فِي سَجْدَةٍ » (البخاري 1051).',
      en: 'The call went out: "Prayer in congregation!"; he bowed twice in one rak\'a, stood, then bowed twice in the other, and the sun cleared; \'Ā\'isha said she had never made a longer prostration (al-Bukhārī 1051).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-024',
    },
    points: 20,
    tags: ['salat', 'kusuf'],
  },
  {
    id: 'salawat-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Au jour du Fossé, le Prophète ﷺ manqua le \'Aṣr. Dans quel ordre pria-t-il ensuite ?',
      ar: 'يوم الخندق فاتت النبي ﷺ صلاة العصر. فبأي ترتيب صلى بعد ذلك؟',
      en: 'On the day of the Trench, the Prophet ﷺ missed \'Aṣr. In what order did he pray afterwards?',
    },
    options: [
      { id: 'a', text: { fr: 'Le Maghrib d\'abord, à son heure, puis le \'Aṣr', ar: 'المغرب أولا في وقتها ثم العصر', en: 'Maghrib first, on time, then \'Aṣr' } },
      { id: 'b', text: { fr: 'Le \'Aṣr seulement, le Maghrib étant manqué aussi', ar: 'العصر وحدها', en: 'Only \'Aṣr' } },
      { id: 'c', text: { fr: 'Il ne rattrapa pas le \'Aṣr', ar: 'لم يقض العصر', en: 'He did not make up \'Aṣr' } },
      { id: 'd', text: { fr: 'Le \'Aṣr après le coucher du soleil, puis le Maghrib', ar: 'العصر بعد ما غربت الشمس ثم المغرب', en: '\'Aṣr after sunset, then Maghrib' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Jābir : « Il pria le \'Aṣr après le coucher du soleil, puis pria ensuite le Maghrib » (al-Bukhārī 596). Ibn Abī Zayd : si les prières manquées sont peu nombreuses, moins d\'un jour et une nuit, on commence par elles, même si le temps de la prière de l\'heure passe ; si elles sont nombreuses, on commence par celle dont on craint de manquer le temps (*Risāla* d\'Ibn Abī Zayd al-Qayrawānī, p. 39).',
      ar: 'قال جابر: « فَصَلَّى الْعَصْرَ بَعْدَ مَا غَرَبَتِ الشَّمْسُ، ثُمَّ صَلَّى بَعْدَهَا الْمَغْرِبَ » (البخاري 596). وقال ابن أبي زيد: وإن كانت يسيرة أقل من صلاة يوم وليلة بدأ بهن وإن فات وقت ما هو في وقته وإن كثرت بدأ بما يخاف فوات وقته (رسالة ابن أبي زيد القيرواني، ص 39).',
      en: 'Jābir: "He prayed \'Aṣr after the sun had set, then prayed Maghrib after it" (al-Bukhārī 596). Ibn Abī Zayd: if the missed prayers are few, less than a day and a night, one begins with them, even if the time of the current prayer passes; if they are many, one begins with the prayer whose time one fears to miss (Ibn Abī Zayd al-Qayrawānī, *ar-Risāla*, p. 39).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-027',
    },
    points: 20,
    tags: ['salat', 'qada', 'ordre'],
  },
  {
    id: 'salawat-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: '\'Umar récita sur le minbar une sourate comportant une prosternation. Qu\'a-t-il dit aux gens le vendredi suivant ?',
      ar: 'قرأ عمر على المنبر سورة فيها سجدة. فماذا قال للناس في الجمعة التالية؟',
      en: '\'Umar recited from the minbar a sūra containing a prostration. What did he tell the people the following Friday?',
    },
    options: [
      { id: 'a', text: { fr: 'Que celui qui ne se prosterne pas doit refaire sa prière', ar: 'من لم يسجد أعاد صلاته', en: 'That whoever does not prostrate must repeat his prayer' } },
      { id: 'b', text: { fr: 'Que celui qui se prosterne a bien fait, et que celui qui ne se prosterne pas ne commet pas de péché', ar: 'من سجد فقد أصاب، ومن لم يسجد فلا إثم عليه', en: 'That whoever prostrates has done well, and whoever does not prostrate commits no sin' } },
      { id: 'c', text: { fr: 'Que la prosternation de récitation est interdite sur le minbar', ar: 'سجود التلاوة على المنبر ممنوع', en: 'That the recitation prostration is forbidden on the minbar' } },
      { id: 'd', text: { fr: 'Que la prosternation est obligatoire à chaque lecture', ar: 'السجود واجب في كل قراءة', en: 'That the prostration is obligatory at every reading' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Ô gens, nous passons par des prosternations : celui qui se prosterne a bien fait, et celui qui ne se prosterne pas ne commet pas de péché » (al-Bukhārī 1077). Zayd ibn Thābit récita An-Najm devant le Prophète ﷺ, qui ne se prosterna pas (al-Bukhārī 1072).',
      ar: 'قال عمر: « يَا أَيُّهَا النَّاسُ إِنَّا نَمُرُّ بِالسُّجُودِ فَمَنْ سَجَدَ فَقَدْ أَصَابَ، وَمَنْ لَمْ يَسْجُدْ فَلاَ إِثْمَ عَلَيْهِ » (البخاري 1077)، وقرأ زيد بن ثابت النجم على النبي ﷺ فلم يسجد فيها (البخاري 1072).',
      en: '"O people, we pass by prostrations: whoever prostrates has done well, and whoever does not prostrate commits no sin" (al-Bukhārī 1077). Zayd ibn Thābit recited An-Najm before the Prophet ﷺ, who did not prostrate (al-Bukhārī 1072).',
    },
    reference: {
      courseSlug: 'bases-fiqh-salawat-khassa',
      lessonId: 'lesson-026',
    },
    points: 20,
    tags: ['salat', 'sujud-tilawa'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizSalawatKhassa: Quiz = {
  id: 'quiz-salawat-khassa',
  type: 'module',
  courseSlug: 'bases-fiqh-salawat-khassa',
  level: 'intermediate',
  title: {
    fr: 'Quiz : Les Prières Spéciales',
    ar: 'اختبار: الصلوات الخاصة',
    en: 'Quiz: Special Prayers',
  },
  description: {
    fr: 'Testez vos connaissances sur les prières particulières : voyage, maladie, vendredi, fêtes, funérailles, éclipse, pluie, prosternations, prières manquées.',
    ar: 'اختبر معلوماتك عن الصلوات الخاصة: صلاة المسافر والمريض والجمعة والعيدين والجنازة والكسوف والاستسقاء والسجدات وقضاء الفوائت.',
    en: 'Test your knowledge of the special prayers: travel, illness, Friday, the two \'Eids, funerals, eclipse, rain, prostrations, missed prayers.',
  },
  instructions: {
    fr: 'Chaque explication cite sa preuve : le Coran, un hadith authentique avec son numéro, Al-Muwaṭṭa\' de Mālik ou un livre de l\'école malikite.',
    ar: 'كل شرح يذكر دليله: القرآن، أو حديثا صحيحا برقمه، أو موطأ مالك، أو كتابا من كتب المذهب المالكي.',
    en: 'Each explanation gives its proof: the Quran, an authentic hadith with its number, Mālik\'s Al-Muwaṭṭa\' or a book of the Mālikī school.',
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

export default quizSalawatKhassa;
