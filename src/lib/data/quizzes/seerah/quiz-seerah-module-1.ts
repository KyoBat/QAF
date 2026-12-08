/**
 * Quiz Seerah - Module 1 : De la naissance à la Révélation
 * 
 * Ce quiz couvre la période mecquoise avant la prophétie :
 * naissance, enfance, jeunesse du Prophète ﷺ
 * 
 * Niveau : Débutant à Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'seerah1-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Selon ses propres paroles, quel jour de la semaine le Prophète ﷺ est-il né ?',
      ar: 'بحسب كلامه هو، في أي يوم من الأسبوع وُلد النبي ﷺ؟',
      en: 'According to his own words, on which day of the week was the Prophet ﷺ born?',
    },
    options: [
      { id: 'a', text: { fr: 'Le vendredi', ar: 'الجمعة', en: 'Friday' } },
      { id: 'b', text: { fr: 'Le lundi', ar: 'الاثنين', en: 'Monday' } },
      { id: 'c', text: { fr: 'Le jeudi', ar: 'الخميس', en: 'Thursday' } },
      { id: 'd', text: { fr: 'Le dimanche', ar: 'الأحد', en: 'Sunday' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Interrogé sur le jeûne du lundi, il répondit : « C\'est un jour où je suis né, et un jour où j\'ai été envoyé, ou bien où la révélation est descendue sur moi » (Muslim 1162). Le jour du mois et l\'année ne sont pas donnés par les recueils authentiques.',
      ar: 'سُئل عن صوم يوم الاثنين فقال: « ذَاكَ يَوْمٌ وُلِدْتُ فِيهِ وَيَوْمٌ بُعِثْتُ أَوْ أُنْزِلَ عَلَىَّ فِيهِ » (مسلم 1162).',
      en: 'Asked about fasting on Monday, he answered: "That is a day on which I was born, and a day on which I was sent, or on which revelation came down to me" (Muslim 1162). The day of the month and the year are not given by the authentic collections.',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-002',
    },
    points: 10,
    tags: ['seerah', 'naissance', 'lundi'],
  },
  {
    id: 'seerah1-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que signifie al-Māḥī, l\'un des noms du Prophète ﷺ ?',
      ar: 'ما معنى « الماحي »، وهو من أسماء النبي ﷺ؟',
      en: 'What does al-Māḥī, one of the Prophet\'s ﷺ names, mean?',
    },
    options: [
      { id: 'a', text: { fr: 'Le dernier', ar: 'العاقب', en: 'The last' } },
      { id: 'b', text: { fr: 'Celui par qui Allah efface la mécréance', ar: 'الذي يمحو الله به الكفر', en: 'The one through whom Allah erases disbelief' } },
      { id: 'c', text: { fr: 'Celui sur les pas de qui les gens seront rassemblés', ar: 'الذي يُحشر الناس على قدمه', en: 'The one at whose feet people will be gathered' } },
      { id: 'd', text: { fr: 'Le très loué', ar: 'المحمود', en: 'The much praised' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« J\'ai cinq noms : je suis Muhammad, et Aḥmad ; je suis al-Māḥī, celui par qui Allah efface la mécréance ; je suis al-Ḥāshir, celui sur les pas de qui les gens seront rassemblés ; et je suis al-\'Āqib, le dernier » (al-Bukhārī 3532).',
      ar: 'قال النبي ﷺ: « لِي خَمْسَةُ أَسْمَاءٍ أَنَا مُحَمَّدٌ، وَأَحْمَدُ، وَأَنَا الْمَاحِي الَّذِي يَمْحُو اللَّهُ بِي الْكُفْرَ، وَأَنَا الْحَاشِرُ الَّذِي يُحْشَرُ النَّاسُ عَلَى قَدَمِي، وَأَنَا الْعَاقِبُ » (البخاري 3532).',
      en: '"I have five names: I am Muhammad, and Aḥmad; I am al-Māḥī, the one through whom Allah erases disbelief; I am al-Ḥāshir, the one at whose feet people will be gathered; and I am al-\'Āqib, the last" (al-Bukhārī 3532).',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-002',
    },
    points: 10,
    tags: ['seerah', 'noms'],
  },
  {
    id: 'seerah1-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quel travail le Prophète ﷺ faisait-il pour les gens de La Mecque avant la révélation ?',
      ar: 'ما العمل الذي كان النبي ﷺ يقوم به لأهل مكة قبل البعثة؟',
      en: 'What work did the Prophet ﷺ do for the people of Mecca before the revelation?',
    },
    options: [
      { id: 'a', text: { fr: 'Forgeron', ar: 'حدّاد', en: 'Blacksmith' } },
      { id: 'b', text: { fr: 'Berger, pour quelques qīrāṭ', ar: 'راعي غنم على قراريط', en: 'Shepherd, for a few qīrāṭ' } },
      { id: 'c', text: { fr: 'Scribe', ar: 'كاتب', en: 'Scribe' } },
      { id: 'd', text: { fr: 'Porteur d\'eau', ar: 'سقّاء', en: 'Water carrier' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Allah n\'a envoyé aucun prophète qui n\'ait fait paître les moutons. » — « Et toi ? » — « Oui, je les faisais paître pour quelques qīrāṭ, pour les gens de La Mecque » (al-Bukhārī 2262).',
      ar: 'قال النبي ﷺ: « مَا بَعَثَ اللَّهُ نَبِيًّا إِلاَّ رَعَى الْغَنَمَ . فَقَالَ أَصْحَابُهُ وَأَنْتَ فَقَالَ نَعَمْ كُنْتُ أَرْعَاهَا عَلَى قَرَارِيطَ لأَهْلِ مَكَّةَ » (البخاري 2262).',
      en: '"Allah has sent no prophet who did not herd sheep." — "And you?" — "Yes, I used to herd them for a few qīrāṭ, for the people of Mecca" (al-Bukhārī 2262).',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-003',
    },
    points: 10,
    tags: ['seerah', 'berger'],
  },
  {
    id: 'seerah1-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Tant que Khadīja vécut, combien d\'autres épouses le Prophète ﷺ eut-il ?',
      ar: 'ما دامت خديجة حية، كم زوجة أخرى تزوج النبي ﷺ؟',
      en: 'As long as Khadīja lived, how many other wives did the Prophet ﷺ have?',
    },
    options: [
      { id: 'a', text: { fr: 'Deux', ar: 'اثنتان', en: 'Two' } },
      { id: 'b', text: { fr: 'Aucune', ar: 'ولا واحدة', en: 'None' } },
      { id: 'c', text: { fr: 'Une', ar: 'واحدة', en: 'One' } },
      { id: 'd', text: { fr: 'Trois', ar: 'ثلاث', en: 'Three' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ā\'isha : « Le Prophète ﷺ n\'épousa aucune autre femme en plus de Khadīja, jusqu\'à sa mort » (Muslim 2436) ; et « il m\'épousa trois ans après elle » (al-Bukhārī 3817).',
      ar: 'قالت عائشة: « لَمْ يَتَزَوَّجِ النَّبِيُّ ﷺ عَلَى خَدِيجَةَ حَتَّى مَاتَتْ » (مسلم 2436).',
      en: '\'Ā\'isha: "The Prophet ﷺ did not marry any other woman alongside Khadīja until she died" (Muslim 2436); and "he married me three years after her" (al-Bukhārī 3817).',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-005',
    },
    points: 10,
    tags: ['seerah', 'khadija', 'fidelite'],
  },
  {
    id: 'seerah1-q005',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Avant la révélation, Quraysh accusait le Prophète ﷺ de mentir.',
      ar: 'كانت قريش تتهم النبي ﷺ بالكذب قبل البعثة.',
      en: 'Before the revelation, Quraysh used to accuse the Prophet ﷺ of lying.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: false,
    explanation: {
      fr: 'Faux. Héraclius demanda à Abū Sufyān, alors son ennemi : « L\'accusiez-vous de mensonge avant qu\'il ne dise ce qu\'il a dit ? » — « Non » (al-Bukhārī 7). Et à aṣ-Ṣafā, Quraysh lui dit : « Nous n\'avons jamais connu de toi que la vérité » (al-Bukhārī 4770).',
      ar: 'خطأ. سأل هرقل أبا سفيان: « فَهَلْ كُنْتُمْ تَتَّهِمُونَهُ بِالْكَذِبِ قَبْلَ أَنْ يَقُولَ مَا قَالَ قُلْتُ لاَ » (البخاري 7). وقالت قريش على الصفا: « نَعَمْ، مَا جَرَّبْنَا عَلَيْكَ إِلاَّ صِدْقًا » (البخاري 4770).',
      en: 'False. Heraclius asked Abū Sufyān, then his enemy: "Did you accuse him of lying before he said what he said?" — "No" (al-Bukhārī 7). And at aṣ-Ṣafā, Quraysh told him: "We have never known anything from you but the truth" (al-Bukhārī 4770).',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-004',
    },
    points: 10,
    tags: ['seerah', 'sincerite'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'seerah1-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Selon Ibn \'Abbās, d\'où venaient les idoles Wadd, Suwā\', Yaghūth, Ya\'ūq et Nasr adorées par des tribus arabes ?',
      ar: 'بحسب ابن عباس، من أين جاءت أوثان ودّ وسواع ويغوث ويعوق ونسر التي عبدتها قبائل العرب؟',
      en: 'According to Ibn \'Abbās, where did the idols Wadd, Suwā\', Yaghūth, Ya\'ūq and Nasr worshipped by Arab tribes come from?',
    },
    options: [
      { id: 'a', text: { fr: 'De Perse', ar: 'من فارس', en: 'From Persia' } },
      { id: 'b', text: { fr: 'Des noms d\'hommes vertueux du peuple de Noé', ar: 'أسماء رجال صالحين من قوم نوح', en: 'The names of righteous men of the people of Noah' } },
      { id: 'c', text: { fr: 'De Rome', ar: 'من الروم', en: 'From Rome' } },
      { id: 'd', text: { fr: 'Des anciens rois du Yémen', ar: 'من ملوك اليمن القدامى', en: 'The ancient kings of Yemen' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« C\'étaient les noms d\'hommes vertueux du peuple de Noé » : on dressa des stèles à leur nom, qui ne furent adorées que lorsque le savoir se perdit (al-Bukhārī 4920).',
      ar: 'قال ابن عباس: « أَسْمَاءُ رِجَالٍ صَالِحِينَ مِنْ قَوْمِ نُوحٍ » (البخاري 4920).',
      en: '"These were the names of righteous men from the people of Noah": stone markers were set up in their names, and were only worshipped once knowledge was lost (al-Bukhārī 4920).',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-001',
    },
    points: 15,
    tags: ['seerah', 'idoles'],
  },
  {
    id: 'seerah1-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que répondit Hājar quand Abraham lui confirma que c\'était Allah qui lui avait ordonné de la laisser dans la vallée ?',
      ar: 'بم أجابت هاجر حين أكّد لها إبراهيم أن الله أمره أن يتركها في الوادي؟',
      en: 'What did Hājar answer when Abraham confirmed that it was Allah who had commanded him to leave her in the valley?',
    },
    options: [
      { id: 'a', text: { fr: '« Alors je te suivrai »', ar: '"إذن أتبعك"', en: '"Then I will follow you"' } },
      { id: 'b', text: { fr: '« Alors Il ne nous abandonnera pas »', ar: '« إِذًا لاَ يُضَيِّعُنَا »', en: '"Then He will not abandon us"' } },
      { id: 'c', text: { fr: '« Alors je rentre en Syrie »', ar: '"إذن أرجع إلى الشام"', en: '"Then I am going back to Syria"' } },
      { id: 'd', text: { fr: '« Alors bâtis-nous une maison »', ar: '"إذن ابن لنا بيتا"', en: '"Then build us a house"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Est-ce Allah qui t\'a ordonné cela ? » — « Oui. » — « Alors Il ne nous abandonnera pas » (al-Bukhārī 3364).',
      ar: 'قالت أم إسماعيل: « آللَّهُ الَّذِي أَمَرَكَ بِهَذَا قَالَ نَعَمْ. قَالَتْ إِذًا لاَ يُضَيِّعُنَا » (البخاري 3364).',
      en: '"Is it Allah who has commanded you to do this?" — "Yes." — "Then He will not abandon us" (al-Bukhārī 3364).',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-001',
    },
    points: 15,
    tags: ['seerah', 'hajar', 'tawakkul'],
  },
  {
    id: 'seerah1-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Selon les propres paroles du Prophète ﷺ, qui l\'a allaité, lui et Abū Salama ?',
      ar: 'بحسب كلام النبي ﷺ نفسه، من أرضعته هو وأبا سلمة؟',
      en: 'According to the Prophet\'s ﷺ own words, who nursed him and Abū Salama?',
    },
    options: [
      { id: 'a', text: { fr: 'Umm Ḥabība', ar: 'أم حبيبة', en: 'Umm Ḥabība' } },
      { id: 'b', text: { fr: 'Hind bint \'Utba', ar: 'هند بنت عتبة', en: 'Hind bint \'Utba' } },
      { id: 'c', text: { fr: 'Thuwayba', ar: 'ثويبة', en: 'Thuwayba' } },
      { id: 'd', text: { fr: 'Asmā\' bint Abī Bakr', ar: 'أسماء بنت أبي بكر', en: 'Asmā\' bint Abī Bakr' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Thuwayba nous a allaités, moi et Abū Salama » (al-Bukhārī 5101) : Abū Salama était donc son frère de lait.',
      ar: 'قال النبي ﷺ: « أَرْضَعَتْنِي وَأَبَا سَلَمَةَ ثُوَيْبَةُ » (البخاري 5101).',
      en: '"Thuwayba nursed both me and Abū Salama" (al-Bukhārī 5101): Abū Salama was therefore his foster brother.',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-002',
    },
    points: 15,
    tags: ['seerah', 'allaitement'],
  },
  {
    id: 'seerah1-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que se passa-t-il quand le Prophète ﷺ, portant les pierres de la Ka\'ba, mit son pagne sur ses épaules ?',
      ar: 'ماذا حدث لما جعل النبي ﷺ إزاره على منكبيه وهو ينقل حجارة الكعبة؟',
      en: 'What happened when the Prophet ﷺ, carrying the stones of the Ka\'ba, put his waist-wrapper on his shoulders?',
    },
    options: [
      { id: 'a', text: { fr: 'Il continua sans difficulté', ar: 'أكمل العمل دون عناء', en: 'He carried on without difficulty' } },
      { id: 'b', text: { fr: 'Il tomba évanoui, et on ne le vit plus jamais découvert', ar: 'سقط مغشيا عليه، فما رئي بعد ذلك عريانا', en: 'He fell unconscious, and was never seen uncovered again' } },
      { id: 'c', text: { fr: 'Al-\'Abbās le gronda', ar: 'وبّخه العباس', en: 'Al-\'Abbās scolded him' } },
      { id: 'd', text: { fr: 'Les pierres tombèrent', ar: 'سقطت الحجارة', en: 'The stones fell' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Il le défit et le mit sur ses épaules, et il tomba évanoui. On ne le vit plus jamais découvert après cela » (al-Bukhārī 364 ; voir aussi 3829).',
      ar: 'قال جابر: « فَحَلَّهُ فَجَعَلَهُ عَلَى مَنْكِبَيْهِ، فَسَقَطَ مَغْشِيًّا عَلَيْهِ، فَمَا رُئِيَ بَعْدَ ذَلِكَ عُرْيَانًا » (البخاري 364).',
      en: '"He undid it and put it on his shoulders, and he fell unconscious. He was never seen uncovered after that" (al-Bukhārī 364; see also 3829).',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-003',
    },
    points: 15,
    tags: ['seerah', 'kaaba', 'pudeur'],
  },
  {
    id: 'seerah1-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelle conclusion Héraclius tira-t-il du fait que Quraysh n\'accusait pas le Prophète ﷺ de mentir avant sa mission ?',
      ar: 'ما الذي استنتجه هرقل من أن قريشا لم تكن تتهم النبي ﷺ بالكذب قبل دعوته؟',
      en: 'What did Heraclius conclude from the fact that Quraysh did not accuse the Prophet ﷺ of lying before his mission?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'il voulait reprendre le royaume de ses pères', ar: 'أنه يطلب ملك أبيه', en: 'That he wanted to recover his fathers\' kingdom' } },
      { id: 'b', text: { fr: 'Qu\'il ne pouvait s\'abstenir de mentir aux gens, puis mentir sur Allah', ar: 'أنه لم يكن ليذر الكذب على الناس ويكذب على الله', en: 'That he would not refrain from lying to people and then lie about Allah' } },
      { id: 'c', text: { fr: 'Qu\'il était un poète', ar: 'أنه شاعر', en: 'That he was a poet' } },
      { id: 'd', text: { fr: 'Qu\'il imitait un autre prophète', ar: 'أنه يقلد نبيا آخر', en: 'That he was imitating another prophet' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« J\'ai donc compris qu\'il ne pouvait pas s\'abstenir de mentir aux gens, puis mentir sur Allah » (al-Bukhārī 7).',
      ar: 'قال هرقل: « فَقَدْ أَعْرِفُ أَنَّهُ لَمْ يَكُنْ لِيَذَرَ الْكَذِبَ عَلَى النَّاسِ وَيَكْذِبَ عَلَى اللَّهِ » (البخاري 7).',
      en: '"So I understood that he would not refrain from lying to people and then lie about Allah" (al-Bukhārī 7).',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-004',
    },
    points: 15,
    tags: ['seerah', 'heraclius'],
  },
  {
    id: 'seerah1-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'a répondu le Prophète ﷺ quand \'Ā\'isha, jalouse, prononça le nom de Khadīja pour le fâcher ?',
      ar: 'بم أجاب النبي ﷺ لما ذكرت عائشة اسم خديجة غيرةً لتغضبه؟',
      en: 'What did the Prophet ﷺ answer when \'Ā\'isha, out of jealousy, said Khadīja\'s name to annoy him?',
    },
    options: [
      { id: 'a', text: { fr: '« N\'en parle plus »', ar: '"لا تذكريها"', en: '"Do not speak of her any more"' } },
      { id: 'b', text: { fr: '« Son amour m\'a été donné comme une subsistance »', ar: '« إِنِّي قَدْ رُزِقْتُ حُبَّهَا »', en: '"Her love was granted to me as a provision"' } },
      { id: 'c', text: { fr: '« Tu es meilleure qu\'elle »', ar: '"أنت خير منها"', en: '"You are better than her"' } },
      { id: 'd', text: { fr: '« C\'était il y a longtemps »', ar: '"كان ذلك منذ زمن بعيد"', en: '"That was long ago"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Son amour m\'a été donné comme une subsistance » (Muslim 2435). Il envoyait encore de la viande à ses amies des années après sa mort.',
      ar: 'قال النبي ﷺ: « إِنِّي قَدْ رُزِقْتُ حُبَّهَا » (مسلم 2435).',
      en: '"Her love was granted to me as a provision" (Muslim 2435). He was still sending meat to her friends years after her death.',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-005',
    },
    points: 15,
    tags: ['seerah', 'khadija', 'amour'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'seerah1-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Qu\'a dit le Prophète ﷺ du pacte des Muṭayyabīn, auquel il avait assisté enfant ?',
      ar: 'ماذا قال النبي ﷺ في حلف المطيبين الذي شهده غلاما؟',
      en: 'What did the Prophet ﷺ say about the pact of the Muṭayyabīn, which he had attended as a child?',
    },
    options: [
      { id: 'a', text: { fr: '« Je n\'aimerais pas le rompre, même contre les plus précieux des chameaux »', ar: '"ما أحب أن أنكثه ولو أعطيت حمر النعم"', en: '"I would not like to break it, even for the most precious of camels"' } },
      { id: 'b', text: { fr: '« C\'était un pacte de la Jāhiliyya, il est aboli »', ar: '"كان حلفا جاهليا وقد أُبطل"', en: '"It was a pact of the Jāhiliyya, it is abolished"' } },
      { id: 'c', text: { fr: '« Je n\'y ai pas assisté »', ar: '"لم أشهده"', en: '"I did not attend it"' } },
      { id: 'd', text: { fr: '« Il ne concernait que Quraysh »', ar: '"كان لقريش وحدها"', en: '"It concerned only Quraysh"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« J\'ai assisté, encore enfant, avec mes oncles, au pacte des Muṭayyabīn. Je n\'aimerais pas le rompre, même contre les plus précieux des chameaux » (Musnad Aḥmad 1655, chaîne jugée authentique par al-Arna\'ūṭ, éd. ar-Risāla, t. 3, p. 193). Et : « toute alliance conclue dans la Jāhiliyya, l\'islam n\'a fait que la renforcer » (Muslim 2530).',
      ar: 'قال النبي ﷺ: شَهِدْتُ حِلْفَ الْمُطَيَّبِينَ مَعَ عُمُومَتِي وَأَنَا غُلامٌ، فَمَا أُحِبُّ أَنَّ لِي حُمْرَ النَّعَمِ، وَأَنِّي أَنْكُثُهُ (مسند أحمد 1655، وصحح الأرناؤوط إسناده، ط الرسالة، ج 3 ص 193).',
      en: '"I attended, as a boy, with my uncles, the pact of the Muṭayyabīn. I would not like to break it, even for the most precious of camels" (Musnad Aḥmad 1655, chain graded authentic by al-Arna\'ūṭ, ar-Risāla ed., vol. 3, p. 193). And: "every alliance made in the Jāhiliyya, Islam has only made it stronger" (Muslim 2530).',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-003',
    },
    points: 20,
    tags: ['seerah', 'pacte', 'mutayyabin'],
  },
  {
    id: 'seerah1-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon \'Ā\'isha, comment Quraysh avait-elle modifié le pèlerinage ?',
      ar: 'بحسب عائشة، كيف غيّرت قريش الحج؟',
      en: 'According to \'Ā\'isha, how had Quraysh altered the pilgrimage?',
    },
    options: [
      { id: 'a', text: { fr: 'Ils se tenaient à Muzdalifa au lieu de \'Arafāt, et se nommaient les Ḥums', ar: 'كانوا يقفون بالمزدلفة دون عرفات، ويُسمَّون الحمس', en: 'They stood at Muzdalifa instead of \'Arafāt, and called themselves the Ḥums' } },
      { id: 'b', text: { fr: 'Ils avaient supprimé la circumambulation', ar: 'أبطلوا الطواف', en: 'They had abolished the circumambulation' } },
      { id: 'c', text: { fr: 'Ils jeûnaient pendant le pèlerinage', ar: 'كانوا يصومون في الحج', en: 'They fasted during the pilgrimage' } },
      { id: 'd', text: { fr: 'Ils avaient déplacé la Ka\'ba', ar: 'نقلوا الكعبة', en: 'They had moved the Ka\'ba' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Quraysh, et ceux qui suivaient sa religion, se tenaient à Muzdalifa ; on les appelait les Ḥums. Tous les autres Arabes se tenaient à \'Arafāt » (al-Bukhārī 4520). D\'où le verset : « Ensuite déferlez par où les gens déferlèrent » [Al-Baqarah : 199].',
      ar: 'قالت عائشة: « كَانَتْ قُرَيْشٌ وَمَنْ دَانَ دِينَهَا يَقِفُونَ بِالْمُزْدَلِفَةِ، وَكَانُوا يُسَمَّوْنَ الْحُمْسَ، وَكَانَ سَائِرُ الْعَرَبِ يَقِفُونَ بِعَرَفَاتٍ » (البخاري 4520).',
      en: '"Quraysh, and those who followed their religion, used to stand at Muzdalifa; they were called the Ḥums. All the other Arabs stood at \'Arafāt" (al-Bukhārī 4520). Hence the verse: "Then depart from the place from where [all] the people depart" [Al-Baqarah : 199].',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-001',
    },
    points: 20,
    tags: ['seerah', 'hums', 'hajj'],
  },
  {
    id: 'seerah1-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Que dit Gabriel en retirant un caillot du cœur du Prophète ﷺ enfant ?',
      ar: 'ماذا قال جبريل وهو يستخرج العلقة من قلب النبي ﷺ وهو غلام؟',
      en: 'What did Gabriel say as he removed a clot from the heart of the Prophet ﷺ as a child?',
    },
    options: [
      { id: 'a', text: { fr: '« Voici ce qui te rendra roi »', ar: '"هذا ما يجعلك ملكا"', en: '"This is what will make you king"' } },
      { id: 'b', text: { fr: '« Voici ta mort »', ar: '"هذا موتك"', en: '"This is your death"' } },
      { id: 'c', text: { fr: '« Voici la part de Satan en toi »', ar: '« هَذَا حَظُّ الشَّيْطَانِ مِنْكَ »', en: '"This is Satan\'s share of you"' } },
      { id: 'd', text: { fr: '« Voici ta prophétie »', ar: '"هذه نبوتك"', en: '"This is your prophethood"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Il en retira un caillot et dit : "Voici la part de Satan en toi." Puis il le lava dans un bassin d\'or avec l\'eau de Zamzam » ; Anas voyait encore la trace de la couture sur sa poitrine (Muslim 162).',
      ar: 'قال أنس: « فَاسْتَخْرَجَ مِنْهُ عَلَقَةً فَقَالَ هَذَا حَظُّ الشَّيْطَانِ مِنْكَ . ثُمَّ غَسَلَهُ فِي طَسْتٍ مِنْ ذَهَبٍ بِمَاءِ زَمْزَمَ » (مسلم 162).',
      en: '"He removed a clot from it and said: \'This is Satan\'s share of you.\' Then he washed it in a golden basin with the water of Zamzam"; Anas still saw the trace of the stitching on his chest (Muslim 162).',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-002',
    },
    points: 20,
    tags: ['seerah', 'coeur', 'enfance'],
  },
  {
    id: 'seerah1-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Que fit Zayd ibn \'Amr ibn Nufayl après avoir entendu les savants juif et chrétien parler de la religion d\'Abraham ?',
      ar: 'ماذا فعل زيد بن عمرو بن نفيل بعد أن سمع العالمين اليهودي والنصراني يذكران دين إبراهيم؟',
      en: 'What did Zayd ibn \'Amr ibn Nufayl do after hearing the Jewish and Christian scholars speak of the religion of Abraham?',
    },
    options: [
      { id: 'a', text: { fr: 'Il devint juif', ar: 'تهوّد', en: 'He became a Jew' } },
      { id: 'b', text: { fr: 'Il devint chrétien', ar: 'تنصّر', en: 'He became a Christian' } },
      { id: 'c', text: { fr: 'Il leva les mains : « Ô Allah, je Te prends à témoin que je suis sur la religion d\'Abraham »', ar: 'رفع يديه وقال: « اللَّهُمَّ إِنِّي أَشْهَدُ أَنِّي عَلَى دِينِ إِبْرَاهِيمَ »', en: 'He raised his hands: "O Allah, I take You as witness that I am upon the religion of Abraham"' } },
      { id: 'd', text: { fr: 'Il retourna à ses idoles', ar: 'رجع إلى أوثانه', en: 'He went back to his idols' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quand Zayd entendit ce qu\'ils disaient d\'Abraham, il sortit. Une fois dehors, il leva les mains et dit : "Ô Allah, je Te prends à témoin que je suis sur la religion d\'Abraham" » (al-Bukhārī 3827).',
      ar: '« فَلَمَّا رَأَى زَيْدٌ قَوْلَهُمْ فِي إِبْرَاهِيمَ ـ عَلَيْهِ السَّلاَمُ ـ خَرَجَ، فَلَمَّا بَرَزَ رَفَعَ يَدَيْهِ فَقَالَ اللَّهُمَّ إِنِّي أَشْهَدُ أَنِّي عَلَى دِينِ إِبْرَاهِيمَ » (البخاري 3827).',
      en: '"When Zayd heard what they said about Abraham, he left. Once outside, he raised his hands and said: \'O Allah, I take You as witness that I am upon the religion of Abraham\'" (al-Bukhārī 3827).',
    },
    reference: {
      courseSlug: 'seerah-module-1',
      lessonId: 'lesson-001',
    },
    points: 20,
    tags: ['seerah', 'zayd', 'hanif'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizSeerahModule1: Quiz = {
  id: 'quiz-seerah-module-1',
  type: 'module',
  courseSlug: 'seerah-module-1',
  title: {
    fr: 'Quiz : De la Naissance à la Révélation',
    ar: 'اختبار: من الميلاد إلى البعثة',
    en: 'Quiz: From Birth to Revelation',
  },
  description: {
    fr: 'Testez vos connaissances sur l\'enfance et la jeunesse du Prophète ﷺ avant la prophétie.',
    ar: 'اختبر معلوماتك عن طفولة وشباب النبي ﷺ قبل النبوة.',
    en: 'Test your knowledge of the Prophet\'s ﷺ childhood and youth before prophethood.',
  },
  instructions: {
    fr: 'Découvrez les événements qui ont façonné le futur Messager d\'Allah ﷺ.',
    ar: 'اكتشف الأحداث التي شكّلت رسول الله ﷺ المستقبلي.',
    en: 'Discover the events that shaped the future Messenger of Allah ﷺ.',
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
  updatedAt: '2026-01-30',
};

export default quizSeerahModule1;
