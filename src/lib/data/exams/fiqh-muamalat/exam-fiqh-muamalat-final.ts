/**
 * Examen Final - Fiqh des Transactions (Mu'amalat)
 *
 * Relu le 8 décembre 2026 sur le cours vérifié (fiqh-muamalat, 15 leçons) : mêmes
 * 30 identifiants, catégories, niveaux et points ; chaque explication cite sa
 * preuve (Coran, hadith authentique numéroté, résolutions de l'Académie
 * internationale du fiqh islamique citées par le cours : n° 9, 10, 21, 30, 40-41,
 * 63, 64, 65, 85, 86, 102, 110, 123, 136, 200). Retirés : « lā ḍarar wa lā ḍirār »
 * (Ibn Mājah, retiré du cours), « consensus des savants contemporains » non
 * sourcé, staking, NFT, DeFi et gig economy (remplacés par des questions sur
 * les mêmes enjeux, tranchées par les textes ou par l'Académie).
 *
 * Revu le 12 décembre 2026 sur la version malikite sourcée du cours : explications
 * accordées à la Risāla, à al-Kāfī, à al-Muntaqā, à at-Talqīn, à al-Ma'ūna, à
 * al-Mudawwana et à adh-Dhakhīra, aux pages citées par les leçons ; pour chaque
 * résolution de l'Académie, on dit si l'école la rejoint ou s'en écarte. Positions
 * du cours : pas d'option de la séance, la vente engage par la parole ; profit et
 * perte de la société à la mesure des capitaux ; qirāḍ en numéraire, sans garantie
 * ni terme ; istiṣnā' = salam, prix avancé ; murābaḥa au donneur d'ordre : interdite
 * avec engagement obligatoire, réprouvée sur simple promesse ; revente avant prise
 * de possession interdite pour la seule nourriture ; « réduis et je paie plus tôt » :
 * usure. Remplacées : muamalat-vente-002 (option de la séance), muamalat-contrats-004
 * (murābaḥa), muamalat-contrat-spec-005 (istiṣnā'), muamalat-dropship-001 (revente
 * avant prise de possession), muamalat-crypto-001 (résolution n° 237, absente du
 * cours, remplacée par « réduis et je paie plus tôt »). Retirés : al-Bukhārī 2110 et
 * Muslim 1532 cités pour l'option de la séance, al-Bukhārī 2242, al-Bukhārī 1486,
 * Muslim 1525 et la résolution n° 53 (propre au change, cité pour la revente).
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
      fr: '« Allah a rendu licite le commerce, et illicite l\'intérêt » [Al-Baqara : 275] ; « Ô les croyants ! Que les uns d\'entre vous ne mangent pas les biens des autres illégalement. Mais qu\'il y ait du négoce (légal), entre vous, par consentement mutuel » [An-Nisa : 29]. Ibn \'Abd al-Barr : « l\'origine, dans les ventes, est qu\'elles sont licites quand il s\'agit d\'un commerce par consentement mutuel, sauf ce qu\'Allah, exalté et glorifié soit-Il, a interdit par la bouche de Son Messager ﷺ, par un texte explicite ou par ce qui a le sens du texte : cela est interdit, même si les deux parties y consentent » (Ibn \'Abd al-Barr, al-Istidhkār, t. 6, p. 419).',
      ar: '﴿ وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا ﴾ [البقرة: 275]، ﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ إِلَّا أَنْ تَكُونَ تِجَارَةً عَنْ تَرَاضٍ مِنْكُمْ ﴾ [النساء: 29]. وقال ابن عبد البر: الأصل في البيوع أنها حلال إذا كانت تجارة عن تراض إلا ما حرمه الله عز وجل على لسان رسوله ﷺ نصا أو كان في معنى النص فإن ذلك حرام وإن تراضى به المتبايعان (ابن عبد البر، الاستذكار، ج 6 ص 419).',
      en: '"Allah has permitted trade and has forbidden interest" [Al-Baqara : 275]; "O you who have believed, do not consume one another\'s wealth unjustly but only [in lawful] business by mutual consent" [An-Nisa : 29]. Ibn \'Abd al-Barr: "the principle in sales is that they are lawful when they are trade by mutual consent, except what Allah, Mighty and Majestic, has forbidden on the tongue of His Messenger ﷺ, by an explicit text or by what has the meaning of the text: that is forbidden, even if both parties agree to it" (Ibn \'Abd al-Barr, al-Istidhkār, vol. 6, p. 419).',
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
      fr: '« S\'ils disent vrai et exposent clairement, leur vente est bénie ; et s\'ils cachent et mentent, la bénédiction de leur vente est effacée » (al-Bukhārī 2079) ; « Celui qui trompe n\'est pas des miens » (Muslim 102).',
      ar: 'قال النبي ﷺ: « فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا » (البخاري 2079)، و« مَنْ غَشَّ فَلَيْسَ مِنِّي » (مسلم 102).',
      en: '"If they are truthful and make things clear, their sale is blessed; and if they conceal and lie, the blessing of their sale is wiped out" (al-Bukhārī 2079); "whoever cheats is not of me" (Muslim 102).',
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
      fr: '« …qu\'il y ait du négoce (légal), entre vous, par consentement mutuel » [An-Nisa : 29] : la contrainte invalide le consentement. Ibn \'Abd al-Barr : « La vente de celui qui est contraint sous pression n\'est pas permise ; elle a le sens de celle de quelqu\'un qu\'on a forcé à vendre, et le commerce ne se fait que par consentement mutuel des deux parties » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 731). Mais celui qui vend parce qu\'il a besoin d\'argent vend valablement (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 731).',
      ar: '﴿ إِلَّا أَنْ تَكُونَ تِجَارَةً عَنْ تَرَاضٍ مِنْكُمْ ﴾ [النساء: 29]. وقال ابن عبد البر: وبيع المضطر المضغط لا يجوز وهو في معنى من أكره على البيع والتجارة لا تكون إلا عن تراضي من المتبايعين (ابن عبد البر، الكافي، ج 2 ص 731)، أما من اضطرته الحاجة إلى بيع متاعه فلا بأس بالشراء منه (ابن عبد البر، الكافي، ج 2 ص 731).',
      en: '"…but only [in lawful] business by mutual consent" [An-Nisa : 29]: coercion voids consent. Ibn \'Abd al-Barr: "The sale of one who is pressured under duress is not permitted; it has the meaning of one forced to sell, and trade is only by mutual consent of the two parties" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 731). But one who sells because he needs money sells validly (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 731).',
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
      fr: 'Toute vente repose sur ces éléments, et al-Qāḍī \'Abd al-Wahhāb y a rattaché les causes de nullité : « La nullité de la vente se produit de plusieurs façons : certaines tiennent à la chose vendue, d\'autres au prix, d\'autres aux deux contractants, d\'autres à la nature du contrat » (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, t. 2, p. 141). Deux contractants consentants [An-Nisa : 29], un objet connu et livrable — le Prophète ﷺ a interdit la vente au caillou et la vente aléatoire (Muslim 1513) —, un prix connu, et une formule : « Les contrats de vente se concluent tous par la parole » (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 973), ou par tout acte qui indique le consentement (al-Qarāfī, adh-Dhakhīra, t. 4, p. 398).',
      ar: 'تقوم كل بيعة على هذه العناصر، وعليها رتّب القاضي عبد الوهاب أسباب الفساد: وفساد البيع يكون بوجوه: منها: ما يرجع إلى المبيع. ومنها: ما يرجع إلى الثمن. ومنها: ما يرجع إلى المتعاقدين. ومنها: ما يرجع إلى صفة العقد (التلقين للقاضي عبد الوهاب، ج 2 ص 141). متعاقدان راضيان [النساء: 29]، ومبيع معلوم مقدور على تسليمه، وقد نهى النبي ﷺ عن بيع الحصاة وعن بيع الغرر (مسلم 1513)، وثمن معلوم، وصيغة: عقود البياعات كلها تقع بالقول (المعونة للقاضي عبد الوهاب، ص 973)، أو بكل فعل يدل على الرضا (القرافي، الذخيرة، ج 4 ص 398).',
      en: 'Every sale rests on these elements, and al-Qāḍī \'Abd al-Wahhāb arranged the causes of invalidity according to them: "The invalidity of a sale arises in several ways: some go back to the thing sold, some to the price, some to the two contracting parties, and some to the nature of the contract" (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, vol. 2, p. 141). Two consenting parties [An-Nisa : 29], a known and deliverable object — the Prophet ﷺ forbade the pebble sale and the sale of uncertainty (Muslim 1513) —, a known price, and a formula: "Contracts of sale are all concluded by words" (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 973), or by any act that shows consent (al-Qarāfī, adh-Dhakhīra, vol. 4, p. 398).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'vente',
  },
  {
    id: 'muamalat-vente-002',
    question: {
      fr: 'Le vendeur a dit « je te vends », l\'acheteur « j\'achète », et ils sont encore assis dans la boutique. Selon l\'école de Mālik, l\'un d\'eux peut-il se rétracter sans avoir stipulé d\'option (khiyār) ?',
      ar: 'قال البائع: بعتك، وقال المشتري: اشتريت، وهما ما زالا جالسين في الدكان. هل لأحدهما في مذهب مالك أن يرجع دون خيار مشترط؟',
      en: 'The seller said "I sell to you", the buyer "I buy", and they are still sitting in the shop. According to the school of Mālik, may either of them withdraw without having stipulated an option (khiyār)?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, tant qu\'ils ne se sont pas séparés physiquement', ar: 'نعم، ما لم يتفرقا بأبدانهما', en: 'Yes, as long as they have not physically separated' } },
      { id: 'b', text: { fr: 'Non : la vente engage par la parole ; celui qui veut un délai de réflexion stipule l\'option dans le contrat', ar: 'لا، البيع يلزم بالكلام، ومن أراد مهلة للنظر اشترط الخيار في العقد', en: 'No: the sale binds by words; whoever wants time to think stipulates an option in the contract' } },
      { id: 'c', text: { fr: 'Oui, pendant trois jours pour toute marchandise', ar: 'نعم، ثلاثة أيام في كل سلعة', en: 'Yes, for three days for any goods' } },
      { id: 'd', text: { fr: 'Seulement si le prix est élevé', ar: 'فقط إن كان الثمن مرتفعا', en: 'Only if the price is high' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Dans l\'école de Mālik, l\'option de la séance n\'est pas appliquée. Ibn Abī Zayd : « La vente se conclut par la parole, même si les deux contractants ne se sont pas séparés » (Risāla d\'Ibn Abī Zayd, p. 109) ; Ibn \'Abd al-Barr : « l\'option de la séance est nulle selon Mālik, et le contrat de vente engage, selon lui, par la parole » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 701) ; al-Qāḍī \'Abd al-Wahhāb : « L\'option de la séance ne découle pas du contrat, et la simple parole sans réserve suffit à le rendre obligatoire » (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, t. 2, p. 143). Le hadith « Les deux contractants ont chacun le choix à l\'égard de l\'autre tant qu\'ils ne se sont pas séparés, sauf dans la vente à option » est authentique (Al-Muwaṭṭa\' 31, 79), mais Mālik — ce sont ses paroles, non un hadith du Prophète ﷺ — a dit juste après l\'avoir rapporté : « Il n\'y a pour cela chez nous ni limite connue, ni pratique suivie » (Al-Muwaṭṭa\' 31, 79). Qui veut réfléchir stipule l\'option, pour une durée qui dépend de la marchandise, et non trois jours pour tout (al-Bājī, al-Muntaqā, t. 5, p. 56).',
      ar: 'لا يُعمل في مذهب مالك بخيار المجلس. قال ابن أبي زيد: والبيع ينعقد بالكلام وإن لم يفترق المتبايعان (رسالة ابن أبي زيد، ص 109)، وقال ابن عبد البر: وخيار المجلس عند مالك باطل وعقد البيع بالقول عنده لازم (ابن عبد البر، الكافي، ج 2 ص 701)، وقال القاضي عبد الوهاب: وليس خيار المجلس من مقتضى العقد ومجرد القول المطلق كاف في لزومه (التلقين للقاضي عبد الوهاب، ج 2 ص 143). والحديث صحيح: « الْمُتَبَايِعَانِ كُلُّ وَاحِدٍ مِنْهُمَا بِالْخِيَارِ عَلَى صَاحِبِهِ، مَا لَمْ يَتَفَرَّقَا إِلَّا بَيْعَ الْخِيَارِ » (الموطأ 31، 79)، وقال مالك بعده، وهذا قوله لا حديث عن النبي ﷺ: « وَلَيْسَ لِهَذَا عِنْدَنَا حَدٌّ مَعْرُوفٌ، وَلَا أَمْرٌ مَعْمُولٌ بِهِ فِيهِ » (الموطأ 31، 79). ومن أراد النظر اشترط الخيار، ومدته مختلفة باختلاف المبيع ولا تقصر على ثلاثة أيام (الباجي، المنتقى، ج 5 ص 56).',
      en: 'In the school of Mālik, the option of the session is not applied. Ibn Abī Zayd: "The sale is concluded by words, even if the two parties have not separated" (Ibn Abī Zayd, ar-Risāla, p. 109); Ibn \'Abd al-Barr: "the option of the session is void according to Mālik, and the contract of sale, according to him, binds by words" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 701); al-Qāḍī \'Abd al-Wahhāb: "The option of the session is not part of what the contract entails, and the mere unqualified word is enough to make it binding" (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, vol. 2, p. 143). The hadith "Each of the two parties to a sale has the option against the other as long as they have not separated, except in a sale with an option" is authentic (Al-Muwaṭṭa\' 31, 79), but Mālik — these are his words, not a hadith of the Prophet ﷺ — said right after narrating it: "There is no known limit for this with us, nor any practice followed in it" (Al-Muwaṭṭa\' 31, 79). Whoever wants time to think stipulates an option, for a duration that depends on the goods, not three days for everything (al-Bājī, al-Muntaqā, vol. 5, p. 56).',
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
      fr: '« Celui qui avance le prix pour quelque chose, qu\'il le fasse pour une mesure connue, un poids connu, jusqu\'à un terme connu » (al-Bukhārī 2240, Muslim 1604). Dans l\'école, le capital est payé comptant ou retardé de deux ou trois jours au plus : « Il paie le capital comptant, ou le retarde de deux ou trois jours environ, même avec condition » (Risāla d\'Ibn Abī Zayd, p. 107) ; retardé longtemps, ce n\'est pas permis (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 691), car ce serait une dette contre une dette (Risāla d\'Ibn Abī Zayd, p. 108). Le salam immédiat n\'est pas permis chez Mālik (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 692) ; Ibn Abī Zayd : « Nous préférons que le terme du salam soit de quinze jours » (Risāla d\'Ibn Abī Zayd, p. 107).',
      ar: 'قال النبي ﷺ: « مَنْ أَسْلَفَ فِي شَىْءٍ فَفِي كَيْلٍ مَعْلُومٍ، وَوَزْنٍ مَعْلُومٍ، إِلَى أَجَلٍ مَعْلُومٍ » (البخاري 2240، مسلم 1604). وفي المذهب يعجل رأس المال أو يؤخره إلى مثل يومين أو ثلاثة وإن كان بشرط (رسالة ابن أبي زيد، ص 107)، فإن تأخر كثيرا لم يجز (ابن عبد البر، الكافي، ج 2 ص 691)، لأنه يصير دينا بدين (رسالة ابن أبي زيد، ص 108). ولا يجوز السلم الحال عند مالك (ابن عبد البر، الكافي، ج 2 ص 692)، قال ابن أبي زيد: وأجل السلم أحب إلينا أن يكون خمسة عشر يوما (رسالة ابن أبي زيد، ص 107).',
      en: '"Whoever pays in advance for something, let him do so for a known measure, a known weight, until a known term" (al-Bukhārī 2240, Muslim 1604). In the school, the capital is paid at once or delayed two or three days at most: "He pays the capital at once, or delays it about two or three days, even with a condition" (Ibn Abī Zayd, ar-Risāla, p. 107); delayed for long, it is not permitted (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 691), for it would be a debt for a debt (Ibn Abī Zayd, ar-Risāla, p. 108). Immediate salam is not permitted for Mālik (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 692); Ibn Abī Zayd: "We prefer the term of the salam to be fifteen days" (Ibn Abī Zayd, ar-Risāla, p. 107).',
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
      fr: '« Ils disent : «Le commerce est tout à fait comme l\'intérêt» Alors qu\'Allah a rendu licite le commerce, et illicite l\'intérêt » [Al-Baqara : 275]. Ibn Abī Zayd : « L\'usure de la Jāhiliyya était dans les dettes : soit il le paie, soit il augmente pour lui la dette. Et parmi l\'usure hors du délai, il y a vendre l\'argent contre l\'argent de main à main avec une différence, et de même l\'or contre l\'or » (Risāla d\'Ibn Abī Zayd, p. 102).',
      ar: '﴿ ذَٰلِكَ بِأَنَّهُمْ قَالُوا إِنَّمَا الْبَيْعُ مِثْلُ الرِّبَا ۗ وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا ﴾ [البقرة: 275]. قال ابن أبي زيد: وكان ربا الجاهلية في الديون إما أن يقضيه وإما أن يربي له فيه ومن الربا في غير النسيئة بيع الفضة بالفضة يدا بيد متفاضلا وكذلك الذهب بالذهب (رسالة ابن أبي زيد، ص 102).',
      en: '"That is because they say, \'Trade is [just] like interest.\' But Allah has permitted trade and has forbidden interest" [Al-Baqara : 275]. Ibn Abī Zayd: "The usury of the Jāhiliyya was in debts: either he pays it, or the debt is increased for him. And part of usury outside delay is selling silver for silver hand to hand with a difference, and likewise gold for gold" (Ibn Abī Zayd, ar-Risāla, p. 102).',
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
      fr: 'Al-Qāḍī \'Abd al-Wahhāb : « La vente usuraire n\'est pas permise, et l\'usure est de deux sortes : l\'excédent et le délai » (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, t. 2, p. 143). Dans une même espèce, l\'usure entre par le surplus et par le délai ; entre deux espèces, seulement par le délai (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 634-635), comme dans le hadith : « Si ces espèces diffèrent, vendez comme vous voulez, pourvu que ce soit de la main à la main » (Muslim 1587).',
      ar: 'قال القاضي عبد الوهاب: بيع الربا غير جائز والربا ضربان تفاضل ونساء (التلقين للقاضي عبد الوهاب، ج 2 ص 143). ويدخل الربا في الجنس الواحد من وجهين الزيادة والنسيئة، ولا يدخل في الجنسين إلا في النسيئة (ابن عبد البر، الكافي، ج 2 ص 634-635)، وفي الحديث: « فَإِذَا اخْتَلَفَتْ هَذِهِ الأَصْنَافُ فَبِيعُوا كَيْفَ شِئْتُمْ إِذَا كَانَ يَدًا بِيَدٍ » (مسلم 1587).',
      en: 'Al-Qāḍī \'Abd al-Wahhāb: "Usurious sale is not permitted, and usury is of two kinds: excess and delay" (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, vol. 2, p. 143). Within one kind, usury enters through excess and through delay; between two kinds, only through delay (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 634-635), as in the hadith: "If these kinds differ, sell as you wish, provided it is hand to hand" (Muslim 1587).',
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
      fr: '« L\'or contre l\'or, l\'argent contre l\'argent, le blé contre le blé, l\'orge contre l\'orge, les dattes contre les dattes, le sel contre le sel, égal pour égal, de main à main » (Muslim 1587). Dans l\'école, le ribā ne s\'arrête pas à ces noms : la raison, pour l\'or et l\'argent, est « qu\'ils sont la base des prix et la valeur des choses détruites » (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 960), et pour la nourriture, ce sont « des aliments qui se conservent pour vivre, le plus souvent » (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 958).',
      ar: 'قال النبي ﷺ: « الذَّهَبُ بِالذَّهَبِ وَالْفِضَّةُ بِالْفِضَّةِ وَالْبُرُّ بِالْبُرِّ وَالشَّعِيرُ بِالشَّعِيرِ وَالتَّمْرُ بِالتَّمْرِ وَالْمِلْحُ بِالْمِلْحِ مِثْلاً بِمِثْلٍ سَوَاءً بِسَوَاءٍ يَدًا بِيَدٍ » (مسلم 1587). وفي المذهب: علة الذهب والفضة كونهما أصول الأثمان وقيم المتلفات (المعونة للقاضي عبد الوهاب، ص 960)، وعلة الطعام أنها مأكولة مدخرة للعيش غالبا (المعونة للقاضي عبد الوهاب، ص 958).',
      en: '"Gold for gold, silver for silver, wheat for wheat, barley for barley, dates for dates, salt for salt, like for like, equal for equal, hand to hand" (Muslim 1587). In the school, ribā does not stop at these names: the reason in gold and silver is "that they are the basis of prices and the values of destroyed things" (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 960), and in food, that they are "foods stored for living, in most cases" (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 958).',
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
      fr: 'L\'Académie internationale du fiqh islamique a décidé que toute augmentation ou intérêt sur un prêt dès le début du contrat, ou sur une dette échue en contrepartie d\'un délai, est une usure interdite (résolution n° 10, 2ᵉ session, Djeddah, 1985) ; les dépôts qui rapportent des intérêts dans les banques usuraires sont des prêts usuraires interdits (résolution n° 86, 9ᵉ session, Abou Dhabi, 1995). Cela rejoint l\'école dans les deux formes : la première est l\'usure de la Jāhiliyya, dont Mālik — ce sont ses paroles, non un hadith du Prophète ﷺ — a dit : « c\'est l\'usure même, sans aucun doute » (Al-Muwaṭṭa\' 31, 83) ; la seconde est le prêt qui attire un avantage : « Un prêt qui attire un avantage n\'est pas permis » (Risāla d\'Ibn Abī Zayd, p. 105).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن كل زيادة أو فائدة على الدين الذي حل أجله مقابل تأجيله، وكذلك الزيادة المشروطة على القرض منذ بداية العقد، ربا محرم (القرار رقم 10، الدورة الثانية، جدة، 1985)، وأن الودائع ذات الفائدة قروض ربوية محرمة (القرار رقم 86، الدورة التاسعة، أبوظبي، 1995). وهذا موافق للمذهب في الصورتين: فالأولى ربا الجاهلية الذي قال فيه مالك، وهذا قوله لا حديث عن النبي ﷺ: « فَهَذَا الرِّبَا بِعَيْنِهِ لاَ شَكَّ فِيهِ » (الموطأ 31، 83)، والثانية القرض الذي يجر منفعة: ولا يجوز سلف يجر منفعة (رسالة ابن أبي زيد، ص 105).',
      en: 'The International Islamic Fiqh Academy ruled that any increase or interest on a loan from the start of the contract, or on a due debt in exchange for a delay, is forbidden usury (resolution no. 10, 2nd session, Jeddah, 1985); interest-bearing deposits in usurious banks are forbidden usurious loans (resolution no. 86, 9th session, Abu Dhabi, 1995). This agrees with the school in both forms: the first is the usury of the Jāhiliyya, of which Mālik — these are his words, not a hadith of the Prophet ﷺ — said: "this is usury itself, without any doubt" (Al-Muwaṭṭa\' 31, 83); the second is a loan that brings a benefit: "A loan that brings a benefit is not allowed" (Ibn Abī Zayd, ar-Risāla, p. 105).',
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
      fr: 'La muḍāraba est le qirāḍ des gens de Médine. Ibn \'Abd al-Barr : c\'est « qu\'un homme remette à un autre des dirhams ou des dinars pour qu\'il en fasse commerce et y recherche la subsistance d\'Allah, en voyageant s\'il le veut ou en commerçant sur place ; et ce qu\'Allah donne de profit sur cet argent est partagé entre eux selon leur condition, que ce soit la moitié, le tiers, le quart ou une part connue » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 771). La perte du capital est à la charge du propriétaire de l\'argent, « et il n\'y a là-dessus aucune divergence » (al-Bājī, al-Muntaqā, t. 5, p. 153), sauf faute du travailleur ; si le propriétaire lui impose la garantie, le contrat est vicié (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 772). L\'Académie internationale du fiqh islamique interdit elle aussi de garantir le capital ou un profit fixe ou proportionnel au capital (résolution n° 30) : elle rejoint l\'école.',
      ar: 'المضاربة هي القراض عند أهل المدينة، قال ابن عبد البر: ومعنى القراض أن يدفع رجل إلى رجل دراهم أو دنانير ليتجر فيها ويبتغي رزق الله فيها يضرب في الأرض إن شاء أو يتجر في الحضر فما أفاء الله في ذلك المال من ربح فهو بينهما على شرطهما نصفا كان أو ثلثا أو ربعا أو جزءا معلوما (ابن عبد البر، الكافي، ج 2 ص 771). والخسارة في رأس المال من ضمان رب المال ولا خلاف في ذلك (الباجي، المنتقى، ج 5 ص 153)، إلا بتعدي العامل، ولو شرط رب المال على العامل الضمان كان العقد فاسدا (ابن عبد البر، الكافي، ج 2 ص 772). ومنع مجمع الفقه الإسلامي الدولي ضمان رأس المال أو ربح مقطوع أو منسوب إلى رأس المال (القرار رقم 30)، وهذا موافق للمذهب.',
      en: 'Mudāraba is the qirāḍ of the people of Medina. Ibn \'Abd al-Barr: it is "that a man hands another man dirhams or dinars so that he trades with them and seeks Allah\'s provision in them, travelling if he wishes or trading at home; and whatever profit Allah gives on that money is between them according to their condition, whether a half, a third, a quarter or a known portion" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 771). Loss of capital is at the risk of the owner of the money, "and there is no disagreement about that" (al-Bājī, al-Muntaqā, vol. 5, p. 153), unless the worker is at fault; if the owner makes the worker liable, the contract is invalid (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 772). The International Islamic Fiqh Academy likewise forbids guaranteeing the capital or a fixed profit or one proportional to the capital (resolution no. 30): it agrees with the school.',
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
      fr: 'Ibn \'Abd al-Barr : « Le principe de la société, c\'est l\'égalité dans les capitaux, le travail, la perte et le profit ; si les montants des capitaux des deux associés diffèrent, le profit et la perte sont selon le capital de chacun d\'eux » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 780). Dans l\'école, on ne stipule donc pas un profit différent des parts : « il n\'est pas permis que le capital diffère et qu\'ils soient égaux dans le profit » (Risāla d\'Ibn Abī Zayd, p. 110). La société de travail est permise si le métier et le lieu sont les mêmes (al-Mudawwana, t. 3, p. 595). Pour la participation dégressive, l\'Académie internationale du fiqh islamique (résolution n° 136) exige des ventes séparées, au prix du jour de la vente : c\'est proche de l\'école, qui ne réunit pas société et vente dans un même marché (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 640).',
      ar: 'قال ابن عبد البر: اصل الشركة التساوي في رؤوس المال والأعمال والوضعية والربح فإن اختلفت مقادير رؤوس أموال الشريكين كان الربح والوضعية على قدر رأس مال كل واحد منهما (ابن عبد البر، الكافي، ج 2 ص 780)، وقال ابن أبي زيد: ولا يجوز أن يختلف رأس المال ويستويا في الربح (رسالة ابن أبي زيد، ص 110). وتجوز شركة الأبدان إذا اتحدت الصنعة والمكان (المدونة، ج 3 ص 595). وأجاز مجمع الفقه الإسلامي الدولي المشاركة المتناقصة ببيوع مستقلة بقيمة يوم البيع (القرار رقم 136)، وهو قريب من المذهب الذي لا يجمع بين الشركة والبيع في صفقة واحدة (ابن عبد البر، الكافي، ج 2 ص 640).',
      en: 'Ibn \'Abd al-Barr: "The principle of partnership is equality in capital, work, loss and profit; if the amounts of the two partners\' capital differ, the profit and the loss are according to each one\'s capital" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 780). In the school, then, no profit different from the shares is stipulated: "it is not permitted that the capital differs while they are equal in profit" (Ibn Abī Zayd, ar-Risāla, p. 110). A partnership in work is permitted if the trade and the place are the same (al-Mudawwana, vol. 3, p. 595). For diminishing partnership, the International Islamic Fiqh Academy (resolution no. 136) requires separate sales at the price of the day of sale: this is close to the school, which does not combine partnership and sale in one deal (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 640).',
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
      fr: 'Ibn Abī Zayd : « La location est permise s\'ils lui fixent une durée et nomment le prix » (Risāla d\'Ibn Abī Zayd, p. 109). Le Prophète ﷺ et Abū Bakr louèrent un guide pour l\'Hégire (al-Bukhārī 2263) ; et Allah sera l\'adversaire de celui qui a engagé un salarié, en a obtenu le travail et ne lui a pas donné son salaire (al-Bukhārī 2227). Pour la location qui finit en propriété, la résolution n° 110 de l\'Académie internationale du fiqh islamique exige une location réelle, puis une vente ou une donation distincte ; elle rejoint l\'école en laissant le bien loué à la charge du propriétaire, sauf abus ou négligence du locataire (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 757).',
      ar: 'قال ابن أبي زيد: والإجارة جائزة إذا ضربا لها أجلا وسميا الثمن (رسالة ابن أبي زيد، ص 109). واستأجر النبي ﷺ وأبو بكر رجلا هاديا خرّيتا (البخاري 2263)، ومن استأجر أجيرا فاستوفى منه ولم يعطه أجره فالله خصمه (البخاري 2227). وفي الإجارة المنتهية بالتمليك اشترط مجمع الفقه الإسلامي الدولي إجارة حقيقية ثم بيعا أو هبة بعقد مستقل (القرار رقم 110)، ووافق المذهب في أن ضمان العين المؤجرة على المالك إلا بتعدي المستأجر أو تفريطه (ابن عبد البر، الكافي، ج 2 ص 757).',
      en: 'Ibn Abī Zayd: "Hire is permitted if they set a term for it and name the price" (Ibn Abī Zayd, ar-Risāla, p. 109). The Prophet ﷺ and Abū Bakr hired a guide for the Hijra (al-Bukhārī 2263); and Allah will be the opponent of one who hired a worker, got the work from him and did not pay his wage (al-Bukhārī 2227). For a lease ending in ownership, resolution no. 110 of the International Islamic Fiqh Academy requires a real lease, then a separate sale or gift; it agrees with the school in leaving the leased item at the owner\'s risk, unless the hirer transgresses or is negligent (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 757).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'contrats',
  },
  {
    id: 'muamalat-contrats-004',
    question: {
      fr: 'Un client convient avec une banque de la marge ; la banque achète la voiture au comptant, puis la lui revend à terme (« murābaḥa au donneur d\'ordre d\'achat »). Que dit l\'école de Mālik ?',
      ar: 'اتفق عميل مع بنك على الربح، فاشترى البنك السيارة نقدا ثم باعها له إلى أجل (المرابحة للآمر بالشراء). ماذا يقول مذهب مالك؟',
      en: 'A client agrees the margin with a bank; the bank buys the car in cash, then resells it to him on deferred terms ("murābaḥa to the purchase orderer"). What does the school of Mālik say?',
    },
    options: [
      { id: 'a', text: { fr: 'Avec un engagement obligatoire, c\'est interdit ; sur une simple promesse, c\'est réprouvé : c\'est une porte de la \'īna', ar: 'إن كان على الإلزام فهو حرام، وإن كان على الموعد فهو مكروه، لأنه باب من أبواب العينة', en: 'With a binding commitment it is forbidden; on a mere promise it is disliked: it is a door to \'īna' } },
      { id: 'b', text: { fr: 'C\'est permis sans réserve, dès que la banque possède la voiture', ar: 'جائز مطلقا ما دام البنك قد ملك السيارة', en: 'It is permitted without reservation once the bank owns the car' } },
      { id: 'c', text: { fr: 'C\'est obligatoire pour éviter le prêt à intérêt', ar: 'واجب لتجنب القرض بفائدة', en: 'It is obligatory to avoid an interest loan' } },
      { id: 'd', text: { fr: 'C\'est permis seulement si la marge dépasse 10 %', ar: 'جائز إن زاد الربح على 10%', en: 'It is permitted only if the margin exceeds 10%' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik — ce sont ses paroles, non un hadith du Prophète ﷺ — a dit de celui qui négocie la marge avec le demandeur, puis achète la marchandise et la lui vend à terme : « c\'est cela la \'īna détestable » (al-Bājī, al-Muntaqā, t. 5, p. 71). Al-Bājī : « Si c\'est sur une promesse, c\'est réprouvé, et ce n\'est pas annulé, même s\'il a mentionné et chiffré le bénéfice ; et si c\'est sur un engagement obligatoire, c\'est interdit, et c\'est cela qui est annulé » (al-Bājī, al-Muntaqā, t. 5, p. 72). Al-Qarāfī range « achète pour toi au comptant, et je te l\'achète douze à terme » parmi les formes interdites (al-Qarāfī, adh-Dhakhīra, t. 5, p. 17), car c\'est un moyen d\'arriver à un prêt de dix contre onze (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 1003). L\'Académie internationale du fiqh islamique interdit elle aussi la promesse réciproque obligatoire, mais permet la vente si la banque possède la marchandise, la reçoit et en porte le risque (résolution n° 40-41, 5ᵉ session, Koweït, 1988) : sur ce point, elle s\'écarte de l\'école.',
      ar: 'قال مالك في الموازية، وهذا قوله لا حديث عن النبي ﷺ، فيمن سأل رجلا أن يبيع منه شيئا فيقول ابتاعه لك فيراوضه على الربح ثم يشتريه فيبيعه منه إلى أجل: أن هذه هي العينة المكروهة (الباجي، المنتقى، ج 5 ص 71). وقال الباجي: فإن كان على الموعد فهو مكروه، ولا ينتقض، وإن ذكر الربح وسماه، وإن كان على اللزوم فهو حرام، وهو الذي ينقض (الباجي، المنتقى، ج 5 ص 72). وعدّ القرافي من العينة المحظورة: اشتر لنفسك نقدا وأشتريها منك باثني عشر إلى أجل فهو حرام (القرافي، الذخيرة، ج 5 ص 17)، لأنها ذريعة إلى قرض عشرة بأحد عشر (المعونة للقاضي عبد الوهاب، ص 1003). ومنع مجمع الفقه الإسلامي الدولي المواعدة الملزمة للطرفين، لكنه أجاز البيع إذا ملك المصرف السلعة وقبضها وتحمل تبعة هلاكها (القرار رقم 40-41، الدورة الخامسة، الكويت، 1988)، فخالف المذهب في ذلك.',
      en: 'Mālik — these are his words, not a hadith of the Prophet ﷺ — said of one who negotiates the margin with the requester, then buys the goods and sells them to him on deferred terms: "this is the disliked \'īna" (al-Bājī, al-Muntaqā, vol. 5, p. 71). Al-Bājī: "If it is on a promise, it is disliked and not annulled, even if he mentioned and named the profit; and if it is on a binding commitment, it is forbidden, and that is what is annulled" (al-Bājī, al-Muntaqā, vol. 5, p. 72). Al-Qarāfī counts "buy it for yourself in cash, and I will buy it from you for twelve on deferred terms" among the forbidden forms (al-Qarāfī, adh-Dhakhīra, vol. 5, p. 17), because it is a means to a loan of ten for eleven (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 1003). The International Islamic Fiqh Academy also forbids a mutual binding promise, but permits the sale if the bank owns the goods, takes possession and bears their risk (resolution no. 40-41, 5th session, Kuwait, 1988): on this point it departs from the school.',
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
      fr: 'Ibn \'Abd al-Barr : « Le sens général du gharar, c\'est toute transaction entre deux contractants où entrent le risque, le jeu de hasard, et l\'ignorance de la marchandise et de la plupart de ses caractéristiques » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 735). Le Prophète ﷺ a interdit la vente au caillou et la vente aléatoire (gharar) (Muslim 1513), et la vente des fruits avant qu\'ils ne se colorent (Al-Muwaṭṭa\' 31, 11). Un aléa minime, qu\'on ne recherche pas, ne vicie pas la vente (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 735).',
      ar: 'قال ابن عبد البر: وجملة معنى الغرر أنه كل ما يتبايع به المتبايعان مما يدخله الخطر والقمار وجهل معرفة المبيع والإحاطة بأكثر صفاته (ابن عبد البر، الكافي، ج 2 ص 735). ونهى رسول الله ﷺ عن بيع الحصاة وعن بيع الغرر (مسلم 1513)، وعن بيع الثمار حتى تزهي (الموطأ 31، 11). واليسير من الغرر الذي لا يُقصد لا يفسد البيع (ابن عبد البر، الكافي، ج 2 ص 735).',
      en: 'Ibn \'Abd al-Barr: "The overall meaning of gharar is any transaction between two parties into which risk and gambling enter, and ignorance of the goods and of most of their features" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 735). The Prophet ﷺ forbade the pebble sale and the sale of uncertainty (gharar) (Muslim 1513), and the sale of fruit before it colours (Al-Muwaṭṭa\' 31, 11). Slight uncertainty that is not sought does not spoil the sale (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 735).',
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
      fr: '« Ô les croyants ! Le vin, le jeu de hasard, les pierres dressées, les flèches de divination ne sont qu\'une abomination, œuvre du Diable. Écartez-vous en, afin que vous réussissiez » [Al-Ma\'ida : 90]. Al-Qarāfī : « le maysir, c\'est le jeu d\'argent (qimār) » (al-Qarāfī, adh-Dhakhīra, t. 11, p. 172).',
      ar: '﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنْصَابُ وَالْأَزْلَامُ رِجْسٌ مِنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ لَعَلَّكُمْ تُفْلِحُونَ ﴾ [المائدة: 90]. قال القرافي: أن الميسر هو القمار (القرافي، الذخيرة، ج 11 ص 172).',
      en: '"O you who have believed, indeed, intoxicants, gambling, [sacrificing on] stone alters [to other than Allah], and divining arrows are but defilement from the work of Satan, so avoid it that you may be successful" [Al-Ma\'ida : 90]. Al-Qarāfī: "maysir is wagering (qimār)" (al-Qarāfī, adh-Dhakhīra, vol. 11, p. 172).',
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
      fr: '« Celui qui accapare est un pécheur » (Muslim 1605). Mālik ne l\'a pas limité au blé : il a dit — ce sont ses paroles, non un hadith du Prophète ﷺ — qu\'on empêche d\'accaparer ce qui nuit au marché, « comme on l\'empêche pour le grain » (al-Mudawwana, t. 3, p. 313) ; mais celui qui importe une marchandise d\'un autre pays est libre de la garder ou de la vendre (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 730).',
      ar: 'قال النبي ﷺ: « مَنِ احْتَكَرَ فَهُوَ خَاطِئٌ » (مسلم 1605). ولم يقصره مالك على القمح، فقال، وهذا قوله لا حديث عن النبي ﷺ: يمنع من يحتكره كما يمنع من الحب (المدونة، ج 3 ص 313)، وأما الجالب فيخلى بينه وبين ما شاء من حبسه وبيعه (ابن عبد البر، الكافي، ج 2 ص 730).',
      en: '"Whoever hoards is a sinner" (Muslim 1605). Mālik did not limit it to wheat: he said — these are his words, not a hadith of the Prophet ﷺ — that one who hoards what harms the market is prevented, "as he is prevented for grain" (al-Mudawwana, vol. 3, p. 313); but one who imports goods from another land is free to hold them back or sell them (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 730).',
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
      fr: '« Allah et Son Messager ont interdit la vente du vin, de la bête morte, du porc et des idoles » (al-Bukhārī 2236, Muslim 1581). Al-Qāḍī \'Abd al-Wahhāb compte parmi les ventes nulles celle de « ce qu\'on ne peut pas vendre, comme la vente d\'un homme libre, du vin et du porc pour un musulman, la vente des impuretés » (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, t. 2, p. 141).',
      ar: 'قال النبي ﷺ: « إِنَّ اللَّهَ وَرَسُولَهُ حَرَّمَ بَيْعَ الْخَمْرِ وَالْمَيْتَةِ وَالْخِنْزِيرِ وَالأَصْنَامِ » (البخاري 2236، مسلم 1581). وعدّ القاضي عبد الوهاب من فساد البيع كونه مما لا يصح بيعه وذلك كبيع الحر والخمر والخنزير في حق المسلم وبيع النجاسات (التلقين للقاضي عبد الوهاب، ج 2 ص 141).',
      en: '"Allah and His Messenger have forbidden the sale of wine, carrion, pork and idols" (al-Bukhārī 2236, Muslim 1581). Al-Qāḍī \'Abd al-Wahhāb counts among void sales that of "something whose sale is not valid, such as selling a free man, wine and pork in the case of a Muslim, selling impurities" (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, vol. 2, p. 141).',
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
      fr: 'Les titres de muqāraḍa représentent des parts dans le capital d\'un qirāḍ ; l\'Académie internationale du fiqh islamique interdit d\'y stipuler la garantie du capital ou un profit fixe ou proportionnel au capital, ce qui en ferait un prêt à intérêt (résolution n° 30, 4ᵉ session, Djeddah, 1988). Elle rejoint l\'école : Mālik — ce sont ses paroles, non un hadith du Prophète ﷺ — a dit : « car la condition de garantie dans le qirāḍ est nulle » (al-Bājī, al-Muntaqā, t. 5, p. 164), et une part du profit réservée à l\'un seul ne convient pas, « même s\'il s\'agit d\'un seul dirham » (al-Bājī, al-Muntaqā, t. 5, p. 160).',
      ar: 'صكوك المقارضة حصص في رأس مال القراض، ومنع مجمع الفقه الإسلامي الدولي النص فيها على ضمان رأس المال أو ربح مقطوع أو منسوب إلى رأس المال (القرار رقم 30، الدورة الرابعة، جدة، 1988)، وهذا موافق للمذهب، قال مالك، وهذا قوله لا حديث عن النبي ﷺ: لأن شرط الضمان في القراض باطل (الباجي، المنتقى، ج 5 ص 164)، واشتراط شيء من الربح خالصا لأحدهما لا يصلح وإن كان درهما واحدا (الباجي، المنتقى، ج 5 ص 160).',
      en: 'Muqāraḍa certificates represent shares in the capital of a qirāḍ; the International Islamic Fiqh Academy forbids stipulating in them a guarantee of the capital or a fixed profit or one proportional to the capital, which would make it an interest-bearing loan (resolution no. 30, 4th session, Jeddah, 1988). It agrees with the school: Mālik — these are his words, not a hadith of the Prophet ﷺ — said: "because the condition of liability in qirāḍ is void" (al-Bājī, al-Muntaqā, vol. 5, p. 164), and a part of the profit reserved for one alone is not valid, "even if it is a single dirham" (al-Bājī, al-Muntaqā, vol. 5, p. 160).',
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
      fr: 'L\'Académie internationale du fiqh islamique a jugé interdite l\'assurance commerciale à prime fixe, à cause de son aléa important, et permise l\'assurance coopérative (takaful), fondée sur le don et l\'entraide (résolution n° 9, 2ᵉ session, Djeddah, 1985 ; résolution n° 200). Cela rejoint l\'école : le gharar est ce où entrent « le risque, le jeu de hasard » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 735), et le risque, c\'est vendre « ce dont on ne sait s\'il restera sain et sauf ou s\'il périra » (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, t. 2, p. 151) ; mais l\'école tolère l\'aléa dans les dons : « Il est permis de donner une chose inconnue » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 1001).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن عقد التأمين التجاري ذي القسط الثابت محرم لما فيه من الغرر الكبير، وأن البديل الجائز هو التأمين التعاوني القائم على التبرع والتعاون (القرار رقم 9، الدورة الثانية، جدة، 1985؛ القرار رقم 200). وهذا موافق للمذهب: فالغرر ما يدخله الخطر والقمار (ابن عبد البر، الكافي، ج 2 ص 735)، والخطر بيع ما لا يدري أيسلم أم يتلف (التلقين للقاضي عبد الوهاب، ج 2 ص 151)، والمذهب يتسامح في الغرر في التبرعات: وجائز هبة المجهول (ابن عبد البر، الكافي، ج 2 ص 1001).',
      en: 'The International Islamic Fiqh Academy ruled commercial fixed-premium insurance forbidden, because of its major uncertainty, and cooperative insurance (takaful), based on donation and mutual help, permitted (resolution no. 9, 2nd session, Jeddah, 1985; resolution no. 200). This agrees with the school: gharar is that into which "risk and gambling" enter (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 735), and risk is selling "what one does not know whether it will remain safe or perish" (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, vol. 2, p. 151); but the school tolerates uncertainty in gifts: "It is permitted to give something unknown" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 1001).',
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
      fr: 'La location porte sur l\'usage d\'un bien contre un loyer. Ibn Abī Zayd : « La location est comme la vente pour ce qui y est permis et interdit », et « La location est permise s\'ils lui fixent une durée et nomment le prix » (Risāla d\'Ibn Abī Zayd, p. 109). Pour la location qui se termine en propriété, la résolution n° 110 de l\'Académie internationale du fiqh islamique interdit qu\'elle se transforme automatiquement en vente et exige une location réelle, puis une vente ou une donation distincte, ou une promesse de vente ; elle rejoint l\'école sur l\'entretien, à la charge du bailleur : « Il n\'est pas permis de louer la maison à condition que le locataire en fasse les réparations, sauf si on les lui décompte de son loyer » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 748).',
      ar: 'الإجارة تمليك منفعة بعوض، قال ابن أبي زيد: والكراء كالبيع فيما يحل ويحرم، وقال: والإجارة جائزة إذا ضربا لها أجلا وسميا الثمن (رسالة ابن أبي زيد، ص 109). وفي الإجارة المنتهية بالتمليك منع مجمع الفقه الإسلامي الدولي انقلاب الإجارة بيعا تلقائيا، واشترط إجارة حقيقية ثم عقد بيع أو هبة مستقلا أو وعدا بالتمليك (القرار رقم 110)، ووافق المذهب في الصيانة: ولا يجوز أن يكتري الدار على أن عليه صلاح ما استرم منها إلا أن يحتسب له ذلك في كرائه (ابن عبد البر، الكافي، ج 2 ص 748).',
      en: 'A lease covers the use of an item against rent. Ibn Abī Zayd: "Hire is like sale in what is permitted and forbidden in it", and "Hire is permitted if they set a term for it and name the price" (Ibn Abī Zayd, ar-Risāla, p. 109). For a lease ending in ownership, resolution no. 110 of the International Islamic Fiqh Academy forbids it turning automatically into a sale and requires a real lease, then a separate sale or gift, or a promise of sale; it agrees with the school on maintenance, borne by the lessor: "It is not permitted to rent the house on condition that the tenant carries out its repairs, unless they are deducted from his rent" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 748).',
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
      fr: 'L\'un apporte le capital, l\'autre le travail, et le profit se partage selon leur condition, « que ce soit la moitié, le tiers, le quart ou une part connue » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 771). Mālik — ce sont ses paroles, non un hadith du Prophète ﷺ — a dit : « Le qirāḍ ne convient qu\'avec du numéraire d\'or ou d\'argent » (al-Bājī, al-Muntaqā, t. 5, p. 156), et « le qirāḍ ne se fait pas à terme » (al-Bājī, al-Muntaqā, t. 5, p. 162) ; et si le propriétaire impose la garantie au travailleur, le contrat est vicié (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 772). L\'Académie internationale du fiqh islamique rejoint l\'école sur la garantie : le gérant, ou la banque dans un compte d\'investissement, ne garantit pas le capital (résolutions n° 30 et 86) ; mais elle s\'en écarte en permettant de fixer une durée à la muḍāraba (résolution n° 123).',
      ar: 'يقدم أحدهما المال والآخر العمل، والربح بينهما على شرطهما نصفا كان أو ثلثا أو ربعا أو جزءا معلوما (ابن عبد البر، الكافي، ج 2 ص 771). وقال مالك، وهذا قوله لا حديث عن النبي ﷺ: لا يصلح القراض إلا في العين من الذهب أو الورق (الباجي، المنتقى، ج 5 ص 156)، وقال: لأن القراض لا يكون إلى أجل (الباجي، المنتقى، ج 5 ص 162)، ولو شرط رب المال على العامل الضمان كان العقد فاسدا (ابن عبد البر، الكافي، ج 2 ص 772). ووافق مجمع الفقه الإسلامي الدولي المذهب في منع ضمان المضارب أو البنك في حساب الاستثمار لرأس المال (القرار رقم 30؛ القرار رقم 86)، وخالفه في إجازة توقيت المضاربة (القرار رقم 123).',
      en: 'One provides the capital, the other the work, and the profit is shared according to their condition, "whether a half, a third, a quarter or a known portion" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 771). Mālik — these are his words, not a hadith of the Prophet ﷺ — said: "Qirāḍ is only valid with coin of gold or silver" (al-Bājī, al-Muntaqā, vol. 5, p. 156), and "qirāḍ is not for a term" (al-Bājī, al-Muntaqā, vol. 5, p. 162); and if the owner makes the worker liable, the contract is invalid (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 772). The International Islamic Fiqh Academy agrees with the school on liability: the manager, or the bank in an investment account, does not guarantee the capital (resolutions no. 30 and 86); but it departs from it by allowing a fixed term for mudāraba (resolution no. 123).',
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
      fr: 'Chaque associé apporte une part du capital ; ils le mêlent et y travaillent ensemble (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, t. 2, p. 163). Dans l\'école, le profit, la perte et le travail sont à la mesure de l\'argent de chacun : « La société d\'argent est permise à condition que le profit entre eux soit à la mesure de ce que chacun a apporté » (Risāla d\'Ibn Abī Zayd, p. 110) ; si l\'un a apporté plus et qu\'ils ont stipulé un profit égal, on les ramène à la mesure de leurs capitaux (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 783). La société des réputations (wujūh), sans argent ni métier, est nulle (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 1144).',
      ar: 'يخرج كل شريك رأس مال ثم يخلطانه ويعملان جميعا فيه (التلقين للقاضي عبد الوهاب، ج 2 ص 163)، والربح والخسارة والعمل بقدر المال، قال ابن أبي زيد: وتجوز الشركة بالأموال على أن يكون الربح بينهما بقدر ما أخرج كل واحد منهما (رسالة ابن أبي زيد، ص 110)، فإن أخرج أحدهما أكثر واشترطا التساوي في الربح رُدّا إلى قدر رؤوس أموالهما (ابن عبد البر، الكافي، ج 2 ص 783). وشركة الوجوه، بلا مال ولا صنعة، باطلة (المعونة للقاضي عبد الوهاب، ص 1144).',
      en: 'Each partner provides a share of the capital; they mix it and work with it together (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, vol. 2, p. 163). In the school, profit, loss and work are in proportion to each one\'s money: "Partnership in money is permitted on condition that the profit between them is in proportion to what each brought" (Ibn Abī Zayd, ar-Risāla, p. 110); if one brought more and they stipulated equal profit, they are brought back to the proportion of their capital (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 783). The partnership of reputations (wujūh), without money or trade, is void (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 1144).',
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
      fr: '« Celui qui avance le prix pour quelque chose, qu\'il le fasse pour une mesure connue, un poids connu, jusqu\'à un terme connu » (al-Bukhārī 2240, Muslim 1604). Le terme peut être une saison connue : « Il est permis de faire le salam jusqu\'à la cueillette des dattes et la moisson » (al-Bājī, al-Muntaqā, t. 4, p. 298). Et l\'on n\'y stipule pas de clause pénale de retard, car l\'objet du salam est une dette, et augmenter une dette en échange d\'un délai est le ribā de la Jāhiliyya, décrit par Zayd ibn Aslam, un Successeur — ce sont ses paroles, non un hadith du Prophète ﷺ (Al-Muwaṭṭa\' 31, 83). L\'Académie internationale du fiqh islamique (résolution n° 85) rejoint l\'école sur ces deux points.',
      ar: 'قال النبي ﷺ: « مَنْ أَسْلَفَ فِي شَىْءٍ فَفِي كَيْلٍ مَعْلُومٍ، وَوَزْنٍ مَعْلُومٍ، إِلَى أَجَلٍ مَعْلُومٍ » (البخاري 2240، مسلم 1604). ويجوز الأجل بموسم معروف: ويجوز أن يسلم إلى الجداد والحصاد (الباجي، المنتقى، ج 4 ص 298). ولا يُشترط فيه شرط جزائي، لأن المسلم فيه دين، والزيادة في الدين مقابل التأخير ربا الجاهلية الذي وصفه زيد بن أسلم، وهو تابعي، وهذا قوله لا حديث عن النبي ﷺ (الموطأ 31، 83). ووافق مجمع الفقه الإسلامي الدولي المذهب في المسألتين (القرار رقم 85).',
      en: '"Whoever pays in advance for something, let him do so for a known measure, a known weight, until a known term" (al-Bukhārī 2240, Muslim 1604). The term may be a known season: "It is permitted to make the salam until the date harvest and the grain harvest" (al-Bājī, al-Muntaqā, vol. 4, p. 298). And no late-delivery penalty clause is stipulated, because the object of salam is a debt, and increasing a debt in exchange for a delay is the ribā of the Jāhiliyya, described by Zayd ibn Aslam, a Successor — these are his words, not a hadith of the Prophet ﷺ (Al-Muwaṭṭa\' 31, 83). The International Islamic Fiqh Academy (resolution no. 85) agrees with the school on both points.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'contrats-specifiques',
  },
  {
    id: 'muamalat-contrat-spec-005',
    question: {
      fr: 'Selon l\'école de Mālik, comment se fait l\'istiṣnā\' (commander à un artisan un objet à fabriquer) ?',
      ar: 'كيف يكون الاستصناع (طلب صنع شيء من صانع) في مذهب مالك؟',
      en: 'According to the school of Mālik, how is istiṣnā\' (ordering an article to be made by a craftsman) done?',
    },
    options: [
      { id: 'a', text: { fr: 'Comme un salam : objet décrit à la charge de l\'artisan, terme fixé, et prix avancé ou payé un ou deux jours après', ar: 'سلمًا: شيء موصوف في ذمة الصانع، إلى أجل، ويقدم الثمن أو يدفع بعد يوم أو يومين', en: 'As a salam: a described article owed by the craftsman, a set term, and the price paid in advance or a day or two later' } },
      { id: 'b', text: { fr: 'Comme un contrat à part, où le prix peut être différé et échelonné', ar: 'عقدا مستقلا يجوز فيه تأجيل الثمن وتقسيطه', en: 'As a separate contract, in which the price may be deferred and paid in instalments' } },
      { id: 'c', text: { fr: 'Comme un don', ar: 'تبرعا', en: 'As a gift' } },
      { id: 'd', text: { fr: 'Comme un prêt d\'argent', ar: 'إقراض مال', en: 'As a loan of money' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Les livres de l\'école rangent l\'istiṣnā\' dans le salam, sous « le salaf dans les objets fabriqués ». Ibn al-Qāsim : s\'il a fixé un terme éloigné à l\'objet, l\'a mis à la charge de celui qui le fabrique selon une description connue, sans matière ni artisan déterminés, « et qu\'il a avancé le capital ou l\'a payé un ou deux jours après sans fixer de terme au capital, ce salaf est permis » ; et quand Saḥnūn lui demanda si, avec un terme éloigné pour le prix, « c\'est vicié et devient une dette contre une dette » selon Mālik, il répondit : oui (al-Mudawwana, t. 3, p. 69). L\'Académie internationale du fiqh islamique (résolution n° 65, 7ᵉ session, Djeddah, 1992) en a fait un contrat indépendant, où le prix peut être différé ou échelonné et où une clause pénale peut être stipulée : sur ces deux points, elle s\'écarte de l\'école.',
      ar: 'تجعل كتب المذهب الاستصناع في باب السلم، تحت السلف في الصناعات. قال ابن القاسم: إذا ضرب للسلعة التي استعملها أجلا بعيدا وجعل ذلك مضمونا على الذي يعملها بصفة معلومة وليس من شيء بعينه يريبه إياه يعمله منه ولم يشترط أن يعمله رجل بعينه وقدم رأس المال أو دفع رأس المال بعد يوم أو يومين ولم يضرب لرأس المال أجلا فهذا السلف جائز، وسأله سحنون: وإن ضرب لرأس المال أجلا بعيدا والمسألة على حالها فسد وصار دينا في دين في قول مالك؟ قال: نعم (المدونة، ج 3 ص 69). وجعله مجمع الفقه الإسلامي الدولي عقدا مستقلا يجوز فيه تأجيل الثمن أو تقسيطه ويجوز أن يتضمن شرطا جزائيا (القرار رقم 65، الدورة السابعة، جدة، 1992)، فخالف المذهب في هاتين المسألتين.',
      en: 'The books of the school place istiṣnā\' under salam, as "salaf in manufactured goods". Ibn al-Qāsim: if he set a distant term for the article, made it the liability of the one who makes it with a known description, with no particular material or craftsman, "and he paid the capital in advance or paid it a day or two later without setting a term for the capital, then this salaf is permitted"; and when Saḥnūn asked him whether, with a distant term for the price, "it is spoiled and becomes a debt for a debt" according to Mālik, he answered: yes (al-Mudawwana, vol. 3, p. 69). The International Islamic Fiqh Academy (resolution no. 65, 7th session, Jeddah, 1992) made it an independent contract, in which the price may be deferred or paid in instalments and a penalty clause may be stipulated: on these two points it departs from the school.',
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
      fr: 'Un client veut régler ses mensualités avant leur échéance, et la banque lui propose en échange une remise sur la dette (« réduis et je paie plus tôt »). Que dit l\'école de Mālik ?',
      ar: 'أراد عميل أن يسدد أقساطه قبل حلولها، فعرض عليه البنك أن يحط عنه من الدين مقابل التعجيل (ضع وتعجل). ماذا يقول مذهب مالك؟',
      en: 'A client wants to settle his instalments before they fall due, and the bank offers him a reduction of the debt in exchange ("reduce and I will pay early"). What does the school of Mālik say?',
    },
    options: [
      { id: 'a', text: { fr: 'C\'est permis sans réserve', ar: 'جائز مطلقا', en: 'It is permitted without reservation' } },
      { id: 'b', text: { fr: 'C\'est interdit : réduire une dette pour qu\'elle soit payée plus tôt est de l\'usure, comme l\'augmenter pour la retarder', ar: 'ممنوع: الوضيعة من الدين على تعجيله ربا، كالزيادة فيه على تأخيره', en: 'It is forbidden: reducing a debt for early payment is usury, like increasing it for a delay' } },
      { id: 'c', text: { fr: 'C\'est obligatoire pour la banque', ar: 'واجب على البنك', en: 'It is obligatory for the bank' } },
      { id: 'd', text: { fr: 'C\'est permis seulement si la remise dépasse la moitié de la dette', ar: 'جائز إن زادت الوضيعة على نصف الدين', en: 'It is permitted only if the reduction exceeds half the debt' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Abī Zayd : « Il n\'est pas permis de réduire une dette pour qu\'elle soit payée plus tôt, ni de la retarder contre un surplus » (Risāla d\'Ibn Abī Zayd, p. 105). Mālik — ce sont ses paroles, non un hadith du Prophète ﷺ — a dit : « La chose détestable sur laquelle il n\'y a pas de divergence chez nous, c\'est qu\'un homme ait sur un autre une dette à terme, que le créancier lui en fasse remise d\'une partie, et que le débiteur la paie plus tôt » ; il l\'a mise au même rang que celui qui retarde sa créance contre un surplus, puis a dit : « c\'est l\'usure elle-même, sans aucun doute » (Al-Muwaṭṭa\' 31, 83). L\'Académie internationale du fiqh islamique l\'a permis s\'il n\'y a pas d\'accord préalable (résolution n° 64, 7ᵉ session, Djeddah, 1992) : elle s\'écarte ici de l\'école.',
      ar: 'قال ابن أبي زيد: ولا تجوز الوضيعة من الدين على تعجيله ولا التأخير به على الزيادة فيه (رسالة ابن أبي زيد، ص 105). وقال مالك، وهذا قوله لا حديث عن النبي ﷺ: « وَالأَمْرُ الْمَكْرُوهُ الَّذِي لاَ اخْتِلاَفَ فِيهِ عِنْدَنَا أَنْ يَكُونَ لِلرَّجُلِ عَلَى الرَّجُلِ الدَّيْنُ إِلَى أَجَلٍ فَيَضَعُ عَنْهُ الطَّالِبُ وَيُعَجِّلُهُ الْمَطْلُوبُ »، وجعله بمنزلة من يؤخر دينه بعد حلوله ويزيده غريمه، ثم قال: « فَهَذَا الرِّبَا بِعَيْنِهِ لاَ شَكَّ فِيهِ » (الموطأ 31، 83). وأجازه مجمع الفقه الإسلامي الدولي إذا لم يكن بناء على اتفاق مسبق (القرار رقم 64، الدورة السابعة، جدة، 1992)، فخالف المذهب في ذلك.',
      en: 'Ibn Abī Zayd: "It is not permitted to reduce a debt for its early payment, nor to defer it for an increase" (Ibn Abī Zayd, ar-Risāla, p. 105). Mālik — these are his words, not a hadith of the Prophet ﷺ — said: "The disliked matter about which there is no disagreement among us is that a man has a debt on another for a term, then the creditor reduces it for him and the debtor pays it early"; he put it on the same level as one who defers his debt for an increase, then said: "this is usury itself, without any doubt" (Al-Muwaṭṭa\' 31, 83). The International Islamic Fiqh Academy permitted it when there is no prior agreement (resolution no. 64, 7th session, Jeddah, 1992): here it departs from the school.',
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
      fr: 'Selon la résolution n° 63 de l\'Académie internationale du fiqh islamique, le principe est l\'interdiction de prendre des parts dans une société qui recourt parfois à l\'usure, même si son activité principale est licite. Les anciens livres de l\'école ne connaissent pas la société par actions sous cette forme ; mais l\'accord des deux parties ne rend pas licite ce que la Loi interdit (Ibn \'Abd al-Barr, al-Istidhkār, t. 6, p. 419). Avant d\'acheter, on interroge un savant de confiance.',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن الأصل حرمة الإسهام في شركات تتعامل أحيانا بالمحرمات كالربا ولو كان نشاطها الأساسي مشروعا (القرار رقم 63). ولا تعرف كتب المذهب القديمة شركة المساهمة بهذه الصورة، لكن ما حرمه الشرع حرام وإن تراضى به المتبايعان (ابن عبد البر، الاستذكار، ج 6 ص 419)، فيُسأل عالم موثوق قبل الشراء.',
      en: 'According to resolution no. 63 of the International Islamic Fiqh Academy, the principle is the prohibition of taking shares in a company that sometimes uses usury, even if its main activity is lawful. The old books of the school do not know the joint-stock company in this form; but the agreement of both parties does not make lawful what the Law forbids (Ibn \'Abd al-Barr, al-Istidhkār, vol. 6, p. 419). Before buying, ask a trusted scholar.',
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
      fr: 'Le hadith exige l\'échange « de main à main » quand les catégories diffèrent (Muslim 1587), et les billets ont les règles de l\'or et de l\'argent (résolution n° 21). L\'Académie internationale du fiqh islamique interdit la vente de devises à terme (résolution n° 102, 11ᵉ session, Manama, 1998), et elle rejoint l\'école : « Il n\'y entre ni transfert de dette, ni garantie, ni option, ni promesse, ni le moindre report » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 635).',
      ar: 'قال النبي ﷺ: « فَإِذَا اخْتَلَفَتْ هَذِهِ الأَصْنَافُ فَبِيعُوا كَيْفَ شِئْتُمْ إِذَا كَانَ يَدًا بِيَدٍ » (مسلم 1587)، وللأوراق النقدية أحكام الذهب والفضة (القرار رقم 21). ومنع مجمع الفقه الإسلامي الدولي بيع العملات آجلا (القرار رقم 102، الدورة الحادية عشرة، المنامة، 1998)، وهذا موافق للمذهب: ولا تجوز فيه حوالة ولا ضمان ولا خيار ولا عدة ولا شيء من النظرة (ابن عبد البر، الكافي، ج 2 ص 635).',
      en: 'The hadith requires exchange "hand to hand" when the categories differ (Muslim 1587), and banknotes have the rules of gold and silver (resolution no. 21). The International Islamic Fiqh Academy forbids forward currency sales (resolution no. 102, 11th session, Manama, 1998), and it agrees with the school: "There is no transfer of debt in it, no guarantee, no option, no promise, and no deferment at all" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 635).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'finance-numerique',
  },
  {
    id: 'muamalat-dropship-001',
    question: {
      fr: 'Revendre une marchandise qu\'on a achetée mais pas encore reçue (par exemple un téléphone, en « dropshipping ») : que dit l\'école de Mālik ?',
      ar: 'بيع سلعة اشتُريت ولم تُقبض بعد (كهاتف في البيع بالتوريد المباشر): ماذا يقول مذهب مالك؟',
      en: 'Reselling goods one has bought but not yet received (e.g. a phone, in "dropshipping"): what does the school of Mālik say?',
    },
    options: [
      { id: 'a', text: { fr: 'C\'est interdit pour toute marchandise, sans exception', ar: 'ممنوع في كل سلعة بلا استثناء', en: 'It is forbidden for all goods, without exception' } },
      { id: 'b', text: { fr: 'L\'interdiction ne vise que la nourriture ; une autre marchandise déjà achetée peut être revendue avant d\'en prendre possession', ar: 'النهي خاص بالطعام، وغيره مما اشتُري يجوز بيعه قبل قبضه', en: 'The prohibition concerns food only; other goods already bought may be resold before taking possession' } },
      { id: 'c', text: { fr: 'Il faut seulement prévenir le client', ar: 'يكفي إعلام المشتري', en: 'One need only inform the customer' } },
      { id: 'd', text: { fr: 'C\'est permis même pour une marchandise qu\'on n\'a pas encore achetée', ar: 'جائز ولو في سلعة لم تُشتر بعد', en: 'It is permitted even for goods one has not yet bought' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Celui qui achète de la nourriture ne la revend pas avant d\'en avoir reçu la pleine livraison » (al-Bukhārī 2136) : pour la nourriture achetée au poids, à la mesure ou au nombre, on attend la pleine livraison (Risāla d\'Ibn Abī Zayd, p. 103). Al-Bājī : « Et si ce n\'est pas de la nourriture, la doctrine de Mālik est que cette règle n\'a aucune place en dehors de la nourriture » (al-Bājī, al-Muntaqā, t. 4, p. 280). Mais vendre ce qu\'on n\'a pas encore acheté est autre chose : « Ne vends pas ce que tu n\'as pas » (Abū Dāwūd 3503).',
      ar: 'قال النبي ﷺ: « مَنِ ابْتَاعَ طَعَامًا فَلاَ يَبِعْهُ حَتَّى يَسْتَوْفِيَهُ » (البخاري 2136)، فالطعام المشترى على وزن أو كيل أو عدد لا يباع قبل أن يستوفى (رسالة ابن أبي زيد، ص 103). وقال الباجي: وإن كان غير مطعوم فمذهب مالك أنه لا مدخل لهذا الحكم في غير المطعوم (الباجي، المنتقى، ج 4 ص 280). أما بيع ما لم يشتره بعد فشيء آخر: « لاَ تَبِعْ مَا لَيْسَ عِنْدَكَ » (أبو داود 3503).',
      en: '"Whoever buys food should not sell it until he has received it in full" (al-Bukhārī 2136): food bought by weight, measure or number waits for full delivery (Ibn Abī Zayd, ar-Risāla, p. 103). Al-Bājī: "And if it is not food, Mālik\'s doctrine is that this ruling has no place outside food" (al-Bājī, al-Muntaqā, vol. 4, p. 280). But selling what one has not yet bought is another matter: "Do not sell what you do not have" (Abū Dāwūd 3503).',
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
