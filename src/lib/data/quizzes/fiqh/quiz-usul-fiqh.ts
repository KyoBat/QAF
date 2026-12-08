/**
 * Quiz Fiqh - Usul al-Fiqh (Fondements de la Jurisprudence)
 *
 * Réécrit le 8 décembre 2026 sur le cours usul-al-fiqh vérifié (12 leçons,
 * fr/ar/en alignés) : chaque explication cite sa preuve (Coran, hadith
 * numéroté du corpus, ou ouvrage nommé : al-Waraqāt d'al-Juwaynī, ar-Risāla
 * d'ash-Shāfi'ī, Rawḍat an-Nāẓir d'Ibn Qudāma, al-I'tiṣām et al-Muwāfaqāt
 * d'ash-Shāṭibī, al-Furūq d'al-Qarāfī, al-Ashbāh d'as-Suyūṭī).
 * Mêmes identifiants, types, niveaux et points que la version précédente ;
 * lessonId = identifiant réel des leçons (usul-001 à usul-012).
 *
 * Niveau : Intermédiaire à Avancé
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  {
    id: 'usul-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Comment al-Juwaynī définit-il la science des Usul al-Fiqh dans al-Waraqāt ?',
      ar: 'كيف عرّف الجويني علم أصول الفقه في الورقات؟',
      en: 'How does al-Juwaynī define the science of Usul al-Fiqh in al-Waraqāt?',
    },
    options: [
      { id: 'a', text: { fr: 'La liste des statuts de tous les actes', ar: 'قائمة أحكام الأفعال كلها', en: 'The list of rulings for all acts' } },
      { id: 'b', text: { fr: 'Les voies du fiqh considérées dans leur ensemble, et la manière d\'en tirer des preuves', ar: 'طرق الفقه على سبيل الإجمال وكيفية الاستدلال بها', en: 'The paths of fiqh taken as a whole, and how they are used as proofs' } },
      { id: 'c', text: { fr: 'Les avis des quatre écoles sur chaque question', ar: 'أقوال المذاهب الأربعة في كل مسألة', en: 'The views of the four schools on every question' } },
      { id: 'd', text: { fr: 'La biographie des grands juristes', ar: 'تراجم كبار الفقهاء', en: 'The biographies of the great jurists' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Al-Juwaynī (al-Waraqāt) : « La science des Usul al-Fiqh, ce sont les voies du fiqh considérées dans leur ensemble, et la manière d\'en tirer des preuves. » Ces voies sont les preuves : le Coran, la Sunna, le consensus, l\'analogie. Le faqih les applique à un cas ; l\'usuli étudie ce qui fait de chacune une preuve.',
      ar: 'قال الجويني في الورقات: وعلم أصول الفقه طرقه على سبيل الإجمال وكيفية الاستدلال بها. وطرقه أدلته: القرآن والسنة والإجماع والقياس؛ فالفقيه يطبقها على المسألة، والأصولي يدرس ما يجعل كل واحد منها دليلًا.',
      en: 'Al-Juwaynī (al-Waraqāt): "The science of Usul al-Fiqh is the paths of fiqh taken as a whole, and how they are used as proofs." These paths are the proofs: the Qur\'an, the Sunna, consensus, analogy. The faqih applies them to a case; the usuli studies what makes each of them a proof.',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-001',
    },
    points: 10,
    tags: ['usul', 'definition', 'waraqat'],
  },
  {
    id: 'usul-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Selon ash-Shāfi\'ī (ar-Risāla), par quelles voies peut-on dire qu\'une chose est licite ou illicite ?',
      ar: 'ما الطرق التي يجوز بها القول في شيء بالحل أو الحرمة عند الشافعي في الرسالة؟',
      en: 'According to ash-Shāfi\'ī (ar-Risāla), by which paths may one say that something is lawful or unlawful?',
    },
    options: [
      { id: 'a', text: { fr: 'Le Livre, la Sunna, le consensus et l\'analogie', ar: 'الكتاب والسنة والإجماع والقياس', en: 'The Book, the Sunna, consensus and analogy' } },
      { id: 'b', text: { fr: 'Le Livre, la raison, l\'intérêt général et la coutume', ar: 'الكتاب والعقل والمصلحة والعرف', en: 'The Book, reason, public interest and custom' } },
      { id: 'c', text: { fr: 'Le Coran seul', ar: 'القرآن وحده', en: 'The Qur\'an alone' } },
      { id: 'd', text: { fr: 'L\'avis du savant le plus connu de son pays', ar: 'رأي أشهر علماء بلده', en: 'The opinion of the best-known scholar of one\'s country' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ash-Shāfi\'ī : « Nul n\'a jamais le droit de dire d\'une chose qu\'elle est licite ou illicite, sinon par la voie du savoir ; et la voie du savoir, c\'est l\'information contenue dans le Livre, ou la Sunna, ou le consensus, ou l\'analogie » (ar-Risāla, § 120).',
      ar: 'قال الشافعي في الرسالة (فقرة 120): ليس لأحد أبدا أن يقول في شيء حل ولا حرم إلا من جهة العلم، وجهة العلم الخبر في الكتاب أو السنة أو الإجماع أو القياس.',
      en: 'Ash-Shāfi\'ī: "No one ever has the right to say that anything is lawful or unlawful except by way of knowledge; and the way of knowledge is the information contained in the Book, or the Sunna, or consensus, or analogy" (ar-Risāla, § 120).',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-002',
    },
    points: 10,
    tags: ['usul', 'sources', 'risala'],
  },
  {
    id: 'usul-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Selon al-Juwaynī, qu\'est-ce que le statut « recommandé » (mandūb) ?',
      ar: 'ما المندوب عند الجويني؟',
      en: 'According to al-Juwaynī, what is the "recommended" ruling (mandūb)?',
    },
    options: [
      { id: 'a', text: { fr: 'Ce dont l\'accomplissement est récompensé et l\'abandon puni', ar: 'ما يثاب على فعله ويعاقب على تركه', en: 'That whose performance is rewarded and whose omission is punished' } },
      { id: 'b', text: { fr: 'Ce dont ni l\'accomplissement n\'est récompensé ni l\'abandon puni', ar: 'ما لا يثاب على فعله ولا يعاقب على تركه', en: 'That whose performance is not rewarded and whose omission is not punished' } },
      { id: 'c', text: { fr: 'Ce dont l\'accomplissement est récompensé et l\'abandon non puni', ar: 'ما يثاب على فعله ولا يعاقب على تركه', en: 'That whose performance is rewarded and whose omission is not punished' } },
      { id: 'd', text: { fr: 'Ce dont l\'abandon est récompensé et l\'accomplissement non puni', ar: 'ما يثاب على تركه ولا يعاقب على فعله', en: 'That whose omission is rewarded and whose performance is not punished' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Al-Juwaynī (al-Waraqāt) : le mandūb est « ce dont l\'accomplissement est récompensé et l\'abandon non puni ». Les autres réponses définissent l\'obligatoire, le permis et le déconseillé. Exemple du cours : le siwāk, que le Prophète ﷺ aurait ordonné s\'il ne craignait la peine pour sa communauté (al-Bukhārī 887).',
      ar: 'قال الجويني في الورقات: والمندوب ما يثاب على فعله ولا يعاقب على تركه. والأجوبة الأخرى تعريف الواجب والمباح والمكروه. ومثاله في الدرس السواك: « لَوْلاَ أَنْ أَشُقَّ عَلَى أُمَّتِي ـ أَوْ عَلَى النَّاسِ ـ لأَمَرْتُهُمْ بِالسِّوَاكِ مَعَ كُلِّ صَلاَةٍ » (البخاري 887).',
      en: 'Al-Juwaynī (al-Waraqāt): the mandūb is "that whose performance is rewarded and whose omission is not punished". The other answers define the obligatory, the permissible and the disliked. The course\'s example: the siwāk, which the Prophet ﷺ would have commanded had he not feared hardship for his community (al-Bukhārī 887).',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-009',
    },
    points: 10,
    tags: ['usul', 'ahkam', 'waraqat'],
  },
  {
    id: 'usul-q004',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Pour ash-Shāfi\'ī, l\'analogie (qiyās) et l\'effort d\'interprétation (ijtihād) sont deux noms pour une même réalité.',
      ar: 'القياس والاجتهاد عند الشافعي اسمان لمعنى واحد.',
      en: 'For ash-Shāfi\'ī, analogy (qiyās) and interpretive effort (ijtihād) are two names for one and the same thing.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. On demanda à ash-Shāfi\'ī si l\'analogie et l\'ijtihād étaient deux choses différentes ; il répondit : « Ce sont deux noms pour une même réalité » (ar-Risāla, § 1324). Il ajoute : « l\'effort d\'interprétation, c\'est l\'analogie » (§ 1326).',
      ar: 'صحيح. سُئل الشافعي: أهما القياس والاجتهاد شيء واحد أم متفرقان؟ فقال: هما اسمان لمعنى واحد (الرسالة، فقرة 1324)، وقال: والاجتهاد القياس (فقرة 1326).',
      en: 'True. Ash-Shāfi\'ī was asked whether analogy and ijtihād were two different things; he replied: "They are two names for one and the same thing" (ar-Risāla, § 1324). He adds: "interpretive effort is analogy" (§ 1326).',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-005',
    },
    points: 10,
    tags: ['usul', 'qiyas', 'ijtihad', 'risala'],
  },
  {
    id: 'usul-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Comment al-Juwaynī définit-il le consensus (ijmā\') ?',
      ar: 'كيف عرّف الجويني الإجماع؟',
      en: 'How does al-Juwaynī define consensus (ijmā\')?',
    },
    options: [
      { id: 'a', text: { fr: 'L\'avis de la majorité des musulmans', ar: 'رأي أكثر المسلمين', en: 'The view of the majority of Muslims' } },
      { id: 'b', text: { fr: 'L\'avis du calife', ar: 'رأي الخليفة', en: 'The view of the caliph' } },
      { id: 'c', text: { fr: 'L\'avis d\'un grand Compagnon que personne n\'a contredit publiquement', ar: 'قول صحابي كبير لم يُعلن أحد خلافه', en: 'The view of a great Companion whom no one publicly contradicted' } },
      { id: 'd', text: { fr: 'L\'accord des savants (les juristes) d\'une époque sur le statut d\'un cas relevant de la Loi', ar: 'اتفاق علماء العصر (الفقهاء) على حكم الحادثة الشرعية', en: 'The agreement of the scholars (the jurists) of an era on the ruling of a case pertaining to the Law' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Al-Juwaynī (al-Waraqāt) : « Le consensus est l\'accord des savants d\'une époque sur le statut d\'un cas », et il précise : « par ‘savants’, nous entendons les juristes ; par ‘cas’, un cas relevant de la Loi ». C\'est l\'accord de tous, pas d\'une majorité ; et selon lui, la parole d\'un seul Compagnon n\'est pas une preuve contre les autres.',
      ar: 'قال الجويني في الورقات: الإجماع اتفاق علماء العصر على حكم الحادثة، ونعني بالعلماء الفقهاء، ونعني بالحادثة الحادثة الشرعية. فهو اتفاق الجميع لا الأكثر، وقول الواحد من الصحابة ليس بحجة على غيره على القول الجديد.',
      en: 'Al-Juwaynī (al-Waraqāt): "Consensus is the agreement of the scholars of an era on the ruling of a case", and he specifies: "by \'scholars\' we mean the jurists; by \'case\', a case pertaining to the Law". It is the agreement of all, not of a majority; and according to him, the word of a single Companion is not a proof against the others.',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-004',
    },
    points: 10,
    tags: ['usul', 'ijma', 'waraqat'],
  },
  {
    id: 'usul-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Une femme demande si elle doit accomplir le pèlerinage voué par sa mère défunte. Le Prophète ﷺ répond : « Si ta mère avait eu une dette, l\'aurais-tu payée ? […] Allah a plus de droit à ce qu\'on s\'acquitte envers Lui. » Dans cette analogie, quel est le fondement (aṣl) ?',
      ar: 'سألت امرأة: أتحج عن أمها التي نذرت الحج وماتت؟ فقال ﷺ: « أَرَأَيْتِ لَوْ كَانَ عَلَى أُمِّكِ دَيْنٌ أَكُنْتِ قَاضِيَتَهُ » ... « فَإِنَّ اللَّهَ أَحَقُّ بِالْوَفَاءِ ». ما الأصل في هذا القياس؟',
      en: 'A woman asks whether she must perform the pilgrimage her deceased mother vowed. The Prophet ﷺ answers: "Had your mother owed a debt, would you have paid it? […] Allah has more right to be paid." In this analogy, what is the foundation (aṣl)?',
    },
    options: [
      { id: 'a', text: { fr: 'Le pèlerinage voué à Allah', ar: 'الحج المنذور لله', en: 'The pilgrimage vowed to Allah' } },
      { id: 'b', text: { fr: 'La dette envers une personne, qu\'on paie pour le défunt', ar: 'دين الآدمي يُقضى عن الميت', en: 'A debt owed to a person, which is paid on behalf of the deceased' } },
      { id: 'c', text: { fr: 'Le vœu en général', ar: 'النذر عمومًا', en: 'Vows in general' } },
      { id: 'd', text: { fr: 'La prière manquée', ar: 'الصلاة الفائتة', en: 'A missed prayer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le fondement est la dette envers une personne ; la branche, le pèlerinage voué ; la cause, une dette qui reste due après la mort ; le statut : on s\'en acquitte pour le défunt (al-Bukhārī 7315). Ce sont les quatre éléments de la définition d\'al-Juwaynī : « ramener la branche au fondement, par une cause qui les réunit dans le statut » (al-Waraqāt).',
      ar: 'الأصل دين الآدمي، والفرع الحج المنذور، والعلة دين باقٍ بعد الموت، والحكم أنه يُقضى عن الميت: « فَاقْضُوا الَّذِي لَهُ، فَإِنَّ اللَّهَ أَحَقُّ بِالْوَفَاءِ » (البخاري 7315). وهذه عناصر تعريف الجويني: القياس رد الفرع إلى الأصل بعلة تجمعهما في الحكم (الورقات).',
      en: 'The foundation is a debt owed to a person; the branch, the vowed pilgrimage; the cause, a debt that remains due after death; the ruling: it is paid on behalf of the deceased (al-Bukhārī 7315). These are the four elements of al-Juwaynī\'s definition: "bringing the branch back to the foundation, by a cause that unites them in the ruling" (al-Waraqāt).',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-005',
    },
    points: 15,
    tags: ['usul', 'qiyas', 'arkan'],
  },
  {
    id: 'usul-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelle est la différence entre le naṣṣ et le ẓāhir selon al-Juwaynī ?',
      ar: 'ما الفرق بين النص والظاهر عند الجويني؟',
      en: 'What is the difference between naṣṣ and ẓāhir according to al-Juwaynī?',
    },
    options: [
      { id: 'a', text: { fr: 'Le naṣṣ vient du Coran, le ẓāhir de la Sunna', ar: 'النص من القرآن والظاهر من السنة', en: 'The naṣṣ comes from the Qur\'an, the ẓāhir from the Sunna' } },
      { id: 'b', text: { fr: 'Le naṣṣ est récent, le ẓāhir est ancien', ar: 'النص حديث والظاهر قديم', en: 'The naṣṣ is recent, the ẓāhir is old' } },
      { id: 'c', text: { fr: 'Le naṣṣ n\'admet qu\'un seul sens ; le ẓāhir admet deux sens dont l\'un est plus apparent', ar: 'النص ما لا يحتمل إلا معنى واحدا، والظاهر ما احتمل أمرين أحدهما أظهر من الآخر', en: 'The naṣṣ admits only one meaning; the ẓāhir admits two meanings, one of which is more apparent' } },
      { id: 'd', text: { fr: 'Il n\'y a aucune différence', ar: 'لا فرق بينهما', en: 'There is no difference' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Al-Juwaynī (al-Waraqāt) : le naṣṣ est « ce qui n\'admet qu\'un seul sens » ; le ẓāhir, « ce qui admet deux sens, dont l\'un est plus apparent que l\'autre ». Ibn Qudāma donne pour exemple de naṣṣ : ﴿ soit en tout dix jours ﴾ [Al-Baqarah : 196] (Rawḍat an-Nāẓir).',
      ar: 'قال الجويني في الورقات: والنص ما لا يحتمل إلا معنى واحدا، والظاهر ما احتمل أمرين أحدهما أظهر من الآخر. ومثّل ابن قدامة للنص بقوله تعالى: ﴿ تِلْكَ عَشَرَةٌ كَامِلَةٌ ﴾ [البقرة: 196] (روضة الناظر).',
      en: 'Al-Juwaynī (al-Waraqāt): the naṣṣ is "that which admits only one meaning"; the ẓāhir, "that which admits two meanings, one more apparent than the other". Ibn Qudāma gives as an example of naṣṣ: "Those are ten complete [days]" [Al-Baqarah 2:196] (Rawḍat an-Nāẓir).',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-002',
    },
    points: 15,
    tags: ['usul', 'nass', 'zahir'],
  },
  {
    id: 'usul-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Comment ash-Shāṭibī définit-il l\'istiḥsān dans l\'école de Mālik (al-Muwāfaqāt) ?',
      ar: 'كيف عرّف الشاطبي الاستحسان في مذهب مالك في الموافقات؟',
      en: 'How does ash-Shāṭibī define istiḥsān in the school of Mālik (al-Muwāfaqāt)?',
    },
    options: [
      { id: 'a', text: { fr: 'Retenir un intérêt particulier face à une preuve générale', ar: 'الأخذ بمصلحة جزئية في مقابلة دليل كلي', en: 'Adopting a particular interest against a general proof' } },
      { id: 'b', text: { fr: 'Suivre son goût personnel quand une solution paraît plus belle', ar: 'اتباع الذوق الشخصي حين يبدو قول أحسن', en: 'Following one\'s personal taste when a solution seems more beautiful' } },
      { id: 'c', text: { fr: 'Préférer toujours l\'avis le plus facile', ar: 'تقديم الأيسر دائمًا', en: 'Always preferring the easiest view' } },
      { id: 'd', text: { fr: 'Rejeter le hadith quand il contredit l\'analogie', ar: 'رد الحديث إذا خالف القياس', en: 'Rejecting the hadith when it contradicts analogy' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ash-Shāṭibī : « L\'istiḥsān, dans l\'école de Mālik, c\'est retenir un intérêt particulier face à une preuve générale », et il précise : « celui qui pratique l\'istiḥsān ne revient pas à son simple goût ni à son envie » (al-Muwāfaqāt). Exemple : la \'ariyya, permise par le Prophète ﷺ (al-Bukhārī 2191) alors que la règle générale interdit d\'échanger du frais contre du sec.',
      ar: 'قال الشاطبي: والاستحسان في مذهب مالك الأخذ بمصلحة جزئية في مقابلة دليل كلي، وقال: فإن من استحسن لم يرجع إلى مجرد ذوقه وتشهيه (الموافقات). ومثاله العرية: « وَرَخَّصَ فِي الْعَرِيَّةِ أَنْ تُبَاعَ بِخَرْصِهَا يَأْكُلُهَا أَهْلُهَا رُطَبًا » (البخاري 2191).',
      en: 'Ash-Shāṭibī: "Istiḥsān, in the school of Mālik, is adopting a particular interest against a general proof", and he specifies: "the one who practises istiḥsān does not go back to his mere taste or desire" (al-Muwāfaqāt). Example: the \'ariyya, permitted by the Prophet ﷺ (al-Bukhārī 2191) although the general rule forbids exchanging fresh for dry.',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-007',
    },
    points: 15,
    tags: ['usul', 'istihsan', 'shatibi'],
  },
  {
    id: 'usul-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Abū Bakr fait rassembler le Coran, alors qu\'aucun texte ne l\'ordonnait ni ne l\'interdisait. Comment ash-Shāṭibī classe-t-il cet acte ?',
      ar: 'جمع أبو بكر القرآن ولم يرد نص يأمر به ولا ينهى عنه. كيف صنّف الشاطبي هذا العمل؟',
      en: 'Abū Bakr had the Qur\'an collected, although no text commanded or forbade it. How does ash-Shāṭibī classify this act?',
    },
    options: [
      { id: 'a', text: { fr: 'Une innovation blâmable', ar: 'بدعة مذمومة', en: 'A blameworthy innovation' } },
      { id: 'b', text: { fr: 'Un intérêt que la Loi a rejeté', ar: 'مصلحة ملغاة', en: 'An interest the Law has rejected' } },
      { id: 'c', text: { fr: 'Un intérêt non lié (maṣlaḥa mursala), premier de ses dix exemples', ar: 'مصلحة مرسلة، وهي أول أمثلته العشرة', en: 'An unrestricted interest (maṣlaḥa mursala), the first of his ten examples' } },
      { id: 'd', text: { fr: 'Une obligation établie par un texte explicite', ar: 'واجب ثابت بنص صريح', en: 'An obligation established by an explicit text' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ash-Shāṭibī (al-I\'tiṣām) : « Les Compagnons du Messager d\'Allah ﷺ se sont accordés à rassembler le Muṣḥaf, alors qu\'aucun texte n\'existe sur son rassemblement » ; c\'est le premier de ses dix exemples d\'intérêts non liés, qui reviennent à « prendre en compte une raison appropriée qu\'aucun fondement précis ne vient attester ». Récit : al-Bukhārī 4986.',
      ar: 'قال الشاطبي في الاعتصام: أن أصحاب رسول الله ﷺ اتفقوا على جمع المصحف، وليس ثم نص على جمعه وكتبه أيضا. وهو أول أمثلته العشرة للمصالح المرسلة التي يرجع معناها إلى اعتبار المناسب الذي لا يشهد له أصل معين. والقصة في البخاري (4986).',
      en: 'Ash-Shāṭibī (al-I\'tiṣām): "The Companions of the Messenger of Allah ﷺ agreed on collecting the Muṣḥaf, although there is no text about collecting it"; it is the first of his ten examples of unrestricted interests, which come down to "taking into account an appropriate reason that no specific foundation attests". The account: al-Bukhārī 4986.',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-006',
    },
    points: 15,
    tags: ['usul', 'maslaha', 'shatibi'],
  },
  {
    id: 'usul-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Umm Ya\'qūb dit à Ibn Mas\'ūd qu\'elle n\'a pas trouvé dans le Coran l\'interdiction qu\'il rapporte. Que lui répond-il ?',
      ar: 'قالت أم يعقوب لابن مسعود إنها لم تجد في القرآن ما يقول. فبم أجابها؟',
      en: 'Umm Ya\'qūb tells Ibn Mas\'ūd she did not find in the Qur\'an the prohibition he reports. What does he answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Que seul le Coran compte', ar: 'أن القرآن وحده هو المعتبر', en: 'That only the Qur\'an counts' } },
      { id: 'b', text: { fr: 'Que le Coran lui-même ordonne de suivre ce que le Messager interdit : « Prenez ce que le Messager vous donne ; et ce qu\'il vous interdit, abstenez-vous-en »', ar: 'أن القرآن نفسه يأمر باتباع نهي الرسول: ﴿ وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانْتَهُوا ﴾', en: 'That the Qur\'an itself commands following what the Messenger forbids: "And whatever the Messenger has given you - take; and what he has forbidden you - refrain from"' } },
      { id: 'c', text: { fr: 'Qu\'il s\'agit de son avis personnel', ar: 'أنه رأيه الشخصي', en: 'That it is his personal opinion' } },
      { id: 'd', text: { fr: 'Qu\'elle devait demander au calife', ar: 'أن عليها أن تسأل الخليفة', en: 'That she should ask the caliph' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn Mas\'ūd : « Si tu l\'avais vraiment lu, tu l\'y aurais trouvé. N\'as-tu pas lu : ﴿ Prenez ce que le Messager vous donne; et ce qu\'il vous interdit, abstenez-vous en ﴾ [Al-Hashr : 7] ? […] Eh bien, il l\'a interdit » (al-Bukhārī 4886 ; Muslim 2125). Le Prophète ﷺ a dit aussi : « J\'ai reçu le Livre, et son équivalent avec lui » (Abū Dāwūd 4604).',
      ar: 'قال ابن مسعود: لئن كنتِ قرأتيه لقد وجدتيه، أما قرأتِ: ﴿ وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانْتَهُوا ﴾ [الحشر: 7]؟ ... فإنه قد نهى عنه (البخاري 4886؛ مسلم 2125). وقال النبي ﷺ: « أَلاَ إِنِّي أُوتِيتُ الْكِتَابَ وَمِثْلَهُ مَعَهُ » (أبو داود 4604).',
      en: 'Ibn Mas\'ūd: "Had you really read it, you would have found it. Have you not read: \'And whatever the Messenger has given you - take; and what he has forbidden you - refrain from\' [Al-Hashr 59:7]? […] Well, he forbade it" (al-Bukhārī 4886; Muslim 2125). The Prophet ﷺ also said: "I have been given the Book, and its like along with it" (Abū Dāwūd 4604).',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-003',
    },
    points: 15,
    tags: ['usul', 'sunna', 'hujjiyya'],
  },
  {
    id: 'usul-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Tu es certain d\'avoir fait tes ablutions, puis un doute te vient : les as-tu perdues ? Que dit la maxime « la certitude ne disparaît pas par le doute » ?',
      ar: 'تيقنتَ الطهارة ثم شككتَ في الحدث. ما حكمك بقاعدة: اليقين لا يزول بالشك؟',
      en: 'You are certain you performed ablution, then a doubt comes: have you lost it? What does the maxim "certainty is not removed by doubt" say?',
    },
    options: [
      { id: 'a', text: { fr: 'Tu dois refaire tes ablutions par précaution', ar: 'يجب أن تعيد الوضوء احتياطًا', en: 'You must redo your ablution as a precaution' } },
      { id: 'b', text: { fr: 'Tu as toujours tes ablutions', ar: 'فأنت على طهارتك', en: 'You still have your ablution' } },
      { id: 'c', text: { fr: 'Tu dois faire le tayammum', ar: 'يجب التيمم', en: 'You must perform tayammum' } },
      { id: 'd', text: { fr: 'Ta prière est nulle dans tous les cas', ar: 'صلاتك باطلة في كل حال', en: 'Your prayer is void in any case' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'As-Suyūṭī (al-Ashbāh) : de cette maxime relève « la règle est que demeure ce qui était » ; « celui qui est certain d\'avoir ses ablutions et doute de les avoir perdues les a toujours ». Son fondement : « Qu\'il ne s\'en aille pas tant qu\'il n\'a pas entendu un son ou senti une odeur » (al-Bukhārī 137 ; Muslim 361).',
      ar: 'قال السيوطي في الأشباه: يندرج في هذه القاعدة: الأصل بقاء ما كان على ما كان، فمن تيقن الطهارة وشك في الحدث فهو متطهر. وأصلها: « لاَ يَنْفَتِلْ ـ أَوْ لاَ يَنْصَرِفْ ـ حَتَّى يَسْمَعَ صَوْتًا أَوْ يَجِدَ رِيحًا » (البخاري 137؛ مسلم 361).',
      en: 'As-Suyūṭī (al-Ashbāh): under this maxim falls "the rule is that what was remains as it was"; "whoever is certain of having ablution and doubts having lost it still has it". Its basis: "Let him not leave until he hears a sound or smells an odour" (al-Bukhārī 137; Muslim 361).',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-012',
    },
    points: 15,
    tags: ['usul', 'qawaid', 'yaqin'],
  },
  {
    id: 'usul-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon al-Juwaynī, qui doit suivre un savant (taqlīd) ?',
      ar: 'من الذي يقلّد عند الجويني؟',
      en: 'According to al-Juwaynī, who should follow a scholar (taqlīd)?',
    },
    options: [
      { id: 'a', text: { fr: 'Tout le monde, savants compris', ar: 'الجميع، حتى العلماء', en: 'Everyone, scholars included' } },
      { id: 'b', text: { fr: 'Personne : chacun doit tirer seul les statuts des textes', ar: 'لا أحد: على كل واحد أن يستنبط الأحكام بنفسه', en: 'No one: everyone must derive rulings from the texts alone' } },
      { id: 'c', text: { fr: 'Seulement les savants entre eux', ar: 'العلماء فيما بينهم فقط', en: 'Only scholars among themselves' } },
      { id: 'd', text: { fr: 'Celui qui demande une fatwa ; le savant, lui, ne suit pas un autre savant', ar: 'المستفتي، وليس للعالم أن يقلد', en: 'The one who asks for a fatwa; the scholar does not follow another scholar' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Al-Juwaynī (al-Waraqāt) : « Parmi les conditions de celui qui demande une fatwa : qu\'il soit de ceux qui suivent un savant ; le savant, lui, n\'a pas à suivre un autre savant. » Il définit le taqlīd : « accepter la parole de quelqu\'un sans preuve ». Le Coran : ﴿ Demandez donc aux gens du rappel si vous ne savez pas ﴾ [An-Nahl : 43].',
      ar: 'قال الجويني في الورقات: ومن شروط المستفتي أن يكون من أهل التقليد، وليس للعالم أن يقلد. والتقليد قبول قول القائل بلا حجة. وقال تعالى: ﴿ فَاسْأَلُوا أَهْلَ الذِّكْرِ إِنْ كُنْتُمْ لَا تَعْلَمُونَ ﴾ [النحل: 43].',
      en: 'Al-Juwaynī (al-Waraqāt): "Among the conditions of the one who asks for a fatwa: that he be among those who follow a scholar; the scholar is not to follow another scholar." He defines taqlīd: "accepting someone\'s word without proof". The Qur\'an: "So ask the people of the message if you do not know" [An-Nahl 16:43].',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-011',
    },
    points: 20,
    tags: ['usul', 'taqlid', 'waraqat'],
  },
  {
    id: 'usul-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon ash-Shāfi\'ī (ar-Risāla), que doit connaître celui qui pratique l\'analogie, en plus du Livre ?',
      ar: 'ما الذي يجب أن يعلمه من يقيس، مع علمه بالكتاب، عند الشافعي في الرسالة؟',
      en: 'According to ash-Shāfi\'ī (ar-Risāla), what must the one who practises analogy know, besides the Book?',
    },
    options: [
      { id: 'a', text: { fr: 'Les sunnas passées, les paroles des Anciens, le consensus des gens et leurs divergences, et la langue des Arabes', ar: 'ما مضى قبله من السنن، وأقاويل السلف، وإجماع الناس واختلافهم، ولسان العرب', en: 'The past sunnas, the sayings of the early generations, the consensus of people and their disagreements, and the language of the Arabs' } },
      { id: 'b', text: { fr: 'Seulement l\'avis de son école', ar: 'رأي مذهبه فقط', en: 'Only the view of his school' } },
      { id: 'c', text: { fr: 'La philosophie grecque', ar: 'الفلسفة اليونانية', en: 'Greek philosophy' } },
      { id: 'd', text: { fr: 'Rien d\'autre : le Livre suffit', ar: 'لا شيء غيره: الكتاب يكفي', en: 'Nothing else: the Book is enough' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ash-Shāfi\'ī : « Nul n\'a le droit de pratiquer l\'analogie tant qu\'il ne connaît pas les sunnas passées, les paroles des Anciens, le consensus des gens et leurs divergences, et la langue des Arabes » (ar-Risāla, § 1471). Il exige aussi une raison saine, de ne pas se précipiter, et de ne pas refuser d\'écouter celui qui le contredit (§ 1472-1473).',
      ar: 'قال الشافعي في الرسالة (فقرة 1471): ولا يكون لأحد أن يقيس حتى يكون عالما بما مضى قبله من السنن وأقاويل السلف وإجماع الناس واختلافهم ولسان العرب. واشترط أن يكون صحيح العقل، وألا يعجل، وألا يمتنع من الاستماع ممن خالفه (الفقرتان 1472-1473).',
      en: 'Ash-Shāfi\'ī: "No one may practise analogy until he knows the past sunnas, the sayings of the early generations, the consensus of people and their disagreements, and the language of the Arabs" (ar-Risāla, § 1471). He also requires a sound mind, not rushing, and not refusing to listen to the one who disagrees with him (§ 1472-1473).',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-010',
    },
    points: 20,
    tags: ['usul', 'ijtihad', 'risala'],
  },
  {
    id: 'usul-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelles sont les cinq nécessités (ḍarūriyyāt) selon ash-Shāṭibī (al-Muwāfaqāt) ?',
      ar: 'ما الضروريات الخمس عند الشاطبي في الموافقات؟',
      en: 'What are the five necessities (ḍarūriyyāt) according to ash-Shāṭibī (al-Muwāfaqāt)?',
    },
    options: [
      { id: 'a', text: { fr: 'La prière, la zakat, le jeûne, le pèlerinage, l\'attestation de foi', ar: 'الصلاة والزكاة والصيام والحج والشهادتان', en: 'Prayer, zakah, fasting, pilgrimage, the testimony of faith' } },
      { id: 'b', text: { fr: 'La justice, la liberté, l\'égalité, la paix, la richesse', ar: 'العدل والحرية والمساواة والسلام والثروة', en: 'Justice, freedom, equality, peace, wealth' } },
      { id: 'c', text: { fr: 'La préservation de la religion, de la vie, de la descendance, des biens et de la raison', ar: 'حفظ الدين والنفس والنسل والمال والعقل', en: 'The preservation of religion, life, lineage, wealth and reason' } },
      { id: 'd', text: { fr: 'Le Coran, la Sunna, le consensus, l\'analogie, la coutume', ar: 'القرآن والسنة والإجماع والقياس والعرف', en: 'The Qur\'an, the Sunna, consensus, analogy, custom' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ash-Shāṭibī : « Les nécessités sont au nombre de cinq : la préservation de la religion, de la vie, de la descendance, des biens et de la raison » (al-Muwāfaqāt). Il les place au premier des trois niveaux d\'intérêts, avant ceux de besoin (ḥājiyyāt) et de raffinement (taḥsīniyyāt).',
      ar: 'قال الشاطبي في الموافقات: ومجموع الضروريات خمسة، وهي: حفظ الدين، والنفس، والنسل، والمال، والعقل. وهي أولى مراتب المقاصد الثلاث، قبل الحاجيات والتحسينات.',
      en: 'Ash-Shāṭibī: "The necessities are five in all: the preservation of religion, life, lineage, wealth and reason" (al-Muwāfaqāt). He places them at the first of the three levels of interests, before needs (ḥājiyyāt) and refinements (taḥsīniyyāt).',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-006',
    },
    points: 20,
    tags: ['usul', 'maqasid', 'muwafaqat'],
  },
  {
    id: 'usul-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Selon al-Qarāfī (al-Furūq), dans quelle sorte de moyens entre « interdire la culture de la vigne de peur du vin » ?',
      ar: 'في أي قسم من أقسام الذرائع يدخل المنع من زراعة العنب خشية الخمر عند القرافي في الفروق؟',
      en: 'According to al-Qarāfī (al-Furūq), to which kind of means does "forbidding the growing of grapes for fear of wine" belong?',
    },
    options: [
      { id: 'a', text: { fr: 'Ceux que la communauté unanime ferme', ar: 'ما أجمعت الأمة على سده', en: 'Those the community unanimously blocks' } },
      { id: 'b', text: { fr: 'Ceux sur lesquels les savants divergent', ar: 'ما اختلف فيه العلماء', en: 'Those on which the scholars differ' } },
      { id: 'c', text: { fr: 'Ceux que seul Mālik ferme', ar: 'ما يسده مالك وحده', en: 'Those only Mālik blocks' } },
      { id: 'd', text: { fr: 'Ceux que la communauté unanime laisse ouverts : personne n\'a dit de l\'interdire', ar: 'ما أجمعت الأمة على عدم منعه، فإنه لم يقل به أحد', en: 'Those the community unanimously leaves open: no one has said to forbid it' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Al-Qarāfī range parmi les moyens que la communauté unanime laisse ouverts « l\'interdiction de cultiver la vigne de peur du vin, car personne ne l\'a dit », alors que creuser des puits sur les routes des musulmans est fermé à l\'unanimité ; la vente à terme rachetée moins cher comptant est discutée (al-Furūq). Il ajoute que la fermeture des moyens n\'est pas propre à Mālik : son principe fait l\'unanimité.',
      ar: 'قال القرافي في الفروق: وقسم أجمعت الأمة على عدم منعه وأنه ذريعة لا تسد ووسيلة لا تحسم، كالمنع من زراعة العنب خشية الخمر فإنه لم يقل به أحد؛ وأما حفر الآبار في طرق المسلمين فمما أجمعت الأمة على سده، وبيوع الآجال مما اختلف فيه. وقال: وأصل سدها مجمع عليه.',
      en: 'Al-Qarāfī places among the means the community unanimously leaves open "forbidding the growing of grapes for fear of wine, for no one has said it", while digging wells on the Muslims\' roads is unanimously blocked, and selling on credit then buying back for less in cash is disputed (al-Furūq). He adds that blocking the means is not peculiar to Mālik: its principle is agreed upon.',
    },
    reference: {
      courseSlug: 'usul-al-fiqh',
      lessonId: 'usul-008',
    },
    points: 20,
    tags: ['usul', 'dharai', 'qarafi'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizUsulFiqh: Quiz = {
  id: 'quiz-usul-fiqh',
  type: 'module',
  courseSlug: 'usul-al-fiqh',
  title: {
    fr: 'Quiz : Usul al-Fiqh (Fondements de la Jurisprudence)',
    ar: 'اختبار: أصول الفقه',
    en: 'Quiz: Usul al-Fiqh (Principles of Jurisprudence)',
  },
  description: {
    fr: 'Testez vos connaissances sur les preuves du fiqh, les statuts légaux, l\'ijtihād et les grandes maximes, d\'après le cours vérifié.',
    ar: 'اختبر معلوماتك في أدلة الفقه والأحكام الشرعية والاجتهاد والقواعد الكبرى، كما وردت في الدروس.',
    en: 'Test your knowledge of the proofs of fiqh, legal rulings, ijtihād and the major maxims, as taught in the course.',
  },
  instructions: {
    fr: 'Chaque question renvoie à une leçon du cours ; l\'explication donne la preuve.',
    ar: 'كل سؤال يحيل إلى درس من الدروس، ويذكر الشرح دليله.',
    en: 'Each question refers to a lesson of the course; the explanation gives the proof.',
  },
  questions,
  duration: 15,
  passingScore: 70,
  maxAttempts: 3,
  shuffleQuestions: true,
  shuffleOptions: false,
  showCorrectAnswer: true,
  showExplanation: 'after_submit',
  allowReview: true,
  createdAt: '2026-01-31',
  updatedAt: '2026-12-08',
};

export default quizUsulFiqh;
