/**
 * Quiz Fiqh - Purification (Tahara)
 *
 * Ce quiz couvre les règles de purification du cours vérifié
 * (bases-fiqh-ibadat-purification) : eau, impuretés, ablutions,
 * ghusl, tayammum, menstrues, istinja.
 * Chaque explication cite sa preuve (Coran, hadith numéroté, Muwaṭṭa').
 *
 * Niveau : Débutant à Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'purif-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Qu\'est-ce que la "Tahara" (الطهارة) en Islam ?',
      ar: 'ما هي "الطهارة" في الإسلام؟',
      en: 'What is "Tahara" in Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'La prière', ar: 'الصلاة', en: 'Prayer' } },
      { id: 'b', text: { fr: 'La purification rituelle et physique', ar: 'الطهارة الشرعية والحسية', en: 'Ritual and physical purification' } },
      { id: 'c', text: { fr: 'Le jeûne', ar: 'الصيام', en: 'Fasting' } },
      { id: 'd', text: { fr: 'L\'aumône', ar: 'الزكاة', en: 'Charity' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La Tahara, c\'est lever l\'état d\'impureté rituelle (hadath) par les ablutions ou le bain, et enlever la souillure (najassa) du corps, du vêtement et du lieu de prière. « Aucune prière n\'est acceptée sans purification » (Muslim 224).',
      ar: 'الطهارة رفع الحدث بالوضوء أو الغسل، وإزالة النجاسة عن البدن والثوب ومكان الصلاة. « لَا تُقْبَلُ صَلَاةٌ بِغَيْرِ طُهُورٍ » (مسلم 224).',
      en: 'Tahara means lifting the state of ritual impurity (hadath) through ablution or the bath, and removing filth (najassa) from the body, clothing and place of prayer. "No prayer is accepted without purification" (Muslim 224).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '002-tahara',
    },
    points: 10,
    tags: ['fiqh', 'tahara', 'purification'],
  },
  {
    id: 'purif-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Des Compagnons naviguaient en mer avec peu d\'eau à boire. Avec quelle eau le Prophète ﷺ leur a-t-il permis de faire leurs ablutions ?',
      ar: 'كان قوم يركبون البحر ومعهم قليل من الماء. بأيّ ماء أذن لهم النبي ﷺ أن يتوضؤوا؟',
      en: 'Some Companions sailed the sea with little drinking water. With which water did the Prophet ﷺ allow them to perform ablution?',
    },
    options: [
      { id: 'a', text: { fr: 'Seulement l\'eau douce qu\'ils emportaient', ar: 'بالماء العذب الذي معهم فقط', en: 'Only the fresh water they carried' } },
      { id: 'b', text: { fr: 'L\'eau de mer', ar: 'بماء البحر', en: 'Sea water' } },
      { id: 'c', text: { fr: 'Aucune : le tayammum était obligatoire', ar: 'بلا ماء: يجب التيمم', en: 'None: tayammum was obligatory' } },
      { id: 'd', text: { fr: 'L\'eau de pluie uniquement', ar: 'بماء المطر فقط', en: 'Rain water only' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Prophète ﷺ a dit de la mer : « Son eau est purifiante, et ses bêtes mortes sont licites » (Abu Dawud 83, At-Tirmidhi 69, Al-Muwaṭṭa\' 2, 10).',
      ar: 'قال النبي ﷺ في البحر: « هُوَ الطَّهُورُ مَاؤُهُ، الْحِلُّ مَيْتَتُهُ » (أبو داود 83، الترمذي 69، الموطأ 2، 10).',
      en: 'The Prophet ﷺ said of the sea: "Its water is purifying and its dead animals are lawful" (Abu Dawud 83, At-Tirmidhi 69, Al-Muwatta\' 2, 10).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '002-tahara',
    },
    points: 10,
    tags: ['fiqh', 'water', 'tahara'],
  },
  {
    id: 'purif-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quels membres le verset des ablutions (Al-Ma\'ida : 6) cite-t-il ?',
      ar: 'ما الأعضاء المذكورة في آية الوضوء (المائدة: 6)؟',
      en: 'Which body parts does the verse of ablution (Al-Ma\'ida: 6) mention?',
    },
    options: [
      { id: 'a', text: { fr: 'Le visage, les mains jusqu\'aux coudes, la tête (mains mouillées) et les pieds jusqu\'aux chevilles', ar: 'الوجه، واليدان إلى المرفقين، والرأس (مسحًا)، والرجلان إلى الكعبين', en: 'The face, the hands up to the elbows, the head (wiped) and the feet up to the ankles' } },
      { id: 'b', text: { fr: 'Le visage et les mains seulement', ar: 'الوجه واليدان فقط', en: 'The face and hands only' } },
      { id: 'c', text: { fr: 'Les mains, la bouche et le nez', ar: 'اليدان والفم والأنف', en: 'The hands, mouth and nose' } },
      { id: 'd', text: { fr: 'Tout le corps', ar: 'البدن كله', en: 'The whole body' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Lavez vos visages et vos mains jusqu\'aux coudes; passez les mains mouillées sur vos têtes; et lavez-vous les pieds jusqu\'aux chevilles » (Al-Ma\'ida : 6). Laver tout le corps, c\'est le ghusl.',
      ar: '﴿ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ ﴾ (المائدة: 6). أما غسل البدن كله فهو الغسل.',
      en: '"Wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles" (Al-Ma\'ida: 6). Washing the whole body is ghusl.',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '004-wudu',
    },
    points: 10,
    tags: ['fiqh', 'wudu', 'ablutions'],
  },
  {
    id: 'purif-q004',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Selon l\'imam Mālik, un saignement de nez annule les ablutions.',
      ar: 'عند الإمام مالك، الرعاف ينقض الوضوء.',
      en: 'According to Imam Malik, a nosebleed nullifies ablution.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: false,
    explanation: {
      fr: 'Mālik : « La règle chez nous est qu\'on ne fait pas les ablutions pour un saignement de nez, ni pour du sang, ni pour du pus ; on ne les fait que pour ce qui sort du sexe ou de l\'anus, ou pour le sommeil » (Al-Muwaṭṭa\' 2, 8).',
      ar: 'قال مالك: « الأَمْرُ عِنْدَنَا أَنَّهُ لاَ يَتَوَضَّأُ مِنْ رُعَافٍ وَلاَ مِنْ دَمٍ وَلاَ مِنْ قَيْحٍ يَسِيلُ مِنَ الْجَسَدِ وَلاَ يَتَوَضَّأُ إِلاَّ مِنْ حَدَثٍ يَخْرُجُ مِنْ ذَكَرٍ أَوْ دُبُرٍ أَوْ نَوْمٍ » (الموطأ 2، 8).',
      en: 'Malik: "The practice with us is that one does not perform ablution for a nosebleed, blood or pus; one only performs it for what comes out of the private part or the anus, or for sleep" (Al-Muwatta\' 2, 8).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '004-wudu',
    },
    points: 10,
    tags: ['fiqh', 'wudu', 'nawaqid', 'maliki'],
  },
  {
    id: 'purif-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Qu\'est-ce que le "Ghusl" (الغسل) ?',
      ar: 'ما هو "الغسل"؟',
      en: 'What is "Ghusl"?',
    },
    options: [
      { id: 'a', text: { fr: 'Les petites ablutions', ar: 'الوضوء', en: 'Minor ablution' } },
      { id: 'b', text: { fr: 'Le bain rituel complet du corps', ar: 'غسل البدن كاملاً', en: 'Complete ritual bath of the body' } },
      { id: 'c', text: { fr: 'L\'ablution sèche', ar: 'التيمم', en: 'Dry ablution' } },
      { id: 'd', text: { fr: 'Le rinçage de la bouche', ar: 'المضمضة', en: 'Rinsing the mouth' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le ghusl est le bain qui lève l\'impureté majeure. Il est obligatoire après l\'union conjugale, même sans éjaculation (Al-Bukhari 291, Muslim 348), après l\'émission de sperme avec plaisir, éveillé ou endormi (Al-Bukhari 282 ; *Risāla* d\'Ibn Abī Zayd al-Qayrawānī, p. 11), sans bain si elle survient sans plaisir (Ibn \'Abd al-Barr, *al-Kāfī fī fiqh ahl al-Madīna*, t. 1, p. 154), et à la fin des menstrues (Al-Bukhari 325).',
      ar: 'الغسل هو الاغتسال الذي يرفع الحدث الأكبر. ويجب بالجماع ولو بلا إنزال (البخاري 291، مسلم 348)، وبخروج المني بلذة في نوم أو يقظة (البخاري 282؛ رسالة ابن أبي زيد القيرواني، ص 11)، فإن خرج من غير لذة فلا غسل (ابن عبد البر، الكافي في فقه أهل المدينة، ج 1 ص 154)، وبانقطاع الحيض (البخاري 325).',
      en: 'Ghusl is the bath that lifts major impurity. It is obligatory after marital intercourse, even without ejaculation (Al-Bukhari 291, Muslim 348), after emission of semen with pleasure, awake or asleep (Al-Bukhari 282; Ibn Abī Zayd al-Qayrawānī, *ar-Risāla*, p. 11), with no bath if it comes out without pleasure (Ibn \'Abd al-Barr, *al-Kāfī*, vol. 1, p. 154), and at the end of menstruation (Al-Bukhari 325).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '005-ghusl',
    },
    points: 10,
    tags: ['fiqh', 'ghusl', 'purification'],
  },

  // --- Questions Moyennes (6) ---
  {
    id: 'purif-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelle est la différence entre "Hadath Akbar" et "Hadath Asghar" ?',
      ar: 'ما الفرق بين "الحدث الأكبر" و"الحدث الأصغر"؟',
      en: 'What is the difference between "Hadath Akbar" and "Hadath Asghar"?',
    },
    options: [
      { id: 'a', text: { fr: 'Akbar = nécessite ghusl, Asghar = nécessite wudu', ar: 'الأكبر = يوجب الغسل، الأصغر = يوجب الوضوء', en: 'Akbar = requires ghusl, Asghar = requires wudu' } },
      { id: 'b', text: { fr: 'Akbar = pour les hommes, Asghar = pour les femmes', ar: 'الأكبر = للرجال، الأصغر = للنساء', en: 'Akbar = for men, Asghar = for women' } },
      { id: 'c', text: { fr: 'Ils sont identiques', ar: 'متماثلان', en: 'They are identical' } },
      { id: 'd', text: { fr: 'Akbar = péché majeur, Asghar = péché mineur', ar: 'الأكبر = ذنب كبير، الأصغر = ذنب صغير', en: 'Akbar = major sin, Asghar = minor sin' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le hadath akbar (janaba, fin des menstrues) se lève par le bain : « Et si vous êtes pollués « junub », alors purifiez-vous (par un bain) » (Al-Ma\'ida : 6). Le hadath asghar (vents, urine, selles, sommeil) se lève par les ablutions : « La prière de celui qui a eu un hadath n\'est pas acceptée tant qu\'il n\'a pas fait ses ablutions » (Al-Bukhari 135).',
      ar: 'الحدث الأكبر (الجنابة وانقطاع الحيض) يُرفع بالغسل: ﴿ وَإِنْ كُنْتُمْ جُنُبًا فَاطَّهَّرُوا ﴾ (المائدة: 6). والحدث الأصغر (الريح والبول والغائط والنوم) يُرفع بالوضوء: « لاَ تُقْبَلُ صَلاَةُ مَنْ أَحْدَثَ حَتَّى يَتَوَضَّأَ » (البخاري 135).',
      en: 'Hadath akbar (janabah, end of menstruation) is lifted by the bath: "And if you are in a state of janabah, then purify yourselves" (Al-Ma\'ida: 6). Hadath asghar (wind, urine, stools, sleep) is lifted by ablution: "The prayer of one who has a hadath is not accepted until he performs ablution" (Al-Bukhari 135).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '002-tahara',
    },
    points: 15,
    tags: ['fiqh', 'hadath', 'purification'],
  },
  {
    id: 'purif-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'est-ce que le "Tayammum" et quand est-il permis ?',
      ar: 'ما هو "التيمم" ومتى يُباح؟',
      en: 'What is "Tayammum" and when is it permitted?',
    },
    options: [
      { id: 'a', text: { fr: 'Ablution avec du sable, toujours permis', ar: 'وضوء بالرمل، مباح دائماً', en: 'Ablution with sand, always permitted' } },
      { id: 'b', text: { fr: 'Purification avec la terre pure, quand on ne trouve pas d\'eau ou en cas de maladie', ar: 'طهارة بالصعيد الطيب، عند فقد الماء أو المرض', en: 'Purification with clean earth, when no water is found or in case of illness' } },
      { id: 'c', text: { fr: 'Lavage avec de l\'huile', ar: 'غسل بالزيت', en: 'Washing with oil' } },
      { id: 'd', text: { fr: 'Prière sans ablution', ar: 'صلاة بدون طهارة', en: 'Prayer without ablution' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Mais si vous êtes malades [...] et que vous ne trouviez pas d\'eau, alors recourez à la terre pure, passez-en sur vos visages et vos mains » (Al-Ma\'ida : 6). Il vaut aussi pour l\'impureté majeure : « Prends la terre : elle te suffit » (Al-Bukhari 344).',
      ar: '﴿ وَإِنْ كُنْتُمْ مَرْضَىٰ [...] فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا صَعِيدًا طَيِّبًا فَامْسَحُوا بِوُجُوهِكُمْ وَأَيْدِيكُمْ مِنْهُ ﴾ (المائدة: 6). ويجزئ عن الحدث الأكبر: « عَلَيْكَ بِالصَّعِيدِ، فَإِنَّهُ يَكْفِيكَ » (البخاري 344).',
      en: '"But if you are ill [...] and do not find water, then seek clean earth and wipe over your faces and hands with it" (Al-Ma\'ida: 6). It is also valid for major impurity: "Use the earth: it is enough for you" (Al-Bukhari 344).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '006-tayammum',
    },
    points: 15,
    tags: ['fiqh', 'tayammum', 'purification'],
  },
  {
    id: 'purif-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Laquelle de ces réponses ne cite que des souillures (najassa) mentionnées par les hadiths ?',
      ar: 'أيّ هذه الأجوبة لا يذكر إلا نجاسات وردت في الأحاديث؟',
      en: 'Which of these answers lists only impurities (najassa) mentioned in the hadiths?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'urine, le crottin, le madhy et le sang des menstrues', ar: 'البول والروث والمذي ودم الحيض', en: 'Urine, dung, madhy and menstrual blood' } },
      { id: 'b', text: { fr: 'La sueur de celui qui est en état de janaba', ar: 'عرق الجنب', en: 'The sweat of one in a state of janabah' } },
      { id: 'c', text: { fr: 'Le croyant en état de janaba', ar: 'المؤمن إذا كان جنبًا', en: 'The believer in a state of janabah' } },
      { id: 'd', text: { fr: 'L\'eau de mer', ar: 'ماء البحر', en: 'Sea water' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'L\'urine (Al-Bukhari 220), le crottin, « c\'est une souillure » (Al-Bukhari 156), le madhy (Al-Bukhari 269) et le sang des menstrues (Al-Bukhari 227). En revanche : « Le croyant ne devient pas impur » (Al-Bukhari 283) ; Ibn \'Umar priait dans le vêtement où il avait transpiré en état de janaba (Al-Muwaṭṭa\' 2, 87) ; l\'eau de mer est purifiante (Abu Dawud 83).',
      ar: 'البول (البخاري 220)، والروث: « هَذَا رِكْسٌ » (البخاري 156)، والمذي (البخاري 269)، ودم الحيض (البخاري 227). أما المؤمن: « سُبْحَانَ اللَّهِ، إِنَّ الْمُؤْمِنَ لاَ يَنْجُسُ » (البخاري 283)، وكان ابن عمر « يَعْرَقُ فِي الثَّوْبِ وَهُوَ جُنُبٌ ثُمَّ يُصَلِّي فِيهِ » (الموطأ 2، 87)، وماء البحر طهور (أبو داود 83).',
      en: 'Urine (Al-Bukhari 220), dung, "it is filth" (Al-Bukhari 156), madhy (Al-Bukhari 269) and menstrual blood (Al-Bukhari 227). On the other hand: "The believer does not become impure" (Al-Bukhari 283); Ibn \'Umar prayed in the garment he had sweated in while in janabah (Al-Muwatta\' 2, 87); sea water is purifying (Abu Dawud 83).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '003-najassa',
    },
    points: 15,
    tags: ['fiqh', 'najasa', 'impurity'],
  },
  {
    id: 'purif-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Comment purifie-t-on un endroit souillé par de l\'urine ?',
      ar: 'كيف يُطهَّر الموضع الذي أصابه البول؟',
      en: 'How does one purify a spot soiled by urine?',
    },
    options: [
      { id: 'a', text: { fr: 'En le séchant au soleil', ar: 'بتجفيفه في الشمس', en: 'By drying it in the sun' } },
      { id: 'b', text: { fr: 'En versant de l\'eau dessus', ar: 'بصبّ الماء عليه', en: 'By pouring water over it' } },
      { id: 'c', text: { fr: 'En le jetant', ar: 'بالتخلص منه', en: 'By throwing it away' } },
      { id: 'd', text: { fr: 'En récitant des invocations', ar: 'بالدعاء', en: 'By reciting invocations' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Prophète ﷺ fit verser un seau d\'eau sur l\'urine du Bédouin dans la mosquée : « vous avez été envoyés pour faciliter, non pour compliquer » (Al-Bukhari 220). Pour le nourrisson qui ne mange pas encore, il versa de l\'eau sur son urine (Al-Bukhari 222) ; dans la version « il l\'aspergea (naḍaḥa) sans la laver » (Al-Bukhari 223), al-Bājī explique qu\'il versa assez d\'eau pour la recouvrir et en ôter couleur, goût et odeur, l\'urine du nourrisson étant impure chez Mālik (al-Bājī, *al-Muntaqā*, t. 1, p. 128).',
      ar: 'أمر النبي ﷺ بصبّ دلو من ماء على بول الأعرابي في المسجد: « فَإِنَّمَا بُعِثْتُمْ مُيَسِّرِينَ، وَلَمْ تُبْعَثُوا مُعَسِّرِينَ » (البخاري 220). وفي الرضيع الذي لم يأكل الطعام: « فَدَعَا بِمَاءٍ فَأَتْبَعَهُ إِيَّاهُ » (البخاري 222)، و« فَدَعَا بِمَاءٍ فَنَضَحَهُ وَلَمْ يَغْسِلْهُ » (البخاري 223)، وفسّر الباجي النضح بأنه صبّ عليه من الماء ما غمره وأذهب لونه وطعمه وريحه، وبول الصبي نجس في مذهب مالك (الباجي، المنتقى، ج 1 ص 128).',
      en: 'The Prophet ﷺ had a bucket of water poured over the Bedouin\'s urine in the mosque: "you have been sent to make things easy, not to make them difficult" (Al-Bukhari 220). For an infant not yet eating food, he poured water over the urine (Al-Bukhari 222); in the version "he sprinkled it (naḍaḥa) and did not wash it" (Al-Bukhari 223), al-Bājī explains that he poured enough water to cover it and remove its colour, taste and smell, since the infant\'s urine is impure for Mālik (al-Bājī, *al-Muntaqā*, vol. 1, p. 128).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '003-najassa',
    },
    points: 15,
    tags: ['fiqh', 'najasa', 'purification'],
  },
  {
    id: 'purif-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'est-ce que le "Masah \'ala al-Khuffayn" (المسح على الخفين) ?',
      ar: 'ما هو "المسح على الخفين"؟',
      en: 'What is "Masah \'ala al-Khuffayn"?',
    },
    options: [
      { id: 'a', text: { fr: 'Passer les mains mouillées sur les khuffs (chaussons de cuir) au lieu de laver les pieds', ar: 'إمرار اليدين المبلولتين على الخفين بدل غسل القدمين', en: 'Wiping wet hands over the khuffs (leather socks) instead of washing the feet' } },
      { id: 'b', text: { fr: 'Essuyer la tête', ar: 'مسح الرأس', en: 'Wiping the head' } },
      { id: 'c', text: { fr: 'Laver les mains', ar: 'غسل اليدين', en: 'Washing hands' } },
      { id: 'd', text: { fr: 'Le tayammum', ar: 'التيمم', en: 'Tayammum' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Condition : les avoir enfilés en état de pureté, « je les ai enfilés alors que mes pieds étaient purs » (Al-Bukhari 206). Durée : chez Mālik, aucune durée n\'est fixée ; on essuie tant qu\'on ne les a pas ôtés et qu\'on n\'est pas en état de janaba (*Risāla* d\'Ibn Abī Zayd al-Qayrawānī, p. 22 ; Ibn \'Abd al-Barr, *al-Kāfī fī fiqh ahl al-Madīna*, t. 1, p. 176).',
      ar: 'شرطه لبسهما على طهارة: « دَعْهُمَا، فَإِنِّي أَدْخَلْتُهُمَا طَاهِرَتَيْنِ » (البخاري 206). ولا توقيت له عند مالك: يمسح ما لم ينزعهما أو تصبه جنابة (رسالة ابن أبي زيد القيرواني، ص 22؛ ابن عبد البر، الكافي في فقه أهل المدينة، ج 1 ص 176).',
      en: 'Condition: having put them on in a state of purity, "I put them on while my feet were pure" (Al-Bukhari 206). Duration: for Mālik there is no fixed limit; one wipes as long as one has not taken them off and is not in a state of janabah (Ibn Abī Zayd al-Qayrawānī, *ar-Risāla*, p. 22; Ibn \'Abd al-Barr, *al-Kāfī*, vol. 1, p. 176).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '004-wudu',
    },
    points: 15,
    tags: ['fiqh', 'wudu', 'khuff'],
  },
  {
    id: 'purif-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Comment le Prophète ﷺ commençait-il le bain de la janaba ?',
      ar: 'بماذا كان النبي ﷺ يبدأ غسل الجنابة؟',
      en: 'How did the Prophet ﷺ begin the bath of janabah?',
    },
    options: [
      { id: 'a', text: { fr: 'Il se lavait les mains, lavait ses parties intimes, puis faisait ses ablutions comme pour la prière', ar: 'يغسل يديه، ثم فرجه، ثم يتوضأ وضوءه للصلاة', en: 'He washed his hands, washed his private parts, then performed ablution as for prayer' } },
      { id: 'b', text: { fr: 'Il commençait par laver ses pieds', ar: 'يبدأ بغسل رجليه', en: 'He began by washing his feet' } },
      { id: 'c', text: { fr: 'Il versait l\'eau sur sa tête sans rien d\'autre', ar: 'يصبّ الماء على رأسه فقط', en: 'He poured water over his head and nothing else' } },
      { id: 'd', text: { fr: 'Il faisait d\'abord le tayammum', ar: 'يتيمم أولًا', en: 'He first performed tayammum' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '\'Aisha : il commençait par se laver les mains, versait l\'eau de la main droite sur la gauche et lavait ses parties intimes, puis faisait ses ablutions comme pour la prière ; ensuite il faisait pénétrer l\'eau jusqu\'à la racine des cheveux, versait trois poignées sur sa tête, répandait l\'eau sur le reste du corps et lavait enfin ses pieds (Al-Bukhari 248, Muslim 316).',
      ar: 'قالت عائشة: كان إذا اغتسل من الجنابة يبدأ فيغسل يديه، ثم يفرغ بيمينه على شماله فيغسل فرجه، ثم يتوضأ وضوءه للصلاة، ثم يُدخل أصابعه في أصول الشعر، ثم يحفن على رأسه ثلاث حفنات، ثم يفيض على سائر جسده، ثم يغسل رجليه (البخاري 248، مسلم 316).',
      en: '\'Aisha: he began by washing his hands, poured water with his right hand onto his left and washed his private parts, then performed ablution as for prayer; then he ran water into the roots of his hair, poured three handfuls over his head, poured water over the rest of his body and finally washed his feet (Al-Bukhari 248, Muslim 316).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '005-ghusl',
    },
    points: 15,
    tags: ['fiqh', 'ghusl', 'sunnah'],
  },

  // --- Questions Difficiles (4) ---
  {
    id: 'purif-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon l\'imam Mālik, comment fait-on le tayammum ?',
      ar: 'كيف التيمم عند الإمام مالك؟',
      en: 'According to Imam Malik, how is tayammum performed?',
    },
    options: [
      { id: 'a', text: { fr: 'Une frappe pour le visage et une pour les mains, en les essuyant jusqu\'aux coudes', ar: 'ضربة للوجه وضربة لليدين، ويمسحهما إلى المرفقين', en: 'One strike for the face and one for the hands, wiping them up to the elbows' } },
      { id: 'b', text: { fr: 'Trois frappes, une pour chaque membre', ar: 'ثلاث ضربات، لكل عضو ضربة', en: 'Three strikes, one for each body part' } },
      { id: 'c', text: { fr: 'On essuie seulement le visage', ar: 'يمسح الوجه فقط', en: 'One wipes only the face' } },
      { id: 'd', text: { fr: 'On se roule dans la terre', ar: 'يتمرّغ في التراب', en: 'One rolls in the earth' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik : « On frappe une fois pour le visage et une fois pour les mains, et on les essuie jusqu\'aux coudes » (Al-Muwaṭṭa\' 2, 91) ; Ibn \'Umar faisait ainsi (Al-Muwaṭṭa\' 2, 90). Dans cette description, l\'obligatoire est l\'intention, le visage entier et les mains jusqu\'aux poignets ; la deuxième frappe et les coudes sont recommandés (Ibn \'Abd al-Barr, *al-Istidhkār*, t. 1, p. 310-311). Le hadith de \'Ammar (une seule frappe, visage et mains, sans se rouler dans la terre : Al-Bukhari 338, Muslim 368) est, chez les malikites, la preuve de ce minimum.',
      ar: 'قال مالك: « يَضْرِبُ ضَرْبَةً لِلْوَجْهِ وَضَرْبَةً لِلْيَدَيْنِ وَيَمْسَحُهُمَا إِلَى الْمِرْفَقَيْنِ » (الموطأ 2، 91)، وهكذا كان يفعل ابن عمر (الموطأ 2، 90). والواجب من ذلك عند مالك: النية، ومسح الوجه كله، واليدين إلى الكوعين؛ والضربة الثانية وبلوغ المرفقين مستحب (ابن عبد البر، الاستذكار، ج 1 ص 310-311). وحديث عمار، وفيه ضربة واحدة للوجه والكفين دون تمرّغ: « إِنَّمَا كَانَ يَكْفِيكَ هَكَذَا » (البخاري 338، مسلم 368)، هو عند المالكية دليل هذا القدر الواجب.',
      en: 'Malik: "One strikes once for the face and once for the hands, and wipes them up to the elbows" (Al-Muwatta\' 2, 91); Ibn \'Umar did so (Al-Muwatta\' 2, 90). In this description, what is obligatory is the intention, the whole face and the hands up to the wrists; the second strike and the elbows are recommended (Ibn \'Abd al-Barr, *al-Istidhkār*, vol. 1, p. 310-311). The hadith of \'Ammar (a single strike for the face and hands, without rolling in the earth: Al-Bukhari 338, Muslim 368) is, for the Malikis, the proof of this minimum.',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '006-tayammum',
    },
    points: 20,
    tags: ['fiqh', 'tayammum', 'maliki'],
  },
  {
    id: 'purif-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Un homme en état de janaba plonge par distraction le doigt dans l\'eau préparée pour son bain. Que répond Mālik ?',
      ar: 'جنبٌ أدخل إصبعه سهوًا في الماء المعدّ لغسله. بماذا أجاب مالك؟',
      en: 'A man in a state of janabah absent-mindedly dips his finger into the water prepared for his bath. What does Malik answer?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'eau devient impure dans tous les cas', ar: 'ينجس الماء في كل حال', en: 'The water becomes impure in every case' } },
      { id: 'b', text: { fr: 'Si son doigt n\'a touché aucune saleté, l\'eau ne devient pas impure', ar: 'إن لم يكن أصاب إصبعه أذى فلا ينجس الماء', en: 'If no filth was on his finger, the water does not become impure' } },
      { id: 'c', text: { fr: 'Il doit jeter l\'eau et faire le tayammum', ar: 'يريق الماء ويتيمم', en: 'He must pour the water away and perform tayammum' } },
      { id: 'd', text: { fr: 'Il doit d\'abord faire ses ablutions', ar: 'يتوضأ أولًا', en: 'He must first perform ablution' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : « Si son doigt n\'a touché aucune saleté, je ne considère pas que cela rende l\'eau impure » (Al-Muwaṭṭa\' 2, 88). Et le Prophète ﷺ a dit : « Le croyant ne devient pas impur » (Al-Bukhari 283).',
      ar: 'قال مالك: « إِنْ لَمْ يَكُنْ أَصَابَ أَصْبُعَهُ أَذًى فَلاَ أَرَى ذَلِكَ يُنَجِّسُ عَلَيْهِ الْمَاءَ » (الموطأ 2، 88). وقال النبي ﷺ: « سُبْحَانَ اللَّهِ، إِنَّ الْمُؤْمِنَ لاَ يَنْجُسُ » (البخاري 283).',
      en: 'Malik: "If no filth was on his finger, I do not consider that it makes the water impure" (Al-Muwatta\' 2, 88). And the Prophet ﷺ said: "The believer does not become impure" (Al-Bukhari 283).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '002-tahara',
    },
    points: 20,
    tags: ['fiqh', 'water', 'maliki'],
  },
  {
    id: 'purif-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelle est la différence entre l\'Istinja et l\'Istijmar ?',
      ar: 'ما الفرق بين الاستنجاء والاستجمار؟',
      en: 'What is the difference between Istinja and Istijmar?',
    },
    options: [
      { id: 'a', text: { fr: 'Istinja = se nettoyer après les besoins, notamment à l\'eau ; Istijmar = se nettoyer avec des pierres, jusqu\'à ce que l\'endroit soit propre', ar: 'الاستنجاء = إزالة الخارج بعد قضاء الحاجة، ومنه الماء؛ الاستجمار = الإزالة بالحجارة حتى يَنقى المحل', en: 'Istinja = cleaning oneself after relieving oneself, notably with water; Istijmar = cleaning with stones, until the place is clean' } },
      { id: 'b', text: { fr: 'Ils sont identiques', ar: 'متماثلان', en: 'They are identical' } },
      { id: 'c', text: { fr: 'Istijmar = eau, Istinja = pierres', ar: 'الاستجمار = الماء، الاستنجاء = الحجارة', en: 'Istijmar = water, Istinja = stones' } },
      { id: 'd', text: { fr: 'Istinja est pour les hommes', ar: 'الاستنجاء للرجال', en: 'Istinja is for men' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Prophète ﷺ se nettoyait avec l\'eau (Muslim 271). Avec des pierres : ni crottin ni os, et le hadith dit « pas moins de trois » (Muslim 262), en nombre impair (Al-Bukhari 161) ; chez Mālik, c\'est la propreté obtenue qui compte, pas le nombre, et il est recommandé de compléter à trois (al-Bājī, *al-Muntaqā*, t. 1, p. 68). Mālik : « J\'aime laver mon sexe de l\'urine » (Al-Muwaṭṭa\' 2, 111).',
      ar: 'كان النبي ﷺ « فَيَسْتَنْجِي بِالْمَاءِ » (مسلم 271). وبالحجارة: « أَوْ أَنْ نَسْتَنْجِيَ بِأَقَلَّ مِنْ ثَلاَثَةِ أَحْجَارٍ أَوْ أَنْ نَسْتَنْجِيَ بِرَجِيعٍ أَوْ بِعَظْمٍ » (مسلم 262)، « وَمَنِ اسْتَجْمَرَ فَلْيُوتِرْ » (البخاري 161). والمعتبر عند مالك الإنقاء لا العدد، ويُستحب أن يكمل ثلاثة أحجار (الباجي، المنتقى، ج 1 ص 68). وقال مالك: « وَأَنَا أُحِبُّ أَنْ أَغْسِلَ الْفَرْجَ مِنَ الْبَوْلِ » (الموطأ 2، 111).',
      en: 'The Prophet ﷺ cleaned himself with water (Muslim 271). With stones: neither dung nor bone, and the hadith says "no fewer than three" (Muslim 262), in an odd number (Al-Bukhari 161); for Mālik what counts is the cleanliness obtained, not the number, and it is recommended to complete three (al-Bājī, *al-Muntaqā*, vol. 1, p. 68). Malik: "I like to wash my private part of urine" (Al-Muwatta\' 2, 111).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '009-istinja',
    },
    points: 20,
    tags: ['fiqh', 'istinja', 'istijmar'],
  },
  {
    id: 'purif-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quand la femme en état de menstrues (hayd) peut-elle reprendre la prière ?',
      ar: 'متى تستأنف الحائض الصلاة؟',
      en: 'When can a menstruating woman resume prayer?',
    },
    options: [
      { id: 'a', text: { fr: 'Dès la fin de l\'écoulement, même avant le ghusl', ar: 'فور انقطاع الدم، حتى قبل الغسل', en: 'As soon as bleeding stops, even before ghusl' } },
      { id: 'b', text: { fr: 'Après le ghusl obligatoire', ar: 'بعد الغسل الواجب', en: 'After the obligatory ghusl' } },
      { id: 'c', text: { fr: 'Après 7 jours dans tous les cas', ar: 'بعد 7 أيام في جميع الحالات', en: 'After 7 days in all cases' } },
      { id: 'd', text: { fr: 'Elle n\'a pas besoin de ghusl', ar: 'لا تحتاج للغسل', en: 'She doesn\'t need ghusl' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Quand ses jours sont passés : « puis lave-toi et prie » (Al-Bukhari 325). Elle ne rattrape pas les prières manquées, mais rattrape le jeûne : « on nous ordonnait de rattraper le jeûne, et on ne nous ordonnait pas de rattraper la prière » (Muslim 335).',
      ar: 'إذا مضت أيامها: « ثُمَّ اغْتَسِلِي وَصَلِّي » (البخاري 325). ولا تقضي الصلاة وتقضي الصوم: « فَنُؤْمَرُ بِقَضَاءِ الصَّوْمِ وَلاَ نُؤْمَرُ بِقَضَاءِ الصَّلاَةِ » (مسلم 335).',
      en: 'When her days have passed: "then bathe and pray" (Al-Bukhari 325). She does not make up the missed prayers, but makes up the fast: "we were ordered to make up the fast, and we were not ordered to make up the prayer" (Muslim 335).',
    },
    reference: {
      courseSlug: 'bases-fiqh-ibadat-purification',
      lessonId: '007-hayd-nifas',
    },
    points: 20,
    tags: ['fiqh', 'hayd', 'ghusl'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizPurification: Quiz = {
  id: 'quiz-fiqh-purification',
  type: 'module',
  courseSlug: 'bases-fiqh-ibadat-purification',
  title: {
    fr: 'Quiz : La Purification (Tahara)',
    ar: 'اختبار: الطهارة',
    en: 'Quiz: Purification (Tahara)',
  },
  description: {
    fr: 'Testez vos connaissances sur les règles de purification : wudu, ghusl, tayammum, impuretés.',
    ar: 'اختبر معلوماتك عن أحكام الطهارة: الوضوء، الغسل، التيمم، النجاسات.',
    en: 'Test your knowledge of purification rules: wudu, ghusl, tayammum, impurities.',
  },
  instructions: {
    fr: 'Maîtrisez les fondements de la purification, condition de la prière.',
    ar: 'أتقن أساسيات الطهارة، شرط الصلاة.',
    en: 'Master the foundations of purification, a condition for prayer.',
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
  updatedAt: '2026-12-10',
};

export default quizPurification;
