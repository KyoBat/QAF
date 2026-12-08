/**
 * Examen Final - Usul al-Fiqh (Fondements du Droit Islamique)
 *
 * Réécrit le 8 décembre 2026 sur le cours usul-al-fiqh vérifié (12 leçons,
 * fr/ar/en alignés) : 30 questions, mêmes identifiants, niveaux et points ;
 * chaque explication cite sa preuve (Coran, hadith numéroté du corpus, ou
 * ouvrage nommé : al-Waraqāt, ar-Risāla, Rawḍat an-Nāẓir, al-I'tiṣām,
 * al-Muwāfaqāt, al-Furūq, al-Ashbāh, la Muqaddima d'Ibn Khaldūn, Jāmi' Bayān
 * al-'Ilm). Le cours n'enseigne pas l'abrogation : la catégorie « naskh »
 * devient « tarikh » (histoire de la science), ses identifiants sont gardés.
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Sources : Coran, Sunna, consensus, analogie (leçons 2 à 5)
// ============================================

const sourcesQuestions: ExamQuestion[] = [
  {
    id: 'usul-sources-001',
    question: {
      fr: 'Comment Ibn Qudāma définit-il le Coran (Rawḍat an-Nāẓir) ?',
      ar: 'كيف عرّف ابن قدامة القرآن في روضة الناظر؟',
      en: 'How does Ibn Qudāma define the Qur\'an (Rawḍat an-Nāẓir)?',
    },
    options: [
      { id: 'a', text: { fr: 'Ce qui nous a été transmis entre les deux couvertures du Muṣḥaf, par une transmission massive', ar: 'ما نقل إلينا بين دفتي المصحف نقلا متواترا', en: 'What has been transmitted to us between the two covers of the Muṣḥaf, by mass transmission' } },
      { id: 'b', text: { fr: 'Tout livre religieux révélé avant l\'Islam', ar: 'كل كتاب أُنزل قبل الإسلام', en: 'Any religious book revealed before Islam' } },
      { id: 'c', text: { fr: 'L\'ensemble des paroles du Prophète ﷺ', ar: 'مجموع أقوال النبي ﷺ', en: 'All the sayings of the Prophet ﷺ' } },
      { id: 'd', text: { fr: 'Ce que les savants ont écrit pour expliquer la révélation', ar: 'ما كتبه العلماء في تفسير الوحي', en: 'What scholars wrote to explain the revelation' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Qudāma (Rawḍat an-Nāẓir) : « Ce qui nous a été transmis entre les deux couvertures du Muṣḥaf, par une transmission massive (tawātur). » Al-Ghazālī donne la même définition dans al-Mustaṣfā. Selon al-Juwaynī, le récit transmis massivement « produit la certitude » (al-Waraqāt).',
      ar: 'قال ابن قدامة في روضة الناظر: وهو ما نقل إلينا بين دفتي المصحف نقلا متواترا. وذكر الغزالي التعريف نفسه في المستصفى. وقال الجويني: فالمتواتر ما يوجب العلم (الورقات).',
      en: 'Ibn Qudāma (Rawḍat an-Nāẓir): "What has been transmitted to us between the two covers of the Muṣḥaf, by mass transmission (tawātur)." Al-Ghazālī gives the same definition in al-Mustaṣfā. According to al-Juwaynī, the mass-transmitted report "yields certainty" (al-Waraqāt).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'sources',
  },
  {
    id: 'usul-sources-002',
    question: {
      fr: 'Dans ar-Risāla, ash-Shāfi\'ī donne « sa Sunna qui expose le nombre des prières et leur accomplissement » comme exemple de quelle sorte de sunna ?',
      ar: 'مثّل الشافعي في الرسالة بسنته لتبيين عدد الصلاة وعملها. لأي وجه من وجوه السنة؟',
      en: 'In ar-Risāla, ash-Shāfi\'ī gives "his Sunna setting out the number of prayers and how they are performed" as an example of which kind of sunna?',
    },
    options: [
      { id: 'a', text: { fr: 'Une sunna qui contredit le Coran', ar: 'سنة تخالف القرآن', en: 'A sunna that contradicts the Qur\'an' } },
      { id: 'b', text: { fr: 'Une sunna sans aucun lien avec le Coran', ar: 'سنة لا صلة لها بالقرآن', en: 'A sunna with no link to the Qur\'an' } },
      { id: 'c', text: { fr: 'Une sunna qui explique un texte global du Coran', ar: 'سنة تبيّن ما أنزل الله فيه جملة كتاب', en: 'A sunna that explains a general text of the Qur\'an' } },
      { id: 'd', text: { fr: 'Une sunna abrogée', ar: 'سنة منسوخة', en: 'An abrogated sunna' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ash-Shāfi\'ī compte trois sortes de sunnas (ar-Risāla, § 299-303) : celle qui dit la même chose que le Coran, celle qui explique un texte global du Coran (« ce que voulait dire » Allah), et celle qui établit une règle hors du texte. Le nombre et la manière des prières expliquent ﴿ Et accomplissez la Salât ﴾ [Al-Baqarah : 43] : c\'est la deuxième sorte.',
      ar: 'عدّ الشافعي سنن النبي ثلاثة وجوه (الرسالة، الفقرات 299-303): ما أنزل الله فيه نص كتاب فبين رسول الله مثل ما نص الكتاب، وما أنزل الله فيه جملة كتاب فبين عن الله معنى ما أراد، وما سن رسول الله فيما ليس فيه نص كتاب. وتبيين عدد الصلاة وعملها تفسير لقوله تعالى: ﴿ وَأَقِيمُوا الصَّلَاةَ ﴾ [البقرة: 43]، فهو الوجه الثاني.',
      en: 'Ash-Shāfi\'ī counts three kinds of sunnas (ar-Risāla, § 299-303): one that says the same as the Qur\'an, one that explains a general text of the Qur\'an ("what He meant"), and one that establishes a rule outside the text. The number and manner of the prayers explain "And establish prayer" [Al-Baqarah 2:43]: it is the second kind.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'sources',
  },
  {
    id: 'usul-sources-003',
    question: {
      fr: 'Pourquoi, selon ash-Shāfi\'ī, le consensus de la communauté est-il une preuve ?',
      ar: 'لماذا كان إجماع الجماعة حجة عند الشافعي؟',
      en: 'Why, according to ash-Shāfi\'ī, is the consensus of the community a proof?',
    },
    options: [
      { id: 'a', text: { fr: 'Parce que la majorité a toujours raison', ar: 'لأن الأكثرية على صواب دائمًا', en: 'Because the majority is always right' } },
      { id: 'b', text: { fr: 'Parce que la communauté tout entière ne peut pas ignorer en bloc le sens d\'un texte du Livre, d\'une sunna ou d\'une analogie', ar: 'لأن الجماعة لا يمكن فيها كافة غفلة عن معنى كتاب ولا سنة ولا قياس', en: 'Because the community as a whole cannot be entirely heedless of the meaning of a text of the Book, a sunna or an analogy' } },
      { id: 'c', text: { fr: 'Parce que le calife l\'impose', ar: 'لأن الخليفة يفرضه', en: 'Because the caliph imposes it' } },
      { id: 'd', text: { fr: 'Parce qu\'il remplace le Coran', ar: 'لأنه يقوم مقام القرآن', en: 'Because it replaces the Qur\'an' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ash-Shāfi\'ī : « L\'inattention se trouve dans la division ; quant à la communauté tout entière, elle ne peut pas ignorer en bloc le sens d\'un texte du Livre, d\'une sunna ou d\'une analogie » (ar-Risāla, § 1320). Le Coran menace celui qui suit ﴿ un sentier autre que celui des croyants ﴾ [An-Nisa\' : 115].',
      ar: 'قال الشافعي في الرسالة (فقرة 1320): وإنما تكون الغفلة في الفرقة، فأما الجماعة فلا يمكن فيها كافة غفلة عن معنى كتاب ولا سنة ولا قياس إن شاء الله. وتوعد القرآن من يتبع ﴿ غَيْرَ سَبِيلِ الْمُؤْمِنِينَ ﴾ [النساء: 115].',
      en: 'Ash-Shāfi\'ī: "Heedlessness lies in division; as for the community as a whole, it cannot be entirely heedless of the meaning of a text of the Book, a sunna or an analogy" (ar-Risāla, § 1320). The Qur\'an threatens whoever follows "other than the way of the believers" [An-Nisa 4:115].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'sources',
  },
  {
    id: 'usul-sources-004',
    question: {
      fr: 'Comment al-Juwaynī définit-il l\'analogie (qiyās) dans al-Waraqāt ?',
      ar: 'كيف عرّف الجويني القياس في الورقات؟',
      en: 'How does al-Juwaynī define analogy (qiyās) in al-Waraqāt?',
    },
    options: [
      { id: 'a', text: { fr: 'Suivre l\'avis d\'un savant sans connaître sa preuve', ar: 'قبول قول القائل بلا حجة', en: 'Following a scholar\'s view without knowing its proof' } },
      { id: 'b', text: { fr: 'Ramener la branche au fondement, par une cause qui les réunit dans le statut', ar: 'رد الفرع إلى الأصل بعلة تجمعهما في الحكم', en: 'Bringing the branch back to the foundation, by a cause that unites them in the ruling' } },
      { id: 'c', text: { fr: 'Choisir l\'avis le plus répandu', ar: 'اختيار القول الأشهر', en: 'Choosing the most widespread view' } },
      { id: 'd', text: { fr: 'L\'accord des savants d\'une époque', ar: 'اتفاق علماء العصر', en: 'The agreement of the scholars of an era' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Al-Juwaynī (al-Waraqāt) : « L\'analogie consiste à ramener la branche au fondement, par une cause qui les réunit dans le statut. » Les autres réponses définissent le taqlīd et le consensus. Le Prophète ﷺ a raisonné ainsi avec le Bédouin aux chameaux (al-Bukhārī 7314) et avec la femme au vœu de sa mère (al-Bukhārī 7315).',
      ar: 'قال الجويني في الورقات: القياس رد الفرع إلى الأصل بعلة تجمعهما في الحكم. والأجوبة الأخرى تعريف التقليد والإجماع. وقد استدل النبي ﷺ بهذه الطريقة مع الأعرابي صاحب الإبل (البخاري 7314) ومع المرأة التي نذرت أمها الحج: « فَاقْضُوا الَّذِي لَهُ، فَإِنَّ اللَّهَ أَحَقُّ بِالْوَفَاءِ » (البخاري 7315).',
      en: 'Al-Juwaynī (al-Waraqāt): "Analogy is bringing the branch back to the foundation, by a cause that unites them in the ruling." The other answers define taqlīd and consensus. The Prophet ﷺ reasoned this way with the Bedouin and his camels (al-Bukhārī 7314) and with the woman whose mother had vowed the pilgrimage (al-Bukhārī 7315).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'sources',
  },
];

// ============================================
// Les statuts légaux (leçon 9)
// ============================================

const ahkamQuestions: ExamQuestion[] = [
  {
    id: 'usul-ahkam-001',
    question: {
      fr: 'Combien de statuts (aḥkām) al-Juwaynī compte-t-il dans al-Waraqāt ?',
      ar: 'كم عدّ الجويني الأحكام في الورقات؟',
      en: 'How many rulings (aḥkām) does al-Juwaynī count in al-Waraqāt?',
    },
    options: [
      { id: 'a', text: { fr: 'Trois : licite, illicite, douteux', ar: 'ثلاثة: الحلال والحرام والمشتبه', en: 'Three: lawful, unlawful, doubtful' } },
      { id: 'b', text: { fr: 'Cinq seulement', ar: 'خمسة فقط', en: 'Five only' } },
      { id: 'c', text: { fr: 'Sept : obligatoire, recommandé, permis, interdit, déconseillé, valide, nul', ar: 'سبعة: الواجب والمندوب والمباح والمحظور والمكروه والصحيح والباطل', en: 'Seven: obligatory, recommended, permissible, forbidden, disliked, valid, void' } },
      { id: 'd', text: { fr: 'Dix', ar: 'عشرة', en: 'Ten' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Al-Juwaynī : « Les statuts sont sept : l\'obligatoire, le recommandé, le permis, l\'interdit, le déconseillé, le valide et le nul » (al-Waraqāt). Le valide est « ce qui produit son effet et compte », le nul « ce qui ne produit pas son effet et ne compte pas ».',
      ar: 'قال الجويني في الورقات: والأحكام سبعة: الواجب والمندوب والمباح والمحظور والمكروه والصحيح والباطل. والصحيح ما يتعلق به النفوذ ويعتد به، والباطل ما لا يتعلق به النفوذ ولا يعتد به.',
      en: 'Al-Juwaynī: "The rulings are seven: the obligatory, the recommended, the permissible, the forbidden, the disliked, the valid and the void" (al-Waraqāt). The valid is "that which takes effect and counts", the void "that which does not take effect and does not count".',
    },
    points: 2,
    difficulty: 'easy',
    category: 'ahkam',
  },
  {
    id: 'usul-ahkam-002',
    question: {
      fr: 'D\'après Ibn Qudāma, qui distingue le farḍ (« ce dont l\'obligation est certaine ») du wājib ?',
      ar: 'من الذي يفرّق بين الفرض (اسم لما يقطع بوجوبه) والواجب عند ابن قدامة؟',
      en: 'According to Ibn Qudāma, who distinguishes the farḍ ("that whose obligation is certain") from the wājib?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'école d\'Abū Ḥanīfa ; pour ash-Shāfi\'ī, les deux sont synonymes', ar: 'مذهب أبي حنيفة، وهما عند الشافعي سواء', en: 'The school of Abū Ḥanīfa; for ash-Shāfi\'ī, the two are synonyms' } },
      { id: 'b', text: { fr: 'Ash-Shāfi\'ī seul', ar: 'الشافعي وحده', en: 'Ash-Shāfi\'ī alone' } },
      { id: 'c', text: { fr: 'Personne : tous les savants les confondent', ar: 'لا أحد: هما عند الجميع سواء', en: 'No one: all scholars treat them as the same' } },
      { id: 'd', text: { fr: 'Mālik seul', ar: 'مالك وحده', en: 'Mālik alone' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Qudāma (Rawḍat an-Nāẓir) : « Le farḍ est le wājib, selon l\'une des deux versions [rapportées d\'Aḥmad], car leurs définitions sont identiques ; c\'est l\'avis d\'ash-Shāfi\'ī. » Selon l\'autre version, le farḍ est plus appuyé : « ce dont l\'obligation est certaine, comme dans l\'école d\'Abū Ḥanīfa ».',
      ar: 'قال ابن قدامة في روضة الناظر: والفرض هو الواجب على إحدى الروايتين؛ لاستواء حدهما، وهو قول الشافعي. والثانية: الفرض آكد. فقيل: هو اسم لما يقطع بوجوبه، كمذهب أبي حنيفة.',
      en: 'Ibn Qudāma (Rawḍat an-Nāẓir): "The farḍ is the wājib, according to one of the two reports [from Aḥmad], since their definitions are the same; this is the view of ash-Shāfi\'ī." According to the other report, the farḍ is more emphatic: "that whose obligation is certain, as in the school of Abū Ḥanīfa".',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ahkam',
  },
  {
    id: 'usul-ahkam-003',
    question: {
      fr: 'Ibn Qudāma dit qu\'Allah a, pour le fornicateur, deux statuts. Lesquels ?',
      ar: 'قال ابن قدامة: فلله تعالى في الزاني حكمان. ما هما؟',
      en: 'Ibn Qudāma says that Allah has, for the fornicator, two rulings. Which ones?',
    },
    options: [
      { id: 'a', text: { fr: 'Le blâme et le pardon', ar: 'الذم والعفو', en: 'Blame and forgiveness' } },
      { id: 'b', text: { fr: 'Une prière et un jeûne d\'expiation', ar: 'صلاة وصيام كفارة', en: 'An expiatory prayer and fast' } },
      { id: 'c', text: { fr: 'L\'exil et l\'amende', ar: 'التغريب والغرامة', en: 'Exile and a fine' } },
      { id: 'd', text: { fr: 'Rendre la peine obligatoire contre lui (statut d\'obligation), et faire de la fornication ce qui l\'entraîne (statut déclaratif)', ar: 'وجوب الحد عليه (حكم تكليفي)، وجعل الزنا موجبا له (حكم وضعي)', en: 'Making the penalty obligatory on him (obligation-ruling), and making fornication what entails it (declaratory ruling)' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn Qudāma (Rawḍat an-Nāẓir) : « Allah a, pour le fornicateur, deux statuts : rendre la peine obligatoire contre lui, et faire de la fornication ce qui l\'entraîne. » Il explique que, comme il était difficile aux gens de connaître le discours du Législateur en toute situation, Il l\'a rendu visible par des choses perceptibles qui entraînent leurs statuts.',
      ar: 'قال ابن قدامة في روضة الناظر: فلله تعالى في الزاني حكمان: أحدهما: وجوب الحد عليه. والثاني: جعل الزنا موجبا له. وقال: لما عسر على الخلق معرفة خطاب الشارع في كل حال، أظهر خطابه لهم بأمور محسوسة، جعلها مقتضية لأحكامها.',
      en: 'Ibn Qudāma (Rawḍat an-Nāẓir): "Allah has, for the fornicator, two rulings: making the penalty obligatory on him, and making fornication what entails it." He explains that, since it was difficult for people to know the Lawgiver\'s address in every situation, He made it visible through perceptible things that entail their rulings.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'ahkam',
  },
];

// ============================================
// Lire le texte : l'ordre, l'interdiction, le naṣṣ et le ẓāhir (leçons 1 et 2)
// ============================================

const interpretationQuestions: ExamQuestion[] = [
  {
    id: 'usul-interp-001',
    question: {
      fr: 'Selon al-Juwaynī, comment s\'entend l\'impératif « faites » employé seul, sans indice qui le détourne ?',
      ar: 'كيف تُحمل صيغة الأمر «افعل» عند الإطلاق والتجرد عن القرينة عند الجويني؟',
      en: 'According to al-Juwaynī, how is the imperative "do" understood when used on its own, without an indication that turns it away?',
    },
    options: [
      { id: 'a', text: { fr: 'Comme une simple permission', ar: 'على الإباحة', en: 'As a mere permission' } },
      { id: 'b', text: { fr: 'Comme une obligation, sauf si une preuve montre qu\'il vise la recommandation ou la permission', ar: 'على الوجوب، إلا ما دل الدليل على أن المراد منه الندب أو الإباحة', en: 'As an obligation, unless a proof shows that it means recommendation or permission' } },
      { id: 'c', text: { fr: 'Comme une recommandation toujours', ar: 'على الندب دائمًا', en: 'Always as a recommendation' } },
      { id: 'd', text: { fr: 'On ne peut rien en tirer', ar: 'لا يستفاد منه شيء', en: 'Nothing can be drawn from it' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Al-Juwaynī (al-Waraqāt, chapitre de l\'ordre) : « Sa forme est if\'al (fais) ; employée seule, sans indice qui la détourne, elle s\'entend comme une obligation, sauf si une preuve montre qu\'elle vise la recommandation ou la permission. » C\'est ainsi que le faqih conclut de ﴿ Et accomplissez la Salât, et acquittez la Zakât ﴾ [Al-Baqarah : 43] que la prière et la zakat sont obligatoires.',
      ar: 'قال الجويني في الورقات (باب الأمر): وصيغته افعل، وهي عند الإطلاق والتجرد عن القرينة تحمل عليه [أي: على الوجوب] إلا ما دل الدليل على أن المراد منه الندب أو الإباحة. وبهذا يستفيد الفقيه من قوله تعالى: ﴿ وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ﴾ [البقرة: 43] وجوب الصلاة والزكاة.',
      en: 'Al-Juwaynī (al-Waraqāt, chapter on the command): "Its form is if\'al (do); used on its own, without an indication that turns it away, it is understood as an obligation, unless a proof shows that it means recommendation or permission." This is how the faqih concludes from "And establish prayer and give zakah" [Al-Baqarah 2:43] that prayer and zakah are obligatory.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'interpretation',
  },
  {
    id: 'usul-interp-002',
    question: {
      fr: 'Selon al-Juwaynī, que révèle l\'interdiction (nahy) sur l\'acte interdit ?',
      ar: 'ماذا يدل النهي على المنهي عنه عند الجويني؟',
      en: 'According to al-Juwaynī, what does a prohibition (nahy) indicate about the forbidden act?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'il est seulement déconseillé', ar: 'أنه مكروه فقط', en: 'That it is merely disliked' } },
      { id: 'b', text: { fr: 'Rien : l\'interdiction ne dit rien de l\'acte', ar: 'لا شيء', en: 'Nothing: the prohibition says nothing about the act' } },
      { id: 'c', text: { fr: 'Qu\'il est corrompu (fāsid)', ar: 'فساد المنهي عنه', en: 'That it is invalid (fāsid)' } },
      { id: 'd', text: { fr: 'Qu\'il devient obligatoire plus tard', ar: 'أنه يصير واجبًا بعد ذلك', en: 'That it becomes obligatory later' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Al-Juwaynī (al-Waraqāt) définit l\'interdiction comme « demander l\'abandon d\'un acte, par la parole, à celui qui est en dessous, à titre d\'obligation », et ajoute qu\'elle « indique la corruption de ce qui est interdit ». Exemple coranique d\'interdiction : ﴿ Et n\'approchez point la fornication ﴾ [Al-Isra\' : 32].',
      ar: 'قال الجويني في الورقات: والنهي استدعاء الترك بالقول ممن هو دونه على سبيل الوجوب، ويدل على فساد المنهي عنه. ومثاله في القرآن: ﴿ وَلَا تَقْرَبُوا الزِّنَا ﴾ [الإسراء: 32].',
      en: 'Al-Juwaynī (al-Waraqāt) defines the prohibition as "requesting the abandonment of an act, by speech, from one who is below, by way of obligation", and adds that it "indicates the invalidity of what is forbidden". A Qur\'anic example of prohibition: "And do not approach unlawful sexual intercourse" [Al-Isra 17:32].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'interpretation',
  },
  {
    id: 'usul-interp-003',
    question: {
      fr: 'Des gens contestèrent \'Ā\'isha en citant le verset des « trois qurū\' ». Que répondit-elle ?',
      ar: 'جادل ناسٌ عائشةَ بقوله تعالى ﴿ ثَلَاثَةَ قُرُوءٍ ﴾. فبم أجابت؟',
      en: 'Some people disputed with \'Ā\'isha by citing the verse of the "three qurū\'". What did she answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Que les qurū\' sont les menstrues', ar: 'أن الأقراء الحيض', en: 'That the qurū\' are menstruations' } },
      { id: 'b', text: { fr: 'Que les qurū\' sont les périodes de pureté', ar: 'إنما الأقراء الأطهار', en: 'That the qurū\' are the periods of purity' } },
      { id: 'c', text: { fr: 'Que le verset est abrogé', ar: 'أن الآية منسوخة', en: 'That the verse is abrogated' } },
      { id: 'd', text: { fr: 'Qu\'il faut compter trois mois lunaires', ar: 'أنها ثلاثة أشهر قمرية', en: 'That three lunar months must be counted' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ā\'isha : « Vous avez dit vrai. Savez-vous ce que sont les qurū\' ? Les qurū\', ce sont les périodes de pureté » (Al-Muwaṭṭa\', livre du divorce). Hamidullah traduit qurū\' par « menstrues » : le texte du Coran est certain, et c\'est la compréhension d\'un mot qui a donné deux lectures. Al-Juwaynī appelle ẓāhir le texte qui « admet deux sens, dont l\'un est plus apparent » (al-Waraqāt).',
      ar: 'قالت عائشة: « صَدَقْتُمْ، تَدْرُونَ مَا الأَقْرَاءُ؟ إِنَّمَا الأَقْرَاءُ الأَطْهَارُ » (الموطأ، كتاب الطلاق). فنص القرآن قطعي، وإنما اختلف الفهم في معنى كلمة منه. وقال الجويني: والظاهر ما احتمل أمرين أحدهما أظهر من الآخر (الورقات).',
      en: '\'Ā\'isha: "You have spoken the truth. Do you know what the qurū\' are? The qurū\' are the periods of purity" (Al-Muwaṭṭa\', Book of Divorce). Saheeh International translates qurū\' as "periods": the text of the Qur\'an is certain, and it is the understanding of one word that gave two readings. Al-Juwaynī calls ẓāhir the text that "admits two meanings, one more apparent than the other" (al-Waraqāt).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'interpretation',
  },
];

// ============================================
// Les imams et leurs positions (leçons 6, 7 et 11)
// ============================================

const madhabQuestions: ExamQuestion[] = [
  {
    id: 'usul-madhab-001',
    question: {
      fr: 'Quel imam a dit : « Je ne suis qu\'un homme : je me trompe et j\'ai raison. Examinez mon avis : tout ce qui s\'accorde avec le Livre et la Sunna, prenez-le » ?',
      ar: 'أي إمام قال: إنما أنا بشر أخطئ وأصيب، فانظروا في رأيي، فكلما وافق الكتاب والسنة فخذوا به؟',
      en: 'Which imam said: "I am only a man: I err and I am right. Examine my opinion: whatever agrees with the Book and the Sunna, take it"?',
    },
    options: [
      { id: 'a', text: { fr: 'Abū Ḥanīfa', ar: 'أبو حنيفة', en: 'Abū Ḥanīfa' } },
      { id: 'b', text: { fr: 'Ash-Shāfi\'ī', ar: 'الشافعي', en: 'Ash-Shāfi\'ī' } },
      { id: 'c', text: { fr: 'Aḥmad', ar: 'أحمد', en: 'Aḥmad' } },
      { id: 'd', text: { fr: 'Mālik', ar: 'مالك', en: 'Mālik' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'C\'est Mālik, d\'après Ma\'n ibn \'Īsā (Ibn \'Abd al-Barr, Jāmi\' Bayān al-\'Ilm). Ash-Shāfi\'ī a dit de même : « Si vous trouvez dans mon livre quelque chose de contraire à la Sunna du Messager d\'Allah ﷺ, dites ce que dit la Sunna, et laissez ce que j\'ai dit » (al-Bayhaqī, Ma\'rifat as-Sunan).',
      ar: 'قاله مالك، من رواية معن بن عيسى (ابن عبد البر، جامع بيان العلم وفضله). وقال الشافعي: إذا وجدتم في كتابي خلاف سنة رسول الله ﷺ فقولوا بسنة رسول الله ﷺ ودعوا ما قلت (البيهقي، معرفة السنن والآثار).',
      en: 'It was Mālik, as reported by Ma\'n ibn \'Īsā (Ibn \'Abd al-Barr, Jāmi\' Bayān al-\'Ilm). Ash-Shāfi\'ī said likewise: "If you find in my book anything contrary to the Sunna of the Messenger of Allah ﷺ, say what the Sunna says, and leave what I said" (al-Bayhaqī, Ma\'rifat as-Sunan).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'madhab',
  },
  {
    id: 'usul-madhab-002',
    question: {
      fr: 'D\'après ash-Shāṭibī (al-I\'tiṣām), quels imams prennent en compte l\'istiḥsān dans les statuts ?',
      ar: 'من الأئمة الذين يعتبرون الاستحسان في الأحكام عند الشاطبي في الاعتصام؟',
      en: 'According to ash-Shāṭibī (al-I\'tiṣām), which imams take istiḥsān into account in rulings?',
    },
    options: [
      { id: 'a', text: { fr: 'Ash-Shāfi\'ī et Aḥmad', ar: 'الشافعي وأحمد', en: 'Ash-Shāfi\'ī and Aḥmad' } },
      { id: 'b', text: { fr: 'Mālik et Abū Ḥanīfa ; ash-Shāfi\'ī le rejette avec force', ar: 'مالك وأبو حنيفة، والشافعي منكر له جدا', en: 'Mālik and Abū Ḥanīfa; ash-Shāfi\'ī rejects it strongly' } },
      { id: 'c', text: { fr: 'Les quatre imams sans exception', ar: 'الأئمة الأربعة كلهم', en: 'All four imams without exception' } },
      { id: 'd', text: { fr: 'Aucun des quatre', ar: 'لا أحد منهم', en: 'None of the four' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ash-Shāṭibī : l\'istiḥsān, « Mālik et Abū Ḥanīfa le prennent en compte dans les statuts, contrairement à ash-Shāfi\'ī, qui le rejette avec force » (al-I\'tiṣām). Ash-Shāfi\'ī écrit : « L\'istiḥsān n\'est qu\'un plaisir que l\'on se donne » (ar-Risāla, § 1464).',
      ar: 'قال الشاطبي في الاعتصام: إن الاستحسان يراه معتبرا في الأحكام مالك وأبو حنيفة، بخلاف الشافعي فإنه منكر له جدا. وقال الشافعي في الرسالة (فقرة 1464): وإنما الاستحسان تلذذ.',
      en: 'Ash-Shāṭibī: istiḥsān "is taken into account in rulings by Mālik and Abū Ḥanīfa, unlike ash-Shāfi\'ī, who rejects it strongly" (al-I\'tiṣām). Ash-Shāfi\'ī writes: "Istiḥsān is nothing but indulging oneself" (ar-Risāla, § 1464).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'madhab',
  },
  {
    id: 'usul-madhab-003',
    question: {
      fr: 'D\'après ash-Shāṭibī, qui prend en compte l\'intérêt non lié (maṣlaḥa mursala) et y bâtit les statuts sans restriction ?',
      ar: 'من الذي اعتبر المصالح المرسلة وبنى الأحكام عليها على الإطلاق عند الشاطبي؟',
      en: 'According to ash-Shāṭibī, who takes the unrestricted interest (maṣlaḥa mursala) into account and builds rulings on it without restriction?',
    },
    options: [
      { id: 'a', text: { fr: 'Mālik', ar: 'مالك', en: 'Mālik' } },
      { id: 'b', text: { fr: 'Ash-Shāfi\'ī', ar: 'الشافعي', en: 'Ash-Shāfi\'ī' } },
      { id: 'c', text: { fr: 'Al-Qāḍī et un groupe d\'usulis', ar: 'القاضي وطائفة من الأصوليين', en: 'Al-Qāḍī and a group of usulis' } },
      { id: 'd', text: { fr: 'Al-Ghazālī, à tous les niveaux', ar: 'الغزالي في كل الرتب', en: 'Al-Ghazālī, at every level' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ash-Shāṭibī (al-I\'tiṣām), d\'après ce que rapporte al-Juwaynī : al-Qāḍī et un groupe d\'usulis le rejettent ; « Mālik le prend en compte et y bâtit les statuts sans restriction » ; ash-Shāfi\'ī et la plupart des hanafites l\'acceptent « à condition qu\'il soit proche du sens des fondements établis ». Al-Ghazālī distingue selon les niveaux.',
      ar: 'قال الشاطبي في الاعتصام: فذهب القاضي وطائفة من الأصوليين إلى رده، وذهب مالك إلى اعتبار ذلك، وبنى الأحكام عليه على الإطلاق، وذهب الشافعي ومعظم الحنفية إلى التمسك بالمعنى الذي لم يستند إلى أصل صحيح، لكن بشرط قربه من معاني الأصول الثابتة. وفصّل الغزالي بحسب الرتبة.',
      en: 'Ash-Shāṭibī (al-I\'tiṣām), from what al-Juwaynī reports: al-Qāḍī and a group of usulis reject it; "Mālik takes it into account and builds rulings on it without restriction"; ash-Shāfi\'ī and most Hanafis accept it "on condition that it be close to the meanings of the established foundations". Al-Ghazālī distinguishes according to the level.',
    },
    points: 2,
    difficulty: 'medium',
    category: 'madhab',
  },
];

// ============================================
// Les finalités de la Loi (leçon 6)
// ============================================

const maqasidQuestions: ExamQuestion[] = [
  {
    id: 'usul-maqasid-001',
    question: {
      fr: 'Ash-Shāṭibī range « les allègements pour le malade et le voyageur » et le salam dans quel niveau d\'intérêts ?',
      ar: 'في أي مرتبة من المقاصد جعل الشاطبي الرخص المخففة للمريض والمسافر والسلم؟',
      en: 'In which level of interests does ash-Shāṭibī place "the concessions for the sick and the traveller" and salam?',
    },
    options: [
      { id: 'a', text: { fr: 'Les nécessités (ḍarūriyyāt)', ar: 'الضروريات', en: 'Necessities (ḍarūriyyāt)' } },
      { id: 'b', text: { fr: 'Le raffinement (taḥsīniyyāt)', ar: 'التحسينات', en: 'Refinements (taḥsīniyyāt)' } },
      { id: 'c', text: { fr: 'Le besoin (ḥājiyyāt)', ar: 'الحاجيات', en: 'Needs (ḥājiyyāt)' } },
      { id: 'd', text: { fr: 'Aucun : ce sont des innovations', ar: 'لا شيء منها: هي بدع', en: 'None: they are innovations' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ash-Shāṭibī (al-Muwāfaqāt) : les intérêts de besoin sont ceux dont « on a besoin pour élargir et lever l\'étroitesse qui mène le plus souvent à la gêne et à la peine » ; il cite les allègements pour la maladie et le voyage, et le salam. Les nécessités sont indispensables à la religion et à ce monde ; le raffinement relève du noble caractère.',
      ar: 'قال الشاطبي في الموافقات: وأما الحاجيات فمعناها أنها مفتقر إليها من حيث التوسعة ورفع الضيق المؤدي في الغالب إلى الحرج والمشقة، ومثّل لها بالرخص المخففة بالنسبة إلى لحوق المشقة بالمرض والسفر، وبالسلم. والضروريات لا بد منها في قيام مصالح الدين والدنيا، والتحسينات يجمعها قسم مكارم الأخلاق.',
      en: 'Ash-Shāṭibī (al-Muwāfaqāt): needs are interests "needed to widen and to remove the narrowness that mostly leads to hardship and difficulty"; he cites the concessions for illness and travel, and salam. Necessities are indispensable for religion and this world; refinements belong to noble character.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'maqasid',
  },
  {
    id: 'usul-maqasid-002',
    question: {
      fr: 'Selon ash-Shāṭibī, l\'intérêt non lié (maṣlaḥa mursala) a-t-il une place dans les actes d\'adoration ?',
      ar: 'هل للمصالح المرسلة مدخل في العبادات عند الشاطبي؟',
      en: 'According to ash-Shāṭibī, does the unrestricted interest (maṣlaḥa mursala) have a place in acts of worship?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, on peut ajouter une adoration si elle paraît utile', ar: 'نعم، تجوز زيادة عبادة إذا ظهرت فائدتها', en: 'Yes, one may add an act of worship if it seems useful' } },
      { id: 'b', text: { fr: 'Oui, mais seulement pour la prière', ar: 'نعم، في الصلاة فقط', en: 'Yes, but only for prayer' } },
      { id: 'c', text: { fr: 'Oui, à condition qu\'un savant l\'approuve', ar: 'نعم، بشرط أن يقره عالم', en: 'Yes, provided a scholar approves it' } },
      { id: 'd', text: { fr: 'Non : on n\'y saisit pas le sens dans le détail, comme pour les ablutions, la prière, le jeûne et le pèlerinage', ar: 'لا مدخل لها في التعبدات، لأن عامة التعبدات لا يعقل لها معنى على التفصيل', en: 'No: their meaning is not grasped in detail, as with ablution, prayer, fasting and pilgrimage' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ash-Shāṭibī (al-I\'tiṣām) : l\'intérêt non lié « n\'a aucune place dans les actes d\'adoration », car on n\'y saisit pas le sens dans le détail, « comme les ablutions, la prière, le jeûne à un moment précis et pas à un autre, le pèlerinage ». Sa première condition : qu\'il s\'accorde avec les finalités de la Loi sans contredire aucun de ses fondements.',
      ar: 'قال الشاطبي في الاعتصام: فلا مدخل لها في التعبدات ولا ما جرى مجراها من الأمور الشرعية، لأن عامة التعبدات لا يعقل لها معنى على التفصيل، كالوضوء والصلاة والصيام في زمان مخصوص دون غيره، والحج. وأول ما يعتبر فيها: الملاءمة لمقاصد الشرع بحيث لا تنافي أصلا من أصوله ولا دليلا من دلائله.',
      en: 'Ash-Shāṭibī (al-I\'tiṣām): the unrestricted interest "has no place in acts of worship", because their meaning is not grasped in detail, "such as ablution, prayer, fasting at one specific time and not another, and pilgrimage". Its first condition: that it accord with the aims of the Law without contradicting any of its foundations.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'maqasid',
  },
];

// ============================================
// Les grandes maximes (leçon 12)
// ============================================

const qawaidQuestions: ExamQuestion[] = [
  {
    id: 'usul-qawaid-001',
    question: {
      fr: 'Quel est, selon as-Suyūṭī, le fondement de la maxime « les choses valent par leurs intentions » (al-umūr bi-maqāṣidihā) ?',
      ar: 'ما أصل قاعدة « الأمور بمقاصدها » عند السيوطي؟',
      en: 'According to as-Suyūṭī, what is the basis of the maxim "matters are judged by their purposes" (al-umūr bi-maqāṣidihā)?',
    },
    options: [
      { id: 'a', text: { fr: 'Le hadith « Les actes ne valent que par les intentions »', ar: 'حديث « إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ »', en: 'The hadith "Actions are only by intentions"' } },
      { id: 'b', text: { fr: 'Une coutume des marchands', ar: 'عادة التجار', en: 'A custom of merchants' } },
      { id: 'c', text: { fr: 'Un avis de juriste sans texte', ar: 'رأي فقيه بلا نص', en: 'A jurist\'s opinion without a text' } },
      { id: 'd', text: { fr: 'Le verset du talion', ar: 'آية القصاص', en: 'The verse of retaliation' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'As-Suyūṭī (al-Ashbāh) : « Le fondement de cette maxime est sa parole ﷺ : “Les actes ne valent que par les intentions” » (al-Bukhārī 1 ; Muslim 1907). Il cite aussi ce que le Prophète ﷺ dit à Sa\'d : la dépense faite en recherchant le visage d\'Allah est récompensée, « même la bouchée que tu mets dans la bouche de ta femme » (al-Bukhārī 56).',
      ar: 'قال السيوطي في الأشباه: الأصل في هذه القاعدة قوله ﷺ: « إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ » (البخاري 1؛ مسلم 1907). وذكر قوله ﷺ لسعد: « حَتَّى مَا تَجْعَلُ فِي فَمِ امْرَأَتِكَ » (البخاري 56).',
      en: 'As-Suyūṭī (al-Ashbāh): "The basis of this maxim is his saying ﷺ: \'Actions are only by intentions\'" (al-Bukhārī 1; Muslim 1907). He also cites what the Prophet ﷺ said to Sa\'d: spending in search of the Face of Allah is rewarded, "even the morsel you put in your wife\'s mouth" (al-Bukhārī 56).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'qawaid',
  },
  {
    id: 'usul-qawaid-002',
    question: {
      fr: 'Un homme mourant de faim, sans autre nourriture, mange de la bête morte. Quelle maxime, dérivée de « le préjudice doit être écarté », s\'applique ?',
      ar: 'رجل يكاد يهلك جوعًا ولا يجد إلا الميتة فيأكل منها. أي قاعدة متفرعة عن « الضرر يزال » تنطبق؟',
      en: 'A man dying of hunger, with no other food, eats carrion. Which maxim, derived from "harm must be removed", applies?',
    },
    options: [
      { id: 'a', text: { fr: 'La coutume fait autorité', ar: 'العادة محكمة', en: 'Custom is authoritative' } },
      { id: 'b', text: { fr: 'La certitude ne disparaît pas par le doute', ar: 'اليقين لا يزول بالشك', en: 'Certainty is not removed by doubt' } },
      { id: 'c', text: { fr: 'Les nécessités rendent permis les interdits, à condition qu\'elles ne leur soient pas inférieures', ar: 'الضروريات تبيح المحظورات بشرط عدم نقصانها عنها', en: 'Necessities make the forbidden permissible, on condition that they are not lesser than it' } },
      { id: 'd', text: { fr: 'Aucune : c\'est toujours interdit', ar: 'لا شيء: هو محرم دائمًا', en: 'None: it is always forbidden' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'As-Suyūṭī (al-Ashbāh) : « Les nécessités rendent permis les interdits, à condition qu\'elles ne leur soient pas inférieures » ; parmi ses exemples, manger de la bête morte en cas de famine. Le Coran : ﴿ Il n\'y a pas de péché sur celui qui est contraint sans toutefois abuser ni transgresser ﴾ [Al-Baqarah : 173].',
      ar: 'قال السيوطي في الأشباه: الضروريات تبيح المحظورات بشرط عدم نقصانها عنها، ومن ثم جاز أكل الميتة عند المخمصة. وقال تعالى: ﴿ فَمَنِ اضْطُرَّ غَيْرَ بَاغٍ وَلَا عَادٍ فَلَا إِثْمَ عَلَيْهِ ﴾ [البقرة: 173].',
      en: 'As-Suyūṭī (al-Ashbāh): "Necessities make the forbidden permissible, on condition that they are not lesser than it"; among his examples, eating carrion in famine. The Qur\'an: "But whoever is forced [by necessity], neither desiring [it] nor transgressing [its limit], there is no sin upon him" [Al-Baqarah 2:173].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'qawaid',
  },
  {
    id: 'usul-qawaid-003',
    question: {
      fr: 'Le voyageur raccourcit sa prière. De quelle maxime relève cette dispense ?',
      ar: 'المسافر يقصر الصلاة. تحت أي قاعدة تندرج هذه الرخصة؟',
      en: 'The traveller shortens his prayer. Under which maxim does this concession fall?',
    },
    options: [
      { id: 'a', text: { fr: 'La coutume fait autorité', ar: 'العادة محكمة', en: 'Custom is authoritative' } },
      { id: 'b', text: { fr: 'La difficulté amène la facilité', ar: 'المشقة تجلب التيسير', en: 'Hardship brings ease' } },
      { id: 'c', text: { fr: 'Les choses valent par leurs intentions', ar: 'الأمور بمقاصدها', en: 'Matters are judged by their purposes' } },
      { id: 'd', text: { fr: 'La certitude ne disparaît pas par le doute', ar: 'اليقين لا يزول بالشك', en: 'Certainty is not removed by doubt' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'As-Suyūṭī (al-Ashbāh) rapporte que, selon les savants, « toutes les dispenses de la Loi et ses allègements » découlent de la maxime « la difficulté amène la facilité » ; le voyage est la première des causes d\'allègement qu\'il énumère. Le Coran : ﴿ et Il ne vous a imposé aucune gêne dans la religion ﴾ [Al-Hajj : 78].',
      ar: 'قال السيوطي في الأشباه: قال العلماء: يتخرج على هذه القاعدة جميع رخص الشرع وتخفيفاته، وأول أسباب التخفيف عنده السفر. وقال تعالى: ﴿ وَمَا جَعَلَ عَلَيْكُمْ فِي الدِّينِ مِنْ حَرَجٍ ﴾ [الحج: 78].',
      en: 'As-Suyūṭī (al-Ashbāh) reports that, according to the scholars, "all the concessions of the Law and its alleviations" derive from the maxim "hardship brings ease"; travel is the first of the causes of alleviation he lists. The Qur\'an: "and has not placed upon you in the religion any difficulty" [Al-Hajj 22:78].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'qawaid',
  },
];

// ============================================
// Maṣlaḥa mursala et istiḥsān (leçons 6 et 7)
// ============================================

const maslahIstihsanQuestions: ExamQuestion[] = [
  {
    id: 'usul-maslaha-001',
    question: {
      fr: 'À quoi revient, selon ash-Shāṭibī, l\'intérêt non lié (al-maṣlaḥa al-mursala) ?',
      ar: 'إلام يرجع معنى المصالح المرسلة عند الشاطبي؟',
      en: 'What, according to ash-Shāṭibī, does the unrestricted interest (al-maṣlaḥa al-mursala) come down to?',
    },
    options: [
      { id: 'a', text: { fr: 'À une raison qu\'un texte précis a rejetée', ar: 'معنى شهد الشرع برده', en: 'A reason that a specific text has rejected' } },
      { id: 'b', text: { fr: 'À prendre en compte une raison appropriée qu\'aucun fondement précis n\'atteste, mais du genre de celles que la Loi prend en compte', ar: 'اعتبار المناسب الذي لا يشهد له أصل معين، مما يوجد له جنس اعتبره الشارع في الجملة', en: 'Taking into account an appropriate reason that no specific foundation attests, but of the kind the Law takes into account' } },
      { id: 'c', text: { fr: 'À tout ce qui plaît à la majorité', ar: 'كل ما يرضي الأكثرية', en: 'Whatever pleases the majority' } },
      { id: 'd', text: { fr: 'À ajouter des actes d\'adoration utiles', ar: 'زيادة عبادات نافعة', en: 'Adding useful acts of worship' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ash-Shāṭibī (al-I\'tiṣām) : les intérêts non liés reviennent à « prendre en compte une raison appropriée qu\'aucun fondement précis ne vient attester » ; il les accepte quand la Loi a pris en compte, globalement, des raisons de ce genre : « c\'est ce qu\'on appelle les intérêts non liés ». Premier exemple : la compilation du Coran (al-Bukhārī 4986).',
      ar: 'قال الشاطبي في الاعتصام: فإن المصالح المرسلة يرجع معناها إلى اعتبار المناسب الذي لا يشهد له أصل معين، وهي أن يوجد لذلك المعنى جنس اعتبره الشارع في الجملة بغير دليل معين، وهو الاستدلال المرسل، المسمى بالمصالح المرسلة. وأول أمثلته جمع المصحف (البخاري 4986).',
      en: 'Ash-Shāṭibī (al-I\'tiṣām): unrestricted interests come down to "taking into account an appropriate reason that no specific foundation attests"; he accepts them when the Law has taken reasons of this kind into account in general: "this is what is called unrestricted interests". First example: the collection of the Qur\'an (al-Bukhārī 4986).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'maslaha-istihsan',
  },
  {
    id: 'usul-maslaha-002',
    question: {
      fr: 'Un savant impose à un roi riche, pour la kaffāra du rapport conjugal en Ramadan, de jeûner deux mois plutôt que d\'affranchir un esclave. Comment ash-Shāṭibī juge-t-il cette fatwa ?',
      ar: 'أفتى عالم ملكًا غنيًا في كفارة الوقاع في نهار رمضان بصيام شهرين بدل العتق. فما حكم الشاطبي على هذه الفتيا؟',
      en: 'A scholar imposes on a rich king, as the kaffāra for marital relations in Ramadan, a two-month fast rather than freeing a slave. How does ash-Shāṭibī judge this fatwa?',
    },
    options: [
      { id: 'a', text: { fr: 'Nulle : un intérêt que la Loi rejette, car personne n\'a dit de faire passer le jeûne en premier pour un riche', ar: 'باطلة، لأن تقديم الصيام بالنسبة إلى الغني لا قائل به', en: 'Void: an interest the Law rejects, for no one has said to put fasting first for a rich man' } },
      { id: 'b', text: { fr: 'Valide : c\'est un intérêt non lié', ar: 'صحيحة، لأنها مصلحة مرسلة', en: 'Valid: it is an unrestricted interest' } },
      { id: 'c', text: { fr: 'Recommandée pour tous les riches', ar: 'مستحبة لكل غني', en: 'Recommended for all rich people' } },
      { id: 'd', text: { fr: 'Valide seulement pour les rois', ar: 'صحيحة للملوك خاصة', en: 'Valid for kings only' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ash-Shāṭibī (al-I\'tiṣām), d\'après al-Ghazālī : la raison paraît appropriée, car la kaffāra vise à dissuader ; mais « cette fatwa est nulle : les savants disent soit qu\'on a le choix, soit qu\'il faut un ordre où l\'affranchissement passe avant le jeûne ; faire passer le jeûne en premier pour un riche, personne ne l\'a dit ». C\'est l\'exemple de l\'intérêt que la Loi a rejeté.',
      ar: 'قال الشاطبي في الاعتصام بعد حكاية الغزالي: فهذا المعنى مناسب، لأن الكفارة مقصود الشرع منها الزجر، ثم قال: وهذه الفتيا باطلة، لأن العلماء بين قائلين: قائل بالتخيير، وقائل بالترتيب فيقدم العتق على الصيام، فتقديم الصيام بالنسبة إلى الغني لا قائل به.',
      en: 'Ash-Shāṭibī (al-I\'tiṣām), from al-Ghazālī: the reason seems appropriate, since the kaffāra aims to deter; but "this fatwa is void: the scholars say either that there is a choice, or that there is an order in which freeing a slave comes before fasting; putting fasting first for a rich man is something no one has said". It is the example of an interest the Law has rejected.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'maslaha-istihsan',
  },
  {
    id: 'usul-istihsan-001',
    question: {
      fr: 'Que dit ash-Shāfi\'ī de l\'istiḥsān dans ar-Risāla ?',
      ar: 'ماذا قال الشافعي في الاستحسان في الرسالة؟',
      en: 'What does ash-Shāfi\'ī say about istiḥsān in ar-Risāla?',
    },
    options: [
      { id: 'a', text: { fr: 'Que c\'est la plus forte des preuves', ar: 'أنه أقوى الأدلة', en: 'That it is the strongest of proofs' } },
      { id: 'b', text: { fr: 'Que l\'istiḥsān n\'est qu\'un plaisir que l\'on se donne, et que le licite et l\'illicite ne se disent pas ainsi', ar: 'وإنما الاستحسان تلذذ، وحلال الله وحرامه أولى أن لا يقال فيهما بالتعسف والاستحسان', en: 'That istiḥsān is nothing but indulging oneself, and that the lawful and unlawful are not spoken of in that way' } },
      { id: 'c', text: { fr: 'Qu\'il faut l\'utiliser quand le texte est clair', ar: 'أنه يُعمل به مع النص', en: 'That it should be used when the text is clear' } },
      { id: 'd', text: { fr: 'Qu\'il est réservé au calife', ar: 'أنه للخليفة خاصة', en: 'That it is reserved for the caliph' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ash-Shāfi\'ī : « Le licite et l\'illicite d\'Allah méritent d\'autant plus qu\'on n\'en parle pas au hasard et par istiḥsān. L\'istiḥsān n\'est qu\'un plaisir que l\'on se donne » (ar-Risāla, § 1463-1464) ; « le savant ne doit parler que par la voie du savoir » (§ 1466). Ash-Shāṭibī répond que l\'istiḥsān des malikites suit l\'intention du Législateur, et que juger bon sans preuve, c\'est l\'innovation (al-I\'tiṣām).',
      ar: 'قال الشافعي في الرسالة (الفقرتان 1463-1464): كان حلال الله وحرامه أولى أن لا يقال فيهما بالتعسف والاستحسان، وإنما الاستحسان تلذذ، وقال: كان على العالم أن لا يقول إلا من جهة العلم (فقرة 1466). وأجاب الشاطبي بأن المستحسن عند المالكية يرجع إلى ما علم من قصد الشارع، وأن الاستحسان بغير دليل هو البدعة التي تستحسن (الاعتصام).',
      en: 'Ash-Shāfi\'ī: "The lawful and the unlawful of Allah deserve all the more not to be spoken of at random and by istiḥsān. Istiḥsān is nothing but indulging oneself" (ar-Risāla, § 1463-1464); "the scholar must speak only by way of knowledge" (§ 1466). Ash-Shāṭibī replies that the Malikis\' istiḥsān follows the Lawgiver\'s intention, and that deeming good without proof is innovation (al-I\'tiṣām).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'maslaha-istihsan',
  },
];

// ============================================
// Ijtihād et taqlīd (leçons 10 et 11)
// ============================================

const ijtihadTaqlidQuestions: ExamQuestion[] = [
  {
    id: 'usul-ijtihad-001',
    question: {
      fr: 'Comment al-Juwaynī définit-il l\'ijtihād ?',
      ar: 'كيف عرّف الجويني الاجتهاد؟',
      en: 'How does al-Juwaynī define ijtihād?',
    },
    options: [
      { id: 'a', text: { fr: 'Suivre l\'avis de son école', ar: 'اتباع قول المذهب', en: 'Following the view of one\'s school' } },
      { id: 'b', text: { fr: 'Déployer tout son effort pour atteindre le but recherché', ar: 'بذل الوسع في بلوغ الغرض', en: 'Exerting one\'s full effort to reach the goal sought' } },
      { id: 'c', text: { fr: 'Choisir l\'avis le plus facile', ar: 'اختيار الأيسر', en: 'Choosing the easiest view' } },
      { id: 'd', text: { fr: 'Inventer une règle nouvelle sans texte', ar: 'إحداث حكم جديد بلا نص', en: 'Inventing a new rule without a text' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Al-Juwaynī (al-Waraqāt) : « L\'ijtihād, c\'est déployer tout son effort pour atteindre le but recherché. » Ash-Shāfi\'ī en fixe le domaine : « s\'il y a un statut, il doit le suivre ; s\'il n\'y en a pas de précis, on cherche l\'indication par l\'effort d\'interprétation » (ar-Risāla, § 1326). Exemple : les deux groupes en route vers les Banū Qurayẓa, dont aucun ne fut blâmé (al-Bukhārī 946).',
      ar: 'قال الجويني في الورقات: الاجتهاد بذل الوسع في بلوغ الغرض. وحدّد الشافعي موضعه: وعليه إذا كان فيه حكم اتباعه، وإذا لم يكن فيه بعينه طلب الدلالة على سبيل الحق فيه بالاجتهاد (الرسالة، فقرة 1326). ومثاله الفريقان في الطريق إلى بني قريظة: « فَلَمْ يُعَنِّفْ وَاحِدًا مِنْهُمْ » (البخاري 946).',
      en: 'Al-Juwaynī (al-Waraqāt): "Ijtihād is exerting one\'s full effort to reach the goal sought." Ash-Shāfi\'ī sets its domain: "if there is a ruling, he must follow it; if there is no specific one, the indication is sought through interpretive effort" (ar-Risāla, § 1326). Example: the two groups on the way to the Banū Qurayẓa, neither of which was blamed (al-Bukhārī 946).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ijtihad-taqlid',
  },
  {
    id: 'usul-ijtihad-002',
    question: {
      fr: 'Que signifie le hadith : « Quand le juge juge après avoir fait l\'effort d\'interprétation et qu\'il se trompe, il a une récompense » ?',
      ar: 'ما معنى الحديث: « وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ »؟',
      en: 'What does the hadith mean: "When he judges after striving and errs, he has one reward"?',
    },
    options: [
      { id: 'a', text: { fr: 'Que l\'erreur n\'a aucune conséquence, même sans effort', ar: 'أن الخطأ لا أثر له ولو بلا اجتهاد', en: 'That error has no consequence, even without effort' } },
      { id: 'b', text: { fr: 'Que celui qui fait un effort sincère est récompensé même s\'il se trompe, et doublement s\'il a raison', ar: 'أن المجتهد الصادق مأجور وإن أخطأ، وله أجران إن أصاب', en: 'That whoever makes a sincere effort is rewarded even if he errs, and doubly if he is right' } },
      { id: 'c', text: { fr: 'Que tous les avis se valent', ar: 'أن الأقوال كلها سواء', en: 'That all views are equally valid' } },
      { id: 'd', text: { fr: 'Que le juge doit éviter de juger', ar: 'أن على القاضي ألا يحكم', en: 'That the judge should avoid judging' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Quand le juge rend un jugement après avoir fait l\'effort d\'interprétation et qu\'il a raison, il a deux récompenses ; quand il juge après avoir fait l\'effort et qu\'il se trompe, il a une récompense » (al-Bukhārī 7352 ; Muslim 1716). Al-Juwaynī en tire qu\'il n\'y a pas, dans les questions secondaires, une vérité pour chacun : « le Prophète ﷺ a déclaré le mujtahid tantôt dans l\'erreur, tantôt dans le vrai » (al-Waraqāt).',
      ar: 'قال النبي ﷺ: « إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ » (البخاري 7352؛ مسلم 1716). قال الجويني: ووجه الدليل أن النبي ﷺ خطأ المجتهد تارة وصوبه أخرى (الورقات).',
      en: '"When the judge gives a judgement after striving to reach the right ruling and is correct, he has two rewards; when he judges after striving and errs, he has one reward" (al-Bukhārī 7352; Muslim 1716). Al-Juwaynī concludes that there is not, in secondary questions, a truth for everyone: "the Prophet ﷺ declared the mujtahid sometimes wrong, sometimes right" (al-Waraqāt).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ijtihad-taqlid',
  },
  {
    id: 'usul-taqlid-001',
    question: {
      fr: 'Quelle différence Ibn Khuwayz Mindād fait-il entre taqlīd et ittibā\' (rapportée par Ibn \'Abd al-Barr) ?',
      ar: 'ما الفرق بين التقليد والاتباع عند ابن خويز منداد، كما نقله ابن عبد البر؟',
      en: 'What difference does Ibn Khuwayz Mindād make between taqlīd and ittibā\' (as reported by Ibn \'Abd al-Barr)?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucune : ce sont deux mots pour la même chose', ar: 'لا فرق، هما لفظان لمعنى واحد', en: 'None: they are two words for the same thing' } },
      { id: 'b', text: { fr: 'Le taqlīd, c\'est revenir à une parole dont l\'auteur n\'a pas de preuve ; l\'ittibā\', c\'est ce qui repose sur une preuve', ar: 'التقليد الرجوع إلى قول لا حجة لقائله عليه، والاتباع ما ثبت عليه حجة', en: 'Taqlīd is going back to a word whose author has no proof for it; ittibā\' is what rests on a proof' } },
      { id: 'c', text: { fr: 'Le taqlīd concerne le Coran, l\'ittibā\' la Sunna', ar: 'التقليد في القرآن والاتباع في السنة', en: 'Taqlīd concerns the Qur\'an, ittibā\' the Sunna' } },
      { id: 'd', text: { fr: 'L\'ittibā\' est réservé aux savants, le taqlīd est interdit à tous', ar: 'الاتباع للعلماء خاصة والتقليد محرم على الجميع', en: 'Ittibā\' is reserved for scholars, taqlīd is forbidden to all' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Khuwayz Mindād, rapporté par Ibn \'Abd al-Barr (Jāmi\' Bayān al-\'Ilm) : « Le taqlīd, dans la Loi, c\'est revenir à une parole dont l\'auteur n\'a pas de preuve […] ; l\'ittibā\', c\'est ce qui repose sur une preuve. » Al-Juwaynī ajoute que celui qui demande une fatwa suit un savant, et que le savant ne suit pas un autre savant (al-Waraqāt).',
      ar: 'قال ابن خويز منداد، فيما نقله ابن عبد البر في جامع بيان العلم وفضله: التقليد معناه في الشرع الرجوع إلى قول لا حجة لقائله عليه… والاتباع ما ثبت عليه حجة. وقال الجويني: ومن شروط المستفتي أن يكون من أهل التقليد، وليس للعالم أن يقلد (الورقات).',
      en: 'Ibn Khuwayz Mindād, as reported by Ibn \'Abd al-Barr (Jāmi\' Bayān al-\'Ilm): "Taqlīd, in the Law, is going back to a word whose author has no proof for it […]; ittibā\' is what rests on a proof." Al-Juwaynī adds that the one who asks for a fatwa follows a scholar, and that the scholar does not follow another scholar (al-Waraqāt).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'ijtihad-taqlid',
  },
];

// ============================================
// Histoire de la science (leçons 1 et 2) ; identifiants hérités « naskh »
// ============================================

const tarikhQuestions: ExamQuestion[] = [
  {
    id: 'usul-naskh-001',
    question: {
      fr: 'Qui demanda à ash-Shāfi\'ī d\'écrire le livre qui deviendra ar-Risāla ?',
      ar: 'من الذي طلب من الشافعي أن يضع الكتاب الذي صار «الرسالة»؟',
      en: 'Who asked ash-Shāfi\'ī to write the book that would become ar-Risāla?',
    },
    options: [
      { id: 'a', text: { fr: 'Le calife Hārūn ar-Rashīd', ar: 'الخليفة هارون الرشيد', en: 'Caliph Hārūn ar-Rashīd' } },
      { id: 'b', text: { fr: 'L\'imam Mālik', ar: 'الإمام مالك', en: 'Imam Mālik' } },
      { id: 'c', text: { fr: '\'Abd ar-Raḥmān ibn Mahdī, maître du hadith à Bassora', ar: 'عبد الرحمن بن مهدي، إمام الحديث بالبصرة', en: '\'Abd ar-Raḥmān ibn Mahdī, master of hadith in Basra' } },
      { id: 'd', text: { fr: 'Personne : il l\'écrivit pour lui-même', ar: 'لا أحد: كتبها لنفسه', en: 'No one: he wrote it for himself' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Al-Bayhaqī (Manāqib ash-Shāfi\'ī) et al-Khaṭīb (Tārīkh Baghdād) rapportent que \'Abd ar-Raḥmān ibn Mahdī écrivit à ash-Shāfi\'ī, jeune encore, pour lui demander un livre sur le sens du Coran, les conditions pour accepter les récits, la preuve du consensus et l\'abrogeant et l\'abrogé ; ash-Shāfi\'ī lui composa ar-Risāla. Ibn Mahdī disait : « Je ne fais pas une prière sans y invoquer Allah pour ash-Shāfi\'ī. »',
      ar: 'روى البيهقي في مناقب الشافعي والخطيب في تاريخ بغداد: كتب عبد الرحمن بن مهدي إلى الشافعي وهو شاب أن يضع له كتابا فيه معاني القرآن، ويجمع قبول الأخبار فيه، وحجة الإجماع، وبيان الناسخ والمنسوخ من القرآن والسنة، فوضع له كتاب الرسالة. قال عبد الرحمن: ما أصلي صلاة إلا وأدعو للشافعي فيها.',
      en: 'Al-Bayhaqī (Manāqib ash-Shāfi\'ī) and al-Khaṭīb (Tārīkh Baghdād) report that \'Abd ar-Raḥmān ibn Mahdī wrote to ash-Shāfi\'ī, still young, asking him for a book on the meanings of the Qur\'an, the conditions for accepting reports, the proof of consensus, and the abrogating and the abrogated; ash-Shāfi\'ī composed ar-Risāla for him. Ibn Mahdī used to say: "I do not pray a single prayer without supplicating for ash-Shāfi\'ī in it."',
    },
    points: 3,
    difficulty: 'hard',
    category: 'tarikh',
  },
  {
    id: 'usul-naskh-002',
    question: {
      fr: 'Selon \'Ā\'isha, qu\'est-ce qui fut révélé en premier, avant les règles du licite et de l\'illicite ?',
      ar: 'ما الذي نزل أولًا قبل الحلال والحرام كما قالت عائشة؟',
      en: 'According to \'Ā\'isha, what was revealed first, before the rules of the lawful and the unlawful?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'interdiction du vin', ar: 'تحريم الخمر', en: 'The prohibition of wine' } },
      { id: 'b', text: { fr: 'Les règles de l\'héritage', ar: 'أحكام المواريث', en: 'The rules of inheritance' } },
      { id: 'c', text: { fr: 'Les règles du jeûne', ar: 'أحكام الصيام', en: 'The rules of fasting' } },
      { id: 'd', text: { fr: 'Une sourate du Mufaṣṣal où il est question du Paradis et de l\'Enfer', ar: 'سورة من المفصل فيها ذكر الجنة والنار', en: 'A surah of the Mufaṣṣal in which Paradise and the Fire are mentioned' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '\'Ā\'isha : « La première chose qui en descendit fut une sourate du Mufaṣṣal où il est question du Paradis et de l\'Enfer. Puis, quand les gens se furent tournés vers l\'Islam, descendirent le licite et l\'illicite. Si la première chose descendue avait été : “Ne buvez pas de vin”, ils auraient dit : “Nous ne laisserons jamais le vin.” » (al-Bukhārī 4993).',
      ar: 'قالت عائشة: « إِنَّمَا نَزَلَ أَوَّلَ مَا نَزَلَ مِنْهُ سُورَةٌ مِنَ الْمُفَصَّلِ فِيهَا ذِكْرُ الْجَنَّةِ وَالنَّارِ، حَتَّى إِذَا ثَابَ النَّاسُ إِلَى الإِسْلاَمِ نَزَلَ الْحَلاَلُ وَالْحَرَامُ » (البخاري 4993).',
      en: '\'Ā\'isha: "The first thing revealed of it was a surah of the Mufaṣṣal in which Paradise and the Fire are mentioned. Then, when people had turned to Islam, the lawful and the unlawful were revealed. Had the first thing revealed been: \'Do not drink wine\', they would have said: \'We will never give up wine.\'" (al-Bukhārī 4993).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'tarikh',
  },
  {
    id: 'usul-naskh-003',
    question: {
      fr: 'Pourquoi, selon Ibn Khaldūn, les premières générations n\'avaient-elles pas besoin d\'une science des Usul écrite ?',
      ar: 'لماذا كان السلف في غنية عن علم الأصول المدوّن عند ابن خلدون؟',
      en: 'Why, according to Ibn Khaldūn, did the first generations not need a written science of Usul?',
    },
    options: [
      { id: 'a', text: { fr: 'Parce que leur maîtrise de la langue leur suffisait pour tirer le sens des mots', ar: 'لأن استفادة المعاني من الألفاظ لم يكن يحتاج فيها إلى أزيد مما عندهم من الملكة اللسانية', en: 'Because their mastery of the language was enough to draw meaning from words' } },
      { id: 'b', text: { fr: 'Parce qu\'il n\'y avait pas encore de Coran écrit', ar: 'لأن القرآن لم يكن مكتوبًا بعد', en: 'Because there was no written Qur\'an yet' } },
      { id: 'c', text: { fr: 'Parce qu\'ils ne jugeaient jamais aucune affaire', ar: 'لأنهم لم يكونوا يحكمون في شيء', en: 'Because they never judged any case' } },
      { id: 'd', text: { fr: 'Parce que l\'écriture était interdite', ar: 'لأن الكتابة كانت محرمة', en: 'Because writing was forbidden' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Khaldūn (Muqaddima) : « Les Anciens n\'en avaient pas besoin : pour tirer le sens des mots, il ne leur fallait rien de plus que la maîtrise de la langue qu\'ils possédaient. » Après eux, les juristes mirent ces règles par écrit, et « le premier à y avoir écrit est ash-Shāfi\'ī », avec ar-Risāla.',
      ar: 'قال ابن خلدون في المقدمة: وكان السلف في غنية عنه بما أن استفادة المعاني من الألفاظ لا يحتاج فيها إلى أزيد مما عندهم من الملكة اللسانية. ثم قال: وكان أول من كتب فيه الشافعي رضي الله تعالى عنه، أملى فيه رسالته المشهورة.',
      en: 'Ibn Khaldūn (Muqaddima): "The early Muslims had no need of it: to draw meaning from words, they needed nothing more than the mastery of the language they possessed." After them, the jurists wrote these rules down, and "the first to write on it was ash-Shāfi\'ī", with ar-Risāla.',
    },
    points: 3,
    difficulty: 'hard',
    category: 'tarikh',
  },
];

// ============================================
// Coutume, fermeture des moyens, analogie et istiḥsān (leçons 7 et 8)
// ============================================

const istidlalQuestions: ExamQuestion[] = [
  {
    id: 'usul-istidlal-001',
    question: {
      fr: 'À qui revient la phrase « Ce que les musulmans jugent bon est bon auprès d\'Allah », souvent citée pour la maxime « la coutume fait autorité » ?',
      ar: 'إلى من تُنسب عبارة "ما رآه المسلمون حسنا فهو عند الله حسن" التي يُستدل بها لقاعدة العادة محكمة؟',
      en: 'To whom does the sentence "What the Muslims deem good is good with Allah", often quoted for the maxim "custom is authoritative", belong?',
    },
    options: [
      { id: 'a', text: { fr: 'Au Prophète ﷺ, dans le Ṣaḥīḥ d\'al-Bukhārī', ar: 'إلى النبي ﷺ في صحيح البخاري', en: 'To the Prophet ﷺ, in Ṣaḥīḥ al-Bukhārī' } },
      { id: 'b', text: { fr: 'À \'Abd Allāh ibn Mas\'ūd ; al-\'Alā\'ī ne l\'a trouvée attribuée au Prophète ﷺ dans aucun livre de hadith', ar: 'إلى عبد الله بن مسعود موقوفا، ولم يجده العلائي مرفوعا في شيء من كتب الحديث', en: 'To \'Abd Allāh ibn Mas\'ūd; al-\'Alā\'ī did not find it attributed to the Prophet ﷺ in any book of hadith' } },
      { id: 'c', text: { fr: 'À l\'imam Mālik', ar: 'إلى الإمام مالك', en: 'To Imam Mālik' } },
      { id: 'd', text: { fr: 'À as-Suyūṭī lui-même', ar: 'إلى السيوطي نفسه', en: 'To as-Suyūṭī himself' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'As-Suyūṭī (al-Ashbāh) rapporte al-\'Alā\'ī : « Je ne l\'ai trouvée attribuée au Prophète dans aucun livre de hadith, pas même avec une chaîne faible, après de longues recherches ; c\'est une parole de \'Abd Allāh ibn Mas\'ūd, rapportée par Aḥmad dans son Musnad. » On ne l\'attribue donc pas au Prophète ﷺ. La coutume s\'appuie sur le hadith de Hind : « Prends ce qui te suffit, à toi et à ton enfant, selon le convenable » (al-Bukhārī 5364).',
      ar: 'نقل السيوطي في الأشباه عن العلائي: ولم أجده مرفوعا في شيء من كتب الحديث أصلا ولا بسند ضعيف بعد طول البحث وكثرة الكشف والسؤال، وإنما هو من قول عبد الله بن مسعود موقوفا عليه أخرجه أحمد في مسنده. فلا يُنسب إلى النبي ﷺ. ويُستدل للعرف بحديث هند: « خُذِي مَا يَكْفِيكِ وَوَلَدَكِ بِالْمَعْرُوفِ » (البخاري 5364).',
      en: 'As-Suyūṭī (al-Ashbāh) reports al-\'Alā\'ī: "I did not find it attributed to the Prophet in any book of hadith, not even with a weak chain, after long searching; it is a saying of \'Abd Allāh ibn Mas\'ūd, reported by Aḥmad in his Musnad." So it is not attributed to the Prophet ﷺ. Custom rests on the hadith of Hind: "Take what suffices you and your child, according to what is customary" (al-Bukhārī 5364).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'istidlal',
  },
  {
    id: 'usul-istidlal-002',
    question: {
      fr: 'Pourquoi le Prophète ﷺ refusa-t-il que \'Umar frappe le cou de l\'hypocrite \'Abd Allāh ibn Ubayy, et de quel principe est-ce un exemple ?',
      ar: 'لماذا منع النبي ﷺ عمر من قتل المنافق عبد الله بن أبي، ولأي أصل هذا مثال؟',
      en: 'Why did the Prophet ﷺ refuse to let \'Umar strike the neck of the hypocrite \'Abd Allāh ibn Ubayy, and of which principle is this an example?',
    },
    options: [
      { id: 'a', text: { fr: 'Parce que l\'hypocrisie n\'est pas un péché ; c\'est un exemple d\'istiḥsān', ar: 'لأن النفاق ليس ذنبًا؛ وهو مثال للاستحسان', en: 'Because hypocrisy is not a sin; it is an example of istiḥsān' } },
      { id: 'b', text: { fr: 'Parce qu\'il n\'avait rien dit ; c\'est un exemple de coutume', ar: 'لأنه لم يقل شيئًا؛ وهو مثال للعرف', en: 'Because he had said nothing; it is an example of custom' } },
      { id: 'c', text: { fr: '« Que les gens ne disent pas que Muhammad tue ses compagnons » : fermer un moyen qui mène à un mal plus grand', ar: '« لاَ يَتَحَدَّثُ النَّاسُ أَنَّ مُحَمَّدًا يَقْتُلُ أَصْحَابَهُ »: سد ذريعة تفضي إلى مفسدة أكبر', en: '"Let people not say that Muhammad kills his companions": blocking a means that leads to a greater harm' } },
      { id: 'd', text: { fr: 'Parce que \'Umar n\'était pas présent', ar: 'لأن عمر لم يكن حاضرًا', en: 'Because \'Umar was not present' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le Prophète ﷺ répondit : « Laisse-le : que les gens ne disent pas que Muhammad tue ses compagnons » (al-Bukhārī 4905). Al-Qarāfī définit la fermeture des moyens comme « couper à la racine les moyens qui mènent à la corruption, pour l\'écarter » (al-Furūq) ; le Coran interdit d\'insulter les idoles de peur qu\'on insulte Allah [Al-An\'am : 108].',
      ar: 'قال النبي ﷺ: « دَعْهُ، لاَ يَتَحَدَّثُ النَّاسُ أَنَّ مُحَمَّدًا يَقْتُلُ أَصْحَابَهُ » (البخاري 4905). وقال القرافي في الفروق: سد الذرائع، ومعناه حسم مادة وسائل الفساد دفعا لها. وقال تعالى: ﴿ وَلَا تَسُبُّوا الَّذِينَ يَدْعُونَ مِنْ دُونِ اللَّهِ فَيَسُبُّوا اللَّهَ عَدْوًا بِغَيْرِ عِلْمٍ ﴾ [الأنعام: 108].',
      en: 'The Prophet ﷺ replied: "Leave him: let people not say that Muhammad kills his companions" (al-Bukhārī 4905). Al-Qarāfī defines blocking the means as "cutting off at the root the means that lead to corruption, in order to ward it off" (al-Furūq); the Qur\'an forbids insulting the idols lest people insult Allah [Al-An\'am 6:108].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'istidlal',
  },
  {
    id: 'usul-istidlal-003',
    question: {
      fr: 'Quelle est la différence entre l\'analogie (qiyās) et l\'istiḥsān ?',
      ar: 'ما الفرق بين القياس والاستحسان؟',
      en: 'What is the difference between analogy (qiyās) and istiḥsān?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'analogie étend un statut du fondement à la branche par une cause commune ; l\'istiḥsān laisse, par exception, ce qu\'exige une preuve parce qu\'une autre chose s\'y oppose', ar: 'القياس رد الفرع إلى الأصل بعلة تجمعهما، والاستحسان إيثار ترك مقتضى الدليل على طريق الاستثناء والترخص لمعارضة ما يعارض به', en: 'Analogy extends a ruling from the foundation to the branch by a common cause; istiḥsān leaves, by exception, what a proof requires because something else opposes it' } },
      { id: 'b', text: { fr: 'Il n\'y a aucune différence', ar: 'لا فرق بينهما', en: 'There is no difference' } },
      { id: 'c', text: { fr: 'L\'analogie est rejetée par tous, l\'istiḥsān accepté par tous', ar: 'القياس مردود عند الجميع والاستحسان مقبول عند الجميع', en: 'Analogy is rejected by all, istiḥsān accepted by all' } },
      { id: 'd', text: { fr: 'L\'istiḥsān s\'applique au Coran, l\'analogie à la Sunna', ar: 'الاستحسان في القرآن والقياس في السنة', en: 'Istiḥsān applies to the Qur\'an, analogy to the Sunna' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Al-Juwaynī : l\'analogie est « ramener la branche au fondement, par une cause qui les réunit dans le statut » (al-Waraqāt). Ibn al-\'Arabī, rapporté par ash-Shāṭibī : l\'istiḥsān est « le fait de préférer laisser ce qu\'exige une preuve, par voie d\'exception et d\'allègement, parce qu\'une autre chose s\'y oppose dans une partie de ce qu\'elle exige » (al-Muwāfaqāt). Ash-Shāfi\'ī accepte la première et rejette la seconde (ar-Risāla, § 1324 et 1464).',
      ar: 'قال الجويني: القياس رد الفرع إلى الأصل بعلة تجمعهما في الحكم (الورقات). ونقل الشاطبي عن ابن العربي أن الاستحسان إيثار ترك مقتضى الدليل على طريق الاستثناء والترخص، لمعارضة ما يعارض به في بعض مقتضياته (الموافقات). والشافعي يقول بالأول، وينكر الثاني (الرسالة، الفقرتان 1324 و1464).',
      en: 'Al-Juwaynī: analogy is "bringing the branch back to the foundation, by a cause that unites them in the ruling" (al-Waraqāt). Ibn al-\'Arabī, reported by ash-Shāṭibī: istiḥsān is "preferring to leave what a proof requires, by way of exception and concession, because something else opposes it in part of what it requires" (al-Muwāfaqāt). Ash-Shāfi\'ī accepts the first and rejects the second (ar-Risāla, § 1324 and 1464).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'istidlal',
  },
];

// ============================================
// Assemblage de l'examen COMPLET
// ============================================

const allQuestions: ExamQuestion[] = [
  ...sourcesQuestions,          // 4 questions
  ...ahkamQuestions,            // 3 questions
  ...interpretationQuestions,   // 3 questions
  ...madhabQuestions,           // 3 questions
  ...maqasidQuestions,          // 2 questions
  ...qawaidQuestions,           // 3 questions
  ...maslahIstihsanQuestions,   // 3 questions
  ...ijtihadTaqlidQuestions,    // 3 questions
  ...tarikhQuestions,           // 3 questions
  ...istidlalQuestions,         // 3 questions
  // Total : 30 questions
];
export const examUsulFiqhFinal: ExamConfig = {
  id: 'exam-usul-fiqh-final',
  type: 'course',
  level: 'advanced',
  title: {
    fr: 'Examen Complet - Usul al-Fiqh',
    ar: 'الامتحان الشامل - أصول الفقه',
    en: 'Complete Exam - Usul al-Fiqh',
  },
  description: {
    fr: 'Examen de 25 questions tirées d\'une banque de 30 questions écrites sur le cours vérifié : sources, statuts légaux, lecture du texte, ijtihād et taqlīd, maṣlaḥa et istiḥsān, grandes maximes et histoire de la science.',
    ar: 'امتحان من 25 سؤالاً تُختار من بنك يضم 30 سؤالاً كُتبت على الدروس: الأدلة، والأحكام، وفهم النص، والاجتهاد والتقليد، والمصلحة والاستحسان، والقواعد الكبرى، وتاريخ العلم.',
    en: 'Exam with 25 questions drawn from a pool of 30 written on the verified course: sources, legal rulings, reading the text, ijtihād and taqlīd, maṣlaḥa and istiḥsān, major maxims and the history of the science.',
  },
  instructions: {
    fr: 'Vous avez 40 minutes pour répondre à 25 questions. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir.',
    ar: 'لديك 40 دقيقة للإجابة على 25 سؤالاً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح.',
    en: 'You have 40 minutes to answer 25 questions. Each question has one correct answer. A score of 70% is required to pass.',
  },
  courseSlug: 'usul-al-fiqh',
  questionPool: allQuestions,
  questionsPerExam: 25,
  categoryConfig: [
    { category: 'sources', count: 3 },
    { category: 'ahkam', count: 2 },
    { category: 'interpretation', count: 2 },
    { category: 'madhab', count: 3 },
    { category: 'maqasid', count: 2 },
    { category: 'qawaid', count: 3 },
    { category: 'maslaha-istihsan', count: 3 },
    { category: 'ijtihad-taqlid', count: 2 },
    { category: 'tarikh', count: 3 },
    { category: 'istidlal', count: 2 },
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
    fr: 'Certificat de réussite - Usul al-Fiqh',
    ar: 'شهادة النجاح - أصول الفقه',
    en: 'Certificate of Achievement - Usul al-Fiqh',
  },
  createdAt: '2026-01-31',
};

export default examUsulFiqhFinal;
