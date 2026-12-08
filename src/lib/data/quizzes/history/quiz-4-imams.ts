/**
 * Quiz : Les 4 Grands Imams
 * Réécrit sur le cours vérifié (les-4-grands-imams, leçons 001-012) :
 * chaque explication cite sa source (Siyar, Muqaddima, Raf' al-Malām, al-Bukhārī, Muslim).
 *
 * Questions : 15 (220 points)
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  {
    id: 'history-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Combien d\'écoles de fiqh restent suivies aujourd\'hui, selon adh-Dhahabī ?',
      ar: 'كم مذهبًا فقهيًا بقي متبوعًا اليوم عند الذهبي؟',
      en: 'How many schools of fiqh are still followed today, according to adh-Dhahabī?',
    },
    options: [
      { id: 'a', text: { fr: '2', ar: '٢', en: '2' } },
      { id: 'b', text: { fr: '3', ar: '٣', en: '3' } },
      { id: 'c', text: { fr: '4', ar: '٤', en: '4' } },
      { id: 'd', text: { fr: '5', ar: '٥', en: '5' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Adh-Dhahabī cite al-Awzā\'ī, Sufyān ath-Thawrī et d\'autres imams dont les écoles se sont éteintes, puis constate : « Il ne reste aujourd\'hui que ces quatre écoles » (Siyar A\'lām an-Nubalā\', t. 8 p. 91-92). Ibn Khaldūn dit de même : le suivi des écoles s\'arrêta à ces quatre-là (al-Muqaddima, t. 1 p. 566).',
      ar: 'ذكر الذهبي الأوزاعي وسفيان الثوري وغيرهما ممن اندثرت مذاهبهم، ثم قال: ولم يبق اليوم إلا هذه المذاهب الأربعة (سير أعلام النبلاء، ج 8 ص 91-92). وقال ابن خلدون: ووقف التقليد في الأمصار عند هؤلاء الأربعة (المقدمة، ج 1 ص 566).',
      en: 'Adh-Dhahabī mentions al-Awzā\'ī, Sufyān ath-Thawrī and other imams whose schools died out, then observes: "Today only these four schools remain" (Siyar A\'lām an-Nubalā\', vol. 8 p. 91-92). Ibn Khaldūn says the same: following the schools came to a halt at these four (al-Muqaddima, vol. 1 p. 566).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '001-age-dor',
    },
    points: 10,
    tags: ['history', 'madhahib'],
  },
  {
    id: 'history-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Auprès de quel maître Abū Ḥanīfa apprit-il le fiqh ?',
      ar: 'على من تفقه أبو حنيفة؟',
      en: 'With which teacher did Abū Ḥanīfa learn fiqh?',
    },
    options: [
      { id: 'a', text: { fr: '\'Aṭā\' ibn Abī Rabāḥ', ar: 'عطاء بن أبي رباح', en: '\'Aṭā\' ibn Abī Rabāḥ' } },
      { id: 'b', text: { fr: 'Ḥammād ibn Abī Sulaymān', ar: 'حماد بن أبي سليمان', en: 'Ḥammād ibn Abī Sulaymān' } },
      { id: 'c', text: { fr: 'Nāfi\'', ar: 'نافع', en: 'Nāfi\'' } },
      { id: 'd', text: { fr: 'Az-Zuhrī', ar: 'الزهري', en: 'Az-Zuhrī' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Adh-Dhahabī cite Ḥammād ibn Abī Sulaymān parmi ses maîtres : « auprès de lui, il apprit le fiqh » (Siyar A\'lām an-Nubalā\', t. 6 p. 391). Abū Ḥanīfa raconte qu\'il resta auprès de lui dix-huit ans (t. 6 p. 398). \'Aṭā\', Nāfi\' et az-Zuhrī sont aussi de ses maîtres, mais c\'est auprès de Ḥammād qu\'il se forma au fiqh.',
      ar: 'ذكر الذهبي في شيوخه حماد بن أبي سليمان وقال: وبه تفقه (سير أعلام النبلاء، ج 6 ص 391)، وذكر أبو حنيفة أنه صحبه ثماني عشرة سنة (ج 6 ص 398). وعطاء ونافع والزهري من شيوخه أيضًا، لكنه تفقه بحماد.',
      en: 'Adh-Dhahabī lists Ḥammād ibn Abī Sulaymān among his teachers: "with him he learned fiqh" (Siyar A\'lām an-Nubalā\', vol. 6 p. 391). Abū Ḥanīfa relates that he stayed with him eighteen years (vol. 6 p. 398). \'Aṭā\', Nāfi\' and az-Zuhrī were also his teachers, but it was with Ḥammād that he trained in fiqh.',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '002-maitres-communs',
    },
    points: 10,
    tags: ['history', 'abu-hanifa', 'teachers'],
  },
  {
    id: 'history-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'De quelle ville Mālik fut-il l\'imam ?',
      ar: 'إمام أي مدينة كان مالك؟',
      en: 'Of which city was Mālik the imam?',
    },
    options: [
      { id: 'a', text: { fr: 'Koufa', ar: 'الكوفة', en: 'Kufa' } },
      { id: 'b', text: { fr: 'Bagdad', ar: 'بغداد', en: 'Baghdad' } },
      { id: 'c', text: { fr: 'Médine', ar: 'المدينة', en: 'Medina' } },
      { id: 'd', text: { fr: 'Damas', ar: 'دمشق', en: 'Damascus' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Adh-Dhahabī le présente comme « l\'imam de la Demeure de l\'Hégire » (Siyar A\'lām an-Nubalā\', t. 8 p. 48), c\'est-à-dire Médine. Shu\'ba raconte : « Je vins à Médine un an après la mort de Nāfi\' : le cercle était à Mālik » (t. 8 p. 96).',
      ar: 'قال الذهبي: إمام دار الهجرة (سير أعلام النبلاء، ج 8 ص 48)، أي المدينة. وقال شعبة: أتيت المدينة بعد موت نافع بسنة، فإذا الحلقة لمالك (ج 8 ص 96).',
      en: 'Adh-Dhahabī introduces him as "the imam of the Abode of the Hijra" (Siyar A\'lām an-Nubalā\', vol. 8 p. 48), that is, Medina. Shu\'ba relates: "I came to Medina a year after Nāfi\'\'s death: the circle belonged to Mālik" (vol. 8 p. 96).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '001-age-dor',
    },
    points: 10,
    tags: ['history', 'malik', 'medina'],
  },
  {
    id: 'history-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quel imam a écrit ar-Risāla, sur les fondements du fiqh ?',
      ar: 'أي الأئمة كتب الرسالة في أصول الفقه؟',
      en: 'Which imam wrote ar-Risāla, on the foundations of fiqh?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Ḥanīfa', ar: 'أبو حنيفة', en: 'Abū Ḥanīfa' } },
      { id: 'b', text: { fr: 'Mālik', ar: 'مالك', en: 'Mālik' } },
      { id: 'c', text: { fr: 'Ash-Shāfi\'ī', ar: 'الشافعي', en: 'Ash-Shāfi\'ī' } },
      { id: 'd', text: { fr: 'Aḥmad', ar: 'أحمد', en: 'Aḥmad' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '\'Abd ar-Raḥmān ibn Mahdī écrivit au jeune ash-Shāfi\'ī pour lui demander un livre sur les sens du Coran, l\'acceptation des récits, la preuve du consensus, l\'abrogeant et l\'abrogé : il composa ar-Risāla (Siyar A\'lām an-Nubalā\', t. 10 p. 44). Ibn Khaldūn : « Le premier à écrire sur les fondements du fiqh fut ash-Shāfi\'ī » (al-Muqaddima, t. 1 p. 576).',
      ar: 'كتب عبد الرحمن بن مهدي إلى الشافعي وهو شاب أن يضع له كتابا فيه معاني القرآن وقبول الأخبار وحجة الإجماع والناسخ والمنسوخ، فوضع له الرسالة (سير أعلام النبلاء، ج 10 ص 44). وقال ابن خلدون: وكان أول من كتب فيه الشافعي (المقدمة، ج 1 ص 576).',
      en: '\'Abd ar-Raḥmān ibn Mahdī wrote to the young ash-Shāfi\'ī asking him for a book on the meanings of the Qur\'an, the acceptance of reports, the proof of consensus, the abrogating and the abrogated: he composed ar-Risāla (Siyar A\'lām an-Nubalā\', vol. 10 p. 44). Ibn Khaldūn: "The first to write on the foundations of fiqh was ash-Shāfi\'ī" (al-Muqaddima, vol. 1 p. 576).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '005-methodes',
    },
    points: 10,
    tags: ['history', 'shafii', 'usul'],
  },
  {
    id: 'history-q005',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Aḥmad ibn Ḥanbal a été emprisonné et fouetté parce qu\'il refusait de dire que le Coran est « créé ».',
      ar: 'سُجن أحمد بن حنبل وضُرب لأنه أبى أن يقول إن القرآن مخلوق.',
      en: 'Aḥmad ibn Ḥanbal was imprisoned and flogged because he refused to say that the Qur\'an is "created".',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Interrogé en 218, il répondit : « C\'est la Parole d\'Allah, non créée » (Siyar A\'lām an-Nubalā\', t. 11 p. 239). Fouetté devant le calife al-Mu\'taṣim, il disait : « Donnez-moi quelque chose du Livre d\'Allah ou de la Sunna de Son Messager, et je le dirai » ; son fils Ṣāliḥ compte vingt-huit mois de prison (t. 11 p. 251-252).',
      ar: 'امتُحن سنة ثمان عشرة ومائتين فقال: كلام الله غير مخلوق (سير أعلام النبلاء، ج 11 ص 239). وضُرب بين يدي المعتصم وهو يقول: أعطوني شيئا من كتاب الله أو سنة رسول الله أقول به، وذكر ابنه صالح أن مكثه في السجن كان ثمانية وعشرين شهرا (ج 11 ص 251-252).',
      en: 'Questioned in 218, he answered: "It is the Word of Allah, not created" (Siyar A\'lām an-Nubalā\', vol. 11 p. 239). Flogged before the caliph al-Mu\'taṣim, he would say: "Give me something from the Book of Allah or the Sunna of His Messenger, and I will say it"; his son Ṣāliḥ counts twenty-eight months in prison (vol. 11 p. 251-252).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '004-face-pouvoir',
    },
    points: 10,
    tags: ['history', 'ahmad', 'mihna'],
  },
  {
    id: 'history-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que dit adh-Dhahabī d\'Abū Ḥanīfa ?',
      ar: 'ماذا قال الذهبي في أبي حنيفة؟',
      en: 'What does adh-Dhahabī say of Abū Ḥanīfa?',
    },
    options: [
      { id: 'a', text: { fr: '« Quant au fiqh et à la finesse dans l\'opinion, c\'est à lui qu\'on aboutit »', ar: 'وأما الفقه والتدقيق في الرأي فإليه المنتهى', en: '"As for fiqh and subtlety in opinion, it all comes back to him"' } },
      { id: 'b', text: { fr: 'Il rejetait tous les hadiths', ar: 'كان يرد الأحاديث كلها', en: 'He rejected all hadiths' } },
      { id: 'c', text: { fr: 'Il n\'a jamais cherché les traditions', ar: 'لم يطلب الآثار قط', en: 'He never sought the reports' } },
      { id: 'd', text: { fr: 'Il ignorait l\'analogie', ar: 'كان يجهل القياس', en: 'He knew nothing of analogy' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Adh-Dhahabī : « Il s\'appliqua à chercher les traditions et voyagea pour cela. Quant au fiqh et à la finesse dans l\'opinion et ses subtilités, c\'est à lui qu\'on aboutit ; les gens dépendent de lui en cela » (Siyar A\'lām an-Nubalā\', t. 6 p. 392).',
      ar: 'قال الذهبي: وعني بطلب الآثار، وارتحل في ذلك، وأما الفقه والتدقيق في الرأي وغوامضه، فإليه المنتهى، والناس عليه عيال في ذلك (سير أعلام النبلاء، ج 6 ص 392).',
      en: 'Adh-Dhahabī: "He devoted himself to seeking the reports and travelled for that. As for fiqh and subtlety in opinion and its intricacies, it all comes back to him; people depend on him for that" (Siyar A\'lām an-Nubalā\', vol. 6 p. 392).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '005-methodes',
    },
    points: 15,
    tags: ['history', 'abu-hanifa', 'methodology'],
  },
  {
    id: 'history-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quel est le livre composé par Mālik ?',
      ar: 'ما الكتاب الذي وضعه مالك؟',
      en: 'Which book did Mālik compose?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Umm', ar: 'الأم', en: 'Al-Umm' } },
      { id: 'b', text: { fr: 'Al-Muwaṭṭa\'', ar: 'الموطأ', en: 'Al-Muwaṭṭa\'' } },
      { id: 'c', text: { fr: 'Al-Musnad', ar: 'المسند', en: 'Al-Musnad' } },
      { id: 'd', text: { fr: 'Ar-Risāla', ar: 'الرسالة', en: 'Ar-Risāla' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le calife al-Manṣūr fit dire à Mālik : « Compose un livre sur lequel nous rassemblerons les gens » ; il composa le Muwaṭṭa\' (Siyar A\'lām an-Nubalā\', t. 8 p. 111). Ash-Shāfi\'ī disait : « Il n\'y a pas sur terre de livre de science plus juste que le Muwaṭṭa\' de Mālik », et adh-Dhahabī précise : avant que les deux Ṣaḥīḥ ne soient composés (t. 8 p. 111).',
      ar: 'بعث المنصور إلى مالك: فضع كتابا نجمعهم عليه، فوضع الموطأ (سير أعلام النبلاء، ج 8 ص 111). وقال الشافعي: ما في الأرض كتاب في العلم أكثر صوابا من موطأ مالك، قال الذهبي: هذا قاله قبل أن يؤلف الصحيحان (ج 8 ص 111).',
      en: 'The caliph al-Manṣūr sent word to Mālik: "Compose a book on which we will unite the people"; he composed the Muwaṭṭa\' (Siyar A\'lām an-Nubalā\', vol. 8 p. 111). Ash-Shāfi\'ī used to say: "There is no book of knowledge on earth more correct than the Muwaṭṭa\' of Mālik", and adh-Dhahabī specifies: before the two Ṣaḥīḥs were composed (vol. 8 p. 111).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '007-livres',
    },
    points: 15,
    tags: ['history', 'malik', 'muwatta'],
  },
  {
    id: 'history-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Auprès de qui ash-Shāfi\'ī étudia-t-il à Médine ?',
      ar: 'عمن أخذ الشافعي بالمدينة؟',
      en: 'With whom did ash-Shāfi\'ī study in Medina?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Ḥanīfa', ar: 'أبو حنيفة', en: 'Abū Ḥanīfa' } },
      { id: 'b', text: { fr: 'Mālik', ar: 'مالك', en: 'Mālik' } },
      { id: 'c', text: { fr: 'Aḥmad', ar: 'أحمد', en: 'Aḥmad' } },
      { id: 'd', text: { fr: 'Sufyān ath-Thawrī', ar: 'سفيان الثوري', en: 'Sufyān ath-Thawrī' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'À un peu plus de vingt ans, après avoir déjà donné des fatwas, ash-Shāfi\'ī partit pour Médine et reçut de Mālik le Muwaṭṭa\' en le lui récitant de mémoire ; à Bagdad, il fréquenta ensuite Muḥammad ibn al-Ḥasan (Siyar A\'lām an-Nubalā\', t. 10 p. 6-7). Abū Ḥanīfa était mort l\'année de sa naissance.',
      ar: 'رحل الشافعي وهو ابن نيف وعشرين سنة، وقد أفتى، إلى المدينة، فحمل عن مالك الموطأ عرضه من حفظه، ثم لازم ببغداد محمد بن الحسن (سير أعلام النبلاء، ج 10 ص 6-7). وقد مات أبو حنيفة عام ولد الشافعي.',
      en: 'In his early twenties, having already given fatwas, ash-Shāfi\'ī left for Medina and received the Muwaṭṭa\' from Mālik, reciting it to him from memory; in Baghdad he then attended Muḥammad ibn al-Ḥasan (Siyar A\'lām an-Nubalā\', vol. 10 p. 6-7). Abū Ḥanīfa had died the year he was born.',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '003-rencontres',
    },
    points: 15,
    tags: ['history', 'shafii', 'malik'],
  },
  {
    id: 'history-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que dit adh-Dhahabī du Musnad d\'Aḥmad ?',
      ar: 'ماذا قال الذهبي في مسند أحمد؟',
      en: 'What does adh-Dhahabī say of Aḥmad\'s Musnad?',
    },
    options: [
      { id: 'a', text: { fr: 'Tous ses hadiths sont authentiques', ar: 'كل أحاديثه صحيحة', en: 'All its hadiths are authentic' } },
      { id: 'b', text: { fr: 'Il contient quelques hadiths faibles, « une goutte dans un océan »', ar: 'فيه أحاديث ضعيفة، قطرة في بحر', en: 'It contains some weak hadiths, "a drop in an ocean"' } },
      { id: 'c', text: { fr: 'Il a été composé par Mālik', ar: 'وضعه مالك', en: 'It was composed by Mālik' } },
      { id: 'd', text: { fr: 'Il n\'a jamais été transmis', ar: 'لم ينقل قط', en: 'It was never transmitted' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Adh-Dhahabī : il contient « un certain nombre de hadiths faibles, que l\'on peut rapporter sans qu\'on doive s\'en servir comme preuve, et quelques hadiths qui ressemblent à des inventions ; mais ce n\'est qu\'une goutte dans un océan » (Siyar A\'lām an-Nubalā\', t. 11 p. 329). Son fils \'Abd Allāh le reçut de lui tout entier (t. 13 p. 517).',
      ar: 'قال الذهبي: ففيه جملة من الأحاديث الضعيفة مما يسوغ نقلها، ولا يجب الاحتجاج بها، وفيه أحاديث معدودة شبه موضوعة، ولكنها قطرة في بحر (سير أعلام النبلاء، ج 11 ص 329). ورواه عنه ابنه عبد الله كله (ج 13 ص 517).',
      en: 'Adh-Dhahabī: it contains "a number of weak hadiths, which may be transmitted without being relied upon as proof, and a few hadiths that resemble fabrications; but it is only a drop in an ocean" (Siyar A\'lām an-Nubalā\', vol. 11 p. 329). His son \'Abd Allāh received it from him in its entirety (vol. 13 p. 517).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '007-livres',
    },
    points: 15,
    tags: ['history', 'ahmad', 'musnad'],
  },
  {
    id: 'history-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Pourquoi Mālik refusa-t-il qu\'on impose son Muwaṭṭa\' à tous ?',
      ar: 'لماذا أبى مالك أن يُحمل الناس كلهم على موطئه؟',
      en: 'Why did Mālik refuse to have his Muwaṭṭa\' imposed on everyone?',
    },
    options: [
      { id: 'a', text: { fr: 'Le livre n\'était pas terminé', ar: 'لم يكن الكتاب قد تم', en: 'The book was not finished' } },
      { id: 'b', text: { fr: 'Les Compagnons avaient divergé dans les détails, et chacun se croyait dans le vrai', ar: 'اختلف الصحابة في الفروع وكل عند نفسه مصيب', en: 'The Companions had disagreed on details, and each believed himself right' } },
      { id: 'c', text: { fr: 'Il refusait de parler au calife', ar: 'كان يأبى مكالمة الخليفة', en: 'He refused to speak to the caliph' } },
      { id: 'd', text: { fr: 'Il préférait l\'école de Koufa', ar: 'كان يفضل مذهب الكوفة', en: 'He preferred the school of Kufa' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : « Les Compagnons ont divergé dans les questions de détail, se sont dispersés, et chacun, à ses propres yeux, était dans le vrai. » Adh-Dhahabī juge la chaîne de ce récit bonne (Siyar A\'lām an-Nubalā\', t. 8 p. 98). Le Prophète ﷺ a dit : « Quand le juge juge après avoir fait l\'effort et qu\'il se trompe, il a une récompense » (al-Bukhārī 7352, Muslim 1716).',
      ar: 'قال مالك: فإن الصحابة اختلفوا في الفروع، وتفرقوا، وكل عند نفسه مصيب. وقال الذهبي: هذا إسناد حسن (سير أعلام النبلاء، ج 8 ص 98). وقال النبي ﷺ: وإذا حكم فاجتهد ثم أخطأ فله أجر (البخاري 7352، مسلم 1716).',
      en: 'Mālik: "The Companions disagreed on matters of detail, dispersed, and each, in his own eyes, was right." Adh-Dhahabī judges the chain of this account good (Siyar A\'lām an-Nubalā\', vol. 8 p. 98). The Prophet ﷺ said: "When he judges after striving and errs, he has one reward" (al-Bukhārī 7352, Muslim 1716).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '009-divergences',
    },
    points: 15,
    tags: ['history', 'malik', 'ikhtilaf'],
  },
  {
    id: 'history-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Où ash-Shāfi\'ī finit-il sa vie ?',
      ar: 'أين ختم الشافعي حياته؟',
      en: 'Where did ash-Shāfi\'ī end his life?',
    },
    options: [
      { id: 'a', text: { fr: 'Médine', ar: 'المدينة', en: 'Medina' } },
      { id: 'b', text: { fr: 'Bagdad', ar: 'بغداد', en: 'Baghdad' } },
      { id: 'c', text: { fr: 'En Égypte', ar: 'مصر', en: 'Egypt' } },
      { id: 'd', text: { fr: 'Damas', ar: 'دمشق', en: 'Damascus' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Khaldūn : ash-Shāfi\'ī s\'installa en Égypte chez les Banū \'Abd al-Ḥakam, et des élèves comme al-Buwayṭī et al-Muzanī prirent de lui ; ses disciples y furent plus nombreux qu\'ailleurs (al-Muqaddima, t. 1 p. 567). Il mourut en 204 (Siyar A\'lām an-Nubalā\', t. 10 p. 76).',
      ar: 'قال ابن خلدون: لما نزل على بني عبد الحكم بمصر أخذ عنه جماعة منهم، وكان من تلميذه بها البويطي والمزني، ومقلدوه بمصر أكثر مما سواها (المقدمة، ج 1 ص 567). ومات سنة أربع ومائتين (سير أعلام النبلاء، ج 10 ص 76).',
      en: 'Ibn Khaldūn: ash-Shāfi\'ī settled in Egypt among the Banū \'Abd al-Ḥakam, and students such as al-Buwayṭī and al-Muzanī took from him; his followers were more numerous there than elsewhere (al-Muqaddima, vol. 1 p. 567). He died in 204 (Siyar A\'lām an-Nubalā\', vol. 10 p. 76).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '010-geographie',
    },
    points: 15,
    tags: ['history', 'shafii', 'egypt'],
  },
  {
    id: 'history-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon Ibn Taymiyya, pourquoi un imam reconnu peut-il avoir un avis contraire à un hadith authentique ?',
      ar: 'لماذا يكون لإمام معتبر قول يخالف حديثا صحيحا عند ابن تيمية؟',
      en: 'According to Ibn Taymiyya, why can a recognised imam hold a view contrary to an authentic hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Parce qu\'il méprisait la Sunna', ar: 'لأنه كان يستخف بالسنة', en: 'Because he despised the Sunna' } },
      { id: 'b', text: { fr: 'Parce qu\'il avait une excuse : le plus souvent, le hadith ne lui était pas parvenu', ar: 'لأن له عذرا، وأكثر ذلك أن الحديث لم يبلغه', en: 'Because he had an excuse: most often, the hadith had not reached him' } },
      { id: 'c', text: { fr: 'Parce que son école l\'y obligeait', ar: 'لأن مذهبه ألزمه بذلك', en: 'Because his school obliged him to' } },
      { id: 'd', text: { fr: 'Parce que le calife l\'imposait', ar: 'لأن الخليفة فرضه', en: 'Because the caliph imposed it' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Taymiyya : aucun imam reconnu « ne s\'oppose volontairement au Messager d\'Allah ﷺ dans quoi que ce soit de sa Sunna » ; s\'il a un avis contraire à un hadith authentique, il a une excuse, et la cause la plus fréquente est que le hadith ne lui était pas parvenu, car personne n\'a embrassé tout le hadith (Raf\' al-Malām, t. 1 p. 8-9).',
      ar: 'قال ابن تيمية: ليس أحد من الأئمة المقبولين عند الأمة قبولا عاما يتعمد مخالفة رسول الله ﷺ في شيء من سنته، فإن وجد لأحدهم قول قد جاء حديث صحيح بخلافه فلا بد له من عذر في تركه، وأغلب ذلك أن لا يكون الحديث قد بلغه (رفع الملام، ج 1 ص 8-9).',
      en: 'Ibn Taymiyya: no recognised imam "deliberately opposes the Messenger of Allah ﷺ in anything of his Sunna"; if he holds a view contrary to an authentic hadith, he has an excuse, and the most frequent cause is that the hadith had not reached him, for no one has encompassed all the hadith (Raf\' al-Malām, vol. 1 p. 8-9).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '009-divergences',
    },
    points: 20,
    tags: ['history', 'ikhtilaf', 'raf-al-malam'],
  },
  {
    id: 'history-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelle chaîne al-Bukhārī tenait-il pour la plus authentique ?',
      ar: 'أي إسناد كان البخاري يراه أصح الأسانيد؟',
      en: 'Which chain did al-Bukhārī consider the most authentic?',
    },
    options: [
      { id: 'a', text: { fr: 'Mālik, de Nāfi\', d\'Ibn \'Umar', ar: 'مالك، عن نافع، عن ابن عمر', en: 'Mālik, from Nāfi\', from Ibn \'Umar' } },
      { id: 'b', text: { fr: 'Az-Zuhrī, de \'Urwa, de \'Ā\'isha', ar: 'الزهري، عن عروة، عن عائشة', en: 'Az-Zuhrī, from \'Urwa, from \'Ā\'isha' } },
      { id: 'c', text: { fr: 'Ḥammād, d\'Ibrāhīm, de \'Alqama', ar: 'حماد، عن إبراهيم، عن علقمة', en: 'Ḥammād, from Ibrāhīm, from \'Alqama' } },
      { id: 'd', text: { fr: 'Sufyān, de \'Amr, de Jābir', ar: 'سفيان، عن عمرو، عن جابر', en: 'Sufyān, from \'Amr, from Jābir' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Abū al-\'Abbās as-Sarrāj a entendu al-Bukhārī dire : « La plus authentique des chaînes : Mālik, de Nāfi\', d\'Ibn \'Umar » (Siyar A\'lām an-Nubalā\', t. 8 p. 114). Nāfi\', l\'affranchi d\'Ibn \'Umar, fut aussi l\'un des maîtres d\'Abū Ḥanīfa (t. 6 p. 391).',
      ar: 'قال أبو العباس السراج: سمعت البخاري يقول: أصح الأسانيد: مالك، عن نافع، عن ابن عمر (سير أعلام النبلاء، ج 8 ص 114). ونافع مولى ابن عمر من شيوخ أبي حنيفة أيضا (ج 6 ص 391).',
      en: 'Abū al-\'Abbās as-Sarrāj heard al-Bukhārī say: "The most authentic of chains: Mālik, from Nāfi\', from Ibn \'Umar" (Siyar A\'lām an-Nubalā\', vol. 8 p. 114). Nāfi\', the freed slave of Ibn \'Umar, was also one of Abū Ḥanīfa\'s teachers (vol. 6 p. 391).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '002-maitres-communs',
    },
    points: 20,
    tags: ['history', 'isnad', 'malik'],
  },
  {
    id: 'history-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelle phrase Aḥmad répétait-il pendant qu\'on le fouettait devant al-Mu\'taṣim ?',
      ar: 'ما الكلمة التي كان أحمد يرددها وهو يُضرب بين يدي المعتصم؟',
      en: 'What sentence did Aḥmad repeat while being flogged before al-Mu\'taṣim?',
    },
    options: [
      { id: 'a', text: { fr: '« Donnez-moi quelque chose du Livre d\'Allah ou de la Sunna de Son Messager, et je le dirai »', ar: 'أعطوني شيئا من كتاب الله أو سنة رسول الله أقول به', en: '"Give me something from the Book of Allah or the Sunna of His Messenger, and I will say it"' } },
      { id: 'b', text: { fr: '« Je ne conviens pas »', ar: 'لا أصلح', en: '"I am not fit"' } },
      { id: 'c', text: { fr: '« Je ne sais pas »', ar: 'لا أدري', en: '"I do not know"' } },
      { id: 'd', text: { fr: '« Le Commandeur des croyants est plus capable que moi d\'expier son serment »', ar: 'أمير المؤمنين على كفارة يمينه أقدر مني', en: '"The Commander of the Believers is more able than I to expiate his oath"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Aḥmad l\'a raconté à son fils Ṣāliḥ (Siyar A\'lām an-Nubalā\', t. 11 p. 251). Les autres phrases sont celles d\'autres imams : « Je ne conviens pas » et la réponse sur le serment sont d\'Abū Ḥanīfa devant al-Manṣūr (t. 6 p. 401-402) ; « Je ne sais pas » est la réponse que Mālik donnait si souvent (t. 8 p. 77).',
      ar: 'حدّث به أحمد ابنه صالحا (سير أعلام النبلاء، ج 11 ص 251). والأقوال الأخرى لأئمة آخرين: لا أصلح، وجواب اليمين، قالهما أبو حنيفة للمنصور (ج 6 ص 401-402)؛ ولا أدري كان مالك يكثر منها (ج 8 ص 77).',
      en: 'Aḥmad told it to his son Ṣāliḥ (Siyar A\'lām an-Nubalā\', vol. 11 p. 251). The other sentences belong to other imams: "I am not fit" and the answer about the oath are Abū Ḥanīfa\'s before al-Manṣūr (vol. 6 p. 401-402); "I do not know" is the answer Mālik gave so often (vol. 8 p. 77).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '004-face-pouvoir',
    },
    points: 20,
    tags: ['history', 'ahmad', 'mihna'],
  },
  {
    id: 'history-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quel imam disait : « Je n\'ai jamais débattu avec quelqu\'un pour l\'emporter » ?',
      ar: 'أي الأئمة قال: ما ناظرت أحدا قط على الغلبة؟',
      en: 'Which imam said: "I have never debated with anyone in order to win"?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Ḥanīfa', ar: 'أبو حنيفة', en: 'Abū Ḥanīfa' } },
      { id: 'b', text: { fr: 'Mālik', ar: 'مالك', en: 'Mālik' } },
      { id: 'c', text: { fr: 'Ash-Shāfi\'ī', ar: 'الشافعي', en: 'Ash-Shāfi\'ī' } },
      { id: 'd', text: { fr: 'Aḥmad', ar: 'أحمد', en: 'Aḥmad' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ash-Shāfi\'ī le dit à ar-Rabī\' pendant sa dernière maladie, et ajouta : « J\'aimerais que toutes les créatures apprennent ce savoir, sans que rien n\'en soit attribué à moi » (Siyar A\'lām an-Nubalā\', t. 10 p. 76).',
      ar: 'قال الشافعي للربيع وهو مريض: ما ناظرت أحدا قط على الغلبة، وبودي أن جميع الخلق تعلموا هذا الكتاب -يعني: كتبه- على أن لا ينسب إلي منه شيء (سير أعلام النبلاء، ج 10 ص 76).',
      en: 'Ash-Shāfi\'ī said it to ar-Rabī\' during his last illness, and added: "I would like all creatures to learn this knowledge, without any of it being attributed to me" (Siyar A\'lām an-Nubalā\', vol. 10 p. 76).',
    },
    reference: {
      courseSlug: 'les-4-grands-imams',
      lessonId: '011-critiques',
    },
    points: 20,
    tags: ['history', 'shafii', 'adab'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizHistory4Imams: Quiz = {
  id: 'quiz-history-4-imams',
  type: 'module',
  courseSlug: 'les-4-grands-imams',
  title: {
    fr: 'Quiz : Les 4 Grands Imams',
    ar: 'اختبار: الأئمة الأربعة',
    en: 'Quiz: The 4 Great Imams',
  },
  description: {
    fr: 'Testez vos connaissances sur la vie, les maîtres, les livres et les épreuves des 4 grands imams.',
    ar: 'اختبر معلوماتك في حياة الأئمة الأربعة وشيوخهم وكتبهم ومحنهم.',
    en: 'Test your knowledge of the lives, teachers, books and ordeals of the 4 great imams.',
  },
  instructions: {
    fr: 'Chaque explication indique sa source. Pour aller plus loin, étudie ces sources auprès d\'un maître de confiance.',
    ar: 'كل جواب يذكر مصدره. ولمزيد من الفائدة، ادرس هذه المصادر على شيخ موثوق.',
    en: 'Each explanation gives its source. To go further, study these sources with a trusted teacher.',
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
  updatedAt: '2026-12-08',
};

export default quizHistory4Imams;
