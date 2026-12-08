/**
 * Quiz Histoire - Les Compagnons Illustres (As-Sahaba)
 *
 * Ce quiz porte sur les douze leçons du cours vérifié : Abū Bakr, 'Umar,
 * 'Uthmān, 'Alī, les dix promis au Paradis, Khadīja et 'Ā'isha, les opprimés,
 * Khālid, Ibn 'Abbās et Ibn 'Umar, les Anṣār, Fāṭima et Ahl al-Bayt,
 * l'héritage des Compagnons. Chaque explication renvoie au Coran ou à un
 * hadith authentique numéroté.
 *
 * Niveau : Débutant à Intermédiaire
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (5) ---
  {
    id: 'sahaba-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quand les gens disaient au Prophète ﷺ « Tu mens », qu\'a dit Abū Bakr, d\'après le Prophète ﷺ lui-même ?',
      ar: 'لما قال الناس للنبي ﷺ: "كذبت"، ماذا قال أبو بكر كما أخبر النبي ﷺ نفسه؟',
      en: 'When people said to the Prophet ﷺ "You are lying", what did Abū Bakr say, according to the Prophet ﷺ himself?',
    },
    options: [
      { id: 'a', text: { fr: '« Laisse-moi réfléchir »', ar: '"دعني أفكر"', en: '"Let me think"' } },
      { id: 'b', text: { fr: '« Il dit vrai »', ar: '« صَدَقَ »', en: '"He speaks the truth"' } },
      { id: 'c', text: { fr: '« Apporte-nous une preuve »', ar: '"ائتنا بآية"', en: '"Bring us a proof"' } },
      { id: 'd', text: { fr: '« Je suivrai mon peuple »', ar: '"أتبع قومي"', en: '"I will follow my people"' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le Prophète ﷺ dit : « Allah m\'a envoyé vers vous, et vous avez dit : Tu mens. Abū Bakr a dit : Il dit vrai. Et il m\'a soutenu de sa personne et de ses biens » (al-Bukhārī 3661).',
      ar: 'قال النبي ﷺ: « إِنَّ اللَّهَ بَعَثَنِي إِلَيْكُمْ فَقُلْتُمْ كَذَبْتَ. وَقَالَ أَبُو بَكْرٍ صَدَقَ. وَوَاسَانِي بِنَفْسِهِ وَمَالِهِ » (البخاري 3661).',
      en: 'The Prophet ﷺ said: "Allah sent me to you, and you said: You are lying. Abū Bakr said: He speaks the truth. And he supported me with his person and his wealth" (al-Bukhārī 3661).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['abu-bakr', 'foi'],
  },
  {
    id: 'sahaba-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que dit le Prophète ﷺ à \'Umar au sujet du diable ?',
      ar: 'ماذا قال النبي ﷺ لعمر عن الشيطان؟',
      en: 'What did the Prophet ﷺ say to \'Umar about the devil?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'il l\'attaquerait plus que les autres', ar: 'أنه يتسلط عليه أكثر من غيره', en: 'That it would attack him more than others' } },
      { id: 'b', text: { fr: 'Qu\'il ne le quittait jamais', ar: 'أنه لا يفارقه أبدا', en: 'That it never left him' } },
      { id: 'c', text: { fr: 'Qu\'il prenait un autre chemin que le sien', ar: 'أنه يسلك فجا غير فجه', en: 'That it took a path other than his' } },
      { id: 'd', text: { fr: 'Qu\'il fuyait seulement pendant la prière', ar: 'أنه يفر منه في الصلاة فقط', en: 'That it fled only during prayer' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Par Celui qui tient mon âme dans Sa main, jamais le diable ne t\'a rencontré sur un chemin sans prendre un autre chemin que le tien » (al-Bukhārī 3683).',
      ar: '« وَالَّذِي نَفْسِي بِيَدِهِ مَا لَقِيَكَ الشَّيْطَانُ سَالِكًا فَجًّا قَطُّ إِلاَّ سَلَكَ فَجًّا غَيْرَ فَجِّكَ » (البخاري 3683).',
      en: '"By the One in whose hand is my soul, the devil never meets you on a path without taking a path other than yours" (al-Bukhārī 3683).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-002',
    },
    points: 10,
    tags: ['umar'],
  },
  {
    id: 'sahaba-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quand le Prophète ﷺ revint de Ḥirā\' en disant « J\'ai eu peur pour moi-même », que lui répondit Khadīja ?',
      ar: 'لما رجع النبي ﷺ من حراء وقال: "لقد خشيت على نفسي"، بم أجابته خديجة؟',
      en: 'When the Prophet ﷺ came back from Ḥirā\' saying "I feared for myself", what did Khadīja answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Non, par Allah, Allah ne te couvrira jamais de honte »', ar: '« كَلاَّ وَاللَّهِ مَا يُخْزِيكَ اللَّهُ أَبَدًا »', en: '"No, by Allah, Allah will never disgrace you"' } },
      { id: 'b', text: { fr: '« Va voir un devin »', ar: '"اذهب إلى كاهن"', en: '"Go and see a soothsayer"' } },
      { id: 'c', text: { fr: '« Reste à la maison et n\'en parle à personne »', ar: '"الزم البيت ولا تخبر أحدا"', en: '"Stay at home and tell no one"' } },
      { id: 'd', text: { fr: '« Ce n\'était qu\'un rêve »', ar: '"ما هي إلا رؤيا"', en: '"It was only a dream"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Khadīja dit : « Non, par Allah, Allah ne te couvrira jamais de honte. Tu maintiens les liens de parenté, tu portes le fardeau du faible… » (al-Bukhārī 3).',
      ar: 'قالت خديجة: « كَلاَّ وَاللَّهِ مَا يُخْزِيكَ اللَّهُ أَبَدًا، إِنَّكَ لَتَصِلُ الرَّحِمَ، وَتَحْمِلُ الْكَلَّ » (البخاري 3).',
      en: 'Khadīja said: "No, by Allah, Allah will never disgrace you. You keep the ties of kinship, you bear the burden of the weak…" (al-Bukhārī 3).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-006',
    },
    points: 10,
    tags: ['khadija'],
  },
  {
    id: 'sahaba-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que répétait Bilāl pendant qu\'on le torturait à La Mecque ?',
      ar: 'ماذا كان بلال يردد وهو يُعذَّب بمكة؟',
      en: 'What did Bilāl keep repeating while he was being tortured in Mecca?',
    },
    options: [
      { id: 'a', text: { fr: '« Laissez-moi partir »', ar: '"دعوني أرحل"', en: '"Let me go"' } },
      { id: 'b', text: { fr: '« Je suis l\'esclave d\'Umayya »', ar: '"أنا عبد أمية"', en: '"I am the slave of Umayya"' } },
      { id: 'c', text: { fr: '« Patience, famille de Yāsir »', ar: '"صبرا آل ياسر"', en: '"Patience, family of Yāsir"' } },
      { id: 'd', text: { fr: '« Un ! Un ! »', ar: '« أَحَدٌ أَحَدٌ »', en: '"One! One!"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn Mas\'ūd raconte qu\'on livra Bilāl aux enfants, qui le promenaient dans les ravins de La Mecque, « et il disait : Un ! Un ! » (Ibn Mājah 150).',
      ar: 'روى ابن مسعود أنهم أعطوا بلالا الولدان يطوفون به في شعاب مكة « وَهُوَ يَقُولُ أَحَدٌ أَحَدٌ » (ابن ماجه 150).',
      en: 'Ibn Mas\'ūd recounts that Bilāl was handed over to the boys, who dragged him around the ravines of Mecca, "and he kept saying: One! One!" (Ibn Mājah 150).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-007',
    },
    points: 10,
    tags: ['bilal', 'epreuve'],
  },
  {
    id: 'sahaba-q005',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Vrai ou faux : le Prophète ﷺ a dit que seul un croyant aime les Anṣār, et seul un hypocrite les déteste.',
      ar: 'صواب أم خطأ: قال النبي ﷺ إن الأنصار لا يحبهم إلا مؤمن ولا يبغضهم إلا منافق.',
      en: 'True or false: the Prophet ﷺ said that none but a believer loves the Anṣār, and none but a hypocrite hates them.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai : « Les Anṣār : seul un croyant les aime, et seul un hypocrite les déteste » (al-Bukhārī 3783).',
      ar: 'صواب: « الأَنْصَارُ لاَ يُحِبُّهُمْ إِلاَّ مُؤْمِنٌ، وَلاَ يُبْغِضُهُمْ إِلاَّ مُنَافِقٌ » (البخاري 3783).',
      en: 'True: "The Anṣār: none but a believer loves them, and none but a hypocrite hates them" (al-Bukhārī 3783).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-010',
    },
    points: 10,
    tags: ['ansar'],
  },
  // --- Questions Moyennes (6) ---
  {
    id: 'sahaba-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Pourquoi le Prophète ﷺ s\'assit-il et arrangea-t-il ses vêtements quand \'Uthmān entra ?',
      ar: 'لماذا جلس النبي ﷺ وسوّى ثيابه حين دخل عثمان؟',
      en: 'Why did the Prophet ﷺ sit up and arrange his clothes when \'Uthmān came in?',
    },
    options: [
      { id: 'a', text: { fr: 'Parce que \'Uthmān était le plus âgé', ar: 'لأن عثمان كان أكبرهم سنا', en: 'Because \'Uthmān was the eldest' } },
      { id: 'b', text: { fr: 'Parce que les anges ont de la pudeur devant lui', ar: 'لأن الملائكة تستحي منه', en: 'Because the angels feel shy before him' } },
      { id: 'c', text: { fr: 'Parce qu\'il venait annoncer une expédition', ar: 'لأنه جاء يخبر بغزوة', en: 'Because he came to announce an expedition' } },
      { id: 'd', text: { fr: 'Parce que c\'était l\'heure de la prière', ar: 'لأنه كان وقت الصلاة', en: 'Because it was the time of prayer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ā\'isha s\'en étonna, et il dit : « Ne rougirais-je pas devant un homme devant qui les anges rougissent ? » (Muslim 2401).',
      ar: 'تعجبت عائشة فقال: « أَلاَ أَسْتَحِي مِنْ رَجُلٍ تَسْتَحِي مِنْهُ الْمَلاَئِكَةُ » (مسلم 2401).',
      en: '\'Ā\'isha was surprised, and he said: "Should I not feel shy before a man before whom the angels feel shy?" (Muslim 2401).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-003',
    },
    points: 15,
    tags: ['uthman', 'pudeur'],
  },
  {
    id: 'sahaba-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quand le Prophète ﷺ demanda à \'Alī d\'effacer les mots « Messager d\'Allah » du traité, que répondit-il ?',
      ar: 'لما قال النبي ﷺ لعلي: "امح رسول الله" من الكتاب، ماذا أجاب؟',
      en: 'When the Prophet ﷺ asked \'Alī to erase the words "Messenger of Allah" from the treaty, what did he answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Il l\'effaça aussitôt', ar: 'محاها في الحال', en: 'He erased it at once' } },
      { id: 'b', text: { fr: 'Il demanda l\'avis d\'Abū Bakr', ar: 'استشار أبا بكر', en: 'He asked Abū Bakr\'s opinion' } },
      { id: 'c', text: { fr: '« Non, par Allah, je ne t\'effacerai jamais »', ar: '« لاَ، وَاللَّهِ لاَ أَمْحُوكَ أَبَدًا »', en: '"No, by Allah, I will never erase you"' } },
      { id: 'd', text: { fr: 'Il déchira le traité', ar: 'مزّق الكتاب', en: 'He tore up the treaty' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Al-Barā\' raconte : il dit à \'Alī « Efface : le Messager d\'Allah », et il répondit : « Non, par Allah, je ne t\'effacerai jamais » ; le Prophète ﷺ écrivit alors lui-même (al-Bukhārī 2699).',
      ar: 'قال البراء: قال لعلي « امْحُ رَسُولُ اللَّهِ »، قال: « لاَ، وَاللَّهِ لاَ أَمْحُوكَ أَبَدًا »، فأخذ رسول الله ﷺ الكتاب فكتب (البخاري 2699).',
      en: 'Al-Barā\' recounts: he said to \'Alī "Erase: the Messenger of Allah", and he answered: "No, by Allah, I will never erase you"; the Prophet ﷺ then wrote himself (al-Bukhārī 2699).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-004',
    },
    points: 15,
    tags: ['ali'],
  },
  {
    id: 'sahaba-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'a vu Qays ibn Abī Ḥāzim sur la main de Ṭalḥa ?',
      ar: 'ماذا رأى قيس بن أبي حازم في يد طلحة؟',
      en: 'What did Qays ibn Abī Ḥāzim see of Ṭalḥa\'s hand?',
    },
    options: [
      { id: 'a', text: { fr: 'Elle était paralysée, depuis qu\'il avait protégé le Prophète ﷺ', ar: 'قد شلّت، وقد وقى بها النبي ﷺ', en: 'It was paralysed, since he had shielded the Prophet ﷺ with it' } },
      { id: 'b', text: { fr: 'Elle portait la bague du Prophète ﷺ', ar: 'كان فيها خاتم النبي ﷺ', en: 'It wore the Prophet\'s ﷺ ring' } },
      { id: 'c', text: { fr: 'Elle tenait l\'étendard de Badr', ar: 'كانت تحمل راية بدر', en: 'It held the banner of Badr' } },
      { id: 'd', text: { fr: 'Elle avait écrit le Coran', ar: 'كتبت القرآن', en: 'It had written the Quran' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« J\'ai vu la main de Ṭalḥa avec laquelle il protégea le Prophète ﷺ : elle était paralysée » (al-Bukhārī 3724).',
      ar: '« رَأَيْتُ يَدَ طَلْحَةَ الَّتِي وَقَى بِهَا النَّبِيَّ ﷺ قَدْ شَلَّتْ » (البخاري 3724).',
      en: '"I saw the hand of Ṭalḥa with which he shielded the Prophet ﷺ: it was paralysed" (al-Bukhārī 3724).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-005',
    },
    points: 15,
    tags: ['dix-promis', 'talha'],
  },
  {
    id: 'sahaba-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Qu\'a dit le Prophète ﷺ en apprenant ce que Khālid avait fait aux Banū Jadhīma ?',
      ar: 'ماذا قال النبي ﷺ لما بلغه ما صنع خالد ببني جذيمة؟',
      en: 'What did the Prophet ﷺ say on learning what Khālid had done to the Banū Jadhīma?',
    },
    options: [
      { id: 'a', text: { fr: '« Khālid a bien agi »', ar: '"أحسن خالد"', en: '"Khālid did well"' } },
      { id: 'b', text: { fr: '« Qu\'on retire l\'étendard à Khālid »', ar: '"انزعوا الراية من خالد"', en: '"Take the banner from Khālid"' } },
      { id: 'c', text: { fr: 'Il ne dit rien', ar: 'سكت', en: 'He said nothing' } },
      { id: 'd', text: { fr: '« Ô Allah, je Te désavoue de ce qu\'a fait Khālid »', ar: '« اللَّهُمَّ إِنِّي أَبْرَأُ إِلَيْكَ مِمَّا صَنَعَ خَالِدٌ »', en: '"O Allah, I disavow before You what Khālid has done"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Ibn \'Umar raconte : le Prophète ﷺ leva la main et dit : « Ô Allah, je Te désavoue de ce qu\'a fait Khālid », deux fois (al-Bukhārī 4339). Un grand Compagnon peut se tromper, et l\'erreur n\'est pas couverte.',
      ar: 'قال ابن عمر: فرفع النبي ﷺ يده فقال: « اللَّهُمَّ إِنِّي أَبْرَأُ إِلَيْكَ مِمَّا صَنَعَ خَالِدٌ » مرتين (البخاري 4339). قد يخطئ الصحابي الكبير، ولا يُستر الخطأ.',
      en: 'Ibn \'Umar recounts: the Prophet ﷺ raised his hand and said: "O Allah, I disavow before You what Khālid has done", twice (al-Bukhārī 4339). A great Companion can make mistakes, and the error is not covered up.',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-008',
    },
    points: 15,
    tags: ['khalid'],
  },
  {
    id: 'sahaba-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Combien de temps Ibn \'Abbās attendit-il avant d\'oser interroger \'Umar sur un verset ?',
      ar: 'كم مكث ابن عباس قبل أن يجرؤ على سؤال عمر عن آية؟',
      en: 'How long did Ibn \'Abbās wait before daring to ask \'Umar about a verse?',
    },
    options: [
      { id: 'a', text: { fr: 'Un jour', ar: 'يوما', en: 'A day' } },
      { id: 'b', text: { fr: 'Un mois', ar: 'شهرا', en: 'A month' } },
      { id: 'c', text: { fr: 'Un an', ar: 'سنة', en: 'A year' } },
      { id: 'd', text: { fr: 'Dix ans', ar: 'عشر سنين', en: 'Ten years' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Je suis resté un an à vouloir interroger \'Umar ibn al-Khaṭṭāb sur un verset, sans pouvoir le faire, tant je le respectais » ; \'Umar lui dit ensuite : « Si tu penses que j\'ai une science, interroge-moi » (al-Bukhārī 4913).',
      ar: '« مَكَثْتُ سَنَةً أُرِيدُ أَنْ أَسْأَلَ عُمَرَ بْنَ الْخَطَّابِ عَنْ آيَةٍ، فَمَا أَسْتَطِيعُ أَنْ أَسْأَلَهُ هَيْبَةً لَهُ »، ثم قال له عمر: « مَا ظَنَنْتَ أَنَّ عِنْدِي مِنْ عِلْمٍ فَاسْأَلْنِي » (البخاري 4913).',
      en: '"I spent a year wanting to ask \'Umar ibn al-Khaṭṭāb about a verse, without being able to, out of awe for him"; \'Umar then told him: "If you think I have some knowledge, ask me" (al-Bukhārī 4913).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-009',
    },
    points: 15,
    tags: ['ibn-abbas', 'savoir'],
  },
  {
    id: 'sahaba-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'D\'après Zayd ibn Arqam, qui sont les « gens de la maison » à qui l\'aumône est interdite ?',
      ar: 'من هم أهل البيت الذين حُرموا الصدقة كما قال زيد بن أرقم؟',
      en: 'According to Zayd ibn Arqam, who are the "people of the house" for whom charity is forbidden?',
    },
    options: [
      { id: 'a', text: { fr: 'Seulement Fāṭima et ses enfants', ar: 'فاطمة وأولادها فقط', en: 'Only Fāṭima and her children' } },
      { id: 'b', text: { fr: 'Les familles de \'Alī, de \'Aqīl, de Ja\'far et d\'al-\'Abbās', ar: 'آل علي وآل عقيل وآل جعفر وآل عباس', en: 'The families of \'Alī, \'Aqīl, Ja\'far and al-\'Abbās' } },
      { id: 'c', text: { fr: 'Tous les Qurayshites', ar: 'قريش كلها', en: 'All of Quraysh' } },
      { id: 'd', text: { fr: 'Les Anṣār', ar: 'الأنصار', en: 'The Anṣār' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Zayd dit : « Ses épouses font partie des gens de sa maison ; mais les gens de sa maison sont ceux à qui l\'aumône est interdite après lui » : la famille de \'Alī, de \'Aqīl, de Ja\'far et d\'al-\'Abbās (Muslim 2408).',
      ar: 'قال زيد: « نِسَاؤُهُ مِنْ أَهْلِ بَيْتِهِ وَلَكِنْ أَهْلُ بَيْتِهِ مَنْ حُرِمَ الصَّدَقَةَ بَعْدَهُ »، « هُمْ آلُ عَلِيٍّ وَآلُ عَقِيلٍ وَآلُ جَعْفَرٍ وَآلُ عَبَّاسٍ » (مسلم 2408).',
      en: 'Zayd said: "His wives are among the people of his house; but the people of his house are those for whom charity is forbidden after him": the family of \'Alī, \'Aqīl, Ja\'far and al-\'Abbās (Muslim 2408).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-011',
    },
    points: 15,
    tags: ['ahl-al-bayt'],
  },
  // --- Questions Difficiles (4) ---
  {
    id: 'sahaba-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Le jour de la mort du Prophète ﷺ, quelle parole d\'Abū Bakr ramena les gens au calme ?',
      ar: 'يوم موت النبي ﷺ، بأي كلمة أعاد أبو بكر الناس إلى السكينة؟',
      en: 'On the day the Prophet ﷺ died, which words of Abū Bakr brought the people back to calm?',
    },
    options: [
      { id: 'a', text: { fr: '« Il reviendra dans quarante jours »', ar: '"سيرجع بعد أربعين يوما"', en: '"He will return in forty days"' } },
      { id: 'b', text: { fr: '« Ne parlez plus de sa mort »', ar: '"لا تذكروا موته"', en: '"Do not speak of his death"' } },
      { id: 'c', text: { fr: '« Choisissons d\'abord un chef »', ar: '"اختاروا أميرا أولا"', en: '"Let us first choose a leader"' } },
      { id: 'd', text: { fr: '« Quiconque adorait Muḥammad, Muḥammad est mort ; et quiconque adore Allah, Allah est Vivant et ne meurt pas »', ar: '« مَنْ كَانَ يَعْبُدُ مُحَمَّدًا ﷺ فَإِنَّ مُحَمَّدًا قَدْ مَاتَ، وَمَنْ كَانَ يَعْبُدُ اللَّهَ فَإِنَّ اللَّهَ حَىٌّ لاَ يَمُوتُ »', en: '"Whoever worshipped Muḥammad, Muḥammad has died; and whoever worships Allah, Allah is Ever-Living and does not die"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Abū Bakr dit : « Quiconque adorait Muḥammad ﷺ, Muḥammad est mort ; et quiconque adore Allah, Allah est Vivant et ne meurt pas », puis il récita [Az-Zumar : 30] et [Al-Imran : 144] (al-Bukhārī 3668).',
      ar: 'قال أبو بكر: « مَنْ كَانَ يَعْبُدُ مُحَمَّدًا ﷺ فَإِنَّ مُحَمَّدًا قَدْ مَاتَ، وَمَنْ كَانَ يَعْبُدُ اللَّهَ فَإِنَّ اللَّهَ حَىٌّ لاَ يَمُوتُ »، ثم تلا [الزمر: 30] و[آل عمران: 144] (البخاري 3668).',
      en: 'Abū Bakr said: "Whoever worshipped Muḥammad ﷺ, Muḥammad has died; and whoever worships Allah, Allah is Ever-Living and does not die", then he recited [Az-Zumar : 30] and [Al-Imran : 144] (al-Bukhārī 3668).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-001',
    },
    points: 20,
    tags: ['abu-bakr', 'coran'],
  },
  {
    id: 'sahaba-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: '\'Umar, en colère contre \'Uyayna ibn Ḥiṣn, voulut le frapper. Qu\'est-ce qui l\'arrêta net ?',
      ar: 'غضب عمر على عيينة بن حصن حتى همّ به. فما الذي أوقفه في الحال؟',
      en: '\'Umar, angry with \'Uyayna ibn Ḥiṣn, wanted to strike him. What stopped him short?',
    },
    options: [
      { id: 'a', text: { fr: 'Un ordre d\'Abū Bakr', ar: 'أمر من أبي بكر', en: 'An order from Abū Bakr' } },
      { id: 'b', text: { fr: 'Un verset du Coran qu\'on lui récita', ar: 'آية من القرآن تُليت عليه', en: 'A verse of the Quran recited to him' } },
      { id: 'c', text: { fr: 'L\'appel à la prière', ar: 'الأذان', en: 'The call to prayer' } },
      { id: 'd', text: { fr: 'La fuite de \'Uyayna', ar: 'هرب عيينة', en: '\'Uyayna running away' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Al-Ḥurr ibn Qays lui récita : « Accepte ce qu\'on t\'offre de raisonnable, commande ce qui est convenable et éloigne-toi des ignorants » [Al-A\'raf : 199]. « Par Allah, \'Umar n\'alla pas au-delà… il s\'arrêtait net devant le Livre d\'Allah » (al-Bukhārī 4642).',
      ar: 'تلا عليه الحر بن قيس: ﴿ خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ ﴾ [الأعراف: 199]، « وَاللَّهِ مَا جَاوَزَهَا عُمَرُ حِينَ تَلاَهَا عَلَيْهِ، وَكَانَ وَقَّافًا عِنْدَ كِتَابِ اللَّهِ » (البخاري 4642).',
      en: 'Al-Ḥurr ibn Qays recited to him: "Take what is given freely, enjoin what is good, and turn away from the ignorant" [Al-A\'raf : 199]. "By Allah, \'Umar did not go beyond it… he would stop short at the Book of Allah" (al-Bukhārī 4642).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-002',
    },
    points: 20,
    tags: ['umar', 'coran'],
  },
  {
    id: 'sahaba-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'À Minā, le jour du sacrifice, quelle consigne le Prophète ﷺ donna-t-il à ceux qui l\'écoutaient ?',
      ar: 'بمنى يوم النحر، بماذا أوصى النبي ﷺ من كان يسمعه؟',
      en: 'At Minā, on the day of sacrifice, what instruction did the Prophet ﷺ give to those listening to him?',
    },
    options: [
      { id: 'a', text: { fr: 'Que celui qui est présent transmette à celui qui est absent', ar: 'أن يبلّغ الشاهد الغائب', en: 'That the one present convey to the one absent' } },
      { id: 'b', text: { fr: 'Ne rien écrire de ses paroles', ar: 'ألا يكتبوا شيئا من كلامه', en: 'To write down nothing of his words' } },
      { id: 'c', text: { fr: 'Garder ses paroles pour les seuls Compagnons', ar: 'أن يخصوا بكلامه الصحابة وحدهم', en: 'To keep his words for the Companions alone' } },
      { id: 'd', text: { fr: 'Ne transmettre qu\'après dix ans', ar: 'ألا يبلّغوا إلا بعد عشر سنين', en: 'To pass it on only after ten years' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Que celui qui est présent transmette à celui qui est absent : il se peut que celui qui est présent transmette à quelqu\'un qui comprendra mieux que lui » (al-Bukhārī 67).',
      ar: '« لِيُبَلِّغِ الشَّاهِدُ الْغَائِبَ، فَإِنَّ الشَّاهِدَ عَسَى أَنْ يُبَلِّغَ مَنْ هُوَ أَوْعَى لَهُ مِنْهُ » (البخاري 67).',
      en: '"Let the one who is present convey to the one who is absent: perhaps the one who is present will convey it to someone who will understand it better than he does" (al-Bukhārī 67).',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-012',
    },
    points: 20,
    tags: ['transmission'],
  },
  {
    id: 'sahaba-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Le Prophète ﷺ avait dit d\'al-Ḥasan : « Peut-être Allah réconciliera-t-Il par lui deux groupes de musulmans. » Comment cela se réalisa-t-il ?',
      ar: 'قال النبي ﷺ في الحسن: "ولعل الله أن يصلح به بين فئتين من المسلمين". فكيف تحقق ذلك؟',
      en: 'The Prophet ﷺ had said of al-Ḥasan: "Perhaps Allah will reconcile through him two groups of Muslims." How did this come true?',
    },
    options: [
      { id: 'a', text: { fr: 'Il battit l\'armée de Mu\'āwiya', ar: 'هزم جيش معاوية', en: 'He defeated Mu\'āwiya\'s army' } },
      { id: 'b', text: { fr: 'Il quitta l\'Irak pour l\'Égypte', ar: 'ترك العراق إلى مصر', en: 'He left Iraq for Egypt' } },
      { id: 'c', text: { fr: 'Il fit la paix avec Mu\'āwiya pour arrêter le sang', ar: 'صالح معاوية حقنا للدماء', en: 'He made peace with Mu\'āwiya to stop the bloodshed' } },
      { id: 'd', text: { fr: 'Il partagea le califat avec Mu\'āwiya', ar: 'قاسم معاوية الخلافة', en: 'He shared the caliphate with Mu\'āwiya' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Face à l\'armée de Mu\'āwiya, al-Ḥasan dit : « Cette communauté a fait couler son propre sang », reçut les garanties demandées, « et il fit la paix avec lui » (al-Bukhārī 2704) ; la prophétie est dans al-Bukhārī 3746.',
      ar: 'قال الحسن أمام جيش معاوية: « وَإِنَّ هَذِهِ الأُمَّةَ قَدْ عَاثَتْ فِي دِمَائِهَا »، ثم أخذ الضمانات « فَصَالَحَهُ » (البخاري 2704)، والبشارة في البخاري 3746.',
      en: 'Facing Mu\'āwiya\'s army, al-Ḥasan said: "This community has wallowed in its own blood", received the guarantees he asked for, "and he made peace with him" (al-Bukhārī 2704); the prophecy is in al-Bukhārī 3746.',
    },
    reference: {
      courseSlug: 'les-compagnons-illustres',
      lessonId: 'lesson-011',
    },
    points: 20,
    tags: ['al-hasan', 'paix'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizCompagnons: Quiz = {
  id: 'quiz-history-compagnons',
  type: 'module',
  courseSlug: 'les-compagnons-illustres',
  title: {
    fr: 'Quiz : Les Compagnons Illustres',
    ar: 'اختبار: الصحابة الكرام',
    en: 'Quiz: The Illustrious Companions',
  },
  description: {
    fr: 'Testez vos connaissances sur les Compagnons du Prophète ﷺ, d\'après le Coran et les hadiths authentiques.',
    ar: 'اختبر معلوماتك عن صحابة النبي ﷺ من خلال القرآن والأحاديث الصحيحة.',
    en: 'Test your knowledge of the Prophet\'s ﷺ Companions, from the Quran and the authentic hadiths.',
  },
  instructions: {
    fr: 'Chaque explication cite le Coran ou un hadith authentique, avec son numéro.',
    ar: 'كل شرح يستشهد بالقرآن أو بحديث صحيح مع رقمه.',
    en: 'Each explanation quotes the Quran or an authentic hadith, with its number.',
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
  updatedAt: '2026-12-08',
};

export default quizCompagnons;
