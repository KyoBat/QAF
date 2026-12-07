/**
 * Quiz Fiqh - Muamalat (Transactions Commerciales)
 *
 * Ce quiz couvre le cours vérifié du fiqh des transactions (fiqh-muamalat) :
 * vente, riba, incertitude, options, sociétés, location, prêt, salam.
 * Chaque explication cite sa preuve (Coran, hadith numéroté, Muwaṭṭa',
 * résolution de l'Académie internationale du fiqh islamique).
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
      fr: 'Mu\'amalat est le pluriel de mu\'amala : les échanges entre les gens. En fiqh, le mot désigne les règles qui encadrent les échanges de biens : vente, location, prêt, gage, association. Leur base : « Alors qu\'Allah a rendu licite le commerce, et illicite l\'intérêt » (Al-Baqara : 275).',
      ar: 'المعاملات جمع معاملة: ما يجري بين الناس من تبادل. وفي الفقه أحكام تبادل الأموال: البيع والإجارة والقرض والرهن والشركة. وأصلها: ﴿ وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا ﴾ (البقرة: 275).',
      en: 'Mu\'amalat is the plural of mu\'amala: exchanges between people. In fiqh, the word refers to the rules governing exchanges of goods: sale, lease, loan, pledge, partnership. Their basis: "But Allah has permitted trade and has forbidden interest" (Al-Baqara: 275).',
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
      { id: 'b', text: { fr: 'L\'usure/intérêt prohibé', ar: 'الفائدة المحرمة', en: 'Prohibited usury/interest' } },
      { id: 'c', text: { fr: 'Le profit honnête', ar: 'الربح الشريف', en: 'Honest profit' } },
      { id: 'd', text: { fr: 'La zakat', ar: 'الزكاة', en: 'Zakat' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ribā signifie « augmentation ». Le Coran l\'oppose au commerce : « Alors qu\'Allah a rendu licite le commerce, et illicite l\'intérêt » (Al-Baqara : 275). Manger l\'usure fait partie des sept péchés destructeurs (Al-Bukhari 2766, Muslim 89).',
      ar: 'الربا لغةً الزيادة، وقد قابله القرآن بالبيع: ﴿ وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا ﴾ (البقرة: 275). وأكل الربا من السبع الموبقات: « اجْتَنِبُوا السَّبْعَ الْمُوبِقَاتِ » (البخاري 2766، مسلم 89).',
      en: 'Riba means "increase". The Qur\'an contrasts it with trade: "But Allah has permitted trade and has forbidden interest" (Al-Baqara: 275). Consuming usury is among the seven destructive sins (Al-Bukhari 2766, Muslim 89).',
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
      fr: '« Alors qu\'Allah a rendu licite le commerce » (Al-Baqara : 275) ; « qu\'il y ait du négoce (légal), entre vous, par consentement mutuel » (An-Nisa : 29). Les conditions tirées des textes : le consentement, la bonne gestion de ses biens (An-Nisa : 6), une marchandise licite (Al-Bukhari 2236), possédée par le vendeur (Abu Dawud 3503) et connue (Muslim 1513).',
      ar: '﴿ وَأَحَلَّ اللَّهُ الْبَيْعَ ﴾ (البقرة: 275)، ﴿ إِلَّا أَنْ تَكُونَ تِجَارَةً عَنْ تَرَاضٍ مِنْكُمْ ﴾ (النساء: 29). ومن شروطه المأخوذة من النصوص: التراضي، والرشد (النساء: 6)، وإباحة المبيع (البخاري 2236)، وملك البائع له (أبو داود 3503)، والعلم به (مسلم 1513).',
      en: '"But Allah has permitted trade" (Al-Baqara: 275); "but only [in lawful] business by mutual consent" (An-Nisa: 29). The conditions drawn from the texts: consent, sound management of one\'s property (An-Nisa: 6), lawful goods (Al-Bukhari 2236), owned by the seller (Abu Dawud 3503) and known (Muslim 1513).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '003-shurut-bay',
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
      { id: 'b', text: { fr: 'L\'incertitude sur ce qui est vendu', ar: 'الجهالة في المبيع', en: 'Uncertainty about what is sold' } },
      { id: 'c', text: { fr: 'Le bénéfice', ar: 'الربح', en: 'The profit' } },
      { id: 'd', text: { fr: 'Le contrat', ar: 'العقد', en: 'The contract' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Abu Hurayra : « Le Messager d\'Allah ﷺ a interdit la vente au caillou et la vente d\'incertitude (gharar) » (Muslim 1513). Exemples tirés de la Sunna : la vente « habal al-habala », payable quand la chamelle mettrait bas puis que son petit mettrait bas (Al-Bukhari 2143), et la vente des fruits avant que leur maturité n\'apparaisse (Al-Bukhari 1486).',
      ar: 'قال أبو هريرة: « نَهَى رَسُولُ اللَّهِ ﷺ عَنْ بَيْعِ الْحَصَاةِ وَعَنْ بَيْعِ الْغَرَرِ » (مسلم 1513). ومن أمثلته في السنة: « نَهَى عَنْ بَيْعِ حَبَلِ الْحَبَلَةِ » (البخاري 2143)، وبيع الثمار قبل بدوّ صلاحها (البخاري 1486).',
      en: 'Abu Hurayra: "The Messenger of Allah ﷺ forbade the pebble sale and the sale of uncertainty (gharar)" (Muslim 1513). Examples from the Sunnah: the "habal al-habala" sale, payable when the she-camel gives birth and then her offspring gives birth (Al-Bukhari 2143), and selling fruit before its ripeness appears (Al-Bukhari 1486).',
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
      fr: 'Le Prophète ﷺ a dit : « Les musulmans sont tenus par leurs conditions. » Quelle limite a-t-il posée aux conditions d\'un contrat ?',
      ar: 'قال النبي ﷺ: « المسلمون على شروطهم ». فما الحدّ الذي وضعه للشروط؟',
      en: 'The Prophet ﷺ said: "Muslims are bound by their conditions." What limit did he set on the conditions of a contract?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucune limite', ar: 'لا حدّ لها', en: 'No limit' } },
      { id: 'b', text: { fr: 'Toute condition qui n\'est pas dans le Livre d\'Allah est nulle', ar: 'كل شرط ليس في كتاب الله باطل', en: 'Any condition that is not in the Book of Allah is void' } },
      { id: 'c', text: { fr: 'Seules les conditions écrites comptent', ar: 'لا يُعتدّ إلا بالشروط المكتوبة', en: 'Only written conditions count' } },
      { id: 'd', text: { fr: 'Les conditions ne valent qu\'entre parents', ar: 'لا تصح الشروط إلا بين الأقارب', en: 'Conditions only apply between relatives' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Les musulmans sont tenus par leurs conditions » (Abu Dawud 3594). Mais : « Qu\'ont donc des hommes à poser des conditions qui ne sont pas dans le Livre d\'Allah ? Toute condition qui n\'est pas dans le Livre d\'Allah est nulle, même s\'il y en avait cent » (Al-Bukhari 2168, Muslim 1504).',
      ar: '« الْمُسْلِمُونَ عَلَى شُرُوطِهِمْ » (أبو داود 3594). لكن: « مَا بَالُ رِجَالٍ يَشْتَرِطُونَ شُرُوطًا لَيْسَتْ فِي كِتَابِ اللَّهِ، مَا كَانَ مِنْ شَرْطٍ لَيْسَ فِي كِتَابِ اللَّهِ فَهُوَ بَاطِلٌ وَإِنْ كَانَ مِائَةَ شَرْطٍ » (البخاري 2168، مسلم 1504).',
      en: '"Muslims are bound by their conditions" (Abu Dawud 3594). But: "What is wrong with men who lay down conditions that are not in the Book of Allah? Any condition that is not in the Book of Allah is void, even if there were a hundred" (Al-Bukhari 2168, Muslim 1504).',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '001-introduction',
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
      { id: 'a', text: { fr: 'Échanger une chose contre une chose de même catégorie avec un surplus, même de main à main', ar: 'مبادلة الشيء بجنسه مع الزيادة ولو يدًا بيد', en: 'Exchanging a thing for a thing of the same kind with a surplus, even hand to hand' } },
      { id: 'b', text: { fr: 'Payer une facture en retard', ar: 'تأخير دفع الفاتورة', en: 'Paying a bill late' } },
      { id: 'c', text: { fr: 'Vendre plus cher que le prix du marché', ar: 'البيع بأكثر من سعر السوق', en: 'Selling above market price' } },
      { id: 'd', text: { fr: 'Faire un don', ar: 'الهبة', en: 'Giving a gift' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« L\'or contre l\'or, l\'argent contre l\'argent, le blé contre le blé, l\'orge contre l\'orge, les dattes contre les dattes, le sel contre le sel : quantité égale pour quantité égale, de main à main » (Muslim 1587). Bilal échangea deux mesures de dattes ordinaires contre une de qualité ; le Prophète ﷺ dit : « C\'est l\'usure même ! » (Al-Bukhari 2312). Différer la remise est l\'usure du délai ; l\'augmentation sur un prêt est l\'usure de la Jahiliyya, abolie (Muslim 1218).',
      ar: '« الذَّهَبُ بِالذَّهَبِ وَالْفِضَّةُ بِالْفِضَّةِ وَالْبُرُّ بِالْبُرِّ وَالشَّعِيرُ بِالشَّعِيرِ وَالتَّمْرُ بِالتَّمْرِ وَالْمِلْحُ بِالْمِلْحِ مِثْلاً بِمِثْلٍ سَوَاءً بِسَوَاءٍ يَدًا بِيَدٍ » (مسلم 1587). وباع بلال صاعين من التمر الرديء بصاع جيد فقال النبي ﷺ: « أَوَّهْ أَوَّهْ عَيْنُ الرِّبَا » (البخاري 2312). وتأخير القبض ربا النسيئة، والزيادة على القرض ربا الجاهلية: « وَرِبَا الْجَاهِلِيَّةِ مَوْضُوعٌ » (مسلم 1218).',
      en: '"Gold for gold, silver for silver, wheat for wheat, barley for barley, dates for dates, salt for salt: like for like, equal for equal, hand to hand" (Muslim 1587). Bilal exchanged two measures of ordinary dates for one of good quality; the Prophet ﷺ said: "That is the very essence of usury!" (Al-Bukhari 2312). Deferring delivery is the usury of delay; an increase on a loan is the usury of the Jahiliyya, abolished (Muslim 1218).',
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
      fr: 'Qu\'est-ce que le contrat "Murabaha" (المرابحة) ?',
      ar: 'ما هو عقد المرابحة؟',
      en: 'What is a "Murabaha" contract?',
    },
    options: [
      { id: 'a', text: { fr: 'Vente à prix coûtant + marge bénéficiaire déclarée', ar: 'بيع بسعر التكلفة + هامش ربح معلن', en: 'Sale at cost + declared profit margin' } },
      { id: 'b', text: { fr: 'Prêt avec intérêt', ar: 'قرض بفائدة', en: 'Loan with interest' } },
      { id: 'c', text: { fr: 'Don sans contrepartie', ar: 'هبة بلا مقابل', en: 'Gift without return' } },
      { id: 'd', text: { fr: 'Location pure', ar: 'إجارة بحتة', en: 'Pure rental' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le vendeur indique son prix d\'achat et ajoute un profit connu. Pour la Murabaha bancaire, l\'Académie internationale du fiqh islamique (résolution n° 40-41, 5ᵉ session, Koweït, 1988) l\'a jugée permise si la banque a acheté et réellement reçu le bien avant de le revendre, en porte le risque, et si la promesse d\'achat du client n\'engage pas les deux parties comme une vente.',
      ar: 'يبيّن البائع ثمن شرائه ويزيد ربحًا معلومًا. وفي المرابحة المصرفية أجازها مجمع الفقه الإسلامي الدولي (القرار رقم 40-41، الدورة الخامسة، الكويت 1988) إذا اشترى المصرف السلعة وقبضها فعلًا قبل بيعها، وتحمّل تبعة هلاكها، ولم يكن وعد العميل ملزمًا للطرفين كالبيع.',
      en: 'The seller states his purchase price and adds a known profit. For bank Murabaha, the International Islamic Fiqh Academy (resolution no. 40-41, 5th session, Kuwait, 1988) judged it permissible if the bank has bought and actually received the goods before reselling them, bears their risk, and the client\'s promise to buy does not bind both parties like a sale.',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '002-ahkam-buyu',
    },
    points: 15,
    tags: ['fiqh', 'muamalat', 'murabaha'],
  },
  {
    id: 'muamalat-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'est-ce que le contrat "Musharaka" (المشاركة) ?',
      ar: 'ما هو عقد المشاركة؟',
      en: 'What is a "Musharaka" contract?',
    },
    options: [
      { id: 'a', text: { fr: 'Partenariat où les parties partagent capital, profits et pertes', ar: 'شراكة تتقاسم فيها الأطراف رأس المال والأرباح والخسائر', en: 'Partnership where parties share capital, profits and losses' } },
      { id: 'b', text: { fr: 'Prêt à intérêt fixe', ar: 'قرض بفائدة ثابتة', en: 'Fixed interest loan' } },
      { id: 'c', text: { fr: 'Achat à tempérament', ar: 'شراء بالتقسيط', en: 'Installment purchase' } },
      { id: 'd', text: { fr: 'Garantie de remboursement', ar: 'ضمان السداد', en: 'Repayment guarantee' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'La shirka est l\'association de deux personnes ou plus dans un bien ou une activité, chacune y ayant une part. Le Prophète ﷺ confia Khaybar à ses habitants contre la moitié de ce qu\'elle produirait (Al-Bukhari 2329). Pour la participation dégressive, l\'Académie internationale du fiqh islamique exige que chacun supporte la perte selon sa part et que le profit soit partagé en proportion, sans montant fixe (résolution n° 136, 15ᵉ session, Mascate, 2004).',
      ar: 'الشركة اجتماع اثنين فأكثر في مال أو عمل، لكلٍّ منهم نصيب. و« عَامَلَ النَّبِيُّ ﷺ خَيْبَرَ بِشَطْرِ مَا يَخْرُجُ مِنْهَا مِنْ ثَمَرٍ أَوْ زَرْعٍ » (البخاري 2329). وفي المشاركة المتناقصة اشترط مجمع الفقه الإسلامي الدولي أن يتحمل كل شريك الخسارة بقدر حصته، وأن يوزَّع الربح بالنسبة دون مبلغ مقطوع (القرار رقم 136، الدورة الخامسة عشرة، مسقط 2004).',
      en: 'Shirka is the association of two or more people in property or an activity, each having a share. The Prophet ﷺ entrusted Khaybar to its inhabitants for half of what it would produce (Al-Bukhari 2329). For diminishing partnership, the International Islamic Fiqh Academy requires that each bear the loss according to his share and that profit be shared proportionally, without a fixed amount (resolution no. 136, 15th session, Muscat, 2004).',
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
      fr: 'Qu\'est-ce que le contrat "Ijara" (الإجارة) ?',
      ar: 'ما هو عقد الإجارة؟',
      en: 'What is an "Ijara" contract?',
    },
    options: [
      { id: 'a', text: { fr: 'Location de bien ou de service', ar: 'إيجار عين أو خدمة', en: 'Leasing of property or service' } },
      { id: 'b', text: { fr: 'Vente définitive', ar: 'بيع نهائي', en: 'Final sale' } },
      { id: 'c', text: { fr: 'Don caritatif', ar: 'تبرع خيري', en: 'Charitable donation' } },
      { id: 'd', text: { fr: 'Prêt sans intérêt', ar: 'قرض بلا فائدة', en: 'Interest-free loan' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'L\'ijara est la vente d\'un usage contre un loyer : l\'usage d\'une maison ou d\'une voiture, ou le travail d\'une personne contre un salaire. Le Prophète ﷺ et Abu Bakr engagèrent un guide pour l\'Hégire (Al-Bukhari 2263), et il donna son salaire au ventouseur (Al-Bukhari 2278). La location qui se termine par l\'acquisition est encadrée par la résolution n° 110 de l\'Académie internationale du fiqh islamique (12ᵉ session, Riyad, 2000).',
      ar: 'الإجارة بيع منفعة بأجرة: منفعة دار أو سيارة، أو عمل إنسان بأجر. « وَاسْتَأْجَرَ النَّبِيُّ ﷺ وَأَبُو بَكْرٍ رَجُلاً مِنْ بَنِي الدِّيلِ ثُمَّ مِنْ بَنِي عَبْدِ بْنِ عَدِيٍّ هَادِيًا خِرِّيتًا » (البخاري 2263)، وأعطى الحجّامَ أجره (البخاري 2278). والإجارة المنتهية بالتمليك ينظّمها قرار مجمع الفقه الإسلامي الدولي رقم 110 (الدورة الثانية عشرة، الرياض 2000).',
      en: 'Ijara is the sale of a use for a rent: the use of a house or a car, or a person\'s work for a wage. The Prophet ﷺ and Abu Bakr hired a guide for the Hijra (Al-Bukhari 2263), and he paid the cupper his wage (Al-Bukhari 2278). Lease ending in ownership is governed by resolution no. 110 of the International Islamic Fiqh Academy (12th session, Riyadh, 2000).',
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
      fr: 'Qu\'est-ce qu\'un "Qard Hasan" (قرض حسن) ?',
      ar: 'ما هو القرض الحسن؟',
      en: 'What is "Qard Hasan"?',
    },
    options: [
      { id: 'a', text: { fr: 'Prêt sans intérêt par générosité', ar: 'قرض بلا فائدة من باب الإحسان', en: 'Interest-free loan as act of kindness' } },
      { id: 'b', text: { fr: 'Prêt avec faible intérêt', ar: 'قرض بفائدة منخفضة', en: 'Loan with low interest' } },
      { id: 'c', text: { fr: 'Don définitif', ar: 'هبة نهائية', en: 'Final gift' } },
      { id: 'd', text: { fr: 'Investissement à risque', ar: 'استثمار محفوف بالمخاطر', en: 'Risky investment' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le qard est la remise d\'un bien à quelqu\'un qui en profite et en rend l\'équivalent, sans augmentation. « Quiconque prête à Allah de bonne grâce, Il le lui rendra multiplié plusieurs fois » (Al-Baqara : 245). Toute augmentation stipulée dès le début est une usure interdite (Académie internationale du fiqh islamique, résolution n° 10, 2ᵉ session, Djeddah, 1985). Rendre plus sans l\'avoir promis est une bonne action : « Les meilleurs d\'entre vous sont ceux qui remboursent le mieux » (Al-Bukhari 2305).',
      ar: 'القرض دفع مال لمن ينتفع به ويردّ بدله دون زيادة. ﴿ مَنْ ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً ﴾ (البقرة: 245). وكل زيادة مشروطة في أول العقد ربا محرم (مجمع الفقه الإسلامي الدولي، القرار رقم 10، الدورة الثانية، جدة 1985). أما الزيادة بلا شرط فإحسان: « إِنَّ خِيَارَكُمْ أَحْسَنُكُمْ قَضَاءً » (البخاري 2305).',
      en: 'Qard is handing property to someone who benefits from it and returns its equivalent, without increase. "Who is it that would loan Allah a goodly loan so He may multiply it for him many times over?" (Al-Baqara: 245). Any increase stipulated from the start is forbidden usury (International Islamic Fiqh Academy, resolution no. 10, 2nd session, Jeddah, 1985). Returning more without having promised it is a good deed: "The best of you are those who repay best" (Al-Bukhari 2305).',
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
      fr: 'Le "Khiyar" (الخيار) dans la vente signifie :',
      ar: '"الخيار" في البيع يعني:',
      en: '"Khiyar" (option) in sale means:',
    },
    options: [
      { id: 'a', text: { fr: 'Le droit de confirmer ou d\'annuler la vente', ar: 'حق إمضاء البيع أو فسخه', en: 'The right to confirm or cancel the sale' } },
      { id: 'b', text: { fr: 'Le choix du prix', ar: 'اختيار السعر', en: 'Choice of price' } },
      { id: 'c', text: { fr: 'L\'obligation d\'acheter', ar: 'وجوب الشراء', en: 'Obligation to buy' } },
      { id: 'd', text: { fr: 'La négociation infinie', ar: 'التفاوض اللانهائي', en: 'Infinite negotiation' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'L\'option de la séance : « Chacune des deux parties à une vente a le choix envers l\'autre tant qu\'elles ne se sont pas séparées, sauf dans la vente avec option » (Al-Bukhari 2111, Muslim 1531). Le défaut caché : « Il n\'est pas permis à un musulman de vendre à son frère une chose qui a un défaut sans le lui expliquer » (Ibn Majah 2246). La tromperie : l\'acheteur d\'une bête dont on a retenu le lait peut la garder ou la rendre (Al-Bukhari 2148).',
      ar: 'خيار المجلس: « الْمُتَبَايِعَانِ كُلُّ وَاحِدٍ مِنْهُمَا بِالْخِيَارِ عَلَى صَاحِبِهِ مَا لَمْ يَتَفَرَّقَا، إِلاَّ بَيْعَ الْخِيَارِ » (البخاري 2111، مسلم 1531). والعيب: « الْمُسْلِمُ أَخُو الْمُسْلِمِ وَلاَ يَحِلُّ لِمُسْلِمٍ بَاعَ مِنْ أَخِيهِ بَيْعًا فِيهِ عَيْبٌ إِلاَّ بَيَّنَهُ لَهُ » (ابن ماجه 2246). والتدليس: « لاَ تُصَرُّوا الإِبِلَ وَالْغَنَمَ » ومن ابتاعها فهو بالخيار (البخاري 2148).',
      en: 'The option of the session: "Each of the two parties to a sale has the option over the other as long as they have not separated, except in a sale with option" (Al-Bukhari 2111, Muslim 1531). The hidden defect: "It is not permissible for a Muslim to sell his brother something with a defect without explaining it to him" (Ibn Majah 2246). Deception: the buyer of an animal whose milk was held back may keep it or return it (Al-Bukhari 2148).',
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
      { id: 'a', text: { fr: 'Paiement anticipé pour livraison future d\'un bien décrit', ar: 'دفع مقدم لتسليم مستقبلي لسلعة موصوفة', en: 'Advance payment for future delivery of described goods' } },
      { id: 'b', text: { fr: 'Vente au comptant', ar: 'بيع نقدي', en: 'Cash sale' } },
      { id: 'c', text: { fr: 'Échange de biens identiques', ar: 'مبادلة سلع متماثلة', en: 'Exchange of identical goods' } },
      { id: 'd', text: { fr: 'Location avec option d\'achat', ar: 'إيجار مع خيار الشراء', en: 'Lease with purchase option' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le prix est payé tout de suite et la marchandise, décrite précisément, est livrée à un terme fixé. « Celui qui paie d\'avance pour une chose, qu\'il le fasse pour une mesure connue et un poids connu, jusqu\'à un terme connu » (Al-Bukhari 2240, Muslim 1604). Les Compagnons payaient ainsi d\'avance pour du blé, de l\'orge, des raisins secs et des dattes (Al-Bukhari 2242).',
      ar: 'يُدفع الثمن في الحال وتُسلَّم السلعة الموصوفة في أجل معلوم: « مَنْ أَسْلَفَ فِي شَىْءٍ فَفِي كَيْلٍ مَعْلُومٍ وَوَزْنٍ مَعْلُومٍ، إِلَى أَجَلٍ مَعْلُومٍ » (البخاري 2240، مسلم 1604). وكان الصحابة يُسلفون في البر والشعير والزبيب والتمر (البخاري 2242).',
      en: 'The price is paid immediately and the precisely described goods are delivered at a fixed term. "Whoever pays in advance for something, let him do so for a known measure and a known weight, until a known term" (Al-Bukhari 2240, Muslim 1604). The Companions paid in advance in this way for wheat, barley, raisins and dates (Al-Bukhari 2242).',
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
      fr: 'La moudaraba (qirad à Médine) : l\'un apporte le capital, l\'autre le travail, et le profit est partagé selon ce qu\'ils ont convenu. \'Umar fit du prêt avancé à ses deux fils un qirad : il prit le capital et la moitié du profit (Al-Muwaṭṭa\' 32, 1). Le gérant est un dépositaire de confiance : on ne peut pas stipuler qu\'il garantit le capital ni un profit fixe ; la perte est supportée par le propriétaire du capital, sauf faute du gérant (Académie internationale du fiqh islamique, résolution n° 30, 4ᵉ session, Djeddah, 1988).',
      ar: 'المضاربة (القراض عند أهل المدينة): مال من أحدهما وعمل من الآخر، والربح بينهما على ما اتفقا. وجعل عمر المال الذي أُسلف لابنيه قراضًا، فأخذ رأس المال ونصف الربح (الموطأ 32، 1). والمضارب أمين: لا يجوز اشتراط ضمانه لرأس المال ولا ربح مقطوع، والخسارة على رب المال إلا بتعدٍّ أو تقصير (مجمع الفقه الإسلامي الدولي، القرار رقم 30، الدورة الرابعة، جدة 1988).',
      en: 'Mudaraba (qirad in Medina): one provides the capital, the other the work, and the profit is shared as agreed. \'Umar turned the money advanced to his two sons into a qirad: he took the capital and half the profit (Al-Muwatta\' 32, 1). The manager is a trustee: it may not be stipulated that he guarantees the capital or a fixed profit; the loss is borne by the owner of the capital, unless the manager is at fault (International Islamic Fiqh Academy, resolution no. 30, 4th session, Jeddah, 1988).',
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
      fr: 'Le Prophète ﷺ a dit de ceux à qui les graisses étaient interdites : « Ils les firent fondre, puis les vendirent et en mangèrent le prix. » Quelle leçon en tire-t-on pour les ruses (hiyal) ?',
      ar: 'قال النبي ﷺ فيمن حُرّمت عليهم الشحوم: « جملوه ثم باعوه فأكلوا ثمنه ». ما العبرة في الحيل؟',
      en: 'The Prophet ﷺ said of those to whom fats were forbidden: "They melted them, then sold them and consumed their price." What lesson does this teach about legal tricks (hiyal)?',
    },
    options: [
      { id: 'a', text: { fr: 'Changer la forme d\'une chose interdite ne la rend pas licite', ar: 'تغيير صورة المحرم لا يجعله حلالًا', en: 'Changing the form of a forbidden thing does not make it lawful' } },
      { id: 'b', text: { fr: 'On peut vendre ce qu\'on n\'a pas le droit de manger', ar: 'يجوز بيع ما لا يحل أكله', en: 'One may sell what one may not eat' } },
      { id: 'c', text: { fr: 'Une chose transformée devient toujours licite', ar: 'ما تغيّرت صورته يحل دائمًا', en: 'A transformed thing always becomes lawful' } },
      { id: 'd', text: { fr: 'Les ruses sont permises en commerce', ar: 'الحيل جائزة في التجارة', en: 'Tricks are allowed in commerce' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Qu\'Allah combatte les Juifs ! Quand Allah leur interdit les graisses, ils les firent fondre, puis les vendirent et en mangèrent le prix » (Al-Bukhari 2236). Changer la forme d\'une chose interdite ne la rend pas licite : c\'est pourquoi l\'augmentation sur un prêt reste une usure, quel que soit son habillage.',
      ar: '« قَاتَلَ اللَّهُ الْيَهُودَ، إِنَّ اللَّهَ لَمَّا حَرَّمَ شُحُومَهَا جَمَلُوهُ ثُمَّ بَاعُوهُ فَأَكَلُوا ثَمَنَهُ » (البخاري 2236). فتغيير صورة المحرم لا يجعله حلالًا، ولذلك تبقى الزيادة على القرض ربا مهما تغيّر اسمها.',
      en: '"May Allah fight the Jews! When Allah forbade them fats, they melted them, then sold them and consumed their price" (Al-Bukhari 2236). Changing the form of a forbidden thing does not make it lawful: this is why an increase on a loan remains usury, however it is dressed up.',
    },
    reference: {
      courseSlug: 'fiqh-muamalat',
      lessonId: '007-riba-types',
    },
    points: 20,
    tags: ['fiqh', 'muamalat', 'hila'],
  },
  {
    id: 'muamalat-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelles conditions de la vente les textes établissent-ils ?',
      ar: 'ما شروط البيع التي دلّت عليها النصوص؟',
      en: 'Which conditions of sale do the texts establish?',
    },
    options: [
      { id: 'a', text: { fr: 'Le consentement, la bonne gestion de ses biens, une marchandise licite, possédée par le vendeur et connue', ar: 'التراضي، والرشد، وإباحة المبيع، وملك البائع له، والعلم به', en: 'Consent, sound management of one\'s property, lawful goods, owned by the seller and known' } },
      { id: 'b', text: { fr: 'Seulement un écrit', ar: 'الكتابة فقط', en: 'Only a written document' } },
      { id: 'c', text: { fr: 'Un paiement en or obligatoirement', ar: 'الدفع بالذهب حتمًا', en: 'Payment in gold only' } },
      { id: 'd', text: { fr: 'Approbation du gouvernement', ar: 'موافقة الحكومة', en: 'Government approval' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le consentement : « par consentement mutuel » (An-Nisa : 29). La bonne gestion : « si vous ressentez en eux une bonne conduite, remettez-leur leurs biens » (An-Nisa : 6). Une marchandise licite : « Allah et Son Messager ont interdit la vente de l\'alcool, de la charogne, du porc et des idoles » (Al-Bukhari 2236). La propriété : « Ne vends pas ce que tu n\'as pas » (Abu Dawud 3503). La connaissance : l\'interdiction de la vente d\'incertitude (Muslim 1513).',
      ar: 'التراضي: ﴿ عَنْ تَرَاضٍ مِنْكُمْ ﴾ (النساء: 29). والرشد: ﴿ فَإِنْ آنَسْتُمْ مِنْهُمْ رُشْدًا فَادْفَعُوا إِلَيْهِمْ أَمْوَالَهُمْ ﴾ (النساء: 6). وإباحة المبيع: « إِنَّ اللَّهَ وَرَسُولَهُ حَرَّمَ بَيْعَ الْخَمْرِ وَالْمَيْتَةِ وَالْخِنْزِيرِ وَالأَصْنَامِ » (البخاري 2236). والملك: « لاَ تَبِعْ مَا لَيْسَ عِنْدَكَ » (أبو داود 3503). والعلم: النهي عن بيع الغرر (مسلم 1513).',
      en: 'Consent: "by mutual consent" (An-Nisa: 29). Sound management: "if you perceive in them sound judgement, release their property to them" (An-Nisa: 6). Lawful goods: "Allah and His Messenger have forbidden the sale of wine, carrion, swine and idols" (Al-Bukhari 2236). Ownership: "Do not sell what you do not have" (Abu Dawud 3503). Knowledge: the prohibition of the sale of uncertainty (Muslim 1513).',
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
  updatedAt: '2026-12-07',
};

export default quizMuamalat;
