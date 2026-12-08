/**
 * Quiz Seerah - Module 5 : Leçons et Applications
 *
 * Ce quiz porte sur les cinq leçons du module : leçons de la Sîra,
 * suivre l'exemple du Prophète ﷺ, réponse aux accusations, miracles, Shamā'il.
 * Chaque explication renvoie au Coran ou à un hadith authentique numéroté.
 *
 * Niveau : Débutant à Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'seerah5-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Dans quelle sourate Allah dit-il : « vous avez dans le Messager d\'Allah un excellent modèle » ?',
      ar: 'في أي سورة قال الله تعالى: ﴿ لَقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ ﴾؟',
      en: 'In which sura does Allah say: "There has certainly been for you in the Messenger of Allah an excellent pattern"?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Ahzab', ar: 'الأحزاب', en: 'Al-Ahzab' } },
      { id: 'b', text: { fr: 'Yusuf', ar: 'يوسف', en: 'Yusuf' } },
      { id: 'c', text: { fr: 'Al-Kahf', ar: 'الكهف', en: 'Al-Kahf' } },
      { id: 'd', text: { fr: 'Al-Baqarah', ar: 'البقرة', en: 'Al-Baqarah' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'C\'est le verset 21 d\'al-Aḥzāb, la sourate qui raconte la bataille de la Tranchée, où le Prophète ﷺ transportait la terre avec ses compagnons, couvert de poussière (al-Bukhārī 4106).',
      ar: 'هي الآية 21 من سورة الأحزاب، السورة التي تحكي غزوة الخندق، حين كان النبي ﷺ ينقل التراب مع أصحابه: « حَتَّى وَارَى عَنِّي الْغُبَارُ جِلْدَةَ بَطْنِهِ » (البخاري 4106).',
      en: 'It is verse 21 of al-Aḥzāb, the sura that tells of the Battle of the Trench, when the Prophet ﷺ carried earth with his companions, covered in dust (al-Bukhārī 4106).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-029-lecons-seerah',
    },
    points: 10,
    tags: ['seerah', 'modele', 'ahzab'],
  },
  {
    id: 'seerah5-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que répondit le Prophète ﷺ aux trois hommes qui voulaient prier toute la nuit, jeûner toujours et ne jamais se marier ?',
      ar: 'بم أجاب النبي ﷺ الرهط الثلاثة الذين أرادوا قيام الليل أبدا وصوم الدهر وترك الزواج؟',
      en: 'What did the Prophet ﷺ answer the three men who wanted to pray all night, fast forever and never marry?',
    },
    options: [
      { id: 'a', text: { fr: 'Il leur ordonna de jeûner un jour sur deux', ar: 'أمرهم بصيام يوم وإفطار يوم', en: 'He ordered them to fast every other day' } },
      { id: 'b', text: { fr: 'Il ne leur répondit pas', ar: 'لم يجبهم', en: 'He did not answer them' } },
      { id: 'c', text: { fr: 'Il les félicita pour leur zèle', ar: 'أثنى على حماستهم', en: 'He praised them for their zeal' } },
      { id: 'd', text: { fr: '« Je jeûne et je romps le jeûne, je prie et je dors, j\'épouse des femmes : qui délaisse ma sunna n\'est pas des miens »', ar: '« لَكِنِّي أَصُومُ وَأُفْطِرُ، وَأُصَلِّي وَأَرْقُدُ وَأَتَزَوَّجُ النِّسَاءَ، فَمَنْ رَغِبَ عَنْ سُنَّتِي فَلَيْسَ مِنِّي »', en: '"I fast and I break my fast, I pray and I sleep, and I marry women: whoever turns away from my sunna is not of me"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Le suivre, ce n\'est pas en faire plus que lui, c\'est faire comme lui : « Par Allah, je suis celui d\'entre vous qui craint le plus Allah… pourtant je jeûne et je romps le jeûne, je prie et je dors, et j\'épouse des femmes. Qui délaisse ma sunna n\'est pas des miens » (al-Bukhārī 5063).',
      ar: 'قال النبي ﷺ: « أَمَا وَاللَّهِ إِنِّي لأَخْشَاكُمْ لِلَّهِ وَأَتْقَاكُمْ لَهُ، لَكِنِّي أَصُومُ وَأُفْطِرُ، وَأُصَلِّي وَأَرْقُدُ وَأَتَزَوَّجُ النِّسَاءَ، فَمَنْ رَغِبَ عَنْ سُنَّتِي فَلَيْسَ مِنِّي » (البخاري 5063).',
      en: 'Following him does not mean doing more than he did, but doing as he did: "By Allah, I am the one among you who fears Allah most… yet I fast and I break my fast, I pray and I sleep, and I marry women. Whoever turns away from my sunna is not of me" (al-Bukhārī 5063).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-030-suivre-prophete',
    },
    points: 10,
    tags: ['seerah', 'sunna', 'equilibre'],
  },
  {
    id: 'seerah5-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Selon le Prophète ﷺ, celui qui prie douze rak\'a en un jour et une nuit, on lui bâtit une maison au Paradis.',
      ar: 'قال النبي ﷺ: من صلى اثنتي عشرة ركعة في يوم وليلة بُني له بهن بيت في الجنة.',
      en: 'According to the Prophet ﷺ, whoever prays twelve rak\'as in a day and a night, a house is built for him in Paradise.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. Umm Ḥabība rapporte ces paroles, et ajoute : « Je ne les ai plus jamais délaissées depuis que je l\'ai entendu du Messager d\'Allah ﷺ » (Muslim 728).',
      ar: 'صحيح: « مَنْ صَلَّى اثْنَتَىْ عَشْرَةَ رَكْعَةً فِي يَوْمٍ وَلَيْلَةٍ بُنِيَ لَهُ بِهِنَّ بَيْتٌ فِي الْجَنَّةِ . قَالَتْ أُمُّ حَبِيبَةَ فَمَا تَرَكْتُهُنَّ مُنْذُ سَمِعْتُهُنَّ مِنْ رَسُولِ اللَّهِ ﷺ » (مسلم 728).',
      en: 'True. Umm Ḥabība relates these words, and adds: "I have never neglected them since I heard that from the Messenger of Allah ﷺ" (Muslim 728).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-030-suivre-prophete',
    },
    points: 10,
    tags: ['seerah', 'priere', 'rawatib'],
  },
  {
    id: 'seerah5-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Les insultes de Quraysh visaient un nom à l\'opposé du sien. Lequel, selon la remarque du Prophète ﷺ ?',
      ar: 'كانت شتائم قريش تصيب اسما على ضد اسمه. ما هو، بحسب ما قاله النبي ﷺ؟',
      en: 'The insults of Quraysh targeted a name that was the opposite of his. Which one, according to the Prophet\'s ﷺ remark?',
    },
    options: [
      { id: 'a', text: { fr: 'Mudhammam, « le blâmé »', ar: 'مذمَّم', en: 'Mudhammam, "the blamed one"' } },
      { id: 'b', text: { fr: 'Maḥmūd, « le loué »', ar: 'محمود', en: 'Maḥmūd, "the praised one"' } },
      { id: 'c', text: { fr: 'Aḥmad', ar: 'أحمد', en: 'Aḥmad' } },
      { id: 'd', text: { fr: 'Al-Māḥī', ar: 'الماحي', en: 'Al-Māḥī' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Ne vous étonnez-vous pas de la manière dont Allah détourne de moi les insultes et les malédictions de Quraysh ? Ils insultent un Mudhammam, ils maudissent un Mudhammam, et moi, je suis Muhammad » (al-Bukhārī 3533).',
      ar: 'قال النبي ﷺ: « أَلاَ تَعْجَبُونَ كَيْفَ يَصْرِفُ اللَّهُ عَنِّي شَتْمَ قُرَيْشٍ وَلَعْنَهُمْ يَشْتِمُونَ مُذَمَّمًا وَيَلْعَنُونَ مُذَمَّمًا وَأَنَا مُحَمَّدٌ » (البخاري 3533).',
      en: '"Do you not wonder how Allah turns away from me the insults and curses of Quraysh? They insult a Mudhammam, they curse a Mudhammam, and I am Muhammad" (al-Bukhārī 3533).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-031-refutation-shubuhat',
    },
    points: 10,
    tags: ['seerah', 'accusations', 'mudhammam'],
  },
  {
    id: 'seerah5-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Selon le Prophète ﷺ, quel est le signe qui lui a été donné, à lui ?',
      ar: 'بحسب قول النبي ﷺ، ما الآية التي أوتيها هو؟',
      en: 'According to the Prophet ﷺ, what is the sign that was given to him?',
    },
    options: [
      { id: 'a', text: { fr: 'Une révélation qu\'Allah lui a inspirée : le Coran', ar: 'وحي أوحاه الله إليه: القرآن', en: 'A revelation that Allah inspired to him: the Quran' } },
      { id: 'b', text: { fr: 'Une chamelle sortie du rocher', ar: 'ناقة خرجت من الصخر', en: 'A she-camel brought out of the rock' } },
      { id: 'c', text: { fr: 'Le pouvoir de ressusciter les morts', ar: 'إحياء الموتى', en: 'The power to raise the dead' } },
      { id: 'd', text: { fr: 'Un bâton qui se change en serpent', ar: 'عصا تنقلب حية', en: 'A staff that turns into a serpent' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Il n\'est pas de prophète qui n\'ait reçu des signes tels que les hommes y ont cru. Ce qui m\'a été donné, à moi, c\'est une révélation qu\'Allah m\'a inspirée : j\'espère donc être celui qui aura le plus de fidèles au Jour de la Résurrection » (al-Bukhārī 4981).',
      ar: 'قال النبي ﷺ: « مَا مِنَ الأَنْبِيَاءِ نَبِيٌّ إِلاَّ أُعْطِيَ مَا مِثْلُهُ آمَنَ عَلَيْهِ الْبَشَرُ، وَإِنَّمَا كَانَ الَّذِي أُوتِيتُ وَحْيًا أَوْحَاهُ اللَّهُ إِلَىَّ فَأَرْجُو أَنْ أَكُونَ أَكْثَرَهُمْ تَابِعًا يَوْمَ الْقِيَامَةِ » (البخاري 4981).',
      en: '"There is no prophet who was not given signs such that people believed in them. What I have been given is a revelation that Allah has inspired to me: so I hope to be the one with the most followers on the Day of Resurrection" (al-Bukhārī 4981).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-032-miracles-prophete',
    },
    points: 10,
    tags: ['seerah', 'miracles', 'coran'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'seerah5-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Les musulmans persécutés de La Mecque demandèrent au Prophète ﷺ d\'invoquer Allah pour eux. Que leur dit-il à la fin de sa réponse ?',
      ar: 'طلب المسلمون المستضعفون في مكة من النبي ﷺ أن يدعو الله لهم. بم ختم جوابه؟',
      en: 'The persecuted Muslims of Mecca asked the Prophet ﷺ to pray to Allah for them. How did he end his answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Répondez-leur par la force »', ar: '"ردّوا عليهم بالقوة"', en: '"Answer them by force"' } },
      { id: 'b', text: { fr: '« Cachez votre religion »', ar: '"اكتموا دينكم"', en: '"Hide your religion"' } },
      { id: 'c', text: { fr: '« Quittez La Mecque dès ce soir »', ar: '"اخرجوا من مكة الليلة"', en: '"Leave Mecca tonight"' } },
      { id: 'd', text: { fr: '« Mais vous êtes pressés »', ar: '« وَلَكِنَّكُمْ تَسْتَعْجِلُونَ »', en: '"But you are in a hurry"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Il leur rappela la constance des croyants d\'avant, sciés ou raclés avec des peignes de fer sans abandonner leur religion, et annonça : « Par Allah, Allah mènera cette affaire à son terme, au point que le voyageur ira de Ṣan\'ā\' jusqu\'à Ḥaḍramawt sans craindre autre chose qu\'Allah… Mais vous êtes pressés » (al-Bukhārī 3612).',
      ar: 'قال النبي ﷺ: « وَاللَّهِ لَيُتِمَّنَّ هَذَا الأَمْرَ حَتَّى يَسِيرَ الرَّاكِبُ مِنْ صَنْعَاءَ إِلَى حَضْرَمَوْتَ، لاَ يَخَافُ إِلاَّ اللَّهَ أَوِ الذِّئْبَ عَلَى غَنَمِهِ، وَلَكِنَّكُمْ تَسْتَعْجِلُونَ » (البخاري 3612).',
      en: 'He reminded them of the steadfastness of the believers before them, sawn apart or combed with iron combs without abandoning their religion, and announced: "By Allah, Allah will complete this matter, until a rider travels from Ṣan\'ā\' to Ḥaḍramawt fearing nothing but Allah… But you are in a hurry" (al-Bukhārī 3612).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-029-lecons-seerah',
    },
    points: 15,
    tags: ['seerah', 'patience', 'khabbab'],
  },
  {
    id: 'seerah5-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Au marché, le Prophète ﷺ plongea la main dans un tas de grain et trouva de l\'humidité cachée dessous. Que dit-il ?',
      ar: 'مرّ النبي ﷺ في السوق على صبرة طعام فأدخل يده فيها فنالت أصابعه بللا. ماذا قال؟',
      en: 'In the market, the Prophet ﷺ put his hand into a heap of grain and found dampness hidden underneath. What did he say?',
    },
    options: [
      { id: 'a', text: { fr: '« Donne-le en aumône »', ar: '"تصدق به"', en: '"Give it in charity"' } },
      { id: 'b', text: { fr: '« Vends-le moins cher »', ar: '"بعه بثمن أقل"', en: '"Sell it cheaper"' } },
      { id: 'c', text: { fr: '« Qui trompe n\'est pas des miens »', ar: '« مَنْ غَشَّ فَلَيْسَ مِنِّي »', en: '"Whoever cheats is not of me"' } },
      { id: 'd', text: { fr: '« Jette-le »', ar: '"ألقه"', en: '"Throw it away"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Pourquoi ne l\'as-tu pas mis au-dessus du grain, pour que les gens le voient ? Qui trompe n\'est pas des miens » (Muslim 102). Et pour toute vente : « Si les deux parties disent vrai et montrent les défauts, leur vente est bénie » (al-Bukhārī 2079).',
      ar: 'قال النبي ﷺ: « أَفَلاَ جَعَلْتَهُ فَوْقَ الطَّعَامِ كَىْ يَرَاهُ النَّاسُ مَنْ غَشَّ فَلَيْسَ مِنِّي » (مسلم 102).',
      en: '"Why did you not put it on top of the grain, so that people could see it? Whoever cheats is not of me" (Muslim 102). And for every sale: "If both parties are truthful and make things clear, their sale is blessed" (al-Bukhārī 2079).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-030-suivre-prophete',
    },
    points: 15,
    tags: ['seerah', 'commerce', 'honnetete'],
  },
  {
    id: 'seerah5-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que commande le verset qui suit immédiatement le verset 5 de la sourate at-Tawbah, souvent cité seul ?',
      ar: 'بم يأمر الآية التي تلي مباشرة الآية الخامسة من سورة التوبة، التي يُستشهد بها كثيرا وحدها؟',
      en: 'What does the verse that immediately follows verse 5 of Surat at-Tawbah, often quoted on its own, command?',
    },
    options: [
      { id: 'a', text: { fr: 'De combattre tous les non-musulmans', ar: 'قتال كل غير المسلمين', en: 'To fight all non-Muslims' } },
      { id: 'b', text: { fr: 'D\'accorder l\'asile à l\'associateur qui le demande, afin qu\'il entende la parole d\'Allah, puis de le conduire en lieu sûr', ar: 'إجارة المشرك الذي يستجير حتى يسمع كلام الله ثم إبلاغه مأمنه', en: 'To grant protection to the polytheist who asks for it, so that he may hear the words of Allah, then deliver him to his place of safety' } },
      { id: 'c', text: { fr: 'De quitter l\'Arabie', ar: 'الخروج من جزيرة العرب', en: 'To leave Arabia' } },
      { id: 'd', text: { fr: 'De rompre tous les traités', ar: 'نقض كل العهود', en: 'To break all treaties' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Et si l\'un des associateurs te demande asile, accorde-le lui, afin qu\'il entende la parole d\'Allah, puis fais-le parvenir à son lieu de sécurité » [At-Tawbah : 6]. Le verset 4 excepte ceux qui ont respecté leur pacte, et le verset 13 précise : « ce sont eux qui vous ont attaqués les premiers ».',
      ar: 'قال الله تعالى: ﴿ وَإِنْ أَحَدٌ مِنَ الْمُشْرِكِينَ اسْتَجَارَكَ فَأَجِرْهُ حَتَّىٰ يَسْمَعَ كَلَامَ اللَّهِ ثُمَّ أَبْلِغْهُ مَأْمَنَهُ ﴾ [التوبة: 6].',
      en: '"And if any one of the polytheists seeks your protection, then grant him protection so that he may hear the words of Allah. Then deliver him to his place of safety" [At-Tawbah : 6]. Verse 4 makes an exception for those who kept their treaty, and verse 13 specifies: "they had begun [the attack upon] you the first time".',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-031-refutation-shubuhat',
    },
    points: 15,
    tags: ['seerah', 'coran', 'contexte'],
  },
  {
    id: 'seerah5-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'À al-Ḥudaybiya, l\'eau jaillit entre les doigts du Prophète ﷺ. Combien étaient-ils, selon Jābir ?',
      ar: 'في الحديبية نبع الماء من بين أصابع النبي ﷺ. كم كانوا بحسب جابر؟',
      en: 'At al-Ḥudaybiya, water gushed between the Prophet\'s ﷺ fingers. How many were they, according to Jābir?',
    },
    options: [
      { id: 'a', text: { fr: 'Mille cinq cents', ar: 'خمس عشرة مائة', en: 'Fifteen hundred' } },
      { id: 'b', text: { fr: 'Dix mille', ar: 'عشرة آلاف', en: 'Ten thousand' } },
      { id: 'c', text: { fr: 'Cent mille', ar: 'مائة ألف', en: 'A hundred thousand' } },
      { id: 'd', text: { fr: 'Trois cents', ar: 'ثلاثمائة', en: 'Three hundred' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Si nous avions été cent mille, cela nous aurait suffi ; nous étions mille cinq cents » (al-Bukhārī 3576).',
      ar: 'قال جابر: « لَوْ كُنَّا مِائَةَ أَلْفٍ لَكَفَانَا، كُنَّا خَمْسَ عَشْرَةَ مِائَةً » (البخاري 3576).',
      en: '"Had we been a hundred thousand, it would have been enough for us; we were fifteen hundred" (al-Bukhārī 3576).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-032-miracles-prophete',
    },
    points: 15,
    tags: ['seerah', 'miracles', 'hudaybiya'],
  },
  {
    id: 'seerah5-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'On demanda à al-Barā\' ibn \'Āzib si le visage du Prophète ﷺ était comme un sabre. Que répondit-il ?',
      ar: 'سُئل البراء بن عازب: أكان وجه النبي ﷺ مثل السيف؟ فبم أجاب؟',
      en: 'Al-Barā\' ibn \'Āzib was asked whether the Prophet\'s ﷺ face was like a sword. What did he answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Je ne l\'ai jamais vu »', ar: '"لم أره قط"', en: '"I never saw him"' } },
      { id: 'b', text: { fr: '« Comme le soleil couchant »', ar: '"مثل الشمس عند الغروب"', en: '"Like the setting sun"' } },
      { id: 'c', text: { fr: '« Oui, long et brillant »', ar: '"نعم، طويلا لامعا"', en: '"Yes, long and gleaming"' } },
      { id: 'd', text: { fr: '« Non : comme la lune »', ar: '« لاَ بَلْ مِثْلَ الْقَمَرِ »', en: '"No: like the moon"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Le visage du Prophète ﷺ était-il comme un sabre ? » Il dit : « Non : comme la lune » (al-Bukhārī 3552). Jābir ibn Samura répondit de même : « comme le soleil et la lune, et il était rond » (Muslim 2344).',
      ar: 'سُئل البراء: « أَكَانَ وَجْهُ النَّبِيِّ ﷺ مِثْلَ السَّيْفِ قَالَ لاَ بَلْ مِثْلَ الْقَمَرِ » (البخاري 3552).',
      en: '"Was the face of the Prophet ﷺ like a sword?" He said: "No: like the moon" (al-Bukhārī 3552). Jābir ibn Samura answered likewise: "like the sun and the moon, and it was round" (Muslim 2344).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-033-shamail-vie-quotidienne',
    },
    points: 15,
    tags: ['seerah', 'shamail', 'visage'],
  },
  {
    id: 'seerah5-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que faisait le Prophète ﷺ devant un plat dont il n\'avait pas envie ?',
      ar: 'ما كان يفعل النبي ﷺ بطعام لا يشتهيه؟',
      en: 'What did the Prophet ﷺ do when served food he did not want?',
    },
    options: [
      { id: 'a', text: { fr: 'Il se forçait à le finir', ar: 'كان يتكلف أكله', en: 'He forced himself to finish it' } },
      { id: 'b', text: { fr: 'Il le critiquait pour qu\'on l\'améliore', ar: 'كان يعيبه ليُحسَّن', en: 'He criticised it so it would be improved' } },
      { id: 'c', text: { fr: 'Il ne le critiquait jamais : il le laissait', ar: 'ما عابه قط بل يتركه', en: 'He never criticised it: he left it' } },
      { id: 'd', text: { fr: 'Il le renvoyait', ar: 'كان يردّه', en: 'He sent it back' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Le Prophète ﷺ n\'a jamais critiqué un plat : s\'il en avait envie, il le mangeait ; sinon, il le laissait » (al-Bukhārī 3563).',
      ar: 'قال أبو هريرة: « مَا عَابَ النَّبِيُّ ﷺ طَعَامًا قَطُّ، إِنِ اشْتَهَاهُ أَكَلَهُ، وَإِلاَّ تَرَكَهُ » (البخاري 3563).',
      en: '"The Prophet ﷺ never criticised any food: if he wanted it, he ate it; otherwise, he left it" (al-Bukhārī 3563).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-033-shamail-vie-quotidienne',
    },
    points: 15,
    tags: ['seerah', 'shamail', 'repas'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'seerah5-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Qu\'est-ce que \'Adī ibn Ḥātim a vu de ses propres yeux, après l\'annonce que lui avait faite le Prophète ﷺ ?',
      ar: 'ما الذي رآه عدي بن حاتم بعينيه بعد أن أخبره النبي ﷺ؟',
      en: 'What did \'Adī ibn Ḥātim see with his own eyes, after what the Prophet ﷺ had told him?',
    },
    options: [
      { id: 'a', text: { fr: 'Les clés de la Syrie remises aux musulmans', ar: 'تسليم مفاتيح الشام للمسلمين', en: 'The keys of Syria handed to the Muslims' } },
      { id: 'b', text: { fr: 'La femme voyageant d\'al-Ḥīra jusqu\'à la Ka\'ba sans crainte, et les trésors de Kisrā ouverts', ar: 'الظعينة ترتحل من الحيرة حتى تطوف بالكعبة لا تخاف إلا الله، وافتتاح كنوز كسرى', en: 'The woman travelling from al-Ḥīra to the Ka\'ba without fear, and the treasures of Kisrā opened' } },
      { id: 'c', text: { fr: 'La lune fendue en deux', ar: 'انشقاق القمر', en: 'The moon split in two' } },
      { id: 'd', text: { fr: 'La construction de hautes tours', ar: 'التطاول في البنيان', en: 'The building of tall towers' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Adī témoigna : « J\'ai vu la femme voyager en litière depuis al-Ḥīra jusqu\'à faire le tour de la Ka\'ba, sans craindre personne d\'autre qu\'Allah ; et j\'étais parmi ceux qui ouvrirent les trésors de Kisrā, fils de Hurmuz » (al-Bukhārī 3595).',
      ar: 'قال عدي: « فَرَأَيْتُ الظَّعِينَةَ تَرْتَحِلُ مِنَ الْحِيرَةِ حَتَّى تَطُوفَ بِالْكَعْبَةِ، لاَ تَخَافُ إِلاَّ اللَّهَ، وَكُنْتُ فِيمَنِ افْتَتَحَ كُنُوزَ كِسْرَى بْنِ هُرْمُزَ » (البخاري 3595).',
      en: '\'Adī bore witness: "I saw the woman travelling in a litter from al-Ḥīra until she circled the Ka\'ba, fearing no one but Allah; and I was among those who opened the treasures of Kisrā, son of Hurmuz" (al-Bukhārī 3595).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-029-lecons-seerah',
    },
    points: 20,
    tags: ['seerah', 'prophetie', 'adi'],
  },
  {
    id: 'seerah5-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelles consignes le Prophète ﷺ donnait-il au chef d\'une armée, selon le hadith de Burayda ?',
      ar: 'بم كان النبي ﷺ يوصي أمير الجيش، بحسب حديث بريدة؟',
      en: 'What instructions did the Prophet ﷺ give to the commander of an army, according to the hadith of Burayda?',
    },
    options: [
      { id: 'a', text: { fr: 'Ne jamais faire de prisonniers', ar: 'لا تأسروا أحدا', en: 'Never take prisoners' } },
      { id: 'b', text: { fr: 'Combattre jusqu\'au dernier homme', ar: 'قاتلوا حتى آخر رجل', en: 'Fight to the last man' } },
      { id: 'c', text: { fr: 'Brûler les récoltes de l\'ennemi', ar: 'احرقوا زروع العدو', en: 'Burn the enemy\'s crops' } },
      { id: 'd', text: { fr: 'Ne pas voler sur le butin, ne pas trahir, ne pas mutiler, ne pas tuer d\'enfant', ar: 'لا تغلوا ولا تغدروا ولا تمثلوا ولا تقتلوا وليدا', en: 'Do not steal from the spoils, do not betray, do not mutilate, do not kill a child' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Ne volez pas sur le butin, ne trahissez pas, ne mutilez pas, et ne tuez pas d\'enfant » (Muslim 1731, at-Tirmidhī 1408). Et il interdit de tuer les femmes et les enfants (al-Bukhārī 3015). Les « dix recommandations » souvent citées d\'après le Muwaṭṭa\' sont celles d\'Abū Bakr à Yazīd ibn Abī Sufyān, rapportées sans chaîne continue.',
      ar: 'كان يقول لأمير الجيش: « وَ لاَ تَغُلُّوا وَلاَ تَغْدِرُوا وَلاَ تَمْثُلُوا وَلاَ تَقْتُلُوا وَلِيدًا » (مسلم 1731، الترمذي 1408).',
      en: '"Do not steal from the spoils, do not betray, do not mutilate, and do not kill a child" (Muslim 1731, at-Tirmidhī 1408). And he forbade the killing of women and children (al-Bukhārī 3015). The "ten recommendations" often quoted from the Muwaṭṭa\' are those of Abū Bakr to Yazīd ibn Abī Sufyān, reported without a connected chain.',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-031-refutation-shubuhat',
    },
    points: 20,
    tags: ['seerah', 'guerre', 'ethique'],
  },
  {
    id: 'seerah5-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Qu\'annonça le Prophète ﷺ en secret à sa fille Fāṭima, pendant sa dernière maladie ?',
      ar: 'بم أسرّ النبي ﷺ إلى ابنته فاطمة في مرضه الأخير؟',
      en: 'What did the Prophet ﷺ confide in secret to his daughter Fāṭima during his last illness?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'elle devait quitter Médine', ar: 'أن تخرج من المدينة', en: 'That she should leave Medina' } },
      { id: 'b', text: { fr: 'Qu\'il guérirait de sa maladie', ar: 'أنه سيشفى من مرضه', en: 'That he would recover from his illness' } },
      { id: 'c', text: { fr: 'Qu\'elle serait la première de sa famille à le rejoindre', ar: 'أنها أول أهل بيته لحاقا به', en: 'That she would be the first of his family to join him' } },
      { id: 'd', text: { fr: 'Qu\'elle vivrait longtemps après lui', ar: 'أنها ستعيش بعده طويلا', en: 'That she would live long after him' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Et tu seras la première des gens de ma maison à me rejoindre » (al-Bukhārī 3623). Elle mourut six mois après lui (al-Bukhārī 4240).',
      ar: 'قال النبي ﷺ لفاطمة: « وَإِنَّكِ أَوَّلُ أَهْلِ بَيْتِي لَحَاقًا بِي » (البخاري 3623).',
      en: '"And you will be the first of the people of my house to join me" (al-Bukhārī 3623). She died six months after him (al-Bukhārī 4240).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-032-miracles-prophete',
    },
    points: 20,
    tags: ['seerah', 'prophetie', 'fatima'],
  },
  {
    id: 'seerah5-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Que précise \'Ā\'isha sur l\'éclairage des maisons du Prophète ﷺ ?',
      ar: 'ماذا ذكرت عائشة عن إضاءة بيوت النبي ﷺ؟',
      en: 'What does \'Ā\'isha say about the lighting in the Prophet\'s ﷺ houses?',
    },
    options: [
      { id: 'a', text: { fr: 'Elles étaient éclairées par des bougies', ar: 'كانت تضاء بالشموع', en: 'They were lit by candles' } },
      { id: 'b', text: { fr: 'Elles étaient éclairées par des lampes à huile', ar: 'كانت تضاء بمصابيح الزيت', en: 'They were lit by oil lamps' } },
      { id: 'c', text: { fr: 'Il n\'y avait pas de lampes dans les maisons, en ce temps-là', ar: 'لم تكن في البيوت يومئذ مصابيح', en: 'There were no lamps in the houses in those days' } },
      { id: 'd', text: { fr: 'Une lampe brûlait toute la nuit', ar: 'كان مصباح يوقد طوال الليل', en: 'A lamp burned all night' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Elle dormait devant lui pendant sa prière de nuit et repliait les jambes quand il se prosternait ; puis elle précise : « Il n\'y avait pas de lampes dans les maisons, en ce temps-là » (al-Bukhārī 382).',
      ar: 'قالت عائشة: « وَالْبُيُوتُ يَوْمَئِذٍ لَيْسَ فِيهَا مَصَابِيحُ » (البخاري 382).',
      en: 'She slept in front of him during his night prayer and drew up her legs when he prostrated; then she adds: "There were no lamps in the houses in those days" (al-Bukhārī 382).',
    },
    reference: {
      courseSlug: 'seerah-module-5',
      lessonId: 'seerah-033-shamail-vie-quotidienne',
    },
    points: 20,
    tags: ['seerah', 'shamail', 'maison'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizSeerahModule5: Quiz = {
  id: 'quiz-seerah-module-5',
  type: 'module',
  courseSlug: 'seerah-module-5',
  title: {
    fr: 'Quiz : Seerah Module 5 - Leçons et Applications',
    ar: 'اختبار: السيرة الوحدة 5 - الدروس والتطبيقات',
    en: 'Quiz: Seerah Module 5 - Lessons and Applications',
  },
  description: {
    fr: 'Testez vos connaissances sur les leçons de la Sîra, le suivi de la Sunna, la réponse aux accusations, les miracles et les Shamā\'il.',
    ar: 'اختبر معلوماتك عن دروس السيرة، واتباع السنة، والرد على الشبهات، والمعجزات، والشمائل.',
    en: 'Test your knowledge of the lessons of the Seerah, following the Sunna, answering accusations, the miracles and the Shamā\'il.',
  },
  instructions: {
    fr: 'Chaque explication cite le Coran ou un hadith authentique, avec son numéro.',
    ar: 'كل شرح يستشهد بالقرآن أو بحديث صحيح مع رقمه.',
    en: 'Each explanation quotes the Quran or an authentic hadith, with its number.',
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
  createdAt: '2026-01-31',
  updatedAt: '2026-12-08',
};

export default quizSeerahModule5;
