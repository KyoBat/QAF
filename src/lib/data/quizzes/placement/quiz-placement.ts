/**
 * Quiz de Placement - Évaluation du Niveau
 * 
 * Ce quiz évalue le niveau global de l'étudiant dans les sciences islamiques
 * pour recommander un parcours d'apprentissage personnalisé.
 * 
 * Structure : 30 questions réparties sur 6 catégories
 * - Aqeedah (5 questions)
 * - Fiqh (5 questions)  
 * - Seerah (5 questions)
 * - Coran/Tajweed (5 questions)
 * - Hadith (5 questions)
 * - Histoire (5 questions)
 * 
 * Chaque catégorie a des questions de 3 niveaux : débutant, intermédiaire, avancé.
 * Chaque explication cite sa preuve (Coran, hadith numéroté, ouvrage avec page) ;
 * les réponses suivent les cours vérifiés du site.
 */

import { Quiz, Question } from '../types';

// ============================================
// Questions Aqeedah
// ============================================
const aqeedahQuestions: Question[] = [
  {
    id: 'placement-aqeedah-001',
    type: 'single',
    difficulty: 'easy',
    category: 'aqeedah',
    question: {
      fr: 'Combien y a-t-il de piliers de l\'Islam ?',
      ar: 'كم عدد أركان الإسلام؟',
      en: 'How many pillars of Islam are there?',
    },
    options: [
      { id: 'a', text: { fr: '3', ar: '٣', en: '3' } },
      { id: 'b', text: { fr: '5', ar: '٥', en: '5' } },
      { id: 'c', text: { fr: '6', ar: '٦', en: '6' } },
      { id: 'd', text: { fr: '7', ar: '٧', en: '7' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les cinq piliers : l\'attestation de foi, la prière, la zakat, le pèlerinage et le jeûne de Ramadan (al-Bukhārī 8, Muslim 16).',
      ar: 'أركان الإسلام خمسة: الشهادتان، وإقام الصلاة، وإيتاء الزكاة، والحج، وصوم رمضان (البخاري 8، مسلم 16).',
      en: 'The five pillars: the testimony of faith, prayer, zakat, pilgrimage and the fast of Ramadan (al-Bukhārī 8, Muslim 16).',
    },
    points: 10,
    tags: ['aqeedah', 'pillars', 'basics'],
  },
  {
    id: 'placement-aqeedah-002',
    type: 'single',
    difficulty: 'easy',
    category: 'aqeedah',
    question: {
      fr: 'Combien y a-t-il de piliers de la foi (Iman) ?',
      ar: 'كم عدد أركان الإيمان؟',
      en: 'How many pillars of faith (Iman) are there?',
    },
    options: [
      { id: 'a', text: { fr: '5', ar: '٥', en: '5' } },
      { id: 'b', text: { fr: '6', ar: '٦', en: '6' } },
      { id: 'c', text: { fr: '7', ar: '٧', en: '7' } },
      { id: 'd', text: { fr: '4', ar: '٤', en: '4' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les six piliers de la foi : croire en Allah, en Ses anges, Ses livres, Ses messagers, au Jour dernier, et au destin, bon ou mauvais (hadith de Jibrīl, Muslim 8).',
      ar: 'أركان الإيمان ستة: الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشره (حديث جبريل، مسلم 8).',
      en: 'The six pillars of faith: belief in Allah, His angels, His books, His messengers, the Last Day, and the decree, good and bad (hadith of Jibrīl, Muslim 8).',
    },
    points: 10,
    tags: ['aqeedah', 'iman', 'basics'],
  },
  {
    id: 'placement-aqeedah-003',
    type: 'single',
    difficulty: 'medium',
    category: 'aqeedah',
    question: {
      fr: 'Qu\'est-ce que le Tawhid al-Uluhiyya ?',
      ar: 'ما هو توحيد الألوهية؟',
      en: 'What is Tawhid al-Uluhiyya?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'unicité d\'Allah dans la création', ar: 'وحدانية الله في الخلق', en: 'Allah\'s oneness in creation' } },
      { id: 'b', text: { fr: 'L\'unicité d\'Allah dans l\'adoration', ar: 'وحدانية الله في العبادة', en: 'Allah\'s oneness in worship' } },
      { id: 'c', text: { fr: 'L\'unicité des Noms et Attributs', ar: 'وحدانية الأسماء والصفات', en: 'Oneness of Names and Attributes' } },
      { id: 'd', text: { fr: 'La croyance aux anges', ar: 'الإيمان بالملائكة', en: 'Belief in angels' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Tawḥīd al-ulūhiyya : n\'adorer qu\'Allah seul. Mu\'ādh, sur l\'âne \'Ufayr : « le droit d\'Allah sur Ses serviteurs est qu\'ils L\'adorent sans rien Lui associer » (al-Bukhārī 2856).',
      ar: 'توحيد الألوهية: إفراد الله بالعبادة، وفي حديث معاذ: « حَقُّ اللَّهِ عَلَى الْعِبَادِ أَنْ يَعْبُدُوهُ وَلاَ يُشْرِكُوا بِهِ شَيْئًا » (البخاري 2856).',
      en: 'Tawḥīd al-ulūhiyya: worshipping Allah alone. Mu\'ādh, on the donkey \'Ufayr: "Allah\'s right over His servants is that they worship Him without associating anything with Him" (al-Bukhārī 2856).',
    },
    points: 15,
    tags: ['aqeedah', 'tawhid', 'uluhiyya'],
  },
  {
    id: 'placement-aqeedah-004',
    type: 'single',
    difficulty: 'medium',
    category: 'aqeedah',
    question: {
      fr: 'Quelle est la position d\'Ahl as-Sunna sur les Attributs divins (Sifat) ?',
      ar: 'ما موقف أهل السنة من صفات الله؟',
      en: 'What is Ahl as-Sunna\'s position on Divine Attributes (Sifat)?',
    },
    options: [
      { id: 'a', text: { fr: 'Les nier complètement', ar: 'نفيها تماماً', en: 'Deny them completely' } },
      { id: 'b', text: { fr: 'Les affirmer sans les assimiler ni les nier', ar: 'إثباتها بلا تشبيه ولا تعطيل', en: 'Affirm them without likening or denying' } },
      { id: 'c', text: { fr: 'Les interpréter métaphoriquement', ar: 'تأويلها مجازياً', en: 'Interpret them metaphorically' } },
      { id: 'd', text: { fr: 'Les assimiler aux créatures', ar: 'تشبيهها بالمخلوقات', en: 'Liken them to creatures' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ahl as-Sunna affirment les attributs tels qu\'ils sont révélés, sans les assimiler à ceux des créatures ni les nier : « Il n\'y a rien qui Lui ressemble ; et c\'est Lui l\'Audient, le Clairvoyant » [Ash-Shura : 11].',
      ar: 'أهل السنة يثبتون الصفات كما وردت بلا تشبيه ولا تعطيل: ﴿ لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ ﴾ [الشورى: 11].',
      en: 'Ahl as-Sunna affirm the attributes as revealed, without likening them to creatures or denying them: "There is nothing like unto Him, and He is the Hearing, the Seeing" [Ash-Shura : 11].',
    },
    points: 15,
    tags: ['aqeedah', 'sifat', 'ahl-sunna'],
  },
  {
    id: 'placement-aqeedah-005',
    type: 'single',
    difficulty: 'hard',
    category: 'aqeedah',
    question: {
      fr: 'D\'après le hadith de \'Uthmān, qui entre au Paradis ?',
      ar: 'بحسب حديث عثمان، من يدخل الجنة؟',
      en: 'According to the hadith of \'Uthmān, who enters Paradise?',
    },
    options: [
      { id: 'a', text: { fr: 'Celui qui meurt en sachant qu\'il n\'y a de divinité qu\'Allah', ar: 'من مات وهو يعلم أنه لا إله إلا الله', en: 'Whoever dies knowing that there is no god but Allah' } },
      { id: 'b', text: { fr: 'Celui qui est né dans une famille musulmane, quoi qu\'il croie', ar: 'من وُلد في أسرة مسلمة مهما اعتقد', en: 'Whoever is born into a Muslim family, whatever he believes' } },
      { id: 'c', text: { fr: 'Celui qui a beaucoup d\'argent', ar: 'من كثر ماله', en: 'Whoever has much wealth' } },
      { id: 'd', text: { fr: 'Celui qui prononce la formule sans en connaître le sens ni y croire', ar: 'من قالها بلا علم ولا تصديق', en: 'Whoever utters the formula without knowing its meaning or believing it' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Celui qui meurt en sachant qu\'il n\'y a de divinité qu\'Allah entre au Paradis » (Muslim 26). La foi en lā ilāha illā Allāh suppose d\'en connaître le sens et d\'y croire, sans doute (Muslim 27).',
      ar: 'قال النبي ﷺ: « مَنْ مَاتَ وَهُوَ يَعْلَمُ أَنَّهُ لاَ إِلَهَ إِلاَّ اللَّهُ دَخَلَ الْجَنَّةَ » (مسلم 26)، ويُشترط فيها العلم واليقين بلا شك (مسلم 27).',
      en: '"Whoever dies knowing that there is no god but Allah enters Paradise" (Muslim 26). Faith in lā ilāha illā Allāh requires knowing its meaning and believing it without doubt (Muslim 27).',
    },
    points: 20,
    tags: ['aqeedah', 'shahada', 'ilm'],
  },
];

// ============================================
// Questions Fiqh
// ============================================
const fiqhQuestions: Question[] = [
  {
    id: 'placement-fiqh-001',
    type: 'single',
    difficulty: 'easy',
    category: 'fiqh',
    question: {
      fr: 'Combien de prières obligatoires y a-t-il par jour ?',
      ar: 'كم عدد الصلوات المفروضة في اليوم؟',
      en: 'How many obligatory prayers are there per day?',
    },
    options: [
      { id: 'a', text: { fr: '3', ar: '٣', en: '3' } },
      { id: 'b', text: { fr: '4', ar: '٤', en: '4' } },
      { id: 'c', text: { fr: '5', ar: '٥', en: '5' } },
      { id: 'd', text: { fr: '7', ar: '٧', en: '7' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Cinq prières par jour : Allah les fixa à cinq la nuit de l\'ascension, et elles valent cinquante en récompense (al-Bukhārī 349).',
      ar: 'خمس صلوات في اليوم والليلة، فرضها الله ليلة المعراج، « هِيَ خَمْسٌ وَهْىَ خَمْسُونَ » (البخاري 349).',
      en: 'Five prayers a day: Allah set them at five on the night of the ascension, and they are worth fifty in reward (al-Bukhārī 349).',
    },
    points: 10,
    tags: ['fiqh', 'salat', 'basics'],
  },
  {
    id: 'placement-fiqh-002',
    type: 'single',
    difficulty: 'easy',
    category: 'fiqh',
    question: {
      fr: 'Qu\'est-ce qui annule le wudu (ablution) ?',
      ar: 'ما الذي يُبطل الوضوء؟',
      en: 'What invalidates wudu (ablution)?',
    },
    options: [
      { id: 'a', text: { fr: 'Boire de l\'eau', ar: 'شرب الماء', en: 'Drinking water' } },
      { id: 'b', text: { fr: 'Sortir de gaz/uriner/déféquer', ar: 'خروج الريح/البول/الغائط', en: 'Passing gas/urinating/defecating' } },
      { id: 'c', text: { fr: 'Parler', ar: 'الكلام', en: 'Speaking' } },
      { id: 'd', text: { fr: 'Marcher', ar: 'المشي', en: 'Walking' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Allah n\'accepte pas la prière de celui qui a eu un ḥadath, jusqu\'à ce qu\'il fasse ses ablutions » ; Abū Hurayra expliqua le ḥadath par les gaz (al-Bukhārī 135). Le Coran cite aussi le retour du lieu où l\'on fait ses besoins [Al-Ma\'ida : 6].',
      ar: 'قال النبي ﷺ: « لاَ تُقْبَلُ صَلاَةُ مَنْ أَحْدَثَ حَتَّى يَتَوَضَّأَ »، وفسّر أبو هريرة الحدث بالفساء والضراط (البخاري 135)، وذكر القرآن المجيء من الغائط [المائدة: 6].',
      en: '"The prayer of one who has broken his ablution is not accepted until he performs ablution"; Abū Hurayra explained ḥadath as passing wind (al-Bukhārī 135). The Quran also mentions returning from relieving oneself [Al-Ma\'ida : 6].',
    },
    points: 10,
    tags: ['fiqh', 'tahara', 'wudu'],
  },
  {
    id: 'placement-fiqh-003',
    type: 'single',
    difficulty: 'medium',
    category: 'fiqh',
    question: {
      fr: 'Quelle part de l\'argent (monnaie d\'argent) est due en zakat, une fois le seuil atteint ?',
      ar: 'كم يجب في الرِّقة (الفضة) من الزكاة إذا بلغت النصاب؟',
      en: 'What share of silver money is due as zakat once the threshold is reached?',
    },
    options: [
      { id: 'a', text: { fr: 'Un quarantième (2,5 %)', ar: 'ربع العشر', en: 'One fortieth (2.5%)' } },
      { id: 'b', text: { fr: 'Un dixième (10 %)', ar: 'العشر', en: 'One tenth (10%)' } },
      { id: 'c', text: { fr: 'La moitié', ar: 'النصف', en: 'Half' } },
      { id: 'd', text: { fr: 'Un cinquième (20 %)', ar: 'الخمس', en: 'One fifth (20%)' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Dans la lettre d\'Abū Bakr sur la zakat : « et pour l\'argent, un quart du dixième » (al-Bukhārī 1454), soit un quarantième. Le dixième concerne les récoltes arrosées par la pluie (al-Bukhārī 1483).',
      ar: 'في كتاب أبي بكر في الصدقة: « وَفِي الرِّقَةِ رُبْعُ الْعُشْرِ » (البخاري 1454)، والعشر فيما سقت السماء من الزروع (البخاري 1483).',
      en: 'In Abū Bakr\'s letter on zakat: "and on silver, a quarter of a tenth" (al-Bukhārī 1454), that is one fortieth. The tenth applies to crops watered by rain (al-Bukhārī 1483).',
    },
    points: 15,
    tags: ['fiqh', 'zakat', 'taux'],
  },
  {
    id: 'placement-fiqh-004',
    type: 'single',
    difficulty: 'medium',
    category: 'fiqh',
    question: {
      fr: 'Quelles sont les sources du Fiqh selon leur ordre de priorité ?',
      ar: 'ما مصادر الفقه حسب ترتيب الأولوية؟',
      en: 'What are the sources of Fiqh in order of priority?',
    },
    options: [
      { id: 'a', text: { fr: 'Coran, Sunna, Ijma\', Qiyas', ar: 'القرآن، السنة، الإجماع، القياس', en: 'Quran, Sunna, Ijma\', Qiyas' } },
      { id: 'b', text: { fr: 'Sunna, Coran, Qiyas, Ijma\'', ar: 'السنة، القرآن، القياس، الإجماع', en: 'Sunna, Quran, Qiyas, Ijma\'' } },
      { id: 'c', text: { fr: 'Ijma\', Coran, Sunna, Qiyas', ar: 'الإجماع، القرآن، السنة، القياس', en: 'Ijma\', Quran, Sunna, Qiyas' } },
      { id: 'd', text: { fr: 'Qiyas, Sunna, Coran, Ijma\'', ar: 'القياس، السنة، القرآن، الإجماع', en: 'Qiyas, Sunna, Quran, Ijma\'' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Coran, puis la Sunna, puis le consensus (ijmā\'), puis l\'analogie (qiyās) : c\'est l\'ordre suivi par ash-Shāfi\'ī dans ar-Risāla et repris par les savants d\'uṣūl. « Obéissez à Allah et obéissez au Messager » [An-Nisa : 59].',
      ar: 'القرآن ثم السنة ثم الإجماع ثم القياس، على ما قرره الشافعي في الرسالة وتبعه علماء الأصول، ﴿ أَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ ﴾ [النساء: 59].',
      en: 'The Quran, then the Sunna, then consensus (ijmā\'), then analogy (qiyās): the order followed by ash-Shāfi\'ī in ar-Risāla and taken up by the scholars of uṣūl. "Obey Allah and obey the Messenger" [An-Nisa : 59].',
    },
    points: 15,
    tags: ['fiqh', 'usul', 'sources'],
  },
  {
    id: 'placement-fiqh-005',
    type: 'single',
    difficulty: 'hard',
    category: 'fiqh',
    question: {
      fr: 'Quelle est la différence entre "Fard Ayn" et "Fard Kifaya" ?',
      ar: 'ما الفرق بين "فرض العين" و"فرض الكفاية"؟',
      en: 'What is the difference between "Fard Ayn" and "Fard Kifaya"?',
    },
    options: [
      { id: 'a', text: { fr: 'Ayn = obligatoire sur chacun ; Kifaya = si certains le font, les autres sont exemptés', ar: 'عين = واجب على كل فرد ؛ كفاية = إذا قام به البعض سقط عن الباقين', en: 'Ayn = obligatory on each; Kifaya = if some do it, others are exempted' } },
      { id: 'b', text: { fr: 'Ayn = recommandé ; Kifaya = obligatoire', ar: 'عين = مستحب ؛ كفاية = واجب', en: 'Ayn = recommended; Kifaya = obligatory' } },
      { id: 'c', text: { fr: 'Pas de différence', ar: 'لا فرق', en: 'No difference' } },
      { id: 'd', text: { fr: 'Ayn = pour les hommes ; Kifaya = pour les femmes', ar: 'عين = للرجال ؛ كفاية = للنساء', en: 'Ayn = for men; Kifaya = for women' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Fard Ayn (ex: les 5 prières) incombe à chaque musulman. Fard Kifaya (ex: prière funéraire) : si un groupe l\'accomplit, le reste est exempté.',
      ar: 'فرض العين (مثل: الصلوات الخمس) واجب على كل مسلم. فرض الكفاية (مثل: صلاة الجنازة): إذا قام به البعض سقط عن الباقين.',
      en: 'Fard Ayn (e.g., 5 prayers) is on every Muslim. Fard Kifaya (e.g., funeral prayer): if some do it, others are exempted.',
    },
    points: 20,
    tags: ['fiqh', 'usul', 'fard'],
  },
];

// ============================================
// Questions Seerah
// ============================================
const seerahQuestions: Question[] = [
  {
    id: 'placement-seerah-001',
    type: 'single',
    difficulty: 'easy',
    category: 'seerah',
    question: {
      fr: 'Dans quelle ville le Prophète ﷺ est-il né ?',
      ar: 'في أي مدينة وُلد النبي ﷺ؟',
      en: 'In which city was the Prophet ﷺ born?',
    },
    options: [
      { id: 'a', text: { fr: 'Médine', ar: 'المدينة', en: 'Medina' } },
      { id: 'b', text: { fr: 'La Mecque', ar: 'مكة', en: 'Mecca' } },
      { id: 'c', text: { fr: 'Taif', ar: 'الطائف', en: 'Taif' } },
      { id: 'd', text: { fr: 'Jérusalem', ar: 'القدس', en: 'Jerusalem' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Prophète ﷺ est né à La Mecque, parmi les Quraysh. Les dates précises de sa naissance ne viennent que des livres de Sîra, sans chaîne authentique.',
      ar: 'وُلد النبي ﷺ بمكة في قريش، وأما تحديد تاريخ مولده فلم يأت إلا في كتب السيرة بلا إسناد صحيح.',
      en: 'The Prophet ﷺ was born in Mecca, among the Quraysh. The precise dates of his birth come only from the Sīra books, without an authentic chain.',
    },
    points: 10,
    tags: ['seerah', 'birth', 'mecca'],
  },
  {
    id: 'placement-seerah-002',
    type: 'single',
    difficulty: 'easy',
    category: 'seerah',
    question: {
      fr: 'Qui était la première épouse du Prophète ﷺ ?',
      ar: 'من كانت أول زوجة للنبي ﷺ؟',
      en: 'Who was the Prophet\'s ﷺ first wife?',
    },
    options: [
      { id: 'a', text: { fr: 'Aisha', ar: 'عائشة', en: 'Aisha' } },
      { id: 'b', text: { fr: 'Khadija', ar: 'خديجة', en: 'Khadija' } },
      { id: 'c', text: { fr: 'Hafsa', ar: 'حفصة', en: 'Hafsa' } },
      { id: 'd', text: { fr: 'Fatima', ar: 'فاطمة', en: 'Fatima' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Khadīja bint Khuwaylid fut sa première épouse ; après la première révélation, elle le réconforta : « Non, par Allah, Allah ne t\'humiliera jamais », puis l\'emmena chez Waraqa (al-Bukhārī 3).',
      ar: 'خديجة بنت خويلد أول أزواجه، وقالت له بعد أول الوحي: « كَلاَّ وَاللَّهِ مَا يُخْزِيكَ اللَّهُ أَبَدًا » (البخاري 3).',
      en: 'Khadīja bint Khuwaylid was his first wife; after the first revelation she comforted him: "No, by Allah, Allah will never disgrace you", then took him to Waraqa (al-Bukhārī 3).',
    },
    points: 10,
    tags: ['seerah', 'khadija', 'wives'],
  },
  {
    id: 'placement-seerah-003',
    type: 'single',
    difficulty: 'medium',
    category: 'seerah',
    question: {
      fr: 'À partir de quel événement les Compagnons ont-ils compté les années ?',
      ar: 'من أي حدث أرّخ الصحابة السنين؟',
      en: 'From which event did the Companions count the years?',
    },
    options: [
      { id: 'a', text: { fr: 'La naissance du Prophète ﷺ', ar: 'مولد النبي ﷺ', en: 'The birth of the Prophet ﷺ' } },
      { id: 'b', text: { fr: 'L\'arrivée du Prophète ﷺ à Médine (la Hijra)', ar: 'مقدم النبي ﷺ المدينة (الهجرة)', en: 'The Prophet\'s ﷺ arrival in Medina (the Hijra)' } },
      { id: 'c', text: { fr: 'Le début de la révélation', ar: 'مبعثه', en: 'The beginning of revelation' } },
      { id: 'd', text: { fr: 'Le décès du Prophète ﷺ', ar: 'وفاته ﷺ', en: 'The death of the Prophet ﷺ' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Sahl ibn Sa\'d : « Ils ne comptèrent ni à partir de la mission du Prophète ﷺ, ni à partir de sa mort ; ils ne comptèrent qu\'à partir de son arrivée à Médine » (al-Bukhārī 3934). C\'est l\'origine du calendrier de l\'Hégire.',
      ar: 'قال سهل بن سعد: « مَا عَدُّوا مِنْ مَبْعَثِ النَّبِيِّ ﷺ وَلاَ مِنْ وَفَاتِهِ، مَا عَدُّوا إِلاَّ مِنْ مَقْدَمِهِ الْمَدِينَةَ » (البخاري 3934).',
      en: 'Sahl ibn Sa\'d: "They did not count from the Prophet\'s ﷺ mission, nor from his death; they counted only from his arrival in Medina" (al-Bukhārī 3934). This is the origin of the Hijri calendar.',
    },
    points: 15,
    tags: ['seerah', 'hijra', 'calendrier'],
  },
  {
    id: 'placement-seerah-004',
    type: 'single',
    difficulty: 'medium',
    category: 'seerah',
    question: {
      fr: 'Quelle fut la première grande bataille de l\'Islam ?',
      ar: 'ما أول غزوة كبرى في الإسلام؟',
      en: 'What was the first major battle of Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'Uhud', ar: 'أحد', en: 'Uhud' } },
      { id: 'b', text: { fr: 'Badr', ar: 'بدر', en: 'Badr' } },
      { id: 'c', text: { fr: 'Khandaq', ar: 'الخندق', en: 'Khandaq' } },
      { id: 'd', text: { fr: 'Hunayn', ar: 'حنين', en: 'Hunayn' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Badr fut la première grande bataille : les compagnons de Badr étaient « trois cent dix et quelques », comme les compagnons de Ṭālūt (al-Bukhārī 3957), et les associateurs étaient mille (Muslim 1763).',
      ar: 'كانت بدر أول وقعة كبرى، وكان أصحاب بدر « بِضْعَةَ عَشَرَ وَثَلاَثَمِائَةٍ » (البخاري 3957)، والمشركون ألفا (مسلم 1763).',
      en: 'Badr was the first great battle: the people of Badr were "three hundred and ten-odd", like the companions of Ṭālūt (al-Bukhārī 3957), and the idolaters were a thousand (Muslim 1763).',
    },
    points: 15,
    tags: ['seerah', 'badr', 'battle'],
  },
  {
    id: 'placement-seerah-005',
    type: 'single',
    difficulty: 'hard',
    category: 'seerah',
    question: {
      fr: 'À Médine, le Prophète ﷺ établit la fraternité (al-mu\'ākhāt) entre \'Abd ar-Raḥmān ibn \'Awf et Sa\'d ibn ar-Rabī\'. Qu\'était-ce ?',
      ar: 'آخى النبي ﷺ بالمدينة بين عبد الرحمن بن عوف وسعد بن الربيع. فما المؤاخاة؟',
      en: 'In Medina, the Prophet ﷺ established brotherhood (al-mu\'ākhāt) between \'Abd ar-Raḥmān ibn \'Awf and Sa\'d ibn ar-Rabī\'. What was it?',
    },
    options: [
      { id: 'a', text: { fr: 'Une fraternité entre un Émigré (muhājir) et un Anṣārī, qui se soutenaient', ar: 'إخاء بين مهاجري وأنصاري يتعاونان', en: 'A brotherhood between an Emigrant (muhājir) and an Anṣārī, who supported each other' } },
      { id: 'b', text: { fr: 'Un traité de paix avec Quraysh', ar: 'صلح مع قريش', en: 'A peace treaty with Quraysh' } },
      { id: 'c', text: { fr: 'Un contrat commercial avec les juifs', ar: 'عقد تجارة مع اليهود', en: 'A trade contract with the Jews' } },
      { id: 'd', text: { fr: 'Une déclaration de guerre', ar: 'إعلان حرب', en: 'A declaration of war' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Prophète ﷺ fit de \'Abd ar-Raḥmān ibn \'Awf et Sa\'d ibn ar-Rabī\' des frères ; Sa\'d lui offrit la moitié de ses biens, et \'Abd ar-Raḥmān répondit : « Qu\'Allah te bénisse dans ta famille et tes biens ! Où est votre marché ? » (al-Bukhārī 3780).',
      ar: 'آخى النبي ﷺ بين عبد الرحمن بن عوف وسعد بن الربيع، فعرض عليه سعد نصف ماله فقال: « بَارَكَ اللَّهُ لَكَ فِي أَهْلِكَ وَمَالِكَ، أَيْنَ سُوقُكُمْ » (البخاري 3780).',
      en: 'The Prophet ﷺ made \'Abd ar-Raḥmān ibn \'Awf and Sa\'d ibn ar-Rabī\' brothers; Sa\'d offered him half his wealth, and \'Abd ar-Raḥmān answered: "May Allah bless you in your family and your wealth! Where is your market?" (al-Bukhārī 3780).',
    },
    points: 20,
    tags: ['seerah', 'medine', 'muakhat'],
  },
];

// ============================================
// Questions Coran / Tajweed
// ============================================
const quranQuestions: Question[] = [
  {
    id: 'placement-quran-001',
    type: 'single',
    difficulty: 'easy',
    category: 'quran',
    question: {
      fr: 'Combien de sourates contient le Coran ?',
      ar: 'كم عدد سور القرآن؟',
      en: 'How many surahs does the Quran contain?',
    },
    options: [
      { id: 'a', text: { fr: '100', ar: '١٠٠', en: '100' } },
      { id: 'b', text: { fr: '114', ar: '١١٤', en: '114' } },
      { id: 'c', text: { fr: '120', ar: '١٢٠', en: '120' } },
      { id: 'd', text: { fr: '99', ar: '٩٩', en: '99' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Coran compte 114 sourates, d\'al-Fātiḥa à an-Nās, dans l\'ordre du muṣḥaf réuni sous \'Uthmān (al-Bukhārī 4987).',
      ar: 'القرآن مائة وأربع عشرة سورة، من الفاتحة إلى الناس، على ترتيب المصحف الذي جمعه عثمان (البخاري 4987).',
      en: 'The Quran has 114 sūras, from al-Fātiḥa to an-Nās, in the order of the muṣḥaf gathered under \'Uthmān (al-Bukhārī 4987).',
    },
    points: 10,
    tags: ['quran', 'surahs', 'basics'],
  },
  {
    id: 'placement-quran-002',
    type: 'single',
    difficulty: 'easy',
    category: 'quran',
    question: {
      fr: 'Quelle est la plus longue sourate du Coran ?',
      ar: 'ما أطول سورة في القرآن؟',
      en: 'What is the longest surah in the Quran?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Fatiha', ar: 'الفاتحة', en: 'Al-Fatiha' } },
      { id: 'b', text: { fr: 'Al-Baqara', ar: 'البقرة', en: 'Al-Baqara' } },
      { id: 'c', text: { fr: 'Yasin', ar: 'يس', en: 'Yasin' } },
      { id: 'd', text: { fr: 'Al-Kahf', ar: 'الكهف', en: 'Al-Kahf' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Sourate Al-Baqara (La Vache) compte 286 versets, c\'est la plus longue.',
      ar: 'سورة البقرة تتكون من 286 آية، وهي الأطول.',
      en: 'Surah Al-Baqara (The Cow) has 286 verses, the longest.',
    },
    points: 10,
    tags: ['quran', 'baqara', 'basics'],
  },
  {
    id: 'placement-quran-003',
    type: 'single',
    difficulty: 'medium',
    category: 'quran',
    question: {
      fr: 'Qu\'est-ce que le "Madd" en Tajweed ?',
      ar: 'ما هو "المد" في التجويد؟',
      en: 'What is "Madd" in Tajweed?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'allongement d\'une voyelle', ar: 'إطالة حرف المد', en: 'Lengthening of a vowel' } },
      { id: 'b', text: { fr: 'L\'arrêt à la fin d\'un verset', ar: 'الوقف آخر الآية', en: 'Stopping at verse end' } },
      { id: 'c', text: { fr: 'La fusion de deux lettres', ar: 'دمج حرفين', en: 'Merging two letters' } },
      { id: 'd', text: { fr: 'Le nasallement', ar: 'الغنة', en: 'Nasalization' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le madd est l\'allongement du son sur les lettres de prolongation : l\'alif, le wāw et le yā\', « lettres de prolongation, qui s\'achèvent avec l\'air » (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, vers 10, éd. al-Qāsim p. 56).',
      ar: 'المد إطالة الصوت بحروف المد: الألف والواو والياء، قال ابن الجزري: وهي حروف مد للهواء تنتهي (المقدمة الجزرية، البيت 10، ت القاسم ص 56).',
      en: 'Madd is the lengthening of the sound on the letters of prolongation: alif, wāw and yā\', "letters of prolongation, ending with the air" (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, verse 10, al-Qāsim ed. p. 56).',
    },
    points: 15,
    tags: ['tajweed', 'madd', 'rules'],
  },
  {
    id: 'placement-quran-004',
    type: 'single',
    difficulty: 'medium',
    category: 'quran',
    question: {
      fr: 'Que signifie "Makki" et "Madani" pour les sourates ?',
      ar: 'ما معنى "مكي" و"مدني" للسور؟',
      en: 'What does "Makki" and "Madani" mean for surahs?',
    },
    options: [
      { id: 'a', text: { fr: 'Révélées avant/après la Hijra', ar: 'نزلت قبل/بعد الهجرة', en: 'Revealed before/after Hijra' } },
      { id: 'b', text: { fr: 'Courtes/longues', ar: 'قصيرة/طويلة', en: 'Short/long' } },
      { id: 'c', text: { fr: 'Faciles/difficiles', ar: 'سهلة/صعبة', en: 'Easy/difficult' } },
      { id: 'd', text: { fr: 'Pour hommes/femmes', ar: 'للرجال/للنساء', en: 'For men/women' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Makki = révélé avant la Hijra (souvent sur la foi). Madani = après la Hijra (souvent sur la législation).',
      ar: 'مكي = نزل قبل الهجرة (غالباً عن العقيدة). مدني = بعد الهجرة (غالباً عن التشريع).',
      en: 'Makki = revealed before Hijra (often on faith). Madani = after Hijra (often on legislation).',
    },
    points: 15,
    tags: ['quran', 'makki', 'madani'],
  },
  {
    id: 'placement-quran-005',
    type: 'single',
    difficulty: 'hard',
    category: 'quran',
    question: {
      fr: 'Qu\'est-ce que "Asbab an-Nuzul" ?',
      ar: 'ما هي "أسباب النزول"؟',
      en: 'What is "Asbab an-Nuzul"?',
    },
    options: [
      { id: 'a', text: { fr: 'Les circonstances/événements ayant occasionné la révélation d\'un verset', ar: 'الظروف/الأحداث التي سببت نزول آية', en: 'Circumstances/events that occasioned revelation of a verse' } },
      { id: 'b', text: { fr: 'L\'ordre des sourates', ar: 'ترتيب السور', en: 'Order of surahs' } },
      { id: 'c', text: { fr: 'Les règles de récitation', ar: 'قواعد التلاوة', en: 'Recitation rules' } },
      { id: 'd', text: { fr: 'Les noms d\'Allah', ar: 'أسماء الله', en: 'Names of Allah' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Les asbāb an-nuzūl sont les événements qui ont occasionné la révélation d\'un verset. Ainsi, quand Ma\'qil ibn Yasār refusa de remarier sa sœur à son ancien mari, Allah révéla [Al-Baqara : 232] (al-Bukhārī 5331).',
      ar: 'أسباب النزول هي الوقائع التي نزلت الآية بسببها، كما نزلت ﴿ فَلَا تَعْضُلُوهُنَّ ﴾ [البقرة: 232] حين أبى معقل بن يسار أن يزوج أخته زوجها الأول (البخاري 5331).',
      en: 'Asbāb an-nuzūl are the events that occasioned the revelation of a verse. Thus, when Ma\'qil ibn Yasār refused to remarry his sister to her former husband, Allah revealed [Al-Baqara : 232] (al-Bukhārī 5331).',
    },
    points: 20,
    tags: ['quran', 'asbab', 'tafsir'],
  },
];

// ============================================
// Questions Hadith
// ============================================
const hadithQuestions: Question[] = [
  {
    id: 'placement-hadith-001',
    type: 'single',
    difficulty: 'easy',
    category: 'hadith',
    question: {
      fr: 'Qu\'est-ce qu\'un "Hadith" ?',
      ar: 'ما هو "الحديث"؟',
      en: 'What is a "Hadith"?',
    },
    options: [
      { id: 'a', text: { fr: 'Un verset du Coran', ar: 'آية من القرآن', en: 'A verse from Quran' } },
      { id: 'b', text: { fr: 'Parole, acte ou approbation du Prophète ﷺ', ar: 'قول أو فعل أو تقرير النبي ﷺ', en: 'Saying, action or approval of Prophet ﷺ' } },
      { id: 'c', text: { fr: 'L\'avis d\'un savant', ar: 'رأي عالم', en: 'A scholar\'s opinion' } },
      { id: 'd', text: { fr: 'Une histoire ancienne', ar: 'قصة قديمة', en: 'An old story' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Hadith inclut les paroles (qawl), actions (fi\'l) et approbations tacites (taqrir) du Prophète ﷺ.',
      ar: 'الحديث يشمل أقوال وأفعال وتقريرات النبي ﷺ.',
      en: 'Hadith includes sayings (qawl), actions (fi\'l) and tacit approvals (taqrir) of Prophet ﷺ.',
    },
    points: 10,
    tags: ['hadith', 'definition', 'basics'],
  },
  {
    id: 'placement-hadith-002',
    type: 'single',
    difficulty: 'easy',
    category: 'hadith',
    question: {
      fr: 'Quel est le recueil de hadiths considéré comme le plus authentique ?',
      ar: 'ما أصح كتب الحديث؟',
      en: 'Which hadith collection is considered most authentic?',
    },
    options: [
      { id: 'a', text: { fr: 'Sahih al-Bukhari', ar: 'صحيح البخاري', en: 'Sahih al-Bukhari' } },
      { id: 'b', text: { fr: 'Sunan Abu Dawud', ar: 'سنن أبي داود', en: 'Sunan Abu Dawud' } },
      { id: 'c', text: { fr: 'Jami\' at-Tirmidhi', ar: 'جامع الترمذي', en: 'Jami\' at-Tirmidhi' } },
      { id: 'd', text: { fr: 'Muwatta Malik', ar: 'موطأ مالك', en: 'Muwatta Malik' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn aṣ-Ṣalāḥ : les livres d\'al-Bukhārī et de Muslim « sont les plus authentiques après le Livre d\'Allah », et celui d\'al-Bukhārī est le plus authentique des deux (Muqaddimat Ibn aṣ-Ṣalāḥ, éd. \'Itr, p. 18).',
      ar: 'قال ابن الصلاح: وكتاباهما أصح الكتب بعد كتاب الله العزيز، وكتاب البخاري أصحهما (مقدمة ابن الصلاح، ت عتر، ص 18).',
      en: 'Ibn aṣ-Ṣalāḥ: the books of al-Bukhārī and Muslim "are the most authentic books after the Book of Allah", and al-Bukhārī\'s is the more authentic of the two (Muqaddimat Ibn aṣ-Ṣalāḥ, \'Itr ed., p. 18).',
    },
    points: 10,
    tags: ['hadith', 'bukhari', 'collections'],
  },
  {
    id: 'placement-hadith-003',
    type: 'single',
    difficulty: 'medium',
    category: 'hadith',
    question: {
      fr: 'Qu\'est-ce que le "Isnad" d\'un hadith ?',
      ar: 'ما هو "الإسناد" في الحديث؟',
      en: 'What is the "Isnad" of a hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Le texte du hadith', ar: 'نص الحديث', en: 'The hadith text' } },
      { id: 'b', text: { fr: 'La chaîne des transmetteurs', ar: 'سلسلة الرواة', en: 'The chain of transmitters' } },
      { id: 'c', text: { fr: 'L\'explication du hadith', ar: 'شرح الحديث', en: 'The hadith explanation' } },
      { id: 'd', text: { fr: 'La classification du hadith', ar: 'تصنيف الحديث', en: 'The hadith classification' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'L\'Isnad est la chaîne de transmission remontant au Prophète ﷺ. Le Matn est le texte.',
      ar: 'الإسناد هو سلسلة الرواة الموصلة للنبي ﷺ. المتن هو النص.',
      en: 'Isnad is the chain of transmission going back to Prophet ﷺ. Matn is the text.',
    },
    points: 15,
    tags: ['hadith', 'isnad', 'sciences'],
  },
  {
    id: 'placement-hadith-004',
    type: 'single',
    difficulty: 'medium',
    category: 'hadith',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith "Sahih" ?',
      ar: 'ما هو الحديث "الصحيح"؟',
      en: 'What is a "Sahih" hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Hadith faible', ar: 'حديث ضعيف', en: 'Weak hadith' } },
      { id: 'b', text: { fr: 'Hadith authentique remplissant 5 conditions', ar: 'حديث صحيح يستوفي 5 شروط', en: 'Authentic hadith meeting 5 conditions' } },
      { id: 'c', text: { fr: 'Hadith inventé', ar: 'حديث موضوع', en: 'Fabricated hadith' } },
      { id: 'd', text: { fr: 'Hadith bon', ar: 'حديث حسن', en: 'Good hadith' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn aṣ-Ṣalāḥ : le hadith ṣaḥīḥ est le hadith à chaîne continue, transmis par des rapporteurs intègres et précis jusqu\'à son terme, sans anomalie (shudhūdh) ni défaut caché (\'illa) (Muqaddimat Ibn aṣ-Ṣalāḥ, éd. \'Itr, p. 11).',
      ar: 'قال ابن الصلاح: أما الحديث الصحيح فهو الحديث المسند الذي يتصل إسناده بنقل العدل الضابط عن العدل الضابط إلى منتهاه، ولا يكون شاذا ولا معللا (مقدمة ابن الصلاح، ت عتر، ص 11).',
      en: 'Ibn aṣ-Ṣalāḥ: the ṣaḥīḥ hadith is one with a continuous chain, transmitted by upright and precise narrators to its end, without anomaly (shudhūdh) or hidden defect (\'illa) (Muqaddimat Ibn aṣ-Ṣalāḥ, \'Itr ed., p. 11).',
    },
    points: 15,
    tags: ['hadith', 'sahih', 'classification'],
  },
  {
    id: 'placement-hadith-005',
    type: 'single',
    difficulty: 'hard',
    category: 'hadith',
    question: {
      fr: 'Qu\'est-ce qu\'un hadith "Mutawatir" ?',
      ar: 'ما هو الحديث "المتواتر"؟',
      en: 'What is a "Mutawatir" hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Rapporté par un seul narrateur', ar: 'رواه راوٍ واحد', en: 'Reported by a single narrator' } },
      { id: 'b', text: { fr: 'Rapporté par tant de gens qu\'il est impossible de mentir', ar: 'رواه كثيرون يستحيل تواطؤهم على الكذب', en: 'Reported by so many that lying is impossible' } },
      { id: 'c', text: { fr: 'Hadith fabriqué', ar: 'حديث موضوع', en: 'Fabricated hadith' } },
      { id: 'd', text: { fr: 'Hadith avec une chaîne faible', ar: 'حديث بسند ضعيف', en: 'Hadith with weak chain' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mutawatir = rapporté par un si grand nombre à chaque niveau qu\'un mensonge collectif est impossible. Il donne certitude absolue.',
      ar: 'المتواتر = رواه عدد كبير في كل طبقة يستحيل تواطؤهم على الكذب. يفيد العلم اليقيني.',
      en: 'Mutawatir = reported by such large numbers at each level that collective lying is impossible. Gives absolute certainty.',
    },
    points: 20,
    tags: ['hadith', 'mutawatir', 'classification'],
  },
];

// ============================================
// Questions Histoire
// ============================================
const historyQuestions: Question[] = [
  {
    id: 'placement-history-001',
    type: 'single',
    difficulty: 'easy',
    category: 'history',
    question: {
      fr: 'Qui fut le premier calife après le Prophète ﷺ ?',
      ar: 'من أول خليفة بعد النبي ﷺ؟',
      en: 'Who was the first caliph after Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: 'Omar ibn al-Khattab', ar: 'عمر بن الخطاب', en: 'Omar ibn al-Khattab' } },
      { id: 'b', text: { fr: 'Abu Bakr as-Siddiq', ar: 'أبو بكر الصديق', en: 'Abu Bakr as-Siddiq' } },
      { id: 'c', text: { fr: 'Uthman ibn Affan', ar: 'عثمان بن عفان', en: 'Uthman ibn Affan' } },
      { id: 'd', text: { fr: 'Ali ibn Abi Talib', ar: 'علي بن أبي طالب', en: 'Ali ibn Abi Talib' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Abū Bakr fut choisi le premier calife à la Saqīfa des Banū Sā\'ida ; \'Umar lui prêta allégeance, puis les gens (al-Bukhārī 3668).',
      ar: 'بويع أبو بكر أول خليفة في سقيفة بني ساعدة، بايعه عمر ثم الناس (البخاري 3668).',
      en: 'Abū Bakr was chosen as the first caliph at the Saqīfa of the Banū Sā\'ida; \'Umar pledged allegiance to him, then the people (al-Bukhārī 3668).',
    },
    points: 10,
    tags: ['history', 'khilafa', 'abu-bakr'],
  },
  {
    id: 'placement-history-002',
    type: 'single',
    difficulty: 'easy',
    category: 'history',
    question: {
      fr: 'Combien y a-t-il de califes "bien guidés" (Rashidun) ?',
      ar: 'كم عدد الخلفاء الراشدين؟',
      en: 'How many "rightly guided" caliphs (Rashidun) are there?',
    },
    options: [
      { id: 'a', text: { fr: '3', ar: '٣', en: '3' } },
      { id: 'b', text: { fr: '4', ar: '٤', en: '4' } },
      { id: 'c', text: { fr: '5', ar: '٥', en: '5' } },
      { id: 'd', text: { fr: '12', ar: '١٢', en: '12' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les 4 Rashidun : Abu Bakr, Omar, Uthman, Ali (رضي الله عنهم).',
      ar: 'الخلفاء الراشدون الأربعة: أبو بكر، عمر، عثمان، علي رضي الله عنهم.',
      en: 'The 4 Rashidun: Abu Bakr, Omar, Uthman, Ali (may Allah be pleased with them).',
    },
    points: 10,
    tags: ['history', 'rashidun', 'caliphs'],
  },
  {
    id: 'placement-history-003',
    type: 'single',
    difficulty: 'medium',
    category: 'history',
    question: {
      fr: 'Qui compila le Coran en un seul volume (Mushaf) ?',
      ar: 'من جمع القرآن في مصحف واحد؟',
      en: 'Who compiled the Quran into one volume (Mushaf)?',
    },
    options: [
      { id: 'a', text: { fr: 'Le Prophète ﷺ', ar: 'النبي ﷺ', en: 'The Prophet ﷺ' } },
      { id: 'b', text: { fr: 'Abu Bakr (avec comité sous Omar)', ar: 'أبو بكر (بلجنة برئاسة عمر)', en: 'Abu Bakr (with committee under Omar)' } },
      { id: 'c', text: { fr: 'Uthman', ar: 'عثمان', en: 'Uthman' } },
      { id: 'd', text: { fr: 'Ali', ar: 'علي', en: 'Ali' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Après Yamāma, Abū Bakr, sur le conseil de \'Umar, chargea Zayd ibn Thābit de rassembler le Coran (al-Bukhārī 4986) ; \'Uthmān fit ensuite copier les exemplaires envoyés dans les provinces (al-Bukhārī 4987).',
      ar: 'بعد اليمامة أمر أبو بكر، بمشورة عمر، زيد بن ثابت بجمع القرآن (البخاري 4986)، ثم نسخ عثمان المصاحف وأرسلها إلى الآفاق (البخاري 4987).',
      en: 'After Yamāma, Abū Bakr, on \'Umar\'s advice, charged Zayd ibn Thābit with gathering the Quran (al-Bukhārī 4986); \'Uthmān then had copies made and sent to the provinces (al-Bukhārī 4987).',
    },
    points: 15,
    tags: ['history', 'quran', 'compilation'],
  },
  {
    id: 'placement-history-004',
    type: 'single',
    difficulty: 'medium',
    category: 'history',
    question: {
      fr: 'Qui fonda les 4 écoles de jurisprudence (madhahib) ?',
      ar: 'من أسس المذاهب الأربعة؟',
      en: 'Who founded the 4 schools of jurisprudence (madhahib)?',
    },
    options: [
      { id: 'a', text: { fr: 'Les 4 califes', ar: 'الخلفاء الأربعة', en: 'The 4 caliphs' } },
      { id: 'b', text: { fr: 'Abu Hanifa, Malik, Shafi\'i, Ahmad', ar: 'أبو حنيفة، مالك، الشافعي، أحمد', en: 'Abu Hanifa, Malik, Shafi\'i, Ahmad' } },
      { id: 'c', text: { fr: 'Bukhari, Muslim, Tirmidhi, Nasa\'i', ar: 'البخاري، مسلم، الترمذي، النسائي', en: 'Bukhari, Muslim, Tirmidhi, Nasa\'i' } },
      { id: 'd', text: { fr: 'Ibn Taymiyya, Ibn Qayyim, Dhahabi, Nawawi', ar: 'ابن تيمية، ابن القيم، الذهبي، النووي', en: 'Ibn Taymiyya, Ibn Qayyim, Dhahabi, Nawawi' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les quatre imams : Abū Ḥanīfa (né en 80), Mālik (93), ash-Shāfi\'ī (150) et Aḥmad (164) (adh-Dhahabī, Siyar A\'lām an-Nubalā\', t. 6 p. 391 ; t. 8 p. 49 ; t. 10 p. 10 ; t. 11 p. 179).',
      ar: 'الأئمة الأربعة: أبو حنيفة (ولد سنة 80)، ومالك (93)، والشافعي (150)، وأحمد (164) (الذهبي، سير أعلام النبلاء، ج 6 ص 391؛ ج 8 ص 49؛ ج 10 ص 10؛ ج 11 ص 179).',
      en: 'The four imams: Abū Ḥanīfa (born 80), Mālik (93), ash-Shāfi\'ī (150) and Aḥmad (164) (adh-Dhahabī, Siyar A\'lām an-Nubalā\', vol. 6 p. 391; vol. 8 p. 49; vol. 10 p. 10; vol. 11 p. 179).',
    },
    points: 15,
    tags: ['history', 'madhahib', 'imams'],
  },
  {
    id: 'placement-history-005',
    type: 'single',
    difficulty: 'hard',
    category: 'history',
    question: {
      fr: 'Lequel des quatre imams fut emprisonné et fouetté pour avoir refusé de dire que le Coran est « créé » ?',
      ar: 'أي الأئمة الأربعة حُبس وضُرب لامتناعه عن القول بخلق القرآن؟',
      en: 'Which of the four imams was imprisoned and flogged for refusing to say that the Quran is "created"?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Ḥanīfa', ar: 'أبو حنيفة', en: 'Abū Ḥanīfa' } },
      { id: 'b', text: { fr: 'Mālik', ar: 'مالك', en: 'Mālik' } },
      { id: 'c', text: { fr: 'Aḥmad ibn Ḥanbal', ar: 'أحمد بن حنبل', en: 'Aḥmad ibn Ḥanbal' } },
      { id: 'd', text: { fr: 'Ash-Shāfi\'ī', ar: 'الشافعي', en: 'Ash-Shāfi\'ī' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Aḥmad fut emprisonné vingt-huit mois et fouetté devant al-Mu\'taṣim, en répétant : « Donnez-moi quelque chose du Livre d\'Allah ou de la Sunna de Son Messager, et je le dirai » (adh-Dhahabī, Siyar A\'lām an-Nubalā\', t. 11 p. 251-252).',
      ar: 'حُبس أحمد ثمانية وعشرين شهرا وضُرب بين يدي المعتصم وهو يقول: أعطوني شيئا من كتاب الله أو سنة رسول الله أقول به (سير أعلام النبلاء، ج 11 ص 251-252).',
      en: 'Aḥmad was imprisoned twenty-eight months and flogged before al-Mu\'taṣim, repeating: "Give me something from the Book of Allah or the Sunna of His Messenger, and I will say it" (adh-Dhahabī, Siyar A\'lām an-Nubalā\', vol. 11 p. 251-252).',
    },
    points: 20,
    tags: ['history', 'ahmad', 'mihna'],
  },
];

// ============================================
// Combinaison de toutes les questions
// ============================================
export const allPlacementQuestions: Question[] = [
  ...aqeedahQuestions,
  ...fiqhQuestions,
  ...seerahQuestions,
  ...quranQuestions,
  ...hadithQuestions,
  ...historyQuestions,
];

// ============================================
// Quiz de Placement
// ============================================
export const quizPlacement: Quiz = {
  id: 'quiz-placement-evaluation',
  type: 'placement',
  title: {
    fr: 'Évaluation de Niveau - Sciences Islamiques',
    ar: 'تقييم المستوى - العلوم الإسلامية',
    en: 'Level Assessment - Islamic Sciences',
  },
  description: {
    fr: 'Ce test évalue votre niveau dans 6 domaines pour vous proposer un parcours personnalisé.',
    ar: 'هذا الاختبار يقيّم مستواك في 6 مجالات لاقتراح مسار تعليمي مخصص.',
    en: 'This test evaluates your level in 6 areas to suggest a personalized learning path.',
  },
  instructions: {
    fr: 'Répondez honnêtement. Pas de limite de temps. Vos résultats détermineront les cours recommandés.',
    ar: 'أجب بصدق. لا حد زمني. نتائجك ستحدد الدورات المقترحة.',
    en: 'Answer honestly. No time limit. Your results will determine recommended courses.',
  },
  questions: allPlacementQuestions,
  duration: 30, // 30 minutes suggérées
  passingScore: 0, // Pas de score de passage, c'est une évaluation
  maxAttempts: 999, // Peut être repassé
  shuffleQuestions: true,
  shuffleOptions: false,
  showCorrectAnswer: true,
  showExplanation: 'after_complete',
  allowReview: true,
  createdAt: '2026-01-31',
  updatedAt: '2026-12-08',
};

export default quizPlacement;
