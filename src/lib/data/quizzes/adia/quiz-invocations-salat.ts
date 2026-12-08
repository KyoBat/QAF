/**
 * Quiz ADIA - Module 2 : Les Invocations de la Prière
 *
 * Ce quiz porte sur les trois leçons du module vérifié (invocations-salat) :
 * l'appel à la prière et l'ouverture, le tashahhud et la fin de la prière, les
 * invocations après la prière. Chaque explication cite un hadith authentique
 * numéroté.
 *
 * Niveau : Débutant
 * Questions : 10
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (4) ---
  {
    id: 'adia2-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que dit-on en entendant l\'appel à la prière ?',
      ar: 'ماذا يقول من سمع الأذان؟',
      en: 'What does one say on hearing the call to prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien : on écoute en silence', ar: 'لا شيء، يستمع صامتا', en: 'Nothing: one listens in silence' } },
      { id: 'b', text: { fr: '« Amīn » à la fin', ar: 'آمين في آخره', en: '"Amīn" at the end' } },
      { id: 'c', text: { fr: 'La même chose que le muezzin', ar: 'مثل ما يقول المؤذن', en: 'The same as the muezzin' } },
      { id: 'd', text: { fr: 'La sourate al-Ikhlāṣ', ar: 'سورة الإخلاص', en: 'Sūrat al-Ikhlāṣ' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quand vous entendez l\'appel, dites la même chose que ce que dit le muezzin » (al-Bukhārī 611, Muslim 383).',
      ar: 'قال النبي ﷺ: « إِذَا سَمِعْتُمُ النِّدَاءَ فَقُولُوا مِثْلَ مَا يَقُولُ الْمُؤَذِّنُ » (البخاري 611، مسلم 383).',
      en: '"When you hear the call, say the same as what the muezzin says" (al-Bukhārī 611, Muslim 383).',
    },
    reference: {
      courseSlug: 'invocations-salat',
      lessonId: 'adia-006',
    },
    points: 10,
    tags: ['adia', 'adhan'],
  },
  {
    id: 'adia2-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Par quelles paroles commence le tashahhud enseigné par Ibn Mas\'ūd ?',
      ar: 'بم يبدأ التشهد الذي علّمه ابن مسعود؟',
      en: 'With which words does the tashahhud taught by Ibn Mas\'ūd begin?',
    },
    options: [
      { id: 'a', text: { fr: '« At-taḥiyyātu lillāh, wa ṣ-ṣalawātu wa ṭ-ṭayyibāt »', ar: 'التحيات لله والصلوات والطيبات', en: '"At-taḥiyyātu lillāh, wa ṣ-ṣalawātu wa ṭ-ṭayyibāt"' } },
      { id: 'b', text: { fr: '« Subḥāna rabbiya l-a\'lā »', ar: 'سبحان ربي الأعلى', en: '"Subḥāna rabbiya l-a\'lā"' } },
      { id: 'c', text: { fr: '« Allāhu akbar »', ar: 'الله أكبر', en: '"Allāhu akbar"' } },
      { id: 'd', text: { fr: '« Rabbanā wa laka l-ḥamd »', ar: 'ربنا ولك الحمد', en: '"Rabbanā wa laka l-ḥamd"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Allah est la Paix ; quand l\'un de vous prie, qu\'il dise : At-taḥiyyātu lillāh, wa ṣ-ṣalawātu wa ṭ-ṭayyibāt… » (al-Bukhārī 831, Muslim 402).',
      ar: 'قال النبي ﷺ: « إِنَّ اللَّهَ هُوَ السَّلاَمُ، فَإِذَا صَلَّى أَحَدُكُمْ فَلْيَقُلِ التَّحِيَّاتُ لِلَّهِ، وَالصَّلَوَاتُ وَالطَّيِّبَاتُ » (البخاري 831، مسلم 402).',
      en: '"Allah is Peace; when one of you prays, let him say: At-taḥiyyātu lillāh, wa ṣ-ṣalawātu wa ṭ-ṭayyibāt…" (al-Bukhārī 831, Muslim 402).',
    },
    reference: {
      courseSlug: 'invocations-salat',
      lessonId: 'adia-007',
    },
    points: 10,
    tags: ['adia', 'tashahhud'],
  },
  {
    id: 'adia2-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'En terminant sa prière, le Prophète ﷺ demandait pardon à Allah trois fois.',
      ar: 'كان النبي ﷺ إذا انصرف من صلاته استغفر ثلاثا.',
      en: 'On finishing his prayer, the Prophet ﷺ asked Allah\'s forgiveness three times.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. Thawbān : quand il terminait sa prière, il demandait pardon trois fois, puis disait : « Ô Allah, Tu es la Paix et de Toi vient la paix ; béni sois-Tu, ô Détenteur de la majesté et de la générosité » (Muslim 591).',
      ar: 'صحيح: قال ثوبان: « كَانَ رَسُولُ اللَّهِ ﷺ إِذَا انْصَرَفَ مِنْ صَلاَتِهِ اسْتَغْفَرَ ثَلاَثًا » (مسلم 591).',
      en: 'True. Thawbān: when he finished his prayer, he asked forgiveness three times, then said: "O Allah, You are Peace and from You comes peace; blessed are You, O Possessor of majesty and honour" (Muslim 591).',
    },
    reference: {
      courseSlug: 'invocations-salat',
      lessonId: 'adia-008',
    },
    points: 10,
    tags: ['adia', 'apres-priere', 'istighfar'],
  },
  {
    id: 'adia2-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quelle invocation le Prophète ﷺ disait-il juste après avoir demandé pardon, à la fin de la prière ?',
      ar: 'ما الذكر الذي كان النبي ﷺ يقوله بعد الاستغفار في آخر الصلاة؟',
      en: 'Which invocation did the Prophet ﷺ say right after asking forgiveness, at the end of the prayer?',
    },
    options: [
      { id: 'a', text: { fr: '« Bismillāh »', ar: 'بسم الله', en: '"Bismillāh"' } },
      { id: 'b', text: { fr: '« Sami\'a llāhu li-man ḥamidah »', ar: 'سمع الله لمن حمده', en: '"Sami\'a llāhu li-man ḥamidah"' } },
      { id: 'c', text: { fr: '« Ḥasbunā llāhu wa ni\'ma l-wakīl »', ar: 'حسبنا الله ونعم الوكيل', en: '"Ḥasbunā llāhu wa ni\'ma l-wakīl"' } },
      { id: 'd', text: { fr: '« Allāhumma anta s-salām wa minka s-salām, tabārakta yā dha l-jalāli wa l-ikrām »', ar: 'اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام', en: '"Allāhumma anta s-salām wa minka s-salām, tabārakta yā dha l-jalāli wa l-ikrām"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Ô Allah, Tu es la Paix et de Toi vient la paix ; béni sois-Tu, ô Détenteur de la majesté et de la générosité » (Muslim 591).',
      ar: 'قال: « اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ تَبَارَكْتَ ذَا الْجَلاَلِ وَالإِكْرَامِ » (مسلم 591).',
      en: '"O Allah, You are Peace and from You comes peace; blessed are You, O Possessor of majesty and honour" (Muslim 591).',
    },
    reference: {
      courseSlug: 'invocations-salat',
      lessonId: 'adia-008',
    },
    points: 10,
    tags: ['adia', 'apres-priere'],
  },
  // --- Questions Moyennes (4) ---
  {
    id: 'adia2-q005',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que promet le Prophète ﷺ à celui qui dit, après l\'appel : « Allāhumma rabba hādhihi d-da\'wati t-tāmma… » ?',
      ar: 'ما وعد النبي ﷺ لمن قال بعد النداء: اللهم رب هذه الدعوة التامة...؟',
      en: 'What does the Prophet ﷺ promise to one who says, after the call: "Allāhumma rabba hādhihi d-da\'wati t-tāmma…"?',
    },
    options: [
      { id: 'a', text: { fr: 'Une richesse dans l\'année', ar: 'غنى في سنته', en: 'Wealth within the year' } },
      { id: 'b', text: { fr: 'Sa prière vaudra mille prières', ar: 'صلاته بألف صلاة', en: 'His prayer will be worth a thousand' } },
      { id: 'c', text: { fr: 'Son intercession lui sera due le Jour de la Résurrection', ar: 'حلّت له شفاعته يوم القيامة', en: 'His intercession will be due to him on the Day of Resurrection' } },
      { id: 'd', text: { fr: 'Il sera dispensé de la prière suivante', ar: 'تسقط عنه الصلاة التالية', en: 'He will be exempt from the next prayer' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Celui qui dit en entendant l\'appel : Ô Allah, Seigneur de cet appel parfait et de cette prière qui va être accomplie, accorde à Muḥammad al-wasīla et la prééminence, et ressuscite-le à la station louable que Tu lui as promise, mon intercession lui sera due le Jour de la Résurrection » (al-Bukhārī 614).',
      ar: 'قال النبي ﷺ: « وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ، حَلَّتْ لَهُ شَفَاعَتِي يَوْمَ الْقِيَامَةِ » (البخاري 614).',
      en: '"Whoever says on hearing the call: O Allah, Lord of this perfect call and of the prayer about to be established, grant Muḥammad al-wasīla and excellence, and raise him to the praised station You promised him, my intercession will be due to him on the Day of Resurrection" (al-Bukhārī 614).',
    },
    reference: {
      courseSlug: 'invocations-salat',
      lessonId: 'adia-006',
    },
    points: 15,
    tags: ['adia', 'adhan', 'wasila'],
  },
  {
    id: 'adia2-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Après avoir répondu au muezzin, on prie sur le Prophète ﷺ. Que reçoit celui qui prie une fois sur lui ?',
      ar: 'بعد إجابة المؤذن يصلى على النبي ﷺ. فما أجر من صلى عليه مرة؟',
      en: 'After answering the muezzin, one sends prayers on the Prophet ﷺ. What does one receive for praying on him once?',
    },
    options: [
      { id: 'a', text: { fr: 'Une bonne action seulement', ar: 'حسنة واحدة فقط', en: 'Only one good deed' } },
      { id: 'b', text: { fr: 'Allah prie sur lui dix fois', ar: 'صلى الله عليه بها عشرا', en: 'Allah sends prayers on him ten times' } },
      { id: 'c', text: { fr: 'Le pardon de toute sa vie', ar: 'مغفرة عمره كله', en: 'Forgiveness for his whole life' } },
      { id: 'd', text: { fr: 'Rien de particulier', ar: 'لا شيء خاص', en: 'Nothing in particular' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Puis priez sur moi, car celui qui prie sur moi une fois, Allah prie sur lui dix fois ; puis demandez pour moi à Allah al-wasīla » (Muslim 384).',
      ar: 'قال النبي ﷺ: « ثُمَّ صَلُّوا عَلَىَّ فَإِنَّهُ مَنْ صَلَّى عَلَىَّ صَلاَةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا » (مسلم 384).',
      en: '"Then send prayers on me, for whoever sends one prayer on me, Allah sends ten upon him; then ask Allah for al-wasīla for me" (Muslim 384).',
    },
    reference: {
      courseSlug: 'invocations-salat',
      lessonId: 'adia-006',
    },
    points: 15,
    tags: ['adia', 'salat-ala-nabi'],
  },
  {
    id: 'adia2-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Au dernier tashahhud, contre quelles quatre choses le Prophète ﷺ a-t-il demandé de chercher refuge auprès d\'Allah ?',
      ar: 'من أي أربع أمر النبي ﷺ أن يُستعاذ بالله في التشهد الأخير؟',
      en: 'In the final tashahhud, from which four things did the Prophet ﷺ tell us to seek refuge with Allah?',
    },
    options: [
      { id: 'a', text: { fr: 'La faim, le froid, la peur et la pauvreté', ar: 'الجوع والبرد والخوف والفقر', en: 'Hunger, cold, fear and poverty' } },
      { id: 'b', text: { fr: 'Le châtiment de l\'Enfer, le châtiment de la tombe, l\'épreuve de la vie et de la mort, le mal du faux messie', ar: 'عذاب جهنم وعذاب القبر وفتنة المحيا والممات وشر فتنة المسيح الدجال', en: 'The punishment of Hell, the punishment of the grave, the trial of life and death, the evil of the false messiah' } },
      { id: 'c', text: { fr: 'Les djinns, la magie, le mauvais œil et l\'envie', ar: 'الجن والسحر والعين والحسد', en: 'Jinn, magic, the evil eye and envy' } },
      { id: 'd', text: { fr: 'La paresse, l\'avarice, la lâcheté et la vieillesse', ar: 'الكسل والبخل والجبن والهرم', en: 'Laziness, miserliness, cowardice and old age' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Quand l\'un de vous a fini le dernier tashahhud, qu\'il cherche refuge auprès d\'Allah contre quatre : Ô Allah, je cherche refuge auprès de Toi contre le châtiment de l\'Enfer, le châtiment de la tombe, l\'épreuve de la vie et de la mort, et le mal du faux messie » (Muslim 588).',
      ar: 'قال النبي ﷺ: « فَلْيَسْتَعِذْ بِاللَّهِ مِنْ أَرْبَعٍ يَقُولُ اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ وَمِنْ عَذَابِ الْقَبْرِ وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ » (مسلم 588).',
      en: '"When one of you has finished the final tashahhud, let him seek refuge with Allah from four: O Allah, I seek refuge with You from the punishment of Hell, the punishment of the grave, the trial of life and death, and the evil of the false messiah" (Muslim 588).',
    },
    reference: {
      courseSlug: 'invocations-salat',
      lessonId: 'adia-007',
    },
    points: 15,
    tags: ['adia', 'tashahhud', 'isti-adha'],
  },
  {
    id: 'adia2-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Abū Bakr demanda une invocation à dire dans sa prière. Laquelle le Prophète ﷺ lui enseigna-t-il ?',
      ar: 'سأل أبو بكر دعاء يدعو به في صلاته. فما الذي علّمه النبي ﷺ؟',
      en: 'Abū Bakr asked for an invocation to say in his prayer. Which one did the Prophet ﷺ teach him?',
    },
    options: [
      { id: 'a', text: { fr: '« Rabbi zidnī \'ilmā »', ar: 'رب زدني علما', en: '"Rabbi zidnī \'ilmā"' } },
      { id: 'b', text: { fr: '« Allāhumma innī ẓalamtu nafsī ẓulman kathīran… »', ar: 'اللهم إني ظلمت نفسي ظلما كثيرا...', en: '"Allāhumma innī ẓalamtu nafsī ẓulman kathīran…"' } },
      { id: 'c', text: { fr: '« Lā ilāha illā anta subḥānaka… »', ar: 'لا إله إلا أنت سبحانك...', en: '"Lā ilāha illā anta subḥānaka…"' } },
      { id: 'd', text: { fr: '« Ḥasbiya llāh »', ar: 'حسبي الله', en: '"Ḥasbiya llāh"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Dis : Ô Allah, je me suis fait beaucoup de tort à moi-même, et nul ne pardonne les péchés en dehors de Toi ; accorde-moi un pardon venant de Toi et fais-moi miséricorde, Tu es le Pardonneur, le Miséricordieux » (al-Bukhārī 834, 6326, Muslim 2705).',
      ar: 'قال: « قُلِ اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ » (البخاري 834، 6326، مسلم 2705).',
      en: '"Say: O Allah, I have wronged myself greatly, and none forgives sins but You; so grant me forgiveness from You and have mercy on me, You are the Forgiving, the Merciful" (al-Bukhārī 834, 6326, Muslim 2705).',
    },
    reference: {
      courseSlug: 'invocations-salat',
      lessonId: 'adia-007',
    },
    points: 15,
    tags: ['adia', 'avant-salam', 'abu-bakr'],
  },
  // --- Questions Difficiles (2) ---
  {
    id: 'adia2-q009',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Après la prière : Subḥān Allāh 33 fois, al-ḥamdu lillāh 33 fois, Allāhu akbar 33 fois, puis on complète la centaine. Avec quoi, et quelle est la promesse ?',
      ar: 'بعد الصلاة: سبحان الله ثلاثا وثلاثين، والحمد لله ثلاثا وثلاثين، والله أكبر ثلاثا وثلاثين، ثم تمام المائة. بماذا، وما الوعد؟',
      en: 'After prayer: Subḥān Allāh 33 times, al-ḥamdu lillāh 33 times, Allāhu akbar 33 times, then one completes the hundred. With what, and what is the promise?',
    },
    options: [
      { id: 'a', text: { fr: 'Avec « Astaghfiru llāh » ; on reçoit cent bonnes actions', ar: 'بأستغفر الله، وله مائة حسنة', en: 'With "Astaghfiru llāh"; one receives a hundred good deeds' } },
      { id: 'b', text: { fr: 'Avec « Allāhu akbar » ; la prière est doublée', ar: 'بالله أكبر، وتضاعف صلاته', en: 'With "Allāhu akbar"; the prayer is doubled' } },
      { id: 'c', text: { fr: 'Avec « Lā ilāha illā llāhu waḥdahu lā sharīka lah… » ; ses fautes sont pardonnées, fussent-elles comme l\'écume de la mer', ar: 'بلا إله إلا الله وحده لا شريك له...، وتغفر خطاياه وإن كانت مثل زبد البحر', en: 'With "Lā ilāha illā llāhu waḥdahu lā sharīka lah…"; his sins are forgiven even if they are like the foam of the sea' } },
      { id: 'd', text: { fr: 'Rien de plus : 99 suffit', ar: 'لا شيء، وتكفي تسع وتسعون', en: 'Nothing more: 99 is enough' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« …et il complète la centaine par : Lā ilāha illā llāhu waḥdahu lā sharīka lah, lahu l-mulku wa lahu l-ḥamdu wa huwa \'alā kulli shay\'in qadīr ; ses fautes sont pardonnées, fussent-elles comme l\'écume de la mer » (Muslim 597).',
      ar: 'قال النبي ﷺ: « وَهُوَ عَلَى كُلِّ شَىْءٍ قَدِيرٌ غُفِرَتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ » (مسلم 597).',
      en: '"…and he completes the hundred with: Lā ilāha illā llāhu waḥdahu lā sharīka lah, lahu l-mulku wa lahu l-ḥamdu wa huwa \'alā kulli shay\'in qadīr; his sins are forgiven even if they are like the foam of the sea" (Muslim 597).',
    },
    reference: {
      courseSlug: 'invocations-salat',
      lessonId: 'adia-008',
    },
    points: 20,
    tags: ['adia', 'apres-priere', 'tasbih'],
  },
  {
    id: 'adia2-q010',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Par quelle invocation le Prophète ﷺ ouvrait-il sa prière quand il se levait la nuit ?',
      ar: 'بم كان النبي ﷺ يفتتح صلاته إذا قام من الليل؟',
      en: 'With which invocation did the Prophet ﷺ open his prayer when he rose at night?',
    },
    options: [
      { id: 'a', text: { fr: '« Ô Allah, Seigneur de Jibrīl, de Mīkā\'īl et d\'Isrāfīl, Créateur des cieux et de la terre… guide-moi… »', ar: 'اللهم رب جبرائيل وميكائيل وإسرافيل فاطر السماوات والأرض... اهدني...', en: '"O Allah, Lord of Jibrīl, Mīkā\'īl and Isrāfīl, Creator of the heavens and the earth… guide me…"' } },
      { id: 'b', text: { fr: 'Par la sourate al-Kahf', ar: 'بسورة الكهف', en: 'With Sūrat al-Kahf' } },
      { id: 'c', text: { fr: 'Par l\'appel à la prière', ar: 'بالأذان', en: 'With the call to prayer' } },
      { id: 'd', text: { fr: 'Sans aucune invocation', ar: 'بلا دعاء', en: 'Without any invocation' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '\'Ā\'isha : quand il se levait la nuit, il ouvrait sa prière par : « Ô Allah, Seigneur de Jibrīl, de Mīkā\'īl et d\'Isrāfīl, Créateur des cieux et de la terre, Connaisseur de l\'invisible et du visible… guide-moi » (Muslim 770).',
      ar: 'قالت عائشة: كان إذا قام من الليل افتتح صلاته: « اللَّهُمَّ رَبَّ جِبْرَائِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ فَاطِرَ السَّمَوَاتِ وَالأَرْضِ » (مسلم 770).',
      en: '\'Ā\'isha: when he rose at night, he opened his prayer with: "O Allah, Lord of Jibrīl, Mīkā\'īl and Isrāfīl, Creator of the heavens and the earth, Knower of the unseen and the seen… guide me" (Muslim 770).',
    },
    reference: {
      courseSlug: 'invocations-salat',
      lessonId: 'adia-006',
    },
    points: 20,
    tags: ['adia', 'istiftah', 'qiyam-al-layl'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizAdiaSalat: Quiz = {
  id: 'quiz-invocations-salat',
  type: 'module',
  courseSlug: 'invocations-salat',
  level: 'beginner',
  title: {
    fr: 'Quiz : Les Invocations de la Prière',
    ar: 'اختبار: أذكار الصلاة',
    en: 'Quiz: Invocations of the Prayer',
  },
  description: {
    fr: 'Testez vos connaissances sur les invocations de l\'appel, de l\'ouverture, du tashahhud, d\'avant le salut et d\'après la prière.',
    ar: 'اختبر معلوماتك عن أذكار الأذان والاستفتاح والتشهد وما قبل السلام وما بعد الصلاة.',
    en: 'Test your knowledge of the invocations of the call, the opening, the tashahhud, before the salām and after the prayer.',
  },
  instructions: {
    fr: 'Chaque explication cite un hadith authentique, avec son numéro.',
    ar: 'كل شرح يستشهد بحديث صحيح مع رقمه.',
    en: 'Each explanation quotes an authentic hadith, with its number.',
  },
  questions,
  duration: 8,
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

export default quizAdiaSalat;
