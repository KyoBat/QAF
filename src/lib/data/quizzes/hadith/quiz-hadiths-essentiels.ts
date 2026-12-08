/**
 * Quiz Hadiths essentiels pour le musulman contemporain
 *
 * Écrit le 8 décembre 2026 sur le cours sciences-hadith vérifié (15 leçons,
 * fr/ar/en alignés) : une question par leçon ; chaque explication cite sa
 * preuve (Coran, hadith numéroté du corpus, ou ouvrage nommé : Jāmi' al-'Ulūm
 * wa-l-Ḥikam d'Ibn Rajab, Fatḥ al-Bārī d'Ibn Ḥajar, Sharḥ Ṣaḥīḥ Muslim et
 * al-Adhkār d'an-Nawawī).
 *
 * Niveau : Débutant à Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Leçon 1 : les intentions ---
  {
    id: 'hadiths-ess-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Selon Ibn Rajab, qu\'est-ce que l\'intention, et faut-il la prononcer ?',
      ar: 'ما النية عند ابن رجب؟ وهل يجب التلفظ بها؟',
      en: 'According to Ibn Rajab, what is the intention, and must it be pronounced?',
    },
    options: [
      { id: 'a', text: { fr: 'Une formule à réciter à voix haute avant chaque adoration', ar: 'عبارة تُقال جهرًا قبل كل عبادة', en: 'A formula to recite aloud before every act of worship' } },
      { id: 'b', text: { fr: 'La visée du cœur ; la prononcer n\'est obligatoire dans aucune adoration', ar: 'قصد القلب، ولا يجب التلفظ بها في شيء من العبادات', en: 'The aim of the heart; pronouncing it is not obligatory in any act of worship' } },
      { id: 'c', text: { fr: 'Un souhait vague qui ne change rien à l\'acte', ar: 'رغبة عامة لا أثر لها في العمل', en: 'A vague wish that changes nothing in the act' } },
      { id: 'd', text: { fr: 'Une promesse faite devant témoins', ar: 'وعد يُقطع أمام الشهود', en: 'A promise made before witnesses' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Rajab (Jāmi\' al-\'Ulūm wa-l-Ḥikam) : « L\'intention, c\'est la visée du cœur, et il n\'est obligatoire dans aucune adoration de prononcer ce qui est dans le cœur. » Le hadith : « Les actes ne valent que par l\'intention » (Muslim 1907 ; al-Bukhārī 1).',
      ar: 'قال ابن رجب في جامع العلوم والحكم: والنية هي قصد القلب، ولا يجب التلفظ بما في القلب في شيء من العبادات. والحديث: « إِنَّمَا الأَعْمَالُ بِالنِّيَّةِ » (مسلم 1907؛ البخاري 1).',
      en: 'Ibn Rajab (Jāmi\' al-\'Ulūm wa-l-Ḥikam): "The intention is the aim of the heart, and it is not obligatory in any act of worship to pronounce what is in the heart." The hadith: "Actions are only by intention" (Muslim 1907; al-Bukhārī 1).',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['hadith', 'niyya', 'intention'],
  },
  // --- Leçon 2 : Jibrīl ---
  {
    id: 'hadiths-ess-q002',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Peut-on être musulman sans être encore un croyant de foi complète (mu\'min) ?',
      ar: 'هل يكون المرء مسلمًا وليس مؤمنًا كامل الإيمان بعد؟',
      en: 'Can one be a Muslim without yet being a believer of complete faith (mu\'min)?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, islam et īmān sont toujours exactement la même chose', ar: 'لا، الإسلام والإيمان شيء واحد دائمًا', en: 'No, islam and iman are always exactly the same thing' } },
      { id: 'b', text: { fr: 'Oui, mais c\'est forcément de l\'hypocrisie', ar: 'نعم، لكنه نفاق بالضرورة', en: 'Yes, but it is necessarily hypocrisy' } },
      { id: 'c', text: { fr: 'Oui : sa foi peut être encore faible alors qu\'il accomplit les actes de l\'Islam, sans être hypocrite', ar: 'نعم: قد يكون إيمانه ضعيفًا وهو يعمل أعمال الإسلام، دون أن يكون منافقًا', en: 'Yes: his faith may still be weak while he performs the acts of Islam, without being a hypocrite' } },
      { id: 'd', text: { fr: 'Oui, à condition de ne pas prier', ar: 'نعم، بشرط ألا يصلي', en: 'Yes, provided he does not pray' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Dis : "Vous n\'avez pas encore la foi. Dites plutôt : Nous nous sommes simplement soumis" » (Al-Hujurat : 14). Ibn Rajab (Jāmi\' al-\'Ulūm wa-l-Ḥikam) : tout musulman n\'est pas un croyant de foi complète, et ces Bédouins n\'étaient pas des hypocrites selon l\'interprétation d\'Ibn \'Abbās. Le Prophète ﷺ dit à Sa\'d : « Ou musulman » (al-Bukhārī 27, Muslim 150).',
      ar: '﴿ قُلْ لَمْ تُؤْمِنُوا وَلَٰكِنْ قُولُوا أَسْلَمْنَا ﴾ (الحجرات: 14). قال ابن رجب في جامع العلوم والحكم: وليس كل مسلم مؤمنًا، فإنه قد يكون الإيمان ضعيفًا؛ ولم يكن هؤلاء الأعراب منافقين بالكلية على أصح التفسيرين، وهو قول ابن عباس. وقال النبي ﷺ لسعد: « أَوْ مُسْلِمًا » (البخاري 27، مسلم 150).',
      en: '"Say, \'You have not [yet] believed; but say [instead], \'We have submitted,\'" (Al-Hujurat: 14). Ibn Rajab (Jāmi\' al-\'Ulūm wa-l-Ḥikam): not every Muslim is a believer of complete faith, and these bedouins were not hypocrites according to the interpretation of Ibn \'Abbās. The Prophet ﷺ said to Sa\'d: "Or a Muslim" (al-Bukhārī 27, Muslim 150).',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: 'lesson-002',
    },
    points: 15,
    tags: ['hadith', 'jibril', 'iman', 'islam'],
  },
  // --- Leçon 3 : vérifier avant de transmettre ---
  {
    id: 'hadiths-ess-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Selon an-Nawawī, rapporter une fausse nouvelle en la croyant vraie, c\'est rapporter un mensonge, même si ce n\'est pas un péché quand on ne l\'a pas fait exprès.',
      ar: 'عند النووي: من نقل خبرًا باطلًا يظنه صحيحًا فقد أخبر بالكذب، وإن لم يأثم إذا لم يتعمد.',
      en: 'According to an-Nawawī, passing on false news while believing it true is passing on a lie, even if it is not a sin when not done on purpose.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'An-Nawawī (Sharḥ Ṣaḥīḥ Muslim) : mentir, c\'est rapporter une chose autrement qu\'elle n\'est, sans condition d\'intention ; mais l\'intention est une condition pour que ce soit un péché. D\'où le hadith : « Il suffit à l\'homme, comme mensonge, de rapporter tout ce qu\'il entend » (Muslim, introduction de son Sahih, n° 5 ; Abū Dāwūd 4992).',
      ar: 'قال النووي في شرح صحيح مسلم: مذهب أهل الحق أن الكذب الإخبار عن الشيء بخلاف ما هو، ولا يشترط فيه التعمد، لكن التعمد شرط في كونه إثمًا. ولذلك قال النبي ﷺ: كفى بالمرء كذبًا أن يحدث بكل ما سمع (مسلم، مقدمة صحيحه، رقم 5؛ أبو داود 4992).',
      en: 'An-Nawawī (Sharḥ Ṣaḥīḥ Muslim): lying is reporting something other than as it is, without any condition of intent; but intent is a condition for it to be a sin. Hence the hadith: "It is enough of a lie for a man to relate everything he hears" (Muslim, introduction of his Sahih, no. 5; Abū Dāwūd 4992).',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: 'lesson-003',
    },
    points: 10,
    tags: ['hadith', 'verification', 'mensonge'],
  },
  // --- Leçon 4 : ne pas se mêler ---
  {
    id: 'hadiths-ess-q004',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Dans la lettre d\'al-Mughīra à Mu\'āwiya, quelles sont les trois choses qu\'Allah a détestées pour nous ?',
      ar: 'في كتاب المغيرة إلى معاوية، ما الأمور الثلاثة التي كرهها الله لنا؟',
      en: 'In al-Mughīra\'s letter to Mu\'āwiya, what are the three things Allah has disliked for us?',
    },
    options: [
      { id: 'a', text: { fr: 'Le « on dit, il a dit », le gaspillage de l\'argent et l\'excès de questions', ar: 'قيل وقال، وإضاعة المال، وكثرة السؤال', en: '"It was said, he said", wasting wealth and asking too many questions' } },
      { id: 'b', text: { fr: 'Le sommeil, le rire et le voyage', ar: 'النوم والضحك والسفر', en: 'Sleep, laughter and travel' } },
      { id: 'c', text: { fr: 'Le commerce, la poésie et la richesse', ar: 'التجارة والشعر والغنى', en: 'Trade, poetry and wealth' } },
      { id: 'd', text: { fr: 'Le silence, la solitude et le jeûne', ar: 'الصمت والعزلة والصيام', en: 'Silence, solitude and fasting' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Allah a détesté pour vous trois choses : le "on dit" et le "il a dit", le gaspillage de l\'argent, et l\'excès de questions » (al-Bukhārī 1477, Muslim 593). An-Nawawī (Sharḥ Ṣaḥīḥ Muslim) : le « on dit, il a dit », c\'est se plonger dans les nouvelles des gens et ce qui ne nous concerne pas de leurs situations.',
      ar: '« إِنَّ اللَّهَ كَرِهَ لَكُمْ ثَلاَثًا قِيلَ وَقَالَ، وَإِضَاعَةَ الْمَالِ، وَكَثْرَةَ السُّؤَالِ » (البخاري 1477، مسلم 593). قال النووي في شرح صحيح مسلم: وأما قيل وقال فهو الخوض في أخبار الناس وحكايات ما لا يعني من أحوالهم وتصرفاتهم.',
      en: '"Allah has disliked three things for you: \'it was said\' and \'he said\', wasting wealth, and asking too many questions" (al-Bukhārī 1477, Muslim 593). An-Nawawī (Sharḥ Ṣaḥīḥ Muslim): "it was said, he said" is plunging into people\'s news and what does not concern us of their situations.',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: 'lesson-004',
    },
    points: 15,
    tags: ['hadith', 'langue', 'curiosite'],
  },
  // --- Leçon 5 : l'affaire du croyant ---
  {
    id: 'hadiths-ess-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Selon le hadith de Ṣuhayb, qu\'est-ce qui fait qu\'un malheur devient un bien pour le croyant ?',
      ar: 'في حديث صهيب، ما الذي يجعل الضراء خيرًا للمؤمن؟',
      en: 'According to the hadith of Ṣuhayb, what makes a misfortune good for the believer?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'oublier au plus vite', ar: 'نسيانها بسرعة', en: 'Forgetting it as quickly as possible' } },
      { id: 'b', text: { fr: 'La patience', ar: 'الصبر', en: 'Patience' } },
      { id: 'c', text: { fr: 'S\'en plaindre à tout le monde', ar: 'الشكوى إلى كل الناس', en: 'Complaining about it to everyone' } },
      { id: 'd', text: { fr: 'Rien : un malheur n\'est jamais un bien', ar: 'لا شيء: الضراء لا تكون خيرًا أبدًا', en: 'Nothing: a misfortune is never good' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« S\'il lui arrive un bonheur, il remercie, et c\'est un bien pour lui ; et s\'il lui arrive un malheur, il patiente, et c\'est un bien pour lui » (Muslim 2999). La patience n\'interdit pas les larmes : le Prophète ﷺ a pleuré son fils Ibrāhīm (al-Bukhārī 1303).',
      ar: '« إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ » (مسلم 2999). والصبر لا يمنع الدموع: « إِنَّ الْعَيْنَ تَدْمَعُ، وَالْقَلْبَ يَحْزَنُ، وَلاَ نَقُولُ إِلاَّ مَا يَرْضَى رَبُّنَا » (البخاري 1303).',
      en: '"If something pleasant befalls him, he gives thanks, and it is good for him; and if something harmful befalls him, he is patient, and it is good for him" (Muslim 2999). Patience does not forbid tears: the Prophet ﷺ wept for his son Ibrāhīm (al-Bukhārī 1303).',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: 'lesson-005',
    },
    points: 10,
    tags: ['hadith', 'sabr', 'shukr'],
  },
  // --- Leçon 6 : l'étranger ---
  {
    id: 'hadiths-ess-q006',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Dans « Sois en ce monde comme un étranger, ou un voyageur de passage », que signifie ce « ou » selon aṭ-Ṭībī, cité par Ibn Ḥajar ?',
      ar: 'في « كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ، أَوْ عَابِرُ سَبِيلٍ »، ما معنى « أو » عند الطيبي كما نقله ابن حجر؟',
      en: 'In "Be in this world as a stranger, or a traveller passing through", what does this "or" mean according to aṭ-Ṭībī, quoted by Ibn Ḥajar?',
    },
    options: [
      { id: 'a', text: { fr: 'Un doute du rapporteur sur le mot exact', ar: 'شك من الراوي في اللفظ', en: 'A doubt of the narrator about the exact word' } },
      { id: 'b', text: { fr: 'Deux images qui disent exactement la même chose', ar: 'صورتان بمعنى واحد تمامًا', en: 'Two images that say exactly the same thing' } },
      { id: 'c', text: { fr: '« Ou plutôt » : il monte d\'un degré, car le voyageur ne s\'arrête pas un instant', ar: 'بمعنى « بل »: ترقٍّ إلى درجة أعلى، لأن عابر السبيل لا يقيم لحظة', en: '"Or rather": he rises one degree, for the traveller does not stop for a moment' } },
      { id: 'd', text: { fr: 'Un choix laissé au croyant entre deux modes de vie opposés', ar: 'تخيير بين نمطين متضادين من الحياة', en: 'A choice left to the believer between two opposite ways of life' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Ḥajar (Fatḥ al-Bārī) rapporte aṭ-Ṭībī : le « ou » n\'exprime pas le doute, et le mieux est de le comprendre comme « ou plutôt ». L\'étranger peut s\'installer quelque temps en terre étrangère ; le voyageur en route vers un pays lointain ne s\'arrête pas. Hadith : al-Bukhārī 6416.',
      ar: 'نقل ابن حجر في فتح الباري قول الطيبي: ليست أو للشك، بل للتخيير والإباحة، والأحسن أن تكون بمعنى بل؛ لأن الغريب قد يسكن في بلد الغربة، بخلاف عابر السبيل القاصد لبلد شاسع. والحديث: « كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ، أَوْ عَابِرُ سَبِيلٍ » (البخاري 6416).',
      en: 'Ibn Ḥajar (Fatḥ al-Bārī) reports aṭ-Ṭībī: the "or" does not express doubt, and it is best understood as "or rather". The stranger may settle for a while in a foreign land; the traveller on his way to a distant land does not stop. Hadith: al-Bukhārī 6416.',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: '006-etranger',
    },
    points: 20,
    tags: ['hadith', 'zuhd', 'dunya'],
  },
  // --- Leçon 7 : la colère ---
  {
    id: 'hadiths-ess-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quel remède à la colère le Prophète ﷺ a-t-il indiqué devant l\'homme au visage rouge de colère (al-Bukhārī 6115) ?',
      ar: 'ما العلاج الذي ذكره النبي ﷺ للرجل الذي احمرّ وجهه من الغضب (البخاري 6115)؟',
      en: 'What remedy for anger did the Prophet ﷺ indicate before the man whose face was red with anger (al-Bukhārī 6115)?',
    },
    options: [
      { id: 'a', text: { fr: 'Faire immédiatement les ablutions', ar: 'الوضوء فورًا', en: 'Making ablution immediately' } },
      { id: 'b', text: { fr: 'Dire : « Je cherche refuge auprès d\'Allah contre le Diable banni »', ar: 'أن يقول: أعوذ بالله من الشيطان الرجيم', en: 'Saying: "I seek refuge in Allah from the accursed devil"' } },
      { id: 'c', text: { fr: 'Crier pour se libérer', ar: 'الصراخ للتنفيس', en: 'Shouting to let it out' } },
      { id: 'd', text: { fr: 'Quitter la ville', ar: 'مغادرة المدينة', en: 'Leaving the city' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Je connais une parole qui ferait partir ce qu\'il ressent, s\'il la disait : "Je cherche refuge auprès d\'Allah contre le Diable banni" » (al-Bukhārī 6115, Muslim 2610). Les ablutions contre la colère reposent sur Abū Dāwūd 4784, dont la chaîne est faible (al-Albānī, Shu\'ayb al-Arna\'ūṭ) : le cours ne les retient pas.',
      ar: '« إِنِّي لأَعْلَمُ كَلِمَةً لَوْ قَالَهَا لَذَهَبَ عَنْهُ مَا يَجِدُ لَوْ قَالَ أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ » (البخاري 6115، مسلم 2610). أما الوضوء عند الغضب فمداره على أبي داود 4784، وإسناده ضعيف (الألباني، شعيب الأرنؤوط)، فلم يعتمده الدرس.',
      en: '"I know a word which, if he said it, would take away what he feels: \'I seek refuge in Allah from the accursed devil\'" (al-Bukhārī 6115, Muslim 2610). Ablution against anger rests on Abū Dāwūd 4784, whose chain is weak (al-Albānī, Shu\'ayb al-Arna\'ūṭ): the course does not retain it.',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: '007-colere',
    },
    points: 15,
    tags: ['hadith', 'colere', 'istiadha'],
  },
  // --- Leçon 8 : aimer pour son frère ---
  {
    id: 'hadiths-ess-q008',
    type: 'boolean',
    difficulty: 'medium',
    question: {
      fr: 'Dans « Aucun de vous ne croit jusqu\'à ce qu\'il aime pour son frère ce qu\'il aime pour lui-même », c\'est la foi elle-même qui est niée : celui qui n\'aime pas pour son frère sort de l\'Islam.',
      ar: 'في حديث « لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ » المنفي أصل الإيمان: فمن لم يحب لأخيه خرج من الإسلام.',
      en: 'In "None of you believes until he loves for his brother what he loves for himself", it is faith itself that is negated: whoever does not love for his brother leaves Islam.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: false,
    explanation: {
      fr: 'Ibn Ḥajar (Fatḥ al-Bārī) : « Ce qui est nié, c\'est la perfection de la foi », comme on dit « Untel n\'est pas un homme ». Ibn Rajab (Jāmi\' al-\'Ulūm wa-l-Ḥikam) : c\'est une qualité obligatoire de la foi ; si elle disparaît, la foi diminue. Hadith : al-Bukhārī 13, Muslim 45.',
      ar: 'قال ابن حجر في فتح الباري: والمراد بالنفي كمال الإيمان، ونفي اسم الشيء على معنى نفي الكمال عنه مستفيض في كلامهم كقولهم: فلان ليس بإنسان. وقال ابن رجب في جامع العلوم والحكم: من جملة خصال الإيمان الواجبة أن يحب المرء لأخيه المؤمن ما يحب لنفسه، فإذا زال ذلك عنه فقد نقص إيمانه. والحديث: البخاري 13، مسلم 45.',
      en: 'Ibn Ḥajar (Fatḥ al-Bārī): "What is negated is the perfection of faith", as one says "So-and-so is not a man". Ibn Rajab (Jāmi\' al-\'Ulūm wa-l-Ḥikam): it is an obligatory quality of faith; if it disappears, faith decreases. Hadith: al-Bukhārī 13, Muslim 45.',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: '008-aimer-frere',
    },
    points: 15,
    tags: ['hadith', 'fraternite', 'iman'],
  },
  // --- Leçon 9 : la langue et la main ---
  {
    id: 'hadiths-ess-q009',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Tu dis de ton frère absent une chose vraie qu\'il détesterait entendre. Qu\'est-ce, d\'après la réponse du Prophète ﷺ ?',
      ar: 'تذكر أخاك الغائب بشيء صحيح فيه يكره أن يُذكر به. ما حكمه بحسب جواب النبي ﷺ؟',
      en: 'You say about your absent brother something true that he would hate to hear. What is it, according to the Prophet\'s ﷺ answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Ce n\'est rien, puisque c\'est vrai', ar: 'لا شيء ما دام صحيحًا', en: 'It is nothing, since it is true' } },
      { id: 'b', text: { fr: 'De la calomnie (buhtān)', ar: 'بهتان', en: 'Slander (buhtān)' } },
      { id: 'c', text: { fr: 'De la médisance (ghība)', ar: 'غيبة', en: 'Backbiting (ghība)' } },
      { id: 'd', text: { fr: 'Un conseil sincère', ar: 'نصيحة', en: 'Sincere advice' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Si ce que tu dis est en lui, tu as médit de lui ; et si ce n\'est pas en lui, tu l\'as calomnié » (Muslim 2589). An-Nawawī (al-Adhkār) n\'admet la parole sur un absent que pour un but légitime inaccessible autrement, dans six cas (se plaindre d\'une injustice, mettre en garde…).',
      ar: '« إِنْ كَانَ فِيهِ مَا تَقُولُ فَقَدِ اغْتَبْتَهُ وَإِنْ لَمْ يَكُنْ فِيهِ فَقَدْ بَهَتَّهُ » (مسلم 2589). وقال النووي في الأذكار: الغيبة وإن كانت محرمة فإنها تباح في أحوال للمصلحة، والمجوّز لها غرض صحيح شرعي لا يمكن الوصول إليه إلا بها، وهو أحد ستة أسباب.',
      en: '"If what you say is in him, you have backbitten him; and if it is not in him, you have slandered him" (Muslim 2589). An-Nawawī (al-Adhkār) allows speaking of an absent person only for a legitimate aim that cannot be reached otherwise, in six cases (complaining of an injustice, warning…).',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: '009-langue-main',
    },
    points: 10,
    tags: ['hadith', 'ghiba', 'langue'],
  },
  // --- Leçon 10 : la naṣīḥa ---
  {
    id: 'hadiths-ess-q010',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon an-Nawawī, quelle place a le hadith « La religion, c\'est la naṣīḥa » ?',
      ar: 'ما منزلة حديث « الدِّينُ النَّصِيحَةُ » عند النووي؟',
      en: 'According to an-Nawawī, what place does the hadith "The religion is sincere counsel" have?',
    },
    options: [
      { id: 'a', text: { fr: 'C\'est l\'un des quatre hadiths qui rassemblent l\'Islam', ar: 'هو أحد الأحاديث الأربعة التي تجمع أمور الإسلام', en: 'It is one of the four hadiths that gather Islam' } },
      { id: 'b', text: { fr: 'L\'Islam tourne sur ce hadith seul', ar: 'مدار الإسلام عليه وحده', en: 'Islam revolves around this hadith alone' } },
      { id: 'c', text: { fr: 'C\'est un hadith faible qu\'il ne retient pas', ar: 'حديث ضعيف لا يعتمده', en: 'It is a weak hadith that he does not retain' } },
      { id: 'd', text: { fr: 'Il ne concerne que les gouvernants', ar: 'يخص ولاة الأمر وحدهم', en: 'It only concerns rulers' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'An-Nawawī (Sharḥ Ṣaḥīḥ Muslim) : « C\'est un hadith d\'une immense importance, et c\'est sur lui que tourne l\'Islam. Quant à ce qu\'ont dit des groupes de savants, qu\'il serait l\'un des quatre hadiths qui rassemblent l\'Islam, il n\'en est rien : l\'Islam tourne sur lui seul. » Hadith : Muslim 55.',
      ar: 'قال النووي في شرح صحيح مسلم: هذا حديث عظيم الشأن وعليه مدار الإسلام، وأما ما قاله جماعات من العلماء أنه أحد أرباع الإسلام، أي أحد الأحاديث الأربعة التي تجمع أمور الإسلام، فليس كما قالوه، بل المدار على هذا وحده. والحديث: « الدِّينُ النَّصِيحَةُ » (مسلم 55).',
      en: 'An-Nawawī (Sharḥ Ṣaḥīḥ Muslim): "It is a hadith of immense importance, and Islam revolves around it. As for what groups of scholars said, that it is one of the four hadiths that gather Islam, it is not so: Islam revolves around this one alone." Hadith: Muslim 55.',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: '010-nasiha',
    },
    points: 20,
    tags: ['hadith', 'nasiha', 'nawawi'],
  },
  // --- Leçon 11 : le tawakkul ---
  {
    id: 'hadiths-ess-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'À Sargh, Abū \'Ubayda reprocha à \'Umar de rentrer pour éviter la peste. Que lui répondit \'Umar ?',
      ar: 'في سرغ أنكر أبو عبيدة على عمر رجوعه اتقاءً للوباء. فبم أجابه عمر؟',
      en: 'At Sargh, Abū \'Ubayda reproached \'Umar for turning back to avoid the plague. What did \'Umar answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Tu as raison, continuons »', ar: '"صدقت، فلنمضِ"', en: '"You are right, let us go on"' } },
      { id: 'b', text: { fr: '« Le destin n\'existe pas »', ar: '"لا قدر"', en: '"There is no destiny"' } },
      { id: 'c', text: { fr: '« Oui, nous fuyons le décret d\'Allah vers le décret d\'Allah »', ar: '"نعم نفرّ من قدر الله إلى قدر الله"', en: '"Yes, we flee from the decree of Allah to the decree of Allah"' } },
      { id: 'd', text: { fr: '« Seuls les faibles prennent des précautions »', ar: '"لا يحتاط إلا الضعفاء"', en: '"Only the weak take precautions"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Oui, nous fuyons le décret d\'Allah vers le décret d\'Allah » (al-Bukhārī 5729). Prendre les moyens ne contredit pas le tawakkul : Ibn Rajab (Jāmi\' al-\'Ulūm wa-l-Ḥikam) dit que l\'effort des membres est une obéissance à Allah, et l\'appui du cœur sur Lui une foi en Lui. Comme les oiseaux qui partent le matin le ventre vide (at-Tirmidhī 2344).',
      ar: '« نَعَمْ نَفِرُّ مِنْ قَدَرِ اللَّهِ إِلَى قَدَرِ اللَّهِ » (البخاري 5729). والأخذ بالأسباب لا ينافي التوكل؛ قال ابن رجب في جامع العلوم والحكم: فالسعي في الأسباب بالجوارح طاعة له، والتوكل بالقلب عليه إيمان به. كالطير: « تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا » (الترمذي 2344).',
      en: '"Yes, we flee from the decree of Allah to the decree of Allah" (al-Bukhārī 5729). Taking the means does not contradict tawakkul: Ibn Rajab (Jāmi\' al-\'Ulūm wa-l-Ḥikam) says that the effort of the limbs is obedience to Allah, and the heart\'s reliance on Him is faith in Him. Like the birds that go out in the morning hungry (at-Tirmidhī 2344).',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: '011-tawakkul',
    },
    points: 15,
    tags: ['hadith', 'tawakkul', 'qadar'],
  },
  // --- Leçon 12 : les cœurs ---
  {
    id: 'hadiths-ess-q012',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Dans « Allah ne regarde pas vos apparences ni vos biens, mais Il regarde vos cœurs et vos actes », que désigne ce « regard » selon an-Nawawī ?',
      ar: 'في حديث « إِنَّ اللَّهَ لاَ يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ »، ما المراد بالنظر عند النووي؟',
      en: 'In "Allah does not look at your forms or your wealth, but He looks at your hearts and your deeds", what does this "look" mean according to an-Nawawī?',
    },
    options: [
      { id: 'a', text: { fr: 'Sa rétribution et Son jugement, selon ce qui est dans le cœur ; Sa vue, elle, embrasse toute chose', ar: 'مجازاته ومحاسبته على ما في القلب، أما رؤيته فمحيطة بكل شيء', en: 'His recompense and His reckoning, according to what is in the heart; His sight encompasses all things' } },
      { id: 'b', text: { fr: 'Qu\'Allah ne voit pas les apparences', ar: 'أن الله لا يرى الظاهر', en: 'That Allah does not see appearances' } },
      { id: 'c', text: { fr: 'Que les actes ne comptent pas', ar: 'أن الأعمال لا عبرة بها', en: 'That deeds do not count' } },
      { id: 'd', text: { fr: 'Le regard des anges', ar: 'نظر الملائكة', en: 'The look of the angels' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'An-Nawawī (Sharḥ Ṣaḥīḥ Muslim) : « Le regard d\'Allah, ici, c\'est Sa rétribution et Son jugement : ils se font selon ce qui est dans le cœur, et non selon les formes extérieures » ; Sa vue embrasse toute chose. Le hadith nomme d\'ailleurs « vos cœurs et vos actes » (Muslim 2564).',
      ar: 'قال النووي في شرح صحيح مسلم: ومعنى نظر الله هنا مجازاته ومحاسبته، أي إنما يكون ذلك على ما في القلب دون الصور الظاهرة، ونظر الله رؤيته محيط بكل شيء. والحديث: « إِنَّ اللَّهَ لاَ يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ » (مسلم 2564).',
      en: 'An-Nawawī (Sharḥ Ṣaḥīḥ Muslim): "Allah\'s look, here, is His recompense and His reckoning: they are according to what is in the heart, not according to outward forms"; His sight encompasses all things. The hadith also names "your hearts and your deeds" (Muslim 2564).',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: '012-coeur',
    },
    points: 15,
    tags: ['hadith', 'coeur', 'nawawi'],
  },
  // --- Leçon 13 : les épreuves ---
  {
    id: 'hadiths-ess-q013',
    type: 'boolean',
    difficulty: 'hard',
    question: {
      fr: 'Selon Ibn Ḥajar, une épreuve n\'efface les péchés que si l\'on patiente.',
      ar: 'عند ابن حجر: لا تكفّر المصيبة الخطايا إلا إذا صبر صاحبها.',
      en: 'According to Ibn Ḥajar, a trial wipes away sins only if one is patient.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: false,
    explanation: {
      fr: 'Ibn Ḥajar (Fatḥ al-Bārī) : « L\'épreuve est une expiation pour un péché qui lui est équivalent ; et par l\'agrément, on est récompensé. » La patience et l\'agrément ajoutent une récompense ; ils ne sont pas la condition de l\'expiation. Hadith : « …pas même une épine qui le pique, sans qu\'Allah n\'efface par cela une partie de ses fautes » (al-Bukhārī 5641, Muslim 2573).',
      ar: 'قال ابن حجر في فتح الباري: والتحقيق أن المصيبة كفارة لذنب يوازيها، وبالرضا يؤجر على ذلك. فالصبر والرضا يزيدان أجرًا، وليسا شرطًا في التكفير. والحديث: « حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلاَّ كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ » (البخاري 5641، مسلم 2573).',
      en: 'Ibn Ḥajar (Fatḥ al-Bārī): "The misfortune is an expiation for a sin equivalent to it; and through contentment, one is rewarded." Patience and contentment add a reward; they are not the condition of expiation. Hadith: "…not even a thorn that pricks him, without Allah expiating some of his faults by it" (al-Bukhārī 5641, Muslim 2573).',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: '013-epreuves',
    },
    points: 20,
    tags: ['hadith', 'epreuves', 'sabr'],
  },
  // --- Leçon 14 : taqwa et bon caractère ---
  {
    id: 'hadiths-ess-q014',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quand an-Nawwās ibn Sam\'ān interrogea le Prophète ﷺ sur la bonté (al-birr), que lui répondit-il ?',
      ar: 'لما سأل النواس بن سمعان النبي ﷺ عن البر، بم أجابه؟',
      en: 'When an-Nawwās ibn Sam\'ān asked the Prophet ﷺ about righteousness (al-birr), what did he answer?',
    },
    options: [
      { id: 'a', text: { fr: 'La bonté, c\'est le bon caractère', ar: 'البر حسن الخلق', en: 'Righteousness is good character' } },
      { id: 'b', text: { fr: 'La bonté, c\'est la richesse', ar: 'البر الغنى', en: 'Righteousness is wealth' } },
      { id: 'c', text: { fr: 'La bonté, c\'est le silence', ar: 'البر الصمت', en: 'Righteousness is silence' } },
      { id: 'd', text: { fr: 'La bonté, c\'est la force physique', ar: 'البر قوة البدن', en: 'Righteousness is physical strength' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« La bonté, c\'est le bon caractère ; et le péché, c\'est ce qui te travaille dans la poitrine et que tu détesterais que les gens découvrent » (Muslim 2553). Et ce qui fait le plus entrer au Paradis : « la crainte d\'Allah et le bon caractère » (at-Tirmidhī 2004).',
      ar: '« الْبِرُّ حُسْنُ الْخُلُقِ وَالإِثْمُ مَا حَاكَ فِي صَدْرِكَ وَكَرِهْتَ أَنْ يَطَّلِعَ عَلَيْهِ النَّاسُ » (مسلم 2553). وأكثر ما يُدخل الناس الجنة: « تَقْوَى اللَّهِ وَحُسْنُ الْخُلُقِ » (الترمذي 2004).',
      en: '"Righteousness is good character; and sin is what stirs in your chest and that you would hate for people to find out about" (Muslim 2553). And what most causes people to enter Paradise: "fear of Allah and good character" (at-Tirmidhī 2004).',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: '014-taqwa',
    },
    points: 10,
    tags: ['hadith', 'akhlaq', 'taqwa'],
  },
  // --- Leçon 15 : la constance ---
  {
    id: 'hadiths-ess-q015',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quelles sont les œuvres les plus aimées d\'Allah ?',
      ar: 'ما أحب الأعمال إلى الله؟',
      en: 'Which deeds are the most beloved to Allah?',
    },
    options: [
      { id: 'a', text: { fr: 'Les plus nombreuses, même si on les abandonne ensuite', ar: 'أكثرها ولو انقطع بعد ذلك', en: 'The most numerous, even if they are abandoned afterwards' } },
      { id: 'b', text: { fr: 'Les plus constantes, même si elles sont peu de chose', ar: 'أدومها وإن قلّ', en: 'The most constant, even if they are small' } },
      { id: 'c', text: { fr: 'Les plus visibles', ar: 'أظهرها للناس', en: 'The most visible' } },
      { id: 'd', text: { fr: 'Les plus difficiles, faites une fois dans sa vie', ar: 'أشقها ولو مرة في العمر', en: 'The hardest, done once in a lifetime' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Les œuvres les plus aimées d\'Allah sont les plus constantes, même si elles sont peu de chose » (Muslim 783 ; al-Bukhārī 6464). An-Nawawī (Sharḥ Ṣaḥīḥ Muslim) : le peu qui dure finit par dépasser de nombreuses fois le beaucoup qui s\'interrompt. \'Abd Allāh ibn \'Amr regretta, devenu vieux, de ne pas avoir accepté l\'allègement du Prophète ﷺ (al-Bukhārī 1975).',
      ar: '« أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ تَعَالَى أَدْوَمُهَا وَإِنْ قَلَّ » (مسلم 783؛ البخاري 6464). قال النووي في شرح صحيح مسلم: ويثمر القليل الدائم بحيث يزيد على الكثير المنقطع أضعافًا كثيرة. وكان عبد الله بن عمرو يقول بعدما كبر: « يَا لَيْتَنِي قَبِلْتُ رُخْصَةَ النَّبِيِّ صلى الله عليه وسلم » (البخاري 1975).',
      en: '"The deeds most beloved to Allah are the most constant, even if they are small" (Muslim 783; al-Bukhārī 6464). An-Nawawī (Sharḥ Ṣaḥīḥ Muslim): the little that lasts ends up exceeding many times over the much that stops. \'Abd Allāh ibn \'Amr, grown old, regretted not having accepted the Prophet\'s ﷺ concession (al-Bukhārī 1975).',
    },
    reference: {
      courseSlug: 'sciences-hadith',
      lessonId: '015-constance',
    },
    points: 10,
    tags: ['hadith', 'constance', 'ibada'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizHadithsEssentiels: Quiz = {
  id: 'quiz-hadiths-essentiels',
  type: 'module',
  courseSlug: 'sciences-hadith',
  title: {
    fr: 'Quiz : Hadiths essentiels pour le musulman contemporain',
    ar: 'اختبار: أحاديث أساسية للمسلم المعاصر',
    en: 'Quiz: Essential Hadiths for the Contemporary Muslim',
  },
  description: {
    fr: 'Une question par leçon : l\'intention, Jibrīl, la vérification, la colère, la fraternité, la naṣīḥa, le tawakkul, les épreuves, la constance…',
    ar: 'سؤال لكل درس: النية، وحديث جبريل، والتثبت، والغضب، والأخوة، والنصيحة، والتوكل، والابتلاء، والمداومة…',
    en: 'One question per lesson: intention, Jibrīl, verification, anger, brotherhood, naṣīḥa, tawakkul, trials, consistency…',
  },
  instructions: {
    fr: 'Chaque explication cite sa preuve : relisez la leçon si une réponse vous surprend.',
    ar: 'كل شرح يذكر دليله: راجع الدرس إذا فاجأك جواب.',
    en: 'Each explanation cites its proof: reread the lesson if an answer surprises you.',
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

export default quizHadithsEssentiels;
