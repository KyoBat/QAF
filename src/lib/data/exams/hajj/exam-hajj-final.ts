/**
 * Examen Final - Fiqh du Hajj (Pèlerinage)
 *
 * Relu le 8 décembre 2026 sur le cours vérifié (fiqh-hajj, 16 leçons) : mêmes
 * 32 identifiants, catégories, niveaux et points ; chaque explication cite sa
 * preuve (Coran, hadith authentique numéroté, Al-Muwaṭṭa' de Mālik). Retirés :
 * les positions d'écoles sans source, l'année de l'obligation, les distances,
 * l'expiation des rapports avant la désacralisation (non sourcée).
 *
 * Revu le 12 décembre 2026 sur la version malikite sourcée du cours : explications
 * accordées à la Risāla, à la Mudawwana, à al-Kāfī, à al-Muntaqā, à at-Talqīn et à
 * adh-Dhakhīra, aux pages citées par les leçons. Positions du cours : l'ifrād est le
 * meilleur mode, puis le qirān ; quatre piliers (iḥrām, station à 'Arafa avec une
 * partie de la nuit, ṭawāf al-ifāḍa, sa'y) ; ṭawāf d'arrivée obligatoire pour le
 * mufrid et le qārin (un sang s'il est délaissé exprès) ; talbiya cessée au zawāl
 * du jour de 'Arafa ; pèlerin non jeûneur à 'Arafa ; descente à Muzdalifa obligatoire,
 * la nuit étant une sunna confirmée ; rasage avant la lapidation : fidya ; ṭawāf
 * d'adieu recommandé, sans sang, tombant pour la femme en règles ; pas de Hajj pour
 * un vivant incapable ; Hajj pour autrui avant le sien : valable mais déconseillé ;
 * 'Umra sunna confirmée une fois, pas répétée dans l'année ; femme sans maḥram pour
 * l'obligation. hajj-cond-002 passe du niveau facile au niveau moyen. Retirés :
 * an-Nasā'ī 3016 (« الحج عرفة »), Abū Dāwūd 1811 (Shubruma), at-Tirmidhī 1423,
 * Muslim 1232, al-Bukhārī 1852, « Al-Muwaṭṭa', livre du Hajj » sans numéro.
 * - Définition et statut
 * - Conditions et types (Ifrād, Qirān, Tamattu')
 * - Miqāt et Iḥrām
 * - Rites du Hajj
 * - 'Umra
 * - Interdits et compensations
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Questions - Définition et Statut
// ============================================

const definitionQuestions: ExamQuestion[] = [
  {
    id: 'hajj-def-001',
    question: {
      fr: 'Qu\'est-ce que le Hajj ?',
      ar: 'ما الحج؟',
      en: 'What is Hajj?',
    },
    options: [
      { id: 'a', text: { fr: 'Le pèlerinage à la Maison d\'Allah, à La Mecque, avec des rites précis à des moments précis', ar: 'قصد بيت الله الحرام بمكة لأداء مناسك مخصوصة في وقت مخصوص', en: 'The pilgrimage to the House of Allah in Mecca, with specific rites at specific times' } },
      { id: 'b', text: { fr: 'Une visite libre de Médine', ar: 'زيارة حرة للمدينة', en: 'A free visit to Medina' } },
      { id: 'c', text: { fr: 'Une prière collective du vendredi', ar: 'صلاة الجمعة', en: 'The Friday congregational prayer' } },
      { id: 'd', text: { fr: 'Un jeûne de dix jours', ar: 'صيام عشرة أيام', en: 'A ten-day fast' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et c\'est un devoir envers Allah pour les gens qui ont les moyens, d\'aller faire le pèlerinage de la Maison » [Al \'Imran : 97]. Al-Bājī : dans la langue des Arabes, le ḥajj est l\'intention de se rendre quelque part ; la Loi l\'a réservé à « une intention précise, vers un lieu précis, à un moment précis, selon des conditions précises » (al-Bājī, al-Muntaqā, t. 2, p. 268). Ses rites se prennent du Prophète ﷺ : « Prenez de moi vos rites » (Muslim 1297).',
      ar: '﴿ وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا ﴾ [آل عمران: 97]. قال الباجي: والحج في كلام العرب القصد، إلا أن الشرع قد ورد بتخصيص هذه اللفظة واستعمالها في قصد مخصوص إلى موضع مخصوص في وقت مخصوص على شرائط مخصوصة (الباجي، المنتقى، ج 2 ص 268). والمناسك تؤخذ عن النبي ﷺ: « لِتَأْخُذُوا مَنَاسِكَكُمْ » (مسلم 1297).',
      en: '"And [due] to Allah from the people is a pilgrimage to the House - for whoever is able to find thereto a way" [Al \'Imran : 97]. Al-Bājī: in the language of the Arabs, ḥajj means heading for a destination; the Law reserved the word for "a specific journey, to a specific place, at a specific time, under specific conditions" (al-Bājī, al-Muntaqā, vol. 2, p. 268). Its rites are taken from the Prophet ﷺ: "Take your rites from me" (Muslim 1297).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'definition',
  },
  {
    id: 'hajj-def-002',
    question: {
      fr: 'Quel est le statut du Hajj ?',
      ar: 'ما حكم الحج؟',
      en: 'What is the status of Hajj?',
    },
    options: [
      { id: 'a', text: { fr: 'Recommandé seulement', ar: 'مستحب فقط', en: 'Only recommended' } },
      { id: 'b', text: { fr: 'Obligatoire chaque année', ar: 'واجب كل عام', en: 'Obligatory every year' } },
      { id: 'c', text: { fr: 'Un pilier de l\'Islam, dû une seule fois dans la vie par qui en a les moyens', ar: 'ركن من أركان الإسلام، يجب مرة في العمر على المستطيع', en: 'A pillar of Islam, due once in a lifetime by whoever is able' } },
      { id: 'd', text: { fr: 'Réservé aux habitants de La Mecque', ar: 'خاص بأهل مكة', en: 'Reserved for the people of Mecca' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le Hajj est l\'un des cinq piliers (al-Bukhārī 8, Muslim 16). À qui demandait « Chaque année ? », le Prophète ﷺ répondit : « Si j\'avais dit oui, cela serait devenu obligatoire, et vous n\'en auriez pas été capables » (Muslim 1337). Ibn Abī Zayd : c\'est une obligation pour tout musulman libre et pubère qui en a les moyens, « une fois dans sa vie » (Risāla d\'Ibn Abī Zayd, p. 72) ; al-Bājī : « il n\'est obligatoire qu\'une fois dans la vie, et il n\'y a pas de divergence là-dessus » (al-Bājī, al-Muntaqā, t. 2, p. 268).',
      ar: 'الحج أحد أركان الإسلام (البخاري 8، مسلم 16)، وقال النبي ﷺ لمن سأل: أكلَّ عام؟ « لَوْ قُلْتُ نَعَمْ لَوَجَبَتْ وَلَمَا اسْتَطَعْتُمْ » (مسلم 1337). وقال ابن أبي زيد: وحج بيت الله الحرام الذي ببكة فريضة على كل من استطاع إلى ذلك سبيلا من المسلمين الأحرار البالغين مرة في عمره (رسالة ابن أبي زيد، ص 72)، وقال الباجي: وإنما يجب مرة في العمر ولا خلاف في ذلك (الباجي، المنتقى، ج 2 ص 268).',
      en: 'Hajj is one of the five pillars (al-Bukhārī 8, Muslim 16). To one who asked "Every year?", the Prophet ﷺ answered: "Had I said yes, it would have become obligatory, and you would not have been able to" (Muslim 1337). Ibn Abī Zayd: it is an obligation on every free, adult Muslim who is able, "once in his lifetime" (Ibn Abī Zayd, ar-Risāla, p. 72); al-Bājī: "it is only obligatory once in a lifetime, and there is no disagreement about that" (al-Bājī, al-Muntaqā, vol. 2, p. 268).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'definition',
  },
  {
    id: 'hajj-def-003',
    question: {
      fr: 'Quelle récompense le Prophète ﷺ promet-il au Hajj agréé (mabrūr) ?',
      ar: 'ما جزاء الحج المبرور؟',
      en: 'What reward did the Prophet ﷺ promise for an accepted Hajj (mabrūr)?',
    },
    options: [
      { id: 'a', text: { fr: 'Une longue vie', ar: 'طول العمر', en: 'A long life' } },
      { id: 'b', text: { fr: 'Le Paradis', ar: 'الجنة', en: 'Paradise' } },
      { id: 'c', text: { fr: 'La richesse', ar: 'الغنى', en: 'Wealth' } },
      { id: 'd', text: { fr: 'Le pardon des seuls péchés de l\'année', ar: 'مغفرة ذنوب السنة فقط', en: 'Forgiveness of that year\'s sins only' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le Hajj agréé n\'a d\'autre récompense que le Paradis » (al-Bukhārī 1773, Muslim 1349). Celui qui fait le pèlerinage sans obscénité ni perversité revient comme le jour où sa mère l\'a mis au monde (al-Bukhārī 1521).',
      ar: 'قال النبي ﷺ: « وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلاَّ الْجَنَّةُ » (البخاري 1773، مسلم 1349)، ومن حج فلم يرفث ولم يفسق رجع كيوم ولدته أمه (البخاري 1521).',
      en: '"An accepted Hajj has no reward but Paradise" (al-Bukhārī 1773, Muslim 1349). Whoever makes Hajj without obscenity or wrongdoing returns like the day his mother bore him (al-Bukhārī 1521).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'definition',
  },
  {
    id: 'hajj-def-004',
    question: {
      fr: 'Quels sont les mois du Hajj, pendant lesquels on entre en iḥrām pour lui ?',
      ar: 'ما أشهر الحج التي يحرم فيها به؟',
      en: 'What are the months of Hajj, in which one enters iḥrām for it?',
    },
    options: [
      { id: 'a', text: { fr: 'Ramadan, Shawwāl et Dhū l-Qa\'da', ar: 'رمضان وشوال وذو القعدة', en: 'Ramadan, Shawwāl and Dhū l-Qa\'da' } },
      { id: 'b', text: { fr: 'Muḥarram seulement', ar: 'المحرم وحده', en: 'Muḥarram only' } },
      { id: 'c', text: { fr: 'Rajab, Sha\'bān et Ramadan', ar: 'رجب وشعبان ورمضان', en: 'Rajab, Sha\'bān and Ramadan' } },
      { id: 'd', text: { fr: 'Shawwāl, Dhū l-Qa\'da et Dhū l-Ḥijja', ar: 'شوال وذو القعدة وذو الحجة', en: 'Shawwāl, Dhū l-Qa\'da and Dhū l-Ḥijja' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Le pèlerinage a lieu dans des mois connus » [Al-Baqara : 197]. Ibn \'Abd al-Barr : « Les mois du Hajj, pendant lesquels il est permis d\'entrer en iḥrām pour lui, sont Shawwāl, Dhū l-Qa\'da et Dhū l-Ḥijja jusqu\'à la nuit du Sacrifice, avant l\'aube » ; celui qui entre en iḥrām pour le Hajj en dehors de ces mois a mal agi, mais son iḥrām l\'engage selon Mālik (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 357).',
      ar: '﴿ الْحَجُّ أَشْهُرٌ مَعْلُومَاتٌ ﴾ [البقرة: 197]. وقال ابن عبد البر: وأشهر الحج التي يجوز أن يحرم فيها به شوال وذو القعدة وذو الحجة إلى ليلة النحر منه قبل طلوع الفجر منها ولا يجوز لأحد أن يحرم بالحج في غير أشهر الحج وان فعل فقد أساء ويلزمه ذلك عند مالك (ابن عبد البر، الكافي، ج 1 ص 357).',
      en: '"Hajj is [during] well-known months" [Al-Baqara : 197]. Ibn \'Abd al-Barr: "The months of Hajj, in which it is permitted to enter iḥrām for it, are Shawwāl, Dhū l-Qa\'da and Dhū l-Ḥijja up to the night of Sacrifice, before dawn"; whoever enters iḥrām for Hajj outside these months has done wrong, but his iḥrām binds him according to Mālik (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 357).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'definition',
  },
];

// ============================================
// Questions - Conditions du Hajj
// ============================================

const conditionsQuestions: ExamQuestion[] = [
  {
    id: 'hajj-cond-001',
    question: {
      fr: 'Sur qui le Hajj est-il obligatoire ?',
      ar: 'على من يجب الحج؟',
      en: 'On whom is Hajj obligatory?',
    },
    options: [
      { id: 'a', text: { fr: 'Sur tout musulman libre, pubère, sain d\'esprit et qui en a les moyens', ar: 'على كل مسلم حر بالغ عاقل مستطيع', en: 'On every Muslim who is free, adult, of sound mind and able' } },
      { id: 'b', text: { fr: 'Sur les seuls hommes de plus de quarante ans', ar: 'على الرجال فوق الأربعين فقط', en: 'On men over forty only' } },
      { id: 'c', text: { fr: 'Sur l\'enfant dès sept ans', ar: 'على الصبي من سبع سنين', en: 'On a child from age seven' } },
      { id: 'd', text: { fr: 'Sur tous, même sans moyens', ar: 'على الجميع ولو بلا استطاعة', en: 'On everyone, even without means' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Il est dû par « les gens qui ont les moyens » [Al \'Imran : 97]. Ibn \'Abd al-Barr : « Le Hajj est obligatoire pour quiconque en a les moyens, hommes et femmes, s\'ils sont libres, pubères et non privés de raison » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 356). Le Hajj de l\'enfant est valide (Muslim 1336), mais ne lui compte pas pour son obligation (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 412).',
      ar: 'يجب على ﴿ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا ﴾ [آل عمران: 97]. وقال ابن عبد البر: يجب الحج على كل من استطاع إليه سبيلا من الرجال والنساء إذا كانوا أحرارا بالغين غير مغلوب على عقولهم (ابن عبد البر، الكافي، ج 1 ص 356). وحج الصبي صحيح (مسلم 1336)، ولا يجزئه عن فرضه (ابن عبد البر، الكافي، ج 1 ص 412).',
      en: 'It is due from "whoever is able to find thereto a way" [Al \'Imran : 97]. Ibn \'Abd al-Barr: "Hajj is obligatory on everyone who is able, men and women, if they are free, adult and not deprived of reason" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 356). A child\'s Hajj is valid (Muslim 1336), but it does not count for his obligation (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 412).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'conditions',
  },
  {
    id: 'hajj-cond-002',
    question: {
      fr: 'Un vieillard riche ne peut plus voyager, et l\'on n\'espère pas sa guérison. Selon l\'école de Mālik, doit-il payer quelqu\'un pour faire le Hajj à sa place ?',
      ar: 'شيخ غني لا يقدر على السفر ولا يرجى برؤه. هل يلزمه في مذهب مالك أن يدفع لمن يحج عنه؟',
      en: 'A wealthy old man can no longer travel, and recovery is not expected. According to the school of Mālik, must he pay someone to make Hajj in his place?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, c\'est obligatoire dès qu\'il a l\'argent', ar: 'نعم، يجب عليه ما دام له مال', en: 'Yes, it is obligatory as soon as he has the money' } },
      { id: 'b', text: { fr: 'Non : le Hajj ne lui est pas obligatoire, car il n\'en a pas la capacité physique, et Mālik n\'admettait pas le Hajj pour un vivant', ar: 'لا، لا يلزمه الحج لأنه غير مستطيع ببدنه، ولم ير مالك الحج عن الحي', en: 'No: Hajj is not obligatory on him, for he lacks the physical ability, and Mālik did not accept Hajj on behalf of a living person' } },
      { id: 'c', text: { fr: 'Il doit jeûner dix jours à la place', ar: 'يصوم عشرة أيام بدلا منه', en: 'He must fast ten days instead' } },
      { id: 'd', text: { fr: 'Il doit donner tout son argent en aumône', ar: 'يتصدق بماله كله', en: 'He must give all his money in charity' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Al-Bājī : celui qu\'une cause durable, comme la vieillesse ou l\'infirmité, empêche de voyager « est celui qu\'on appelle al-ma\'ḍūb ; le Hajj ne lui est pas obligatoire chez nous, même s\'il a l\'argent et peut envoyer quelqu\'un faire le Hajj pour lui » (al-Bājī, al-Muntaqā, t. 2, p. 269). Ibn \'Abd al-Barr : certains gens de Médine ont permis le Hajj pour le malade dont on n\'espère pas la guérison, de son vivant, « et Mālik ne l\'a pas admis » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 357). Après sa mort, on peut faire le Hajj pour lui s\'il l\'a demandé par testament, sur le tiers de ses biens (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 357).',
      ar: 'قال الباجي: فأما إن كان لأمر ثابت عنه كالهرم والزمانة فهو الذي سمي المعضوب ولا يلزمه عندنا الحج وإن وجد المال وأمكنه أن يحمل من يحج عنه (الباجي، المنتقى، ج 2 ص 269). وقال ابن عبد البر: ومن أهل المدينة من أجاز الحج عن المريض الذي لا يرجى برؤه في حياته ولم يره مالك (ابن عبد البر، الكافي، ج 1 ص 357). وبعد موته: وجائز الحج عمن أوصى إذا مات، ووصيته في ثلثه (ابن عبد البر، الكافي، ج 1 ص 357).',
      en: 'Al-Bājī: one whom a lasting cause, such as old age or chronic infirmity, prevents from travelling "is the one called al-ma\'ḍūb; Hajj is not obligatory on him in our school, even if he has the money and could send someone to make Hajj for him" (al-Bājī, al-Muntaqā, vol. 2, p. 269). Ibn \'Abd al-Barr: some people of Medina allowed Hajj on behalf of a sick person whose recovery is not hoped for, during his lifetime, "and Mālik did not accept it" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 357). After his death, Hajj may be made for him if he requested it in his will, from a third of his estate (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 357).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'conditions',
  },
  {
    id: 'hajj-cond-003',
    question: {
      fr: 'Que dit Mālik de la femme qui n\'a jamais fait le Hajj et dont aucun proche (maḥram) ne peut l\'accompagner ?',
      ar: 'ماذا قال مالك في المرأة التي لم تحج قط ولا تجد ذا محرم يخرج معها؟',
      en: 'What does Mālik say about a woman who has never made Hajj and whom no maḥram can accompany?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle ne délaisse pas l\'obligation et part avec un groupe de femmes', ar: 'لا تترك فريضة الحج، وتخرج في جماعة النساء', en: 'She does not abandon the obligation and goes with a group of women' } },
      { id: 'b', text: { fr: 'Elle est définitivement dispensée', ar: 'يسقط عنها الحج أبدا', en: 'She is permanently exempt' } },
      { id: 'c', text: { fr: 'Elle doit envoyer quelqu\'un à sa place', ar: 'تنيب غيرها', en: 'She must send someone in her place' } },
      { id: 'd', text: { fr: 'Elle part seule sans condition', ar: 'تخرج وحدها بلا شرط', en: 'She goes alone without condition' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik — ce sont ses paroles et non un hadith du Prophète ﷺ — dit de la femme qui n\'a jamais fait le Hajj : si elle n\'a pas de maḥram qui sorte avec elle, ou si son maḥram ne le peut pas, « elle ne délaisse pas l\'obligation qu\'Allah lui a imposée dans le Hajj ; qu\'elle parte dans un groupe de femmes » (al-Bājī, al-Muntaqā, t. 3, p. 82). Hors de ce cas, « une femme ne voyage qu\'avec un maḥram » (al-Bukhārī 1862, Muslim 1341) ; pour un Hajj surérogatoire, elle ne part qu\'avec un maḥram, selon la version d\'Ibn Ḥabīb (al-Bājī, al-Muntaqā, t. 3, p. 82).',
      ar: 'قال مالك، وهذا قوله لا حديث عن النبي ﷺ، في الصرورة من النساء التي لم تحج قط: إنها إن لم يكن لها ذو محرم يخرج معها أو كان لها فلم يستطع أن يخرج معها أنها لا تترك فريضة الله عليها في الحج ولتخرج في جماعة النساء (الباجي، المنتقى، ج 3 ص 82). وقال النبي ﷺ: « لاَ تُسَافِرِ الْمَرْأَةُ إِلاَّ مَعَ ذِي مَحْرَمٍ » (البخاري 1862، مسلم 1341). وأما حجة التطوع منه فروى ابن حبيب لا تخرج فيه إلا مع ذي محرم (الباجي، المنتقى، ج 3 ص 82).',
      en: 'Mālik — these are his words, not a hadith of the Prophet ﷺ — said of the woman who has never made Hajj: if she has no maḥram to go out with her, or her maḥram cannot, "she does not abandon the obligation Allah has placed on her in Hajj; let her go out in a group of women" (al-Bājī, al-Muntaqā, vol. 3, p. 82). Otherwise, "a woman does not travel except with a maḥram" (al-Bukhārī 1862, Muslim 1341); for a voluntary Hajj, she goes only with a maḥram, according to Ibn Ḥabīb\'s report (al-Bājī, al-Muntaqā, vol. 3, p. 82).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'conditions',
  },
  {
    id: 'hajj-cond-004',
    question: {
      fr: 'Selon l\'école de Mālik, celui qui n\'a pas encore fait son propre Hajj peut-il le faire pour un autre ?',
      ar: 'هل يحج عن غيره من لم يحج عن نفسه في مذهب مالك؟',
      en: 'According to the school of Mālik, may someone who has not yet made his own Hajj make it for another?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, sans aucune réserve', ar: 'نعم بلا كراهة', en: 'Yes, without any reservation' } },
      { id: 'b', text: { fr: 'Non, et ce Hajj ne compte pour personne', ar: 'لا، ولا يجزئ عن أحد', en: 'No, and that Hajj counts for no one' } },
      { id: 'c', text: { fr: 'Il commence par lui-même ; s\'il le fait pour un autre, cela compte, mais Mālik le désapprouve', ar: 'يبدأ بنفسه، فإن حج عن غيره أجزأ مع كراهة مالك', en: 'He begins with himself; if he makes it for another, it counts, but Mālik disapproved' } },
      { id: 'd', text: { fr: 'Seulement s\'il a quarante ans', ar: 'إن بلغ الأربعين فقط', en: 'Only if he is forty' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn \'Abd al-Barr : « Personne ne fait le Hajj pour un autre avant de l\'avoir fait pour lui-même ; s\'il le fait, cela compte selon Mālik, qui le désapprouve » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 357). Et le Hajj pour autrui ne se fait que pour un défunt qui l\'a demandé par testament : « le Hajj est permis pour celui qui l\'a demandé par testament, quand il est mort » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 357).',
      ar: 'قال ابن عبد البر: ولا يحج أحد عن غيره حتى يحج عن نفسه فإذا فعل أجزأ عنه عند مالك على كراهية منه (ابن عبد البر، الكافي، ج 1 ص 357). والحج عن الغير إنما يكون عن ميت أوصى به: وجائز الحج عمن أوصى إذا مات (ابن عبد البر، الكافي، ج 1 ص 357).',
      en: 'Ibn \'Abd al-Barr: "No one makes Hajj for another until he has made it for himself; if he does, it counts according to Mālik, who disapproves of it" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 357). And Hajj for another is only made for a deceased person who requested it in his will: "Hajj is permitted on behalf of one who made a bequest for it, when he has died" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 357).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'conditions',
  },
];

// ============================================
// Questions - Types de Hajj
// ============================================

const typesQuestions: ExamQuestion[] = [
  {
    id: 'hajj-types-001',
    question: {
      fr: 'Des trois façons d\'accomplir le Hajj (ifrād, qirān, tamattu\'), laquelle est la meilleure selon Mālik ?',
      ar: 'أي الأنساك الثلاثة (الإفراد والقران والتمتع) أفضل عند مالك؟',
      en: 'Of the three ways of performing Hajj (ifrād, qirān, tamattu\'), which is best according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Le tamattu\', puis le qirān', ar: 'التمتع ثم القران', en: 'Tamattu\', then qirān' } },
      { id: 'b', text: { fr: 'Toutes se valent, sans préférence', ar: 'كلها سواء لا فضل لأحدها', en: 'They are all equal, with no preference' } },
      { id: 'c', text: { fr: 'Seul le qirān est valide', ar: 'القران وحده صحيح', en: 'Only qirān is valid' } },
      { id: 'd', text: { fr: 'L\'ifrād (le Hajj seul), puis le qirān', ar: 'الإفراد ثم القران', en: 'Ifrād (Hajj alone), then qirān' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Les trois sont permises : « l\'iḥrām pour le Hajj se fait de trois façons, toutes permises » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 381). Mālik a dit : « L\'ifrād du Hajj m\'est plus cher » (al-Mudawwana, t. 1, p. 394), et Ibn Abī Zayd : « L\'ifrād du Hajj est meilleur, chez nous, que le tamattu\' et que le qirān » (Risāla d\'Ibn Abī Zayd, p. 76). \'Ā\'isha rapporte que le Messager d\'Allah ﷺ fit l\'ifrād du Hajj (Al-Muwaṭṭa\' 20, 37). Vient ensuite le qirān : « Mālik a dit, dans al-Majmū\'a : le qirān est meilleur, parce qu\'il ressemble à l\'ifrād » (al-Qarāfī, adh-Dhakhīra, t. 3, p. 286).',
      ar: 'الأنساك الثلاثة جائزة: الإحرام بالحج على ثلاثة أوجه كلها مباح جائز (ابن عبد البر، الكافي، ج 1 ص 381). وقال مالك: الإفراد بالحج أحب إلي (المدونة، ج 1 ص 394)، وقال ابن أبي زيد: والإفراد بالحج أفضل عندنا من التمتع ومن القران (رسالة ابن أبي زيد، ص 76). وروت عائشة: « أَنَّ رَسُولَ اللَّهِ ﷺ أَفْرَدَ الْحَجَّ » (الموطأ 20، 37). ثم القران: قال مالك في المجموعة القران أفضل لشبهه بالإفراد (القرافي، الذخيرة، ج 3 ص 286).',
      en: 'All three are permitted: "iḥrām for Hajj is of three kinds, all of them permitted" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 381). Mālik said: "Ifrād of Hajj is dearer to me" (al-Mudawwana, vol. 1, p. 394), and Ibn Abī Zayd: "Ifrād of Hajj is better, in our school, than tamattu\' and qirān" (Ibn Abī Zayd, ar-Risāla, p. 76). \'Ā\'isha reports that the Messenger of Allah ﷺ performed Hajj alone (ifrād) (Al-Muwaṭṭa\' 20, 37). Then comes qirān: "Mālik said, in al-Majmū\'a: qirān is better, because it resembles ifrād" (al-Qarāfī, adh-Dhakhīra, vol. 3, p. 286).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'types',
  },
  {
    id: 'hajj-types-002',
    question: {
      fr: 'Qu\'est-ce que le Tamattu\' ?',
      ar: 'ما التمتع؟',
      en: 'What is Tamattu\'?',
    },
    options: [
      { id: 'a', text: { fr: 'Faire le Hajj sans aucune \'Umra', ar: 'الحج بلا عمرة', en: 'Making Hajj without any \'Umra' } },
      { id: 'b', text: { fr: 'Faire la \'Umra dans les mois du Hajj, en sortir, puis faire le Hajj la même année sans être retourné dans son pays', ar: 'أن يعتمر في أشهر الحج ويحل منها، ثم يحج من عامه قبل الرجوع إلى أفقه', en: 'Making \'Umra in the Hajj months, leaving its iḥrām, then making Hajj the same year without having returned to one\'s country' } },
      { id: 'c', text: { fr: 'Faire deux Hajj la même année', ar: 'أن يحج مرتين في عام', en: 'Making two Hajjs in one year' } },
      { id: 'd', text: { fr: 'Faire la \'Umra après le Hajj seulement', ar: 'أن يعتمر بعد الحج فقط', en: 'Making \'Umra only after Hajj' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Abī Zayd : « Le tamattu\' consiste à entrer en iḥrām pour une \'Umra, puis à en sortir dans les mois du Hajj, puis à faire le Hajj la même année avant de retourner dans son pays ou dans un pays aussi éloigné ; il peut entrer en iḥrām depuis La Mecque s\'il s\'y trouve » (Risāla d\'Ibn Abī Zayd, p. 77). Celui qui n\'est pas de La Mecque doit un hady (Risāla d\'Ibn Abī Zayd, p. 77). Celui qui rentre chez lui après sa \'Umra, puis revient faire le Hajj, ne doit rien (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 382).',
      ar: 'قال ابن أبي زيد: وصفة التمتع أن يحرم بعمرة ثم يحل منها في أشهر الحج ثم يحج من عامه قبل الرجوع إلى أفقه أو إلى مثل أفقه في البعد ولهذا أن يحرم من مكة إن كان بها (رسالة ابن أبي زيد، ص 77)، وقال: فمن قرن أو تمتع من غير أهل مكة فعليه هدي (رسالة ابن أبي زيد، ص 77). وكل من رجع إلى بلده بعد عمرته في أشهر الحج ثم حج من عامه فلا شيء عليه (ابن عبد البر، الكافي، ج 1 ص 382).',
      en: 'Ibn Abī Zayd: "Tamattu\' is to enter iḥrām for \'Umra, then leave it within the months of Hajj, then make Hajj the same year before returning to one\'s country or to a country as far away; he may enter iḥrām from Mecca if he is there" (Ibn Abī Zayd, ar-Risāla, p. 77). One who is not from Mecca owes a hady (Ibn Abī Zayd, ar-Risāla, p. 77). Whoever returns home after his \'Umra, then comes back for Hajj, owes nothing (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 382).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'types',
  },
  {
    id: 'hajj-types-003',
    question: {
      fr: 'Qu\'est-ce que le Qirān ?',
      ar: 'ما القران؟',
      en: 'What is Qirān?',
    },
    options: [
      { id: 'a', text: { fr: 'Faire la \'Umra en Ramadan', ar: 'العمرة في رمضان', en: 'Making \'Umra in Ramadan' } },
      { id: 'b', text: { fr: 'Faire le Hajj pour un défunt', ar: 'الحج عن الميت', en: 'Making Hajj for a deceased person' } },
      { id: 'c', text: { fr: 'Entrer en iḥrām pour la \'Umra et le Hajj ensemble, et rester en iḥrām jusqu\'au jour du Sacrifice', ar: 'أن يحرم بالعمرة والحج معا، ويبقى محرما إلى يوم النحر', en: 'Entering iḥrām for \'Umra and Hajj together, and remaining in iḥrām until the day of Sacrifice' } },
      { id: 'd', text: { fr: 'Faire le Ṭawāf sans Sa\'i', ar: 'الطواف بلا سعي', en: 'Making Ṭawāf without Sa\'i' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Abī Zayd : « Le qirān consiste à entrer en iḥrām pour un Hajj et une \'Umra ensemble, en commençant par la \'Umra dans son intention ; et s\'il ajoute le Hajj à la \'Umra avant d\'en faire le ṭawāf et la prière, il est qārin » (Risāla d\'Ibn Abī Zayd, p. 77). Mālik — ce sont ses paroles, non un hadith du Prophète ﷺ : celui qui joint le Hajj et la \'Umra ne prend rien de ses cheveux et ne sort de rien « jusqu\'à ce qu\'il sacrifie un hady, s\'il en a un, et il sort de l\'iḥrām à Minā le jour du Sacrifice » (Al-Muwaṭṭa\' 20, 39). Il doit un hady ; un mouton lui suffit (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 384).',
      ar: 'قال ابن أبي زيد: وصفة القران أن يحرم بحجة وعمرة معا ويبدأ بالعمرة في نيته وإذا أردف الحج على العمرة قبل أن يطوف ويركع فهو قارن (رسالة ابن أبي زيد، ص 77). وقال مالك، وهذا قوله لا حديث عن النبي ﷺ: « الأَمْرُ عِنْدَنَا أَنَّ مَنْ قَرَنَ الْحَجَّ وَالْعُمْرَةَ لَمْ يَأْخُذْ مِنْ شَعَرِهِ شَيْئًا وَلَمْ يَحْلِلْ مِنْ شَىْءٍ حَتَّى يَنْحَرَ هَدْيًا إِنْ كَانَ مَعَهُ وَيَحِلُّ بِمِنًى يَوْمَ النَّحْرِ » (الموطأ 20، 39). وعلى القارن هدي ويستحب له أن يهدي بدنة أو بقرة وتجزئه شاة (ابن عبد البر، الكافي، ج 1 ص 384).',
      en: 'Ibn Abī Zayd: "Qirān is to enter iḥrām for a Hajj and an \'Umra together, putting the \'Umra first in one\'s intention; and if he adds Hajj to the \'Umra before performing its ṭawāf and prayer, he is a qārin" (Ibn Abī Zayd, ar-Risāla, p. 77). Mālik — these are his words, not a hadith of the Prophet ﷺ: whoever combines Hajj and \'Umra takes nothing from his hair and leaves nothing of his iḥrām "until he sacrifices a hady, if he has one with him, and he leaves iḥrām at Minā on the day of Sacrifice" (Al-Muwaṭṭa\' 20, 39). He owes a hady; a sheep suffices (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 384).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'types',
  },
  {
    id: 'hajj-types-004',
    question: {
      fr: 'Combien de ṭawāf et de sa\'y suffisent au qārin pour son Hajj et sa \'Umra ?',
      ar: 'كم طوافا وسعيا يجزئ القارن لحجته وعمرته؟',
      en: 'How many ṭawāfs and sa\'ys suffice the qārin for his Hajj and his \'Umra?',
    },
    options: [
      { id: 'a', text: { fr: 'Deux : un pour la \'Umra, un pour le Hajj', ar: 'طوافين: للعمرة وللحج', en: 'Two: one for \'Umra, one for Hajj' } },
      { id: 'b', text: { fr: 'Aucun', ar: 'لا شيء', en: 'None' } },
      { id: 'c', text: { fr: 'Sept', ar: 'سبعة', en: 'Seven' } },
      { id: 'd', text: { fr: 'Un seul ṭawāf et un seul sa\'y, comme le mufrid', ar: 'طواف واحد وسعي واحد كالمفرد', en: 'One ṭawāf and one sa\'y only, like the mufrid' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '\'Ā\'isha décrit le Hajj d\'adieu : « Quant à ceux qui avaient fait l\'ihlāl pour le Hajj, ou avaient joint le Hajj et la \'Umra, ils ne firent qu\'un seul ṭawāf » (Al-Muwaṭṭa\' 20, 222). Ibn \'Abd al-Barr : « Il suffit au qārin de faire, pour son Hajj et sa \'Umra, un seul ṭawāf et un seul sa\'y, exactement comme le mufrid » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 385).',
      ar: 'قالت عائشة تصف حجة الوداع: « وَأَمَّا الَّذِينَ كَانُوا أَهَلُّوا بِالْحَجِّ أَوْ جَمَعُوا الْحَجَّ وَالْعُمْرَةَ فَإِنَّمَا طَافُوا طَوَافًا وَاحِدًا » (الموطأ 20، 222). وقال ابن عبد البر: ويجزي القارن أن يطوف لحجته وعمرته طوافا واحدا وسعيا واحدا كالمفرد سواء (ابن عبد البر، الكافي، ج 1 ص 385).',
      en: '\'Ā\'isha describes the Farewell Hajj: "As for those who had entered iḥrām for Hajj, or had combined Hajj and \'Umra, they made only one ṭawāf" (Al-Muwaṭṭa\' 20, 222). Ibn \'Abd al-Barr: "It suffices the qārin to perform, for his Hajj and his \'Umra, a single ṭawāf and a single sa\'y, exactly like the mufrid" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 385).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'types',
  },
];

// ============================================
// Questions - Ihram et Miqat
// ============================================

const ihramQuestions: ExamQuestion[] = [
  {
    id: 'hajj-ihram-001',
    question: {
      fr: 'Qu\'est-ce que le Miqāt ?',
      ar: 'ما الميقات؟',
      en: 'What is the Miqāt?',
    },
    options: [
      { id: 'a', text: { fr: 'Le lieu fixé où l\'on entre en iḥrām quand on veut le Hajj ou la \'Umra', ar: 'المكان المحدد الذي يحرم منه من أراد الحج أو العمرة', en: 'The fixed place where one enters iḥrām when intending Hajj or \'Umra' } },
      { id: 'b', text: { fr: 'L\'heure de la prière à La Mecque', ar: 'وقت الصلاة بمكة', en: 'The prayer time in Mecca' } },
      { id: 'c', text: { fr: 'Le lieu du sacrifice', ar: 'مكان الذبح', en: 'The place of sacrifice' } },
      { id: 'd', text: { fr: 'Une mosquée de Médine', ar: 'مسجد بالمدينة', en: 'A mosque in Medina' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Prophète ﷺ fixa Dhū l-Ḥulayfa, al-Juḥfa, Qarn al-Manāzil et Yalamlam, « pour leurs habitants et pour quiconque y passe venant d\'ailleurs, s\'il veut le Hajj ou la \'Umra » (al-Bukhārī 1526) ; pour l\'Irak, c\'est \'Umar, un Compagnon, qui fixa Dhāt \'Irq par son propre jugement (al-Bukhārī 1531). Celui qui dépasse le miqāt en voulant le Hajj ou la \'Umra y retourne pour entrer en iḥrām ; s\'il entre en iḥrām après lui, il doit un sang, qu\'il l\'ait fait exprès, par oubli ou par ignorance (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 380).',
      ar: 'وقّت النبي ﷺ المواقيت « فَهُنَّ لَهُنَّ وَلِمَنْ أَتَى عَلَيْهِنَّ مِنْ غَيْرِ أَهْلِهِنَّ، لِمَنْ كَانَ يُرِيدُ الْحَجَّ وَالْعُمْرَةَ » (البخاري 1526)، وحدّ عمر، وهو صحابي، ذات عرق لأهل العراق باجتهاده (البخاري 1531). ومن جاوز الميقات مريدا للحج أو العمرة رجع إلى ميقاته فأحرم منه فإن أحرم بعده فعليه دم وسواء تعمد ذلك أو نسيه أو جهله (ابن عبد البر، الكافي، ج 1 ص 380).',
      en: 'The Prophet ﷺ fixed Dhū l-Ḥulayfa, al-Juḥfa, Qarn al-Manāzil and Yalamlam, "for their people and for whoever passes by them from elsewhere, intending Hajj or \'Umra" (al-Bukhārī 1526); for Iraq, it was \'Umar, a Companion, who fixed Dhāt \'Irq by his own judgement (al-Bukhārī 1531). Whoever passes the miqāt intending Hajj or \'Umra goes back to it to enter iḥrām; if he enters iḥrām after it, he owes a blood-sacrifice, whether deliberately, forgetfully or in ignorance (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 380).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ihram',
  },
  {
    id: 'hajj-ihram-002',
    question: {
      fr: 'Le miqāt des gens du Maghreb est al-Juḥfa. S\'ils passent d\'abord par Médine, d\'où est-il préférable qu\'ils entrent en iḥrām ?',
      ar: 'ميقات أهل المغرب الجحفة. فإن مروا بالمدينة، فمن أين الأفضل أن يحرموا؟',
      en: 'The miqāt of the people of the Maghreb is al-Juḥfa. If they first pass through Medina, where is it better for them to enter iḥrām?',
    },
    options: [
      { id: 'a', text: { fr: 'De Yalamlam', ar: 'من يلملم', en: 'From Yalamlam' } },
      { id: 'b', text: { fr: 'De Dhū l-Ḥulayfa, le miqāt des gens de Médine ; s\'ils attendent al-Juḥfa, ils ne doivent rien', ar: 'من ذي الحليفة ميقات أهل المدينة، فإن أخروا إلى الجحفة فلا شيء عليهم', en: 'From Dhū l-Ḥulayfa, the miqāt of the people of Medina; if they wait until al-Juḥfa, they owe nothing' } },
      { id: 'c', text: { fr: 'De Qarn al-Manāzil', ar: 'من قرن المنازل', en: 'From Qarn al-Manāzil' } },
      { id: 'd', text: { fr: 'De Djeddah', ar: 'من جدة', en: 'From Jeddah' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le Messager d\'Allah ﷺ fixa pour les gens de Médine Dhū l-Ḥulayfa, pour le Shām al-Juḥfa, pour le Najd Qarn al-Manāzil et pour le Yémen Yalamlam » (al-Bukhārī 1526, Muslim 1181). Ibn Abī Zayd : « Le miqāt des gens du Shām, d\'Égypte et du Maghreb est al-Juḥfa ; s\'ils passent par Médine, le mieux pour eux est d\'entrer en iḥrām depuis le miqāt de ses habitants, Dhū l-Ḥulayfa » (Risāla d\'Ibn Abī Zayd, p. 72). Ibn \'Abd al-Barr : « S\'ils retardent leur iḥrām jusqu\'à al-Juḥfa, ils ne doivent rien » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 380).',
      ar: 'قال ابن عباس: « وَقَّتَ رَسُولُ اللَّهِ ﷺ لأَهْلِ الْمَدِينَةِ ذَا الْحُلَيْفَةِ، وَلأَهْلِ الشَّأْمِ الْجُحْفَةَ » (البخاري 1526، مسلم 1181). وقال ابن أبي زيد: وميقات أهل الشأم ومصر والمغرب الجحفة فإن مروا بالمدينة فالأفضل لهم أن يحرموا من ميقات أهلها من ذي الحليفة (رسالة ابن أبي زيد، ص 72). وقال ابن عبد البر: فإن أخروا إحرامهم إلى الجحفة فلا شيء عليهم (ابن عبد البر، الكافي، ج 1 ص 380).',
      en: '"The Messenger of Allah ﷺ fixed Dhū l-Ḥulayfa for the people of Medina, al-Juḥfa for the Shām, Qarn al-Manāzil for Najd and Yalamlam for Yemen" (al-Bukhārī 1526, Muslim 1181). Ibn Abī Zayd: "The miqāt of the people of the Shām, Egypt and the Maghreb is al-Juḥfa; if they pass through Medina, it is better for them to enter iḥrām from the miqāt of its people, Dhū l-Ḥulayfa" (Ibn Abī Zayd, ar-Risāla, p. 72). Ibn \'Abd al-Barr: "If they delay their iḥrām until al-Juḥfa, they owe nothing" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 380).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ihram',
  },
  {
    id: 'hajj-ihram-003',
    question: {
      fr: 'Quels vêtements l\'homme en iḥrām ne porte-t-il pas, d\'après le hadith ?',
      ar: 'ما الثياب التي لا يلبسها المحرم بحسب الحديث؟',
      en: 'Which garments does the man in iḥrām not wear, according to the hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'La chemise, le turban, le pantalon, le burnous et les chaussons (khuff)', ar: 'القميص والعمامة والسراويل والبرنس والخفاف', en: 'The shirt, the turban, trousers, the burnous and leather socks (khuff)' } },
      { id: 'b', text: { fr: 'Les sandales', ar: 'النعال', en: 'Sandals' } },
      { id: 'c', text: { fr: 'Le pagne (izār)', ar: 'الإزار', en: 'The waist-wrap (izār)' } },
      { id: 'd', text: { fr: 'Le manteau (ridā\')', ar: 'الرداء', en: 'The upper wrap (ridā\')' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le muḥrim ne porte ni chemise, ni turban, ni pantalon, ni burnous, ni chaussons, sauf celui qui ne trouve pas de sandales, et aucun vêtement touché par le safran ou le wars (al-Bukhārī 1542). Le Prophète ﷺ partit vêtu de son izār et de son ridā\' (al-Bukhārī 1545). Ibn \'Abd al-Barr : « Les meilleurs vêtements que porte le muḥrim sont les blancs » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 388).',
      ar: 'لا يلبس المحرم القميص ولا العمائم ولا السراويلات ولا البرانس ولا الخفاف إلا من لم يجد النعلين، ولا ثوبا مسه زعفران أو ورس (البخاري 1542)، وخرج النبي ﷺ في إزاره وردائه (البخاري 1545). وقال ابن عبد البر: وأفضل ما يلبسه المحرم من الثياب البيض (ابن عبد البر، الكافي، ج 1 ص 388).',
      en: 'The muḥrim wears no shirt, turban, trousers, burnous or leather socks, except one who finds no sandals, and no garment touched by saffron or wars (al-Bukhārī 1542). The Prophet ﷺ set out wearing his izār and ridā\' (al-Bukhārī 1545). Ibn \'Abd al-Barr: "The best garments for the muḥrim to wear are white ones" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 388).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ihram',
  },
  {
    id: 'hajj-ihram-004',
    question: {
      fr: 'Quelle est la Talbiya du Prophète ﷺ ?',
      ar: 'ما تلبية النبي ﷺ؟',
      en: 'What is the Talbiya of the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: '« Allāhu akbar, Allāhu akbar, lā ilāha illā Allāh »', ar: 'الله أكبر الله أكبر لا إله إلا الله', en: '"Allāhu akbar, Allāhu akbar, lā ilāha illā Allāh"' } },
      { id: 'b', text: { fr: '« Subḥāna rabbiya l-a\'lā »', ar: 'سبحان ربي الأعلى', en: '"Subḥāna rabbiya l-a\'lā"' } },
      { id: 'c', text: { fr: '« Labbayka Allāhumma labbayk, labbayka lā sharīka laka labbayk, inna l-ḥamda wa n-ni\'mata laka wa l-mulk, lā sharīka lak »', ar: 'لبيك اللهم لبيك، لبيك لا شريك لك لبيك، إن الحمد والنعمة لك والملك، لا شريك لك', en: '"Labbayka Allāhumma labbayk, labbayka lā sharīka laka labbayk, inna l-ḥamda wa n-ni\'mata laka wa l-mulk, lā sharīka lak"' } },
      { id: 'd', text: { fr: '« Astaghfiru llāh »', ar: 'أستغفر الله', en: '"Astaghfiru llāh"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn \'Umar : la Talbiya du Messager d\'Allah ﷺ était « Labbayka Allāhumma labbayk, labbayka lā sharīka laka labbayk, inna l-ḥamda wa n-ni\'mata laka wa l-mulk, lā sharīka lak » (al-Bukhārī 1549, Muslim 1184). Ibn \'Abd al-Barr : « La talbiya, dans le Hajj, est une sunna et non une obligation ; celui qui la délaisse pendant tout son Hajj doit un sang » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 359).',
      ar: 'قال ابن عمر: إن تلبية رسول الله ﷺ: « لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لاَ شَرِيكَ لَكَ » (البخاري 1549، مسلم 1184). وقال ابن عبد البر: والتلبية في الحج مسنونة غير مفروضة ومن تركها في حجة كله فعليه دم (ابن عبد البر، الكافي، ج 1 ص 359).',
      en: 'Ibn \'Umar: the Talbiya of the Messenger of Allah ﷺ was "Labbayka Allāhumma labbayk, labbayka lā sharīka laka labbayk, inna l-ḥamda wa n-ni\'mata laka wa l-mulk, lā sharīka lak" (al-Bukhārī 1549, Muslim 1184). Ibn \'Abd al-Barr: "The talbiya in Hajj is a sunna, not an obligation; whoever omits it for his whole Hajj owes a blood-sacrifice" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 359).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ihram',
  },
];

// ============================================
// Questions - Rites du Hajj
// ============================================

const ritesQuestions: ExamQuestion[] = [
  {
    id: 'hajj-rites-001',
    question: {
      fr: 'Selon l\'école de Mālik, quels sont les quatre piliers du Hajj, que nul sang ne remplace ?',
      ar: 'ما أركان الحج الأربعة في مذهب مالك، التي لا يجبرها دم؟',
      en: 'According to the school of Mālik, what are the four pillars of Hajj, which no blood-sacrifice can replace?',
    },
    options: [
      { id: 'a', text: { fr: 'La lapidation, le sacrifice, le rasage et le ṭawāf d\'adieu', ar: 'الرمي والذبح والحلق وطواف الوداع', en: 'Stoning, sacrifice, shaving and the farewell ṭawāf' } },
      { id: 'b', text: { fr: 'L\'iḥrām, le ṭawāf d\'arrivée, la nuit à Muzdalifa et la lapidation', ar: 'الإحرام وطواف القدوم والمبيت بمزدلفة والرمي', en: 'Iḥrām, the arrival ṭawāf, the night at Muzdalifa and the stoning' } },
      { id: 'c', text: { fr: 'L\'iḥrām, la station à \'Arafa (avec une partie de la nuit), le ṭawāf al-ifāḍa et le sa\'y', ar: 'الإحرام، والوقوف بعرفة مع جزء من الليل، وطواف الإفاضة، والسعي', en: 'Iḥrām, standing at \'Arafa (with part of the night), ṭawāf al-ifāḍa and sa\'y' } },
      { id: 'd', text: { fr: 'La station à \'Arafa seulement', ar: 'الوقوف بعرفة وحده', en: 'Standing at \'Arafa only' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Al-Qāḍī \'Abd al-Wahhāb : « Les piliers du Hajj sont quatre : l\'iḥrām, le ṭawāf, le sa\'y et la station à \'Arafa » (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, t. 1, p. 81) ; le ṭawāf est celui de l\'ifāḍa, le jour du Sacrifice (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 359). À \'Arafa, il faut une partie de la nuit : « selon Mālik et ses compagnons, la station de jour ne suffit pas à la place de la station de nuit » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 359). Le pilier est ce qu\'il faut absolument accomplir et que le sang ne répare pas (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 361) ; la nuit à Muzdalifa, la lapidation et le rasage sont des sunnas obligatoires, non des piliers (Risāla d\'Ibn Abī Zayd, p. 149).',
      ar: 'قال القاضي عبد الوهاب: وأركان الحج أربعة وهي: الإحرام والطواف والسعي والوقوف بعرفة (التلقين للقاضي عبد الوهاب، ج 1 ص 81)، والطواف هو طواف الإفاضة يوم النحر (ابن عبد البر، الكافي، ج 1 ص 359). ولا بد في الوقوف من جزء من الليل: ولا يجزأ عند مالك وأصحابه الوقوف بالنهار عن الوقوف بالليل (ابن عبد البر، الكافي، ج 1 ص 359). والركن ما لا بد من عمله والانصراف إليه ولا يجبر بالدم (ابن عبد البر، الكافي، ج 1 ص 361)، أما المبيت بالمزدلفة ورمي الجمار والحلاق فسنن واجبة لا أركان (رسالة ابن أبي زيد، ص 149).',
      en: 'Al-Qāḍī \'Abd al-Wahhāb: "The pillars of Hajj are four: iḥrām, ṭawāf, sa\'y and standing at \'Arafa" (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, vol. 1, p. 81); the ṭawāf is that of ifāḍa, on the day of Sacrifice (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 359). At \'Arafa, part of the night is required: "according to Mālik and his companions, standing by day does not suffice in place of standing by night" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 359). A pillar is what must absolutely be done and cannot be repaired by a blood-sacrifice (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 361); the night at Muzdalifa, the stoning and shaving are obligatory sunnas, not pillars (Ibn Abī Zayd, ar-Risāla, p. 149).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'rites',
  },
  {
    id: 'hajj-rites-002',
    question: {
      fr: 'Selon l\'école de Mālik, comment le pèlerin passe-t-il le jour de \'Arafa ?',
      ar: 'كيف يقضي الحاج يوم عرفة في مذهب مالك؟',
      en: 'According to the school of Mālik, how does the pilgrim spend the day of \'Arafa?',
    },
    options: [
      { id: 'a', text: { fr: 'Il jeûne et poursuit la talbiya jusqu\'au soir', ar: 'يصوم ويلبي حتى المساء', en: 'He fasts and continues the talbiya until evening' } },
      { id: 'b', text: { fr: 'Il quitte \'Arafa à midi', ar: 'يدفع من عرفة عند الزوال', en: 'He leaves \'Arafa at midday' } },
      { id: 'c', text: { fr: 'Il cesse la talbiya au zawāl, réunit le Dhuhr et le \'Aṣr avec l\'imam, puis se tient en invocation jusqu\'au coucher du soleil, sans jeûner', ar: 'يقطع التلبية عند الزوال، ويجمع الظهر والعصر مع الإمام، ثم يقف للدعاء حتى غروب الشمس، مفطرا', en: 'He stops the talbiya at the zawāl, joins Dhuhr and \'Aṣr with the imam, then stands in supplication until sunset, without fasting' } },
      { id: 'd', text: { fr: 'Il prie seulement le Maghrib à \'Arafa', ar: 'يصلي المغرب بعرفة فقط', en: 'He only prays Maghrib at \'Arafa' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Abī Zayd : le pèlerin ne délaisse pas la talbiya « jusqu\'à ce que le soleil passe le zénith le jour de \'Arafa et qu\'il se rende à son lieu de prière » ; puis « qu\'il se purifie avant de s\'y rendre, réunisse le Dhuhr et le \'Aṣr avec l\'imam, puis aille avec lui au lieu de station de \'Arafa et s\'y tienne avec lui jusqu\'au coucher du soleil » (Risāla d\'Ibn Abī Zayd, p. 74). Il ne jeûne pas : le Prophète ﷺ but une coupe de lait, debout sur son chameau à \'Arafa (al-Bukhārī 1988), et Ibn \'Abd al-Barr dit : « Le jeûne du jour de \'Arafa est permis, et pour le pèlerin il vaut mieux ne pas jeûner, pour avoir la force d\'invoquer » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 350).',
      ar: 'قال ابن أبي زيد: ولا يدع التلبية في هذا كله حتى تزول الشمس من يوم عرفة ويروح إلى مصلاها، وقال: وليتطهر قبل رواحه فيجمع بين الظهر والعصر مع الإمام ثم يروح معه إلى موقف عرفة فيقف معه إلى غروب الشمس (رسالة ابن أبي زيد، ص 74). ولم يكن النبي ﷺ صائما: شرب قدح لبن وهو واقف على بعيره بعرفة (البخاري 1988)، وقال ابن عبد البر: وجائز صيام يوم عرفة وفطره للحاج أفضل للقوة على الدعاء (ابن عبد البر، الكافي، ج 1 ص 350).',
      en: 'Ibn Abī Zayd: the pilgrim does not leave off the talbiya "until the sun passes the zenith on the day of \'Arafa and he goes to its place of prayer"; then "let him purify himself before going, join Dhuhr and \'Aṣr with the imam, then go with him to the standing place of \'Arafa and stand with him until sunset" (Ibn Abī Zayd, ar-Risāla, p. 74). He does not fast: the Prophet ﷺ drank a cup of milk while standing on his camel at \'Arafa (al-Bukhārī 1988), and Ibn \'Abd al-Barr says: "Fasting the day of \'Arafa is permitted, and for the pilgrim not fasting is better, to have strength for supplication" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 350).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'rites',
  },
  {
    id: 'hajj-rites-003',
    question: {
      fr: 'Selon l\'école de Mālik, qu\'est-ce qui est obligatoire à Muzdalifa, et qu\'est-ce qui est sunna ?',
      ar: 'ما الواجب بالمزدلفة في مذهب مالك؟ وما السنة؟',
      en: 'According to the school of Mālik, what is obligatory at Muzdalifa, and what is sunna?',
    },
    options: [
      { id: 'a', text: { fr: 'Y rester trois jours est obligatoire', ar: 'الإقامة بها ثلاثة أيام واجبة', en: 'Staying there three days is obligatory' } },
      { id: 'b', text: { fr: 'S\'y arrêter est obligatoire, sinon un sang ; y passer la nuit est une sunna confirmée ; puis on prie le Fajr, on invoque au Mash\'ar et l\'on part avant le lever du soleil', ar: 'النزول بها واجب، فمن مر ولم ينزل فعليه دم، والمبيت بها سنة مؤكدة، ثم يصلي الصبح ويقف عند المشعر ويدفع قبل طلوع الشمس', en: 'Stopping there is obligatory, otherwise a blood-sacrifice is due; spending the night is a confirmed sunna; then one prays Fajr, supplicates at al-Mash\'ar and leaves before sunrise' } },
      { id: 'c', text: { fr: 'La traverser sans s\'arrêter suffit, rien n\'est dû', ar: 'يكفي المرور بها ولا شيء على من لم ينزل', en: 'Passing through without stopping is enough; nothing is due' } },
      { id: 'd', text: { fr: 'Y sacrifier ses bêtes', ar: 'نحر الهدي بها', en: 'Sacrificing one\'s animals there' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik : « Celui qui passe par Muzdalifa sans y descendre doit un sang » ; celui qui y descend puis en repart de nuit, « cela lui suffit, et il ne doit pas de sang » (al-Mudawwana, t. 1, p. 432-433). Ibn \'Abd al-Barr : « passer la nuit du Sacrifice [à Muzdalifa] est une sunna confirmée selon Mālik et ses compagnons, non une obligation » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 373). Au matin, ils prient le Fajr tôt, se tiennent au Mash\'ar al-Ḥarām pour le dhikr et l\'invocation, puis partent vers Minā avant le lever du soleil (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 374) ; « quand vous déferlez depuis \'Arafât, invoquez Allah, à Al-Mach\'ar-al-haram » [Al-Baqara : 198].',
      ar: 'قال مالك: من مر بالمزدلفة مارا ولم ينزل بها فعليه الدم، ومن نزل بها ثم دفع منها فقد أجزأه ولا دم عليه (المدونة، ج 1 ص 432-433). وقال ابن عبد البر: لأن المبيت ليلة النحر سنة مؤكدة عند مالك وأصحابه لا فرض (ابن عبد البر، الكافي، ج 1 ص 373)، وقال: فإذا أصبحوا صلوا الصبح مغلسين بها ووقفوا عند المشعر الحرام حتى يسفروا قليلا للذكر والدعاء ثم نهضوا إلى منى قبل طلوع الشمس (ابن عبد البر، الكافي، ج 1 ص 374) [البقرة: 198].',
      en: 'Mālik: "Whoever passes through Muzdalifa without alighting there owes a blood-sacrifice"; whoever alights there and then leaves during the night, "it suffices him, and he owes no blood-sacrifice" (al-Mudawwana, vol. 1, p. 432-433). Ibn \'Abd al-Barr: "spending the night of Sacrifice [at Muzdalifa] is a confirmed sunna according to Mālik and his companions, not an obligation" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 373). In the morning they pray Fajr early, stand at al-Mash\'ar al-Ḥarām for remembrance and supplication, then set off for Minā before sunrise (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 374); "when you depart from \'Arafat, remember Allah at al- Mash\'ar al-Haram" [Al-Baqara : 198].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'rites',
  },
  {
    id: 'hajj-rites-004',
    question: {
      fr: 'Le jour du Sacrifice, un pèlerin se rase avant d\'avoir lapidé la Jamra al-\'Aqaba. Que doit-il selon Mālik ?',
      ar: 'حلق حاج يوم النحر قبل أن يرمي جمرة العقبة. فما عليه عند مالك؟',
      en: 'On the day of Sacrifice, a pilgrim shaves before stoning Jamra al-\'Aqaba. What does he owe according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Son Hajj est annulé', ar: 'بطل حجه', en: 'His Hajj is void' } },
      { id: 'b', text: { fr: 'Il recommence tout', ar: 'يعيد كل شيء', en: 'He starts everything again' } },
      { id: 'c', text: { fr: 'La fidya : jeûner trois jours, ou nourrir six pauvres, ou sacrifier un mouton', ar: 'الفدية: صيام ثلاثة أيام أو إطعام ستة مساكين أو شاة', en: 'The fidya: fasting three days, or feeding six poor people, or sacrificing a sheep' } },
      { id: 'd', text: { fr: 'Rien du tout', ar: 'لا شيء عليه', en: 'Nothing at all' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn \'Abd al-Barr : « Il ne se rase pas avant d\'avoir lapidé ; s\'il se rase avant la lapidation, il doit selon Mālik la fidya » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 374). Cette fidya est au choix : trois jours de jeûne, ou six pauvres nourris, deux mudd chacun, ou un mouton (Risāla d\'Ibn Abī Zayd, p. 76). Aux pèlerins qui disaient « je ne m\'en suis pas rendu compte », le Prophète ﷺ répondait : « Fais-le, il n\'y a pas de mal » (al-Bukhārī 1736) : pas de péché sur eux. Celui qui sacrifie avant de lapider, ou se rase avant de sacrifier, ne doit rien (al-Mudawwana, t. 1, p. 434). L\'ordre : lapider, sacrifier, se raser, puis le ṭawāf al-ifāḍa (Risāla d\'Ibn Abī Zayd, p. 75).',
      ar: 'قال ابن عبد البر: ولا يحلق حتى يرمي فإن حلق قبل الرمي فعليه عند مالك الفدية (ابن عبد البر، الكافي، ج 1 ص 374)، والفدية صيام ثلاثة أيام أو إطعام ستة مساكين مدين لكل مسكين أو شاة (رسالة ابن أبي زيد، ص 76). وكان النبي ﷺ يقول لمن قال: لم أشعر: « افْعَلْ وَلاَ حَرَجَ » (البخاري 1736)، فلا إثم عليه. أما من نحر قبل أن يرمي أو حلق قبل أن ينحر فلا شيء عليه (المدونة، ج 1 ص 434). والترتيب: الرمي ثم النحر ثم الحلق ثم طواف الإفاضة (رسالة ابن أبي زيد، ص 75).',
      en: 'Ibn \'Abd al-Barr: "He does not shave before stoning; if he shaves before the stoning, he owes the fidya according to Mālik" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 374). This fidya is a choice: three days of fasting, or feeding six poor people, two mudd each, or a sheep (Ibn Abī Zayd, ar-Risāla, p. 76). To pilgrims who said "I did not realise", the Prophet ﷺ would answer: "Do it, there is no harm" (al-Bukhārī 1736): no sin on them. Whoever sacrifices before stoning, or shaves before sacrificing, owes nothing (al-Mudawwana, vol. 1, p. 434). The order: stoning, sacrifice, shaving, then ṭawāf al-ifāḍa (Ibn Abī Zayd, ar-Risāla, p. 75).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'rites',
  },
  {
    id: 'hajj-rites-005',
    question: {
      fr: 'Pendant combien de jours lapide-t-on à Minā ?',
      ar: 'كم يوما يرمي الحاج بمنى؟',
      en: 'For how many days does one stone at Minā?',
    },
    options: [
      { id: 'a', text: { fr: 'Un seul jour', ar: 'يوما واحدا', en: 'One day only' } },
      { id: 'b', text: { fr: 'Le 10 (la seule Jamra al-\'Aqaba), puis le 11 et le 12 les trois Jamarāt, et le 13 pour qui s\'attarde', ar: 'يوم العاشر جمرة العقبة وحدها، ثم الحادي عشر والثاني عشر الجمار الثلاث، والثالث عشر لمن تأخر', en: 'The 10th (Jamra al-\'Aqaba only), then the 11th and 12th the three Jamarāt, and the 13th for whoever stays' } },
      { id: 'c', text: { fr: 'Sept jours', ar: 'سبعة أيام', en: 'Seven days' } },
      { id: 'd', text: { fr: 'Tout le mois de Dhū l-Ḥijja', ar: 'شهر ذي الحجة كله', en: 'The whole month of Dhū l-Ḥijja' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le 10, la Jamra al-\'Aqaba seule (Muslim 1218) ; les jours suivants, la première, la moyenne puis al-\'Aqaba, sept pierres chacune (al-Bukhārī 1751). « Ensuite, il n\'y a pas de péché, pour qui se comporte en piété, à partir au bout de deux jours, à s\'attarder non plus » [Al-Baqara : 203]. Ces jours-là, on lapide après le zénith ; Mālik : « Celui qui lapide les stèles pendant les trois jours avant le zénith, qu\'il refasse la lapidation » (al-Mudawwana, t. 1, p. 436).',
      ar: 'يرمي يوم النحر جمرة العقبة وحدها (مسلم 1218)، ثم الجمار الثلاث كل جمرة بسبع حصيات (البخاري 1751)، ﴿ فَمَنْ تَعَجَّلَ فِي يَوْمَيْنِ فَلَا إِثْمَ عَلَيْهِ وَمَنْ تَأَخَّرَ فَلَا إِثْمَ عَلَيْهِ ﴾ [البقرة: 203]. وفي هذه الأيام يرمي بعد الزوال، قال مالك: من رمى الجمار في الأيام الثلاثة قبل زوال الشمس فليعد الرمي (المدونة، ج 1 ص 436).',
      en: 'On the 10th, Jamra al-\'Aqaba alone (Muslim 1218); on the following days, the first, the middle then al-\'Aqaba, seven pebbles each (al-Bukhārī 1751). "Then whoever hastens [his departure] in two days - there is no sin upon him; and whoever delays [until the third] - there is no sin upon him" [Al-Baqara : 203]. On those days one stones after the zenith; Mālik: "Whoever stones the pillars during the three days before the zenith, let him repeat the stoning" (al-Mudawwana, vol. 1, p. 436).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'rites',
  },
  {
    id: 'hajj-rites-006',
    question: {
      fr: 'Le Ṭawāf d\'adieu : qui en est dispensé ?',
      ar: 'من يُعفى من طواف الوداع؟',
      en: 'Who is exempt from the farewell Ṭawāf?',
    },
    options: [
      { id: 'a', text: { fr: 'Le pèlerin pressé', ar: 'الحاج المستعجل', en: 'The pilgrim in a hurry' } },
      { id: 'b', text: { fr: 'La femme en règles', ar: 'الحائض', en: 'The menstruating woman' } },
      { id: 'c', text: { fr: 'Celui qui a fait le Tamattu\'', ar: 'المتمتع', en: 'Whoever performed Tamattu\'' } },
      { id: 'd', text: { fr: 'Personne', ar: 'لا أحد', en: 'No one' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Abbās : « On a ordonné aux gens que leur dernier acte soit à la Maison, sauf que cela a été allégé pour la femme en règles » (al-Bukhārī 1755). Ibn \'Abd al-Barr : c\'est « une sunna et un rite qui ne tombe que pour la femme en règles seule ; il est, selon Mālik, recommandé, et il n\'y voit pas de sang » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 378). On demanda à Ibn al-Qāsim si celui qui le délaisse doit quelque chose : « Non ; sauf que Mālik aimait qu\'il ne sorte pas avant d\'avoir fait le ṭawāf d\'adieu » (al-Mudawwana, t. 1, p. 492).',
      ar: 'قال ابن عباس: « أُمِرَ النَّاسُ أَنْ يَكُونَ آخِرُ عَهْدِهِمْ بِالْبَيْتِ، إِلاَّ أَنَّهُ خُفِّفَ عَنِ الْحَائِضِ » (البخاري 1755). وقال ابن عبد البر: فإن ذلك سنة ونسك لا يسقط إلا عن الحائض وحدها وهو عند مالك مستحب لا يرى فيه دما (ابن عبد البر، الكافي، ج 1 ص 378). وسئل ابن القاسم: هل على تاركه شيء؟ فقال: لا إلا أن مالكا كان يستحب له أن لا يخرج حتى يطوف طواف الوداع (المدونة، ج 1 ص 492).',
      en: 'Ibn \'Abbās: "The people were ordered that their last act be at the House, except that it was lightened for the menstruating woman" (al-Bukhārī 1755). Ibn \'Abd al-Barr: it is "a sunna and a rite that falls only for the menstruating woman alone; according to Mālik it is recommended, and he sees no blood-sacrifice for it" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 378). Ibn al-Qāsim was asked whether one who omits it owes anything: "No; except that Mālik liked him not to leave before performing the farewell ṭawāf" (al-Mudawwana, vol. 1, p. 492).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'rites',
  },
];

// ============================================
// Questions - Omra
// ============================================

const omraQuestions: ExamQuestion[] = [
  {
    id: 'hajj-omra-001',
    question: {
      fr: 'Qu\'est-ce qui distingue le Hajj de la \'Umra ?',
      ar: 'ما الفرق بين الحج والعمرة؟',
      en: 'What distinguishes Hajj from \'Umra?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien, ce sont deux noms du même rite', ar: 'لا فرق، اسمان لمنسك واحد', en: 'Nothing, they are two names for the same rite' } },
      { id: 'b', text: { fr: 'La \'Umra exige la station à \'Arafa', ar: 'العمرة يلزمها الوقوف بعرفة', en: '\'Umra requires standing at \'Arafa' } },
      { id: 'c', text: { fr: 'Le Hajj se fait en Ramadan seulement', ar: 'الحج في رمضان فقط', en: 'Hajj is only in Ramadan' } },
      { id: 'd', text: { fr: 'La \'Umra (iḥrām, ṭawāf, sa\'i, rasage) n\'est pas liée aux jours du Hajj ; le Hajj ajoute \'Arafa, Muzdalifa, Minā et les lapidations', ar: 'العمرة (إحرام وطواف وسعي وحلق) لا تختص بأيام الحج، ويزيد الحج الوقوف بعرفة والمزدلفة ومنى والرمي', en: '\'Umra (iḥrām, ṭawāf, sa\'i, shaving) is not tied to the days of Hajj; Hajj adds \'Arafa, Muzdalifa, Minā and the stoning' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Le Prophète ﷺ accomplit quatre \'Umra, en Dhū l-Qa\'da, hors des jours du Hajj (al-Bukhārī 1778). Ibn \'Abd al-Barr : on peut la faire « avant le Hajj, avec lui et après lui, dans les mois du Hajj et en dehors » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 416). Ceux qui n\'avaient pas de bête firent le ṭawāf et le sa\'i, raccourcirent leurs cheveux et sortirent de l\'iḥrām ; puis vinrent \'Arafa, Muzdalifa et Minā (Muslim 1218).',
      ar: 'اعتمر النبي ﷺ أربع عمر كلهن في ذي القعدة (البخاري 1778)، وقال ابن عبد البر: وجائز عملها قبل الحج ومعه وبعده في أشهر الحج وفي غيرها (ابن عبد البر، الكافي، ج 1 ص 416). وفي الحج زيادة الوقوف بعرفة والمبيت بمزدلفة ومنى والرمي (مسلم 1218).',
      en: 'The Prophet ﷺ performed four \'Umras, in Dhū l-Qa\'da, outside the days of Hajj (al-Bukhārī 1778). Ibn \'Abd al-Barr: it may be done "before Hajj, with it and after it, in the months of Hajj and outside them" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 416). Those without animals made ṭawāf and sa\'i, shortened their hair and left iḥrām; then came \'Arafa, Muzdalifa and Minā (Muslim 1218).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'omra',
  },
  {
    id: 'hajj-omra-002',
    question: {
      fr: 'Que dit Mālik du statut de la \'Umra ?',
      ar: 'ما قول مالك في حكم العمرة؟',
      en: 'What does Mālik say about the status of \'Umra?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle est interdite hors de Ramadan', ar: 'محرمة في غير رمضان', en: 'It is forbidden outside Ramadan' } },
      { id: 'b', text: { fr: 'C\'est une sunna, et il ne connaît aucun musulman qui ait permis de la délaisser', ar: 'سنة، ولا يعلم أحدا من المسلمين أرخص في تركها', en: 'It is a sunna, and he knows of no Muslim who permitted abandoning it' } },
      { id: 'c', text: { fr: 'Elle remplace le Hajj', ar: 'تجزئ عن الحج', en: 'It replaces Hajj' } },
      { id: 'd', text: { fr: 'Elle se fait chaque mois', ar: 'تُفعل كل شهر', en: 'It is done every month' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik — ce sont ses paroles et non un hadith du Prophète ﷺ : « La \'Umra est une sunna, et nous ne connaissons aucun musulman qui ait permis de la délaisser », et : « Je ne vois pas que quelqu\'un fasse la \'Umra plusieurs fois dans l\'année » (Al-Muwaṭṭa\' 20, 66). Ibn Abī Zayd : « La \'Umra est une sunna confirmée, une fois dans la vie » (Risāla d\'Ibn Abī Zayd, p. 78) ; Ibn \'Abd al-Barr : elle est « plus confirmée que le witr » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 416). Il est permis, selon Mālik, d\'en faire une en Dhū l-Ḥijja et une autre en Muḥarram (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 417).',
      ar: 'قال مالك، وهذا قوله لا حديث عن النبي ﷺ: « الْعُمْرَةُ سُنَّةٌ وَلاَ نَعْلَمُ أَحَدًا مِنَ الْمُسْلِمِينَ أَرْخَصَ فِي تَرْكِهَا »، وقال: « وَلاَ أَرَى لأَحَدٍ أَنْ يَعْتَمِرَ فِي السَّنَةِ مِرَارًا » (الموطأ 20، 66). وقال ابن أبي زيد: والعمرة سنة مؤكدة مرة في العمر (رسالة ابن أبي زيد، ص 78)، وقال ابن عبد البر: وهي أوكد من الوتر (ابن عبد البر، الكافي، ج 1 ص 416)، وجائز عند مالك أن يعتمر في ذي الحجة وأخرى في المحرم (ابن عبد البر، الكافي، ج 1 ص 417).',
      en: 'Mālik — these are his words, not a hadith of the Prophet ﷺ: "\'Umra is a sunna, and we know of no Muslim who permitted abandoning it", and: "I do not hold that anyone should perform \'Umra several times in a year" (Al-Muwaṭṭa\' 20, 66). Ibn Abī Zayd: "\'Umra is a confirmed sunna, once in a lifetime" (Ibn Abī Zayd, ar-Risāla, p. 78); Ibn \'Abd al-Barr: it is "more emphatic than the witr" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 416). According to Mālik, one may perform one in Dhū l-Ḥijja and another in Muḥarram (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 417).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'omra',
  },
  {
    id: 'hajj-omra-003',
    question: {
      fr: 'Quelles sont les étapes de la \'Umra ?',
      ar: 'ما أعمال العمرة؟',
      en: 'What are the steps of \'Umra?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'iḥrām au Miqāt, le ṭawāf de sept tours, le sa\'i entre aṣ-Ṣafā et al-Marwa, puis le rasage ou le raccourcissement', ar: 'الإحرام من الميقات، والطواف سبعا، والسعي بين الصفا والمروة، ثم الحلق أو التقصير', en: 'Iḥrām at the Miqāt, seven rounds of ṭawāf, sa\'i between aṣ-Ṣafā and al-Marwa, then shaving or shortening' } },
      { id: 'b', text: { fr: 'La station à \'Arafa puis la lapidation', ar: 'الوقوف بعرفة ثم الرمي', en: 'Standing at \'Arafa then stoning' } },
      { id: 'c', text: { fr: 'Le sacrifice seulement', ar: 'الذبح فقط', en: 'Only the sacrifice' } },
      { id: 'd', text: { fr: 'La prière de l\'Aïd', ar: 'صلاة العيد', en: 'The \'Eid prayer' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Iḥrām au Miqāt (al-Bukhārī 1526), ṭawāf de sept tours depuis la Pierre, deux rak\'at derrière le Maqām, sa\'i de sept parcours (Muslim 1218), puis rasage ou raccourcissement. Ibn Abī Zayd : « Le rasage est meilleur dans le Hajj et la \'Umra ; le raccourcissement suffit, et qu\'il raccourcisse de tous ses cheveux ; la sunna de la femme est le raccourcissement » (Risāla d\'Ibn Abī Zayd, p. 76).',
      ar: 'الإحرام من الميقات (البخاري 1526)، ثم الطواف سبعا وركعتان خلف المقام، ثم السعي سبعا (مسلم 1218)، ثم الحلق أو التقصير. وقال ابن أبي زيد: والحلاق أفضل في الحج والعمرة والتقصير يجزىء وليقصر من جميع شعره وسنة المرأة التقصير (رسالة ابن أبي زيد، ص 76).',
      en: 'Iḥrām at the Miqāt (al-Bukhārī 1526), seven rounds of ṭawāf from the Stone, two rak\'as behind the Maqām, seven rounds of sa\'i (Muslim 1218), then shaving or shortening. Ibn Abī Zayd: "Shaving is better in Hajj and \'Umra; shortening suffices, and let him shorten from all of his hair; the sunna for the woman is shortening" (Ibn Abī Zayd, ar-Risāla, p. 76).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'omra',
  },
  {
    id: 'hajj-omra-004',
    question: {
      fr: 'Que vaut une \'Umra accomplie en Ramadan ?',
      ar: 'ما فضل العمرة في رمضان؟',
      en: 'What is an \'Umra in Ramadan worth?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien de plus qu\'une autre', ar: 'كغيرها', en: 'No more than any other' } },
      { id: 'b', text: { fr: 'Elle dispense du Hajj de l\'Islam', ar: 'تسقط حجة الإسلام', en: 'It exempts from the Hajj of Islam' } },
      { id: 'c', text: { fr: 'Elle vaut un Hajj, « un Hajj avec moi »', ar: 'تعدل حجة، « تقضي حجة معي »', en: 'It equals a Hajj, "a Hajj with me"' } },
      { id: 'd', text: { fr: 'Elle est déconseillée', ar: 'مكروهة', en: 'It is disliked' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'À Umm Sinān, qui n\'avait pu faire le Hajj : « Une \'Umra en Ramadan vaut un Hajj avec moi » (al-Bukhārī 1863) ; et « une \'Umra en Ramadan est un Hajj » (al-Bukhārī 1782). Elle n\'acquitte pas pour autant le Hajj obligatoire : le Hajj est une obligation, une fois dans la vie (Risāla d\'Ibn Abī Zayd, p. 72), et la \'Umra une sunna confirmée (Risāla d\'Ibn Abī Zayd, p. 78).',
      ar: 'قال النبي ﷺ: « فَإِنَّ عُمْرَةً فِي رَمَضَانَ تَقْضِي حَجَّةً مَعِي » (البخاري 1863)، و« فَإِنَّ عُمْرَةً فِي رَمَضَانَ حَجَّةٌ » (البخاري 1782). ولا تجزئ عن حجة الإسلام: فالحج فريضة مرة في العمر (رسالة ابن أبي زيد، ص 72)، والعمرة سنة مؤكدة (رسالة ابن أبي زيد، ص 78).',
      en: 'To Umm Sinān, who could not make Hajj: "An \'Umra in Ramadan equals a Hajj with me" (al-Bukhārī 1863); and "an \'Umra in Ramadan is a Hajj" (al-Bukhārī 1782). It does not, however, discharge the obligatory Hajj: Hajj is an obligation once in a lifetime (Ibn Abī Zayd, ar-Risāla, p. 72), and \'Umra a confirmed sunna (Ibn Abī Zayd, ar-Risāla, p. 78).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'omra',
  },
];

// ============================================
// Questions - Mahdhurat al-Ihram (Interdits) - NOUVEAU
// ============================================

const mahdhuratQuestions: ExamQuestion[] = [
  {
    id: 'hajj-mahdhurat-001',
    question: {
      fr: 'Que dit le Prophète ﷺ du mariage en état d\'iḥrām ?',
      ar: 'ماذا قال النبي ﷺ في النكاح حال الإحرام؟',
      en: 'What did the Prophet ﷺ say about marriage in the state of iḥrām?',
    },
    options: [
      { id: 'a', text: { fr: 'Il est recommandé pendant le Hajj', ar: 'مستحب في الحج', en: 'It is recommended during Hajj' } },
      { id: 'b', text: { fr: '« Le muḥrim ne se marie pas, ne donne pas en mariage et ne fait pas de demande en mariage »', ar: 'لا ينكح المحرم ولا يُنكح ولا يخطب', en: '"The muḥrim does not marry, is not given in marriage and does not propose"' } },
      { id: 'c', text: { fr: 'Il est permis seulement à \'Arafa', ar: 'جائز بعرفة فقط', en: 'It is permitted only at \'Arafa' } },
      { id: 'd', text: { fr: 'Il n\'a rien dit à ce sujet', ar: 'لم يقل فيه شيئا', en: 'He said nothing about it' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le muḥrim ne se marie pas, ne donne pas en mariage et ne fait pas de demande en mariage » (Muslim 1409 ; Al-Muwaṭṭa\' 20, 68). Ibn \'Abd al-Barr : il ne se marie pas, ne marie pas un autre, ne fait de demande ni pour lui ni pour un autre, « et la femme et l\'homme sont en cela égaux » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 390). Les autres interdits : certains vêtements, le parfum, le rasage, les rapports et la chasse (al-Bukhārī 1542 ; Al-Baqara 197 ; Al-Ma\'ida 95).',
      ar: 'قال النبي ﷺ: « لاَ يَنْكِحُ الْمُحْرِمُ وَلاَ يُنْكَحُ وَلاَ يَخْطُبُ » (مسلم 1409؛ الموطأ 20، 68). وقال ابن عبد البر: وليس للمحرم أن ينكح ولا ينكح غيره ولا يخطب لنفسه ولا لغيره والمرأة والرجل في ذلك سواء (ابن عبد البر، الكافي، ج 1 ص 390). وسائر المحظورات: بعض الثياب والطيب والحلق والرفث والصيد (البخاري 1542؛ البقرة 197؛ المائدة 95).',
      en: '"The muḥrim does not marry, is not given in marriage and does not propose" (Muslim 1409; Al-Muwaṭṭa\' 20, 68). Ibn \'Abd al-Barr: he does not marry, does not marry off another, and does not propose either for himself or for another, "and woman and man are equal in this" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 390). The other prohibitions: certain garments, perfume, shaving, relations and hunting (al-Bukhārī 1542; Al-Baqara 197; Al-Ma\'ida 95).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'mahdhurat',
  },
  {
    id: 'hajj-mahdhurat-002',
    question: {
      fr: 'Que ne porte pas la femme en iḥrām ?',
      ar: 'ما الذي لا تلبسه المرأة المحرمة؟',
      en: 'What does the woman in iḥrām not wear?',
    },
    options: [
      { id: 'a', text: { fr: 'Ses vêtements habituels', ar: 'ثيابها المعتادة', en: 'Her usual clothes' } },
      { id: 'b', text: { fr: 'Des vêtements de couleur', ar: 'الثياب الملونة', en: 'Coloured clothes' } },
      { id: 'c', text: { fr: 'Le niqab et les gants', ar: 'النقاب والقفازين', en: 'The niqab and gloves' } },
      { id: 'd', text: { fr: 'Des chaussures', ar: 'الأحذية', en: 'Shoes' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« La femme en iḥrām ne porte pas le niqab ni les gants » (al-Bukhārī 1838) ; elle garde ses vêtements, et son iḥrām est dans son visage et ses mains (Risāla d\'Ibn Abī Zayd, p. 76). Si elle veut se cacher des hommes : « Il n\'y a pas de mal à ce qu\'elle laisse retomber son vêtement sur son visage pour se couvrir ; qu\'elle le fasse descendre depuis le haut de sa tête, sans le relever sous le menton ni l\'attacher sur sa tête avec une épingle ou autre chose » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 388).',
      ar: 'قال النبي ﷺ: « وَلاَ تَنْتَقِبِ الْمَرْأَةُ الْمُحْرِمَةُ وَلاَ تَلْبَسِ الْقُفَّازَيْنِ » (البخاري 1838)، وإحرام المرأة في وجهها وكفيها (رسالة ابن أبي زيد، ص 76). فإن أرادت الستر: ولا بأس بسدل ثوبها على وجهها لتستره من غيرها ولتسدله من فوق رأسها ولا ترفعه من تحت ذقنها ولا تشده على رأسها بإبرة ولا غيرها (ابن عبد البر، الكافي، ج 1 ص 388).',
      en: '"The woman in iḥrām does not wear the niqab or gloves" (al-Bukhārī 1838); she keeps her clothes, and her iḥrām is in her face and hands (Ibn Abī Zayd, ar-Risāla, p. 76). If she wants to screen herself from men: "There is no harm in her letting her garment fall over her face to cover it; let her lower it from the top of her head, without raising it from under her chin or fastening it on her head with a pin or anything else" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 388).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'mahdhurat',
  },
  {
    id: 'hajj-mahdhurat-003',
    question: {
      fr: 'Que doit celui qui, en iḥrām, tue délibérément un gibier ?',
      ar: 'ماذا على المحرم إذا قتل صيدا متعمدا؟',
      en: 'What does one owe who, in iḥrām, deliberately kills game?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien, s\'il en mange', ar: 'لا شيء إن أكله', en: 'Nothing, if he eats it' } },
      { id: 'b', text: { fr: 'Une compensation : une bête semblable jugée par deux hommes intègres, ou nourrir des pauvres, ou l\'équivalent en jeûne', ar: 'جزاء مثل ما قتل من النعم يحكم به ذوا عدل، أو كفارة طعام مساكين، أو عدل ذلك صياما', en: 'A compensation: a similar animal judged by two just men, or feeding the poor, or the equivalent in fasting' } },
      { id: 'c', text: { fr: 'Refaire son Hajj', ar: 'إعادة الحج', en: 'Repeating his Hajj' } },
      { id: 'd', text: { fr: 'Une amende en argent', ar: 'غرامة مالية', en: 'A money fine' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Ne tuez pas de gibier pendant que vous êtes en état d\'Ihram. Quiconque parmi vous en tue délibérément, qu\'il compense alors, soit par quelque bête de troupeau, semblable à ce qu\'il a tué, d\'après le jugement de deux personnes intègres parmi vous » [Al-Ma\'ida : 95]. Ibn Abī Zayd : deux juristes intègres jugent du semblable ; il peut choisir à la place « une expiation en nourriture pour des pauvres, en regardant la valeur du gibier en nourriture et en la donnant en aumône, ou l\'équivalent en jeûne, en jeûnant un jour pour chaque mudd » (Risāla d\'Ibn Abī Zayd, p. 77-78). Il n\'en mange pas : la compensation du gibier fait partie des quatre offrandes dont on ne mange pas (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 403).',
      ar: '﴿ لَا تَقْتُلُوا الصَّيْدَ وَأَنْتُمْ حُرُمٌ ۚ وَمَنْ قَتَلَهُ مِنْكُمْ مُتَعَمِّدًا فَجَزَاءٌ مِثْلُ مَا قَتَلَ مِنَ النَّعَمِ يَحْكُمُ بِهِ ذَوَا عَدْلٍ مِنْكُمْ ﴾ [المائدة: 95]. وقال ابن أبي زيد: وله أن يختار ذلك أو كفارة طعام مساكين أن ينظر إلى قيمة الصيد طعاما فيتصدق به أو عدل ذلك صياما أن يصوم عن كل مد يوما (رسالة ابن أبي زيد، ص 77-78). ولا يأكل منه، فجزاء الصيد من الأربعة التي لا يؤكل منها (ابن عبد البر، الكافي، ج 1 ص 403).',
      en: '"Do not kill game while you are in the state of ihram. And whoever of you kills it intentionally - the penalty is an equivalent from sacrificial animals to what he killed, as judged by two just men among you" [Al-Ma\'ida : 95]. Ibn Abī Zayd: two just jurists judge the equivalent; he may choose instead "an expiation of feeding the poor, by assessing the value of the game in food and giving it in charity, or its equivalent in fasting, fasting one day for each mudd" (Ibn Abī Zayd, ar-Risāla, p. 77-78). He does not eat from it: the compensation for game is one of the four offerings from which one does not eat (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 403).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'mahdhurat',
  },
];

// ============================================
// Questions - Fidya et Expiations - NOUVEAU
// ============================================

const fidyaQuestions: ExamQuestion[] = [
  {
    id: 'hajj-fidya-001',
    question: {
      fr: 'Ka\'b ibn \'Ujra, en iḥrām, dut se raser à cause d\'une gêne à la tête. Quel rachat le Prophète ﷺ lui laissa-t-il choisir ?',
      ar: 'اضطر كعب بن عجرة وهو محرم إلى حلق رأسه لأذى. فبم خيّره النبي ﷺ؟',
      en: 'Ka\'b ibn \'Ujra, in iḥrām, had to shave because of an ailment of the head. Which ransom did the Prophet ﷺ let him choose?',
    },
    options: [
      { id: 'a', text: { fr: 'Jeûner trois jours, ou nourrir six pauvres, ou sacrifier un mouton', ar: 'صيام ثلاثة أيام، أو إطعام ستة مساكين، أو ذبح شاة', en: 'Fasting three days, or feeding six poor people, or sacrificing a sheep' } },
      { id: 'b', text: { fr: 'Jeûner deux mois consécutifs', ar: 'صيام شهرين متتابعين', en: 'Fasting two consecutive months' } },
      { id: 'c', text: { fr: 'Refaire son Hajj', ar: 'إعادة الحج', en: 'Repeating his Hajj' } },
      { id: 'd', text: { fr: 'Rien : c\'était une nécessité', ar: 'لا شيء لأنه مضطر', en: 'Nothing: it was a necessity' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Rase ta tête et jeûne trois jours, ou nourris six pauvres, ou sacrifie un mouton » (al-Bukhārī 1814, 1816) : c\'est le rachat du verset « par un Siyâm ou par une aumône ou par un sacrifice » [Al-Baqara : 196]. Ibn \'Abd al-Barr : deux mudd de blé pour chaque pauvre, « et il a le choix en tout cela ; s\'il veut, il le fait où il veut » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 389). Il ne mange pas de cette fidya (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 403).',
      ar: 'قال النبي ﷺ: « احْلِقْ رَأْسَكَ وَصُمْ ثَلاَثَةَ أَيَّامٍ، أَوْ أَطْعِمْ سِتَّةَ مَسَاكِينَ، أَوِ انْسُكْ بِشَاةٍ » (البخاري 1814، 1816) [البقرة: 196]. وقال ابن عبد البر: والفدية أن يطعم ستة مساكين مدين من حنطة لكل مسكين أو يصوم ثلاثة أيام أو ينسك بشاة وهو مخير في ذلك كله إن شاء فعل حيث شاء (ابن عبد البر، الكافي، ج 1 ص 389)، ولا يأكل من فدية الأذى (ابن عبد البر، الكافي، ج 1 ص 403).',
      en: '"Shave your head and fast three days, or feed six poor people, or sacrifice a sheep" (al-Bukhārī 1814, 1816): the ransom of the verse "of fasting [three days] or charity or sacrifice" [Al-Baqara : 196]. Ibn \'Abd al-Barr: two mudd of wheat for each poor person, "and he has the choice in all of that; if he wishes, he does it wherever he wishes" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 389). He does not eat from this fidya (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 403).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'fidya',
  },
  {
    id: 'hajj-fidya-002',
    question: {
      fr: 'Que signifie « rafath », interdit au pèlerin dans le verset « point de rapport sexuel (rafath), point de perversité, point de dispute », selon Mālik ?',
      ar: 'ما معنى الرفث في قوله تعالى ﴿ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ ﴾ عند مالك؟',
      en: 'What does "rafath", forbidden to the pilgrim in the verse "no sexual relations (rafath), no disobedience and no disputing", mean according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Les rapports avec les femmes', ar: 'إصابة النساء', en: 'Relations with women' } },
      { id: 'b', text: { fr: 'Le commerce', ar: 'التجارة', en: 'Trade' } },
      { id: 'c', text: { fr: 'Le sommeil', ar: 'النوم', en: 'Sleep' } },
      { id: 'd', text: { fr: 'La lecture du Coran à voix haute', ar: 'الجهر بالقرآن', en: 'Reciting the Quran aloud' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Si l\'on se décide de l\'accomplir, alors point de rapport sexuel, point de perversité, point de dispute pendant le pèlerinage » [Al-Baqara : 197] ; Mālik — c\'est son explication, non un hadith du Prophète ﷺ — dit : « le rafath, c\'est le rapport avec les femmes » (Al-Muwaṭṭa\' 20, 170). Ibn \'Abd al-Barr : celui qui est en iḥrām pour un Hajj ou une \'Umra ne s\'unit pas à sa femme « et ne prend d\'elle aucun plaisir, même si elle n\'est pas en iḥrām » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 396).',
      ar: '﴿ فَمَنْ فَرَضَ فِيهِنَّ الْحَجَّ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ ﴾ [البقرة: 197]، وقال مالك، وهذا تفسيره لا حديث عن النبي ﷺ: « فَالرَّفَثُ إِصَابَةُ النِّسَاءِ » (الموطأ 20، 170). وقال ابن عبد البر: ومن أحرم بحج أو عمرة فليس له أن يطأ امرأته ولا يتلذذ منها بشيء وإن لم تكن محرمة (ابن عبد البر، الكافي، ج 1 ص 396).',
      en: '"whoever has made Hajj obligatory upon himself therein [by entering the state of ihram], there is [to be for him] no sexual relations and no disobedience and no disputing during Hajj" [Al-Baqara : 197]; Mālik — this is his explanation, not a hadith of the Prophet ﷺ — said: "rafath is relations with women" (Al-Muwaṭṭa\' 20, 170). Ibn \'Abd al-Barr: whoever is in iḥrām for Hajj or \'Umra does not lie with his wife "and takes no pleasure from her in anything, even if she is not in iḥrām" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 396).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'fidya',
  },
  {
    id: 'hajj-fidya-003',
    question: {
      fr: 'Un mufrid (ou un qārin) arrive à La Mecque largement à temps, mais délaisse volontairement le ṭawāf d\'arrivée (qudūm) et part à Minā. Que doit-il selon Mālik ?',
      ar: 'مفرد (أو قارن) قدم مكة والوقت واسع، فترك طواف القدوم عامدا وخرج إلى منى. فما عليه عند مالك؟',
      en: 'A mufrid (or qārin) arrives in Mecca with plenty of time, but deliberately skips the arrival ṭawāf (qudūm) and goes to Minā. What does he owe according to Mālik?',
    },
    options: [
      { id: 'a', text: { fr: 'Il fait le ṭawāf et le sa\'y à son retour de Minā, et offre un hady (un sang)', ar: 'يطوف ويسعى إذا رجع من منى ويهدي هديا', en: 'He performs ṭawāf and sa\'y on his return from Minā, and offers a hady (a blood-sacrifice)' } },
      { id: 'b', text: { fr: 'Rien : ce ṭawāf est facultatif pour tous', ar: 'لا شيء عليه، فهو تطوع للجميع', en: 'Nothing: this ṭawāf is optional for everyone' } },
      { id: 'c', text: { fr: 'Son Hajj est annulé', ar: 'بطل حجه', en: 'His Hajj is void' } },
      { id: 'd', text: { fr: 'Il nourrit soixante pauvres', ar: 'يطعم ستين مسكينا', en: 'He feeds sixty poor people' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le mufrid et le qārin doivent le ṭawāf d\'arrivée : Ibn al-Qāsim et Ibn \'Abd al-Ḥakam rapportent de Mālik que « le ṭawāf d\'arrivée est un ṭawāf obligatoire, et le ṭawāf al-ifāḍa est obligatoire » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 360). « S\'il délaisse le ṭawāf d\'entrée sans être murāhiq, et part à Minā en le délaissant exprès, il fait le ṭawāf et le sa\'y à son retour de Minā, et il offre un hady » (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 370) ; « la parole de Mālik n\'a jamais varié » sur ce sang (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 406). Le murāhiq, arrivé si tard qu\'il craint de manquer \'Arafa, le laisse sans rien devoir (Ibn \'Abd al-Barr, al-Kāfī, t. 1, p. 369).',
      ar: 'روى ابن القاسم وابن عبد الحكم عن مالك: أن طواف القدوم طواف واجب وطواف الإفاضة واجب (ابن عبد البر، الكافي، ج 1 ص 360). وإن ترك طواف الدخول وهو غير مراهق وخرج إلى منى عامدا لتركه طاف وسعى إذا انصرف من منى وأهدى هديا (ابن عبد البر، الكافي، ج 1 ص 370)، ولم يختلف قول مالك في وجوب الدم على من ترك طواف القدوم عامدا (ابن عبد البر، الكافي، ج 1 ص 406). أما المراهق الذي يخشى فوات عرفة فيتركه ولا شيء عليه (ابن عبد البر، الكافي، ج 1 ص 369).',
      en: 'The mufrid and the qārin owe the arrival ṭawāf: Ibn al-Qāsim and Ibn \'Abd al-Ḥakam report from Mālik that "the arrival ṭawāf is an obligatory ṭawāf, and ṭawāf al-ifāḍa is obligatory" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 360). "If he omits the entry ṭawāf without being murāhiq, and goes to Minā omitting it deliberately, he performs ṭawāf and sa\'y when he returns from Minā, and offers a hady" (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 370); "Mālik\'s view never varied" on this blood-sacrifice (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 406). The murāhiq, arriving so late that he fears missing \'Arafa, leaves it and owes nothing (Ibn \'Abd al-Barr, al-Kāfī, vol. 1, p. 369).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'fidya',
  },
];

// ============================================
// Assemblage de l'examen COMPLET
// ============================================

const allQuestions: ExamQuestion[] = [
  ...definitionQuestions,    // 4 questions
  ...conditionsQuestions,    // 4 questions
  ...typesQuestions,         // 4 questions
  ...ihramQuestions,         // 4 questions
  ...ritesQuestions,         // 6 questions
  ...omraQuestions,          // 4 questions
  ...mahdhuratQuestions,     // 3 questions (NOUVEAU)
  ...fidyaQuestions,         // 3 questions (NOUVEAU)
  // Total : 32 questions
];

export const examHajjFinal: ExamConfig = {
  id: 'exam-hajj-final',
  type: 'course',
  level: 'intermediate',
  title: {
    fr: 'Examen Complet - Fiqh du Hajj',
    ar: 'الامتحان الشامل - فقه الحج',
    en: 'Complete Exam - Fiqh of Hajj',
  },
  description: {
    fr: 'Examen de 26 questions sélectionnées aléatoirement parmi une banque de 32 questions. Couvre le Hajj et la Omra.',
    ar: 'امتحان من 26 سؤالاً يتم اختيارها عشوائياً من بنك يضم 32 سؤالاً. يغطي الحج والعمرة.',
    en: 'Exam with 26 questions randomly selected from a pool of 32. Covers Hajj and Umrah.',
  },
  instructions: {
    fr: 'Vous avez 40 minutes pour répondre à 26 questions. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir.',
    ar: 'لديك 40 دقيقة للإجابة على 26 سؤالاً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح.',
    en: 'You have 40 minutes to answer 26 questions. Each question has one correct answer. A score of 70% is required to pass.',
  },
  courseSlug: 'hajj',
  questionPool: allQuestions,
  questionsPerExam: 26,
  categoryConfig: [
    { category: 'definition', count: 3 },
    { category: 'conditions', count: 3 },
    { category: 'types', count: 3 },
    { category: 'ihram', count: 4 },
    { category: 'rites', count: 5 },
    { category: 'omra', count: 3 },
    { category: 'mahdhurat', count: 3 },
    { category: 'fidya', count: 2 },
  ],
  questions: [],
  duration: 40,
  passingScore: 70,
  maxAttempts: 5,
  shuffleQuestions: true,
  shuffleOptions: true,
  showAnswersAfter: 'complete',
  hasCertificate: true,
  certificateName: {
    fr: 'Certificat de réussite - Fiqh al-Hajj',
    ar: 'شهادة النجاح - فقه الحج',
    en: 'Certificate of Achievement - Fiqh al-Hajj',
  },
  createdAt: '2026-01-31',
};

export default examHajjFinal;
