/**
 * Quiz Fiqh - Zakat (Aumône Légale)
 *
 * Ce quiz couvre le cours vérifié de la zakat (bases-fiqh-zakat, leçons 028 à 036).
 * Chaque explication cite sa preuve (Coran, hadith numéroté, Muwaṭṭa',
 * résolution de l'Académie internationale du fiqh islamique).
 *
 * Niveau : Débutant à Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'zakat-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Dans le hadith d\'Ibn \'Umar sur les piliers de l\'islam, à quelle place la zakat est-elle citée ?',
      ar: 'في حديث ابن عمر في أركان الإسلام، في أيّ موضع ذُكرت الزكاة؟',
      en: 'In the hadith of Ibn \'Umar on the pillars of Islam, in which position is zakat mentioned?',
    },
    options: [
      { id: 'a', text: { fr: 'En deuxième', ar: 'الثاني', en: 'Second' } },
      { id: 'b', text: { fr: 'En troisième', ar: 'الثالث', en: 'Third' } },
      { id: 'c', text: { fr: 'En quatrième', ar: 'الرابع', en: 'Fourth' } },
      { id: 'd', text: { fr: 'En cinquième', ar: 'الخامس', en: 'Fifth' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« L\'islam est bâti sur cinq : l\'attestation qu\'il n\'y a de divinité qu\'Allah et que Muhammad est le Messager d\'Allah, l\'accomplissement de la prière, l\'acquittement de la zakat, le pèlerinage et le jeûne de Ramadan » (Al-Bukhari 8, Muslim 16).',
      ar: '« بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ شَهَادَةِ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ » (البخاري 8، مسلم 16).',
      en: '"Islam is built on five: testifying that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, giving the zakat, the pilgrimage, and fasting Ramadan" (Al-Bukhari 8, Muslim 16).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '028-zakat-introduction',
    },
    points: 10,
    tags: ['fiqh', 'zakat', 'pillars'],
  },
  {
    id: 'zakat-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'À quoi le verset At-Tawba : 103 associe-t-il l\'aumône prélevée sur les biens ?',
      ar: 'بمَ قرنت آية التوبة (103) الصدقةَ المأخوذة من الأموال؟',
      en: 'What does the verse At-Tawba: 103 link the charity taken from wealth to?',
    },
    options: [
      { id: 'a', text: { fr: 'À un impôt de l\'État', ar: 'بضريبة الدولة', en: 'A state tax' } },
      { id: 'b', text: { fr: 'À la purification de ceux qui la donnent', ar: 'بتطهير من يؤدّيها', en: 'The purification of those who give it' } },
      { id: 'c', text: { fr: 'À un don laissé au choix', ar: 'بعطية اختيارية', en: 'A gift left to one\'s choice' } },
      { id: 'd', text: { fr: 'Au commerce', ar: 'بالتجارة', en: 'Trade' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Prélève de leurs biens une Sadaqa par laquelle tu les purifies et les bénis » (At-Tawba : 103). Abū Bakr l\'appelle aussi « le droit dû sur les biens » (Al-Bukhari 1400).',
      ar: '﴿ خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِمْ بِهَا ﴾ (التوبة: 103). وسمّاها أبو بكر: « فَإِنَّ الزَّكَاةَ حَقُّ الْمَالِ » (البخاري 1400).',
      en: '"Take, [O, Muhammad], from their wealth a charity by which you purify them and cause them increase" (At-Tawba: 103). Abu Bakr also calls it "the due on wealth" (Al-Bukhari 1400).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '028-zakat-introduction',
    },
    points: 10,
    tags: ['fiqh', 'zakat', 'definition'],
  },
  {
    id: 'zakat-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quelle part de l\'argent épargné donne-t-on en zakat ?',
      ar: 'ما مقدار الزكاة في المال المدّخر؟',
      en: 'What share of saved money is given as zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Un centième (1 %)', ar: 'جزء من مئة (1 %)', en: 'One hundredth (1%)' } },
      { id: 'b', text: { fr: 'Le quart du dixième (1/40, soit 2,5 %)', ar: 'ربع العشر (جزء من أربعين، 2,5 %)', en: 'A quarter of a tenth (1/40, i.e. 2.5%)' } },
      { id: 'c', text: { fr: 'La moitié du dixième (5 %)', ar: 'نصف العشر (5 %)', en: 'Half a tenth (5%)' } },
      { id: 'd', text: { fr: 'Le dixième (10 %)', ar: 'العشر (10 %)', en: 'A tenth (10%)' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Dans l\'argent, le quart du dixième » (Al-Bukhari 1454), c\'est-à-dire un quarantième. Pour 10 000 € possédés depuis un an et au-dessus du nisab : 10 000 ÷ 40 = 250 €. Les billets suivent les règles de l\'or et de l\'argent (Académie du fiqh, résolution n° 21).',
      ar: '« وَفِي الرِّقَةِ رُبْعُ الْعُشْرِ » (البخاري 1454)، أي جزء من أربعين. فمن عنده 10000 يورو منذ حول وهي فوق النصاب: 10000 ÷ 40 = 250 يورو. والأوراق النقدية لها أحكام الذهب والفضة (مجمع الفقه الإسلامي الدولي، القرار رقم 21).',
      en: '"On silver, a quarter of a tenth" (Al-Bukhari 1454), that is one fortieth. For 10,000 € owned for a year and above the nisab: 10,000 ÷ 40 = 250 €. Banknotes follow the rules of gold and silver (Fiqh Academy, resolution no. 21).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '030-zakat-monnaies',
    },
    points: 10,
    tags: ['fiqh', 'zakat', 'percentage'],
  },
  {
    id: 'zakat-q004',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'La zakat de l\'argent n\'est due que s\'il atteint le nisab et qu\'une année s\'est écoulée sur lui.',
      ar: 'لا تجب الزكاة في المال إلا إذا بلغ النصاب وحال عليه الحول.',
      en: 'Zakat on money is only due if it reaches the nisab and a year has passed over it.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: '« Pas de sadaqa en dessous de cinq awāq » (Al-Bukhari 1447) ; Ibn \'Umar : « Aucune zakat n\'est due sur un bien avant qu\'une année ne se soit écoulée sur lui » (Al-Muwaṭṭa\' 17, 6). Les récoltes, elles, paient le jour de la récolte : « et acquittez-en les droits le jour de la récolte » (Al-An\'am : 141).',
      ar: '« وَلَيْسَ فِيمَا دُونَ خَمْسِ أَوَاقٍ صَدَقَةٌ » (البخاري 1447)؛ وقال ابن عمر: « لاَ تَجِبُ فِي مَالٍ زَكَاةٌ حَتَّى يَحُولَ عَلَيْهِ الْحَوْلُ » (الموطأ 17، 6). أما الزروع فتُزكّى يوم حصادها: ﴿ وَآتُوا حَقَّهُ يَوْمَ حَصَادِهِ ﴾ (الأنعام: 141).',
      en: '"There is no sadaqa below five awaq" (Al-Bukhari 1447); Ibn \'Umar: "Zakat does not have to be paid on property until a year has elapsed over it" (Al-Muwatta\' 17, 6). Crops, however, pay on the day of harvest: "give its due [zakah] on the day of its harvest" (Al-An\'am: 141).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '029-zakat-conditions',
    },
    points: 10,
    tags: ['fiqh', 'zakat', 'conditions'],
  },
  {
    id: 'zakat-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Combien de catégories de bénéficiaires de la zakat le Coran nomme-t-il ?',
      ar: 'كم صنفًا من مصارف الزكاة ذكر القرآن؟',
      en: 'How many categories of zakat recipients does the Qur\'an name?',
    },
    options: [
      { id: 'a', text: { fr: '4 catégories', ar: '4 أصناف', en: '4 categories' } },
      { id: 'b', text: { fr: '6 catégories', ar: '6 أصناف', en: '6 categories' } },
      { id: 'c', text: { fr: '8 catégories', ar: '8 أصناف', en: '8 categories' } },
      { id: 'd', text: { fr: '10 catégories', ar: '10 أصناف', en: '10 categories' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Les Sadaqâts ne sont destinés que pour les pauvres, les indigents, ceux qui y travaillent, ceux dont les cœurs sont à gagner (à l\'Islam), l\'affranchissement des jougs, ceux qui sont lourdement endettés, dans le sentier d\'Allah, et pour le voyageur (en détresse) » (At-Tawba : 60).',
      ar: '﴿ إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ ﴾ (التوبة: 60).',
      en: '"Zakah expenditures are only for the poor and for the needy and for those employed to collect [zakah] and for bringing hearts together [for Islam] and for freeing captives [or slaves] and for those in debt and for the cause of Allah and for the [stranded] traveler" (At-Tawba: 60).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '035-zakat-beneficiaires',
    },
    points: 10,
    tags: ['fiqh', 'zakat', 'beneficiaries'],
  },

  // --- Questions Moyennes (6) ---
  {
    id: 'zakat-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quel est le nisab de l\'or selon Mālik ?',
      ar: 'ما نصاب الذهب عند مالك؟',
      en: 'What is the nisab of gold according to Malik?',
    },
    options: [
      { id: 'a', text: { fr: 'Vingt dinars', ar: 'عشرون دينارًا', en: 'Twenty dinars' } },
      { id: 'b', text: { fr: 'Dix dinars', ar: 'عشرة دنانير', en: 'Ten dinars' } },
      { id: 'c', text: { fr: 'Quarante dinars', ar: 'أربعون دينارًا', en: 'Forty dinars' } },
      { id: 'd', text: { fr: 'Cent dinars', ar: 'مئة دينار', en: 'One hundred dinars' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik : « La Sunna sur laquelle il n\'y a pas de divergence chez nous : la zakat est due sur vingt dinars comme elle est due sur deux cents dirhams » (Al-Muwaṭṭa\' 17, 7). Le cours ne donne pas d\'équivalent en grammes ni en euros : pour la valeur du nisab aujourd\'hui, demandez à une personne de science.',
      ar: 'قال مالك: « السُّنَّةُ الَّتِي لاَ اخْتِلاَفَ فِيهَا عِنْدَنَا أَنَّ الزَّكَاةَ تَجِبُ فِي عِشْرِينَ دِينَارًا عَيْنًا كَمَا تَجِبُ فِي مِائَتَىْ دِرْهَمٍ » (الموطأ 17، 7). ولا يذكر الدرس ما يقابلها بالغرامات ولا باليورو: لمعرفة قيمة النصاب اليوم اسأل أهل العلم.',
      en: 'Malik: "The agreed sunna with us is that zakat has to be paid on twenty dinars, in the same way as it has to be paid on two hundred dirhams" (Al-Muwatta\' 17, 7). The course gives no equivalent in grams or euros: for the value of the nisab today, ask a person of knowledge.',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '030-zakat-monnaies',
    },
    points: 15,
    tags: ['fiqh', 'zakat', 'nisab', 'gold'],
  },
  {
    id: 'zakat-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Comment le Prophète ﷺ décrit-il le vrai pauvre (al-miskīn) ?',
      ar: 'كيف وصف النبي ﷺ المسكين حقًّا؟',
      en: 'How does the Prophet ﷺ describe the truly poor person (al-miskin)?',
    },
    options: [
      { id: 'a', text: { fr: 'Celui qui ne trouve pas de quoi se suffire, qu\'on ne remarque pas et qui ne demande pas', ar: 'الذي لا يجد غنى يغنيه، ولا يُفطن له، ولا يسأل الناس', en: 'The one who does not find enough to suffice him, who is not noticed and who does not ask' } },
      { id: 'b', text: { fr: 'Celui qui fait le tour des gens et repart avec une bouchée ou deux', ar: 'الذي يطوف على الناس فتردّه اللقمة واللقمتان', en: 'The one who goes round to people and leaves with a mouthful or two' } },
      { id: 'c', text: { fr: 'Celui qui n\'a pas de travail, même s\'il est riche', ar: 'من لا عمل له ولو كان غنيًّا', en: 'The one who has no job, even if he is rich' } },
      { id: 'd', text: { fr: 'Celui qui voyage loin de chez lui', ar: 'من سافر بعيدًا عن بلده', en: 'The one who travels far from home' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Le pauvre n\'est pas celui qui fait le tour des gens et que renvoient une bouchée ou deux, une datte ou deux ; le pauvre est celui qui ne trouve pas de quoi se suffire, dont on ne s\'aperçoit pas pour lui faire l\'aumône, et qui ne se lève pas pour demander aux gens » (Al-Bukhari 1479, Muslim 1039).',
      ar: '« لَيْسَ الْمِسْكِينُ الَّذِي يَطُوفُ عَلَى النَّاسِ تَرُدُّهُ اللُّقْمَةُ وَاللُّقْمَتَانِ وَالتَّمْرَةُ وَالتَّمْرَتَانِ، وَلَكِنِ الْمِسْكِينُ الَّذِي لاَ يَجِدُ غِنًى يُغْنِيهِ، وَلاَ يُفْطَنُ بِهِ فَيُتَصَدَّقُ عَلَيْهِ، وَلاَ يَقُومُ فَيَسْأَلُ النَّاسَ » (البخاري 1479، مسلم 1039).',
      en: '"The poor person is not the one who goes round to people and is turned away with a mouthful or two, a date or two; the poor person is the one who does not find enough to suffice him, who is not noticed so that charity is given to him, and who does not stand up to ask people" (Al-Bukhari 1479, Muslim 1039).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '035-zakat-beneficiaires',
    },
    points: 15,
    tags: ['fiqh', 'zakat', 'miskin'],
  },
  {
    id: 'zakat-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que disait Mālik de la zakat sur les bijoux en or ?',
      ar: 'ماذا قال مالك في زكاة حلي الذهب؟',
      en: 'What did Malik say about zakat on gold jewellery?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle est due chaque année sur tous les bijoux', ar: 'تجب كل عام في كل الحلي', en: 'It is due every year on all jewellery' } },
      { id: 'b', text: { fr: 'Pas de zakat sur les bijoux qu\'on porte ; elle est due sur ceux qu\'on garde sans les porter', ar: 'لا زكاة في الحلي الملبوس، وتجب فيما يُمسك لغير اللبس', en: 'No zakat on jewellery that is worn; it is due on jewellery kept without being worn' } },
      { id: 'c', text: { fr: 'Seulement sur les bijoux neufs', ar: 'في الحلي الجديد فقط', en: 'Only on new jewellery' } },
      { id: 'd', text: { fr: 'Seulement sur les bijoux cassés', ar: 'في الحلي المكسور فقط', en: 'Only on broken jewellery' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ā\'isha avait la garde des filles orphelines de son frère, qui avaient des bijoux, et n\'en prélevait pas la zakat (Al-Muwaṭṭa\' 17, 10). Mālik : « La zakat n\'est due sur les bijoux que si on les garde pour autre chose que les porter » ; et les bijoux cassés qu\'on veut réparer pour les porter ne doivent pas de zakat (Al-Muwaṭṭa\' 17, 11).',
      ar: '« كَانَتْ تَلِي بَنَاتِ أَخِيهَا يَتَامَى فِي حَجْرِهَا لَهُنَّ الْحَلْىُ فَلاَ تُخْرِجُ مِنْ حُلِيِّهِنَّ الزَّكَاةَ » (الموطأ 17، 10). وقال مالك: « وَإِنَّمَا تَكُونُ فِيهِ الزَّكَاةُ إِذَا كَانَ إِنَّمَا يُمْسِكُهُ لِغَيْرِ اللُّبْسِ »، والحلي المكسور يُراد إصلاحه ولبسه لا زكاة فيه (الموطأ 17، 11).',
      en: 'A\'isha looked after the orphaned daughters of her brother, who had jewellery, and did not take zakat from it (Al-Muwatta\' 17, 10). Malik: "Zakat is paid only when jewellery is kept for purposes other than wearing"; and broken jewellery that one intends to mend to wear owes no zakat (Al-Muwatta\' 17, 11).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '030-zakat-monnaies',
    },
    points: 15,
    tags: ['fiqh', 'zakat', 'jewelry'],
  },
  {
    id: 'zakat-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Pour qui le chef de famille paie-t-il la zakat al-Fitr, selon Mālik ?',
      ar: 'عمّن يُخرج ربُّ الأسرة زكاة الفطر عند مالك؟',
      en: 'For whom does the head of the family pay zakat al-Fitr, according to Malik?',
    },
    options: [
      { id: 'a', text: { fr: 'Pour lui seul', ar: 'عن نفسه فقط', en: 'For himself only' } },
      { id: 'b', text: { fr: 'Pour toute personne dont il doit assurer l\'entretien, petits compris', ar: 'عن كل من تلزمه نفقته، ومنهم الصغار', en: 'For every person he must support, children included' } },
      { id: 'c', text: { fr: 'Seulement pour les adultes de la maison', ar: 'عن البالغين من أهل البيت فقط', en: 'Only for the adults of the household' } },
      { id: 'd', text: { fr: 'Pour ses voisins pauvres', ar: 'عن جيرانه الفقراء', en: 'For his poor neighbours' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : on la paie pour toute personne dont on garantit l\'entretien et qu\'on est tenu d\'entretenir (Al-Muwaṭṭa\' 17, 48). Elle est prescrite « pour l\'esclave et le libre, l\'homme et la femme, le petit et le grand parmi les musulmans » (Al-Bukhari 1503).',
      ar: 'قال مالك: « أَنَّ الرَّجُلَ يُؤَدِّي ذَلِكَ عَنْ كُلِّ مَنْ يَضْمَنُ نَفَقَتَهُ وَلاَ بُدَّ لَهُ مِنْ أَنْ يُنْفِقَ عَلَيْهِ » (الموطأ 17، 48). وهي مفروضة « عَلَى الْعَبْدِ وَالْحُرِّ، وَالذَّكَرِ وَالأُنْثَى، وَالصَّغِيرِ وَالْكَبِيرِ مِنَ الْمُسْلِمِينَ » (البخاري 1503).',
      en: 'Malik: "a man has to pay for every person that he is responsible for supporting and whom he must support" (Al-Muwatta\' 17, 48). It is prescribed "for the slave and the free, the male and the female, the young and the old among the Muslims" (Al-Bukhari 1503).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '034-zakat-fitr',
    },
    points: 15,
    tags: ['fiqh', 'zakat', 'zakat-al-fitr', 'family'],
  },
  {
    id: 'zakat-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelle part d\'une récolte arrosée par la pluie donne-t-on en zakat ?',
      ar: 'ما مقدار الزكاة في زرع يُسقى بالمطر؟',
      en: 'What share of a rain-fed harvest is given as zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Le quart du dixième (2,5 %)', ar: 'ربع العشر (2,5 %)', en: 'A quarter of a tenth (2.5%)' } },
      { id: 'b', text: { fr: 'La moitié du dixième (5 %)', ar: 'نصف العشر (5 %)', en: 'Half a tenth (5%)' } },
      { id: 'c', text: { fr: 'Le dixième (10 %)', ar: 'العشر (10 %)', en: 'A tenth (10%)' } },
      { id: 'd', text: { fr: 'Le cinquième (20 %)', ar: 'الخمس (20 %)', en: 'A fifth (20%)' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Sur ce qu\'arrosent le ciel et les sources, ou ce qui boit par ses racines, le dixième ; sur ce qui est arrosé à l\'aide d\'animaux porteurs d\'eau, la moitié du dixième » (Al-Bukhari 1483). Pas de zakat en dessous de cinq awsuq (Al-Bukhari 1459).',
      ar: '« فِيمَا سَقَتِ السَّمَاءُ وَالْعُيُونُ أَوْ كَانَ عَثَرِيًّا الْعُشْرُ، وَمَا سُقِيَ بِالنَّضْحِ نِصْفُ الْعُشْرِ » (البخاري 1483). ولا صدقة فيما دون خمسة أوسق (البخاري 1459).',
      en: '"On what is watered by the sky and springs, or drinks through its roots, a tenth; on what is watered with the help of water-drawing animals, half a tenth" (Al-Bukhari 1483). No zakat below five awsuq (Al-Bukhari 1459).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '033-zakat-agricole',
    },
    points: 15,
    tags: ['fiqh', 'zakat', 'crops'],
  },
  {
    id: 'zakat-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que couvre la part « dans le sentier d\'Allah » (في سبيل الله) selon l\'Académie internationale du fiqh islamique ?',
      ar: 'ما الذي يشمله سهم « في سبيل الله » عند مجمع الفقه الإسلامي الدولي؟',
      en: 'What does the share "in the way of Allah" (في سبيل الله) cover according to the International Islamic Fiqh Academy?',
    },
    options: [
      { id: 'a', text: { fr: 'Ceux qui combattent dans le sentier d\'Allah, ceux qui défendent leur pays et les besoins légitimes de la guerre', ar: 'المجاهدون في سبيل الله والمدافعون عن بلادهم ومصالح الحرب المشروعة', en: 'Those who fight in the way of Allah, those who defend their country and the legitimate needs of war' } },
      { id: 'b', text: { fr: 'Tout type de bonne œuvre', ar: 'كل أنواع البرّ', en: 'Any kind of good deed' } },
      { id: 'c', text: { fr: 'La construction de maisons', ar: 'بناء المساكن', en: 'Building houses' } },
      { id: 'd', text: { fr: 'Les voyages personnels', ar: 'الأسفار الشخصية', en: 'Personal travel' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Résolution n° 165 (18ᵉ session, Putrajaya, 2007) : la part « dans le sentier d\'Allah » couvre ceux qui combattent dans le sentier d\'Allah, ceux qui défendent leur pays, et les besoins légitimes de la guerre.',
      ar: 'القرار رقم 165 (الدورة الثامنة عشرة، بوتراجايا، 2007م): يشمل سهم في سبيل الله المجاهدين في سبيل الله والمدافعين عن بلادهم ومصالح الحرب المختلفة المشروعة.',
      en: 'Resolution no. 165 (18th session, Putrajaya, 2007): the share "in the way of Allah" covers those who fight in the way of Allah, those who defend their country, and the legitimate needs of war.',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '035-zakat-beneficiaires',
    },
    points: 15,
    tags: ['fiqh', 'zakat', 'sabilillah'],
  },

  // --- Questions Difficiles (4) ---
  {
    id: 'zakat-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Comment l\'épicier qui achète et vend toute l\'année paie-t-il sa zakat, selon Mālik ?',
      ar: 'كيف يزكّي البقّال الذي يبيع ويشتري طول العام عند مالك؟',
      en: 'How does a grocer who buys and sells all year pay his zakat, according to Malik?',
    },
    options: [
      { id: 'a', text: { fr: 'Il se fixe un mois, évalue ses marchandises, compte son argent et paie le quart du dixième si le tout atteint le nisab', ar: 'يجعل لنفسه شهرًا يقوّم فيه عروضه ويحصي نقده، فيزكّي ربع العشر إن بلغ ذلك النصاب', en: 'He fixes a month, values his goods, counts his money and pays a quarter of a tenth if the total reaches the nisab' } },
      { id: 'b', text: { fr: 'Il ne paie jamais de zakat sur ses marchandises', ar: 'لا يزكّي سلعه أبدًا', en: 'He never pays zakat on his goods' } },
      { id: 'c', text: { fr: 'Il paie seulement sur son bénéfice', ar: 'يزكّي الربح فقط', en: 'He pays only on his profit' } },
      { id: 'd', text: { fr: 'Il paie le dixième, comme pour les récoltes', ar: 'يُخرج العشر كالزروع', en: 'He pays a tenth, as for crops' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik : « Il se fixe un mois dans l\'année où il évalue les marchandises qu\'il a pour le commerce et compte l\'argent qu\'il a en main ; si le tout atteint le nisab, il en paie la zakat » (Al-Muwaṭṭa\' 17, 19). Le taux est celui de l\'argent : le quart du dixième (Al-Bukhari 1454).',
      ar: 'قال مالك: « فَإِنَّهُ يَجْعَلُ لَهُ شَهْرًا مِنَ السَّنَةِ يُقَوِّمُ فِيهِ مَا كَانَ عِنْدَهُ مِنْ عَرْضٍ لِلتِّجَارَةِ وَيُحْصِي فِيهِ مَا كَانَ عِنْدَهُ مِنْ نَقْدٍ أَوْ عَيْنٍ فَإِذَا بَلَغَ ذَلِكَ كُلُّهُ مَا تَجِبُ فِيهِ الزَّكَاةُ فَإِنَّهُ يُزَكِّيهِ » (الموطأ 17، 19). والمقدار ربع العشر (البخاري 1454).',
      en: 'Malik: "He fixes a month in the year in which he values the goods he has for trade and counts the money he has in hand; if all of it reaches the nisab, he pays zakat on it" (Al-Muwatta\' 17, 19). The rate is that of money: a quarter of a tenth (Al-Bukhari 1454).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '031-zakat-commerce',
    },
    points: 20,
    tags: ['fiqh', 'zakat', 'trade'],
  },
  {
    id: 'zakat-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Un prêt est remboursé au prêteur après trois ans. Combien de zakats doit-il sur cette somme, selon Mālik ?',
      ar: 'رُدّ قرض إلى صاحبه بعد ثلاث سنين. كم زكاةً عليه فيه عند مالك؟',
      en: 'A loan is repaid to the lender after three years. How many zakats does he owe on that sum, according to Malik?',
    },
    options: [
      { id: 'a', text: { fr: 'Trois, une par année', ar: 'ثلاث زكوات، لكل سنة زكاة', en: 'Three, one per year' } },
      { id: 'b', text: { fr: 'Une seule, quand il la reçoit', ar: 'زكاة واحدة إذا قبضه', en: 'A single one, when he receives it' } },
      { id: 'c', text: { fr: 'Aucune', ar: 'لا شيء', en: 'None' } },
      { id: 'd', text: { fr: 'Deux', ar: 'زكاتان', en: 'Two' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : « La règle sur laquelle il n\'y a pas de divergence chez nous, pour la créance : son propriétaire ne la zakate pas avant de l\'avoir reçue ; même si elle est restée plusieurs années chez le débiteur, il ne doit, quand il la reçoit, qu\'une seule zakat » (Al-Muwaṭṭa\' 17, 18).',
      ar: 'قال مالك: « الأَمْرُ الَّذِي لاَ اخْتِلاَفَ فِيهِ عِنْدَنَا فِي الدَّيْنِ أَنَّ صَاحِبَهُ لاَ يُزَكِّيهِ حَتَّى يَقْبِضَهُ وَإِنْ أَقَامَ عِنْدَ الَّذِي هُوَ عَلَيْهِ سِنِينَ ذَوَاتِ عَدَدٍ ثُمَّ قَبَضَهُ صَاحِبُهُ لَمْ تَجِبْ عَلَيْهِ إِلاَّ زَكَاةٌ وَاحِدَةٌ » (الموطأ 17، 18).',
      en: 'Malik: "The position that we are agreed upon concerning a debt is that the lender of it does not pay zakat on it until he gets it back. Even if it stays with the borrower for a number of years before the lender collects it, the lender only has to pay zakat on it once" (Al-Muwatta\' 17, 18).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '029-zakat-conditions',
    },
    points: 20,
    tags: ['fiqh', 'zakat', 'debt'],
  },
  {
    id: 'zakat-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Trois voisins ont chacun 40 brebis. Ils réunissent leurs troupeaux à l\'arrivée du collecteur pour ne devoir qu\'une brebis à eux trois. Qu\'en est-il ?',
      ar: 'لكل واحد من ثلاثة جيران أربعون شاة، فجمعوها عند مجيء المصدّق لتكون عليهم شاة واحدة. ما حكم ذلك؟',
      en: 'Three neighbours each have 40 ewes. They gather their flocks when the collector arrives so as to owe only one ewe between them. What is the ruling?',
    },
    options: [
      { id: 'a', text: { fr: 'C\'est permis : une brebis suffit', ar: 'جائز: تكفيهم شاة واحدة', en: 'It is allowed: one ewe is enough' } },
      { id: 'b', text: { fr: 'C\'est permis s\'ils ont le même berger', ar: 'جائز إن كان راعيهم واحدًا', en: 'It is allowed if they have the same shepherd' } },
      { id: 'c', text: { fr: 'C\'est interdit : on ne réunit pas ce qui est séparé par crainte de la zakat', ar: 'ممنوع: لا يُجمع بين متفرق خشية الصدقة', en: 'It is forbidden: separate animals are not gathered for fear of the zakat' } },
      { id: 'd', text: { fr: 'Ils ne doivent rien', ar: 'لا شيء عليهم', en: 'They owe nothing' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« On ne réunit pas ce qui est séparé, et l\'on ne sépare pas ce qui est réuni, par crainte de la zakat » (Al-Bukhari 1450). Mālik cite ce cas même : chacun devait une brebis, ils réunissent leurs troupeaux pour n\'en devoir qu\'une, et c\'est interdit (Al-Muwaṭṭa\', livre de la zakat ; Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 318).',
      ar: '« وَلاَ يُجْمَعُ بَيْنَ مُتَفَرِّقٍ، وَلاَ يُفَرَّقُ بَيْنَ مُجْتَمِعٍ، خَشْيَةَ الصَّدَقَةِ » (البخاري 1450). وذكر مالك هذه الصورة نفسها: على كل واحد منهم شاة، فيجمعونها لتكون عليهم شاة واحدة، فنُهوا عن ذلك (الموطأ، كتاب الزكاة؛ الكافي لابن عبد البر 1/318).',
      en: '"Separate animals are not gathered together, and animals gathered together are not separated, for fear of the zakat" (Al-Bukhari 1450). Malik mentions this very case: each owed one ewe, they gather their flocks so as to owe only one, and this is forbidden (Al-Muwatta\', Book of Zakat; Ibn \'Abd al-Barr, al-Kafi, vol. 1, p. 318).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '032-zakat-betail',
    },
    points: 20,
    tags: ['fiqh', 'zakat', 'livestock', 'khulta'],
  },
  {
    id: 'zakat-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Que disent les textes de celui qui refuse de payer la zakat ?',
      ar: 'ماذا تقول النصوص فيمن منع الزكاة؟',
      en: 'What do the texts say about someone who refuses to pay zakat?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Bakr combattit ceux qui la refusaient, et les textes promettent un châtiment sévère à celui qui ne la paie pas', ar: 'قاتل أبو بكر مانعيها، وتتوعّد النصوص مانعها بعذاب شديد', en: 'Abu Bakr fought those who refused it, and the texts promise a severe punishment to whoever does not pay it' } },
      { id: 'b', text: { fr: 'C\'est une faute légère', ar: 'ذنب يسير', en: 'It is a minor fault' } },
      { id: 'c', text: { fr: 'Rien de particulier', ar: 'لا شيء', en: 'Nothing in particular' } },
      { id: 'd', text: { fr: 'Seulement une amende', ar: 'غرامة فقط', en: 'Only a fine' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Abū Bakr : « Par Allah ! Je combattrai quiconque sépare la prière de la zakat, car la zakat est le droit dû sur les biens » (Al-Bukhari 1400). Mālik : quiconque refuse une des obligations d\'Allah, et que les musulmans ne peuvent la lui prendre, ils ont le devoir de le combattre jusqu\'à la lui prendre (Al-Muwaṭṭa\' 17, 29). Et le possesseur d\'or ou d\'argent qui n\'en acquitte pas le droit est menacé de plaques de feu le Jour de la Résurrection (Muslim 987).',
      ar: 'قال أبو بكر: « وَاللَّهِ لأُقَاتِلَنَّ مَنْ فَرَّقَ بَيْنَ الصَّلاَةِ وَالزَّكَاةِ، فَإِنَّ الزَّكَاةَ حَقُّ الْمَالِ » (البخاري 1400). وقال مالك: « الأَمْرُ عِنْدَنَا أَنَّ كُلَّ مَنْ مَنَعَ فَرِيضَةً مِنْ فَرَائِضِ اللَّهِ عَزَّ وَجَلَّ فَلَمْ يَسْتَطِعِ الْمُسْلِمُونَ أَخْذَهَا كَانَ حَقًّا عَلَيْهِمْ جِهَادُهُ حَتَّى يَأْخُذُوهَا مِنْهُ » (الموطأ 17، 29). وصاحب الذهب والفضة الذي لا يؤدي حقها تُصفَّح له يوم القيامة صفائح من نار (مسلم 987).',
      en: 'Abu Bakr: "By Allah! I will fight whoever separates the prayer from the zakat, for the zakat is the due on wealth" (Al-Bukhari 1400). Malik: "if anyone refuses to honour one of the obligatory demands of Allah, and the muslims are unable to get it, then they have the right to fight him until they get it from him" (Al-Muwatta\' 17, 29). And the owner of gold or silver who does not pay its due is threatened with plates of fire on the Day of Resurrection (Muslim 987).',
    },
    reference: {
      courseSlug: 'bases-fiqh-zakat',
      lessonId: '028-zakat-introduction',
    },
    points: 20,
    tags: ['fiqh', 'zakat', 'hukm'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizZakat: Quiz = {
  id: 'quiz-fiqh-zakat',
  type: 'module',
  courseSlug: 'bases-fiqh-zakat',
  title: {
    fr: 'Quiz : La Zakat (Aumône Légale)',
    ar: 'اختبار: الزكاة',
    en: 'Quiz: Zakat (Obligatory Charity)',
  },
  description: {
    fr: 'Testez vos connaissances sur les règles de la zakat : conditions, nisab, biens concernés, bénéficiaires.',
    ar: 'اختبر معلوماتك عن أحكام الزكاة: الشروط، النصاب، الأموال الزكوية، المستحقون.',
    en: 'Test your knowledge of zakat rules: conditions, nisab, zakatable wealth, recipients.',
  },
  instructions: {
    fr: 'Chaque réponse est expliquée avec sa preuve, tirée du cours.',
    ar: 'كل جواب مشروح بدليله من الدرس.',
    en: 'Each answer is explained with its proof, taken from the course.',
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
  updatedAt: '2026-12-07',
};

export default quizZakat;
