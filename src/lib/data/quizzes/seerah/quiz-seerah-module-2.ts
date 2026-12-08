/**
 * Quiz Seerah - Module 2 : La Période Mecquoise
 * 
 * Ce quiz couvre la vie du Prophète ﷺ à La Mecque :
 * début de la révélation, persécution, miracles
 * 
 * Niveau : Débutant à Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'seerah2-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Où le Prophète ﷺ se retirait-il pour adorer Allah avant la révélation ?',
      ar: 'أين كان النبي ﷺ يخلو ليتعبّد قبل الوحي؟',
      en: 'Where did the Prophet ﷺ withdraw to worship Allah before the revelation?',
    },
    options: [
      { id: 'a', text: { fr: 'À la Ka\'ba', ar: 'في الكعبة', en: 'At the Ka\'ba' } },
      { id: 'b', text: { fr: 'Dans la grotte de Ḥirā\'', ar: 'في غار حراء', en: 'In the cave of Ḥirā\'' } },
      { id: 'c', text: { fr: 'Dans la grotte de Thawr', ar: 'في غار ثور', en: 'In the cave of Thawr' } },
      { id: 'd', text: { fr: 'À Médine', ar: 'في المدينة', en: 'In Medina' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ā\'isha raconte que la solitude lui fut rendue chère : il se retirait dans la grotte de Ḥirā\' pour le taḥannuth, c\'est-à-dire l\'adoration, plusieurs nuits de suite, puis revenait vers Khadīja reprendre des provisions (al-Bukhārī 3).',
      ar: 'قالت عائشة: « ثُمَّ حُبِّبَ إِلَيْهِ الْخَلاَءُ، وَكَانَ يَخْلُو بِغَارِ حِرَاءٍ فَيَتَحَنَّثُ فِيهِ ـ وَهُوَ التَّعَبُّدُ » (البخاري 3).',
      en: '\'Ā\'isha relates that solitude was made dear to him: he would withdraw to the cave of Ḥirā\' for taḥannuth, that is, worship, for several nights in a row, then return to Khadīja for provisions (al-Bukhārī 3).',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-006',
    },
    points: 10,
    tags: ['seerah', 'revelation', 'hira'],
  },
  {
    id: 'seerah2-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'À partir de quel événement les Compagnons comptèrent-ils les années ?',
      ar: 'من أي حدث عدّ الصحابة السنين؟',
      en: 'From which event did the Companions count the years?',
    },
    options: [
      { id: 'a', text: { fr: 'La première révélation', ar: 'الوحي الأول', en: 'The first revelation' } },
      { id: 'b', text: { fr: 'L\'arrivée du Prophète ﷺ à Médine', ar: 'مقدم النبي ﷺ المدينة', en: 'The Prophet\'s ﷺ arrival in Medina' } },
      { id: 'c', text: { fr: 'La mort du Prophète ﷺ', ar: 'وفاة النبي ﷺ', en: 'The Prophet\'s ﷺ death' } },
      { id: 'd', text: { fr: 'La victoire de Badr', ar: 'غزوة بدر', en: 'The victory of Badr' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Sahl ibn Sa\'d : « Ils ne comptèrent ni à partir de l\'envoi du Prophète ﷺ, ni à partir de sa mort : ils ne comptèrent qu\'à partir de son arrivée à Médine » (al-Bukhārī 3934). Le calendrier commence par un départ.',
      ar: 'قال سهل بن سعد: « مَا عَدُّوا مِنْ مَبْعَثِ النَّبِيِّ ﷺ وَلاَ مِنْ وَفَاتِهِ، مَا عَدُّوا إِلاَّ مِنْ مَقْدَمِهِ الْمَدِينَةَ » (البخاري 3934).',
      en: 'Sahl ibn Sa\'d: "They did not count from the sending of the Prophet ﷺ, nor from his death: they counted only from his arrival in Medina" (al-Bukhārī 3934). The calendar begins with a departure.',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-013',
    },
    points: 10,
    tags: ['seerah', 'hijra', 'calendrier'],
  },
  {
    id: 'seerah2-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quand le Prophète ﷺ lui dit « J\'ai eu peur pour moi-même », que lui répondit Khadīja ?',
      ar: 'لما قال النبي ﷺ لخديجة: « لَقَدْ خَشِيتُ عَلَى نَفْسِي »، بم أجابته؟',
      en: 'When the Prophet ﷺ told her "I feared for myself", what did Khadīja answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Va consulter un devin »', ar: '"اذهب إلى كاهن"', en: '"Go and consult a soothsayer"' } },
      { id: 'b', text: { fr: '« Non, par Allah ! Allah ne t\'humiliera jamais… »', ar: '« كَلاَّ وَاللَّهِ مَا يُخْزِيكَ اللَّهُ أَبَدًا »', en: '"No, by Allah! Allah will never disgrace you…"' } },
      { id: 'c', text: { fr: '« Garde cela secret »', ar: '"اكتم هذا"', en: '"Keep this secret"' } },
      { id: 'd', text: { fr: '« Retourne à la grotte »', ar: '"ارجع إلى الغار"', en: '"Go back to the cave"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Non, par Allah ! Allah ne t\'humiliera jamais. Tu maintiens les liens de parenté, tu portes la charge de celui qui ne peut se suffire, tu donnes à celui qui n\'a rien, tu honores ton hôte, et tu soutiens ceux que frappent les épreuves » (al-Bukhārī 3). Sa certitude venait de ce qu\'elle avait vu de lui.',
      ar: 'قالت خديجة: « كَلاَّ وَاللَّهِ مَا يُخْزِيكَ اللَّهُ أَبَدًا، إِنَّكَ لَتَصِلُ الرَّحِمَ، وَتَحْمِلُ الْكَلَّ، وَتَكْسِبُ الْمَعْدُومَ، وَتَقْرِي الضَّيْفَ، وَتُعِينُ عَلَى نَوَائِبِ الْحَقِّ » (البخاري 3).',
      en: '"No, by Allah! Allah will never disgrace you. You keep the ties of kinship, you carry the burden of the one who cannot manage, you give to the one who has nothing, you honour your guest, and you support those struck by hardship" (al-Bukhārī 3). Her certainty came from what she had seen of him.',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-006',
    },
    points: 10,
    tags: ['seerah', 'khadija', 'revelation'],
  },
  {
    id: 'seerah2-q004',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Au début de sa mission, le Prophète ﷺ était caché, et son peuple était acharné contre lui.',
      ar: 'كان النبي ﷺ في أول أمره مستخفيا، وقومه جرآء عليه.',
      en: 'At the start of his mission, the Prophet ﷺ was in hiding, and his people were bold against him.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. \'Amr ibn \'Abasa le trouva à La Mecque « caché, son peuple acharné contre lui ». À la question « Qui est avec toi ? », il répondit : « Un homme libre et un esclave » : Abū Bakr et Bilāl (Muslim 832).',
      ar: 'صحيح. قال عمرو بن عبسة: « فَإِذَا رَسُولُ اللَّهِ ﷺ مُسْتَخْفِيًا جُرَءَاءُ عَلَيْهِ قَوْمُهُ »، وقال النبي ﷺ: « حُرٌّ وَعَبْدٌ » (مسلم 832).',
      en: 'True. \'Amr ibn \'Abasa found him in Mecca "in hiding, his people bold against him". When asked "Who is with you?", he answered: "A free man and a slave": Abū Bakr and Bilāl (Muslim 832).',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-007',
    },
    points: 10,
    tags: ['seerah', 'dawa', 'debut'],
  },
  {
    id: 'seerah2-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quand descendit « Et avertis les gens qui te sont les plus proches », où le Prophète ﷺ monta-t-il pour appeler les clans de Quraysh ?',
      ar: 'لما نزلت ﴿ وَأَنْذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ ﴾، على أي جبل صعد النبي ﷺ ينادي بطون قريش؟',
      en: 'When "And warn, [O Muhammad], your closest kindred" came down, where did the Prophet ﷺ climb to call the clans of Quraysh?',
    },
    options: [
      { id: 'a', text: { fr: 'Le mont Uḥud', ar: 'جبل أحد', en: 'Mount Uḥud' } },
      { id: 'b', text: { fr: 'Le mont aṣ-Ṣafā', ar: 'الصفا', en: 'Mount aṣ-Ṣafā' } },
      { id: 'c', text: { fr: 'Le mont Thawr', ar: 'جبل ثور', en: 'Mount Thawr' } },
      { id: 'd', text: { fr: 'Le mont \'Arafa', ar: 'جبل عرفة', en: 'Mount \'Arafa' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Abbās : il monta sur aṣ-Ṣafā et appela « Ô Banū Fihr ! Ô Banū \'Adī ! ». Ils répondirent : « Nous n\'avons jamais connu de toi que la vérité », puis il dit : « Je suis pour vous un avertisseur, avant un châtiment terrible » (al-Bukhārī 4770).',
      ar: 'قال ابن عباس: « صَعِدَ النَّبِيُّ ﷺ عَلَى الصَّفَا فَجَعَلَ يُنَادِي يَا بَنِي فِهْرٍ، يَا بَنِي عَدِيٍّ »، فقالوا: « نَعَمْ، مَا جَرَّبْنَا عَلَيْكَ إِلاَّ صِدْقًا » (البخاري 4770).',
      en: 'Ibn \'Abbās: he climbed aṣ-Ṣafā and called out "O Banū Fihr! O Banū \'Adī!". They answered: "We have never known anything from you but the truth", then he said: "I am a warner to you, ahead of a severe punishment" (al-Bukhārī 4770).',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-008',
    },
    points: 10,
    tags: ['seerah', 'dawa', 'safa'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'seerah2-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'annonça Waraqa ibn Nawfal au Prophète ﷺ ?',
      ar: 'بم أخبر ورقةُ بن نوفل النبيَّ ﷺ؟',
      en: 'What did Waraqa ibn Nawfal tell the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: 'Que son peuple le chasserait, car jamais un homme n\'a apporté ce qu\'il apporte sans être pris pour ennemi', ar: 'أن قومه سيخرجونه، فلم يأت رجل قط بمثل ما جاء به إلا عودي', en: 'That his people would drive him out, for never has a man brought what he brings without being treated as an enemy' } },
      { id: 'b', text: { fr: 'Qu\'il deviendrait roi des Arabes', ar: 'أنه سيصير ملك العرب', en: 'That he would become king of the Arabs' } },
      { id: 'c', text: { fr: 'Qu\'il devait garder le secret toute sa vie', ar: 'أن عليه أن يكتم الأمر طول حياته', en: 'That he had to keep it secret all his life' } },
      { id: 'd', text: { fr: 'Que la vision venait d\'un djinn', ar: 'أن ما رآه من الجن', en: 'That the vision came from a jinn' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Waraqa reconnut « le Nāmūs qu\'Allah a fait descendre sur Moïse », puis dit : « Jamais un homme n\'a apporté ce que tu apportes sans être pris pour ennemi » ; il mourut peu après (al-Bukhārī 3).',
      ar: 'قال ورقة: « هَذَا النَّامُوسُ الَّذِي نَزَّلَ اللَّهُ عَلَى مُوسَى »، ثم قال: « لَمْ يَأْتِ رَجُلٌ قَطُّ بِمِثْلِ مَا جِئْتَ بِهِ إِلاَّ عُودِيَ » (البخاري 3).',
      en: 'Waraqa recognised "the Nāmūs whom Allah sent down to Moses", then said: "Never has a man brought what you bring without being treated as an enemy"; he died soon after (al-Bukhārī 3).',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-006',
    },
    points: 15,
    tags: ['seerah', 'waraqa', 'revelation'],
  },
  {
    id: 'seerah2-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que répondit le Prophète ﷺ à Asmā\' bint \'Umays, émigrée d\'Abyssinie, quand \'Umar disait avoir plus de droit qu\'elle sur lui ?',
      ar: 'بم أجاب النبي ﷺ أسماء بنت عميس، وقد قال عمر إنه أحق به منها؟',
      en: 'What did the Prophet ﷺ answer Asmā\' bint \'Umays, an emigrant from Abyssinia, when \'Umar claimed more right to him than she had?',
    },
    options: [
      { id: 'a', text: { fr: '« Vous, les gens du bateau, vous avez deux émigrations »', ar: '« لَكُمْ أَنْتُمْ أَهْلَ السَّفِينَةِ هِجْرَتَانِ »', en: '"You, the people of the ship, have two emigrations"' } },
      { id: 'b', text: { fr: '« Votre émigration ne compte pas »', ar: '"هجرتكم لا تُحسب"', en: '"Your emigration does not count"' } },
      { id: 'c', text: { fr: '« \'Umar a raison »', ar: '"صدق عمر"', en: '"\'Umar is right"' } },
      { id: 'd', text: { fr: '« Vous auriez dû rester en Abyssinie »', ar: '"كان عليكم البقاء في الحبشة"', en: '"You should have stayed in Abyssinia"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Il n\'a pas plus de droit sur moi que vous. Lui et ses compagnons ont une seule émigration ; et vous, les gens du bateau, vous en avez deux » (al-Bukhārī 4231). Asmā\' avait dit : « Nous étions dans la terre des lointains et des hostiles, en Abyssinie, et cela pour Allah et pour Son Messager » (al-Bukhārī 4230).',
      ar: 'قال النبي ﷺ: « لَيْسَ بِأَحَقَّ بِي مِنْكُمْ، وَلَهُ وَلأَصْحَابِهِ هِجْرَةٌ وَاحِدَةٌ، وَلَكُمْ أَنْتُمْ أَهْلَ السَّفِينَةِ هِجْرَتَانِ » (البخاري 4231).',
      en: '"He has no more right to me than you. He and his companions have one emigration; and you, the people of the ship, have two" (al-Bukhārī 4231). Asmā\' had said: "We were in the land of the distant and the hostile, in Abyssinia, and that was for Allah and His Messenger" (al-Bukhārī 4230).',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-009',
    },
    points: 15,
    tags: ['seerah', 'hijra', 'abyssinie'],
  },
  {
    id: 'seerah2-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'De son propre aveu, qu\'est-ce qui empêcha Abū Ṭālib de prononcer « Lā ilāha illā Allāh » ?',
      ar: 'ما الذي منع أبا طالب، باعترافه، من قول « لا إله إلا الله »؟',
      en: 'By his own admission, what stopped Abū Ṭālib from saying "Lā ilāha illā Allāh"?',
    },
    options: [
      { id: 'a', text: { fr: 'La crainte que Quraysh lui fasse honte en disant que la peur de la mort l\'y avait poussé', ar: 'خشية أن تعيّره قريش بأن الجزع حمله على ذلك', en: 'The fear that Quraysh would shame him, saying fear of death had driven him to it' } },
      { id: 'b', text: { fr: 'Il n\'avait jamais entendu cette parole', ar: 'لم يسمع بهذه الكلمة قط', en: 'He had never heard that word' } },
      { id: 'c', text: { fr: 'Le Prophète ﷺ n\'était pas à son chevet', ar: 'لم يكن النبي ﷺ عنده', en: 'The Prophet ﷺ was not at his bedside' } },
      { id: 'd', text: { fr: 'Il était trop malade pour parler', ar: 'كان أشد مرضا من أن يتكلم', en: 'He was too ill to speak' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« N\'était que Quraysh me ferait honte, en disant que c\'est la peur de la mort qui m\'y a poussé, je t\'aurais réjoui les yeux en la prononçant » (Muslim 25). Allah révéla : « Tu [Muhammad] ne diriges pas celui que tu aimes » [Al-Qasas : 56] (al-Bukhārī 3884).',
      ar: 'قال أبو طالب: « لَوْلاَ أَنْ تُعَيِّرَنِي قُرَيْشٌ يَقُولُونَ إِنَّمَا حَمَلَهُ عَلَى ذَلِكَ الْجَزَعُ لأَقْرَرْتُ بِهَا عَيْنَكَ » (مسلم 25)، فأنزل الله: ﴿ إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ ﴾ (البخاري 3884).',
      en: '"Were it not that Quraysh would shame me, saying that it was fear of death that drove me to it, I would have delighted your eyes by saying it" (Muslim 25). Allah revealed: "Indeed, [O Muhammad], you do not guide whom you like" [Al-Qasas : 56] (al-Bukhārī 3884).',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-010',
    },
    points: 15,
    tags: ['seerah', 'abu-talib'],
  },
  {
    id: 'seerah2-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Combien de prières furent d\'abord prescrites lors du Mi\'rāj, avant l\'allègement ?',
      ar: 'كم صلاة فُرضت أولا في المعراج قبل التخفيف؟',
      en: 'How many prayers were first prescribed during the Mi\'rāj, before the lightening?',
    },
    options: [
      { id: 'a', text: { fr: 'Cinquante', ar: 'خمسون', en: 'Fifty' } },
      { id: 'b', text: { fr: 'Cinq', ar: 'خمس', en: 'Five' } },
      { id: 'c', text: { fr: 'Dix', ar: 'عشر', en: 'Ten' } },
      { id: 'd', text: { fr: 'Quarante', ar: 'أربعون', en: 'Forty' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Puis cinquante prières me furent prescrites » ; sur le conseil de Moïse, il revint demander l\'allègement jusqu\'à cinq, et une voix proclama : « J\'ai confirmé Mon obligation, et J\'ai allégé la charge de Mes serviteurs » (al-Bukhārī 3207). Chacune est comptée pour dix : cela fait cinquante (Muslim 162).',
      ar: 'قال النبي ﷺ: « ثُمَّ فُرِضَتْ عَلَىَّ خَمْسُونَ صَلاَةً »، ثم خُففت إلى خمس: « إِنِّي قَدْ أَمْضَيْتُ فَرِيضَتِي وَخَفَّفْتُ عَنْ عِبَادِي » (البخاري 3207).',
      en: '"Then fifty prayers were prescribed for me"; on Moses\'s advice he went back to ask for a lightening, down to five, and a voice proclaimed: "I have confirmed My obligation and lightened the burden of My servants" (al-Bukhārī 3207). Each is counted as ten: that makes fifty (Muslim 162).',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-012',
    },
    points: 15,
    tags: ['seerah', 'miraj', 'priere'],
  },
  {
    id: 'seerah2-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quand Quraysh l\'interrogea sur des détails de Bayt al-Maqdis qu\'il n\'avait pas retenus, comment le Prophète ﷺ put-il répondre ?',
      ar: 'لما سألته قريش عن أشياء من بيت المقدس لم يثبتها، كيف أجابهم النبي ﷺ؟',
      en: 'When Quraysh questioned him about details of Bayt al-Maqdis he had not retained, how was the Prophet ﷺ able to answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Bakr répondit à sa place', ar: 'أجاب أبو بكر عنه', en: 'Abū Bakr answered for him' } },
      { id: 'b', text: { fr: 'Allah éleva Bayt al-Maqdis devant ses yeux, et il le décrivit en le regardant', ar: 'رفعه الله له فكان ينظر إليه ويخبرهم', en: 'Allah raised Bayt al-Maqdis before his eyes, and he described it while looking at it' } },
      { id: 'c', text: { fr: 'Il avait tout mémorisé pendant la nuit', ar: 'كان قد حفظ كل شيء في تلك الليلة', en: 'He had memorised everything during the night' } },
      { id: 'd', text: { fr: 'Il refusa de répondre', ar: 'أبى أن يجيب', en: 'He refused to answer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« J\'éprouvai une angoisse telle que je n\'en avais jamais connu. Alors Allah l\'éleva devant moi, et je la regardais : ils ne me demandaient rien sans que je le leur dise » (Muslim 172 ; voir aussi al-Bukhārī 3886).',
      ar: 'قال النبي ﷺ: « فَكُرِبْتُ كُرْبَةً مَا كُرِبْتُ مِثْلَهُ قَطُّ قَالَ فَرَفَعَهُ اللَّهُ لِي أَنْظُرُ إِلَيْهِ مَا يَسْأَلُونِي عَنْ شَىْءٍ إِلاَّ أَنْبَأْتُهُمْ بِهِ » (مسلم 172).',
      en: '"I felt an anguish such as I had never known. Then Allah raised it up before me, and I was looking at it: they asked me nothing without my telling them" (Muslim 172; see also al-Bukhārī 3886).',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-012',
    },
    points: 15,
    tags: ['seerah', 'isra', 'quraysh'],
  },
  {
    id: 'seerah2-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'D\'après le récit authentique, à quoi Quraysh et Kināna s\'engagèrent-ils contre les Banū Hāshim et les Banū al-Muṭṭalib ?',
      ar: 'بحسب الرواية الصحيحة، علامَ تحالفت قريش وكنانة على بني هاشم وبني المطلب؟',
      en: 'According to the authentic report, what did Quraysh and Kināna pledge against the Banū Hāshim and the Banū al-Muṭṭalib?',
    },
    options: [
      { id: 'a', text: { fr: 'Ne plus se marier avec eux ni commercer avec eux tant qu\'ils ne leur livreraient pas le Prophète ﷺ', ar: 'ألا يناكحوهم ولا يبايعوهم حتى يسلموا إليهم النبي ﷺ', en: 'Not to intermarry or trade with them until they handed the Prophet ﷺ over' } },
      { id: 'b', text: { fr: 'Les chasser de La Mecque', ar: 'أن يخرجوهم من مكة', en: 'To drive them out of Mecca' } },
      { id: 'c', text: { fr: 'Leur interdire le pèlerinage', ar: 'أن يمنعوهم من الحج', en: 'To bar them from the pilgrimage' } },
      { id: 'd', text: { fr: 'Leur déclarer la guerre', ar: 'أن يقاتلوهم', en: 'To wage war on them' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Quraysh et Kināna s\'étaient alliés contre les Banū Hāshim et les Banū \'Abd al-Muṭṭalib (ou al-Muṭṭalib) : ils ne se marieraient pas avec eux et ne commerceraient pas avec eux, tant qu\'ils ne leur auraient pas livré le Prophète ﷺ » (al-Bukhārī 1590). Plus tard, il campa en vainqueur à cet endroit même.',
      ar: '« وَذَلِكَ أَنَّ قُرَيْشًا وَكِنَانَةَ تَحَالَفَتْ عَلَى بَنِي هَاشِمٍ وَبَنِي عَبْدِ الْمُطَّلِبِ، أَوْ بَنِي الْمُطَّلِبِ أَنْ لاَ يُنَاكِحُوهُمْ، وَلاَ يُبَايِعُوهُمْ حَتَّى يُسْلِمُوا إِلَيْهِمُ النَّبِيَّ ﷺ » (البخاري 1590).',
      en: '"Quraysh and Kināna had allied against the Banū Hāshim and the Banū \'Abd al-Muṭṭalib (or al-Muṭṭalib): they would not intermarry with them nor trade with them until they handed the Prophet ﷺ over to them" (al-Bukhārī 1590). Later, he camped as victor at that very spot.',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-010',
    },
    points: 15,
    tags: ['seerah', 'boycott', 'quraysh'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'seerah2-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Le jour d\'al-\'Aqaba, que proposa l\'ange des montagnes, et que répondit le Prophète ﷺ ?',
      ar: 'يوم العقبة، ماذا عرض ملك الجبال، وبم أجاب النبي ﷺ؟',
      en: 'On the day of al-\'Aqaba, what did the angel of the mountains offer, and what did the Prophet ﷺ answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Refermer sur eux les deux Akhshab ; il répondit qu\'il espérait qu\'Allah fasse sortir de leurs reins des gens qui L\'adoreraient seul', ar: 'أن يطبق عليهم الأخشبين، فقال: بل أرجو أن يخرج الله من أصلابهم من يعبد الله وحده', en: 'To bring the two Akhshab together upon them; he answered that he hoped Allah would bring forth from their loins people who would worship Him alone' } },
      { id: 'b', text: { fr: 'Faire pleuvoir sur eux des pierres ; il accepta', ar: 'أن يرسل عليهم حجارة، فقبل', en: 'To rain stones on them; he accepted' } },
      { id: 'c', text: { fr: 'Lui donner aussitôt la victoire ; il refusa', ar: 'أن ينصره فورا، فأبى', en: 'To give him victory at once; he refused' } },
      { id: 'd', text: { fr: 'Le porter jusqu\'à Médine ; il accepta', ar: 'أن يحمله إلى المدينة، فقبل', en: 'To carry him to Medina; he accepted' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Si tu le veux, je referme sur eux les deux Akhshab. » — « J\'espère plutôt qu\'Allah fera sortir de leurs reins des gens qui adoreront Allah seul, sans rien Lui associer » (al-Bukhārī 3231). Les deux Akhshab sont les deux montagnes de La Mecque (Ibn Ḥajar, Fatḥ al-Bārī, t. 6, p. 316).',
      ar: 'قال ملك الجبال: « إِنْ شِئْتَ أَنْ أُطْبِقَ عَلَيْهِمِ الأَخْشَبَيْنِ »، فقال النبي ﷺ: « بَلْ أَرْجُو أَنْ يُخْرِجَ اللَّهُ مِنْ أَصْلاَبِهِمْ مَنْ يَعْبُدُ اللَّهَ وَحْدَهُ لاَ يُشْرِكُ بِهِ شَيْئًا » (البخاري 3231).',
      en: '"If you wish, I will bring the two Akhshab together upon them." — "Rather, I hope that Allah will bring forth from their loins people who will worship Allah alone, associating nothing with Him" (al-Bukhārī 3231). The two Akhshab are the two mountains of Mecca (Ibn Ḥajar, Fatḥ al-Bārī, vol. 6, p. 316).',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-011',
    },
    points: 20,
    tags: ['seerah', 'taif', 'misericorde'],
  },
  {
    id: 'seerah2-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'D\'après Ibn Mas\'ūd, lequel des premiers persécutés ne céda rien à ses bourreaux et répétait « Aḥad, Aḥad » ?',
      ar: 'بحسب ابن مسعود، من الذي لم يواتِ المشركين على ما أرادوا، وكان يقول: « أحد أحد »؟',
      en: 'According to Ibn Mas\'ūd, which of the first persecuted gave his tormentors nothing and kept repeating "Aḥad, Aḥad"?',
    },
    options: [
      { id: 'a', text: { fr: 'Bilāl', ar: 'بلال', en: 'Bilāl' } },
      { id: 'b', text: { fr: '\'Ammār', ar: 'عمار', en: '\'Ammār' } },
      { id: 'c', text: { fr: 'Ṣuhayb', ar: 'صهيب', en: 'Ṣuhayb' } },
      { id: 'd', text: { fr: 'Al-Miqdād', ar: 'المقداد', en: 'Al-Miqdād' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Il n\'y en eut aucun qui ne finît par leur céder ce qu\'ils voulaient, sauf Bilāl… et lui disait : Aḥad, Aḥad ! » (Ibn Majah 150, jugé ḥasan par al-Albānī, al-Arna\'ūṭ et Zubayr \'Alī Zay). Le Coran excuse celui qui cède sous la contrainte, le cœur ferme dans la foi [An-Nahl : 106].',
      ar: 'قال ابن مسعود: « فَمَا مِنْهُمْ مِنْ أَحَدٍ إِلاَّ وَقَدْ وَاتَاهُمْ عَلَى مَا أَرَادُوا إِلاَّ بِلاَلاً فَإِنَّهُ قَدْ هَانَتْ عَلَيْهِ نَفْسُهُ فِي اللَّهِ وَهَانَ عَلَى قَوْمِهِ فَأَخَذُوهُ فَأَعْطَوْهُ الْوِلْدَانَ فَجَعَلُوا يَطُوفُونَ بِهِ فِي شِعَابِ مَكَّةَ وَهُوَ يَقُولُ أَحَدٌ أَحَدٌ » (ابن ماجه 150، وحسّنه الألباني والأرناؤوط وزبير علي زئي).',
      en: '"There was not one of them who did not end up giving them what they wanted, except Bilāl… and he kept saying: Aḥad, Aḥad!" (Ibn Majah 150, graded ḥasan by al-Albānī, al-Arna\'ūṭ and Zubayr \'Alī Zay). The Quran excuses the one who gives way under compulsion, his heart firm in faith [An-Nahl : 106].',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-009',
    },
    points: 20,
    tags: ['seerah', 'persecution', 'bilal'],
  },
  {
    id: 'seerah2-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Que dit le Prophète ﷺ à ses Compagnons le jour de la mort du Négus ?',
      ar: 'ماذا قال النبي ﷺ لأصحابه يوم مات النجاشي؟',
      en: 'What did the Prophet ﷺ say to his Companions on the day the Negus died?',
    },
    options: [
      { id: 'a', text: { fr: '« Aujourd\'hui est mort un homme vertueux : levez-vous et priez sur votre frère Aṣḥama »', ar: '« مَاتَ الْيَوْمَ رَجُلٌ صَالِحٌ، فَقُومُوا فَصَلُّوا عَلَى أَخِيكُمْ أَصْحَمَةَ »', en: '"Today a righteous man has died: stand up and pray over your brother Aṣḥama"' } },
      { id: 'b', text: { fr: '« Ne priez pas sur lui »', ar: '"لا تصلوا عليه"', en: '"Do not pray over him"' } },
      { id: 'c', text: { fr: '« Partez pour l\'Abyssinie assister à ses funérailles »', ar: '"اخرجوا إلى الحبشة لتشهدوا جنازته"', en: '"Leave for Abyssinia to attend his funeral"' } },
      { id: 'd', text: { fr: 'Il ne l\'apprit que des mois plus tard', ar: 'لم يعلم بموته إلا بعد أشهر', en: 'He only learned of it months later' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Aujourd\'hui est mort un homme vertueux. Levez-vous et priez sur votre frère Aṣḥama » (al-Bukhārī 3877). Il annonça sa mort le jour même, sortit au lieu de prière et pria sur lui (al-Bukhārī 1245).',
      ar: 'قال النبي ﷺ: « مَاتَ الْيَوْمَ رَجُلٌ صَالِحٌ، فَقُومُوا فَصَلُّوا عَلَى أَخِيكُمْ أَصْحَمَةَ » (البخاري 3877).',
      en: '"Today a righteous man has died. Stand up and pray over your brother Aṣḥama" (al-Bukhārī 3877). He announced his death on the very day, went out to the place of prayer and prayed over him (al-Bukhārī 1245).',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-009',
    },
    points: 20,
    tags: ['seerah', 'negus', 'abyssinie'],
  },
  {
    id: 'seerah2-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Dans la grotte, Abū Bakr dit : « Si l\'un d\'eux regardait sous ses pieds, il nous verrait. » Que lui répondit le Prophète ﷺ ?',
      ar: 'قال أبو بكر في الغار: « لَوْ أَنَّ أَحَدَهُمْ نَظَرَ تَحْتَ قَدَمَيْهِ لأَبْصَرَنَا ». فبم أجابه النبي ﷺ؟',
      en: 'In the cave, Abū Bakr said: "If one of them looked beneath his feet, he would see us." What did the Prophet ﷺ answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Que penses-tu, Abū Bakr, de deux dont Allah est le troisième ? »', ar: '« مَا ظَنُّكَ يَا أَبَا بَكْرٍ بِاثْنَيْنِ اللَّهُ ثَالِثُهُمَا »', en: '"What do you think, Abū Bakr, of two of whom Allah is the third?"' } },
      { id: 'b', text: { fr: '« Sortons vite par l\'autre côté »', ar: '"لنخرج من الجانب الآخر"', en: '"Let us quickly leave by the other side"' } },
      { id: 'c', text: { fr: '« Taisons-nous jusqu\'à la nuit »', ar: '"لنسكت حتى الليل"', en: '"Let us keep silent until nightfall"' } },
      { id: 'd', text: { fr: '« Prépare-toi à combattre »', ar: '"استعد للقتال"', en: '"Get ready to fight"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Que penses-tu, Abū Bakr, de deux dont Allah est le troisième ? » (al-Bukhārī 3653). Le Coran le rappelle : « Ne t\'afflige pas, car Allah est avec nous » [At-Tawbah : 40].',
      ar: 'قال النبي ﷺ: « مَا ظَنُّكَ يَا أَبَا بَكْرٍ بِاثْنَيْنِ اللَّهُ ثَالِثُهُمَا » (البخاري 3653)، وفي القرآن: ﴿ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا ﴾ [التوبة: 40].',
      en: '"What do you think, Abū Bakr, of two of whom Allah is the third?" (al-Bukhārī 3653). The Quran recalls it: "Do not grieve; indeed Allah is with us" [At-Tawbah : 40].',
    },
    reference: {
      courseSlug: 'seerah-module-2',
      lessonId: 'seerah-013',
    },
    points: 20,
    tags: ['seerah', 'hijra', 'thawr'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizSeerahModule2: Quiz = {
  id: 'quiz-seerah-module-2',
  type: 'module',
  courseSlug: 'seerah-module-2',
  title: {
    fr: 'Quiz : Seerah Module 2 - La Période Mecquoise',
    ar: 'اختبار: السيرة الوحدة 2 - الفترة المكية',
    en: 'Quiz: Seerah Module 2 - The Meccan Period',
  },
  description: {
    fr: 'Testez vos connaissances sur la vie du Prophète ﷺ à La Mecque : révélation, persécution, Isrā\' et Mi\'rāj, Hijra.',
    ar: 'اختبر معلوماتك عن حياة النبي ﷺ في مكة: الوحي، الاضطهاد، الإسراء والمعراج.',
    en: 'Test your knowledge of the Prophet\'s ﷺ life in Mecca: revelation, persecution, Isra\' Mi\'raj.',
  },
  instructions: {
    fr: 'Revivez les épreuves des premiers musulmans à La Mecque.',
    ar: 'عِش تجارب المسلمين الأوائل في مكة.',
    en: 'Relive the trials of early Muslims in Mecca.',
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
  updatedAt: '2026-01-31',
};

export default quizSeerahModule2;
