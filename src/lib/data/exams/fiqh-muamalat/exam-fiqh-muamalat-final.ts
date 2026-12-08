/**
 * Examen Final - Fiqh des Transactions (Mu'amalat)
 *
 * Relu le 8 décembre 2026 sur le cours vérifié (fiqh-muamalat, 15 leçons) : mêmes
 * 30 identifiants, catégories, niveaux et points ; chaque explication cite sa
 * preuve (Coran, hadith authentique numéroté, résolutions de l'Académie
 * internationale du fiqh islamique citées par le cours : n° 9, 10, 21, 30, 40-41,
 * 53, 63, 65, 85, 86, 102, 110, 136, 237). Retirés : « lā ḍarar wa lā ḍirār »
 * (Ibn Mājah, retiré du cours), « consensus des savants contemporains » non
 * sourcé, staking, NFT, DeFi et gig economy (remplacés par des questions sur
 * les mêmes enjeux, tranchées par les textes ou par l'Académie).
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Questions - Principes Généraux
// ============================================

const principesQuestions: ExamQuestion[] = [
  {
    id: 'muamalat-principes-001',
    question: {
      fr: 'Quelle est la règle de base dans les transactions (Mu\'amalat) en Islam ?',
      ar: 'ما الأصل في المعاملات في الإسلام؟',
      en: 'What is the base rule in transactions (Mu\'amalat) in Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'Tout est interdit sauf ce qui est explicitement permis', ar: 'الأصل التحريم إلا ما أُبيح', en: 'Everything is forbidden except what is explicitly permitted' } },
      { id: 'b', text: { fr: 'Le commerce est permis, sauf ce que les textes interdisent', ar: 'البيع حلال إلا ما حرّمته النصوص', en: 'Trade is permitted, except what the texts forbid' } },
      { id: 'c', text: { fr: 'Tout est obligatoire', ar: 'كل شيء واجب', en: 'Everything is obligatory' } },
      { id: 'd', text: { fr: 'Aucune règle particulière', ar: 'لا قاعدة خاصة', en: 'No particular rule' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Allah a rendu licite le commerce, et illicite l\'intérêt » [Al-Baqara : 275] ; « Ô les croyants ! Que les uns d\'entre vous ne mangent pas les biens des autres illégalement. Mais qu\'il y ait du négoce (légal), entre vous, par consentement mutuel » [An-Nisa : 29].',
      ar: '﴿ وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا ﴾ [البقرة: 275]، ﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ إِلَّا أَنْ تَكُونَ تِجَارَةً عَنْ تَرَاضٍ مِنْكُمْ ﴾ [النساء: 29].',
      en: '"Allah has permitted trade and has forbidden interest" [Al-Baqara : 275]; "O you who have believed, do not consume one another\'s wealth unjustly but only [in lawful] business by mutual consent" [An-Nisa : 29].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'principes',
  },
  {
    id: 'muamalat-principes-002',
    question: {
      fr: 'Que dit le Prophète ﷺ du vendeur et de l\'acheteur qui disent vrai et exposent les défauts ?',
      ar: 'ماذا قال النبي ﷺ في البيّعين إذا صدقا وبيّنا؟',
      en: 'What did the Prophet ﷺ say about the seller and buyer who are truthful and disclose defects?',
    },
    options: [
      { id: 'a', text: { fr: 'Leur vente est bénie ; s\'ils mentent et cachent, la bénédiction en est effacée', ar: 'بورك لهما في بيعهما، وإن كتما وكذبا محقت بركة بيعهما', en: 'Their sale is blessed; if they lie and conceal, its blessing is erased' } },
      { id: 'b', text: { fr: 'Qu\'ils perdent leur profit', ar: 'يخسران ربحهما', en: 'That they lose their profit' } },
      { id: 'c', text: { fr: 'Qu\'ils doivent payer une aumône', ar: 'عليهما صدقة', en: 'That they must pay a charity' } },
      { id: 'd', text: { fr: 'Rien de particulier', ar: 'لا شيء خاص', en: 'Nothing in particular' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Les deux contractants ont le choix tant qu\'ils ne se sont pas séparés ; s\'ils disent vrai et exposent, leur vente est bénie ; s\'ils cachent et mentent, la bénédiction de leur vente est effacée » (al-Bukhārī 2110, Muslim 1532) ; « celui qui triche n\'est pas des miens » (Muslim 102).',
      ar: 'قال النبي ﷺ: « الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا، فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا » (البخاري 2110، مسلم 1532)، و« مَنْ غَشَّ فَلَيْسَ مِنِّي » (مسلم 102).',
      en: '"The two parties have the option as long as they have not separated; if they are truthful and disclose, their sale is blessed; if they conceal and lie, the blessing of their sale is erased" (al-Bukhārī 2110, Muslim 1532); "whoever cheats is not of me" (Muslim 102).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'principes',
  },
  {
    id: 'muamalat-principes-003',
    question: {
      fr: 'Qu\'est-ce que le Rida (consentement mutuel) dans les contrats ?',
      ar: 'ما هو الرضا في العقود؟',
      en: 'What is Rida (mutual consent) in contracts?',
    },
    options: [
      { id: 'a', text: { fr: 'Une formalité optionnelle', ar: 'شكلية اختيارية', en: 'An optional formality' } },
      { id: 'b', text: { fr: 'La signature uniquement', ar: 'التوقيع فقط', en: 'Signature only' } },
      { id: 'c', text: { fr: 'Le consentement libre des deux parties, condition de validité essentielle', ar: 'موافقة الطرفين الحرة، شرط أساسي للصحة', en: 'Free consent of both parties, essential validity condition' } },
      { id: 'd', text: { fr: 'L\'accord du juge', ar: 'موافقة القاضي', en: 'Judge\'s agreement' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« …qu\'il y ait du négoce (légal), entre vous, par consentement mutuel » [An-Nisa : 29] : la contrainte invalide le consentement.',
      ar: '﴿ إِلَّا أَنْ تَكُونَ تِجَارَةً عَنْ تَرَاضٍ مِنْكُمْ ﴾ [النساء: 29].',
      en: '"…but only [in lawful] business by mutual consent" [An-Nisa : 29]: coercion voids consent.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'principes',
  },
];

// ============================================
// Questions - Vente (Bay')
// ============================================

const venteQuestions: ExamQuestion[] = [
  {
    id: 'muamalat-vente-001',
    question: {
      fr: 'Quels sont les piliers (Arkan) essentiels d\'une vente valide ?',
      ar: 'ما هي أركان البيع الصحيح؟',
      en: 'What are the essential pillars (Arkan) of a valid sale?',
    },
    options: [
      { id: 'a', text: { fr: 'Vendeur uniquement', ar: 'البائع فقط', en: 'Seller only' } },
      { id: 'b', text: { fr: 'Le témoin seulement', ar: 'الشاهد فقط', en: 'Witness only' } },
      { id: 'c', text: { fr: 'Le contrat écrit', ar: 'العقد المكتوب', en: 'Written contract' } },
      { id: 'd', text: { fr: 'Contractants (vendeur, acheteur), objet (Mabi\'), prix (Thaman), formule (Sighah)', ar: 'العاقدان (بائع، مشتري)، المبيع، الثمن، الصيغة', en: 'Contracting parties (seller, buyer), object (Mabi\'), price (Thaman), formula (Sighah)' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Deux contractants consentants [An-Nisa : 29], un objet connu et livrable — le Prophète ﷺ interdit la vente au caillou et la vente d\'incertitude (Muslim 1513) —, un prix connu, et l\'offre et l\'acceptation qui expriment l\'accord.',
      ar: 'متعاقدان راضيان [النساء: 29]، ومبيع معلوم مقدور على تسليمه، وقد نهى النبي ﷺ عن بيع الحصاة وعن بيع الغرر (مسلم 1513)، وثمن معلوم، وصيغة.',
      en: 'Two consenting parties [An-Nisa : 29], a known and deliverable object — the Prophet ﷺ forbade the pebble sale and the sale of uncertainty (Muslim 1513) —, a known price, and the offer and acceptance expressing agreement.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'vente',
  },
  {
    id: 'muamalat-vente-002',
    question: {
      fr: 'Qu\'est-ce que le Khiyar (option de rétractation) dans la vente ?',
      ar: 'ما هو الخيار في البيع؟',
      en: 'What is Khiyar (option to withdraw) in a sale?',
    },
    options: [
      { id: 'a', text: { fr: 'Une obligation de garder le bien', ar: 'وجوب الاحتفاظ بالسلعة', en: 'An obligation to keep the good' } },
      { id: 'b', text: { fr: 'Le droit de valider ou annuler le contrat pendant une période', ar: 'حق إمضاء العقد أو فسخه خلال مدة', en: 'The right to validate or cancel the contract during a period' } },
      { id: 'c', text: { fr: 'L\'augmentation du prix', ar: 'زيادة السعر', en: 'Price increase' } },
      { id: 'd', text: { fr: 'La vente forcée', ar: 'البيع القسري', en: 'Forced sale' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Les deux contractants ont le choix tant qu\'ils ne se sont pas séparés » (al-Bukhārī 2110, Muslim 1532) : c\'est l\'option de la séance ; le cours présente aussi l\'option stipulée et celle du défaut.',
      ar: 'قال النبي ﷺ: « الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا » (البخاري 2110، مسلم 1532).',
      en: '"The two parties have the option as long as they have not separated" (al-Bukhārī 2110, Muslim 1532): the option of the session; the course also presents the stipulated option and the option for defect.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'vente',
  },
  {
    id: 'muamalat-vente-003',
    question: {
      fr: 'Qu\'est-ce que la vente Salam ?',
      ar: 'ما هو بيع السَّلَم؟',
      en: 'What is Salam sale?',
    },
    options: [
      { id: 'a', text: { fr: 'Paiement anticipé pour livraison future d\'un bien décrit précisément', ar: 'دفع مقدم لتسليم مستقبلي لسلعة موصوفة بدقة', en: 'Advance payment for future delivery of a precisely described good' } },
      { id: 'b', text: { fr: 'Vente au comptant immédiate', ar: 'بيع نقدي فوري', en: 'Immediate cash sale' } },
      { id: 'c', text: { fr: 'Vente de biens inconnus', ar: 'بيع سلع مجهولة', en: 'Sale of unknown goods' } },
      { id: 'd', text: { fr: 'Échange de monnaies', ar: 'صرف العملات', en: 'Currency exchange' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Celui qui avance le prix pour quelque chose, qu\'il le fasse pour une mesure connue, un poids connu, jusqu\'à un terme connu » (al-Bukhārī 2240, Muslim 1604) ; les Compagnons pratiquaient le salam (al-Bukhārī 2242).',
      ar: 'قال النبي ﷺ: « مَنْ أَسْلَفَ فِي شَىْءٍ فَفِي كَيْلٍ مَعْلُومٍ، وَوَزْنٍ مَعْلُومٍ، إِلَى أَجَلٍ مَعْلُومٍ » (البخاري 2240، مسلم 1604)، وكان الصحابة يسلفون (البخاري 2242).',
      en: '"Whoever pays in advance for something, let him do so for a known measure, a known weight, until a known term" (al-Bukhārī 2240, Muslim 1604); the Companions practised salam (al-Bukhārī 2242).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'vente',
  },
];

// ============================================
// Questions - Riba (Usure)
// ============================================

const ribaQuestions: ExamQuestion[] = [
  {
    id: 'muamalat-riba-001',
    question: {
      fr: 'Qu\'est-ce que le Riba ?',
      ar: 'ما هو الربا؟',
      en: 'What is Riba?',
    },
    options: [
      { id: 'a', text: { fr: 'Un type de commerce licite', ar: 'نوع من التجارة المباحة', en: 'A type of permissible trade' } },
      { id: 'b', text: { fr: 'Le profit commercial normal', ar: 'الربح التجاري العادي', en: 'Normal commercial profit' } },
      { id: 'c', text: { fr: 'L\'excédent injustifié dans un échange, interdit par Allah', ar: 'الزيادة غير المبررة في التبادل، حرّمها الله', en: 'Unjustified excess in an exchange, forbidden by Allah' } },
      { id: 'd', text: { fr: 'Une taxe gouvernementale', ar: 'ضريبة حكومية', en: 'A government tax' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Ils disent : «Le commerce est tout à fait comme l\'intérêt» Alors qu\'Allah a rendu licite le commerce, et illicite l\'intérêt » [Al-Baqara : 275].',
      ar: '﴿ ذَٰلِكَ بِأَنَّهُمْ قَالُوا إِنَّمَا الْبَيْعُ مِثْلُ الرِّبَا ۗ وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا ﴾ [البقرة: 275].',
      en: '"That is because they say, \'Trade is [just] like interest.\' But Allah has permitted trade and has forbidden interest" [Al-Baqara : 275].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'riba',
  },
  {
    id: 'muamalat-riba-002',
    question: {
      fr: 'Quels sont les deux types principaux de Riba ?',
      ar: 'ما نوعا الربا الرئيسيان؟',
      en: 'What are the two main types of Riba?',
    },
    options: [
      { id: 'a', text: { fr: 'Riba Halal et Riba Haram', ar: 'ربا حلال وربا حرام', en: 'Halal Riba and Haram Riba' } },
      { id: 'b', text: { fr: 'Riba petit et Riba grand', ar: 'ربا صغير وربا كبير', en: 'Small Riba and big Riba' } },
      { id: 'c', text: { fr: 'Riba ancien et Riba moderne', ar: 'ربا قديم وربا حديث', en: 'Old Riba and new Riba' } },
      { id: 'd', text: { fr: 'Riba al-Fadl (excédent) et Riba an-Nasi\'ah (délai)', ar: 'ربا الفضل وربا النسيئة', en: 'Riba al-Fadl (excess) and Riba an-Nasi\'ah (delay)' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'L\'excédent : échanger un bien usuraire contre son semblable avec une différence ; le délai : différer la remise de l\'un d\'eux, alors que le hadith exige l\'échange « de main à main » (Muslim 1587).',
      ar: 'ربا الفضل: التفاضل في الصنف الواحد، وربا النسيئة: تأخير القبض، والحديث يشترط « يَدًا بِيَدٍ » (مسلم 1587).',
      en: 'Surplus: exchanging a usurious good for its like with a difference; delay: postponing the handover of one of them, whereas the hadith requires exchange "hand to hand" (Muslim 1587).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'riba',
  },
  {
    id: 'muamalat-riba-003',
    question: {
      fr: 'Quels sont les 6 biens "ribawi" mentionnés dans le hadith ?',
      ar: 'ما الأصناف الستة الربوية المذكورة في الحديث؟',
      en: 'What are the 6 "ribawi" items mentioned in the hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Voitures, maisons, terrains, bateaux, avions, trains', ar: 'سيارات، منازل، أراضٍ، سفن، طائرات، قطارات', en: 'Cars, houses, lands, boats, planes, trains' } },
      { id: 'b', text: { fr: 'Or, argent, blé, orge, dattes, sel', ar: 'الذهب، الفضة، البُر، الشعير، التمر، الملح', en: 'Gold, silver, wheat, barley, dates, salt' } },
      { id: 'c', text: { fr: 'Eau, air, feu, terre, bois, pierre', ar: 'ماء، هواء، نار، تراب، خشب، حجر', en: 'Water, air, fire, earth, wood, stone' } },
      { id: 'd', text: { fr: 'Vêtements, nourriture, logement, transport, santé, éducation', ar: 'ملابس، طعام، سكن، نقل، صحة، تعليم', en: 'Clothes, food, housing, transport, health, education' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« L\'or contre l\'or, l\'argent contre l\'argent, le blé contre le blé, l\'orge contre l\'orge, les dattes contre les dattes, le sel contre le sel, égal pour égal, de main à main » (Muslim 1587).',
      ar: 'قال النبي ﷺ: « الذَّهَبُ بِالذَّهَبِ وَالْفِضَّةُ بِالْفِضَّةِ وَالْبُرُّ بِالْبُرِّ وَالشَّعِيرُ بِالشَّعِيرِ وَالتَّمْرُ بِالتَّمْرِ وَالْمِلْحُ بِالْمِلْحِ مِثْلاً بِمِثْلٍ سَوَاءً بِسَوَاءٍ يَدًا بِيَدٍ » (مسلم 1587).',
      en: '"Gold for gold, silver for silver, wheat for wheat, barley for barley, dates for dates, salt for salt, like for like, equal for equal, hand to hand" (Muslim 1587).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'riba',
  },
  {
    id: 'muamalat-riba-004',
    question: {
      fr: 'Les intérêts bancaires conventionnels sont-ils du Riba ?',
      ar: 'هل الفوائد البنكية التقليدية ربا؟',
      en: 'Are conventional bank interest rates Riba?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui : l\'Académie internationale du fiqh islamique a jugé que toute augmentation stipulée sur un prêt est une usure interdite', ar: 'نعم: قرر المجمع أن كل زيادة مشروطة على القرض ربا محرم', en: 'Yes: the International Islamic Fiqh Academy ruled that any stipulated increase on a loan is forbidden usury' } },
      { id: 'b', text: { fr: 'Non, car les banques sont modernes', ar: 'لا، لأن البنوك حديثة', en: 'No, because banks are modern' } },
      { id: 'c', text: { fr: 'Seulement au-dessus de 10%', ar: 'فقط فوق 10%', en: 'Only above 10%' } },
      { id: 'd', text: { fr: 'Ça dépend de l\'intention', ar: 'يعتمد على النية', en: 'It depends on intention' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'l\'Académie internationale du fiqh islamique a décidé que toute augmentation ou intérêt sur un prêt dès le début du contrat, ou sur une dette échue en contrepartie d\'un délai, est une usure interdite (résolution n° 10, 2ᵉ session, Djeddah, 1985) ; les dépôts qui rapportent des intérêts dans les banques usuraires sont des prêts usuraires interdits (résolution n° 86, 9ᵉ session, Abou Dhabi, 1995).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن كل زيادة أو فائدة على الدين الذي حل أجله مقابل تأجيله، وكذلك الزيادة المشروطة على القرض منذ بداية العقد، ربا محرم (القرار رقم 10، الدورة الثانية، جدة، 1985)، وأن الودائع ذات الفائدة قروض ربوية محرمة (القرار رقم 86، الدورة التاسعة، أبوظبي، 1995).',
      en: 'the International Islamic Fiqh Academy ruled that any increase or interest on a loan from the start of the contract, or on a due debt in exchange for a delay, is forbidden usury (resolution no. 10, 2nd session, Jeddah, 1985); interest-bearing deposits in usurious banks are forbidden usurious loans (resolution no. 86, 9th session, Abu Dhabi, 1995).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'riba',
  },
];

// ============================================
// Questions - Contrats Islamiques
// ============================================

const contratsQuestions: ExamQuestion[] = [
  {
    id: 'muamalat-contrats-001',
    question: {
      fr: 'Qu\'est-ce que le contrat Mudaraba ?',
      ar: 'ما هو عقد المضاربة؟',
      en: 'What is a Mudaraba contract?',
    },
    options: [
      { id: 'a', text: { fr: 'Un prêt avec intérêt', ar: 'قرض بفائدة', en: 'A loan with interest' } },
      { id: 'b', text: { fr: 'Location de maison', ar: 'إيجار منزل', en: 'House rental' } },
      { id: 'c', text: { fr: 'Partenariat où l\'un fournit le capital, l\'autre le travail ; profits partagés, pertes au capital', ar: 'شراكة يقدم أحدهما المال والآخر العمل؛ الربح مشترك والخسارة على رأس المال', en: 'Partnership where one provides capital, the other work; profits shared, losses on capital' } },
      { id: 'd', text: { fr: 'Vente à crédit', ar: 'بيع بالتقسيط', en: 'Credit sale' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Dans la moudaraba, l\'un apporte le capital, l\'autre le travail ; le gérant ne garantit pas le capital, et l\'on ne stipule pas un profit calculé en pourcentage du capital (l\'Académie internationale du fiqh islamique, résolution n° 30) : la perte touche le capital, sauf faute du gérant.',
      ar: 'في المضاربة يقدم أحدهما المال والآخر العمل، ولا يضمن المضارب رأس المال، ولا يشترط ربح نسبة من رأس المال (مجمع الفقه الإسلامي الدولي، القرار رقم 30).',
      en: 'In mudāraba, one provides the capital, the other the work; the manager does not guarantee the capital, and no profit calculated as a percentage of capital is stipulated (the International Islamic Fiqh Academy, resolution no. 30): loss falls on the capital, unless the manager is at fault.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'contrats',
  },
  {
    id: 'muamalat-contrats-002',
    question: {
      fr: 'Qu\'est-ce que le contrat Musharaka ?',
      ar: 'ما هو عقد المشاركة؟',
      en: 'What is a Musharaka contract?',
    },
    options: [
      { id: 'a', text: { fr: 'Un monopole', ar: 'احتكار', en: 'A monopoly' } },
      { id: 'b', text: { fr: 'Donation', ar: 'هبة', en: 'Donation' } },
      { id: 'c', text: { fr: 'Héritage', ar: 'ميراث', en: 'Inheritance' } },
      { id: 'd', text: { fr: 'Partenariat où tous apportent capital et/ou travail ; profits et pertes selon les parts', ar: 'شراكة يساهم فيها الجميع برأس مال و/أو عمل؛ أرباح وخسائر حسب الحصص', en: 'Partnership where all contribute capital and/or work; profits and losses according to shares' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Dans la moucharaka, chacun apporte une part du capital ; profits selon l\'accord, pertes selon les parts. Le rachat progressif des parts est permis s\'il se fait au prix du marché ou au prix convenu le jour de la vente, par des ventes distinctes (l\'Académie internationale du fiqh islamique, résolution n° 136).',
      ar: 'في المشاركة يقدم كل شريك حصة من رأس المال، والربح على ما اتفقا والخسارة بقدر الحصص، وتجوز المشاركة المتناقصة إذا كان البيع بالقيمة السوقية أو بما يتفقان عليه عند البيع (مجمع الفقه الإسلامي الدولي، القرار رقم 136).',
      en: 'In mushāraka, each partner provides a share of the capital; profits as agreed, losses by shares. Progressive buy-back of shares is permitted if done at market price or the price agreed on the day of sale, through separate sales (the International Islamic Fiqh Academy, resolution no. 136).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'contrats',
  },
  {
    id: 'muamalat-contrats-003',
    question: {
      fr: 'Qu\'est-ce que le contrat Ijara ?',
      ar: 'ما هو عقد الإجارة؟',
      en: 'What is an Ijara contract?',
    },
    options: [
      { id: 'a', text: { fr: 'Vente définitive', ar: 'بيع نهائي', en: 'Final sale' } },
      { id: 'b', text: { fr: 'Location (d\'un bien ou d\'un service) contre un loyer déterminé', ar: 'إيجار (لعين أو خدمة) مقابل أجرة معلومة', en: 'Rental (of a good or service) for a determined rent' } },
      { id: 'c', text: { fr: 'Don gratuit', ar: 'هبة مجانية', en: 'Free gift' } },
      { id: 'd', text: { fr: 'Prêt d\'argent', ar: 'قرض مال', en: 'Money loan' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Prophète ﷺ et Abū Bakr louèrent un guide pour l\'Hégire (al-Bukhārī 2263) ; et Allah sera l\'adversaire de celui qui a engagé un salarié, en a obtenu le travail et ne lui a pas donné son salaire (al-Bukhārī 2227). Pour la location qui finit en vente, la résolution n° 110 exige une location réelle, puis une vente ou une donation distincte.',
      ar: 'استأجر النبي ﷺ وأبو بكر رجلا هاديا خرّيتا (البخاري 2263)، ومن استأجر أجيرا فاستوفى منه ولم يعطه أجره فالله خصمه (البخاري 2227).',
      en: 'The Prophet ﷺ and Abū Bakr hired a guide for the Hijra (al-Bukhārī 2263); and Allah will be the opponent of one who hired a worker, got the work from him and did not pay his wage (al-Bukhārī 2227). For a lease ending in sale, resolution no. 110 requires a real lease, then a separate sale or gift.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'contrats',
  },
  {
    id: 'muamalat-contrats-004',
    question: {
      fr: 'Qu\'est-ce que la Murabaha ?',
      ar: 'ما هي المرابحة؟',
      en: 'What is Murabaha?',
    },
    options: [
      { id: 'a', text: { fr: 'Vente avec déclaration du coût d\'achat + marge de profit connue', ar: 'بيع مع بيان ثمن الشراء + هامش ربح معلوم', en: 'Sale with disclosure of purchase cost + known profit margin' } },
      { id: 'b', text: { fr: 'Vente à perte', ar: 'بيع بخسارة', en: 'Sale at loss' } },
      { id: 'c', text: { fr: 'Échange sans argent', ar: 'تبادل بدون مال', en: 'Exchange without money' } },
      { id: 'd', text: { fr: 'Prêt à intérêt', ar: 'قرض بفائدة', en: 'Interest loan' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'l\'Académie internationale du fiqh islamique a jugé permise la vente « mourabaha à l\'ordonnateur de l\'achat » si la banque achète et reçoit réellement le bien, en porte le risque, puis le revend au client avec une marge connue (résolution n° 40-41, 5ᵉ session, Koweït, 1988). Celui qui achète de la nourriture ne la revend pas avant d\'en avoir pris possession (al-Bukhārī 2136, Muslim 1525).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي جواز بيع المرابحة للآمر بالشراء إذا ملك البائع السلعة وقبضها وتحمل ضمانها ثم باعها بربح معلوم (القرار رقم 40-41، الدورة الخامسة، الكويت، 1988)، ومن ابتاع طعاما فلا يبعه حتى يقبضه (البخاري 2136، مسلم 1525).',
      en: 'the International Islamic Fiqh Academy ruled permissible the "murābaḥa to the purchase orderer" if the bank actually buys and takes possession of the item, bears its risk, then resells it to the client at a known margin (resolution no. 40-41, 5th session, Kuwait, 1988). Whoever buys food does not resell it before taking possession (al-Bukhārī 2136, Muslim 1525).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'contrats',
  },
];

// ============================================
// Questions - Interdictions Commerciales
// ============================================

const interdictionsQuestions: ExamQuestion[] = [
  {
    id: 'muamalat-interdit-001',
    question: {
      fr: 'Qu\'est-ce que le Gharar ?',
      ar: 'ما هو الغرر؟',
      en: 'What is Gharar?',
    },
    options: [
      { id: 'a', text: { fr: 'Un profit normal', ar: 'ربح عادي', en: 'Normal profit' } },
      { id: 'b', text: { fr: 'Une garantie', ar: 'ضمان', en: 'A warranty' } },
      { id: 'c', text: { fr: 'L\'incertitude excessive, le risque inconnu, l\'aléa dans le contrat', ar: 'الجهالة الفاحشة والمخاطرة المجهولة في العقد', en: 'Excessive uncertainty, unknown risk, hazard in contract' } },
      { id: 'd', text: { fr: 'Un contrat écrit', ar: 'عقد مكتوب', en: 'Written contract' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le Prophète ﷺ interdit la vente au caillou et la vente d\'incertitude (gharar) (Muslim 1513), et la vente des fruits avant que leur maturité n\'apparaisse (al-Bukhārī 1486).',
      ar: 'نهى رسول الله ﷺ عن بيع الحصاة وعن بيع الغرر (مسلم 1513)، وعن بيع الثمار حتى يبدو صلاحها (البخاري 1486).',
      en: 'The Prophet ﷺ forbade the pebble sale and the sale of uncertainty (gharar) (Muslim 1513), and the sale of fruits before their ripeness appears (al-Bukhārī 1486).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'interdictions',
  },
  {
    id: 'muamalat-interdit-002',
    question: {
      fr: 'Qu\'est-ce que le Maysir (jeu de hasard) ?',
      ar: 'ما هو الميسر (القمار)؟',
      en: 'What is Maysir (gambling)?',
    },
    options: [
      { id: 'a', text: { fr: 'Un commerce halal', ar: 'تجارة حلال', en: 'Halal commerce' } },
      { id: 'b', text: { fr: 'L\'investissement', ar: 'الاستثمار', en: 'Investment' } },
      { id: 'c', text: { fr: 'Le travail salarié', ar: 'العمل المأجور', en: 'Salaried work' } },
      { id: 'd', text: { fr: 'Toute transaction où le gain dépend du hasard, créant des gagnants et perdants', ar: 'كل معاملة يتوقف الربح فيها على الحظ، فتنتج رابحين وخاسرين', en: 'Any transaction where gain depends on chance, creating winners and losers' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Ô les croyants ! Le vin, le jeu de hasard, les pierres dressées, les flèches de divination ne sont qu\'une abomination, œuvre du Diable. Écartez-vous en, afin que vous réussissiez » [Al-Ma\'ida : 90].',
      ar: '﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنْصَابُ وَالْأَزْلَامُ رِجْسٌ مِنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ لَعَلَّكُمْ تُفْلِحُونَ ﴾ [المائدة: 90].',
      en: '"O you who have believed, indeed, intoxicants, gambling, [sacrificing on] stone alters [to other than Allah], and divining arrows are but defilement from the work of Satan, so avoid it that you may be successful" [Al-Ma\'ida : 90].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'interdictions',
  },
  {
    id: 'muamalat-interdit-003',
    question: {
      fr: 'Qu\'est-ce que l\'Ihtikar (monopole abusif) ?',
      ar: 'ما هو الاحتكار؟',
      en: 'What is Ihtikar (hoarding/monopoly)?',
    },
    options: [
      { id: 'a', text: { fr: 'Vendre à bas prix', ar: 'البيع بسعر منخفض', en: 'Selling at low price' } },
      { id: 'b', text: { fr: 'Stocker des produits essentiels pour créer une pénurie et augmenter les prix', ar: 'تخزين السلع الأساسية لإحداث ندرة ورفع الأسعار', en: 'Hoarding essential goods to create scarcity and raise prices' } },
      { id: 'c', text: { fr: 'Acheter en gros', ar: 'الشراء بالجملة', en: 'Buying wholesale' } },
      { id: 'd', text: { fr: 'Vendre à l\'étranger', ar: 'البيع للخارج', en: 'Selling abroad' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Nul ne stocke [pour faire monter les prix] sinon un pécheur » (Muslim 1605).',
      ar: 'قال النبي ﷺ: « لاَ يَحْتَكِرُ إِلاَّ خَاطِئٌ » (مسلم 1605).',
      en: '"No one hoards [to raise prices] except a sinner" (Muslim 1605).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'interdictions',
  },
  {
    id: 'muamalat-interdit-004',
    question: {
      fr: 'La vente de ce qui est intrinsèquement Haram est-elle permise ?',
      ar: 'هل يجوز بيع ما هو حرام بذاته؟',
      en: 'Is selling what is intrinsically Haram permitted?',
    },
    options: [
      { id: 'a', text: { fr: 'Non : le Prophète ﷺ a interdit la vente du vin, de la bête morte, du porc et des idoles', ar: 'لا: حرّم النبي ﷺ بيع الخمر والميتة والخنزير والأصنام', en: 'No: the Prophet ﷺ forbade selling wine, carrion, pork and idols' } },
      { id: 'b', text: { fr: 'Oui, si le profit va à la charité', ar: 'نعم، إذا ذهب الربح للصدقة', en: 'Yes, if profit goes to charity' } },
      { id: 'c', text: { fr: 'Seulement aux non-musulmans', ar: 'فقط لغير المسلمين', en: 'Only to non-Muslims' } },
      { id: 'd', text: { fr: 'Oui en petites quantités', ar: 'نعم بكميات صغيرة', en: 'Yes in small quantities' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Allah et Son Messager ont interdit la vente du vin, de la bête morte, du porc et des idoles » (al-Bukhārī 2236, Muslim 1581).',
      ar: 'قال النبي ﷺ: « إِنَّ اللَّهَ وَرَسُولَهُ حَرَّمَ بَيْعَ الْخَمْرِ وَالْمَيْتَةِ وَالْخِنْزِيرِ وَالأَصْنَامِ » (البخاري 2236، مسلم 1581).',
      en: '"Allah and His Messenger have forbidden the sale of wine, carrion, pork and idols" (al-Bukhārī 2236, Muslim 1581).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'interdictions',
  },
];

// ============================================
// Questions - Finance Islamique Moderne
// ============================================

const financeModerneQuestions: ExamQuestion[] = [
  {
    id: 'muamalat-finance-001',
    question: {
      fr: 'Qu\'est-ce qu\'un Sukuk ?',
      ar: 'ما هي الصكوك؟',
      en: 'What is a Sukuk?',
    },
    options: [
      { id: 'a', text: { fr: 'Une obligation conventionnelle avec intérêt', ar: 'سند تقليدي بفائدة', en: 'Conventional bond with interest' } },
      { id: 'b', text: { fr: 'Monnaie électronique', ar: 'عملة إلكترونية', en: 'Electronic currency' } },
      { id: 'c', text: { fr: 'Des parts dans le capital d\'une moudaraba ou d\'un actif, sans garantie du capital ni profit fixé en pourcentage du capital', ar: 'حصص في رأس مال مضاربة أو أصل، بلا ضمان لرأس المال ولا ربح مقطوع نسبة منه', en: 'Shares in the capital of a mudāraba or an asset, with no guarantee of capital and no profit fixed as a percentage of it' } },
      { id: 'd', text: { fr: 'Compte épargne', ar: 'حساب توفير', en: 'Savings account' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Les titres de moudaraba représentent des parts dans le capital ; il est interdit d\'y garantir le capital ou un profit calculé en pourcentage du capital, ce qui en ferait un prêt à intérêt (l\'Académie internationale du fiqh islamique, résolution n° 30).',
      ar: 'سندات المقارضة حصص في رأس المال، ولا يجوز أن يُشترط فيها ضمان رأس المال أو ربح مقطوع منسوب إليه (مجمع الفقه الإسلامي الدولي، القرار رقم 30).',
      en: 'Mudāraba certificates represent shares in the capital; it is forbidden to guarantee the capital or a profit calculated as a percentage of it, which would make it an interest-bearing loan (the International Islamic Fiqh Academy, resolution no. 30).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'finance-moderne',
  },
  {
    id: 'muamalat-finance-002',
    question: {
      fr: 'Qu\'est-ce que le Takaful ?',
      ar: 'ما هو التكافل؟',
      en: 'What is Takaful?',
    },
    options: [
      { id: 'a', text: { fr: 'Assurance conventionnelle', ar: 'تأمين تقليدي', en: 'Conventional insurance' } },
      { id: 'b', text: { fr: 'Prêt bancaire', ar: 'قرض بنكي', en: 'Bank loan' } },
      { id: 'c', text: { fr: 'Jeu de hasard', ar: 'قمار', en: 'Gambling' } },
      { id: 'd', text: { fr: 'Assurance islamique basée sur la solidarité mutuelle et le partage des risques', ar: 'تأمين إسلامي قائم على التعاون والتضامن وتقاسم المخاطر', en: 'Islamic insurance based on mutual solidarity and risk sharing' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'l\'Académie internationale du fiqh islamique a jugé interdite l\'assurance commerciale à prime fixe, et permise l\'assurance coopérative (takaful), fondée sur le don et l\'entraide (résolution n° 9, 2ᵉ session, Djeddah, 1985).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن عقد التأمين التجاري ذي القسط الثابت محرم، وأن البديل الجائز هو التأمين التعاوني القائم على التبرع والتعاون (القرار رقم 9، الدورة الثانية، جدة، 1985).',
      en: 'the International Islamic Fiqh Academy ruled commercial fixed-premium insurance forbidden, and cooperative insurance (takaful), based on donation and mutual help, permitted (resolution no. 9, 2nd session, Jeddah, 1985).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'finance-moderne',
  },
];

// ============================================
// Questions - Contrats Spécifiques (NOUVEAU)
// ============================================

const contratsSpecifiquesQuestions: ExamQuestion[] = [
  {
    id: 'muamalat-contrat-spec-001',
    question: {
      fr: 'Qu\'est-ce que l\'Ijarah ?',
      ar: 'ما هي الإجارة؟',
      en: 'What is Ijarah?',
    },
    options: [
      { id: 'a', text: { fr: 'Un prêt avec intérêt', ar: 'قرض بفائدة', en: 'A loan with interest' } },
      { id: 'b', text: { fr: 'Un contrat de location (bail) permettant l\'usage d\'un bien contre paiement', ar: 'عقد إيجار يسمح بالانتفاع بشيء مقابل أجرة', en: 'A lease contract allowing use of an asset against payment' } },
      { id: 'c', text: { fr: 'Une vente à tempérament', ar: 'بيع بالتقسيط', en: 'Installment sale' } },
      { id: 'd', text: { fr: 'Un don', ar: 'هبة', en: 'A gift' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La location porte sur l\'usage d\'un bien contre un loyer ; pour la location qui se termine en propriété, la résolution n° 110 de l\'Académie internationale du fiqh islamique interdit qu\'elle se transforme automatiquement en vente et exige une location réelle, puis une vente ou une donation distincte, ou une promesse de vente.',
      ar: 'الإجارة تمليك منفعة بعوض، وفي الإجارة المنتهية بالتمليك منع مجمع الفقه الإسلامي الدولي انقلاب الإجارة بيعا تلقائيا، واشترط إجارة حقيقية ثم عقد بيع أو هبة مستقل (القرار رقم 110).',
      en: 'A lease covers the use of an item against rent; for a lease ending in ownership, resolution no. 110 of the International Islamic Fiqh Academy forbids it turning automatically into a sale and requires a real lease, then a separate sale or gift, or a promise of sale.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'contrats-specifiques',
  },
  {
    id: 'muamalat-contrat-spec-002',
    question: {
      fr: 'Qu\'est-ce que la Mudarabah ?',
      ar: 'ما هي المضاربة؟',
      en: 'What is Mudarabah?',
    },
    options: [
      { id: 'a', text: { fr: 'Un partenariat où l\'un apporte le capital (Rab al-Mal) et l\'autre le travail (Mudarib)', ar: 'شراكة يقدم فيها أحدهما المال (رب المال) والآخر العمل (المضارب)', en: 'A partnership where one provides capital (Rab al-Mal) and the other work (Mudarib)' } },
      { id: 'b', text: { fr: 'Un prêt bancaire', ar: 'قرض بنكي', en: 'Bank loan' } },
      { id: 'c', text: { fr: 'Une vente au comptant', ar: 'بيع نقدي', en: 'Cash sale' } },
      { id: 'd', text: { fr: 'Un don de charité', ar: 'صدقة', en: 'Charity donation' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'L\'un apporte le capital, l\'autre le travail ; le profit se partage selon le ratio convenu, et le gérant ne garantit pas le capital (l\'Académie internationale du fiqh islamique, résolution n° 30) ; dans un compte d\'investissement, la banque gérante ne peut pas garantir le capital (résolution n° 86).',
      ar: 'يقدم أحدهما المال والآخر العمل، والربح على النسبة المتفق عليها، ولا يضمن المضارب رأس المال (مجمع الفقه الإسلامي الدولي، القرار رقم 30؛ القرار رقم 86).',
      en: 'One provides the capital, the other the work; profit is shared by the agreed ratio, and the manager does not guarantee the capital (the International Islamic Fiqh Academy, resolution no. 30); in an investment account, the managing bank cannot guarantee the capital (resolution no. 86).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'contrats-specifiques',
  },
  {
    id: 'muamalat-contrat-spec-003',
    question: {
      fr: 'Qu\'est-ce que la Musharakah ?',
      ar: 'ما هي المشاركة؟',
      en: 'What is Musharakah?',
    },
    options: [
      { id: 'a', text: { fr: 'Un partenariat où tous les partenaires contribuent au capital ET peuvent participer à la gestion', ar: 'شراكة يساهم فيها كل الشركاء في رأس المال ويمكنهم المشاركة في الإدارة', en: 'A partnership where all partners contribute capital AND can participate in management' } },
      { id: 'b', text: { fr: 'Un prêt entre amis', ar: 'قرض بين أصدقاء', en: 'Loan between friends' } },
      { id: 'c', text: { fr: 'Une location', ar: 'إيجار', en: 'A rental' } },
      { id: 'd', text: { fr: 'Une vente interdite', ar: 'بيع محرم', en: 'A prohibited sale' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Chaque associé apporte une part du capital et peut travailler ; profits selon l\'accord, pertes selon les parts ; le rachat progressif est permis aux conditions de la résolution n° 136 de l\'Académie internationale du fiqh islamique.',
      ar: 'يقدم كل شريك حصة من المال ويجوز له العمل، والربح على ما اتفقوا والخسارة بقدر الحصص، وتجوز المشاركة المتناقصة بشروط القرار رقم 136 لـمجمع الفقه الإسلامي الدولي.',
      en: 'Each partner provides a share of the capital and may work; profits as agreed, losses by shares; progressive buy-back is permitted on the conditions of resolution no. 136 of the International Islamic Fiqh Academy.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'contrats-specifiques',
  },
  {
    id: 'muamalat-contrat-spec-004',
    question: {
      fr: 'Qu\'est-ce que le Salam ?',
      ar: 'ما هو السَّلَم؟',
      en: 'What is Salam?',
    },
    options: [
      { id: 'a', text: { fr: 'La salutation islamique', ar: 'التحية الإسلامية', en: 'Islamic greeting' } },
      { id: 'b', text: { fr: 'Vente à livraison différée où le prix est payé d\'avance et le bien livré plus tard', ar: 'بيع بتسليم مؤجل حيث يُدفع الثمن مقدمًا والسلعة تُسلَّم لاحقًا', en: 'Forward sale where price is paid upfront and goods delivered later' } },
      { id: 'c', text: { fr: 'Vente au comptant', ar: 'بيع نقدي', en: 'Cash sale' } },
      { id: 'd', text: { fr: 'Troc', ar: 'مقايضة', en: 'Barter' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Celui qui avance le prix pour quelque chose, qu\'il le fasse pour une mesure connue, un poids connu, jusqu\'à un terme connu » (al-Bukhārī 2240, Muslim 1604) ; la saison de la récolte peut servir de terme, et la clause pénale de retard y est interdite (l\'Académie internationale du fiqh islamique, résolution n° 85).',
      ar: 'قال النبي ﷺ: « مَنْ أَسْلَفَ فِي شَىْءٍ فَفِي كَيْلٍ مَعْلُومٍ، وَوَزْنٍ مَعْلُومٍ، إِلَى أَجَلٍ مَعْلُومٍ » (البخاري 2240، مسلم 1604)، ولا يجوز الشرط الجزائي في السلم (مجمع الفقه الإسلامي الدولي، القرار رقم 85).',
      en: '"Whoever pays in advance for something, let him do so for a known measure, a known weight, until a known term" (al-Bukhārī 2240, Muslim 1604); the harvest season may serve as the term, and a late-delivery penalty clause is forbidden in it (the International Islamic Fiqh Academy, resolution no. 85).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'contrats-specifiques',
  },
  {
    id: 'muamalat-contrat-spec-005',
    question: {
      fr: 'Qu\'est-ce que l\'Istisna\' ?',
      ar: 'ما هو الاستصناع؟',
      en: 'What is Istisna\'?',
    },
    options: [
      { id: 'a', text: { fr: 'Contrat de fabrication sur mesure où le paiement et la livraison sont différés', ar: 'عقد تصنيع حسب الطلب حيث الثمن والتسليم مؤجلان', en: 'Custom manufacturing contract where payment and delivery are deferred' } },
      { id: 'b', text: { fr: 'Achat d\'un bien existant', ar: 'شراء سلعة موجودة', en: 'Buying an existing good' } },
      { id: 'c', text: { fr: 'Donation', ar: 'تبرع', en: 'Donation' } },
      { id: 'd', text: { fr: 'Prêt d\'argent', ar: 'إقراض مال', en: 'Money lending' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'L\'istisna\' est une commande de fabrication ; il engage les deux parties, le paiement peut être échelonné, et une clause pénale de retard peut y être stipulée (l\'Académie internationale du fiqh islamique, résolution n° 65).',
      ar: 'عقد الاستصناع ملزم للطرفين، ويجوز فيه تأجيل الثمن كله أو تقسيطه، ويجوز أن يتضمن شرطا جزائيا (مجمع الفقه الإسلامي الدولي، القرار رقم 65).',
      en: 'Istisnā\' is a manufacturing order; it binds both parties, payment may be in instalments, and a late-delivery penalty clause may be stipulated (the International Islamic Fiqh Academy, resolution no. 65).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'contrats-specifiques',
  },
];

// ============================================
// Questions - Finance Numérique Avancée (Phase 2)
// ============================================

const financeNumeriqueQuestions: ExamQuestion[] = [
  {
    id: 'muamalat-crypto-001',
    question: {
      fr: 'Qu\'a décidé l\'Académie internationale du fiqh islamique au sujet des cryptomonnaies ?',
      ar: 'ماذا قرر مجمع الفقه الإسلامي الدولي في العملات الرقمية؟',
      en: 'What did the International Islamic Fiqh Academy decide about cryptocurrencies?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'elles sont halal sans réserve', ar: 'أنها حلال مطلقا', en: 'That they are halal without reservation' } },
      { id: 'b', text: { fr: 'Elle n\'a pas tranché : des questions décisives restent à l\'étude', ar: 'لم يحسم حكمها، وما زالت مسائل جوهرية قيد الدراسة', en: 'It has not decided: decisive questions remain under study' } },
      { id: 'c', text: { fr: 'Qu\'elles remplacent l\'or pour la zakat', ar: 'أنها تقوم مقام الذهب في الزكاة', en: 'That they replace gold for zakat' } },
      { id: 'd', text: { fr: 'Qu\'elles sont une forme de salam', ar: 'أنها من السلم', en: 'That they are a form of salam' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'l\'Académie internationale du fiqh islamique a étudié les cryptomonnaies et n\'a pas tranché : des questions décisives restent à l\'étude, notamment leur nature (résolution n° 237, 24ᵉ session, Dubaï, 2019). Avant d\'investir, on interroge un savant de confiance.',
      ar: 'درس مجمع الفقه الإسلامي الدولي العملات الرقمية ولم يحسم حكمها، لأن مسائل جوهرية ما زالت قيد الدراسة (القرار رقم 237، الدورة الرابعة والعشرون، دبي، 2019).',
      en: 'the International Islamic Fiqh Academy studied cryptocurrencies and did not decide: decisive questions remain under study, notably their nature (resolution no. 237, 24th session, Dubai, 2019). Before investing, ask a trusted scholar.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'finance-numerique',
  },
  {
    id: 'muamalat-nft-001',
    question: {
      fr: 'Prendre des actions d\'une société à l\'activité licite mais qui recourt parfois à l\'usure : que dit l\'Académie ?',
      ar: 'شراء أسهم شركة نشاطها مباح وتتعامل أحيانا بالربا: ماذا قرر المجمع؟',
      en: 'Buying shares in a company with a lawful activity that sometimes uses usury: what does the Academy say?',
    },
    options: [
      { id: 'a', text: { fr: 'Le principe est l\'interdiction', ar: 'الأصل حرمة ذلك', en: 'The principle is prohibition' } },
      { id: 'b', text: { fr: 'Toujours permis', ar: 'جائز دائما', en: 'Always permitted' } },
      { id: 'c', text: { fr: 'Permis si le profit est élevé', ar: 'جائز إن كثر الربح', en: 'Permitted if profit is high' } },
      { id: 'd', text: { fr: 'Obligatoire pour soutenir l\'économie', ar: 'واجب لدعم الاقتصاد', en: 'Obligatory to support the economy' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Selon la résolution n° 63 de l\'Académie internationale du fiqh islamique, le principe est l\'interdiction de prendre des parts dans une société qui recourt parfois à l\'usure, même si son activité principale est licite.',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن الأصل حرمة الإسهام في شركات تتعامل أحيانا بالمحرمات كالربا ولو كان نشاطها الأساسي مشروعا (القرار رقم 63).',
      en: 'According to resolution no. 63 of the International Islamic Fiqh Academy, the principle is the prohibition of taking shares in a company that sometimes uses usury, even if its main activity is lawful.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'finance-numerique',
  },
  {
    id: 'muamalat-gig-001',
    question: {
      fr: 'Un client fait travailler un livreur ou un prestataire puis ne le paie pas. Que dit le hadith ?',
      ar: 'استأجر رجل عاملا فاستوفى منه العمل ولم يعطه أجره. ماذا ورد في الحديث؟',
      en: 'A client has a courier or freelancer work, then does not pay him. What does the hadith say?',
    },
    options: [
      { id: 'a', text: { fr: 'Ce n\'est qu\'une affaire civile', ar: 'مسألة مدنية فقط', en: 'It is only a civil matter' } },
      { id: 'b', text: { fr: 'Allah sera son adversaire au Jour de la Résurrection', ar: 'الله خصمه يوم القيامة', en: 'Allah will be his opponent on the Day of Resurrection' } },
      { id: 'c', text: { fr: 'Il doit payer le double', ar: 'يدفع الضعف', en: 'He must pay double' } },
      { id: 'd', text: { fr: 'Rien, si le contrat est en ligne', ar: 'لا شيء إن كان العقد عبر الإنترنت', en: 'Nothing, if the contract is online' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Allah dit : « Il y a trois personnes dont Je serai l\'adversaire au Jour de la Résurrection… et un homme qui a engagé un salarié, en a obtenu le travail et ne lui a pas donné son salaire » (al-Bukhārī 2227).',
      ar: 'قال الله تعالى: « ثَلاَثَةٌ أَنَا خَصْمُهُمْ يَوْمَ الْقِيَامَةِ » ومنهم « رَجُلٌ اسْتَأْجَرَ أَجِيرًا فَاسْتَوْفَى مِنْهُ، وَلَمْ يُعْطِ أَجْرَهُ » (البخاري 2227).',
      en: 'Allah says: "There are three whose opponent I will be on the Day of Resurrection… and a man who hired a worker, got the work from him and did not give him his wage" (al-Bukhārī 2227).',
    },
    points: 3,
    difficulty: 'medium',
    category: 'finance-numerique',
  },
  {
    id: 'muamalat-defi-001',
    question: {
      fr: 'Acheter ou vendre des devises à terme (livraison différée) : que dit l\'Académie, d\'après le hadith des six biens ?',
      ar: 'بيع العملات آجلا: ماذا قرر المجمع بناء على حديث الأصناف الستة؟',
      en: 'Buying or selling currencies forward (deferred delivery): what does the Academy say, based on the hadith of the six goods?',
    },
    options: [
      { id: 'a', text: { fr: 'Permis sans condition', ar: 'جائز مطلقا', en: 'Permitted without condition' } },
      { id: 'b', text: { fr: 'Interdit : l\'échange doit être immédiat, « de main à main »', ar: 'محرم، فلا بد من التقابض « يدا بيد »', en: 'Forbidden: the exchange must be immediate, "hand to hand"' } },
      { id: 'c', text: { fr: 'Permis entre amis', ar: 'جائز بين الأصدقاء', en: 'Permitted between friends' } },
      { id: 'd', text: { fr: 'Permis s\'il y a un intérêt', ar: 'جائز بفائدة', en: 'Permitted with interest' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le hadith exige l\'échange « de main à main » quand les catégories diffèrent (Muslim 1587) ; l\'Académie internationale du fiqh islamique interdit la vente de devises à terme (résolution n° 102, 11ᵉ session, Manama, 1998), les billets ayant les règles de l\'or et de l\'argent (résolution n° 21).',
      ar: 'قال النبي ﷺ: « فَإِذَا اخْتَلَفَتْ هَذِهِ الأَصْنَافُ فَبِيعُوا كَيْفَ شِئْتُمْ إِذَا كَانَ يَدًا بِيَدٍ » (مسلم 1587)، ومنع مجمع الفقه الإسلامي الدولي بيع العملات آجلا (القرار رقم 102، الدورة الحادية عشرة، المنامة، 1998).',
      en: 'The hadith requires exchange "hand to hand" when the categories differ (Muslim 1587); the International Islamic Fiqh Academy forbids forward currency sales (resolution no. 102, 11th session, Manama, 1998), banknotes having the rules of gold and silver (resolution no. 21).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'finance-numerique',
  },
  {
    id: 'muamalat-dropship-001',
    question: {
      fr: 'Vendre une marchandise qu\'on a achetée sans en avoir encore pris possession (par exemple en « dropshipping ») : que dit le hadith ?',
      ar: 'بيع سلعة اشتُريت قبل قبضها (كما في البيع بالتوريد المباشر): ماذا ورد في الحديث؟',
      en: 'Selling goods one has bought without yet taking possession (e.g. in "dropshipping"): what does the hadith say?',
    },
    options: [
      { id: 'a', text: { fr: 'C\'est toujours permis', ar: 'جائز دائما', en: 'It is always permitted' } },
      { id: 'b', text: { fr: 'Celui qui achète de la nourriture ne la revend pas avant d\'en avoir pris possession', ar: 'من ابتاع طعاما فلا يبعه حتى يقبضه', en: 'Whoever buys food does not resell it before taking possession of it' } },
      { id: 'c', text: { fr: 'Il faut seulement prévenir le client', ar: 'يكفي إعلام المشتري', en: 'One need only inform the customer' } },
      { id: 'd', text: { fr: 'C\'est permis s\'il y a une marge', ar: 'جائز إن كان فيه ربح', en: 'It is permitted if there is a margin' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Celui qui achète de la nourriture ne la revend pas avant d\'en avoir pris possession » ; Ibn \'Abbās : « et je pense que toute chose est comme cela » (al-Bukhārī 2136, Muslim 1525). La prise de possession peut être effective ou juridique (l\'Académie internationale du fiqh islamique, résolution n° 53, 6ᵉ session, Djeddah, 1990) ; à défaut, la mourabaha conforme (résolution n° 40-41).',
      ar: 'قال النبي ﷺ: من ابتاع طعاما فلا يبعه حتى يقبضه، قال ابن عباس: وأحسب كل شيء مثله (البخاري 2136، مسلم 1525)، والقبض يكون حسيا أو حكميا (مجمع الفقه الإسلامي الدولي، القرار رقم 53، الدورة السادسة، جدة، 1990).',
      en: '"Whoever buys food does not resell it before taking possession of it"; Ibn \'Abbās: "and I think everything is like that" (al-Bukhārī 2136, Muslim 1525). Possession may be physical or constructive (the International Islamic Fiqh Academy, resolution no. 53, 6th session, Jeddah, 1990); otherwise, a compliant murābaḥa (resolution no. 40-41).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'finance-numerique',
  },
];

// ============================================
// Assemblage de l'examen COMPLET
// ============================================

const allQuestions: ExamQuestion[] = [
  ...principesQuestions,           // 3 questions
  ...venteQuestions,               // 3 questions
  ...ribaQuestions,                // 4 questions
  ...contratsQuestions,            // 4 questions
  ...interdictionsQuestions,       // 4 questions
  ...financeModerneQuestions,      // 2 questions
  ...contratsSpecifiquesQuestions, // 5 questions
  ...financeNumeriqueQuestions,    // 5 questions (NOUVEAU Phase 2)
  // Total : 30 questions
];

export const examFiqhMuamalatFinal: ExamConfig = {
  id: 'exam-fiqh-muamalat-final',
  type: 'course',
  level: 'advanced',
  title: {
    fr: 'Examen Complet - Fiqh Muamalat',
    ar: 'الامتحان الشامل - فقه المعاملات',
    en: 'Complete Exam - Fiqh Muamalat',
  },
  description: {
    fr: 'Examen de 25 questions sélectionnées aléatoirement parmi une banque de 30 questions. Couvre les transactions islamiques incluant finance numérique moderne.',
    ar: 'امتحان من 25 سؤالاً يتم اختيارها عشوائياً من بنك يضم 30 سؤالاً. يغطي المعاملات الإسلامية بما في ذلك التمويل الرقمي الحديث.',
    en: 'Exam with 25 questions randomly selected from a pool of 30. Covers Islamic transactions including modern digital finance.',
  },
  instructions: {
    fr: 'Vous avez 35 minutes pour répondre à 25 questions. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir.',
    ar: 'لديك 35 دقيقة للإجابة على 25 سؤالاً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح.',
    en: 'You have 35 minutes to answer 25 questions. Each question has one correct answer. A score of 70% is required to pass.',
  },
  courseSlug: 'fiqh-muamalat',
  questionPool: allQuestions,
  questionsPerExam: 25,
  categoryConfig: [
    { category: 'principes', count: 2 },
    { category: 'vente', count: 3 },
    { category: 'riba', count: 3 },
    { category: 'contrats', count: 3 },
    { category: 'interdictions', count: 3 },
    { category: 'finance-moderne', count: 2 },
    { category: 'contrats-specifiques', count: 4 },
    { category: 'finance-numerique', count: 5 },
  ],
  questions: [],
  duration: 35,
  passingScore: 70,
  maxAttempts: 5,
  shuffleQuestions: true,
  shuffleOptions: true,
  showAnswersAfter: 'complete',
  hasCertificate: true,
  certificateName: {
    fr: 'Certificat de réussite - Fiqh Muamalat',
    ar: 'شهادة النجاح - فقه المعاملات',
    en: 'Certificate of Achievement - Fiqh Muamalat',
  },
  createdAt: '2026-01-31',
};

export default examFiqhMuamalatFinal;
