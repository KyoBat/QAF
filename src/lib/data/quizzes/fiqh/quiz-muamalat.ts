/**
 * Quiz Fiqh - Muamalat (Transactions Commerciales)
 *
 * Ce quiz couvre le cours vérifié du fiqh des transactions (fiqh-muamalat) :
 * vente, ribā, aléa, options, 'īna, société, qirāḍ, location, prêt, salam,
 * murābaḥa. Chaque explication cite sa preuve : Coran, hadith numéroté,
 * Al-Muwaṭṭa' de Mālik, livre malikite avec tome et page (Risāla, al-Mudawwana,
 * al-Kāfī, al-Istidhkār, al-Muntaqā, at-Talqīn, al-Ma'ūna, adh-Dhakhīra), ou
 * résolution de l'Académie internationale du fiqh islamique, avec la position
 * de l'école à son égard.
 *
 * Revu le 12 décembre 2026 sur la version malikite sourcée du cours : la vente
 * engage par la parole (pas d'option de la séance), clause qui empêche l'acheteur
 * de disposer de son bien, 'īna et ventes à terme (sadd adh-dharā'i'),
 * murābaḥa au donneur d'ordre (l'Académie, n° 40-41, s'en écarte), profit de la
 * société à la mesure du capital, surplus sans condition dans le prêt (qualité
 * permise, nombre détestable selon Mālik), conditions du salam. Retirés :
 * Abū Dāwūd 3594 (« المسلمون على شروطهم »), Ibn Mājah 2246, al-Bukhārī 1486,
 * 2242, 2263, 2305 et 2329, et le hadith des graisses fondues.
 *
 * Niveau : Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'muamalat-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que signifie "Mu\'amalat" (معاملات) ?',
      ar: 'ما معنى "المعاملات"؟',
      en: 'What does "Mu\'amalat" mean?',
    },
    options: [
      { id: 'a', text: { fr: 'Les actes d\'adoration', ar: 'العبادات', en: 'Acts of worship' } },
      { id: 'b', text: { fr: 'Les règles des échanges de biens entre les gens (vente, location, prêt…)', ar: 'أحكام تبادل الأموال بين الناس (البيع، الإجارة، القرض…)', en: 'The rules of exchanges of goods between people (sale, lease, loan…)' } },
      { id: 'c', text: { fr: 'Les punitions légales', ar: 'العقوبات الشرعية', en: 'Legal punishments' } },
      { id: 'd', text: { fr: 'Les croyances', ar: 'العقائد', en: 'Beliefs' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mu\'āmalāt est le pluriel de mu\'āmala : ce qui se passe entre les gens quand ils donnent et reçoivent des biens. Le fiqh des transactions est la connaissance de leurs règles : ce qui est licite et ce qui est interdit, ce qui est valide et ce qui est nul. Ses chapitres : la vente, l\'usure (ribā), le change, la location, le qirāḍ, l\'association, le salam, le prêt et le gage. Leur base : « Alors qu\'Allah a rendu licite le commerce, et illicite l\'intérêt » (Al-Baqara : 275).',
      ar: 'المعاملات جمع معاملة: ما يجري بين الناس من أخذ وعطاء في الأموال. وفقه المعاملات معرفة أحكامها: ما يحل منها وما يحرم، وما يصح وما يفسد. وأبوابه: البيع، والربا، والصرف، والإجارة، والقراض، والشركة، والسلم، والقرض، والرهن. وأصلها: ﴿ وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا ﴾ (البقرة: 275).',
      en: 'Mu\'āmalāt is the plural of mu\'āmala: what passes between people when they give and receive property. The fiqh of transactions is the knowledge of their rules: what is lawful and what is forbidden, what is valid and what is void. Its chapters: sale, usury (ribā), exchange, lease, qirāḍ, partnership, salam, loan and pledge. Their basis: "But Allah has permitted trade and has forbidden interest" (Al-Baqara: 275).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '001-introduction',
    },
    points: 10,
    tags: ['fiqh', 'muamalat', 'definition'],
  },
  {
    id: 'muamalat-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Qu\'est-ce que le "Riba" (الربا) ?',
      ar: 'ما هو الربا؟',
      en: 'What is "Riba"?',
    },
    options: [
      { id: 'a', text: { fr: 'Le commerce licite', ar: 'التجارة الحلال', en: 'Lawful commerce' } },
      { id: 'b', text: { fr: 'L\'usure : une augmentation interdite dans les dettes et dans les ventes', ar: 'زيادة محرمة في الديون والبيوع', en: 'Usury: a forbidden increase in debts and in sales' } },
      { id: 'c', text: { fr: 'Le profit honnête', ar: 'الربح الشريف', en: 'Honest profit' } },
      { id: 'd', text: { fr: 'La zakat', ar: 'الزكاة', en: 'Zakat' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ribā signifie « augmentation » ; dans la Loi, c\'est une augmentation qu\'Allah a interdite dans les dettes et dans les ventes. Ibn Abī Zayd : « Allah a rendu licite la vente et interdit l\'usure. L\'usure de la Jāhiliyya était dans les dettes : soit il le paie, soit il augmente pour lui la dette. Et parmi l\'usure hors du délai, il y a vendre l\'argent contre l\'argent de main à main avec une différence, et de même l\'or contre l\'or » (Risāla d\'Ibn Abī Zayd, p. 102). Manger l\'usure fait partie des sept péchés destructeurs (Al-Bukhari 2766).',
      ar: 'الربا لغةً الزيادة، وشرعًا زيادة حرّمها الله في الديون والبيوع. قال ابن أبي زيد: وأحل الله البيع وحرم الربا وكان ربا الجاهلية في الديون إما أن يقضيه وإما أن يربي له فيه ومن الربا في غير النسيئة بيع الفضة بالفضة يدا بيد متفاضلا وكذلك الذهب بالذهب (رسالة ابن أبي زيد، ص 102). وأكل الربا من السبع الموبقات: « اجْتَنِبُوا السَّبْعَ الْمُوبِقَاتِ » (البخاري 2766).',
      en: 'Ribā means "increase"; in the Law, it is an increase that Allah has forbidden in debts and in sales. Ibn Abī Zayd: "Allah has made sale lawful and forbidden usury. The usury of the Jāhiliyya was in debts: either he pays it, or he increases the debt for him. And among usury other than that of delay is selling silver for silver hand to hand with a difference, and likewise gold for gold" (Ibn Abī Zayd, ar-Risāla, p. 102). Consuming usury is among the seven destructive sins (Al-Bukhari 2766).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '006-riba-intro',
    },
    points: 10,
    tags: ['fiqh', 'muamalat', 'riba'],
  },
  {
    id: 'muamalat-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Le commerce (Bay\') est permis en Islam tant qu\'il respecte les conditions de validité.',
      ar: 'البيع مباح في الإسلام ما دام يستوفي شروط الصحة.',
      en: 'Trade (Bay\') is permitted in Islam as long as it meets validity conditions.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. « Alors qu\'Allah a rendu licite le commerce » (Al-Baqara : 275). Ibn \'Abd al-Barr : « L\'origine, dans les ventes, est qu\'elles sont licites quand il s\'agit d\'un commerce par consentement mutuel, sauf ce qu\'Allah, exalté et glorifié soit-Il, a interdit par la bouche de Son Messager ﷺ, par un texte explicite ou par ce qui a le sens du texte : cela est interdit, même si les deux parties y consentent » (Ibn \'Abd al-Barr, al-Istidhkār, t. 6, p. 419). Les conditions de validité portent sur les deux contractants (puberté, absence d\'interdiction, consentement) et sur la chose vendue et le prix (qu\'on puisse les vendre et les livrer, qu\'ils soient connus et appartiennent au vendeur) (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 730-731 ; al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, t. 2, p. 141-153).',
      ar: 'صحيح. ﴿ وَأَحَلَّ اللَّهُ الْبَيْعَ ﴾ (البقرة: 275). وقال ابن عبد البر: الأصل في البيوع أنها حلال إذا كانت تجارة عن تراض إلا ما حرمه الله عز وجل على لسان رسوله ﷺ نصا أو كان في معنى النص فإن ذلك حرام وإن تراضى به المتبايعان (ابن عبد البر، الاستذكار، ج 6 ص 419). وشروط الصحة: في المتعاقدين البلوغ وعدم الحجر والرضا، وفي المبيع والثمن أن يصح بيعهما، وأن يقدر على تسليمهما، وأن يكونا معلومين مملوكين للبائع (ابن عبد البر، الكافي، ج 2 ص 730-731؛ القاضي عبد الوهاب، التلقين، ج 2 ص 141-153).',
      en: 'True. "But Allah has permitted trade" (Al-Baqara: 275). Ibn \'Abd al-Barr: "The origin in sales is that they are lawful when they are trade by mutual consent, except what Allah, Exalted and Glorified, has forbidden on the tongue of His Messenger ﷺ, by an explicit text or by what has the meaning of the text: that is forbidden, even if both parties consent to it" (Ibn \'Abd al-Barr, al-Istidhkār, vol. 6, p. 419). The conditions of validity concern the two contracting parties (puberty, no interdiction, consent) and the thing sold and the price (that they can be sold and delivered, are known and belong to the seller) (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 730-731; al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, vol. 2, p. 141-153).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '001-introduction',
    },
    points: 10,
    tags: ['fiqh', 'muamalat', 'bay'],
  },
  {
    id: 'muamalat-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Qu\'est-ce que le "Gharar" (الغرر) ?',
      ar: 'ما هو الغرر؟',
      en: 'What is "Gharar"?',
    },
    options: [
      { id: 'a', text: { fr: 'La garantie', ar: 'الضمان', en: 'The guarantee' } },
      { id: 'b', text: { fr: 'L\'aléa : l\'inconnu dans la chose vendue, le prix ou le terme', ar: 'الخطر والجهالة في المبيع أو الثمن أو الأجل', en: 'Uncertainty: the unknown in the thing sold, the price or the term' } },
      { id: 'c', text: { fr: 'Le bénéfice', ar: 'الربح', en: 'The profit' } },
      { id: 'd', text: { fr: 'Le contrat', ar: 'العقد', en: 'The contract' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Abū Hurayra : « Le Messager d\'Allah ﷺ a interdit la vente au caillou et la vente aléatoire (gharar) » (Muslim 1513). Ibn Abī Zayd : « Tout contrat de vente, de location ou de louage comportant un risque ou un aléa dans le prix, dans la chose vendue ou dans le terme n\'est pas permis » (Risāla d\'Ibn Abī Zayd, p. 104). Exemples : la vente de la portée de la portée, payable quand la chamelle aurait mis bas puis que sa petite aurait mis bas (Al-Bukhari 2143), et la vente des fruits avant que leur maturité n\'apparaisse (Al-Muwaṭṭa\' 31, 11), dont Mālik a dit : « Vendre les fruits avant que leur maturité n\'apparaisse fait partie de la vente aléatoire » (Al-Muwaṭṭa\' 31, 12). Ce sont les paroles de Mālik, et non un hadith du Prophète ﷺ.',
      ar: 'قال أبو هريرة: « نَهَى رَسُولُ اللَّهِ ﷺ عَنْ بَيْعِ الْحَصَاةِ وَعَنْ بَيْعِ الْغَرَرِ » (مسلم 1513). وقال ابن أبي زيد: وكل عقد بيع أو إجارة أو كراء بخطر أو غرر في ثمن أو مثمون أو أجل فلا يجوز (رسالة ابن أبي زيد، ص 104). ومن أمثلته: « نَهَى عَنْ بَيْعِ حَبَلِ الْحَبَلَةِ » (البخاري 2143)، وبيع الثمار قبل بدو صلاحها (الموطأ 31، 11)، وقال مالك: « وَبَيْعُ الثِّمَارِ قَبْلَ أَنْ يَبْدُوَ صَلَاحُهَا مِنْ بَيْعِ الْغَرَرِ » (الموطأ 31، 12). وهذا كلام مالك، لا حديث عن النبي ﷺ.',
      en: 'Abū Hurayra: "The Messenger of Allah ﷺ forbade the pebble sale and the sale of uncertainty (gharar)" (Muslim 1513). Ibn Abī Zayd: "Every contract of sale, hire or lease involving a risk or uncertainty in the price, in the thing sold or in the term is not permitted" (Ibn Abī Zayd, ar-Risāla, p. 104). Examples: the sale of the offspring\'s offspring, payable when the she-camel gives birth and then her young gives birth (Al-Bukhari 2143), and selling fruit before its ripeness appears (Al-Muwatta\' 31, 11), of which Mālik said: "Selling fruit before its ripeness appears is part of the sale of uncertainty" (Al-Muwatta\' 31, 12). These are Mālik\'s words, not a hadith of the Prophet ﷺ.',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '004-buyu-muharramah',
    },
    points: 10,
    tags: ['fiqh', 'muamalat', 'gharar'],
  },
  {
    id: 'muamalat-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Le Prophète ﷺ a dit : « Toute condition qui n\'est pas dans le Livre d\'Allah est nulle. » Dans l\'école de Mālik, que devient la vente où le vendeur impose à l\'acheteur de ne pas revendre ni donner la chose ?',
      ar: 'قال النبي ﷺ: « مَا كَانَ مِنْ شَرْطٍ لَيْسَ فِي كِتَابِ اللَّهِ فَهُوَ بَاطِلٌ ». فما حكم البيع في مذهب مالك إذا شرط البائع على المشتري ألا يبيع السلعة ولا يهبها؟',
      en: 'The Prophet ﷺ said: "Any condition that is not in the Book of Allah is void." In the school of Mālik, what becomes of a sale in which the seller requires the buyer not to resell or give away the item?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle est valide et la clause engage l\'acheteur', ar: 'البيع صحيح والشرط لازم للمشتري', en: 'It is valid and the clause binds the buyer' } },
      { id: 'b', text: { fr: 'Elle est viciée, sauf si le vendeur renonce à la clause avant que la chose ne soit perdue', ar: 'البيع فاسد، إلا أن يضع البائع الشرط قبل الفوت', en: 'It is vitiated, unless the seller drops the clause before the item is lost' } },
      { id: 'c', text: { fr: 'Elle est valide, et seule la clause tombe d\'elle-même', ar: 'البيع صحيح ويسقط الشرط وحده', en: 'It is valid, and only the clause falls away by itself' } },
      { id: 'd', text: { fr: 'Elle est permise si l\'acheteur accepte la clause par écrit', ar: 'يجوز إذا قبل المشتري الشرط كتابة', en: 'It is permitted if the buyer accepts the clause in writing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Dans l\'histoire de Barīra, le Prophète ﷺ dit : « Qu\'ont donc des hommes qui posent des conditions qui ne sont pas dans le Livre d\'Allah ? Toute condition qui n\'est pas dans le Livre d\'Allah est nulle, même s\'il y en avait cent » (Al-Bukhari 2168). Ibn \'Abd al-Barr cite les clauses « ne la revends pas, ne la donne pas, ne sors pas avec de la ville », puis dit : « Tout cela est une vente viciée qui n\'est pas permise ; si on l\'apprend avant que la chose soit perdue et que le vendeur renonce à la clause, la vente est valide » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 724). Car l\'acheteur a acheté pour posséder. En revanche, un petit usage sûr que le vendeur se réserve, comme habiter la maison un mois, est permis (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 683).',
      ar: 'في قصة بريرة قال النبي ﷺ: « مَا بَالُ رِجَالٍ يَشْتَرِطُونَ شُرُوطًا لَيْسَتْ فِي كِتَابِ اللَّهِ، مَا كَانَ مِنْ شَرْطٍ لَيْسَ فِي كِتَابِ اللَّهِ فَهُوَ بَاطِلٌ وَإِنْ كَانَ مِائَةَ شَرْطٍ » (البخاري 2168). وذكر ابن عبد البر شرط ألا يبيع ولا يهب ولا يخرج بها من البلد، ثم قال: فهذا كله بيع فاسد لا يجوز فإن علم به قبل الفوت ووضع البائع الشرط جاز البيع (ابن عبد البر، الكافي، ج 2 ص 724). لأن المشتري اشترى ليملك. أما المنفعة اليسيرة المأمونة يستثنيها البائع، كسكنى الدار شهرًا، فجائزة (ابن عبد البر، الكافي، ج 2 ص 683).',
      en: 'In the story of Barīra, the Prophet ﷺ said: "What is wrong with men who lay down conditions that are not in the Book of Allah? Any condition that is not in the Book of Allah is void, even if there were a hundred" (Al-Bukhari 2168). Ibn \'Abd al-Barr mentions the clauses "do not resell it, do not give it away, do not take it out of the town", then says: "All of this is a vitiated sale which is not permitted; if it becomes known before the item is lost and the seller drops the clause, the sale is valid" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 724). For the buyer bought in order to own. On the other hand, a small, safe use that the seller reserves, such as living in the house for a month, is permitted (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 683).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '003-shurut-bay',
    },
    points: 10,
    tags: ['fiqh', 'muamalat', 'shurut'],
  },

  // --- Questions Moyennes (6) ---
  {
    id: 'muamalat-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'est-ce que l\'usure du surplus (Riba al-Fadl) ?',
      ar: 'ما هو ربا الفضل؟',
      en: 'What is the usury of surplus (Riba al-Fadl)?',
    },
    options: [
      { id: 'a', text: { fr: 'Échanger une chose contre une chose de même espèce avec un surplus, même de main à main (or, argent, aliments de base qui se conservent)', ar: 'مبادلة الشيء بجنسه مع الزيادة ولو يدًا بيد (في الذهب والفضة والقوت المدخر)', en: 'Exchanging a thing for a thing of the same kind with a surplus, even hand to hand (gold, silver, staple foods that keep)' } },
      { id: 'b', text: { fr: 'Payer une facture en retard', ar: 'تأخير دفع الفاتورة', en: 'Paying a bill late' } },
      { id: 'c', text: { fr: 'Vendre plus cher que le prix du marché', ar: 'البيع بأكثر من سعر السوق', en: 'Selling above market price' } },
      { id: 'd', text: { fr: 'Faire un don', ar: 'الهبة', en: 'Giving a gift' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« L\'or contre l\'or, l\'argent contre l\'argent, le blé contre le blé, l\'orge contre l\'orge, les dattes contre les dattes, le sel contre le sel : quantité pour quantité, à égalité, de la main à la main. Si ces espèces diffèrent, vendez comme vous voulez, pourvu que ce soit de la main à la main » (Muslim 1587). Bilal échangea deux mesures de dattes médiocres contre une de qualité ; le Prophète ﷺ dit : « C\'est l\'usure même ! » (Al-Bukhari 2312). Dans l\'école de Mālik, la raison pour l\'or et l\'argent est qu\'ils sont « la base des prix et la valeur des choses détruites » (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 960), et pour la nourriture, des « aliments qui se conservent pour vivre », l\'aliment de base et ce qui le rend bon (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 958). Ibn Abī Zayd : « Le blé, l\'orge et le sult sont comme une seule espèce, pour ce qui y est permis et interdit » (Risāla d\'Ibn Abī Zayd, p. 103) : un ṣā\' de blé contre deux ṣā\' d\'orge est donc une usure du surplus.',
      ar: '« الذَّهَبُ بِالذَّهَبِ وَالْفِضَّةُ بِالْفِضَّةِ وَالْبُرُّ بِالْبُرِّ وَالشَّعِيرُ بِالشَّعِيرِ وَالتَّمْرُ بِالتَّمْرِ وَالْمِلْحُ بِالْمِلْحِ مِثْلاً بِمِثْلٍ سَوَاءً بِسَوَاءٍ يَدًا بِيَدٍ فَإِذَا اخْتَلَفَتْ هَذِهِ الأَصْنَافُ فَبِيعُوا كَيْفَ شِئْتُمْ إِذَا كَانَ يَدًا بِيَدٍ » (مسلم 1587). وباع بلال صاعين من التمر الرديء بصاع جيد فقال النبي ﷺ: « أَوَّهْ أَوَّهْ عَيْنُ الرِّبَا » (البخاري 2312). وفي مذهب مالك: علة الذهب والفضة كونهما أصول الأثمان وقيم المتلفات (القاضي عبد الوهاب، المعونة، ص 960)، وعلة الطعام أنها مأكولة مدخرة للعيش غالبًا، وهو القوت وما يصلحه (القاضي عبد الوهاب، المعونة، ص 958). وقال ابن أبي زيد: والقمح والشعير والسلت كجنس واحد فيما يحل منه ويحرم (رسالة ابن أبي زيد، ص 103)، فصاع قمح بصاعي شعير ربا فضل.',
      en: '"Gold for gold, silver for silver, wheat for wheat, barley for barley, dates for dates, salt for salt: like for like, equal for equal, hand to hand. If these kinds differ, sell as you wish, provided it is hand to hand" (Muslim 1587). Bilal exchanged two measures of poor dates for one of good quality; the Prophet ﷺ said: "That is the very essence of usury!" (Al-Bukhari 2312). In the school of Mālik, the reason for gold and silver is that they are "the basis of prices and the value of destroyed things" (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 960), and for food, "foods that are stored for living", the staple and what makes it good (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 958). Ibn Abī Zayd: "Wheat, barley and sult are like a single kind, in what is lawful and forbidden in them" (Ibn Abī Zayd, ar-Risāla, p. 103): one ṣā\' of wheat for two ṣā\' of barley is therefore usury of surplus.',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '007-riba-types',
    },
    points: 15,
    tags: ['fiqh', 'muamalat', 'riba'],
  },
  {
    id: 'muamalat-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Tu te mets d\'accord avec une banque sur sa marge, puis elle achète au comptant la voiture que tu as choisie et te la revend à terme (murābaḥa au donneur d\'ordre d\'achat). Que dit l\'école de Mālik ?',
      ar: 'تتفق مع المصرف على ربحه، ثم يشتري السيارة التي اخترتها نقدًا ويبيعها لك إلى أجل (المرابحة للآمر بالشراء). فما قول مذهب مالك؟',
      en: 'You agree with a bank on its margin, then it buys the car you chose for cash and resells it to you on deferred payment (murābaḥa to the purchase orderer). What does the school of Mālik say?',
    },
    options: [
      { id: 'a', text: { fr: 'C\'est permis sans réserve, comme toute vente', ar: 'جائزة بلا قيد كسائر البيوع', en: 'It is permitted without reservation, like any sale' } },
      { id: 'b', text: { fr: 'C\'est la \'īna : interdite et annulée si l\'engagement est obligatoire, réprouvée s\'il n\'y a qu\'une promesse', ar: 'هي العينة: حرام تنقض إن كانت على اللزوم، ومكروهة إن كانت على الموعد', en: 'It is \'īna: forbidden and annulled if the commitment is binding, disliked if there is only a promise' } },
      { id: 'c', text: { fr: 'C\'est permis dès que la banque possède et reçoit la voiture avant de la vendre, même avec l\'accord préalable sur la marge', ar: 'جائزة متى ملك المصرف السيارة وقبضها قبل بيعها، ولو مع الاتفاق المسبق على الربح', en: 'It is permitted as soon as the bank owns and receives the car before selling it, even with the prior agreement on the margin' } },
      { id: 'd', text: { fr: 'C\'est obligatoire pour éviter l\'intérêt', ar: 'واجبة لتجنب الفائدة', en: 'It is obligatory in order to avoid interest' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Mālik a dit, de celui à qui l\'on demande une chose et qui répond « je l\'achète pour toi », négocie la marge, l\'achète puis la vend à terme : « c\'est cela la \'īna détestable. De même s\'il lui dit : achète-moi telle marchandise, et je te donnerai tant de marge, à terme : c\'est comme s\'il avait donné de l\'or contre davantage d\'or » (al-Bājī, al-Muntaqā, t. 5, p. 71). Ce sont les paroles de Mālik, et non un hadith du Prophète ﷺ. Al-Bājī : « Si c\'est sur une promesse, c\'est réprouvé, et ce n\'est pas annulé, même s\'il a mentionné et chiffré le bénéfice ; et si c\'est sur un engagement obligatoire, c\'est interdit, et c\'est cela qui est annulé » (al-Bājī, al-Muntaqā, t. 5, p. 72). « Achète pour toi au comptant, et je te l\'achète douze à terme » est interdit (al-Qarāfī, adh-Dhakhīra, t. 5, p. 16-17), pour fermer la porte au prêt de l\'or contre davantage (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 1003). L\'Académie internationale du fiqh islamique (résolution n° 40-41, 5ᵉ session, Koweït, 1988) a permis cette murābaḥa si la banque possède la marchandise, la reçoit et en porte le risque, et a interdit la promesse obligatoire pour les deux parties : elle rejoint l\'école pour l\'engagement obligatoire, et s\'en écarte en permettant la forme fondée sur une simple promesse.',
      ar: 'قال مالك فيمن سأل رجلا أن يبيع منه شيئا فيقول ابتاعه لك فيراوضه على الربح ثم يشتريه فيبيعه منه إلى أجل: أن هذه هي العينة المكروهة، وكذلك لو قال له ابتع لي سلعة كذا وأربحك فيها كذا إلى أجل فكأنه دفع ذهبا في أكثر منها (الباجي، المنتقى، ج 5 ص 71). وهذا كلام مالك، لا حديث عن النبي ﷺ. وقال الباجي: فإن كان على الموعد فهو مكروه ولا ينتقض وإن ذكر الربح وسماه، وإن كان على اللزوم فهو حرام وهو الذي ينقض (الباجي، المنتقى، ج 5 ص 72). وصورة: اشترها لنفسك نقدا وأنا أشتريها منك باثني عشر إلى أجل، ممنوعة (القرافي، الذخيرة، ج 5 ص 16-17)، سدا للذريعة إلى قرض الذهب بأكثر منها (القاضي عبد الوهاب، المعونة، ص 1003). وأجاز مجمع الفقه الإسلامي الدولي (القرار رقم 40-41، الدورة الخامسة، الكويت 1988) هذه المرابحة إذا ملك المصرف السلعة وقبضها وتحمّل تبعة هلاكها، ومنع المواعدة الملزمة للطرفين: فوافق المذهب في منع الإلزام، وخالفه في إجازة الصورة القائمة على الوعد.',
      en: 'Mālik said, of the one who is asked for an item and answers "I will buy it for you", negotiates the margin, buys it and then sells it on deferred payment: "this is the disliked \'īna. Likewise if he says to him: buy me such goods, and I will give you so much margin, on deferred payment: it is as if he had given gold for more gold" (al-Bājī, al-Muntaqā, vol. 5, p. 71). These are Mālik\'s words, not a hadith of the Prophet ﷺ. Al-Bājī: "If it is on a promise, it is disliked and is not annulled, even if he mentioned and named the profit; and if it is on a binding commitment, it is forbidden, and that is what is annulled" (al-Bājī, al-Muntaqā, vol. 5, p. 72). "Buy it for yourself in cash, and I will buy it from you for twelve on deferred payment" is forbidden (al-Qarāfī, adh-Dhakhīra, vol. 5, p. 16-17), to close the door to lending gold for more (al-Qāḍī \'Abd al-Wahhāb, al-Ma\'ūna, p. 1003). The International Islamic Fiqh Academy (resolution no. 40-41, 5th session, Kuwait, 1988) permitted this murābaḥa if the bank owns the goods, receives them and bears their risk, and forbade a promise binding both parties: it agrees with the school on the binding commitment, and departs from it by permitting the form based on a mere promise.',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '015-masrafiyyah',
    },
    points: 15,
    tags: ['fiqh', 'muamalat', 'murabaha', 'ina'],
  },
  {
    id: 'muamalat-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Dans une société d\'argent (sharika), un associé apporte le tiers du capital et l\'autre les deux tiers. Selon l\'école de Mālik, comment se partagent le profit et la perte ?',
      ar: 'في شركة الأموال أخرج أحد الشريكين ثلث رأس المال والآخر ثلثيه. فكيف يقسم الربح والخسارة في مذهب مالك؟',
      en: 'In a partnership of capital (sharika), one partner contributes a third of the capital and the other two thirds. According to the school of Mālik, how are profit and loss shared?',
    },
    options: [
      { id: 'a', text: { fr: 'À la mesure du capital de chacun : un tiers et deux tiers', ar: 'على قدر رأس مال كل واحد: الثلث والثلثان', en: 'In proportion to each one\'s capital: one third and two thirds' } },
      { id: 'b', text: { fr: 'Toujours à parts égales', ar: 'مناصفة دائمًا', en: 'Always in equal shares' } },
      { id: 'c', text: { fr: 'Comme ils le veulent, même sans suivre le capital', ar: 'على ما اتفقا عليه ولو خالف رأس المال', en: 'As they wish, even without following the capital' } },
      { id: 'd', text: { fr: 'Le profit selon le travail, la perte sur le plus riche', ar: 'الربح على قدر العمل والخسارة على الأغنى', en: 'Profit according to work, loss on the richer one' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn \'Abd al-Barr : « Le principe de la société, c\'est l\'égalité dans les capitaux, le travail, la perte et le profit ; si les montants des capitaux des deux associés diffèrent, le profit et la perte sont selon le capital de chacun d\'eux » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 780). Ibn Abī Zayd : « Il n\'est pas permis que le capital diffère et qu\'ils soient égaux dans le profit » (Risāla d\'Ibn Abī Zayd, p. 110). Mālik, interrogé sur deux associés au tiers et aux deux tiers qui partagent travail et profit par moitié, dit : « Il n\'y a pas de bien dans cette société » (al-Mudawwana, t. 3, p. 595) ; ce sont les paroles de Mālik, et non un hadith. Si cela a eu lieu, on ramène le profit et la perte à la mesure des capitaux (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 783). Pour la participation dégressive, l\'Académie internationale du fiqh islamique exige que chacun supporte la perte selon sa part et que le profit soit en parts proportionnelles, sans somme fixe (résolution n° 136, 15ᵉ session, Mascate, 2004) : c\'est proche de l\'école, qui ajoute que la proportion doit suivre le capital de chacun.',
      ar: 'قال ابن عبد البر: اصل الشركة التساوي في رؤوس المال والأعمال والوضعية والربح فإن اختلفت مقادير رؤوس أموال الشريكين كان الربح والوضعية على قدر رأس مال كل واحد منهما (ابن عبد البر، الكافي، ج 2 ص 780). وقال ابن أبي زيد: ولا يجوز أن يختلف رأس المال ويستويا في الربح (رسالة ابن أبي زيد، ص 110). وسئل مالك عن شريكين يخرج أحدهما الثلث والآخر الثلثين على أن العمل عليهما نصفان والربح بينهما نصفان قال مالك: لا خير في هذه الشركة (المدونة، ج 3 ص 595)، وهذا كلام مالك، لا حديث عن النبي ﷺ. فإن وقع رُدّ الربح والخسارة إلى قدر رؤوس الأموال (ابن عبد البر، الكافي، ج 2 ص 783). وفي المشاركة المتناقصة اشترط مجمع الفقه الإسلامي الدولي أن يتحمل كل شريك الخسارة بقدر حصته، وأن يكون الربح بنسب شائعة لا بمبلغ مقطوع (القرار رقم 136، الدورة الخامسة عشرة، مسقط 2004): وهذا قريب من المذهب، وفي المذهب زيادة أن تكون النسبة على قدر رأس مال كل واحد.',
      en: 'Ibn \'Abd al-Barr: "The principle of partnership is equality in capital, work, loss and profit; if the amounts of the two partners\' capital differ, profit and loss are according to each one\'s capital" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 780). Ibn Abī Zayd: "It is not permitted that the capital differ and that they be equal in profit" (Ibn Abī Zayd, ar-Risāla, p. 110). Mālik, asked about two partners with a third and two thirds who share work and profit by halves, said: "There is no good in this partnership" (al-Mudawwana, vol. 3, p. 595); these are Mālik\'s words, not a hadith. If it has happened, profit and loss are brought back to the proportion of the capitals (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 783). For diminishing partnership, the International Islamic Fiqh Academy requires that each bear the loss according to his share and that profit be in proportional shares, without a fixed amount (resolution no. 136, 15th session, Muscat, 2004): this is close to the school, which adds that the proportion must follow each one\'s capital.',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '011-musharakah',
    },
    points: 15,
    tags: ['fiqh', 'muamalat', 'musharaka'],
  },
  {
    id: 'muamalat-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Selon l\'école de Mālik, qu\'est-ce que le contrat "Ijara" (الإجارة) ?',
      ar: 'ما عقد الإجارة في مذهب مالك؟',
      en: 'According to the school of Mālik, what is an "Ijara" contract?',
    },
    options: [
      { id: 'a', text: { fr: 'La vente d\'un usage (d\'une chose ou d\'un travail), pour une durée et un salaire connus', ar: 'بيع منفعة (عين أو عمل) إلى أجل معلوم بأجرة معلومة', en: 'The sale of a use (of a thing or of work), for a known term and wage' } },
      { id: 'b', text: { fr: 'Vente définitive', ar: 'بيع نهائي', en: 'Final sale' } },
      { id: 'c', text: { fr: 'Don caritatif', ar: 'تبرع خيري', en: 'Charitable donation' } },
      { id: 'd', text: { fr: 'Prêt sans intérêt', ar: 'قرض بلا فائدة', en: 'Interest-free loan' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn \'Abd al-Barr : « Le sens de la location, c\'est la vente des usages qui proviennent des choses, avec les heures, les jours, les mois et les années, sans les choses elles-mêmes » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 744). Ibn Abī Zayd : « La location est permise s\'ils lui fixent une durée et nomment le prix », et « La location est comme la vente pour ce qui y est permis et interdit » (Risāla d\'Ibn Abī Zayd, p. 109). Le Prophète ﷺ se fit poser des ventouses et donna son salaire au poseur de ventouses (Al-Bukhari 2278). Si le salaire est inconnu, la location est viciée, et le travailleur a le salaire équivalent pour ce qui est passé (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 745).',
      ar: 'قال ابن عبد البر: ومعنى الكراء بيع المنافع الطارئة عن الرقاب مع الساعات والأيام والشهور والأعوام دون الرقاب (ابن عبد البر، الكافي، ج 2 ص 744). وقال ابن أبي زيد: والإجارة جائزة إذا ضربا لها أجلا وسميا الثمن، وقال: والكراء كالبيع فيما يحل ويحرم (رسالة ابن أبي زيد، ص 109). و« احْتَجَمَ النَّبِيُّ ﷺ وَأَعْطَى الْحَجَّامَ أَجْرَهُ » (البخاري 2278). فإن كانت الأجرة مجهولة فالكراء فاسد، ويرجع فيما مضى إلى أجرة المثل (ابن عبد البر، الكافي، ج 2 ص 745).',
      en: 'Ibn \'Abd al-Barr: "The meaning of hire is the sale of the uses arising from things, with the hours, days, months and years, without the things themselves" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 744). Ibn Abī Zayd: "Hire is permitted if they set a term for it and name the price", and "Hire is like sale in what is lawful and forbidden in it" (Ibn Abī Zayd, ar-Risāla, p. 109). The Prophet ﷺ had himself cupped and gave the cupper his wage (Al-Bukhari 2278). If the wage is unknown, the hire is vitiated, and the worker gets the equivalent wage for what has passed (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 745).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '009-ijarah',
    },
    points: 15,
    tags: ['fiqh', 'muamalat', 'ijara'],
  },
  {
    id: 'muamalat-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Le qarḍ ḥasan est un prêt sans intérêt, par bienfaisance. Si l\'emprunteur rend plus que ce qu\'il a emprunté, sans condition, ni promesse, ni habitude, que dit l\'école de Mālik ?',
      ar: 'القرض الحسن قرض بلا فائدة إحسانًا. فإن رد المقترض أكثر مما اقترض بلا شرط ولا وأي ولا عادة، فما قول مذهب مالك؟',
      en: 'Qarḍ ḥasan is an interest-free loan given out of kindness. If the borrower returns more than he borrowed, without condition, promise or custom, what does the school of Mālik say?',
    },
    options: [
      { id: 'a', text: { fr: 'En meilleure qualité, c\'est permis ; en plus grand nombre, Mālik l\'a jugé détestable, Ibn al-Qāsim l\'a refusé et Ashhab l\'a permis', ar: 'الزيادة في الصفة جائزة، وفي العدد كرهها مالك، ولم يجزها ابن القاسم، وأجازها أشهب', en: 'In better quality, it is permitted; in a greater amount, Mālik disliked it, Ibn al-Qāsim did not allow it and Ashhab allowed it' } },
      { id: 'b', text: { fr: 'Tout surplus est interdit, même sans condition', ar: 'كل زيادة حرام ولو بلا شرط', en: 'Any surplus is forbidden, even without condition' } },
      { id: 'c', text: { fr: 'Tout surplus est permis sans divergence, en qualité comme en nombre', ar: 'كل زيادة جائزة بلا خلاف، في الصفة والعدد', en: 'Any surplus is permitted without disagreement, in quality as in amount' } },
      { id: 'd', text: { fr: 'Le surplus est obligatoire pour l\'emprunteur', ar: 'الزيادة واجبة على المقترض', en: 'The surplus is obligatory for the borrower' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le prêt est un bienfait pour se rapprocher d\'Allah, dont seul l\'emprunteur tire profit (al-Qarāfī, adh-Dhakhīra, t. 5, p. 286) ; tout surplus stipulé est une usure (Risāla d\'Ibn Abī Zayd, p. 105), ce que l\'Académie internationale du fiqh islamique a aussi décidé, rejoignant l\'école (résolution n° 10, 2ᵉ session, Djeddah, 1985). Le Prophète ﷺ rendit un chameau meilleur que celui qu\'il avait emprunté et dit : « Donne-le-lui : les meilleurs des gens sont ceux qui s\'acquittent le mieux de leurs dettes » (Muslim 1600). Mālik : « Il n\'y a pas de mal à ce que celui qui a prêté de l\'or, de l\'argent, de la nourriture ou un animal reçoive de son emprunteur mieux que ce qu\'il a prêté, si cela ne s\'est pas fait sur une condition entre eux ou une habitude ; si c\'est sur une condition, une promesse ou une habitude, c\'est détestable et il n\'y a rien de bon là-dedans » (Al-Muwaṭṭa\' 31, 90) ; ce sont les paroles de Mālik, et non un hadith. Ibn \'Abd al-Barr : « Mālik et la plupart des savants ont jugé détestable qu\'il lui rende davantage en nombre ; ils ont dit : bien rembourser, c\'est lui donner une monnaie de meilleur aloi et de meilleure qualité ; quant à ajouter en mesure, en poids ou en nombre, non » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 727-728). Pour le nombre, Ashhab l\'a permis, et Ibn al-Qāsim l\'a jugé détestable et ne l\'a pas permis (Risāla d\'Ibn Abī Zayd, p. 105-106).',
      ar: 'القرض دفع المال على وجه القربة لينتفع به آخذه (القرافي، الذخيرة، ج 5 ص 286)، وكل زيادة مشروطة فيه ربا (رسالة ابن أبي زيد، ص 105)، وبه قرّر مجمع الفقه الإسلامي الدولي موافقًا للمذهب (القرار رقم 10، الدورة الثانية، جدة 1985). وردّ النبي ﷺ جملًا خيرًا مما اقترض وقال: « أَعْطِهِ إِيَّاهُ إِنَّ خِيَارَ النَّاسِ أَحْسَنُهُمْ قَضَاءً » (مسلم 1600). وقال مالك: « لاَ بَأْسَ بِأَنْ يُقْبِضَ مَنْ أُسْلِفَ شَيْئًا مِنَ الذَّهَبِ أَوِ الْوَرِقِ أَوِ الطَّعَامِ أَوِ الْحَيَوَانِ مِمَّنْ أَسْلَفَهُ ذَلِكَ أَفْضَلَ مِمَّا أَسْلَفَهُ إِذَا لَمْ يَكُنْ ذَلِكَ عَلَى شَرْطٍ مِنْهُمَا أَوْ عَادَةٍ فَإِنْ كَانَ ذَلِكَ عَلَى شَرْطٍ أَوْ وَأْىٍ أَوْ عَادَةٍ فَذَلِكَ مَكْرُوهٌ وَلاَ خَيْرَ فِيهِ » (الموطأ 31، 90)، وهذا كلام مالك، لا حديث عن النبي ﷺ. وقال ابن عبد البر: وكره مالك وأكثر أهل العلم أن يزيده في العدد وقالوا إنما الإحسان في القضاء أن يعطيه أجود عينا وأرفع صفة وأما أن يزيد في الكيل أو الوزن أو العدد فلا (ابن عبد البر، الكافي، ج 2 ص 727-728). وفي الزيادة في العدد أجازها أشهب، وكرهها ابن القاسم ولم يجزها (رسالة ابن أبي زيد، ص 105-106).',
      en: 'A loan is a kindness to draw near to Allah, from which only the borrower benefits (al-Qarāfī, adh-Dhakhīra, vol. 5, p. 286); any stipulated surplus is usury (Ibn Abī Zayd, ar-Risāla, p. 105), which the International Islamic Fiqh Academy also decided, agreeing with the school (resolution no. 10, 2nd session, Jeddah, 1985). The Prophet ﷺ repaid a camel better than the one he had borrowed and said: "Give it to him: the best of people are those who are best at repaying" (Muslim 1600). Mālik: "There is no harm in the one who lent gold, silver, food or an animal receiving from his borrower better than what he lent, if it was not done on a condition between them or a custom; if it is on a condition, a promise or a custom, it is disliked and there is no good in it" (Al-Muwatta\' 31, 90); these are Mālik\'s words, not a hadith. Ibn \'Abd al-Barr: "Mālik and most scholars disliked that he give him more in number; they said: good repayment is to give him coin of better standard and higher quality; as for adding in measure, weight or number, no" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 727-728). For the number, Ashhab allowed it, and Ibn al-Qāsim disliked it and did not allow it (Ibn Abī Zayd, ar-Risāla, p. 105-106).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '013-qard-rahn',
    },
    points: 15,
    tags: ['fiqh', 'muamalat', 'qard'],
  },
  {
    id: 'muamalat-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Le vendeur dit « je te vends », l\'acheteur dit « j\'achète », puis l\'acheteur regrette avant qu\'ils ne se séparent. Selon l\'école de Mālik, peut-il annuler la vente ?',
      ar: 'قال البائع: بعتك، وقال المشتري: اشتريت، ثم ندم المشتري قبل أن يفترقا. فهل له فسخ البيع في مذهب مالك؟',
      en: 'The seller says "I sell to you", the buyer says "I buy", then the buyer regrets it before they part. According to the school of Mālik, can he cancel the sale?',
    },
    options: [
      { id: 'a', text: { fr: 'Non : la vente engage par la parole ; l\'option n\'existe que si elle a été stipulée', ar: 'لا: البيع يلزم بالكلام، ولا خيار إلا بشرط', en: 'No: the sale binds by speech; there is an option only if it was stipulated' } },
      { id: 'b', text: { fr: 'Oui, tant qu\'ils sont dans la séance', ar: 'نعم ما داما في المجلس', en: 'Yes, as long as they are in the session' } },
      { id: 'c', text: { fr: 'Oui, pendant trois jours dans tous les cas', ar: 'نعم ثلاثة أيام في كل حال', en: 'Yes, for three days in all cases' } },
      { id: 'd', text: { fr: 'Oui, jusqu\'à la livraison de la marchandise', ar: 'نعم إلى أن تسلم السلعة', en: 'Yes, until the goods are delivered' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Mālik rapporte le hadith : « Les deux contractants ont chacun le choix à l\'égard de l\'autre tant qu\'ils ne se sont pas séparés, sauf dans la vente à option », puis dit : « Il n\'y a pour cela chez nous ni limite connue, ni pratique suivie » (Al-Muwaṭṭa\' 31, 79) ; cette dernière phrase est la parole de Mālik, et non un hadith. Ibn Abī Zayd : « La vente se conclut par la parole, même si les deux contractants ne se sont pas séparés » (Risāla d\'Ibn Abī Zayd, p. 109). Ibn \'Abd al-Barr : « Celui qui n\'a pas stipulé l\'option en concluant son marché ne l\'a pas ; l\'option de la séance est nulle selon Mālik, et le contrat de vente engage, selon lui, par la parole » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 701). Celui qui veut réfléchir stipule une option, dont la durée dépend de la marchandise : trois jours pour les vêtements, un mois pour les maisons, une heure pour ce qui se gâte (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 701-702) ; elle « ne se limite pas à trois jours » (al-Bājī, al-Muntaqā, t. 5, p. 56).',
      ar: 'روى مالك: « الْمُتَبَايِعَانِ كُلُّ وَاحِدٍ مِنْهُمَا بِالْخِيَارِ عَلَى صَاحِبِهِ، مَا لَمْ يَتَفَرَّقَا إِلَّا بَيْعَ الْخِيَارِ » (الموطأ 31، 79)، ثم قال مالك: وليس لهذا عندنا حد معروف ولا أمر معمول به فيه (الموطأ 31، 79)، وهذا كلام مالك، لا حديث عن النبي ﷺ. وقال ابن أبي زيد: والبيع ينعقد بالكلام وإن لم يفترق المتبايعان (رسالة ابن أبي زيد، ص 109). وقال ابن عبد البر: ومن لم يشترط الخيار في عقد صفقته لم يجب له وخيار المجلس عند مالك باطل وعقد البيع بالقول عنده لازم (ابن عبد البر، الكافي، ج 2 ص 701). ومن أراد التروي اشترط الخيار، ومدته بحسب السلعة: ثلاثة أيام في الثياب، والشهر في الدور، والساعة فيما لا بقاء له (ابن عبد البر، الكافي، ج 2 ص 701-702)، ولا يقصر على ثلاثة أيام (الباجي، المنتقى، ج 5 ص 56).',
      en: 'Mālik narrates the hadith: "The two parties to a sale each have the option over the other as long as they have not separated, except in a sale with option", then says: "There is for this among us no known limit, nor any practice followed" (Al-Muwatta\' 31, 79); this last sentence is Mālik\'s word, not a hadith. Ibn Abī Zayd: "The sale is concluded by speech, even if the two parties have not separated" (Ibn Abī Zayd, ar-Risāla, p. 109). Ibn \'Abd al-Barr: "Whoever did not stipulate the option when concluding his deal does not have it; the option of the session is void according to Mālik, and the contract of sale binds, according to him, by speech" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 701). Whoever wants time to reflect stipulates an option, whose length depends on the goods: three days for clothes, a month for houses, an hour for what spoils (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 701-702); it "is not limited to three days" (al-Bājī, al-Muntaqā, vol. 5, p. 56).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '005-khiyarat',
    },
    points: 15,
    tags: ['fiqh', 'muamalat', 'khiyar'],
  },

  // --- Questions Difficiles (4) ---
  {
    id: 'muamalat-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Qu\'est-ce que le "Bay\' al-Salam" (بيع السلم) ?',
      ar: 'ما هو بيع السلم؟',
      en: 'What is "Bay\' al-Salam"?',
    },
    options: [
      { id: 'a', text: { fr: 'Un prix payé maintenant (ou dans les deux ou trois jours) pour une chose décrite, livrée à un terme connu', ar: 'ثمن معجل (أو مؤخر يومين أو ثلاثة) في شيء موصوف يسلم إلى أجل معلوم', en: 'A price paid now (or within two or three days) for a described item, delivered at a known term' } },
      { id: 'b', text: { fr: 'Vente au comptant', ar: 'بيع نقدي', en: 'Cash sale' } },
      { id: 'c', text: { fr: 'Échange de biens identiques', ar: 'مبادلة سلع متماثلة', en: 'Exchange of identical goods' } },
      { id: 'd', text: { fr: 'Location avec option d\'achat', ar: 'إيجار مع خيار الشراء', en: 'Lease with purchase option' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Celui qui paie d\'avance pour une chose, que ce soit pour une mesure connue et un poids connu, jusqu\'à un terme connu » (Al-Bukhari 2240, Muslim 1604). Ibn \'Abd al-Barr : « Le capital est payé comptant : ils ne se séparent pas avant que le vendeur ne l\'ait reçu ; et s\'il est retardé d\'un jour, deux jours ou trois, avec condition ou sans condition, c\'est permis aussi chez Mālik, et le salam n\'en est pas vicié » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 691) ; retardé longtemps, il devient une dette contre une dette, et le salam est vicié. Le terme ne doit pas être d\'un ou deux jours ; Ibn Abī Zayd : « Nous préférons que le terme du salam soit de quinze jours, ou que la livraison se fasse dans une autre ville, même si elle est à deux ou trois jours de distance » (Risāla d\'Ibn Abī Zayd, p. 107). Les Compagnons payaient ainsi d\'avance aux Nabatéens du blé, de l\'orge et de l\'huile, sans leur demander s\'ils avaient des champs (Al-Bukhari 2244).',
      ar: '« مَنْ أَسْلَفَ فِي شَىْءٍ فَفِي كَيْلٍ مَعْلُومٍ وَوَزْنٍ مَعْلُومٍ، إِلَى أَجَلٍ مَعْلُومٍ » (البخاري 2240، مسلم 1604). وقال ابن عبد البر: ويكون رأس المال ناجزا لا يفترقان حتى يقبضه المسلم إليه وإن تأخر اليوم واليومين والثلاثة بشرط أو بغير شرط جاز أيضا عند مالك ولم يفسد بذلك السلم (ابن عبد البر، الكافي، ج 2 ص 691)، فإن تأخر كثيرا صار دينا بدين وفسد السلم. ولا يكون الأجل يوما أو يومين، قال ابن أبي زيد: وأجل السلم أحب إلينا أن يكون خمسة عشر يوما أو على أن يقبض ببلد آخر وإن كانت مسافته يومين أو ثلاثة (رسالة ابن أبي زيد، ص 107). وكان الصحابة يسلفون نبيط أهل الشام في الحنطة والشعير والزيت ولا يسألونهم عن أصله (البخاري 2244).',
      en: '"Whoever pays in advance for something, let it be for a known measure and a known weight, until a known term" (Al-Bukhari 2240, Muslim 1604). Ibn \'Abd al-Barr: "The capital is paid in cash: they do not part before the seller has received it; and if it is delayed a day, two days or three, with or without a condition, that is also permitted according to Mālik, and the salam is not vitiated by it" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 691); delayed for long, it becomes a debt for a debt, and the salam is vitiated. The term must not be one or two days; Ibn Abī Zayd: "We prefer that the term of salam be fifteen days, or that delivery take place in another town, even if it is two or three days away" (Ibn Abī Zayd, ar-Risāla, p. 107). The Companions paid in advance in this way to the Nabataeans for wheat, barley and oil, without asking them whether they had fields (Al-Bukhari 2244).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '012-salam-istisna',
    },
    points: 20,
    tags: ['fiqh', 'muamalat', 'salam'],
  },
  {
    id: 'muamalat-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Qu\'est-ce que le "Mudaraba" (المضاربة) ?',
      ar: 'ما هو عقد المضاربة؟',
      en: 'What is "Mudaraba"?',
    },
    options: [
      { id: 'a', text: { fr: 'Partenariat capital + travail, pertes sur le capital', ar: 'شراكة مال + عمل، الخسارة على رأس المال', en: 'Capital + labor partnership, losses on capital' } },
      { id: 'b', text: { fr: 'Prêt à intérêt variable', ar: 'قرض بفائدة متغيرة', en: 'Variable interest loan' } },
      { id: 'c', text: { fr: 'Échange de devises', ar: 'صرف عملات', en: 'Currency exchange' } },
      { id: 'd', text: { fr: 'Vente à crédit', ar: 'بيع آجل', en: 'Credit sale' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn \'Abd al-Barr : « Le qirāḍ chez les gens de Médine, c\'est la muḍāraba chez les gens d\'Irak » ; c\'est « qu\'un homme remette à un autre des dirhams ou des dinars pour qu\'il en fasse commerce et y recherche la subsistance d\'Allah, en voyageant s\'il le veut ou en commerçant sur place ; et ce qu\'Allah donne de profit sur cet argent est partagé entre eux selon leur condition, que ce soit la moitié, le tiers, le quart ou une part connue » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 771). La perte du capital est à la charge du propriétaire de l\'argent, « et il n\'y a là-dessus aucune divergence » (al-Bājī, al-Muntaqā, t. 5, p. 153), sauf faute du travailleur. Stipuler qu\'il garantit le capital vicie le contrat (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 772), et Mālik a dit d\'une somme réservée du profit : « cela ne convient pas, même s\'il s\'agit d\'un seul dirham » (al-Bājī, al-Muntaqā, t. 5, p. 160) ; ce sont ses paroles, et non un hadith. L\'Académie internationale du fiqh islamique (résolution n° 30, 4ᵉ session, Djeddah, 1988) interdit elle aussi la garantie du capital et le profit fixe : elle rejoint l\'école. Elle s\'en écarte en permettant une durée fixée (résolution n° 123), alors que pour Mālik « le qirāḍ ne se fait pas à terme » (al-Bājī, al-Muntaqā, t. 5, p. 162).',
      ar: 'قال ابن عبد البر: القراض عند أهل المدينة هو المضاربة عند أهل العراق (ابن عبد البر، الكافي، ج 2 ص 771)، وقال: ومعنى القراض أن يدفع رجل إلى رجل دراهم أو دنانير ليتجر فيها ويبتغي رزق الله فيها يضرب في الأرض إن شاء أو يتجر في الحضر فما أفاء الله في ذلك المال من ربح فهو بينهما على شرطهما نصفا كان أو ثلثا أو ربعا أو جزءا معلوما (ابن عبد البر، الكافي، ج 2 ص 771). والخسارة في رأس المال من ضمان رب المال ولا خلاف في ذلك (الباجي، المنتقى، ج 5 ص 153)، إلا أن يتعدى العامل. ولو شرط رب المال على العامل الضمان كان العقد فاسدا (ابن عبد البر، الكافي، ج 2 ص 772)، وقال مالك فيمن اشترط شيئا من الربح خالصا دون صاحبه: فإن ذلك لا يصلح وإن كان درهما واحدا (الباجي، المنتقى، ج 5 ص 160)، وهذا كلام مالك، لا حديث عن النبي ﷺ. وقد منع مجمع الفقه الإسلامي الدولي ضمان رأس المال والربح المقطوع (القرار رقم 30، الدورة الرابعة، جدة 1988) موافقًا للمذهب، وخالفه في إجازة توقيت المضاربة (القرار رقم 123)، وقال مالك: لأن القراض لا يكون إلى أجل (الباجي، المنتقى، ج 5 ص 162).',
      en: 'Ibn \'Abd al-Barr: "Qirāḍ among the people of Medina is muḍāraba among the people of Iraq"; it is "that a man hands another dirhams or dinars for him to trade with and seek Allah\'s provision in them, travelling if he wishes or trading at home; and whatever profit Allah gives on that money is shared between them according to their condition, be it a half, a third, a quarter or a known share" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 771). The loss of capital is borne by the owner of the money, "and there is no disagreement about that" (al-Bājī, al-Muntaqā, vol. 5, p. 153), unless the worker is at fault. Stipulating that he guarantees the capital vitiates the contract (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 772), and Mālik said of a sum reserved from the profit: "that is not proper, even if it is a single dirham" (al-Bājī, al-Muntaqā, vol. 5, p. 160); these are his words, not a hadith. The International Islamic Fiqh Academy (resolution no. 30, 4th session, Jeddah, 1988) also forbids guaranteeing the capital and a fixed profit: it agrees with the school. It departs from it by permitting a fixed duration (resolution no. 123), whereas for Mālik "qirāḍ is not made for a term" (al-Bājī, al-Muntaqā, vol. 5, p. 162).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '010-mudarabah',
    },
    points: 20,
    tags: ['fiqh', 'muamalat', 'mudaraba'],
  },
  {
    id: 'muamalat-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Tu vends une voiture 1 200 payables dans un an, puis tu la rachètes aussitôt 1 000 au comptant à ton acheteur. Que dit l\'école de Mālik de cette vente (\'īna) ?',
      ar: 'بعت سيارة بألف ومئتين إلى سنة، ثم اشتريتها في الحال من المشتري بألف نقدًا. فما حكم هذا البيع (العينة) في مذهب مالك؟',
      en: 'You sell a car for 1,200 payable in a year, then immediately buy it back from your buyer for 1,000 in cash. What does the school of Mālik say about this sale (\'īna)?',
    },
    options: [
      { id: 'a', text: { fr: 'Interdite : c\'est un prêt de 1 000 contre 1 200 habillé en vente, et l\'école ferme cette porte vers l\'usure', ar: 'ممنوعة: هي قرض ألف بألف ومئتين في صورة بيع، والمذهب يسد هذه الذريعة إلى الربا', en: 'Forbidden: it is a loan of 1,000 for 1,200 dressed up as a sale, and the school closes this door to usury' } },
      { id: 'b', text: { fr: 'Permise, car ce sont deux ventes distinctes', ar: 'جائزة لأنهما بيعتان منفصلتان', en: 'Permitted, because they are two separate sales' } },
      { id: 'c', text: { fr: 'Permise si l\'intention est bonne', ar: 'جائزة إن حسنت النية', en: 'Permitted if the intention is good' } },
      { id: 'd', text: { fr: 'Permise si la voiture reste un mois chez l\'acheteur', ar: 'جائزة إن بقيت السيارة عند المشتري شهرًا', en: 'Permitted if the car stays with the buyer for a month' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Abī Zayd : « Si tu as vendu une marchandise à prix différé, ne la rachète pas pour moins comptant, ou à un terme plus proche que le premier ; ni pour plus, à un terme plus lointain ; quant au même terme, tout cela est permis, et il y a compensation » (Risāla d\'Ibn Abī Zayd, p. 108). Mālik a dit de l\'homme de la \'īna : « C\'est comme s\'il vendait dix dinars comptant contre quinze dinars à terme ; c\'est pour cela que c\'est réprouvé, et ce n\'est que manœuvre et tromperie » (Al-Muwaṭṭa\' 31, 85) ; ce sont les paroles de Mālik, et non un hadith. Ibn \'Abd al-Barr définit la \'īna comme « un stratagème pour vendre des dirhams contre davantage de dirhams à terme, avec entre eux une marchandise qui sert à rendre la chose licite » (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 672), et rapporte que Mālik et ses compagnons ont bâti ce chapitre sur la fermeture des portes (sadd adh-dharā\'i\') dans les ventes à terme (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 671). Changer la forme d\'un prêt avec surplus ne le rend pas licite.',
      ar: 'قال ابن أبي زيد: وإذا بعت سلعة بثمن مؤجل فلا تشترها بأقل منه نقدا أو إلى أجل دون الأجل الأول ولا بأكثر منه إلى أبعد من أجله وأما إلى الأجل نفسه فذلك كله جائز وتكون مقاصة (رسالة ابن أبي زيد، ص 108). وقال مالك في صاحب العينة: « فَكَأَنَّهُ يَبِيعُ عَشَرَةَ دَنَانِيرَ نَقْدًا، بِخَمْسَةَ عَشَرَ دِينَارًا إِلَى أَجَلٍ، فَلِهَذَا كُرِهَ هَذَا، وَإِنَّمَا تِلْكَ الدُّخْلَةُ وَالدُّلْسَةُ » (الموطأ 31، 85)، وهذا كلام مالك، لا حديث عن النبي ﷺ. وقال ابن عبد البر: وأما بيع العينة فمعناه انه تحيل في بيع دراهم بدراهم أكثر منها إلى أجل بينهما سلعة محللة (ابن عبد البر، الكافي، ج 2 ص 672)، وذكر أن مالكا وأصحابه بنوا هذا الباب على اعتبار قطع الذرائع في بيوع الآجال (ابن عبد البر، الكافي، ج 2 ص 671). فتغيير صورة القرض بزيادة لا يجعله حلالًا.',
      en: 'Ibn Abī Zayd: "If you have sold goods for a deferred price, do not buy them back for less in cash, or at a term nearer than the first; nor for more at a term further than its term; as for the same term, all of that is permitted, and there is set-off" (Ibn Abī Zayd, ar-Risāla, p. 108). Mālik said of the man of \'īna: "It is as if he sold ten dinars in cash for fifteen dinars on credit; that is why this is disliked, and it is nothing but scheming and deception" (Al-Muwatta\' 31, 85); these are Mālik\'s words, not a hadith. Ibn \'Abd al-Barr defines \'īna as "a stratagem to sell dirhams for more dirhams on credit, with between them goods that serve to make it lawful" (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 672), and reports that Mālik and his companions built this chapter on closing the means (sadd adh-dharā\'i\') in deferred sales (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 671). Changing the form of a loan with surplus does not make it lawful.',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '004-buyu-muharramah',
    },
    points: 20,
    tags: ['fiqh', 'muamalat', 'ina', 'hila'],
  },
  {
    id: 'muamalat-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon l\'école de Mālik, quelles conditions exige-t-on de la chose vendue et du prix ?',
      ar: 'ما الشروط المطلوبة في المبيع والثمن في مذهب مالك؟',
      en: 'According to the school of Mālik, which conditions are required of the thing sold and of the price?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'on puisse les vendre, qu\'on puisse les livrer, qu\'ils soient connus et qu\'ils appartiennent au vendeur (sauf le salam)', ar: 'أن يصح بيعهما، وأن يقدر على تسليمهما، وأن يكونا معلومين، مملوكين للبائع (إلا السلم)', en: 'That they can be sold, can be delivered, are known and belong to the seller (except salam)' } },
      { id: 'b', text: { fr: 'Seulement un écrit', ar: 'الكتابة فقط', en: 'Only a written document' } },
      { id: 'c', text: { fr: 'Un paiement en or obligatoirement', ar: 'الدفع بالذهب حتمًا', en: 'Payment in gold only' } },
      { id: 'd', text: { fr: 'Approbation du gouvernement', ar: 'موافقة الحكومة', en: 'Government approval' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Une chose qu\'on peut vendre : « Allah et Son Messager ont interdit la vente du vin, de la bête morte, du porc et des idoles » (Al-Bukhari 2236), et al-Qāḍī \'Abd al-Wahhāb exclut aussi les impuretés et ce qui n\'a aucune utilité (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, t. 2, p. 141). Pouvoir être livrée : pas l\'esclave en fuite, la bête égarée, le bien usurpé, l\'oiseau dans l\'air ni le poisson dans l\'eau (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, t. 2, p. 150). Être connue : « La vente aléatoire n\'est pas permise, ni la vente d\'une chose inconnue, ni à un terme inconnu » (Risāla d\'Ibn Abī Zayd, p. 104). Appartenir au vendeur : « Ne vends pas ce que tu n\'as pas » (Abu Dawud 3503) ; le salam en est excepté, et la vente du bien d\'autrui reste suspendue à son autorisation (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, t. 2, p. 153). Des deux contractants, on exige la puberté, l\'absence d\'interdiction et le consentement (Ibn \'Abd al-Barr, al-Kāfī, t. 2, p. 730-731).',
      ar: 'أن يصح بيعه: « إِنَّ اللَّهَ وَرَسُولَهُ حَرَّمَ بَيْعَ الْخَمْرِ وَالْمَيْتَةِ وَالْخِنْزِيرِ وَالأَصْنَامِ » (البخاري 2236)، وقال القاضي عبد الوهاب: كبيع الحر والخمر والخنزير في حق المسلم وبيع النجاسات وما لا منفعة فيه (القاضي عبد الوهاب، التلقين، ج 2 ص 141). وأن يقدر على تسليمه: فأما ما يرجع إلى تعذر التسليم فكالآبق والضالة والشارد والمغصوب والطير في الهواء والسمك في الماء (القاضي عبد الوهاب، التلقين، ج 2 ص 150). وأن يكون معلومًا: ولا يجوز بيع الغرر ولا بيع شيء مجهول ولا إلى أجل مجهول (رسالة ابن أبي زيد، ص 104). وأن يكون مملوكًا للبائع: « لاَ تَبِعْ مَا لَيْسَ عِنْدَكَ » (أبو داود 3503)، والسلم مستثنى منه، وبيع مال الغير موقوف على إجازته (القاضي عبد الوهاب، التلقين، ج 2 ص 153). ويشترط في المتعاقدين البلوغ وعدم الحجر والرضا (ابن عبد البر، الكافي، ج 2 ص 730-731).',
      en: 'Something that can be sold: "Allah and His Messenger have forbidden the sale of wine, carrion, swine and idols" (Al-Bukhari 2236), and al-Qāḍī \'Abd al-Wahhāb also excludes impurities and what has no use (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, vol. 2, p. 141). Able to be delivered: not the runaway slave, the stray animal, the usurped property, the bird in the air or the fish in the water (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, vol. 2, p. 150). Known: "The sale of uncertainty is not permitted, nor the sale of an unknown thing, nor to an unknown term" (Ibn Abī Zayd, ar-Risāla, p. 104). Belonging to the seller: "Do not sell what you do not have" (Abu Dawud 3503); salam is excepted from this, and the sale of another\'s property remains suspended on his authorisation (al-Qāḍī \'Abd al-Wahhāb, at-Talqīn, vol. 2, p. 153). Of the two contracting parties are required puberty, no interdiction and consent (Ibn \'Abd al-Barr, al-Kāfī, vol. 2, p. 730-731).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '003-shurut-bay',
    },
    points: 20,
    tags: ['fiqh', 'muamalat', 'aqd'],
  },
];


// ============================================
// Export du Quiz
// ============================================

export const quizMuamalat: Quiz = {
  id: 'quiz-fiqh-muamalat',
  type: 'module',
  courseSlug: 'fiqh-muamalat',
  title: {
    fr: 'Quiz : Fiqh al-Mu\'amalat (Transactions)',
    ar: 'اختبار: فقه المعاملات',
    en: 'Quiz: Fiqh al-Mu\'amalat (Transactions)',
  },
  description: {
    fr: 'Testez vos connaissances sur les transactions commerciales islamiques : riba, contrats, partenariats.',
    ar: 'اختبر معلوماتك عن المعاملات التجارية الإسلامية: الربا، العقود، الشراكات.',
    en: 'Test your knowledge of Islamic commercial transactions: riba, contracts, partnerships.',
  },
  instructions: {
    fr: 'Maîtrisez les règles du commerce halal et de la finance islamique.',
    ar: 'أتقن قواعد التجارة الحلال والتمويل الإسلامي.',
    en: 'Master the rules of halal commerce and Islamic finance.',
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
  updatedAt: '2026-12-12',
};

export default quizMuamalat;
