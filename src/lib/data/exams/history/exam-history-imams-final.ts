/**
 * Examen Final - Histoire des 4 Imams
 *
 * Réécrit le 8 décembre 2026 : banque de 33 questions QCM (26 tirées par
 * examen), mêmes identifiants, catégories, niveaux et points qu'avant.
 * Chaque explication dit d'où vient l'information : hadith numéroté du
 * corpus, verset, ou ouvrage avec tome et page (Siyar A'lām an-Nubalā'
 * d'adh-Dhahabī, éd. ar-Risāla ; al-Muqaddima d'Ibn Khaldūn ; Muqaddimat
 * Ibn aṣ-Ṣalāḥ ; Jāmi' Bayān al-'Ilm ; Masā'il al-Imām Aḥmad ;
 * al-Muwāfaqāt), lus sur turath.io / shamela.ws. Retirés faute de source :
 * pourcentages de musulmans par école, « 40 % d'avis révisés », « 9 ans
 * auprès de Mālik », « la divergence est une miséricorde », « Abū Ḥanīfa :
 * prenez d'où nous avons pris ». Corrigé : ash-Shāfi'ī est muṭṭalibite,
 * pas hachémite.
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Questions - Imam Abū Ḥanīfa
// ============================================

const abuHanifaQuestions: ExamQuestion[] = [
  {
    id: 'imams-hanifa-001',
    question: {
      fr: 'Quel est le nom de l\'imam Abū Ḥanīfa ?',
      ar: 'ما اسم الإمام أبي حنيفة؟',
      en: 'What is the name of Imam Abū Ḥanīfa?',
    },
    options: [
      { id: 'a', text: { fr: 'Muḥammad ibn Idrīs', ar: 'محمد بن إدريس', en: 'Muḥammad ibn Idrīs' } },
      { id: 'b', text: { fr: 'An-Nu\'mān ibn Thābit ibn Zūṭā', ar: 'النعمان بن ثابت بن زوطى', en: 'An-Nu\'mān ibn Thābit ibn Zūṭā' } },
      { id: 'c', text: { fr: 'Mālik ibn Anas', ar: 'مالك بن أنس', en: 'Mālik ibn Anas' } },
      { id: 'd', text: { fr: 'Aḥmad ibn Muḥammad', ar: 'أحمد بن محمد', en: 'Aḥmad ibn Muḥammad' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Adh-Dhahabī le présente ainsi : « l\'imam, le juriste de la communauté, le savant de l\'Irak, Abū Ḥanīfa an-Nu\'mān ibn Thābit ibn Zūṭā at-Taymī, de Koufa ». Il ajoute : « on dit qu\'il descendait des Persans ». Il naquit en 80 (Siyar A\'lām an-Nubalā\', t. 6 p. 390-391) et mourut en 150 (t. 6 p. 403).',
      ar: 'قال الذهبي: الإمام، فقيه الملة، عالم العراق، أبو حنيفة النعمان بن ثابت بن زوطى التيمي، الكوفي. ثم قال: يقال: إنه من أبناء الفرس. ولد سنة ثمانين (سير أعلام النبلاء، ج 6 ص 390-391)، وتوفي سنة خمسين ومائة (ج 6 ص 403).',
      en: 'Adh-Dhahabī introduces him as "the imam, the jurist of the community, the scholar of Iraq, Abū Ḥanīfa an-Nu\'mān ibn Thābit ibn Zūṭā at-Taymī, of Kufa". He adds: "it is said that he descended from Persians". He was born in 80 (Siyar A\'lām an-Nubalā\', vol. 6 p. 390-391) and died in 150 (vol. 6 p. 403).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'abu-hanifa',
  },
  {
    id: 'imams-hanifa-002',
    question: {
      fr: 'Que disait ash-Shāfi\'ī d\'Abū Ḥanīfa ?',
      ar: 'ماذا قال الشافعي في أبي حنيفة؟',
      en: 'What did ash-Shāfi\'ī say about Abū Ḥanīfa?',
    },
    options: [
      { id: 'a', text: { fr: '« En fiqh, les gens dépendent tous d\'Abū Ḥanīfa »', ar: 'الناس في الفقه عيال على أبي حنيفة', en: '"In fiqh, people all depend on Abū Ḥanīfa"' } },
      { id: 'b', text: { fr: 'Qu\'il ne connaissait rien au fiqh', ar: 'إنه لا يعرف الفقه', en: 'That he knew nothing of fiqh' } },
      { id: 'c', text: { fr: 'Qu\'il avait été son maître à Bagdad', ar: 'إنه كان شيخه ببغداد', en: 'That he had been his teacher in Baghdad' } },
      { id: 'd', text: { fr: 'Qu\'il fut le premier à compiler un recueil de hadiths', ar: 'إنه أول من جمع كتابا في الحديث', en: 'That he was the first to compile a hadith collection' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Adh-Dhahabī rapporte cette parole d\'ash-Shāfi\'ī, puis commente : « La primauté en fiqh et dans ses subtilités revient à cet imam : cela ne fait aucun doute » (Siyar A\'lām an-Nubalā\', t. 6 p. 403). Ibn Khaldūn écrit aussi que son rang en fiqh est inégalé, comme en ont témoigné ses pairs, « en particulier Mālik et ash-Shāfi\'ī » (al-Muqaddima, t. 1 p. 565). Abū Ḥanīfa mourut en 150, l\'année où naquit ash-Shāfi\'ī : celui-ci ne fut donc pas son élève.',
      ar: 'روى الذهبي قول الشافعي ثم قال: الإمامة في الفقه ودقائقه مسلمة إلى هذا الإمام، وهذا أمر لا شك فيه (سير أعلام النبلاء، ج 6 ص 403). وقال ابن خلدون: ومقامه في الفقه لا يلحق، شهد له بذلك أهل جلدته وخصوصا مالك والشافعي (المقدمة، ج 1 ص 565). وتوفي أبو حنيفة سنة خمسين ومائة، وهي السنة التي ولد فيها الشافعي، فلم يكن الشافعي تلميذه.',
      en: 'Adh-Dhahabī reports this saying of ash-Shāfi\'ī, then comments: "Leadership in fiqh and its subtleties belongs to this imam: there is no doubt about it" (Siyar A\'lām an-Nubalā\', vol. 6 p. 403). Ibn Khaldūn also writes that his rank in fiqh is unmatched, as his peers testified, "especially Mālik and ash-Shāfi\'ī" (al-Muqaddima, vol. 1 p. 565). Abū Ḥanīfa died in 150, the year ash-Shāfi\'ī was born: so ash-Shāfi\'ī was not his student.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'abu-hanifa',
  },
  {
    id: 'imams-hanifa-003',
    question: {
      fr: 'Quel métier exerçait Abū Ḥanīfa ?',
      ar: 'ما المهنة التي كان يمارسها أبو حنيفة؟',
      en: 'What trade did Abū Ḥanīfa practise?',
    },
    options: [
      { id: 'a', text: { fr: 'Agriculteur', ar: 'مزارع', en: 'Farmer' } },
      { id: 'b', text: { fr: 'Forgeron', ar: 'حداد', en: 'Blacksmith' } },
      { id: 'c', text: { fr: 'Marchand de khazz, une étoffe de soie (khazzāz)', ar: 'خزاز يبيع الخز', en: 'Seller of khazz, a silk fabric (khazzāz)' } },
      { id: 'd', text: { fr: 'Soldat', ar: 'جندي', en: 'Soldier' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Al-\'Ijlī : « il était khazzāz, il vendait le khazz » ; et son petit-fils \'Umar ibn Ḥammād : « sa boutique était connue, dans la maison de \'Amr ibn Ḥurayth » (Siyar A\'lām an-Nubalā\', t. 6 p. 394).',
      ar: 'قال أحمد العجلي: كان خزازا يبيع الخز. وقال عمر بن حماد بن أبي حنيفة: وكان أبو حنيفة خزازا، ودكانه معروف في دار عمرو بن حريث (سير أعلام النبلاء، ج 6 ص 394).',
      en: 'Al-\'Ijlī: "he was a khazzāz, he sold khazz"; and his grandson \'Umar ibn Ḥammād: "his shop was well known, in the house of \'Amr ibn Ḥurayth" (Siyar A\'lām an-Nubalā\', vol. 6 p. 394).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'abu-hanifa',
  },
  {
    id: 'imams-hanifa-004',
    question: {
      fr: 'Quels sont les deux compagnons d\'Abū Ḥanīfa qui furent juges, l\'un après l\'autre, sous le calife Hārūn ar-Rashīd ?',
      ar: 'من صاحبا أبي حنيفة اللذان وليا القضاء للرشيد واحدا بعد الآخر؟',
      en: 'Which two companions of Abū Ḥanīfa served as judges, one after the other, under the caliph Hārūn ar-Rashīd?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Bukhārī et Muslim', ar: 'البخاري ومسلم', en: 'Al-Bukhārī and Muslim' } },
      { id: 'b', text: { fr: 'Ibn Taymiyya et Ibn al-Qayyim', ar: 'ابن تيمية وابن القيم', en: 'Ibn Taymiyya and Ibn al-Qayyim' } },
      { id: 'c', text: { fr: 'An-Nawawī et Ibn Ḥajar', ar: 'النووي وابن حجر', en: 'An-Nawawī and Ibn Ḥajar' } },
      { id: 'd', text: { fr: 'Abū Yūsuf et Muḥammad ibn al-Ḥasan ash-Shaybānī', ar: 'أبو يوسف ومحمد بن الحسن الشيباني', en: 'Abū Yūsuf and Muḥammad ibn al-Ḥasan ash-Shaybānī' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Adh-Dhahabī appelle Abū Yūsuf « l\'imam, le mujtahid, … le juge des juges » ; Abū Yūsuf raconte que son père lui disait de ne pas s\'attarder auprès d\'Abū Ḥanīfa, car ils étaient pauvres (Siyar A\'lām an-Nubalā\', t. 8 p. 535-536). Muḥammad ibn al-Ḥasan est « le juriste de l\'Irak, compagnon d\'Abū Ḥanīfa » : il prit d\'Abū Ḥanīfa une partie du fiqh, l\'acheva auprès d\'Abū Yūsuf, puis « fut juge pour ar-Rashīd après le juge Abū Yūsuf ». Ash-Shāfi\'ī disait de lui : « J\'ai écrit de lui la charge d\'un chameau » (t. 9 p. 134-135).',
      ar: 'وصف الذهبي أبا يوسف بأنه: الإمام، المجتهد، العلامة، المحدث، قاضي القضاة. وقال أبو يوسف: كنت أطلب العلم وأنا مقل، فجاء أبي، فقال: يا بني! لا تمدن رجلك مع أبي حنيفة، فأنت محتاج (سير أعلام النبلاء، ج 8 ص 535-536). وقال في محمد بن الحسن: فقيه العراق، أبو عبد الله الشيباني، الكوفي، صاحب أبي حنيفة، وأخذ عن أبي حنيفة بعض الفقه، وتمم الفقه على القاضي أبي يوسف، وولي القضاء للرشيد بعد القاضي أبي يوسف. وكان الشافعي يقول: كتبت عنه وقر بختي (ج 9 ص 134-135).',
      en: 'Adh-Dhahabī calls Abū Yūsuf "the imam, the mujtahid, … the judge of judges"; Abū Yūsuf relates that his father told him not to linger with Abū Ḥanīfa, as they were poor (Siyar A\'lām an-Nubalā\', vol. 8 p. 535-536). Muḥammad ibn al-Ḥasan is "the jurist of Iraq, companion of Abū Ḥanīfa": he took part of his fiqh from Abū Ḥanīfa, completed it with Abū Yūsuf, then "served as judge for ar-Rashīd after the judge Abū Yūsuf". Ash-Shāfi\'ī said of him: "I wrote from him a camel-load" (vol. 9 p. 134-135).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'abu-hanifa',
  },
];

// ============================================
// Questions - Imam Mālik
// ============================================

const malikQuestions: ExamQuestion[] = [
  {
    id: 'imams-malik-001',
    question: {
      fr: 'Adh-Dhahabī appelle Mālik « l\'imam de la Demeure de l\'Hégire ». De quelle ville s\'agit-il ?',
      ar: 'لقّب الذهبي مالكا بإمام دار الهجرة. ما هذه المدينة؟',
      en: 'Adh-Dhahabī calls Mālik "the imam of the Abode of the Hijra". Which city is that?',
    },
    options: [
      { id: 'a', text: { fr: 'Bagdad', ar: 'بغداد', en: 'Baghdad' } },
      { id: 'b', text: { fr: 'Médine', ar: 'المدينة المنورة', en: 'Medina' } },
      { id: 'c', text: { fr: 'La Mecque', ar: 'مكة', en: 'Mecca' } },
      { id: 'd', text: { fr: 'Damas', ar: 'دمشق', en: 'Damascus' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La Demeure de l\'Hégire est Médine, où le Prophète ﷺ émigra. Adh-Dhahabī : « shaykh al-islām, preuve de la communauté, imam de la Demeure de l\'Hégire, Abū \'Abd Allāh Mālik ibn Anas » ; né en 93 selon l\'avis le plus juste, « l\'année de la mort d\'Anas, serviteur du Messager d\'Allah ﷺ » (Siyar A\'lām an-Nubalā\', t. 8 p. 48-49), il mourut en 179 (t. 8 p. 130).',
      ar: 'دار الهجرة هي المدينة التي هاجر إليها النبي ﷺ. قال الذهبي: هو شيخ الإسلام، حجة الأمة، إمام دار الهجرة، أبو عبد الله مالك بن أنس. وقال: مولد مالك على الأصح: في سنة ثلاث وتسعين، عام موت أنس خادم رسول الله ﷺ (سير أعلام النبلاء، ج 8 ص 48-49)، وتوفي سنة تسع وسبعين ومائة (ج 8 ص 130).',
      en: 'The Abode of the Hijra is Medina, to which the Prophet ﷺ emigrated. Adh-Dhahabī: "shaykh al-islām, proof of the community, imam of the Abode of the Hijra, Abū \'Abd Allāh Mālik ibn Anas"; born in 93 according to the soundest view, "the year Anas, servant of the Messenger of Allah ﷺ, died" (Siyar A\'lām an-Nubalā\', vol. 8 p. 48-49), he died in 179 (vol. 8 p. 130).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'malik',
  },
  {
    id: 'imams-malik-002',
    question: {
      fr: 'Quel est le livre de l\'imam Mālik ?',
      ar: 'ما كتاب الإمام مالك؟',
      en: 'What is Imam Mālik\'s book?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Muwaṭṭa\'', ar: 'الموطأ', en: 'Al-Muwaṭṭa\'' } },
      { id: 'b', text: { fr: 'Ṣaḥīḥ Muslim', ar: 'صحيح مسلم', en: 'Ṣaḥīḥ Muslim' } },
      { id: 'c', text: { fr: 'Al-Musnad', ar: 'المسند', en: 'Al-Musnad' } },
      { id: 'd', text: { fr: 'Ar-Risāla', ar: 'الرسالة', en: 'Ar-Risāla' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ash-Shāfi\'ī, son élève, disait : « Il n\'y a pas sur terre de livre de science plus juste que le Muwaṭṭa\' de Mālik » (rapporté par adh-Dhahabī, Siyar A\'lām an-Nubalā\', t. 8 p. 111). Al-Musnad est le livre d\'Aḥmad, ar-Risāla celui d\'ash-Shāfi\'ī.',
      ar: 'كان الشافعي تلميذه يقول: ما في الأرض كتاب في العلم أكثر صوابا من موطأ مالك (رواه الذهبي في سير أعلام النبلاء، ج 8 ص 111). والمسند كتاب أحمد، والرسالة كتاب الشافعي.',
      en: 'Ash-Shāfi\'ī, his student, used to say: "There is no book of knowledge on earth more correct than Mālik\'s Muwaṭṭa\'" (reported by adh-Dhahabī, Siyar A\'lām an-Nubalā\', vol. 8 p. 111). Al-Musnad is Aḥmad\'s book, ar-Risāla ash-Shāfi\'ī\'s.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'malik',
  },
  {
    id: 'imams-malik-003',
    question: {
      fr: 'Pourquoi Mālik retenait-il la pratique des gens de Médine (\'amal ahl al-Madīna) comme preuve ?',
      ar: 'لماذا اعتد مالك بعمل أهل المدينة؟',
      en: 'Why did Mālik hold the practice of the people of Medina (\'amal ahl al-Madīna) as a proof?',
    },
    options: [
      { id: 'a', text: { fr: 'Parce que le calife l\'imposait', ar: 'لأن الخليفة فرضه', en: 'Because the caliph imposed it' } },
      { id: 'b', text: { fr: 'Parce qu\'il préférait les rêves des pieux', ar: 'لأنه قدّم رؤى الصالحين', en: 'Because he preferred the dreams of the pious' } },
      { id: 'c', text: { fr: 'Parce que ce qu\'ils font ou laissent ensemble, ils le tiennent de ceux qui les ont précédés, jusqu\'à la génération qui a vu le Prophète ﷺ', ar: 'لأنهم فيما يتفقون عليه من فعل أو ترك متابعون لمن قبلهم إلى الجيل الذين باشروا فعل النبي ﷺ', en: 'Because what they do or leave together they hold from those before them, back to the generation that saw the Prophet ﷺ' } },
      { id: 'd', text: { fr: 'Parce que les Médinois étaient les plus nombreux', ar: 'لأن أهل المدينة كانوا أكثر الناس عددا', en: 'Because the people of Medina were the most numerous' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Khaldūn explique que Mālik se distingua par une source de plus pour les règles : la pratique des gens de Médine, parce qu\'il voyait qu\'en ce qu\'ils font ou laissent ensemble, ils suivent ceux qui les ont précédés, et ainsi jusqu\'à la génération qui a vu de ses yeux les actes du Prophète ﷺ et les a reçus de lui (al-Muqaddima, t. 1 p. 565).',
      ar: 'قال ابن خلدون إن مالكا اختص بزيادة مدرك آخر للأحكام هو عمل أهل المدينة، لأنه رأى أنهم فيما يتفقون عليه من فعل أو ترك متابعون لمن قبلهم، وهكذا إلى الجيل المباشرين لفعل النبي ﷺ الآخذين ذلك عنه (المقدمة، ج 1 ص 565).',
      en: 'Ibn Khaldūn explains that Mālik stood out by one more source for rulings: the practice of the people of Medina, because he saw that in what they do or leave together they follow those before them, and so on back to the generation that witnessed the Prophet\'s ﷺ acts and received them from him (al-Muqaddima, vol. 1 p. 565).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'malik',
  },
  {
    id: 'imams-malik-004',
    question: {
      fr: 'Quelle épreuve l\'imam Mālik subit-il à Médine ?',
      ar: 'ما المحنة التي تعرض لها الإمام مالك في المدينة؟',
      en: 'What trial did Imam Mālik undergo in Medina?',
    },
    options: [
      { id: 'a', text: { fr: 'Il fut exilé', ar: 'نُفي', en: 'He was exiled' } },
      { id: 'b', text: { fr: 'Il fut emprisonné à vie', ar: 'سُجن مدى الحياة', en: 'He was imprisoned for life' } },
      { id: 'c', text: { fr: 'Il ne subit aucune épreuve', ar: 'لم يتعرض لأي محنة', en: 'He underwent no trial' } },
      { id: 'd', text: { fr: 'Il fut fouetté et son bras fut démis', ar: 'ضُرب بالسياط وخُلعت يده من كتفه', en: 'He was flogged and his arm was dislocated' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Adh-Dhahabī rapporte, d\'après Ibn Sa\'d, que des envieux le dénoncèrent au gouverneur de Médine, Ja\'far ibn Sulaymān, en disant qu\'il ne tenait pas pour valables les serments d\'allégeance, à cause du hadith qu\'il rapportait sur le divorce prononcé sous la contrainte. Le gouverneur le fit fouetter, et on lui tira le bras jusqu\'à le démettre de l\'épaule. Ibrāhīm ibn Ḥammād le voyait ensuite, quand il se levait de sa séance, soutenir un bras avec l\'autre (Siyar A\'lām an-Nubalā\', t. 8 p. 80).',
      ar: 'روى الذهبي عن ابن سعد أن الحسدة سعوا بمالك إلى جعفر بن سليمان والي المدينة، وقالوا: لا يرى أيمان بيعتكم هذه بشيء، وهو يأخذ بحديث رواه في طلاق المكره، فأمر بتجريده وضربه بالسياط، وجبذت يده حتى انخلعت من كتفه. وقال إبراهيم بن حماد إنه كان ينظر إلى مالك إذا أقيم من مجلسه، حمل يده بالأخرى (سير أعلام النبلاء، ج 8 ص 80).',
      en: 'Adh-Dhahabī reports, from Ibn Sa\'d, that envious people denounced him to the governor of Medina, Ja\'far ibn Sulaymān, saying that he did not hold the oaths of allegiance valid, because of the hadith he reported on divorce pronounced under coercion. The governor had him flogged, and his arm was pulled until it was dislocated from the shoulder. Ibrāhīm ibn Ḥammād would then see him, when he rose from his gathering, supporting one arm with the other (Siyar A\'lām an-Nubalā\', vol. 8 p. 80).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'malik',
  },
];

// ============================================
// Questions - Imam ash-Shāfi'ī
// ============================================

const shafiQuestions: ExamQuestion[] = [
  {
    id: 'imams-shafi-001',
    question: {
      fr: 'Quelle est la particularité de la lignée de l\'imam ash-Shāfi\'ī ?',
      ar: 'ما الذي يميز نسب الإمام الشافعي؟',
      en: 'What is special about Imam ash-Shāfi\'ī\'s lineage?',
    },
    options: [
      { id: 'a', text: { fr: 'Il était persan', ar: 'كان فارسيًا', en: 'He was Persian' } },
      { id: 'b', text: { fr: 'Il était qurashite, descendant d\'al-Muṭṭalib ibn \'Abd Manāf, ancêtre du Prophète ﷺ', ar: 'قرشي من ذرية المطلب بن عبد مناف، جد النبي ﷺ', en: 'He was a Qurashī, descendant of al-Muṭṭalib ibn \'Abd Manāf, ancestor of the Prophet ﷺ' } },
      { id: 'c', text: { fr: 'Il était yéménite', ar: 'كان يمنيًا', en: 'He was Yemeni' } },
      { id: 'd', text: { fr: 'Il était byzantin', ar: 'كان بيزنطيًا', en: 'He was Byzantine' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Adh-Dhahabī donne sa lignée : Muḥammad ibn Idrīs ibn al-\'Abbās ibn \'Uthmān ibn Shāfi\' ibn as-Sā\'ib ibn \'Ubayd ibn \'Abd Yazīd ibn Hāshim ibn al-Muṭṭalib ibn \'Abd Manāf ibn Quṣayy (Siyar A\'lām an-Nubalā\', t. 10 p. 5). Il est donc qurashite et muṭṭalibite ; le Prophète ﷺ, lui, est « fils de \'Abd Allāh, fils de \'Abd al-Muṭṭalib, fils de Hāshim, fils de \'Abd Manāf » (al-Bukhārī, titre du chapitre de la mission du Prophète ﷺ). Ash-Shāfi\'ī dit : « Je suis né à Gaza en 150, et l\'on m\'emmena à La Mecque à deux ans » (Siyar, t. 10 p. 10) ; il mourut en 204 (t. 10 p. 76).',
      ar: 'ساق الذهبي نسبه: محمد بن إدريس بن العباس بن عثمان بن شافع بن السائب بن عبيد بن عبد يزيد بن هشام بن المطلب بن عبد مناف بن قصي (سير أعلام النبلاء، ج 10 ص 5). فهو قرشي مطلبي، والنبي ﷺ: محمد بن عبد الله بن عبد المطلب بن هاشم بن عبد مناف (البخاري، ترجمة باب مبعث النبي ﷺ). وقال الشافعي: ولدت بغزة، سنة خمسين ومائة، وحملت إلى مكة ابن سنتين (السير، ج 10 ص 10)، وتوفي سنة أربع ومائتين (ج 10 ص 76).',
      en: 'Adh-Dhahabī gives his lineage: Muḥammad ibn Idrīs ibn al-\'Abbās ibn \'Uthmān ibn Shāfi\' ibn as-Sā\'ib ibn \'Ubayd ibn \'Abd Yazīd ibn Hāshim ibn al-Muṭṭalib ibn \'Abd Manāf ibn Quṣayy (Siyar A\'lām an-Nubalā\', vol. 10 p. 5). He is thus a Qurashī of the line of al-Muṭṭalib; the Prophet ﷺ is "son of \'Abd Allāh, son of \'Abd al-Muṭṭalib, son of Hāshim, son of \'Abd Manāf" (al-Bukhārī, title of the chapter on the Prophet\'s ﷺ mission). Ash-Shāfi\'ī said: "I was born in Gaza in 150, and was carried to Mecca at two" (Siyar, vol. 10 p. 10); he died in 204 (vol. 10 p. 76).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'shafi',
  },
  {
    id: 'imams-shafi-002',
    question: {
      fr: 'Quel livre ash-Shāfi\'ī a-t-il écrit sur les fondements du fiqh (uṣūl al-fiqh) ?',
      ar: 'ما الكتاب الذي كتبه الشافعي في أصول الفقه؟',
      en: 'Which book did ash-Shāfi\'ī write on the foundations of fiqh (uṣūl al-fiqh)?',
    },
    options: [
      { id: 'a', text: { fr: 'Ar-Risāla (L\'Épître)', ar: 'الرسالة', en: 'Ar-Risāla (The Epistle)' } },
      { id: 'b', text: { fr: 'Al-Muwaṭṭa\'', ar: 'الموطأ', en: 'Al-Muwaṭṭa\'' } },
      { id: 'c', text: { fr: 'Al-Kharāj', ar: 'الخراج', en: 'Al-Kharāj' } },
      { id: 'd', text: { fr: 'Al-Iḥyā\'', ar: 'الإحياء', en: 'Al-Iḥyā\'' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Khaldūn : « Le premier à écrire en cette science fut ash-Shāfi\'ī : il y dicta son épître célèbre » (al-Muqaddima, t. 1 p. 576). Adh-Dhahabī rapporte que \'Abd ar-Raḥmān ibn Mahdī la lui avait demandée (Siyar A\'lām an-Nubalā\', t. 10 p. 44).',
      ar: 'قال ابن خلدون: وكان أول من كتب فيه الشافعي رضي الله تعالى عنه، أملى فيه رسالته المشهورة (المقدمة، ج 1 ص 576). وروى الذهبي أن عبد الرحمن بن مهدي طلبها منه (سير أعلام النبلاء، ج 10 ص 44).',
      en: 'Ibn Khaldūn: "The first to write in this science was ash-Shāfi\'ī: he dictated in it his famous epistle" (al-Muqaddima, vol. 1 p. 576). Adh-Dhahabī reports that \'Abd ar-Raḥmān ibn Mahdī had asked him for it (Siyar A\'lām an-Nubalā\', vol. 10 p. 44).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'shafi',
  },
  {
    id: 'imams-shafi-003',
    question: {
      fr: 'Quand ash-Shāfi\'ī alla trouver Mālik à Médine, comment reçut-il de lui le Muwaṭṭa\' ?',
      ar: 'لما رحل الشافعي إلى مالك بالمدينة، كيف أخذ عنه الموطأ؟',
      en: 'When ash-Shāfi\'ī went to Mālik in Medina, how did he receive the Muwaṭṭa\' from him?',
    },
    options: [
      { id: 'a', text: { fr: 'Il le recopia pendant un an', ar: 'نسخه في سنة', en: 'He copied it out over a year' } },
      { id: 'b', text: { fr: 'Il le reçut par lettre', ar: 'جاءه بالمراسلة', en: 'He received it by letter' } },
      { id: 'c', text: { fr: 'Il le récita de mémoire devant Mālik', ar: 'عرضه على مالك من حفظه', en: 'He recited it from memory before Mālik' } },
      { id: 'd', text: { fr: 'Il ne l\'étudia jamais', ar: 'لم يدرسه قط', en: 'He never studied it' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Adh-Dhahabī : il partit pour Médine « à un peu plus de vingt ans, après avoir déjà donné des fatwas », et reçut de Mālik le Muwaṭṭa\' « en le lui récitant de mémoire » ; on dit : la plus grande partie de mémoire (Siyar A\'lām an-Nubalā\', t. 10 p. 6-7). Ash-Shāfi\'ī disait : « J\'enseignais la lecture du Coran aux gens à treize ans, et j\'avais appris le Muwaṭṭa\' par cœur avant la puberté » (t. 10 p. 54).',
      ar: 'قال الذهبي: وارتحل - وهو ابن نيف وعشرين سنة، وقد أفتى وتأهل للإمامة - إلى المدينة، فحمل عن مالك بن أنس الموطأ، عرضه من حفظه، وقيل: من حفظه لأكثره (سير أعلام النبلاء، ج 10 ص 6-7). وقال الشافعي: كنت أقرئ الناس وأنا ابن ثلاث عشرة سنة، وحفظت الموطأ قبل أن أحتلم (ج 10 ص 54).',
      en: 'Adh-Dhahabī: he set out for Medina "in his early twenties, having already given fatwas", and received the Muwaṭṭa\' from Mālik "reciting it to him from memory"; it is said: most of it from memory (Siyar A\'lām an-Nubalā\', vol. 10 p. 6-7). Ash-Shāfi\'ī said: "I was teaching people the recitation of the Qur\'an at thirteen, and I had memorised the Muwaṭṭa\' before puberty" (vol. 10 p. 54).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'shafi',
  },
  {
    id: 'imams-shafi-004',
    question: {
      fr: 'Auprès de qui ash-Shāfi\'ī a-t-il étudié ?',
      ar: 'عمن أخذ الشافعي العلم؟',
      en: 'With whom did ash-Shāfi\'ī study?',
    },
    options: [
      { id: 'a', text: { fr: 'Auprès d\'Aḥmad ibn Ḥanbal', ar: 'عن أحمد بن حنبل', en: 'With Aḥmad ibn Ḥanbal' } },
      { id: 'b', text: { fr: 'Uniquement dans les livres', ar: 'من الكتب فقط', en: 'Only from books' } },
      { id: 'c', text: { fr: 'Auprès des philosophes grecs', ar: 'عن فلاسفة اليونان', en: 'With the Greek philosophers' } },
      { id: 'd', text: { fr: 'À La Mecque (Muslim ibn Khālid, Sufyān ibn \'Uyayna), à Médine auprès de Mālik, à Bagdad auprès de Muḥammad ibn al-Ḥasan', ar: 'بمكة عن مسلم بن خالد وسفيان بن عيينة، وبالمدينة عن مالك، وببغداد عن محمد بن الحسن', en: 'In Mecca (Muslim ibn Khālid, Sufyān ibn \'Uyayna), in Medina with Mālik, in Baghdad with Muḥammad ibn al-Ḥasan' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Adh-Dhahabī : à La Mecque, il apprit de Muslim ibn Khālid az-Zanjī, « mufti de La Mecque », et de Sufyān ibn \'Uyayna ; à Médine, de Mālik ; à Bagdad, de Muḥammad ibn al-Ḥasan, « juriste de l\'Irak », qu\'il fréquenta assidûment et dont il porta « la charge d\'un chameau ». Parmi ceux qui ont rapporté de lui : al-Ḥumaydī, Abū \'Ubayd et Aḥmad ibn Ḥanbal (Siyar A\'lām an-Nubalā\', t. 10 p. 6-7).',
      ar: 'قال الذهبي: وأخذ العلم ببلده عن مسلم بن خالد الزنجي - مفتي مكة - وسفيان بن عيينة، وحمل عن مالك بن أنس الموطأ بالمدينة، وببغداد عن محمد بن الحسن فقيه العراق، ولازمه، وحمل عنه وقر بعير. وحدث عنه: الحميدي، وأبو عبيد القاسم بن سلام، وأحمد بن حنبل (سير أعلام النبلاء، ج 10 ص 6-7).',
      en: 'Adh-Dhahabī: in Mecca he learned from Muslim ibn Khālid az-Zanjī, "the mufti of Mecca", and from Sufyān ibn \'Uyayna; in Medina, from Mālik; in Baghdad, from Muḥammad ibn al-Ḥasan, "the jurist of Iraq", whom he attended closely and from whom he carried "a camel-load". Among those who reported from him: al-Ḥumaydī, Abū \'Ubayd and Aḥmad ibn Ḥanbal (Siyar A\'lām an-Nubalā\', vol. 10 p. 6-7).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'shafi',
  },
];

// ============================================
// Questions - Imam Aḥmad
// ============================================

const ahmadQuestions: ExamQuestion[] = [
  {
    id: 'imams-ahmad-001',
    question: {
      fr: 'Pour quelle épreuve l\'imam Aḥmad est-il célèbre ?',
      ar: 'بأي محنة اشتهر الإمام أحمد؟',
      en: 'For which trial is Imam Aḥmad famous?',
    },
    options: [
      { id: 'a', text: { fr: 'Il fut exilé pour une affaire commerciale', ar: 'نُفي بسبب مسألة تجارية', en: 'He was exiled over a commercial matter' } },
      { id: 'b', text: { fr: 'La Miḥna : il refusa de dire que le Coran est créé, fut emprisonné et fouetté', ar: 'المحنة: أبى القول بخلق القرآن، فسُجن وضُرب', en: 'The Miḥna: he refused to say the Qur\'an is created, was imprisoned and flogged' } },
      { id: 'c', text: { fr: 'Il fut accusé de vol', ar: 'اتُّهم بالسرقة', en: 'He was accused of theft' } },
      { id: 'd', text: { fr: 'Il ne subit jamais d\'épreuve', ar: 'لم يتعرض لأي محنة', en: 'He never faced a trial' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les savants furent mis à l\'épreuve sur la création du Coran, sur l\'ordre d\'al-Ma\'mūn (Siyar A\'lām an-Nubalā\', t. 11 p. 171) ; Aḥmad fut interrogé pour la première fois en 218 (t. 11 p. 239). Il refusa, et fut fouetté devant le calife al-Mu\'taṣim (t. 11 p. 251). Son fils Ṣāliḥ : « Il resta en prison, depuis son arrestation jusqu\'à ce qu\'il fût fouetté et relâché, vingt-huit mois » (t. 11 p. 252).',
      ar: 'امتحن العلماء بأمر المأمون في خلق القرآن (سير أعلام النبلاء، ج 11 ص 171)، وكان أول يوم امتحن فيه أحمد سنة ثمان عشرة ومائتين (ج 11 ص 239)، فأبى، وضرب بين يدي المعتصم (ج 11 ص 251). قال ابنه صالح: وكان مكثه في السجن منذ أخذ إلى أن ضرب وخلي عنه، ثمانية وعشرين شهرا (ج 11 ص 252).',
      en: 'Scholars were tested on the createdness of the Qur\'an by order of al-Ma\'mūn (Siyar A\'lām an-Nubalā\', vol. 11 p. 171); Aḥmad was first questioned in 218 (vol. 11 p. 239). He refused, and was flogged before the caliph al-Mu\'taṣim (vol. 11 p. 251). His son Ṣāliḥ: "He stayed in prison, from his arrest until he was flogged and released, twenty-eight months" (vol. 11 p. 252).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ahmad',
  },
  {
    id: 'imams-ahmad-002',
    question: {
      fr: 'Quel est le grand recueil de l\'imam Aḥmad ?',
      ar: 'ما الكتاب الكبير الذي جمعه الإمام أحمد؟',
      en: 'What is Imam Aḥmad\'s great collection?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Musnad, où les hadiths sont rangés par Compagnon', ar: 'المسند، وأحاديثه مرتبة على الصحابة', en: 'Al-Musnad, where the hadiths are arranged by Companion' } },
      { id: 'b', text: { fr: 'Ṣaḥīḥ Aḥmad', ar: 'صحيح أحمد', en: 'Ṣaḥīḥ Aḥmad' } },
      { id: 'c', text: { fr: 'Al-Muwaṭṭa\'', ar: 'الموطأ', en: 'Al-Muwaṭṭa\'' } },
      { id: 'd', text: { fr: 'Ar-Risāla', ar: 'الرسالة', en: 'Ar-Risāla' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn aṣ-Ṣalāḥ cite le Musnad d\'Aḥmad ibn Ḥanbal parmi les musnads, dont la règle est de rapporter « sous le nom de chaque Compagnon ce qu\'on a de ses hadiths » (Muqaddimat Ibn aṣ-Ṣalāḥ, t. 1 p. 38).',
      ar: 'ذكر ابن الصلاح مسند أحمد بن حنبل في المسانيد، وقال: فهذه عادتهم فيها أن يخرجوا في مسند كل صحابي ما رووه من حديثه (مقدمة ابن الصلاح، ج 1 ص 38).',
      en: 'Ibn aṣ-Ṣalāḥ lists the Musnad of Aḥmad ibn Ḥanbal among the musnads, whose rule is to report "under the name of each Companion what they have of his hadith" (Muqaddimat Ibn aṣ-Ṣalāḥ, vol. 1 p. 38).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ahmad',
  },
  {
    id: 'imams-ahmad-003',
    question: {
      fr: 'Quelle est la marque de la méthode de l\'imam Aḥmad et de ses disciples ?',
      ar: 'ما الذي يميز منهج الإمام أحمد وأصحابه؟',
      en: 'What marks the method of Imam Aḥmad and his followers?',
    },
    options: [
      { id: 'a', text: { fr: 'Un usage massif de l\'opinion (ra\'y)', ar: 'الإكثار من الرأي', en: 'Extensive use of opinion (ra\'y)' } },
      { id: 'b', text: { fr: 'Le suivi des pratiques médinoises avant tout', ar: 'تقديم عمل أهل المدينة', en: 'Following Medinan practice above all' } },
      { id: 'c', text: { fr: 'Suivre ce qui vient du Prophète ﷺ et de ses Compagnons, et tirer les règles des hadiths plutôt que de l\'analogie autant que possible', ar: 'اتباع ما جاء عن النبي ﷺ وأصحابه، والميل بالاستنباط إلى الحديث عن القياس ما أمكن', en: 'Following what comes from the Prophet ﷺ and his Companions, and deriving rulings from hadith rather than analogy as far as possible' } },
      { id: 'd', text: { fr: 'La philosophie rationnelle', ar: 'الفلسفة العقلية', en: 'Rational philosophy' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Aḥmad, d\'après Abū Dāwūd : « Le suivi (al-ittibā\'), c\'est que l\'homme suive ce qui vient du Prophète ﷺ et de ses Compagnons ; après cela, pour les Successeurs, il a le choix » (Masā\'il al-Imām Aḥmad, n° 1789). Ibn Khaldūn dit de ses disciples qu\'ils sont les plus attachés à la mémorisation de la Sunna et à la transmission du hadith, et les plus enclins à en tirer les règles plutôt que de l\'analogie, autant que possible (al-Muqaddima, t. 1 p. 566).',
      ar: 'قال أبو داود: سمعت أحمد يقول: الاتباع: أن يتبع الرجل ما جاء عن النبي ﷺ وعن أصحابه، ثم هو من بعد في التابعين مخير (مسائل الإمام أحمد، رقم 1789). وقال ابن خلدون في أصحابه: وهم أكثر الناس حفظا للسنة ورواية الحديث وميلا بالاستنباط إليه عن القياس ما أمكن (المقدمة، ج 1 ص 566).',
      en: 'Aḥmad, according to Abū Dāwūd: "Following (al-ittibā\') is that a man follows what comes from the Prophet ﷺ and his Companions; after that, regarding the Successors, he has the choice" (Masā\'il al-Imām Aḥmad, no. 1789). Ibn Khaldūn says his followers are the most devoted to memorising the Sunna and transmitting hadith, and the most inclined to derive rulings from it rather than from analogy, as far as possible (al-Muqaddima, vol. 1 p. 566).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'ahmad',
  },
  {
    id: 'imams-ahmad-004',
    question: {
      fr: 'Auprès de qui l\'imam Aḥmad a-t-il étudié ?',
      ar: 'عمن أخذ الإمام أحمد العلم؟',
      en: 'With whom did Imam Aḥmad study?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Ḥanīfa', ar: 'أبو حنيفة', en: 'Abū Ḥanīfa' } },
      { id: 'b', text: { fr: 'Ibn Ḥazm', ar: 'ابن حزم', en: 'Ibn Ḥazm' } },
      { id: 'c', text: { fr: 'Al-Ghazālī', ar: 'الغزالي', en: 'Al-Ghazālī' } },
      { id: 'd', text: { fr: 'Hushaym, Sufyān ibn \'Uyayna, Yaḥyā al-Qaṭṭān… et ash-Shāfi\'ī', ar: 'هشيم وسفيان بن عيينة ويحيى القطان… والشافعي', en: 'Hushaym, Sufyān ibn \'Uyayna, Yaḥyā al-Qaṭṭān… and ash-Shāfi\'ī' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Aḥmad naquit en 164 (Siyar A\'lām an-Nubalā\', t. 11 p. 179) et commença à étudier à quinze ans, l\'année de la mort de Mālik ; il écouta beaucoup Hushaym, ainsi que Sufyān ibn \'Uyayna, Wakī\' et Yaḥyā al-Qaṭṭān (t. 11 p. 180). Adh-Dhahabī le compte parmi ceux qui ont rapporté d\'ash-Shāfi\'ī (t. 10 p. 7) ; ash-Shāfi\'ī disait : « J\'ai quitté Bagdad sans y laisser d\'homme plus vertueux, plus savant, plus versé en fiqh ni plus pieux qu\'Aḥmad ibn Ḥanbal » (t. 11 p. 195). Abū Ḥanīfa, mort en 150, ne put être son maître.',
      ar: 'قال صالح: قال لي أبي: ولدت في ربيع الأول، سنة أربع وستين ومائة (سير أعلام النبلاء، ج 11 ص 179). وطلب العلم وهو ابن خمس عشرة سنة، في العام الذي مات فيه مالك، فسمع من هشيم بن بشير فأكثر، ومن سفيان بن عيينة، ووكيع، ويحيى القطان (ج 11 ص 180). وعده الذهبي فيمن حدث عن الشافعي (ج 10 ص 7)، وقال الشافعي: خرجت من بغداد، فما خلفت بها رجلا أفضل، ولا أعلم، ولا أفقه، ولا أتقى من أحمد بن حنبل (ج 11 ص 195). وتوفي أبو حنيفة سنة خمسين ومائة، فلم يدركه أحمد.',
      en: 'Aḥmad was born in 164 (Siyar A\'lām an-Nubalā\', vol. 11 p. 179) and began studying at fifteen, the year Mālik died; he heard much from Hushaym, as well as Sufyān ibn \'Uyayna, Wakī\' and Yaḥyā al-Qaṭṭān (vol. 11 p. 180). Adh-Dhahabī counts him among those who reported from ash-Shāfi\'ī (vol. 10 p. 7); ash-Shāfi\'ī said: "I left Baghdad without leaving behind a man more virtuous, more learned, more versed in fiqh or more pious than Aḥmad ibn Ḥanbal" (vol. 11 p. 195). Abū Ḥanīfa, who died in 150, could not have been his teacher.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ahmad',
  },
];

// ============================================
// Questions - Méthodes
// ============================================

const methodesQuestions: ExamQuestion[] = [
  {
    id: 'imams-methodes-001',
    question: {
      fr: 'Quel imam fut le premier à écrire un livre sur les fondements du fiqh (uṣūl al-fiqh) ?',
      ar: 'من أول من كتب في أصول الفقه من الأئمة؟',
      en: 'Which imam was the first to write a book on the foundations of fiqh (uṣūl al-fiqh)?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Ḥanīfa', ar: 'أبو حنيفة', en: 'Abū Ḥanīfa' } },
      { id: 'b', text: { fr: 'Ash-Shāfi\'ī, avec ar-Risāla', ar: 'الشافعي، بكتاب الرسالة', en: 'Ash-Shāfi\'ī, with ar-Risāla' } },
      { id: 'c', text: { fr: 'Mālik', ar: 'مالك', en: 'Mālik' } },
      { id: 'd', text: { fr: 'Aḥmad', ar: 'أحمد', en: 'Aḥmad' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Khaldūn : « Le premier à écrire en cette science fut ash-Shāfi\'ī : il y dicta son épître célèbre » (al-Muqaddima, t. 1 p. 576). Adh-Dhahabī : « il composa sur les fondements du fiqh et sur ses branches » (Siyar A\'lām an-Nubalā\', t. 10 p. 7). Voir le cours d\'Usul al-Fiqh, leçon 1.',
      ar: 'قال ابن خلدون: وكان أول من كتب فيه الشافعي رضي الله تعالى عنه، أملى فيه رسالته المشهورة (المقدمة، ج 1 ص 576). وقال الذهبي: وصنف في أصول الفقه وفروعه (سير أعلام النبلاء، ج 10 ص 7). وانظر الدرس الأول من مقرر أصول الفقه.',
      en: 'Ibn Khaldūn: "The first to write in this science was ash-Shāfi\'ī: he dictated in it his famous epistle" (al-Muqaddima, vol. 1 p. 576). Adh-Dhahabī: "he wrote on the foundations of fiqh and its branches" (Siyar A\'lām an-Nubalā\', vol. 10 p. 7). See the Usul al-Fiqh course, lesson 1.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'methodes',
  },
  {
    id: 'imams-methodes-002',
    question: {
      fr: 'Selon Ibn al-\'Arabī, cité par ash-Shāṭibī, à quoi revient l\'istiḥsān chez Mālik et Abū Ḥanīfa ?',
      ar: 'إلى أي شيء يرجع الاستحسان عند مالك وأبي حنيفة بحسب ابن العربي فيما نقله الشاطبي؟',
      en: 'According to Ibn al-\'Arabī, quoted by ash-Shāṭibī, what does istiḥsān amount to for Mālik and Abū Ḥanīfa?',
    },
    options: [
      { id: 'a', text: { fr: 'Agir selon la plus forte de deux preuves', ar: 'العمل بأقوى الدليلين', en: 'Acting on the stronger of two proofs' } },
      { id: 'b', text: { fr: 'Suivre ses préférences personnelles', ar: 'اتباع الهوى والذوق الشخصي', en: 'Following personal preferences' } },
      { id: 'c', text: { fr: 'Rejeter les hadiths', ar: 'رد الأحاديث', en: 'Rejecting the hadiths' } },
      { id: 'd', text: { fr: 'Voter à la majorité', ar: 'التصويت بالأغلبية', en: 'Voting by majority' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ash-Shāṭibī rapporte d\'Ibn al-\'Arabī que ce que l\'on tire de leurs écoles, c\'est qu\'il revient à agir selon la plus forte de deux preuves : « Mālik juge bon de restreindre une règle générale par l\'intérêt, et Abū Ḥanīfa par la parole d\'un seul Compagnon contraire à l\'analogie » (al-Muwāfaqāt). Ash-Shāfi\'ī le critiquait : « l\'istiḥsān n\'est qu\'un plaisir que l\'on se donne » (ar-Risāla, § 1464). Voir le cours d\'Usul al-Fiqh, leçon 7.',
      ar: 'نقل الشاطبي عن ابن العربي أن الذي يستقرأ من مذهبهما أنه يرجع إلى العمل بأقوى الدليلين: ويستحسن مالك أن يخص بالمصلحة، ويستحسن أبو حنيفة أن يخص بقول الواحد من الصحابة الوارد بخلاف القياس (الموافقات). وانتقده الشافعي فقال: وإنما الاستحسان تلذذ (الرسالة، الفقرة 1464). وانظر الدرس السابع من مقرر أصول الفقه.',
      en: 'Ash-Shāṭibī reports from Ibn al-\'Arabī that what is gathered from their schools is that it amounts to acting on the stronger of two proofs: "Mālik deems it good to restrict a general rule by benefit, and Abū Ḥanīfa by the saying of a single Companion contrary to analogy" (al-Muwāfaqāt). Ash-Shāfi\'ī criticised it: "istiḥsān is only taking one\'s pleasure" (ar-Risāla, § 1464). See the Usul al-Fiqh course, lesson 7.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'methodes',
  },
  {
    id: 'imams-methodes-003',
    question: {
      fr: 'Quel était le rapport entre les 4 imams ?',
      ar: 'ما العلاقة بين الأئمة الأربعة؟',
      en: 'What was the relationship between the 4 imams?',
    },
    options: [
      { id: 'a', text: { fr: 'Ils se combattaient', ar: 'كانوا متعادين', en: 'They fought one another' } },
      { id: 'b', text: { fr: 'Ils ne se connaissaient pas', ar: 'لم يعرف بعضهم بعضا', en: 'They did not know one another' } },
      { id: 'c', text: { fr: 'Respect mutuel ; les plus jeunes apprirent des plus anciens', ar: 'احترام متبادل، وتعلم المتأخر من المتقدم', en: 'Mutual respect; the younger learned from the elders' } },
      { id: 'd', text: { fr: 'Ils ont tous vécu exactement à la même époque', ar: 'عاشوا جميعا في الحقبة نفسها تماما', en: 'They all lived at exactly the same time' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ash-Shāfi\'ī apprit de Mālik à Médine et de Muḥammad ibn al-Ḥasan, compagnon d\'Abū Ḥanīfa, à Bagdad ; Aḥmad rapporta d\'ash-Shāfi\'ī (Siyar A\'lām an-Nubalā\', t. 10 p. 6-7). Ash-Shāfi\'ī disait : « Quand on cite les savants, Mālik est l\'étoile » (t. 8 p. 57) ; et Aḥmad : « Il y a six personnes pour qui je prie à l\'aube ; l\'une d\'elles est ash-Shāfi\'ī » (t. 10 p. 45).',
      ar: 'أخذ الشافعي عن مالك بالمدينة، وعن محمد بن الحسن صاحب أبي حنيفة ببغداد، وحدث عنه أحمد بن حنبل (سير أعلام النبلاء، ج 10 ص 6-7). وقال الشافعي: إذا ذكر العلماء فمالك النجم (ج 8 ص 57)، وقال أحمد: ستة أدعو لهم سحرا، أحدهم: الشافعي (ج 10 ص 45).',
      en: 'Ash-Shāfi\'ī learned from Mālik in Medina and from Muḥammad ibn al-Ḥasan, companion of Abū Ḥanīfa, in Baghdad; Aḥmad reported from ash-Shāfi\'ī (Siyar A\'lām an-Nubalā\', vol. 10 p. 6-7). Ash-Shāfi\'ī said: "When the scholars are mentioned, Mālik is the star" (vol. 8 p. 57); and Aḥmad: "There are six people I pray for before dawn; one of them is ash-Shāfi\'ī" (vol. 10 p. 45).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'methodes',
  },
  {
    id: 'imams-methodes-004',
    question: {
      fr: 'Mālik, ash-Shāfi\'ī et Aḥmad ont-ils mis en garde contre le suivi aveugle de leurs avis ?',
      ar: 'هل حذر مالك والشافعي وأحمد من التقليد الأعمى لأقوالهم؟',
      en: 'Did Mālik, ash-Shāfi\'ī and Aḥmad warn against blindly following their opinions?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, ils voulaient être suivis en tout', ar: 'لا، أرادوا أن يتبعوا في كل شيء', en: 'No, they wanted to be followed in everything' } },
      { id: 'b', text: { fr: 'Seul Aḥmad l\'a dit', ar: 'قاله أحمد وحده', en: 'Only Aḥmad said so' } },
      { id: 'c', text: { fr: 'Ils n\'en ont rien dit', ar: 'لم يقولوا في ذلك شيئا', en: 'They said nothing about it' } },
      { id: 'd', text: { fr: 'Oui : chacun a demandé qu\'on fasse passer la Sunna avant sa propre parole', ar: 'نعم: طلب كل منهم أن تقدم السنة على قوله', en: 'Yes: each asked that the Sunna be placed before his own word' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Mālik : « Je ne suis qu\'un homme : je me trompe et j\'ai raison. Examinez mon avis : tout ce qui s\'accorde avec le Livre et la Sunna, prenez-le ; tout ce qui ne s\'y accorde pas, laissez-le » (Ibn \'Abd al-Barr, Jāmi\' Bayān al-\'Ilm). Ash-Shāfi\'ī : « Si vous trouvez dans mon livre quelque chose de contraire à la Sunna du Messager d\'Allah ﷺ, dites ce que dit la Sunna, et laissez ce que j\'ai dit » (al-Bayhaqī, Ma\'rifat as-Sunan wa-l-Āthār). Aḥmad, à Abū Dāwūd : « Ne suis aveuglément aucun d\'eux dans ta religion ; ce qui vient du Prophète ﷺ et de ses Compagnons, prends-le » (Masā\'il al-Imām Aḥmad). Ces paroles ne dispensent pas celui qui ne sait pas de demander aux savants (Usul al-Fiqh, leçon 11).',
      ar: 'قال مالك: إنما أنا بشر أخطئ وأصيب، فانظروا في رأيي، فكلما وافق الكتاب والسنة فخذوا به، وكلما لم يوافق الكتاب والسنة فاتركوه (ابن عبد البر، جامع بيان العلم). وقال الشافعي: إذا وجدتم في كتابي خلاف سنة رسول الله ﷺ فقولوا بسنة رسول الله ﷺ ودعوا ما قلت (البيهقي، معرفة السنن والآثار). وقال أحمد لأبي داود: لا تقلد دينك أحدا من هؤلاء، ما جاء عن النبي ﷺ وأصحابه فخذ به (مسائل الإمام أحمد). ولا تعفي هذه الأقوال من لا يعلم من سؤال العلماء (أصول الفقه، الدرس الحادي عشر).',
      en: 'Mālik: "I am only a man: I err and I am right. Examine my opinion: whatever agrees with the Book and the Sunna, take it; whatever does not agree with them, leave it" (Ibn \'Abd al-Barr, Jāmi\' Bayān al-\'Ilm). Ash-Shāfi\'ī: "If you find in my book anything contrary to the Sunna of the Messenger of Allah ﷺ, say what the Sunna says, and leave what I said" (al-Bayhaqī, Ma\'rifat as-Sunan wa-l-Āthār). Aḥmad, to Abū Dāwūd: "Do not blindly follow any of them in your religion; what comes from the Prophet ﷺ and his Companions, take it" (Masā\'il al-Imām Aḥmad). These words do not exempt the one who does not know from asking scholars (Usul al-Fiqh, lesson 11).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'methodes',
  },
];

// ============================================
// Questions - Diffusion des écoles (Ibn Khaldūn)
// ============================================

const influenceQuestions: ExamQuestion[] = [
  {
    id: 'imams-influence-001',
    question: {
      fr: 'Au VIIIᵉ siècle de l\'hégire, où l\'école ḥanafite était-elle surtout suivie, selon Ibn Khaldūn ?',
      ar: 'أين كان المذهب الحنفي يُتبع في القرن الثامن الهجري بحسب ابن خلدون؟',
      en: 'In the 8th century AH, where was the Ḥanafī school mostly followed, according to Ibn Khaldūn?',
    },
    options: [
      { id: 'a', text: { fr: 'Au Maghreb et en Andalousie', ar: 'في المغرب والأندلس', en: 'In the Maghreb and al-Andalus' } },
      { id: 'b', text: { fr: 'En Irak, chez les musulmans de l\'Inde, de la Chine, de la Transoxiane et dans tous les pays persans', ar: 'في العراق، ومسلمة الهند والصين وما وراء النهر وبلاد العجم كلها', en: 'In Iraq, among the Muslims of India, China, Transoxiana and all the Persian lands' } },
      { id: 'c', text: { fr: 'Seulement en Égypte', ar: 'في مصر وحدها', en: 'Only in Egypt' } },
      { id: 'd', text: { fr: 'Seulement au Ḥijāz', ar: 'في الحجاز وحده', en: 'Only in the Hijaz' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Khaldūn : « Abū Ḥanīfa est suivi aujourd\'hui par les gens de l\'Irak, les musulmans de l\'Inde, de la Chine, de la Transoxiane et de tous les pays des Persans ». Ses disciples furent les compagnons des califes abbassides, et leurs ouvrages et leurs débats se multiplièrent (al-Muqaddima, t. 1 p. 566-568).',
      ar: 'قال ابن خلدون: وأما أبو حنيفة فقلده اليوم أهل العراق ومسلمة الهند والصين وما وراء النهر وبلاد العجم كلها. وكان تلميذه صحابة الخلفاء من بني العباس فكثرت تآليفهم ومناظراتهم (المقدمة، ج 1 ص 566-568).',
      en: 'Ibn Khaldūn: "Abū Ḥanīfa is followed today by the people of Iraq, the Muslims of India, China, Transoxiana and all the lands of the Persians". His disciples were companions of the Abbasid caliphs, and their writings and debates multiplied (al-Muqaddima, vol. 1 p. 566-568).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'influence',
  },
  {
    id: 'imams-influence-002',
    question: {
      fr: 'Selon Ibn Khaldūn, où l\'école mālikite était-elle suivie, et pourquoi ?',
      ar: 'أين كان المذهب المالكي يُتبع بحسب ابن خلدون، ولماذا؟',
      en: 'According to Ibn Khaldūn, where was the Mālikī school followed, and why?',
    },
    options: [
      { id: 'a', text: { fr: 'Au Maghreb et en Andalousie, car leurs voyages d\'étude menaient au Ḥijāz et à Médine', ar: 'في المغرب والأندلس، لأن رحلتهم كانت غالبا إلى الحجاز والمدينة', en: 'In the Maghreb and al-Andalus, because their journeys of study led to the Hijaz and Medina' } },
      { id: 'b', text: { fr: 'En Inde et en Chine, car les commerçants l\'y portèrent', ar: 'في الهند والصين، لأن التجار حملوه إليها', en: 'In India and China, because traders carried it there' } },
      { id: 'c', text: { fr: 'Dans les pays persans, car les califes l\'imposèrent', ar: 'في بلاد العجم، لأن الخلفاء فرضوه', en: 'In the Persian lands, because the caliphs imposed it' } },
      { id: 'd', text: { fr: 'En Transoxiane, car Mālik y vécut', ar: 'فيما وراء النهر، لأن مالكا عاش فيه', en: 'In Transoxiana, because Mālik lived there' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Khaldūn : « Mālik : les gens du Maghreb et de l\'Andalousie s\'attachèrent à son école », « parce que leurs voyages allaient le plus souvent au Ḥijāz, terme de leur route ; et Médine était alors la maison du savoir » (al-Muqaddima, t. 1 p. 566-568).',
      ar: 'قال ابن خلدون: وأما مالك رحمه الله تعالى فاختص بمذهبه أهل المغرب والأندلس، لما أن رحلتهم كانت غالبا إلى الحجاز وهو منتهى سفرهم. والمدينة يومئذ دار العلم (المقدمة، ج 1 ص 566-568).',
      en: 'Ibn Khaldūn: "Mālik: the people of the Maghreb and al-Andalus adopted his school", "because their journeys mostly went to the Hijaz, the end of their road; and Medina was then the house of knowledge" (al-Muqaddima, vol. 1 p. 566-568).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'influence',
  },
  {
    id: 'imams-influence-003',
    question: {
      fr: 'Selon Ibn Khaldūn, où l\'école shāfi\'ite était-elle surtout suivie ?',
      ar: 'أين كان المذهب الشافعي يُتبع بحسب ابن خلدون؟',
      en: 'According to Ibn Khaldūn, where was the Shāfi\'ī school mostly followed?',
    },
    options: [
      { id: 'a', text: { fr: 'En Andalousie', ar: 'في الأندلس', en: 'In al-Andalus' } },
      { id: 'b', text: { fr: 'Au Maghreb', ar: 'في المغرب', en: 'In the Maghreb' } },
      { id: 'c', text: { fr: 'En Égypte plus qu\'ailleurs ; elle s\'était aussi répandue en Irak, au Khorassan et en Transoxiane', ar: 'بمصر أكثر مما سواها، وقد انتشر بالعراق وخراسان وما وراء النهر', en: 'In Egypt more than elsewhere; it had also spread in Iraq, Khurasan and Transoxiana' } },
      { id: 'd', text: { fr: 'Nulle part hors de La Mecque', ar: 'لم يتجاوز مكة', en: 'Nowhere outside Mecca' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Khaldūn : « Ash-Shāfi\'ī : ses disciples sont plus nombreux en Égypte qu\'ailleurs ; son école s\'était répandue en Irak, au Khorassan et en Transoxiane ». Il ajoute que le fiqh d\'Ahl as-Sunna disparut d\'Égypte sous l\'État des \'Ubaydites (Fatimides), puis y revint avec Ṣalāḥ ad-Dīn (al-Muqaddima, t. 1 p. 566-568).',
      ar: 'قال ابن خلدون: وأما الشافعي فمقلدوه بمصر أكثر مما سواها وقد كان انتشر مذهبه بالعراق وخراسان وما وراء النهر. وذكر أن فقه أهل السنة انقرض من مصر بظهور دولة العبيديين، ثم عاد على يد صلاح الدين يوسف بن أيوب (المقدمة، ج 1 ص 566-568).',
      en: 'Ibn Khaldūn: "Ash-Shāfi\'ī: his followers are more numerous in Egypt than elsewhere; his school had spread in Iraq, Khurasan and Transoxiana". He adds that the fiqh of Ahl as-Sunna vanished from Egypt under the state of the \'Ubaydids (Fatimids), then returned with Ṣalāḥ ad-Dīn (al-Muqaddima, vol. 1 p. 566-568).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'influence',
  },
  {
    id: 'imams-influence-004',
    question: {
      fr: 'Selon Ibn Khaldūn, combien de gens suivaient l\'école ḥanbalite, et où ?',
      ar: 'كم كان أتباع المذهب الحنبلي وأين كانوا بحسب ابن خلدون؟',
      en: 'According to Ibn Khaldūn, how many followed the Ḥanbalī school, and where?',
    },
    options: [
      { id: 'a', text: { fr: 'Partout, plus que toutes les autres écoles', ar: 'في كل مكان، أكثر من سائر المذاهب', en: 'Everywhere, more than all other schools' } },
      { id: 'b', text: { fr: 'Au Maghreb surtout', ar: 'في المغرب خاصة', en: 'Mostly in the Maghreb' } },
      { id: 'c', text: { fr: 'En Inde surtout', ar: 'في الهند خاصة', en: 'Mostly in India' } },
      { id: 'd', text: { fr: 'Peu de gens, surtout au Shām et en Irak (Bagdad)', ar: 'قليل، وأكثرهم بالشام والعراق من بغداد ونواحيها', en: 'Few people, mostly in the Shām and Iraq (Baghdad)' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn Khaldūn : « Aḥmad ibn Ḥanbal : ses disciples sont peu nombreux », parce que son école se tient loin de l\'ijtihād par l\'opinion et s\'attache à appuyer les récits les uns par les autres ; « la plupart sont au Shām et en Irak, à Bagdad et dans ses environs » (al-Muqaddima, t. 1 p. 566-568).',
      ar: 'قال ابن خلدون: فأما أحمد بن حنبل فمقلده قليل لبعد مذهبه عن الاجتهاد وأصالته في معاضدة الرواية وللأخبار بعضها ببعض. وأكثرهم بالشام والعراق من بغداد ونواحيها (المقدمة، ج 1 ص 566-568).',
      en: 'Ibn Khaldūn: "Aḥmad ibn Ḥanbal: his followers are few", because his school keeps away from ijtihād by opinion and holds to supporting reports with one another; "most of them are in the Shām and Iraq, in Baghdad and its surroundings" (al-Muqaddima, vol. 1 p. 566-568).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'influence',
  },
];

// ============================================
// Questions - Ouvrages
// ============================================

const ouvragesQuestions: ExamQuestion[] = [
  {
    id: 'imams-ouvrage-001',
    question: {
      fr: 'Un calife voulut suspendre le Muwaṭṭa\' dans la Ka\'ba et obliger les gens à le suivre. Que répondit Mālik ?',
      ar: 'أراد خليفة أن يعلق الموطأ في الكعبة ويحمل الناس على ما فيه. فبم أجاب مالك؟',
      en: 'A caliph wanted to hang the Muwaṭṭa\' in the Ka\'ba and oblige people to follow it. What did Mālik answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Que les Compagnons avaient divergé dans les détails, s\'étaient dispersés, et que chacun se jugeait dans le vrai', ar: 'إن الصحابة اختلفوا في الفروع، وتفرقوا، وكل عند نفسه مصيب', en: 'That the Companions had differed in details, had dispersed, and each considered himself right' } },
      { id: 'b', text: { fr: 'Qu\'il fallait d\'abord le traduire', ar: 'إنه ينبغي أن يترجم أولا', en: 'That it first had to be translated' } },
      { id: 'c', text: { fr: 'Qu\'il accepterait contre une rente', ar: 'إنه يقبل مقابل عطاء', en: 'That he would accept in exchange for a stipend' } },
      { id: 'd', text: { fr: 'Que le Muwaṭṭa\' suffisait sans le Coran', ar: 'إن الموطأ يغني عن القرآن', en: 'That the Muwaṭṭa\' sufficed without the Qur\'an' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik raconte : « Il m\'a consulté sur trois choses : suspendre le Muwaṭṭa\' dans la Ka\'ba et obliger les gens à ce qu\'il contient… J\'ai dit : quant à suspendre le Muwaṭṭa\', les Compagnons ont divergé dans les détails, se sont dispersés, et chacun, à ses propres yeux, était dans le vrai. » Le calife répondit : « Qu\'Allah t\'accorde la réussite. » Adh-Dhahabī juge la chaîne bonne (ḥasan) ; le rapporteur nomme Hārūn ar-Rashīd, mais adh-Dhahabī pense qu\'il s\'est trompé de nom (Siyar A\'lām an-Nubalā\', t. 8 p. 98).',
      ar: 'قال مالك: شاورني هارون الرشيد في ثلاثة: في أن يعلق الموطأ في الكعبة، ويحمل الناس على ما فيه… فقلت: أما تعليق الموطأ، فإن الصحابة اختلفوا في الفروع، وتفرقوا، وكل عند نفسه مصيب. فقال: وفقك الله يا أبا عبد الله. قال الذهبي: هذا إسناد حسن، لكن لعل الراوي وهم في قوله: هارون؛ لأن نافعا قبل خلافة هارون مات (سير أعلام النبلاء، ج 8 ص 98).',
      en: 'Mālik relates: "He consulted me on three things: hanging the Muwaṭṭa\' in the Ka\'ba and obliging people to what it contains… I said: as for hanging the Muwaṭṭa\', the Companions differed in details, dispersed, and each, in his own eyes, was right." The caliph replied: "May Allah grant you success." Adh-Dhahabī grades the chain good (ḥasan); the narrator names Hārūn ar-Rashīd, but adh-Dhahabī thinks he got the name wrong (Siyar A\'lām an-Nubalā\', vol. 8 p. 98).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ouvrages',
  },
  {
    id: 'imams-ouvrage-002',
    question: {
      fr: 'Qui demanda à ash-Shāfi\'ī d\'écrire ar-Risāla ?',
      ar: 'من طلب من الشافعي أن يضع كتاب الرسالة؟',
      en: 'Who asked ash-Shāfi\'ī to write ar-Risāla?',
    },
    options: [
      { id: 'a', text: { fr: 'Le calife Hārūn ar-Rashīd', ar: 'الخليفة هارون الرشيد', en: 'The caliph Hārūn ar-Rashīd' } },
      { id: 'b', text: { fr: '\'Abd ar-Raḥmān ibn Mahdī, savant du hadith', ar: 'عبد الرحمن بن مهدي، إمام الحديث', en: '\'Abd ar-Raḥmān ibn Mahdī, scholar of hadith' } },
      { id: 'c', text: { fr: 'Mālik ibn Anas', ar: 'مالك بن أنس', en: 'Mālik ibn Anas' } },
      { id: 'd', text: { fr: 'Aḥmad ibn Ḥanbal', ar: 'أحمد بن حنبل', en: 'Aḥmad ibn Ḥanbal' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Adh-Dhahabī rapporte qu\'Ibn Mahdī écrivit à ash-Shāfi\'ī, encore jeune, pour lui demander un livre sur le sens du Coran, l\'acceptation des récits, la preuve du consensus, l\'abrogeant et l\'abrogé ; il composa pour lui ar-Risāla. Ibn Mahdī disait : « Je ne fais pas une prière sans y invoquer Allah pour ash-Shāfi\'ī » (Siyar A\'lām an-Nubalā\', t. 10 p. 44).',
      ar: 'روى الذهبي أن عبد الرحمن بن مهدي كتب إلى الشافعي وهو شاب أن يضع له كتابا فيه معاني القرآن، ويجمع قبول الأخبار، وحجة الإجماع، وبيان الناسخ والمنسوخ، فوضع له كتاب الرسالة. وقال ابن مهدي: ما أصلي صلاة إلا وأنا أدعو للشافعي فيها (سير أعلام النبلاء، ج 10 ص 44).',
      en: 'Adh-Dhahabī reports that Ibn Mahdī wrote to ash-Shāfi\'ī, still young, asking him for a book on the meanings of the Qur\'an, the acceptance of reports, the proof of consensus, and the abrogating and abrogated; he composed ar-Risāla for him. Ibn Mahdī used to say: "I do not pray a single prayer without supplicating for ash-Shāfi\'ī in it" (Siyar A\'lām an-Nubalā\', vol. 10 p. 44).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ouvrages',
  },
  {
    id: 'imams-ouvrage-003',
    question: {
      fr: 'Selon Ibn aṣ-Ṣalāḥ, pourquoi les musnads, comme celui d\'Aḥmad, passent-ils après les cinq grands recueils (al-Bukhārī, Muslim, Abū Dāwūd, at-Tirmidhī, an-Nasā\'ī) ?',
      ar: 'لماذا تأخرت المسانيد كمسند أحمد عن الكتب الخمسة عند ابن الصلاح؟',
      en: 'According to Ibn aṣ-Ṣalāḥ, why do the musnads, like Aḥmad\'s, rank after the five great collections (al-Bukhārī, Muslim, Abū Dāwūd, at-Tirmidhī, an-Nasā\'ī)?',
    },
    options: [
      { id: 'a', text: { fr: 'Parce qu\'ils rapportent, sous chaque Compagnon, ses hadiths sans se limiter à ceux qui servent de preuve', ar: 'لأنهم يخرجون في مسند كل صحابي ما رووه من حديثه غير متقيدين بأن يكون محتجا به', en: 'Because they report, under each Companion, his hadiths without limiting themselves to those usable as proof' } },
      { id: 'b', text: { fr: 'Parce que leurs auteurs étaient peu connus', ar: 'لأن مؤلفيها مغمورون', en: 'Because their authors were little known' } },
      { id: 'c', text: { fr: 'Parce qu\'ils ne contiennent aucun hadith authentique', ar: 'لأنها لا تحوي حديثا صحيحا', en: 'Because they contain no authentic hadith' } },
      { id: 'd', text: { fr: 'Parce qu\'ils sont plus courts', ar: 'لأنها أقصر', en: 'Because they are shorter' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn aṣ-Ṣalāḥ : leur règle est de rapporter « sous le nom de chaque Compagnon ce qu\'on a de ses hadiths, sans s\'astreindre à ce que ce soit un hadith qui serve de preuve ; c\'est pourquoi leur rang vient après celui des cinq livres, même s\'il est élevé par la grandeur de leurs auteurs » (Muqaddimat Ibn aṣ-Ṣalāḥ, t. 1 p. 38).',
      ar: 'قال ابن الصلاح: فهذه عادتهم فيها أن يخرجوا في مسند كل صحابي ما رووه من حديثه، غير متقيدين بأن يكون حديثا محتجا به. فلهذا تأخرت مرتبتها - وإن جلت لجلالة مؤلفيها - عن مرتبة الكتب الخمسة (مقدمة ابن الصلاح، ج 1 ص 38).',
      en: 'Ibn aṣ-Ṣalāḥ: their rule is to report "under the name of each Companion what they have of his hadith, without binding themselves to it being a hadith usable as proof; this is why their rank comes after that of the five books, even if it is high through the greatness of their authors" (Muqaddimat Ibn aṣ-Ṣalāḥ, vol. 1 p. 38).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ouvrages',
  },
];

// ============================================
// Questions - Convergences et divergences
// ============================================

const convergenceDivergenceQuestions: ExamQuestion[] = [
  {
    id: 'imams-conv-001',
    question: {
      fr: 'Après un débat avec son élève Yūnus aṣ-Ṣadafī, que lui dit ash-Shāfi\'ī en le retrouvant ?',
      ar: 'ماذا قال الشافعي ليونس الصدفي حين لقيه بعد مناظرة بينهما؟',
      en: 'After a debate with his student Yūnus aṣ-Ṣadafī, what did ash-Shāfi\'ī say to him when they met again?',
    },
    options: [
      { id: 'a', text: { fr: '« Tu as perdu, reconnais-le devant tous »', ar: 'قد غلبتك فاعترف أمام الناس', en: '"You lost, admit it before everyone"' } },
      { id: 'b', text: { fr: '« Ne pouvons-nous pas rester frères, même si nous ne sommes pas d\'accord sur une question ? »', ar: 'ألا يستقيم أن نكون إخوانا وإن لم نتفق في مسألة', en: '"Can we not remain brothers, even if we do not agree on a question?"' } },
      { id: 'c', text: { fr: '« Je ne te parlerai plus »', ar: 'لن أكلمك بعد اليوم', en: '"I will not speak to you again"' } },
      { id: 'd', text: { fr: '« Change d\'école »', ar: 'غير مذهبك', en: '"Change your school"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Yūnus aṣ-Ṣadafī : « Je n\'ai jamais vu d\'homme plus sensé qu\'ash-Shāfi\'ī. Je débattis un jour avec lui sur une question, puis nous nous séparâmes ; il me retrouva, me prit la main et dit : Ô Abū Mūsā, ne pouvons-nous pas rester frères, même si nous ne sommes pas d\'accord sur une question ? » (Siyar A\'lām an-Nubalā\', t. 10 p. 16).',
      ar: 'قال يونس الصدفي: ما رأيت أعقل من الشافعي، ناظرته يوما في مسألة، ثم افترقنا، ولقيني، فأخذ بيدي، ثم قال: يا أبا موسى، ألا يستقيم أن نكون إخوانا وإن لم نتفق في مسألة (سير أعلام النبلاء، ج 10 ص 16).',
      en: 'Yūnus aṣ-Ṣadafī: "I have never seen a man more sensible than ash-Shāfi\'ī. I debated a question with him one day, then we parted; he met me, took my hand and said: O Abū Mūsā, can we not remain brothers, even if we do not agree on a question?" (Siyar A\'lām an-Nubalā\', vol. 10 p. 16).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'convergence-divergence',
  },
  {
    id: 'imams-conv-002',
    question: {
      fr: 'Le jour des Banū Qurayẓa, deux groupes de Compagnons comprirent différemment le même ordre du Prophète ﷺ. Que fit-il ?',
      ar: 'يوم بني قريظة فهم فريقان من الصحابة أمرا واحدا من النبي ﷺ فهمين مختلفين. فماذا فعل؟',
      en: 'On the day of Banū Qurayẓa, two groups of Companions understood the same order of the Prophet ﷺ differently. What did he do?',
    },
    options: [
      { id: 'a', text: { fr: 'Il blâma ceux qui avaient prié en route', ar: 'عنف الذين صلوا في الطريق', en: 'He blamed those who had prayed on the way' } },
      { id: 'b', text: { fr: 'Il ne blâma aucun des deux groupes', ar: 'لم يعنف واحدا منهم', en: 'He did not blame either group' } },
      { id: 'c', text: { fr: 'Il leur ordonna à tous de refaire la prière', ar: 'أمرهم جميعا بإعادة الصلاة', en: 'He ordered them all to repeat the prayer' } },
      { id: 'd', text: { fr: 'Il blâma ceux qui avaient retardé la prière', ar: 'عنف الذين أخروا الصلاة', en: 'He blamed those who had delayed the prayer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Umar rapporte que les uns prièrent le \'Aṣr en route, comprenant que le Prophète ﷺ voulait qu\'ils se hâtent, et que les autres attendirent d\'arriver ; « on le mentionna au Prophète ﷺ, et il ne blâma aucun d\'eux » (al-Bukhārī 946). Le Prophète ﷺ a dit aussi : « Quand le juge juge après avoir fait l\'effort et qu\'il se trompe, il a une récompense » (al-Bukhārī 7352, Muslim 1716).',
      ar: 'روى ابن عمر أن بعضهم صلى العصر في الطريق، وقال بعضهم: لا نصلي حتى نأتيها، « فَذُكِرَ لِلنَّبِيِّ صلى الله عليه وسلم فَلَمْ يُعَنِّفْ وَاحِدًا مِنْهُمْ » (البخاري 946). وقال النبي ﷺ: « إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ » (البخاري 7352، مسلم 1716).',
      en: 'Ibn \'Umar reports that some prayed \'Aṣr on the way, understanding that the Prophet ﷺ wanted them to hurry, while the others waited to arrive; "it was mentioned to the Prophet ﷺ, and he did not blame any of them" (al-Bukhārī 946). The Prophet ﷺ also said: "When a judge judges after making the effort and errs, he has one reward" (al-Bukhārī 7352, Muslim 1716).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'convergence-divergence',
  },
  {
    id: 'imams-conv-003',
    question: {
      fr: 'Que disait l\'imam Aḥmad d\'ash-Shāfi\'ī, dont il ne partageait pas tous les avis ?',
      ar: 'ماذا كان الإمام أحمد يقول في الشافعي مع أنه خالفه في بعض المسائل؟',
      en: 'What did Imam Aḥmad say about ash-Shāfi\'ī, whose every opinion he did not share?',
    },
    options: [
      { id: 'a', text: { fr: '« Je ne prie jamais derrière lui »', ar: 'لا أصلي خلفه أبدا', en: '"I never pray behind him"' } },
      { id: 'b', text: { fr: '« Il y a six personnes pour qui je prie à l\'aube ; l\'une d\'elles est ash-Shāfi\'ī »', ar: 'ستة أدعو لهم سحرا، أحدهم: الشافعي', en: '"There are six people I pray for before dawn; one of them is ash-Shāfi\'ī"' } },
      { id: 'c', text: { fr: '« Ne prenez rien de lui »', ar: 'لا تأخذوا عنه شيئا', en: '"Take nothing from him"' } },
      { id: 'd', text: { fr: 'Il ne l\'a jamais rencontré', ar: 'لم يلقه قط', en: 'He never met him' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Al-Maymūnī rapporte cette parole d\'Aḥmad, et Abū Dāwūd dit : « Je n\'ai jamais vu Aḥmad pencher vers quelqu\'un autant que vers ash-Shāfi\'ī » (Siyar A\'lām an-Nubalā\', t. 10 p. 45). Aḥmad rapporta d\'ash-Shāfi\'ī (t. 10 p. 7).',
      ar: 'قال الميموني: سمعت أحمد بن حنبل يقول: ستة أدعو لهم سحرا، أحدهم: الشافعي. وقال أبو داود: ما رأيت أبا عبد الله يميل إلى أحد ميله إلى الشافعي (سير أعلام النبلاء، ج 10 ص 45). وحدث أحمد عن الشافعي (ج 10 ص 7).',
      en: 'Al-Maymūnī reports this saying of Aḥmad, and Abū Dāwūd said: "I never saw Aḥmad incline towards anyone as much as towards ash-Shāfi\'ī" (Siyar A\'lām an-Nubalā\', vol. 10 p. 45). Aḥmad reported from ash-Shāfi\'ī (vol. 10 p. 7).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'convergence-divergence',
  },
];

// ============================================
// Questions - Choisir un madhab
// ============================================

const choisirMadhabQuestions: ExamQuestion[] = [
  {
    id: 'imams-choisir-001',
    question: {
      fr: 'Que demande le Coran à celui qui ne connaît pas une règle de sa religion ?',
      ar: 'ماذا يأمر القرآن من لا يعلم حكما من أحكام دينه؟',
      en: 'What does the Qur\'an ask of one who does not know a ruling of his religion?',
    },
    options: [
      { id: 'a', text: { fr: 'Choisir l\'avis le plus facile', ar: 'أن يختار الأيسر', en: 'To choose the easiest opinion' } },
      { id: 'b', text: { fr: 'Décider seul, d\'après sa propre lecture du texte', ar: 'أن يقرر وحده بحسب فهمه للنص', en: 'To decide alone, from his own reading of the text' } },
      { id: 'c', text: { fr: 'Interroger les gens de science', ar: 'أن يسأل أهل العلم', en: 'To ask the people of knowledge' } },
      { id: 'd', text: { fr: 'Suivre la majorité de son entourage', ar: 'أن يتبع أكثر من حوله', en: 'To follow the majority of those around him' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '﴿ Demandez donc aux gens du rappel si vous ne savez pas ﴾ [An-Nahl : 43]. Al-Juwaynī compte celui qui demande une fatwa parmi ceux qui suivent un savant (al-Waraqāt). Une école, apprise auprès de ceux qui la connaissent, est une manière d\'interroger les gens de science (Fiqh pratique, leçon 1).',
      ar: 'قال تعالى: ﴿ فَاسْأَلُوا أَهْلَ الذِّكْرِ إِنْ كُنْتُمْ لَا تَعْلَمُونَ ﴾ [النحل: 43]. وقال الجويني: ومن شروط المستفتي أن يكون من أهل التقليد (الورقات). وتعلم المذهب على من يعرفه طريق من طرق سؤال أهل الذكر (الفقه العملي، الدرس الأول).',
      en: '"So ask the people of the message if you do not know" [An-Nahl : 43]. Al-Juwaynī counts the one who asks for a fatwa among those who follow a scholar (al-Waraqāt). A school, learned from those who know it, is one way of asking the people of knowledge (Practical Fiqh, lesson 1).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'choisir-madhab',
  },
  {
    id: 'imams-choisir-002',
    question: {
      fr: 'Que disait Sulaymān at-Taymī de celui qui prend, sur chaque question, la facilité de chaque savant ?',
      ar: 'ماذا قال سليمان التيمي فيمن يأخذ في كل مسألة برخصة كل عالم؟',
      en: 'What did Sulaymān at-Taymī say of one who takes, on every question, every scholar\'s concession?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'il a bien fait', ar: 'إنه أحسن', en: 'That he did well' } },
      { id: 'b', text: { fr: 'Que tout le mal se réunit en lui', ar: 'إنه اجتمع فيه الشر كله', en: 'That all evil gathers in him' } },
      { id: 'c', text: { fr: 'Que c\'est obligatoire pour le débutant', ar: 'إن ذلك واجب على المبتدئ', en: 'That it is obligatory for the beginner' } },
      { id: 'd', text: { fr: 'Que c\'est permis seulement en voyage', ar: 'إن ذلك جائز في السفر فقط', en: 'That it is permitted only when travelling' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Sulaymān at-Taymī à Khālid ibn al-Ḥārith : « Si tu prends la facilité de chaque savant, tout le mal se réunit en toi. » Ibn \'Abd al-Barr ajoute : « C\'est un consensus ; je n\'y connais aucune divergence » (Jāmi\' Bayān al-\'Ilm, n° 1767, t. 2 p. 927).',
      ar: 'قال خالد بن الحارث: قال لي سليمان التيمي: إن أخذت برخصة كل عالم اجتمع فيك الشر كله. قال ابن عبد البر: هذا إجماع لا أعلم فيه خلافا (جامع بيان العلم وفضله، رقم 1767، ج 2 ص 927).',
      en: 'Sulaymān at-Taymī to Khālid ibn al-Ḥārith: "If you take the concession of every scholar, all evil gathers in you." Ibn \'Abd al-Barr adds: "This is a consensus; I know of no disagreement about it" (Jāmi\' Bayān al-\'Ilm, no. 1767, vol. 2 p. 927).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'choisir-madhab',
  },
  {
    id: 'imams-choisir-003',
    question: {
      fr: 'Que reçoit le savant qui fait l\'effort de juger (ijtihād) et se trompe ?',
      ar: 'ماذا ينال العالم الذي يجتهد فيخطئ؟',
      en: 'What does the scholar who makes the effort of judging (ijtihād) and errs receive?',
    },
    options: [
      { id: 'a', text: { fr: 'Un péché', ar: 'إثما', en: 'A sin' } },
      { id: 'b', text: { fr: 'Rien', ar: 'لا شيء', en: 'Nothing' } },
      { id: 'c', text: { fr: 'Une récompense', ar: 'أجرا واحدا', en: 'One reward' } },
      { id: 'd', text: { fr: 'Deux récompenses', ar: 'أجرين', en: 'Two rewards' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le Prophète ﷺ a dit : « Quand le juge juge après avoir fait l\'effort et qu\'il a raison, il a deux récompenses ; quand il juge après avoir fait l\'effort et qu\'il se trompe, il a une récompense » (al-Bukhārī 7352, Muslim 1716). C\'est pourquoi Mālik refusa d\'imposer son Muwaṭṭa\' : les Compagnons avaient divergé dans les détails, « et chacun, à ses propres yeux, était dans le vrai » (Siyar A\'lām an-Nubalā\', t. 8 p. 98).',
      ar: 'قال النبي ﷺ: « إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ » (البخاري 7352، مسلم 1716). ولهذا أبى مالك أن يحمل الناس على الموطأ، وقال: فإن الصحابة اختلفوا في الفروع، وتفرقوا، وكل عند نفسه مصيب (سير أعلام النبلاء، ج 8 ص 98).',
      en: 'The Prophet ﷺ said: "When a judge judges after making the effort and is right, he has two rewards; when he judges after making the effort and errs, he has one reward" (al-Bukhārī 7352, Muslim 1716). This is why Mālik refused to impose his Muwaṭṭa\': the Companions had differed in details, "and each, in his own eyes, was right" (Siyar A\'lām an-Nubalā\', vol. 8 p. 98).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'choisir-madhab',
  },
];

// ============================================
// Assemblage de l'examen COMPLET
// ============================================

const allQuestions: ExamQuestion[] = [
  ...abuHanifaQuestions, // 4 questions
  ...malikQuestions, // 4 questions
  ...shafiQuestions, // 4 questions
  ...ahmadQuestions, // 4 questions
  ...methodesQuestions, // 4 questions
  ...influenceQuestions, // 4 questions
  ...ouvragesQuestions, // 3 questions
  ...convergenceDivergenceQuestions, // 3 questions
  ...choisirMadhabQuestions, // 3 questions
  // Total : 33 questions
];

export const examHistoryImamsFinal: ExamConfig = {
  id: 'exam-history-imams-final',
  type: 'course',
  level: 'intermediate',
  title: {
    fr: 'Examen Complet - Histoire des 4 Imams',
    ar: 'الامتحان الشامل - تاريخ الأئمة الأربعة',
    en: 'Complete Exam - History of the 4 Imams',
  },
  description: {
    fr: "Examen de 26 questions sélectionnées aléatoirement parmi une banque de 33 questions. Couvre la vie et la méthode des 4 grands Imams, d'après le Siyar d'adh-Dhahabī, la Muqaddima d'Ibn Khaldūn et les recueils de hadith.",
    ar: 'امتحان من 26 سؤالاً يتم اختيارها عشوائياً من بنك يضم 33 سؤالاً. يغطي حياة الأئمة الأربعة ومناهجهم، من سير أعلام النبلاء للذهبي ومقدمة ابن خلدون وكتب الحديث.',
    en: "Exam with 26 questions randomly selected from a pool of 33. Covers the lives and methods of the 4 great Imams, from adh-Dhahabī's Siyar, Ibn Khaldūn's Muqaddima and the hadith collections.",
  },
  instructions: {
    fr: "Vous avez 40 minutes pour répondre à 26 questions. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir. Chaque explication indique d'où vient l'information : hadith numéroté, verset, ou ouvrage avec son tome et sa page. Pour aller plus loin, lis ces ouvrages auprès d'un savant ou d'un enseignant de confiance, et pose-lui tes questions.",
    ar: 'لديك 40 دقيقة للإجابة على 26 سؤالاً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح. وكل شرح يذكر مصدر المعلومة: حديثا مرقما، أو آية، أو كتابا بجزئه وصفحته. ولمزيد من الفائدة، اقرأ هذه الكتب على عالم أو معلم موثوق، واسأله عما أشكل عليك.',
    en: 'You have 40 minutes to answer 26 questions. Each question has one correct answer. A score of 70% is required to pass. Each explanation states where the information comes from: a numbered hadith, a verse, or a book with its volume and page. To go further, read these books with a scholar or a trusted teacher, and ask him your questions.',
  },
  courseSlug: 'les-4-grands-imams',
  questionPool: allQuestions,
  questionsPerExam: 26,
  categoryConfig: [
    { category: 'abu-hanifa', count: 3 },
    { category: 'malik', count: 3 },
    { category: 'shafi', count: 3 },
    { category: 'ahmad', count: 3 },
    { category: 'methodes', count: 4 },
    { category: 'influence', count: 3 },
    { category: 'ouvrages', count: 3 },
    { category: 'convergence-divergence', count: 2 },
    { category: 'choisir-madhab', count: 2 },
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
    fr: 'Certificat de réussite - Histoire des 4 Imams',
    ar: 'شهادة النجاح - تاريخ الأئمة الأربعة',
    en: 'Certificate of Achievement - History of the 4 Imams',
  },
  createdAt: '2026-01-31',
};
