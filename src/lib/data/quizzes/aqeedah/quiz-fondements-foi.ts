/**
 * Quiz Fondements de la Foi — Aqeedah Niveau 1
 *
 * Réécrit le 8 décembre 2026 sur le cours aqeedah-islamique vérifié (leçons 1,
 * 10, 11, 12, 13 et 14, fr/ar/en alignés). Chaque explication cite sa preuve :
 * Coran ou hadith numéroté du corpus. Les leçons du niveau 2 (anges, livres,
 * prophètes, destin) ne sont plus interrogées ici.
 *
 * Niveau : Débutant
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'aqeedah-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Combien y a-t-il de piliers de la foi (arkān al-īmān) ?',
      ar: 'كم عدد أركان الإيمان؟',
      en: 'How many pillars of faith (arkān al-īmān) are there?',
    },
    options: [
      { id: 'a', text: { fr: '5', ar: '٥', en: '5' } },
      { id: 'b', text: { fr: '6', ar: '٦', en: '6' } },
      { id: 'c', text: { fr: '7', ar: '٧', en: '7' } },
      { id: 'd', text: { fr: '4', ar: '٤', en: '4' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Dans le hadith de Jibrīl, le Prophète ﷺ définit la foi : « Que tu croies en Allah, en Ses anges, en Ses Livres, en Ses messagers et au Jour dernier, et que tu croies au destin, en son bien et en son mal » (Muslim 8).',
      ar: 'قال النبي ﷺ في حديث جبريل: « أَنْ تُؤْمِنَ بِاللَّهِ وَمَلاَئِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ » (مسلم 8).',
      en: 'In the hadith of Jibrīl, the Prophet ﷺ defines faith: "That you believe in Allah, His angels, His Books, His messengers and the Last Day, and that you believe in the decree, its good and its evil" (Muslim 8).',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['aqeedah', 'iman', 'piliers'],
  },
  {
    id: 'aqeedah-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quand les croyants divergent sur une question, vers quoi le Coran ordonne-t-il de revenir ?',
      ar: 'إذا تنازع المؤمنون في مسألة، فإلامَ أمر القرآن أن يُرَدّ الأمر؟',
      en: 'When believers disagree on a matter, what does the Qur\'an command them to refer it to?',
    },
    options: [
      { id: 'a', text: { fr: 'À la raison de chacun', ar: 'إلى عقل كل واحد', en: 'To each person\'s reason' } },
      { id: 'b', text: { fr: 'À Allah et au Messager : le Livre et la Sunna', ar: 'إلى الله والرسول: الكتاب والسنة', en: 'To Allah and the Messenger: the Book and the Sunnah' } },
      { id: 'c', text: { fr: 'Aux coutumes des ancêtres', ar: 'إلى عادات الآباء', en: 'To the customs of the forefathers' } },
      { id: 'd', text: { fr: 'Aux rêves et aux inspirations', ar: 'إلى الرؤى والإلهامات', en: 'To dreams and inspirations' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Allah dit : « Puis, si vous vous disputez en quoi que ce soit, renvoyez-le à Allah et au Messager » [An-Nisa\' : 59], c\'est-à-dire à Son Livre et à la Sunna de Son Messager ﷺ.',
      ar: 'قال تعالى: ﴿ فَإِنْ تَنَازَعْتُمْ فِي شَيْءٍ فَرُدُّوهُ إِلَى اللَّهِ وَالرَّسُولِ ﴾ [النساء: 59]، أي إلى كتابه وإلى سنة رسوله ﷺ.',
      en: 'Allah says: "And if you disagree over anything, refer it to Allah and the Messenger" [An-Nisa : 59], that is, to His Book and to the Sunnah of His Messenger ﷺ.',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-011',
    },
    points: 10,
    tags: ['aqeedah', 'sources', 'quran', 'sunna'],
  },
  {
    id: 'aqeedah-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Au Bédouin du Najd qui jurait de ne rien ajouter ni retrancher aux obligations, le Prophète ﷺ a dit : « Il a réussi, s\'il dit vrai. »',
      ar: 'قال النبي ﷺ للأعرابي من أهل نجد الذي حلف ألا يزيد على الفرائض ولا ينقص: « أَفْلَحَ إِنْ صَدَقَ ».',
      en: 'To the Bedouin from Najd who swore to add nothing to the obligations and take nothing away, the Prophet ﷺ said: "He has succeeded, if he is truthful."',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'L\'homme s\'en alla en disant : « Par Allah, je n\'y ajouterai rien et n\'en retrancherai rien », et le Prophète ﷺ dit : « Il a réussi, s\'il dit vrai » (al-Bukhārī 46, Muslim 11). La religion est claire et à la portée de tous.',
      ar: 'أدبر الرجل وهو يقول: « وَاللَّهِ لاَ أَزِيدُ عَلَى هَذَا وَلاَ أَنْقُصُ »، فقال النبي ﷺ: « أَفْلَحَ إِنْ صَدَقَ » (البخاري 46، مسلم 11). فالدين واضح في متناول الجميع.',
      en: 'The man left saying: "By Allah, I will add nothing to this and take nothing away", and the Prophet ﷺ said: "He has succeeded, if he is truthful" (al-Bukhārī 46, Muslim 11). The religion is clear and within everyone\'s reach.',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-012',
    },
    points: 10,
    tags: ['aqeedah', 'clarte'],
  },
  {
    id: 'aqeedah-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quand il envoya Mu\'ādh au Yémen, à quoi le Prophète ﷺ lui ordonna-t-il d\'appeler les gens en premier ?',
      ar: 'لما بعث النبي ﷺ معاذًا إلى اليمن، إلامَ أمره أن يدعوهم أولًا؟',
      en: 'When he sent Mu\'ādh to Yemen, what did the Prophet ﷺ order him to call people to first?',
    },
    options: [
      { id: 'a', text: { fr: 'À la prière', ar: 'إلى الصلاة', en: 'To the prayer' } },
      { id: 'b', text: { fr: 'À la zakāt', ar: 'إلى الزكاة', en: 'To the zakāh' } },
      { id: 'c', text: { fr: 'À l\'adoration d\'Allah', ar: 'إلى عبادة الله', en: 'To the worship of Allah' } },
      { id: 'd', text: { fr: 'Au jeûne', ar: 'إلى الصيام', en: 'To the fast' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Que la première chose à laquelle tu les appelles soit l\'adoration d\'Allah. Quand ils auront connu Allah, informe-les qu\'Allah leur a prescrit cinq prières » (al-Bukhārī 1458, Muslim 19). D\'abord connaître Allah, ensuite la prière.',
      ar: '« فَلْيَكُنْ أَوَّلَ مَا تَدْعُوهُمْ إِلَيْهِ عِبَادَةُ اللَّهِ، فَإِذَا عَرَفُوا اللَّهَ فَأَخْبِرْهُمْ أَنَّ اللَّهَ قَدْ فَرَضَ عَلَيْهِمْ خَمْسَ صَلَوَاتٍ » (البخاري 1458، مسلم 19). معرفة الله أولًا، ثم الصلاة.',
      en: '"Let the first thing you call them to be the worship of Allah. Once they know Allah, inform them that Allah has prescribed five prayers for them" (al-Bukhārī 1458, Muslim 19). First knowing Allah, then the prayer.',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['aqeedah', 'priorite', 'tawhid'],
  },
  {
    id: 'aqeedah-q005',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Selon le Prophète ﷺ, tout nouveau-né naît sur la fiṭra.',
      ar: 'قال النبي ﷺ إن كل مولود يولد على الفطرة.',
      en: 'According to the Prophet ﷺ, every newborn is born upon the fiṭrah.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: '« Tout nouveau-né naît sur la fiṭra ; ce sont ses parents qui en font un juif, un chrétien ou un adorateur du feu » (al-Bukhārī 1358, Muslim 2658). Allah dit : « telle est la nature qu\'Allah a originellement donnée aux hommes » [Ar-Rum : 30].',
      ar: '« كُلُّ مَوْلُودٍ يُولَدُ عَلَى الْفِطْرَةِ، فَأَبَوَاهُ يُهَوِّدَانِهِ أَوْ يُنَصِّرَانِهِ أَوْ يُمَجِّسَانِهِ » (البخاري 1358، مسلم 2658). وقال تعالى: ﴿ فِطْرَتَ اللَّهِ الَّتِي فَطَرَ النَّاسَ عَلَيْهَا ﴾ [الروم: 30].',
      en: '"Every newborn is born upon the fiṭrah; then his parents make him a Jew, a Christian or a Magian" (al-Bukhārī 1358, Muslim 2658). Allah says: "the fitrah of Allah upon which He has created [all] people" [Ar-Rum : 30].',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-010',
    },
    points: 10,
    tags: ['aqeedah', 'fitra', 'preuves'],
  },

  // --- Questions Moyennes (6) ---
  {
    id: 'aqeedah-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'est-ce que le Tawḥīd ar-Rubūbiyya ?',
      ar: 'ما توحيد الربوبية؟',
      en: 'What is Tawḥīd ar-Rubūbiyyah?',
    },
    options: [
      { id: 'a', text: { fr: 'Adorer Allah seul', ar: 'عبادة الله وحده', en: 'Worshipping Allah alone' } },
      { id: 'b', text: { fr: 'Reconnaître qu\'Allah seul crée, pourvoit et gère tout', ar: 'الإقرار بأن الله وحده يخلق ويرزق ويدبر كل شيء', en: 'Acknowledging that Allah alone creates, provides and governs all things' } },
      { id: 'c', text: { fr: 'Affirmer les noms et attributs d\'Allah', ar: 'إثبات أسماء الله وصفاته', en: 'Affirming Allah\'s names and attributes' } },
      { id: 'd', text: { fr: 'Suivre la Sunna du Prophète ﷺ', ar: 'اتباع سنة النبي ﷺ', en: 'Following the Sunnah of the Prophet ﷺ' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Allah demande : « Qui vous attribue de la nourriture du ciel et de la terre ? (…) et qui administre tout ? » Ils diront : « Allah » [Yunus : 31]. Les polythéistes la reconnaissaient [Luqman : 25] : elle ne suffit pas sans l\'adoration d\'Allah seul.',
      ar: 'قال تعالى: ﴿ وَمَنْ يُدَبِّرُ الْأَمْرَ ۚ فَسَيَقُولُونَ اللَّهُ ﴾ [يونس: 31]. وكان المشركون يقرّون به [لقمان: 25]، فلا يكفي دون إفراد الله بالعبادة.',
      en: 'Allah asks: "Who provides for you from the heaven and the earth? (…) and who arranges [every] matter?" They will say, "Allah" [Yunus : 31]. The polytheists acknowledged it [Luqman : 25]: it is not enough without worshipping Allah alone.',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-014',
    },
    points: 15,
    tags: ['aqeedah', 'tawhid', 'rububiyya'],
  },
  {
    id: 'aqeedah-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Dans le hadith de Jibrīl, quelle est la différence entre Islam, Īmān et Iḥsān ?',
      ar: 'ما الفرق في حديث جبريل بين الإسلام والإيمان والإحسان؟',
      en: 'In the hadith of Jibrīl, what is the difference between Islam, Īmān and Iḥsān?',
    },
    options: [
      { id: 'a', text: { fr: 'Ce sont des synonymes', ar: 'هي مترادفات', en: 'They are synonyms' } },
      { id: 'b', text: { fr: 'Islam = actes apparents, Īmān = foi du cœur, Iḥsān = adorer Allah comme si on Le voyait', ar: 'الإسلام = الأعمال الظاهرة، الإيمان = اعتقاد القلب، الإحسان = أن تعبد الله كأنك تراه', en: 'Islam = outward deeds, Īmān = faith of the heart, Iḥsān = worshipping Allah as though you see Him' } },
      { id: 'c', text: { fr: 'Seuls les prophètes atteignent l\'Iḥsān', ar: 'الأنبياء فقط يبلغون الإحسان', en: 'Only prophets reach Iḥsān' } },
      { id: 'd', text: { fr: 'L\'Īmān est facultatif', ar: 'الإيمان اختياري', en: 'Īmān is optional' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Prophète ﷺ définit l\'Islam par les actes (attestation, prière, zakāt, jeûne, pèlerinage), l\'Īmān par les six piliers, et l\'Iḥsān : « que tu adores Allah comme si tu Le voyais ; car si tu ne Le vois pas, Lui te voit » (Muslim 8).',
      ar: 'عرّف النبي ﷺ الإسلام بالأعمال، والإيمان بالأركان الستة، والإحسان: « أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ » (مسلم 8).',
      en: 'The Prophet ﷺ defines Islam by deeds (testimony, prayer, zakāh, fasting, pilgrimage), Īmān by the six pillars, and Iḥsān: "that you worship Allah as though you see Him; for though you do not see Him, He sees you" (Muslim 8).',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-001',
    },
    points: 15,
    tags: ['aqeedah', 'islam', 'iman', 'ihsan'],
  },
  {
    id: 'aqeedah-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'À Qubā\', pendant la prière de l\'aube, un seul homme annonça que la qibla avait changé. Que firent les fidèles ?',
      ar: 'في قباء، أثناء صلاة الصبح، أخبرهم رجل واحد بتحويل القبلة. فماذا فعل المصلون؟',
      en: 'At Qubā\', during the dawn prayer, a single man announced that the qiblah had changed. What did the worshippers do?',
    },
    options: [
      { id: 'a', text: { fr: 'Ils attendirent une confirmation', ar: 'انتظروا التثبت', en: 'They waited for confirmation' } },
      { id: 'b', text: { fr: 'Ils terminèrent la prière vers le Shām', ar: 'أتموا صلاتهم إلى الشام', en: 'They finished the prayer facing Shām' } },
      { id: 'c', text: { fr: 'Ils pivotèrent vers la Ka\'ba au milieu de la prière', ar: 'استداروا إلى الكعبة وهم في صلاتهم', en: 'They turned towards the Ka\'bah in the middle of the prayer' } },
      { id: 'd', text: { fr: 'Ils allèrent interroger le Prophète ﷺ', ar: 'ذهبوا يسألون النبي ﷺ', en: 'They went to ask the Prophet ﷺ' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Leurs visages étaient tournés vers le Shām : ils pivotèrent vers la Ka\'ba » (al-Bukhārī 403). La nouvelle d\'un seul homme digne de confiance suffit : al-Bukhārī a consacré à ce sujet tout un livre de son Ṣaḥīḥ.',
      ar: '« وَكَانَتْ وُجُوهُهُمْ إِلَى الشَّأْمِ، فَاسْتَدَارُوا إِلَى الْكَعْبَةِ » (البخاري 403). فخبر الواحد الثقة حجة، وقد أفرد له البخاري كتابًا من صحيحه.',
      en: '"Their faces were turned towards Shām, and they turned around towards the Ka\'bah" (al-Bukhārī 403). The news of a single trustworthy man suffices: al-Bukhārī devoted a whole book of his Ṣaḥīḥ to this subject.',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-011',
    },
    points: 15,
    tags: ['aqeedah', 'sunna', 'khabar-wahid'],
  },
  {
    id: 'aqeedah-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quels versets firent dire à Jubayr ibn Muṭ\'im, encore polythéiste : « Mon cœur a failli s\'envoler » ?',
      ar: 'ما الآيات التي قال عندها جبير بن مطعم، وهو مشرك: « كاد قلبي أن يطير »؟',
      en: 'Which verses made Jubayr ibn Muṭ\'im, still a polytheist, say: "My heart almost flew"?',
    },
    options: [
      { id: 'a', text: { fr: 'Le verset du Trône', ar: 'آية الكرسي', en: 'The Verse of the Throne' } },
      { id: 'b', text: { fr: '« Ont-ils été créé à partir de rien, ou sont-ils eux les créateurs ? »', ar: '﴿ أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ﴾', en: '"Or were they created by nothing, or were they the creators [of themselves]?"' } },
      { id: 'c', text: { fr: 'La sourate al-Fātiḥa', ar: 'سورة الفاتحة', en: 'Sūrat al-Fātiḥah' } },
      { id: 'd', text: { fr: '« Dis : Il est Allah, Unique »', ar: '﴿ قُلْ هُوَ اللَّهُ أَحَدٌ ﴾', en: '"Say, He is Allah, [who is] One"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Venu à Médine après Badr pour les prisonniers, Jubayr entendit le Prophète ﷺ réciter aṭ-Ṭūr au Maghrib ; arrivé à « Ont-ils été créé à partir de rien… » [At-Tur : 35-36], il dit : « Mon cœur a failli s\'envoler » (al-Bukhārī 3050, 4854).',
      ar: 'سمع جبير النبي ﷺ يقرأ في المغرب بالطور، فلما بلغ: ﴿ أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ﴾ [الطور: 35] قال: « كَادَ قَلْبِي أَنْ يَطِيرَ » (البخاري 3050، 4854).',
      en: 'Having come to Madinah after Badr about the prisoners, Jubayr heard the Prophet ﷺ recite aṭ-Ṭūr at Maghrib; when he reached "Or were they created by nothing…" [At-Tur : 35-36], he said: "My heart almost flew" (al-Bukhārī 3050, 4854).',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-010',
    },
    points: 15,
    tags: ['aqeedah', 'preuves', 'raison'],
  },
  {
    id: 'aqeedah-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Selon Ibn \'Abbās, qui étaient à l\'origine Wadd, Suwā\', Yaghūth, Ya\'ūq et Nasr, les idoles du peuple de Noé ?',
      ar: 'ما أصل ودّ وسواع ويغوث ويعوق ونسر، أصنام قوم نوح، كما قال ابن عباس؟',
      en: 'According to Ibn \'Abbās, who originally were Wadd, Suwā\', Yaghūth, Ya\'ūq and Nasr, the idols of Noah\'s people?',
    },
    options: [
      { id: 'a', text: { fr: 'Des démons', ar: 'شياطين', en: 'Devils' } },
      { id: 'b', text: { fr: 'Des rois tyrans', ar: 'ملوك جبابرة', en: 'Tyrant kings' } },
      { id: 'c', text: { fr: 'Des hommes pieux du peuple de Noé', ar: 'رجال صالحون من قوم نوح', en: 'Righteous men of Noah\'s people' } },
      { id: 'd', text: { fr: 'Des étoiles', ar: 'نجوم', en: 'Stars' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Ce sont les noms d\'hommes pieux du peuple de Noé » : on leur dressa des statues, qui ne furent adorées qu\'une fois cette génération disparue et le savoir effacé (al-Bukhārī 4920). L\'exagération envers les pieux, avec l\'oubli de la science, mène à l\'idolâtrie.',
      ar: '« أَسْمَاءُ رِجَالٍ صَالِحِينَ مِنْ قَوْمِ نُوحٍ »، نُصبت لهم أنصاب فلم تُعبد « حَتَّى إِذَا هَلَكَ أُولَئِكَ وَتَنَسَّخَ الْعِلْمُ عُبِدَتْ » (البخاري 4920).',
      en: '"They are the names of righteous men from the people of Noah": statues were set up for them, which were only worshipped once that generation had passed away and knowledge was forgotten (al-Bukhārī 4920). Excess towards the righteous, with the loss of knowledge, leads to idolatry.',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-013',
    },
    points: 15,
    tags: ['aqeedah', 'deviation', 'ghuluw'],
  },
  {
    id: 'aqeedah-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que dit Salmān à Abū ad-Dardā\', qui jeûnait le jour et veillait la nuit en délaissant sa famille, et que répondit le Prophète ﷺ ?',
      ar: 'ماذا قال سلمان لأبي الدرداء الذي كان يصوم النهار ويقوم الليل ويترك أهله؟ وبماذا أجاب النبي ﷺ؟',
      en: 'What did Salmān tell Abū ad-Dardā\', who fasted by day and stayed up at night neglecting his family, and how did the Prophet ﷺ respond?',
    },
    options: [
      { id: 'a', text: { fr: '« Continue ainsi » ; le Prophète ﷺ l\'approuva', ar: '"استمر على ذلك"، فأقره النبي ﷺ', en: '"Carry on like this"; the Prophet ﷺ approved' } },
      { id: 'b', text: { fr: '« Ton Seigneur, ton âme et ta famille ont chacun un droit sur toi » ; « Salmān a dit vrai »', ar: '« إِنَّ لِرَبِّكَ عَلَيْكَ حَقًّا، وَلِنَفْسِكَ عَلَيْكَ حَقًّا، وَلأَهْلِكَ عَلَيْكَ حَقًّا »؛ « صَدَقَ سَلْمَانُ »', en: '"Your Lord, your soul and your family each have a right over you"; "Salmān has spoken the truth"' } },
      { id: 'c', text: { fr: '« Quitte ta famille pour prier » ; le Prophète ﷺ se tut', ar: '"اترك أهلك للصلاة"، فسكت النبي ﷺ', en: '"Leave your family to pray"; the Prophet ﷺ kept silent' } },
      { id: 'd', text: { fr: '« La prière de nuit est interdite »', ar: '"قيام الليل محرم"', en: '"Night prayer is forbidden"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Salmān lui dit : « Ton Seigneur a un droit sur toi, ton âme a un droit sur toi, ta famille a un droit sur toi : donne à chacun son droit », et le Prophète ﷺ dit : « Salmān a dit vrai » (al-Bukhārī 1968).',
      ar: 'قال له سلمان: « إِنَّ لِرَبِّكَ عَلَيْكَ حَقًّا، وَلِنَفْسِكَ عَلَيْكَ حَقًّا، وَلأَهْلِكَ عَلَيْكَ حَقًّا، فَأَعْطِ كُلَّ ذِي حَقٍّ حَقَّهُ »، فقال النبي ﷺ: « صَدَقَ سَلْمَانُ » (البخاري 1968).',
      en: 'Salmān told him: "Your Lord has a right over you, your soul has a right over you, your family has a right over you: give each one its due", and the Prophet ﷺ said: "Salmān has spoken the truth" (al-Bukhārī 1968).',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-012',
    },
    points: 15,
    tags: ['aqeedah', 'equilibre', 'wasatiyya'],
  },

  // --- Questions Difficiles (4) ---
  {
    id: 'aqeedah-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelle est la position que montrent les textes au sujet des noms et attributs d\'Allah ?',
      ar: 'ما الموقف الذي تدل عليه النصوص في أسماء الله وصفاته؟',
      en: 'What position do the texts show regarding the names and attributes of Allah?',
    },
    options: [
      { id: 'a', text: { fr: 'Les nier', ar: 'نفيها', en: 'Deny them' } },
      { id: 'b', text: { fr: 'Les comparer aux créatures', ar: 'تشبيهها بالمخلوقات', en: 'Compare them to creatures' } },
      { id: 'c', text: { fr: 'Les affirmer sans les comparer et sans chercher leur « comment »', ar: 'إثباتها بلا تمثيل ولا تكييف', en: 'Affirm them without likening them and without seeking their "how"' } },
      { id: 'd', text: { fr: 'Ne rien en dire du tout', ar: 'السكوت عنها مطلقًا', en: 'Say nothing about them at all' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le même verset nie la ressemblance et affirme les attributs : « Il n\'y a rien qui Lui ressemble ; et c\'est Lui l\'Audient, le Clairvoyant » [Ash-Shura : 11]. Et les créatures « ne Le cernent pas de leur science » [Ta-Ha : 110].',
      ar: 'الآية نفسها تنفي المماثلة وتثبت الصفات: ﴿ لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ ﴾ [الشورى: 11]، والخلق ﴿ وَلَا يُحِيطُونَ بِهِ عِلْمًا ﴾ [طه: 110].',
      en: 'The same verse denies likeness and affirms the attributes: "There is nothing like unto Him, and He is the Hearing, the Seeing" [Ash-Shura : 11]. And creatures "do not encompass it in knowledge" [Ta-Ha : 110].',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-014',
    },
    points: 20,
    tags: ['aqeedah', 'asma-sifat'],
  },
  {
    id: 'aqeedah-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Que doit faire celui à qui le démon souffle : « Qui a créé ton Seigneur ? »',
      ar: 'ماذا يفعل من وسوس له الشيطان: « من خلق ربك؟ »',
      en: 'What should a person do when Satan whispers to him: "Who created your Lord?"',
    },
    options: [
      { id: 'a', text: { fr: 'Chercher une réponse chez les philosophes', ar: 'أن يبحث عن جواب عند الفلاسفة', en: 'Look for an answer among the philosophers' } },
      { id: 'b', text: { fr: 'En débattre avec les gens', ar: 'أن يجادل الناس فيه', en: 'Debate it with people' } },
      { id: 'c', text: { fr: 'Chercher refuge auprès d\'Allah et s\'arrêter', ar: 'أن يستعيذ بالله وينتهي', en: 'Seek refuge in Allah and stop' } },
      { id: 'd', text: { fr: 'Cesser de croire jusqu\'à trouver la réponse', ar: 'أن يتوقف عن الإيمان حتى يجد الجواب', en: 'Stop believing until he finds the answer' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quand il en arrive là, qu\'il cherche refuge auprès d\'Allah et qu\'il s\'arrête » (al-Bukhārī 3276) ; « qu\'il dise : J\'ai cru en Allah » (Muslim 134). Allah n\'est pas une créature : « C\'est Lui le Premier » [Al-Hadid : 3].',
      ar: '« فَإِذَا بَلَغَهُ فَلْيَسْتَعِذْ بِاللَّهِ، وَلْيَنْتَهِ » (البخاري 3276)، « فَلْيَقُلْ آمَنْتُ بِاللَّهِ » (مسلم 134). والله ليس مخلوقًا: ﴿ هُوَ الْأَوَّلُ وَالْآخِرُ ﴾ [الحديد: 3].',
      en: '"When he reaches that point, let him seek refuge in Allah and stop" (al-Bukhārī 3276); "let him say: I believe in Allah" (Muslim 134). Allah is not a creature: "He is the First and the Last" [Al-Hadid : 3].',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-010',
    },
    points: 20,
    tags: ['aqeedah', 'preuves', 'waswasa'],
  },
  {
    id: 'aqeedah-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Pourquoi les polythéistes de Quraysh n\'étaient-ils pas musulmans, alors qu\'ils reconnaissaient Allah comme Créateur ?',
      ar: 'لماذا لم يكن مشركو قريش مسلمين مع إقرارهم بأن الله هو الخالق؟',
      en: 'Why were the polytheists of Quraysh not Muslims, although they acknowledged Allah as Creator?',
    },
    options: [
      { id: 'a', text: { fr: 'Ils ne priaient pas', ar: 'لم يكونوا يصلون', en: 'They did not pray' } },
      { id: 'b', text: { fr: 'Ils associaient d\'autres à Allah dans l\'adoration', ar: 'أشركوا غير الله في العبادة', en: 'They associated others with Allah in worship' } },
      { id: 'c', text: { fr: 'Ils ne croyaient pas aux anges', ar: 'لم يؤمنوا بالملائكة', en: 'They did not believe in angels' } },
      { id: 'd', text: { fr: 'Ils ne parlaient pas arabe', ar: 'لم يتكلموا العربية', en: 'They did not speak Arabic' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Si tu leur demandes : Qui a créé les cieux et la terre ?, ils diront, certes : Allah ! » [Luqman : 25]. Mais ils adoraient d\'autres que Lui, alors que tous les messagers ont reçu ce message : « Point de divinité en dehors de Moi. Adorez-Moi donc » [Al-Anbiya\' : 25].',
      ar: '﴿ وَلَئِنْ سَأَلْتَهُمْ مَنْ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ لَيَقُولُنَّ اللَّهُ ﴾ [لقمان: 25]، لكنهم عبدوا معه غيره، والرسل كلهم أوحي إليهم: ﴿ أَنَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدُونِ ﴾ [الأنبياء: 25].',
      en: '"And if you asked them, Who created the heavens and earth? they would surely say, Allah" [Luqman : 25]. But they worshipped others besides Him, whereas all the messengers received this message: "There is no deity except Me, so worship Me" [Al-Anbiya\' : 25].',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-014',
    },
    points: 20,
    tags: ['aqeedah', 'tawhid', 'uluhiyya'],
  },
  {
    id: 'aqeedah-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'En route vers Khaybar, de nouveaux musulmans demandèrent au Prophète ﷺ un arbre « Dhāt Anwāṭ » comme celui des polythéistes. Que répondit-il ?',
      ar: 'في الطريق إلى خيبر، طلب بعض حديثي العهد بالإسلام من النبي ﷺ أن يجعل لهم ذات أنواط كما للمشركين. فبمَ أجاب؟',
      en: 'On the way to Khaybar, some new Muslims asked the Prophet ﷺ for a "Dhāt Anwāṭ" tree like that of the polytheists. What did he answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Il accepta, puisqu\'il ne s\'agissait que d\'y suspendre des armes', ar: 'وافق لأنهم يعلقون عليها السلاح فقط', en: 'He agreed, since it was only for hanging weapons' } },
      { id: 'b', text: { fr: '« C\'est comme ce qu\'a dit le peuple de Moïse : Désigne-nous une divinité semblable à leurs dieux »', ar: '« هَذَا كَمَا قَالَ قَوْمُ مُوسَى اجْعَلْ لَنَا إِلَهًا كَمَا لَهُمْ آلِهَةٌ »', en: '"This is like what the people of Moses said: Make for us a god just as they have gods"' } },
      { id: 'c', text: { fr: 'Il garda le silence', ar: 'سكت', en: 'He remained silent' } },
      { id: 'd', text: { fr: 'Il leur ordonna de planter un autre arbre', ar: 'أمرهم أن يغرسوا شجرة أخرى', en: 'He ordered them to plant another tree' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Gloire à Allah ! C\'est comme ce qu\'a dit le peuple de Moïse : Désigne-nous une divinité semblable à leurs dieux. Par Celui qui tient mon âme dans Sa main, vous suivrez la voie de ceux qui vous ont précédés » (at-Tirmidhī 2180). Imiter les autres nations est une cause de déviation.',
      ar: '« سُبْحَانَ اللَّهِ هَذَا كَمَا قَالَ قَوْمُ مُوسَى اجْعَلْ لَنَا إِلَهًا كَمَا لَهُمْ آلِهَةٌ وَالَّذِي نَفْسِي بِيَدِهِ لَتَرْكَبُنَّ سُنَّةَ مَنْ كَانَ قَبْلَكُمْ » (الترمذي 2180). فالتشبه بالأمم من أسباب الانحراف.',
      en: '"Glory be to Allah! This is like what the people of Moses said: Make for us a god just as they have gods. By the One in whose hand is my soul, you will follow the way of those who came before you" (at-Tirmidhī 2180). Imitating other nations is a cause of deviation.',
    },
    reference: {
      courseSlug: 'aqeedah-islamique',
      lessonId: 'lesson-013',
    },
    points: 20,
    tags: ['aqeedah', 'deviation', 'tashabbuh'],
  },
];

export const quizAqeedahFondements: Quiz = {
  id: 'quiz-aqeedah-fondements',
  type: 'module',
  courseSlug: 'aqeedah-islamique',
  title: {
    fr: 'Quiz : Fondements de la Foi',
    ar: 'اختبار: أصول الإيمان',
    en: 'Quiz: Foundations of Faith',
  },
  description: {
    fr: 'Testez vos connaissances sur les piliers de la foi, les sources de la croyance, les preuves de l\'existence d\'Allah, le Tawḥīd et les causes de la déviation.',
    ar: 'اختبر معلوماتك عن أركان الإيمان، ومصادر العقيدة، وأدلة وجود الله، والتوحيد، وأسباب الانحراف.',
    en: 'Test your knowledge of the pillars of faith, the sources of belief, the proofs of Allah\'s existence, Tawḥīd and the causes of deviation.',
  },
  instructions: {
    fr: 'Répondez à chaque question en choisissant la meilleure réponse. Prenez le temps de lire les explications pour approfondir votre compréhension.',
    ar: 'أجب على كل سؤال باختيار أفضل إجابة. خذ وقتك في قراءة الشروحات لتعميق فهمك.',
    en: 'Answer each question by choosing the best answer. Take time to read the explanations to deepen your understanding.',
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

export default quizAqeedahFondements;
