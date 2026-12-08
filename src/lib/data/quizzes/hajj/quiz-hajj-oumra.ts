/**
 * Quiz du Hajj et de la 'Umra
 *
 * Ce quiz porte sur les seize leçons du cours vérifié (fiqh-hajj) : obligation et
 * mérite, conditions, Miqat et Ihram, piliers, obligations, interdits, Tawaf et
 * Sa'i, 'Arafa, Muzdalifa et Mina, sacrifice, 'Umra, choix du type de Hajj,
 * compensations et empêchement, visite de Médine, dix jours de Dhul-Ḥijja.
 * Chaque explication cite sa preuve : Coran, hadith authentique numéroté ou
 * Al-Muwaṭṭa' de Mālik.
 *
 * Niveau : Débutant à Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'hajj-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Combien de fois le Hajj est-il obligatoire pour celui qui en a les moyens ?',
      ar: 'كم مرة يجب الحج على المستطيع؟',
      en: 'How many times is Hajj obligatory for one who is able?',
    },
    options: [
      { id: 'a', text: { fr: 'Chaque année', ar: 'كل عام', en: 'Every year' } },
      { id: 'b', text: { fr: 'Une seule fois dans la vie', ar: 'مرة واحدة في العمر', en: 'Once in a lifetime' } },
      { id: 'c', text: { fr: 'Trois fois', ar: 'ثلاث مرات', en: 'Three times' } },
      { id: 'd', text: { fr: 'Tous les cinq ans', ar: 'كل خمس سنين', en: 'Every five years' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Un homme demanda : « Chaque année ? » Le Prophète ﷺ se tut, puis dit : « Si j\'avais dit oui, cela serait devenu obligatoire, et vous n\'en auriez pas été capables » (Muslim 1337).',
      ar: 'سأل رجل: أكلَّ عام؟ فقال النبي ﷺ: « لَوْ قُلْتُ نَعَمْ لَوَجَبَتْ وَلَمَا اسْتَطَعْتُمْ » (مسلم 1337).',
      en: 'A man asked: "Every year?" The Prophet ﷺ remained silent, then said: "Had I said yes, it would have become obligatory, and you would not have been able to do it" (Muslim 1337).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['hajj', 'obligation'],
  },
  {
    id: 'hajj-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quelle est la récompense du Hajj agréé (mabrūr) ?',
      ar: 'ما جزاء الحج المبرور؟',
      en: 'What is the reward of an accepted Hajj (mabrūr)?',
    },
    options: [
      { id: 'a', text: { fr: 'Une longue vie', ar: 'طول العمر', en: 'A long life' } },
      { id: 'b', text: { fr: 'La richesse', ar: 'الغنى', en: 'Wealth' } },
      { id: 'c', text: { fr: 'Le Paradis', ar: 'الجنة', en: 'Paradise' } },
      { id: 'd', text: { fr: 'Un titre honorifique', ar: 'لقب شرفي', en: 'An honorary title' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Une \'Umra à une autre expie ce qui est entre elles, et le Hajj agréé n\'a d\'autre récompense que le Paradis » (al-Bukhārī 1773, Muslim 1349).',
      ar: 'قال النبي ﷺ: « الْعُمْرَةُ إِلَى الْعُمْرَةِ كَفَّارَةٌ لِمَا بَيْنَهُمَا، وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلاَّ الْجَنَّةُ » (البخاري 1773، مسلم 1349).',
      en: '"One \'Umra to the next expiates what is between them, and an accepted Hajj has no reward but Paradise" (al-Bukhārī 1773, Muslim 1349).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['hajj', 'merite'],
  },
  {
    id: 'hajj-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'En Ihram, la femme porte le niqab et les gants.',
      ar: 'المرأة المحرمة تلبس النقاب والقفازين.',
      en: 'In Ihram, the woman wears the niqab and gloves.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: false,
    explanation: {
      fr: 'Faux. « La femme en Ihram ne porte pas le niqab ni les gants » (al-Bukhārī 1838). Elle garde ses vêtements habituels.',
      ar: 'خطأ: « وَلاَ تَنْتَقِبِ الْمَرْأَةُ الْمُحْرِمَةُ وَلاَ تَلْبَسِ الْقُفَّازَيْنِ » (البخاري 1838).',
      en: 'False. "The woman in Ihram does not wear the niqab or gloves" (al-Bukhārī 1838). She keeps her usual clothes.',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-006',
    },
    points: 10,
    tags: ['hajj', 'ihram', 'femme'],
  },
  {
    id: 'hajj-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quel est le Miqat des gens de Médine ?',
      ar: 'ما ميقات أهل المدينة؟',
      en: 'What is the Miqat of the people of Medina?',
    },
    options: [
      { id: 'a', text: { fr: 'Yalamlam', ar: 'يلملم', en: 'Yalamlam' } },
      { id: 'b', text: { fr: 'Al-Juḥfa', ar: 'الجحفة', en: 'Al-Juḥfa' } },
      { id: 'c', text: { fr: 'Qarn al-Manāzil', ar: 'قرن المنازل', en: 'Qarn al-Manāzil' } },
      { id: 'd', text: { fr: 'Dhū l-Ḥulayfa', ar: 'ذو الحليفة', en: 'Dhū l-Ḥulayfa' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Le Prophète ﷺ fixa pour les gens de Médine Dhū l-Ḥulayfa, pour le Shām al-Juḥfa, pour le Najd Qarn al-Manāzil et pour le Yémen Yalamlam ; ils valent aussi pour quiconque y passe en voulant le Hajj ou la \'Umra (al-Bukhārī 1526, Muslim 1181).',
      ar: 'قال ابن عباس: « وَقَّتَ رَسُولُ اللَّهِ ﷺ لأَهْلِ الْمَدِينَةِ ذَا الْحُلَيْفَةِ، وَلأَهْلِ الشَّأْمِ الْجُحْفَةَ، وَلأَهْلِ نَجْدٍ قَرْنَ الْمَنَازِلِ، وَلأَهْلِ الْيَمَنِ يَلَمْلَمَ » (البخاري 1526، مسلم 1181).',
      en: 'The Prophet ﷺ fixed Dhū l-Ḥulayfa for the people of Medina, al-Juḥfa for the Shām, Qarn al-Manāzil for Najd and Yalamlam for Yemen; they also apply to whoever passes by them intending Hajj or \'Umra (al-Bukhārī 1526, Muslim 1181).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-003',
    },
    points: 10,
    tags: ['hajj', 'miqat'],
  },
  {
    id: 'hajj-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Par quel mont le Sa\'i commence-t-il ?',
      ar: 'من أي جبل يبدأ السعي؟',
      en: 'From which hill does the Sa\'i begin?',
    },
    options: [
      { id: 'a', text: { fr: 'Aṣ-Ṣafā', ar: 'الصفا', en: 'Aṣ-Ṣafā' } },
      { id: 'b', text: { fr: 'Al-Marwa', ar: 'المروة', en: 'Al-Marwa' } },
      { id: 'c', text: { fr: '\'Arafa', ar: 'عرفة', en: '\'Arafa' } },
      { id: 'd', text: { fr: 'Peu importe', ar: 'لا فرق', en: 'It does not matter' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'En approchant d\'aṣ-Ṣafā, le Prophète ﷺ récita « AS-Safâ et Al-Marwah sont vraiment parmi les lieux sacrés d\'Allah » [Al-Baqara : 158] et dit : « Je commence par ce par quoi Allah a commencé » ; son dernier parcours s\'acheva sur al-Marwa (Muslim 1218).',
      ar: 'لما دنا من الصفا قرأ ﴿ إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ ﴾ [البقرة: 158] وقال: « أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ » (مسلم 1218).',
      en: 'Approaching aṣ-Ṣafā, the Prophet ﷺ recited "Indeed, as-Safa and al-Marwah are among the symbols of Allah" [Al-Baqara : 158] and said: "I begin with what Allah began with"; his last lap ended on al-Marwa (Muslim 1218).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-007',
    },
    points: 10,
    tags: ['hajj', 'sai'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'hajj-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quel rite, s\'il est manqué, fait manquer le Hajj lui-même ?',
      ar: 'ما المنسك الذي يفوت الحج بفواته؟',
      en: 'Which rite, if missed, means the Hajj itself is missed?',
    },
    options: [
      { id: 'a', text: { fr: 'La lapidation du troisième jour', ar: 'رمي اليوم الثالث', en: 'The stoning of the third day' } },
      { id: 'b', text: { fr: 'Le Tawaf d\'adieu', ar: 'طواف الوداع', en: 'The farewell Tawaf' } },
      { id: 'c', text: { fr: 'La station à \'Arafa', ar: 'الوقوف بعرفة', en: 'Standing at \'Arafa' } },
      { id: 'd', text: { fr: 'La nuit à Mina', ar: 'المبيت بمنى', en: 'The night at Mina' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Le Hajj, c\'est \'Arafa : celui qui atteint la nuit de \'Arafa avant l\'aube de la nuit de Muzdalifa, son Hajj est complet » (an-Nasā\'ī 3016). Ibn \'Umar : celui qui ne s\'est pas tenu à \'Arafa avant l\'aube de cette nuit a manqué le Hajj (Al-Muwaṭṭa\' 20, 171).',
      ar: 'قال النبي ﷺ: « الْحَجُّ عَرَفَةُ » (النسائي 3016)، وقال ابن عمر: من لم يقف بعرفة من ليلة المزدلفة قبل أن يطلع الفجر فقد فاته الحج (الموطأ 20، 171).',
      en: '"Hajj is \'Arafa: whoever reaches the night of \'Arafa before the dawn of the night of Muzdalifa, his Hajj is complete" (an-Nasā\'ī 3016). Ibn \'Umar: whoever has not stood at \'Arafa before dawn of that night has missed the Hajj (Al-Muwaṭṭa\' 20, 171).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-004',
    },
    points: 15,
    tags: ['hajj', 'arafat', 'piliers'],
  },
  {
    id: 'hajj-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Une femme leva un enfant vers le Prophète ﷺ et demanda : « A-t-il un Hajj ? » Que répondit-il ?',
      ar: 'رفعت امرأة صبيا إلى النبي ﷺ فقالت: ألهذا حج؟ فبم أجاب؟',
      en: 'A woman lifted a child towards the Prophet ﷺ and asked: "Does he have a Hajj?" What did he answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, pas avant la puberté', ar: 'لا حتى يبلغ', en: 'No, not before puberty' } },
      { id: 'b', text: { fr: 'Oui, et tu as une récompense', ar: 'نعم، ولك أجر', en: 'Yes, and you have a reward' } },
      { id: 'c', text: { fr: 'Oui, et il est dispensé du Hajj de l\'Islam', ar: 'نعم، ويسقط عنه حج الإسلام', en: 'Yes, and he is exempt from the Hajj of Islam' } },
      { id: 'd', text: { fr: 'Seulement s\'il a sept ans', ar: 'إن بلغ سبع سنين فقط', en: 'Only if he is seven' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Oui, et tu as une récompense » (Muslim 1336). Le Hajj de l\'enfant est valide et ses parents en sont récompensés ; il n\'est obligatoire qu\'après la puberté, car la plume est levée « de l\'enfant jusqu\'à ce qu\'il grandisse » (at-Tirmidhī 1423).',
      ar: 'قال ﷺ: « نَعَمْ وَلَكِ أَجْرٌ » (مسلم 1336)، ولا يجب الحج إلا بعد البلوغ، فالقلم مرفوع عن الصبي حتى يكبر (الترمذي 1423).',
      en: '"Yes, and you have a reward" (Muslim 1336). The child\'s Hajj is valid and his parents are rewarded for it; it only becomes obligatory after puberty, for the pen is lifted "from the child until he grows up" (at-Tirmidhī 1423).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-002',
    },
    points: 15,
    tags: ['hajj', 'enfant'],
  },
  {
    id: 'hajj-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Ka\'b ibn \'Ujra, en Ihram, souffrait de sa tête. Quel rachat le Prophète ﷺ lui donna-t-il le choix d\'offrir en se rasant ?',
      ar: 'كان كعب بن عجرة محرما يؤذيه رأسه. فما الفدية التي خيّره فيها النبي ﷺ إذا حلق؟',
      en: 'Ka\'b ibn \'Ujra, in Ihram, was suffering from his head. What ransom did the Prophet ﷺ let him choose if he shaved?',
    },
    options: [
      { id: 'a', text: { fr: 'Jeûner un mois', ar: 'صيام شهر', en: 'Fasting a month' } },
      { id: 'b', text: { fr: 'Recommencer son Hajj l\'année suivante', ar: 'إعادة الحج من قابل', en: 'Repeating his Hajj the next year' } },
      { id: 'c', text: { fr: 'Nourrir soixante pauvres', ar: 'إطعام ستين مسكينا', en: 'Feeding sixty poor people' } },
      { id: 'd', text: { fr: 'Jeûner trois jours, ou nourrir six pauvres, ou sacrifier un mouton', ar: 'صيام ثلاثة أيام، أو إطعام ستة مساكين، أو ذبح شاة', en: 'Fasting three days, or feeding six poor people, or sacrificing a sheep' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Rase ta tête et jeûne trois jours, ou nourris six pauvres, ou sacrifie un mouton » (al-Bukhārī 1814, 1816). C\'est le rachat du verset : « qu\'il se rachète alors par un Siyâm ou par une aumône ou par un sacrifice » [Al-Baqara : 196].',
      ar: 'قال له النبي ﷺ: « احْلِقْ رَأْسَكَ وَصُمْ ثَلاَثَةَ أَيَّامٍ، أَوْ أَطْعِمْ سِتَّةَ مَسَاكِينَ، أَوِ انْسُكْ بِشَاةٍ » (البخاري 1814، 1816)، وهي فدية الآية ﴿ فَفِدْيَةٌ مِنْ صِيَامٍ أَوْ صَدَقَةٍ أَوْ نُسُكٍ ﴾ [البقرة: 196].',
      en: '"Shave your head and fast three days, or feed six poor people, or sacrifice a sheep" (al-Bukhārī 1814, 1816). It is the ransom of the verse: "a ransom of fasting [three days] or charity or sacrifice" [Al-Baqara : 196].',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-006',
    },
    points: 15,
    tags: ['hajj', 'fidya', 'ihram'],
  },
  {
    id: 'hajj-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'a dit \'Umar en embrassant la Pierre Noire ?',
      ar: 'ماذا قال عمر حين قبّل الحجر الأسود؟',
      en: 'What did \'Umar say when he kissed the Black Stone?',
    },
    options: [
      { id: 'a', text: { fr: '« Tu exauces les vœux de qui te touche »', ar: 'إنك تقضي حاجة من يلمسك', en: '"You grant the wishes of whoever touches you"' } },
      { id: 'b', text: { fr: '« Je sais que tu n\'es qu\'une pierre, qui ne nuit ni ne profite ; si je n\'avais pas vu le Prophète ﷺ t\'embrasser, je ne t\'embrasserais pas »', ar: 'إني أعلم أنك حجر لا تضر ولا تنفع، ولولا أني رأيت النبي ﷺ يقبّلك ما قبّلتك', en: '"I know you are only a stone that neither harms nor benefits; had I not seen the Prophet ﷺ kiss you, I would not kiss you"' } },
      { id: 'c', text: { fr: '« Tu effaces les péchés de qui t\'embrasse sept fois »', ar: 'إنك تمحو ذنوب من يقبّلك سبعا', en: '"You erase the sins of whoever kisses you seven times"' } },
      { id: 'd', text: { fr: 'Il ne dit rien', ar: 'لم يقل شيئا', en: 'He said nothing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Umar embrassa la Pierre et dit : « Je sais que tu n\'es qu\'une pierre, qui ne nuit ni ne profite ; si je n\'avais pas vu le Prophète ﷺ t\'embrasser, je ne t\'embrasserais pas » (al-Bukhārī 1597). Le Tawaf suit le Prophète ﷺ : ce n\'est pas la vénération d\'une pierre.',
      ar: 'قبّل عمر الحجر وقال: « إِنِّي أَعْلَمُ أَنَّكَ حَجَرٌ لاَ تَضُرُّ وَلاَ تَنْفَعُ، وَلَوْلاَ أَنِّي رَأَيْتُ النَّبِيَّ ﷺ يُقَبِّلُكَ مَا قَبَّلْتُكَ » (البخاري 1597).',
      en: '\'Umar kissed the Stone and said: "I know you are only a stone that neither harms nor benefits; had I not seen the Prophet ﷺ kiss you, I would not kiss you" (al-Bukhārī 1597). The Tawaf follows the Prophet ﷺ: it is not the veneration of a stone.',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-007',
    },
    points: 15,
    tags: ['hajj', 'tawaf', 'pierre-noire'],
  },
  {
    id: 'hajj-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Arrivé à Muzdalifa après \'Arafa, comment le Prophète ﷺ pria-t-il le Maghrib et le \'Ishā\' ?',
      ar: 'لما أتى النبي ﷺ المزدلفة بعد عرفة، كيف صلى المغرب والعشاء؟',
      en: 'On reaching Muzdalifa after \'Arafa, how did the Prophet ﷺ pray Maghrib and \'Ishā\'?',
    },
    options: [
      { id: 'a', text: { fr: 'Il les pria ensemble, avec un seul adhān et deux iqāma, sans prière surérogatoire entre les deux', ar: 'جمع بينهما بأذان واحد وإقامتين ولم يسبّح بينهما شيئا', en: 'He prayed them together, with one adhān and two iqāmas, with no voluntary prayer between them' } },
      { id: 'b', text: { fr: 'Il pria le Maghrib à \'Arafa avant de partir', ar: 'صلى المغرب بعرفة قبل أن يدفع', en: 'He prayed Maghrib at \'Arafa before leaving' } },
      { id: 'c', text: { fr: 'Il les pria chacune à son heure, avec deux adhān', ar: 'صلى كل واحدة في وقتها بأذانين', en: 'He prayed each at its time, with two adhāns' } },
      { id: 'd', text: { fr: 'Il ne pria pas le \'Ishā\' cette nuit-là', ar: 'لم يصلّ العشاء تلك الليلة', en: 'He did not pray \'Ishā\' that night' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Il arriva à Muzdalifa et y pria le Maghrib et le \'Ishā\' avec un seul adhān et deux iqāma, sans rien prier entre les deux » ; puis il s\'allongea jusqu\'à l\'aube et pria le Fajr dès que l\'aube fut claire (Muslim 1218).',
      ar: 'قال جابر: « حَتَّى أَتَى الْمُزْدَلِفَةَ فَصَلَّى بِهَا الْمَغْرِبَ وَالْعِشَاءَ بِأَذَانٍ وَاحِدٍ وَإِقَامَتَيْنِ وَلَمْ يُسَبِّحْ بَيْنَهُمَا شَيْئًا » (مسلم 1218).',
      en: '"He came to Muzdalifa and prayed Maghrib and \'Ishā\' there with one adhān and two iqāmas, praying nothing between them"; then he lay down until dawn and prayed Fajr as soon as dawn was clear (Muslim 1218).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-008',
    },
    points: 15,
    tags: ['hajj', 'muzdalifa'],
  },
  {
    id: 'hajj-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Pour combien de personnes un chameau ou une vache peut-il être sacrifié ?',
      ar: 'عن كم شخصا تُذبح البدنة أو البقرة؟',
      en: 'For how many people may a camel or a cow be sacrificed?',
    },
    options: [
      { id: 'a', text: { fr: 'Deux', ar: 'اثنين', en: 'Two' } },
      { id: 'b', text: { fr: 'Dix', ar: 'عشرة', en: 'Ten' } },
      { id: 'c', text: { fr: 'Sept', ar: 'سبعة', en: 'Seven' } },
      { id: 'd', text: { fr: 'Un seul', ar: 'واحد', en: 'One only' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Jābir : « Nous avons sacrifié avec le Messager d\'Allah ﷺ, l\'année d\'al-Ḥudaybiya, le chameau pour sept et la vache pour sept » (Muslim 1318).',
      ar: 'قال جابر: « نَحَرْنَا مَعَ رَسُولِ اللَّهِ ﷺ عَامَ الْحُدَيْبِيَةِ الْبَدَنَةَ عَنْ سَبْعَةٍ وَالْبَقَرَةَ عَنْ سَبْعَةٍ » (مسلم 1318).',
      en: 'Jābir: "We sacrificed with the Messenger of Allah ﷺ, in the year of al-Ḥudaybiya, the camel for seven and the cow for seven" (Muslim 1318).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-009',
    },
    points: 15,
    tags: ['hajj', 'hady', 'sacrifice'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'hajj-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Le pèlerin qui fait le Tamattu\' (la \'Umra, puis le Hajj la même saison) ne trouve pas de bête à sacrifier. Que doit-il faire ?',
      ar: 'المتمتع الذي لم يجد هديا، ماذا يفعل؟',
      en: 'The pilgrim performing Tamattu\' (\'Umra, then Hajj in the same season) cannot find an animal to sacrifice. What must he do?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien, il est dispensé', ar: 'لا شيء عليه', en: 'Nothing, he is exempt' } },
      { id: 'b', text: { fr: 'Donner la valeur de la bête en argent', ar: 'يتصدق بقيمة الهدي نقدا', en: 'Give the value of the animal in money' } },
      { id: 'c', text: { fr: 'Refaire sa \'Umra', ar: 'يعيد عمرته', en: 'Repeat his \'Umra' } },
      { id: 'd', text: { fr: 'Jeûner trois jours pendant le pèlerinage et sept une fois rentré chez lui', ar: 'يصوم ثلاثة أيام في الحج وسبعة إذا رجع', en: 'Fast three days during the pilgrimage and seven once back home' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Quiconque a joui d\'une vie normale après avoir fait l\'Umra en attendant le pèlerinage, doit faire un sacrifice qui lui soit facile. S\'il n\'a pas les moyens qu\'il jeûne trois jours pendant le pèlerinage et sept jours une fois rentré chez lui » [Al-Baqara : 196].',
      ar: '﴿ فَمَنْ تَمَتَّعَ بِالْعُمْرَةِ إِلَى الْحَجِّ فَمَا اسْتَيْسَرَ مِنَ الْهَدْيِ ۚ فَمَنْ لَمْ يَجِدْ فَصِيَامُ ثَلَاثَةِ أَيَّامٍ فِي الْحَجِّ وَسَبْعَةٍ إِذَا رَجَعْتُمْ ﴾ [البقرة: 196].',
      en: '"Whoever performs \'umrah [during the Hajj months] followed by Hajj [offers] what can be obtained with ease of sacrificial animals. And whoever cannot find [or afford such an animal] - then a fast of three days during Hajj and of seven when you have returned [home]" [Al-Baqara : 196].',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-011',
    },
    points: 20,
    tags: ['hajj', 'tamattu', 'types'],
  },
  {
    id: 'hajj-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'À al-Ḥudaybiya, empêchés d\'atteindre la Maison, que firent le Prophète ﷺ et ses Compagnons pour sortir de l\'Ihram ?',
      ar: 'لما أُحصر النبي ﷺ وأصحابه بالحديبية، كيف تحللوا من الإحرام؟',
      en: 'At al-Ḥudaybiya, prevented from reaching the House, what did the Prophet ﷺ and his Companions do to leave Ihram?',
    },
    options: [
      { id: 'a', text: { fr: 'Ils sacrifièrent leurs bêtes et se rasèrent là où ils étaient retenus', ar: 'نحروا هديهم وحلقوا حيث أُحصروا', en: 'They sacrificed their animals and shaved where they were held back' } },
      { id: 'b', text: { fr: 'Ils restèrent en Ihram jusqu\'à l\'année suivante', ar: 'بقوا محرمين إلى العام القابل', en: 'They remained in Ihram until the next year' } },
      { id: 'c', text: { fr: 'Ils firent le Tawaf autour de leur campement', ar: 'طافوا حول معسكرهم', en: 'They made Tawaf around their camp' } },
      { id: 'd', text: { fr: 'Ils jeûnèrent dix jours', ar: 'صاموا عشرة أيام', en: 'They fasted ten days' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le traité conclu, le Prophète ﷺ dit : « Levez-vous, sacrifiez, puis rasez-vous » ; sur le conseil d\'Umm Salama, il sortit, sacrifia et se fit raser, et tous l\'imitèrent (al-Bukhārī 2731). C\'est le verset : « Si vous en êtes empêchés, alors faites un sacrifice qui vous soit facile » [Al-Baqara : 196].',
      ar: 'قال النبي ﷺ لأصحابه: « قُومُوا فَانْحَرُوا، ثُمَّ احْلِقُوا » (البخاري 2731)، وهو قوله تعالى ﴿ فَإِنْ أُحْصِرْتُمْ فَمَا اسْتَيْسَرَ مِنَ الْهَدْيِ ﴾ [البقرة: 196].',
      en: 'Once the treaty was concluded, the Prophet ﷺ said: "Get up, sacrifice, then shave"; on Umm Salama\'s advice he went out, sacrificed and had his head shaved, and they all followed him (al-Bukhārī 2731). It is the verse: "But if you are prevented, then [offer] what can be obtained with ease of sacrificial animals" [Al-Baqara : 196].',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-013',
    },
    points: 20,
    tags: ['hajj', 'ihsar', 'hudaybiya'],
  },
  {
    id: 'hajj-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Que vaut une prière dans la mosquée du Prophète ﷺ à Médine ?',
      ar: 'ما فضل الصلاة في مسجد النبي ﷺ بالمدينة؟',
      en: 'What is a prayer in the Prophet\'s ﷺ mosque in Medina worth?',
    },
    options: [
      { id: 'a', text: { fr: 'Autant qu\'une \'Umra', ar: 'تعدل عمرة', en: 'As much as an \'Umra' } },
      { id: 'b', text: { fr: 'Elle vaut mieux que mille prières ailleurs, sauf la Mosquée sacrée', ar: 'خير من ألف صلاة فيما سواه إلا المسجد الحرام', en: 'It is better than a thousand prayers elsewhere, except the Sacred Mosque' } },
      { id: 'c', text: { fr: 'Elle remplace le Hajj', ar: 'تقوم مقام الحج', en: 'It replaces Hajj' } },
      { id: 'd', text: { fr: 'Elle vaut cent mille prières', ar: 'تعدل مائة ألف صلاة', en: 'It is worth a hundred thousand prayers' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Une prière dans ma mosquée que voici vaut mieux que mille prières ailleurs, sauf la Mosquée sacrée » (al-Bukhārī 1190). C\'est la prière à Qubā\' qui équivaut à une \'Umra (an-Nasā\'ī 699).',
      ar: 'قال النبي ﷺ: « صَلاَةٌ فِي مَسْجِدِي هَذَا خَيْرٌ مِنْ أَلْفِ صَلاَةٍ فِيمَا سِوَاهُ إِلاَّ الْمَسْجِدَ الْحَرَامَ » (البخاري 1190)، والصلاة في قباء كعمرة (النسائي 699).',
      en: '"A prayer in this mosque of mine is better than a thousand prayers elsewhere, except the Sacred Mosque" (al-Bukhārī 1190). It is prayer at Qubā\' that equals an \'Umra (an-Nasā\'ī 699).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-015',
    },
    points: 20,
    tags: ['hajj', 'medine', 'mosquee-du-prophete'],
  },
  {
    id: 'hajj-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Celui qui a l\'intention de sacrifier à l\'Aïd al-Aḍḥā : que doit-il éviter dès l\'apparition du croissant de Dhul-Ḥijja ?',
      ar: 'من أراد أن يضحي، ماذا يجتنب إذا رأى هلال ذي الحجة؟',
      en: 'Whoever intends to sacrifice at \'Eid al-Aḍḥā: what must he avoid once the crescent of Dhul-Ḥijja appears?',
    },
    options: [
      { id: 'a', text: { fr: 'De jeûner', ar: 'الصيام', en: 'Fasting' } },
      { id: 'b', text: { fr: 'De porter des vêtements neufs', ar: 'لبس الجديد', en: 'Wearing new clothes' } },
      { id: 'c', text: { fr: 'De couper ses cheveux et ses ongles', ar: 'الأخذ من شعره وأظفاره', en: 'Cutting his hair and nails' } },
      { id: 'd', text: { fr: 'De sortir de chez lui', ar: 'الخروج من بيته', en: 'Leaving his home' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quand vous voyez le croissant de Dhul-Ḥijja et que l\'un de vous veut sacrifier, qu\'il s\'abstienne de toucher à ses cheveux et à ses ongles » (Muslim 1977). On sacrifie après la prière de l\'Aïd (al-Bukhārī 5545).',
      ar: 'قال النبي ﷺ: « إِذَا رَأَيْتُمْ هِلاَلَ ذِي الْحِجَّةِ وَأَرَادَ أَحَدُكُمْ أَنْ يُضَحِّيَ فَلْيُمْسِكْ عَنْ شَعْرِهِ وَأَظْفَارِهِ » (مسلم 1977)، والذبح بعد صلاة العيد (البخاري 5545).',
      en: '"When you see the crescent of Dhul-Ḥijja and one of you wants to sacrifice, let him refrain from his hair and his nails" (Muslim 1977). The sacrifice comes after the \'Eid prayer (al-Bukhārī 5545).',
    },
    reference: {
      courseSlug: 'fiqh-hajj',
      lessonId: 'lesson-016',
    },
    points: 20,
    tags: ['hajj', 'dix-jours', 'udhiya'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizHajj: Quiz = {
  id: 'quiz-hajj-oumra',
  type: 'module',
  courseSlug: 'fiqh-hajj',
  title: {
    fr: 'Quiz : Le Pèlerinage (Hajj et \'Umra)',
    ar: 'اختبار: الحج والعمرة',
    en: 'Quiz: Pilgrimage (Hajj and \'Umra)',
  },
  description: {
    fr: 'Testez vos connaissances sur le Hajj et la \'Umra : Miqat et Ihram, piliers, Tawaf et Sa\'i, \'Arafa et Muzdalifa, sacrifice, compensations, visite de Médine et dix jours de Dhul-Ḥijja.',
    ar: 'اختبر معلوماتك عن الحج والعمرة: المواقيت والإحرام والأركان والطواف والسعي وعرفة والمزدلفة والهدي والفدية وزيارة المدينة وعشر ذي الحجة.',
    en: 'Test your knowledge of Hajj and \'Umra: Miqat and Ihram, pillars, Tawaf and Sa\'i, \'Arafa and Muzdalifa, sacrifice, compensations, the visit to Medina and the ten days of Dhul-Ḥijja.',
  },
  instructions: {
    fr: 'Chaque explication cite sa preuve : le Coran, un hadith authentique avec son numéro, ou Al-Muwaṭṭa\' de Mālik.',
    ar: 'كل شرح يذكر دليله: القرآن، أو حديثا صحيحا برقمه، أو موطأ مالك.',
    en: 'Each explanation gives its proof: the Quran, an authentic hadith with its number, or Mālik\'s Al-Muwaṭṭa\'.',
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

export default quizHajj;
