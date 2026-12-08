/**
 * Quiz Aqeedah Avancée
 *
 * Réécrit le 8 décembre 2026 sur le cours aqeedah-avancee vérifié (12 leçons,
 * fr/ar/en alignés). L'ancien quiz renvoyait à des leçons qui n'existent pas
 * (« 001-sifat », « 004-sahaba », « 006-firaq »…) et portait sur des sujets
 * absents du cours (ash'arites et atharites, mutashābihāt, kasb, conditions de
 * la shahāda). Mêmes identifiants, niveaux et points ; chaque explication cite
 * sa preuve : Coran, hadith numéroté du corpus, ou ouvrage nommé (Madārij
 * as-Sālikīn, Nawāqiḍ al-Islām, Qā'ida Jalīla, al-'Aqīda al-Wāsiṭiyya, Siyar).
 *
 * Niveau : Avancé
 * Questions : 15
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  {
    id: 'aqeedah-adv-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Que dit le Prophète ﷺ de celui qui dit à son frère : « Ô mécréant ! » ?',
      ar: 'ماذا قال النبي ﷺ فيمن قال لأخيه: يا كافر؟',
      en: 'What did the Prophet ﷺ say about someone who says to his brother: "O disbeliever!"?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien : c\'est une parole sans conséquence', ar: 'لا شيء، فهي كلمة لا أثر لها', en: 'Nothing: it is a word without consequence' } },
      { id: 'b', text: { fr: 'Il reçoit une récompense pour sa franchise', ar: 'يؤجر على صراحته', en: 'He is rewarded for his frankness' } },
      { id: 'c', text: { fr: 'Cette parole retombe sur l\'un des deux', ar: 'فقد باء بها أحدهما', en: 'This word returns upon one of the two' } },
      { id: 'd', text: { fr: 'Son frère sort aussitôt de l\'Islam', ar: 'يخرج أخوه من الإسلام فورًا', en: 'His brother immediately leaves Islam' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Quiconque dit à son frère : "Ô mécréant !", cette parole retombe sur l\'un des deux » (al-Bukhārī 6104, Muslim 60). La leçon en fait l\'avertissement qui ouvre l\'étude des annulateurs : le takfir injuste revient sur son auteur.',
      ar: 'قال ﷺ: « أَيُّمَا رَجُلٍ قَالَ لأَخِيهِ يَا كَافِرُ فَقَدْ بَاءَ بِهَا أَحَدُهُمَا » (البخاري 6104، مسلم 60). وجعله الدرس تحذيرًا في أول باب النواقض: التكفير بغير حق يرجع على صاحبه.',
      en: '"Whoever says to his brother: \'O disbeliever!\', this word returns upon one of the two" (al-Bukhārī 6104, Muslim 60). The lesson makes it the warning that opens the study of the nullifiers: unjust takfir returns upon the one who utters it.',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-001',
    },
    points: 10,
    tags: ['aqeedah', 'takfir', 'nawaqid'],
  },
  {
    id: 'aqeedah-adv-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Qu\'arrive-t-il à celui qui va voir un devin et l\'interroge sur quelque chose, même sans le croire ?',
      ar: 'ما حكم من أتى عرّافًا فسأله عن شيء ولو لم يصدقه؟',
      en: 'What happens to someone who goes to a soothsayer and asks him about something, even without believing him?',
    },
    options: [
      { id: 'a', text: { fr: 'Sa prière n\'est pas acceptée pendant quarante nuits', ar: 'لا تُقبل له صلاة أربعين ليلة', en: 'His prayer is not accepted for forty nights' } },
      { id: 'b', text: { fr: 'Rien, si c\'est par curiosité', ar: 'لا شيء إن كان فضولًا', en: 'Nothing, if it is out of curiosity' } },
      { id: 'c', text: { fr: 'Il obtient la connaissance de l\'invisible', ar: 'يعلم الغيب', en: 'He gains knowledge of the unseen' } },
      { id: 'd', text: { fr: 'Il doit seulement jeûner un jour', ar: 'يصوم يومًا فقط', en: 'He only has to fast one day' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Quiconque va voir un devin et l\'interroge sur quelque chose, sa prière n\'est pas acceptée pendant quarante nuits » (Muslim 2230). Le hadith vise celui qui interroge, même sans y croire. Le devin mêle à une parole dérobée par le djinn cent mensonges (al-Bukhārī 5762), et l\'invisible n\'appartient qu\'à Allah (An-Naml 65).',
      ar: 'قال ﷺ: « مَنْ أَتَى عَرَّافًا فَسَأَلَهُ عَنْ شَىْءٍ لَمْ تُقْبَلْ لَهُ صَلاَةٌ أَرْبَعِينَ لَيْلَةً » (مسلم 2230)، والحديث فيمن سأل ولو لم يصدّق. والكاهن يخلط بالكلمة التي يخطفها الجني مائة كذبة (البخاري 5762)، ولا يعلم الغيب إلا الله (النمل: 65).',
      en: '"Whoever goes to a soothsayer and asks him about something, his prayer is not accepted for forty nights" (Muslim 2230). The hadith concerns the one who asks, even without believing. The soothsayer mixes a hundred lies with a word stolen by the jinn (al-Bukhārī 5762), and the unseen belongs to Allah alone (An-Naml 65).',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-004',
    },
    points: 10,
    tags: ['aqeedah', 'voyance', 'gheyb'],
  },
  {
    id: 'aqeedah-adv-q003',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Comment al-Bukhārī définit-il la foi en ouvrant le livre de la foi de son Ṣaḥīḥ ?',
      ar: 'كيف عرّف البخاري الإيمان في أول كتاب الإيمان من صحيحه؟',
      en: 'How does al-Bukhārī define faith at the opening of the book of faith in his Ṣaḥīḥ?',
    },
    options: [
      { id: 'a', text: { fr: 'Une croyance du cœur seulement, qui ne varie pas', ar: 'اعتقاد القلب فقط ولا يتفاوت', en: 'A belief of the heart only, which does not vary' } },
      { id: 'b', text: { fr: 'Une parole de la langue seulement', ar: 'قول اللسان فقط', en: 'A statement of the tongue only' } },
      { id: 'c', text: { fr: 'Une affaire d\'appartenance à une famille musulmane', ar: 'الانتساب إلى أسرة مسلمة', en: 'A matter of belonging to a Muslim family' } },
      { id: 'd', text: { fr: 'Elle est parole et acte, elle augmente et diminue', ar: 'هو قول وفعل، ويزيد وينقص', en: 'It is word and deed, it increases and decreases' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Al-Bukhārī ouvre le livre de la foi en disant qu\'elle est parole et acte, qu\'elle augmente et diminue. Le Coran le dit : « Et quand Ses versets leur sont récités, cela fait augmenter leur foi » (Al-Anfāl 2), et la foi a soixante et quelques branches (al-Bukhārī 9, Muslim 35).',
      ar: 'افتتح البخاري كتاب الإيمان بأنه قول وفعل، يزيد وينقص. وفي القرآن: ﴿ وَإِذَا تُلِيَتْ عَلَيْهِمْ آيَاتُهُ زَادَتْهُمْ إِيمَانًا ﴾ (الأنفال: 2)، والإيمان بضع وستون شعبة (البخاري 9، مسلم 35).',
      en: 'Al-Bukhārī opens the book of faith by saying that it is word and deed, that it increases and decreases. The Qur\'an says: "when His verses are recited to them, it increases them in faith" (Al-Anfal 2), and faith has sixty-some branches (al-Bukhārī 9, Muslim 35).',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-006',
    },
    points: 10,
    tags: ['aqeedah', 'iman', 'bukhari'],
  },
  {
    id: 'aqeedah-adv-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Pour avoir refusé de dire quoi l\'imam Aḥmad fut-il emprisonné et frappé lors de l\'Épreuve (al-Miḥna) ?',
      ar: 'لماذا سُجن الإمام أحمد وضُرب في المحنة؟',
      en: 'For refusing to say what was Imam Aḥmad imprisoned and beaten during the Trial (al-Miḥnah)?',
    },
    options: [
      { id: 'a', text: { fr: 'Que la prière du vendredi n\'est pas obligatoire', ar: 'أن الجمعة غير واجبة', en: 'That the Friday prayer is not obligatory' } },
      { id: 'b', text: { fr: 'Que le Coran est créé', ar: 'أن القرآن مخلوق', en: 'That the Qur\'an is created' } },
      { id: 'c', text: { fr: 'Que le calife est infaillible', ar: 'أن الخليفة معصوم', en: 'That the caliph is infallible' } },
      { id: 'd', text: { fr: 'Que les hadiths ne sont pas une preuve', ar: 'أن الحديث ليس حجة', en: 'That hadiths are not a proof' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Il fut emprisonné et frappé pour avoir refusé de dire que le Coran est créé (adh-Dhahabī, Siyar A\'lām an-Nubalā\'). Dans Uṣūl as-Sunna, il dit : « Le Coran est la parole d\'Allah, et il n\'est pas créé », comme at-Ṭaḥāwī selon la doctrine d\'Abū Ḥanīfa et de ses deux disciples (al-\'Aqīda aṭ-Ṭaḥāwiyya).',
      ar: 'سُجن وضُرب لامتناعه عن القول بخلق القرآن (الذهبي، سير أعلام النبلاء). وقال في أصول السنة: والقرآن كلام الله وليس بمخلوق، كما قرره الطحاوي على مذهب أبي حنيفة وصاحبيه (العقيدة الطحاوية).',
      en: 'He was imprisoned and beaten for refusing to say that the Qur\'an is created (adh-Dhahabī, Siyar A\'lām an-Nubalā\'). In Uṣūl as-Sunnah he says: "The Qur\'an is the speech of Allah, and it is not created", as aṭ-Ṭaḥāwī states according to the doctrine of Abū Ḥanīfah and his two disciples (al-\'Aqīdah aṭ-Ṭaḥāwiyyah).',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-011',
    },
    points: 10,
    tags: ['aqeedah', 'imams', 'mihna'],
  },
  {
    id: 'aqeedah-adv-q005',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quelle formule le Prophète ﷺ a-t-il enseignée à la place de « Ce qu\'Allah veut et ce que veut untel » ?',
      ar: 'ما الصيغة التي علّمها النبي ﷺ بدل: ما شاء الله وشاء فلان؟',
      en: 'Which formula did the Prophet ﷺ teach instead of "What Allah wills and what so-and-so wills"?',
    },
    options: [
      { id: 'a', text: { fr: '« Ce que veut untel, puis ce qu\'Allah veut »', ar: 'ما شاء فلان ثم ما شاء الله', en: '"What so-and-so wills, then what Allah wills"' } },
      { id: 'b', text: { fr: '« Ce que veut untel seulement »', ar: 'ما شاء فلان فقط', en: '"What so-and-so wills only"' } },
      { id: 'c', text: { fr: '« Ce qu\'Allah veut, puis ce que veut untel »', ar: 'ما شاء الله ثم شاء فلان', en: '"What Allah wills, then what so-and-so wills"' } },
      { id: 'd', text: { fr: 'Aucune : il interdit d\'en parler', ar: 'لا شيء، نهى عن ذلك كله', en: 'None: he forbade speaking of it at all' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Ne dites pas : "Ce qu\'Allah veut et ce que veut untel", mais dites : "Ce qu\'Allah veut, puis ce que veut untel" » (Abū Dāwūd 4980). La leçon le range parmi les formes du shirk mineur, avec l\'ostentation, le serment par autre qu\'Allah et le présage.',
      ar: 'قال ﷺ: « لاَ تَقُولُوا مَا شَاءَ اللَّهُ وَشَاءَ فُلاَنٌ وَلَكِنْ قُولُوا مَا شَاءَ اللَّهُ ثُمَّ شَاءَ فُلاَنٌ » (أبو داود 4980). وعدّه الدرس من صور الشرك الأصغر مع الرياء والحلف بغير الله والطيرة.',
      en: '"Do not say: \'What Allah wills and what so-and-so wills\', but say: \'What Allah wills, then what so-and-so wills\'" (Abū Dāwūd 4980). The lesson lists it among the forms of minor shirk, with showing off, swearing by other than Allah and taking omens.',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-002',
    },
    points: 10,
    tags: ['aqeedah', 'shirk-asghar', 'paroles'],
  },
  {
    id: 'aqeedah-adv-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Selon Ibn al-Qayyim (Madārij as-Sālikīn), qu\'est-ce qui distingue la mécréance majeure de la mécréance mineure ?',
      ar: 'ما الفرق بين الكفر الأكبر والكفر الأصغر عند ابن القيم في مدارج السالكين؟',
      en: 'According to Ibn al-Qayyim (Madārij as-Sālikīn), what distinguishes major disbelief from minor disbelief?',
    },
    options: [
      { id: 'a', text: { fr: 'Il n\'y a aucune différence', ar: 'لا فرق بينهما', en: 'There is no difference' } },
      { id: 'b', text: { fr: 'La majeure entraîne l\'éternité en Enfer ; la mineure expose à la menace, sans l\'éternité', ar: 'الأكبر يوجب الخلود في النار، والأصغر يوجب استحقاق الوعيد دون الخلود', en: 'Major disbelief entails eternity in Hell; minor disbelief exposes one to the threat, without eternity' } },
      { id: 'c', text: { fr: 'La mineure est permise', ar: 'الأصغر جائز', en: 'Minor disbelief is permitted' } },
      { id: 'd', text: { fr: 'La majeure ne concerne que les non-musulmans de naissance', ar: 'الأكبر خاص بمن وُلد غير مسلم', en: 'Major disbelief only concerns those born non-Muslim' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn al-Qayyim : la mécréance majeure entraîne l\'éternité en Enfer, la mineure expose à la menace sans l\'éternité (Madārij as-Sālikīn). Exemple de mécréance mineure : « Insulter le musulman est une perversion, et le combattre est une mécréance » (al-Bukhārī 48, Muslim 64) ; pourtant deux groupes de croyants qui se combattent restent appelés croyants (Al-Ḥujurāt 9).',
      ar: 'قال ابن القيم: الكفر الأكبر يوجب الخلود في النار، والأصغر يوجب استحقاق الوعيد دون الخلود (مدارج السالكين). ومن الأصغر: سباب المسلم فسوق وقتاله كفر (البخاري 48، مسلم 64)، ومع ذلك سمّى الله الطائفتين المقتتلتين مؤمنين (الحجرات: 9).',
      en: 'Ibn al-Qayyim: major disbelief entails eternity in Hell, minor disbelief exposes one to the threat without eternity (Madārij as-Sālikīn). An example of minor disbelief: "Insulting a Muslim is wickedness, and fighting him is disbelief" (al-Bukhārī 48, Muslim 64); yet two groups of believers who fight each other are still called believers (Al-Hujurat 9).',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-001',
    },
    points: 15,
    tags: ['aqeedah', 'kufr', 'ibn-al-qayyim'],
  },
  {
    id: 'aqeedah-adv-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'L\'homme qui doutait qu\'Allah puisse le ressusciter, et demanda qu\'on brûle son corps, fut pardonné. Que montre ce hadith pour le takfir ?',
      ar: 'غفر الله للرجل الذي شكّ في قدرة الله على بعثه وأوصى بإحراق جسده. علامَ يدل هذا الحديث في باب التكفير؟',
      en: 'The man who doubted that Allah could resurrect him, and asked for his body to be burned, was forgiven. What does this hadith show about takfir?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'il faut distinguer le jugement sur l\'acte du jugement sur la personne : l\'ignorance peut empêcher de déclarer mécréant celui qui a dit une parole de mécréance', ar: 'التفريق بين الحكم على الفعل والحكم على المعيّن، فالجهل قد يمنع تكفير من قال كلمة الكفر', en: 'That the ruling on the act must be distinguished from the ruling on the person: ignorance may prevent declaring a disbeliever someone who said a word of disbelief' } },
      { id: 'b', text: { fr: 'Que le doute sur la résurrection n\'a aucune importance', ar: 'أن الشك في البعث لا يضر', en: 'That doubting the resurrection does not matter' } },
      { id: 'c', text: { fr: 'Que tout pécheur est pardonné sans condition', ar: 'أن كل عاصٍ مغفور له بلا شرط', en: 'That every sinner is forgiven unconditionally' } },
      { id: 'd', text: { fr: 'Que brûler les morts est recommandé', ar: 'أن إحراق الموتى مستحب', en: 'That burning the dead is recommended' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'La leçon sur les règles du takfir distingue l\'acte et la personne : « celui qui fait ceci a mécru » porte sur l\'acte, mais pour une personne précise, les empêchements doivent être écartés. L\'homme qui dit « si mon Seigneur me reprend, Il me châtiera » a dit une parole de mécréance, et Allah lui a pardonné (al-Bukhārī 3481) ; et : « Et Nous n\'avons jamais puni [un peuple] avant de [lui] avoir envoyé un Messager » [Al-Isra\' : 15].',
      ar: 'فرّق درس ضوابط التكفير بين الفعل والمعيّن: فقول النصوص "من فعل كذا فقد كفر" حكم على الفعل، أما المعيّن فلا بد من انتفاء الموانع. والرجل الذي قال: « لَئِنْ قَدَرَ عَلَىَّ رَبِّي لَيُعَذِّبَنِّي » قال كلمة كفر فغفر الله له (البخاري 3481)، وقال تعالى: ﴿ وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا ﴾ [الإسراء: 15].',
      en: 'The lesson on the rules of takfir distinguishes the act and the person: "whoever does this has disbelieved" concerns the act, but for a specific person the impediments must be ruled out. The man who said "if my Lord gets hold of me, He will punish me" said a word of disbelief, and Allah forgave him (al-Bukhārī 3481); and: "And never would We punish until We sent a messenger" [Al-Isra\' : 15].',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-007',
    },
    points: 15,
    tags: ['aqeedah', 'takfir', 'personne'],
  },
  {
    id: 'aqeedah-adv-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Asmā\' bint Abī Bakr demanda au Prophète ﷺ si elle devait garder le lien avec sa mère, restée polythéiste, venue lui rendre visite. Que répondit-il ?',
      ar: 'سألت أسماء بنت أبي بكر النبي ﷺ: أتصل أمها المشركة التي قدمت عليها؟ فبمَ أجاب؟',
      en: 'Asmā\' bint Abī Bakr asked the Prophet ﷺ whether she should keep ties with her mother, still a polytheist, who had come to visit her. What did he answer?',
    },
    options: [
      { id: 'a', text: { fr: '« Non, romps avec elle »', ar: 'لا، اقطعيها', en: '"No, cut off ties with her"' } },
      { id: 'b', text: { fr: '« Reçois-la seulement si elle se convertit »', ar: 'صليها إن أسلمت فقط', en: '"Receive her only if she converts"' } },
      { id: 'c', text: { fr: 'Il ne répondit pas', ar: 'لم يُجب', en: 'He did not answer' } },
      { id: 'd', text: { fr: '« Oui, garde le lien avec ta mère »', ar: 'نعم صلي أمك', en: '"Yes, keep ties with your mother"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Oui, garde le lien avec ta mère » (al-Bukhārī 2620). Le désaveu des mécréants n\'empêche ni les liens de parenté, ni la justice (Al-Mā\'ida 8), ni la bienfaisance envers ceux qui ne combattent pas les musulmans (Al-Mumtaḥana 8), ni le commerce : le Prophète ﷺ acheta de la nourriture à un Juif (al-Bukhārī 2068).',
      ar: 'قال ﷺ: « نَعَمْ صِلِي أُمَّكِ » (البخاري 2620). فالبراءة من الكفار لا تمنع صلة الرحم، ولا العدل (المائدة: 8)، ولا البر بمن لم يقاتل المسلمين (الممتحنة: 8)، ولا البيع والشراء، فقد اشترى النبي ﷺ طعامًا من يهودي (البخاري 2068).',
      en: '"Yes, keep ties with your mother" (al-Bukhārī 2620). Disavowal of the disbelievers does not prevent family ties, nor justice (Al-Ma\'idah 8), nor kindness towards those who do not fight the Muslims (Al-Mumtahanah 8), nor trade: the Prophet ﷺ bought food from a Jew (al-Bukhārī 2068).',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-005',
    },
    points: 15,
    tags: ['aqeedah', 'wala-bara', 'parente'],
  },
  {
    id: 'aqeedah-adv-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Ḥanẓala craignait d\'être hypocrite, car il oubliait chez lui ce qu\'il ressentait auprès du Prophète ﷺ. Que lui répondit le Prophète ﷺ ?',
      ar: 'خشي حنظلة النفاق لأنه ينسى في بيته ما يجده عند النبي ﷺ. فبمَ أجابه النبي ﷺ؟',
      en: 'Ḥanẓalah feared he was a hypocrite, because at home he forgot what he felt in the Prophet\'s ﷺ presence. What did the Prophet ﷺ answer him?',
    },
    options: [
      { id: 'a', text: { fr: '« Tu es en effet un hypocrite »', ar: 'أنت منافق حقًّا', en: '"You are indeed a hypocrite"' } },
      { id: 'b', text: { fr: '« Quitte ta famille et reste à la mosquée »', ar: 'اترك أهلك والزم المسجد', en: '"Leave your family and stay at the mosque"' } },
      { id: 'c', text: { fr: '« Si vous restiez dans cet état, les anges vous serreraient la main ; mais, ô Ḥanẓala, une heure et une heure »', ar: 'لو تدومون على ما تكونون عندي لصافحتكم الملائكة، ولكن يا حنظلة ساعة وساعة', en: '"If you remained in that state, the angels would shake your hands; but, O Ḥanẓalah, an hour and an hour"' } },
      { id: 'd', text: { fr: '« Ce que tu ressens n\'a aucune importance »', ar: 'ما تجده لا قيمة له', en: '"What you feel does not matter"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Par Celui qui tient mon âme dans Sa main, si vous restiez dans l\'état où vous êtes auprès de moi et dans le rappel, les anges vous serreraient la main sur vos lits et sur vos chemins. Mais ô Ḥanẓala : une heure et une heure » (Muslim 2750). La foi monte et descend ; l\'œuvre la plus aimée d\'Allah est la plus régulière, même si elle est peu (al-Bukhārī 6465, Muslim 783).',
      ar: 'قال ﷺ: والذي نفسي بيده لو تدومون على ما تكونون عندي وفي الذكر لصافحتكم الملائكة « عَلَى فُرُشِكُمْ وَفِي طُرُقِكُمْ وَلَكِنْ يَا حَنْظَلَةُ سَاعَةً وَسَاعَةً » (مسلم 2750). فالإيمان يزيد وينقص، وأحب الأعمال إلى الله أدومها وإن قلّ (البخاري 6465، مسلم 783).',
      en: '"By Him in whose hand is my soul, if you remained in the state you are in with me and in remembrance, the angels would shake your hands on your beds and on your roads. But, O Ḥanẓalah: an hour and an hour" (Muslim 2750). Faith rises and falls; the deed most beloved to Allah is the most regular, even if small (al-Bukhārī 6465, Muslim 783).',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-006',
    },
    points: 15,
    tags: ['aqeedah', 'iman', 'hanzala'],
  },
  {
    id: 'aqeedah-adv-q010',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Trois hommes voulurent, l\'un prier toute la nuit, l\'autre jeûner toute l\'année, le troisième ne jamais se marier. Que leur dit le Prophète ﷺ ?',
      ar: 'أراد ثلاثة رهط أن يقوم أحدهم الليل أبدًا، ويصوم الآخر الدهر، ويعتزل الثالث النساء. فماذا قال لهم النبي ﷺ؟',
      en: 'Three men wanted, one to pray all night, another to fast all year, the third never to marry. What did the Prophet ﷺ tell them?',
    },
    options: [
      { id: 'a', text: { fr: '« Je jeûne et je romps le jeûne, je prie et je dors, et j\'épouse les femmes : quiconque se détourne de ma Sunna n\'est pas des miens »', ar: 'لكني أصوم وأفطر، وأصلي وأرقد، وأتزوج النساء، فمن رغب عن سنتي فليس مني', en: '"I fast and I break my fast, I pray and I sleep, and I marry women: whoever turns away from my Sunnah is not of me"' } },
      { id: 'b', text: { fr: '« Excellente intention, faites-le »', ar: 'نعم النية فافعلوا', en: '"Excellent intention, do it"' } },
      { id: 'c', text: { fr: '« Seul le premier a raison »', ar: 'الأول وحده مصيب', en: '"Only the first one is right"' } },
      { id: 'd', text: { fr: 'Il ne leur dit rien', ar: 'لم يقل لهم شيئًا', en: 'He said nothing to them' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Par Allah, je suis celui d\'entre vous qui craint le plus Allah, mais je jeûne et je romps le jeûne, je prie et je dors, et j\'épouse les femmes. Quiconque se détourne de ma Sunna n\'est pas des miens » (al-Bukhārī 5063). La leçon en tire que la bonne intention ne valide pas l\'acte s\'il n\'est pas conforme à la guidée du Prophète ﷺ.',
      ar: 'قال ﷺ: أما والله إني لأخشاكم لله وأتقاكم له، « لَكِنِّي أَصُومُ وَأُفْطِرُ، وَأُصَلِّي وَأَرْقُدُ وَأَتَزَوَّجُ النِّسَاءَ، فَمَنْ رَغِبَ عَنْ سُنَّتِي فَلَيْسَ مِنِّي » (البخاري 5063). فحسن النية لا يصحّح العمل إذا خالف هدي النبي ﷺ.',
      en: '"By Allah, I am the one of you who fears Allah the most, but I fast and I break my fast, I pray and I sleep, and I marry women. Whoever turns away from my Sunnah is not of me" (al-Bukhārī 5063). The lesson concludes that a good intention does not validate an act that does not conform to the Prophet\'s ﷺ guidance.',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-008',
    },
    points: 15,
    tags: ['aqeedah', 'bidah', 'sunna'],
  },
  {
    id: 'aqeedah-adv-q011',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Un homme qui dément la religion obtient des faveurs extraordinaires. Est-ce une karāma ?',
      ar: 'رجل يكذّب بالدين ويُعطى خوارق. هل هي كرامة؟',
      en: 'A man who denies the religion receives extraordinary favours. Is that a karāmah?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, tout prodige est une karāma', ar: 'نعم، كل خارق كرامة', en: 'Yes, every wonder is a karāmah' } },
      { id: 'b', text: { fr: 'Non : Allah peut mener graduellement ceux qui démentent vers leur perte ; la mesure est la conformité au Coran et à la Sunna', ar: 'لا، فالله يستدرج المكذبين من حيث لا يعلمون، والميزان موافقة الكتاب والسنة', en: 'No: Allah may lead those who deny progressively to destruction; the measure is conformity to the Qur\'an and the Sunnah' } },
      { id: 'c', text: { fr: 'Oui, si le prodige est filmé', ar: 'نعم إذا صُوّر الخارق', en: 'Yes, if the wonder is filmed' } },
      { id: 'd', text: { fr: 'Cela prouve qu\'il est un allié d\'Allah', ar: 'هذا دليل على أنه ولي لله', en: 'It proves he is an ally of Allah' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Ceux qui traitent de mensonges Nos enseignements, Nous allons les conduire graduellement vers leur perte par des voies qu\'ils ignorent » [Al-A\'raf : 182]. La karāma est ce qu\'Allah fait advenir d\'extraordinaire par la main de Ses alliés (Ibn Taymiyya, al-\'Aqīda al-Wāsiṭiyya), et l\'allié d\'Allah est celui qui croit et Le craint (Yūnus 63).',
      ar: 'قال تعالى: ﴿ وَالَّذِينَ كَذَّبُوا بِآيَاتِنَا سَنَسْتَدْرِجُهُمْ مِنْ حَيْثُ لَا يَعْلَمُونَ ﴾ [الأعراف: 182]. والكرامة ما يُجريه الله من خارق على أيدي أوليائه (ابن تيمية، العقيدة الواسطية)، والولي هو المؤمن التقي (يونس: 63).',
      en: '"But those who deny Our signs - We will progressively lead them [to destruction] from where they do not know" [Al-A\'raf : 182]. A karāmah is what Allah brings about of the extraordinary at the hands of His allies (Ibn Taymiyyah, al-\'Aqīdah al-Wāsiṭiyyah), and Allah\'s ally is the one who believes and fears Him (Yunus 63).',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-010',
    },
    points: 15,
    tags: ['aqeedah', 'karamat', 'istidraj'],
  },
  {
    id: 'aqeedah-adv-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Lequel de ces actes l\'épître Nawāqiḍ al-Islām compte-t-elle parmi les annulateurs de l\'Islam ?',
      ar: 'أي هذه الأفعال عدّته رسالة نواقض الإسلام من النواقض؟',
      en: 'Which of these acts does the epistle Nawāqiḍ al-Islām count among the nullifiers of Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'Commettre un grand péché comme le vol', ar: 'ارتكاب كبيرة كالسرقة', en: 'Committing a major sin such as theft' } },
      { id: 'b', text: { fr: 'Se moquer de quelque chose de la religion du Messager ﷺ, de sa récompense ou de son châtiment', ar: 'الاستهزاء بشيء من دين الرسول ﷺ أو ثوابه أو عقابه', en: 'Mocking anything of the Messenger\'s ﷺ religion, its reward or its punishment' } },
      { id: 'c', text: { fr: 'Se tromper dans un effort d\'interprétation', ar: 'الخطأ في الاجتهاد', en: 'Erring in an effort of interpretation' } },
      { id: 'd', text: { fr: 'Oublier une prière', ar: 'نسيان صلاة', en: 'Forgetting a prayer' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'C\'est le sixième annulateur de l\'épître de Muhammad ibn \'Abd al-Wahhāb, avec le verset : « Ne vous excusez pas : vous avez bel et bien rejeté la foi après avoir cru » [At-Tawbah : 66]. En revanche, le grand péché ne fait pas sortir de l\'Islam (al-Bukhārī 1237), celui qui se trompe dans son effort a une récompense (al-Bukhārī 7352), et l\'oubli est pardonné (Muslim 126). Pour une personne précise, les empêchements du takfir restent à examiner (leçon 7).',
      ar: 'هو الناقض السادس في رسالة محمد بن عبد الوهاب، ودليله: ﴿ لَا تَعْتَذِرُوا قَدْ كَفَرْتُمْ بَعْدَ إِيمَانِكُمْ ﴾ [التوبة: 66]. أما الكبيرة فلا تُخرج من الإسلام (البخاري 1237)، والمجتهد المخطئ له أجر (البخاري 7352)، والنسيان معفو عنه (مسلم 126). وأما المعيّن فتُنظر فيه موانع التكفير (الدرس 7).',
      en: 'It is the sixth nullifier in the epistle of Muhammad ibn \'Abd al-Wahhāb, with the verse: "Make no excuse; you have disbelieved after your belief" [At-Tawbah : 66]. By contrast, a major sin does not take one out of Islam (al-Bukhārī 1237), the one who errs in his effort has a reward (al-Bukhārī 7352), and forgetfulness is forgiven (Muslim 126). For a specific person, the impediments to takfir still have to be examined (lesson 7).',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-001',
    },
    points: 20,
    tags: ['aqeedah', 'nawaqid', 'moquerie'],
  },
  {
    id: 'aqeedah-adv-q013',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Dans le hadith de l\'aveugle (at-Tirmidhī 3578), que demanda-t-il au Prophète ﷺ, et que conclut Ibn Taymiyya sur ce tawassul ?',
      ar: 'في حديث الأعمى (الترمذي 3578)، ماذا طلب من النبي ﷺ، وماذا قرر ابن تيمية في هذا التوسل؟',
      en: 'In the hadith of the blind man (at-Tirmidhī 3578), what did he ask the Prophet ﷺ, and what did Ibn Taymiyyah conclude about this tawassul?',
    },
    options: [
      { id: 'a', text: { fr: 'Il demanda de l\'argent ; le tawassul porte sur les biens', ar: 'طلب مالًا، والتوسل بالمال', en: 'He asked for money; the tawassul concerns wealth' } },
      { id: 'b', text: { fr: 'Il pria sur la tombe du Prophète ﷺ ; on peut donc invoquer près des tombes', ar: 'دعا عند قبر النبي ﷺ، فيجوز الدعاء عند القبور', en: 'He prayed at the Prophet\'s ﷺ grave; so one may supplicate at graves' } },
      { id: 'c', text: { fr: 'Il ne demanda rien ; il récita seulement une formule', ar: 'لم يطلب شيئًا وإنما قرأ صيغة', en: 'He asked nothing; he only recited a formula' } },
      { id: 'd', text: { fr: '« Invoque Allah pour qu\'Il me guérisse » ; c\'est un tawassul par l\'invocation et l\'intercession du Prophète ﷺ de son vivant', ar: 'ادع الله أن يعافيني، وهو توسل بدعاء النبي ﷺ وشفاعته في حياته', en: '"Pray to Allah to cure me"; it is tawassul through the supplication and intercession of the Prophet ﷺ during his lifetime' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'L\'aveugle vint dire : « Invoque Allah pour qu\'Il me guérisse », et le Prophète ﷺ répondit : « Si tu veux, j\'invoque ; et si tu veux, patiente, c\'est meilleur pour toi » (at-Tirmidhī 3578). Ibn Taymiyya : c\'est un tawassul par l\'invocation et l\'intercession du Prophète ﷺ de son vivant, non par son rang (Qā\'ida Jalīla) ; de même, après sa mort, \'Umar demanda la pluie par l\'invocation d\'al-\'Abbās (al-Bukhārī 1010).',
      ar: 'جاء الأعمى فقال: « ادْعُ اللَّهَ أَنْ يُعَافِيَنِي »، فقال ﷺ: « إِنْ شِئْتَ دَعَوْتُ وَإِنْ شِئْتَ صَبَرْتَ فَهُوَ خَيْرٌ لَكَ » (الترمذي 3578). قال ابن تيمية: هو توسل بدعاء النبي ﷺ وشفاعته في حياته لا بجاهه (قاعدة جليلة)، ولذلك استسقى عمر بعد موته بدعاء العباس (البخاري 1010).',
      en: 'The blind man came and said: "Pray to Allah to cure me", and the Prophet ﷺ answered: "If you wish, I will pray; and if you wish, be patient, that is better for you" (at-Tirmidhī 3578). Ibn Taymiyyah: it is tawassul through the supplication and intercession of the Prophet ﷺ during his lifetime, not through his rank (Qā\'idah Jalīlah); likewise, after his death, \'Umar asked for rain through al-\'Abbās\'s supplication (al-Bukhārī 1010).',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-009',
    },
    points: 20,
    tags: ['aqeedah', 'tawassul', 'aveugle'],
  },
  {
    id: 'aqeedah-adv-q014',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Que deviennent les œuvres de celui qui abjure sa religion et meurt mécréant, et le repentir de l\'apostat est-il accepté ?',
      ar: 'ما مصير أعمال من ارتد عن دينه فمات وهو كافر، وهل تُقبل توبة المرتد؟',
      en: 'What becomes of the deeds of someone who renounces his religion and dies a disbeliever, and is the apostate\'s repentance accepted?',
    },
    options: [
      { id: 'a', text: { fr: 'Ses œuvres sont vaines s\'il meurt mécréant ; mais le repentir est accepté de ceux qui se repentent et se réforment', ar: 'تحبط أعماله إن مات كافرًا، وتُقبل توبة من تاب وأصلح', en: 'His deeds become worthless if he dies a disbeliever; but repentance is accepted from those who repent and reform' } },
      { id: 'b', text: { fr: 'Ses œuvres restent valables quoi qu\'il arrive', ar: 'أعماله باقية على كل حال', en: 'His deeds remain valid whatever happens' } },
      { id: 'c', text: { fr: 'Son repentir n\'est jamais accepté', ar: 'لا تُقبل توبته أبدًا', en: 'His repentance is never accepted' } },
      { id: 'd', text: { fr: 'Il suffit qu\'un parent se repente pour lui', ar: 'تكفي توبة قريبه عنه', en: 'It is enough for a relative to repent on his behalf' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et ceux qui parmi vous abjureront leur religion et mourront infidèles, vaines seront pour eux leurs actions dans la vie immédiate et la vie future » (Al-Baqara 217). Après les versets sur ceux qui ont mécru après leur foi, Allah dit : « excepté ceux qui par la suite se repentiront et se réformeront : car Allah est certes Pardonneur et Miséricordieux » [Al \'Imran : 89].',
      ar: 'قال تعالى: ﴿ وَمَنْ يَرْتَدِدْ مِنْكُمْ عَنْ دِينِهِ فَيَمُتْ وَهُوَ كَافِرٌ فَأُولَٰئِكَ حَبِطَتْ أَعْمَالُهُمْ ﴾ (البقرة: 217)، وقال بعد آيات من كفر بعد إيمانه: ﴿ إِلَّا الَّذِينَ تَابُوا مِنْ بَعْدِ ذَٰلِكَ وَأَصْلَحُوا فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ ﴾ [آل عمران: 89].',
      en: '"And whoever of you reverts from his religion [to disbelief] and dies while he is a disbeliever - for those, their deeds have become worthless" (Al-Baqarah 217). After the verses on those who disbelieved after their faith, Allah says: "Except for those who repent after that and correct themselves. For indeed, Allah is Forgiving and Merciful" [Al \'Imran : 89].',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-003',
    },
    points: 20,
    tags: ['aqeedah', 'riddah', 'tawba'],
  },
  {
    id: 'aqeedah-adv-q015',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Un Bédouin se mit à uriner dans la mosquée et les gens se levèrent pour le réprimander. Comment le Prophète ﷺ réagit-il, et quelle leçon de modération le cours en tire-t-il ?',
      ar: 'بال أعرابي في المسجد فقام الناس إليه ليقعوا فيه. كيف تصرف النبي ﷺ، وما درس الوسطية الذي استخلصه الدرس؟',
      en: 'A Bedouin began to urinate in the mosque and the people stood up to rebuke him. How did the Prophet ﷺ react, and what lesson of moderation does the course draw from it?',
    },
    options: [
      { id: 'a', text: { fr: 'Il le fit chasser de Médine : la fermeté passe avant tout', ar: 'أمر بطرده من المدينة، فالشدة قبل كل شيء', en: 'He had him expelled from Medina: firmness comes before everything' } },
      { id: 'b', text: { fr: 'Il laissa la mosquée souillée par douceur', ar: 'ترك المسجد نجسًا رفقًا به', en: 'He left the mosque impure out of gentleness' } },
      { id: 'c', text: { fr: '« Laissez-le, et versez sur son urine un seau d\'eau : vous avez été envoyés pour faciliter, et non pour rendre les choses difficiles » ; la fermeté sur la vérité va avec la douceur dans la manière', ar: 'دعوه وأريقوا على بوله سجلًا من ماء، فإنما بُعثتم ميسّرين ولم تُبعثوا معسّرين: الثبات على الحق مع الرفق في الأسلوب', en: '"Leave him, and pour a bucket of water over his urine: you were sent to make things easy, not to make them difficult"; firmness on the truth goes with gentleness in the manner' } },
      { id: 'd', text: { fr: 'Il ne fit rien et ne dit rien', ar: 'لم يفعل شيئًا ولم يقل شيئًا', en: 'He did nothing and said nothing' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Laissez-le, et versez sur son urine un seau d\'eau : vous avez été envoyés pour faciliter, et non pour rendre les choses difficiles » (al-Bukhārī 220). La mosquée est purifiée, et le Bédouin est traité avec douceur. Le cours rapproche ce récit des mises en garde contre l\'excès : « La religion est facilité » (al-Bukhārī 39) et « Gardez-vous de l\'excès en religion » (an-Nasā\'ī 3057).',
      ar: 'قال ﷺ: دعوه، وأريقوا على بوله سجلًا من ماء، « فَإِنَّمَا بُعِثْتُمْ مُيَسِّرِينَ، وَلَمْ تُبْعَثُوا مُعَسِّرِينَ » (البخاري 220). فطُهّر المسجد ورُفق بالأعرابي. وقرنه الدرس بالتحذير من الغلو: إن الدين يسر (البخاري 39)، وإياكم والغلو في الدين (النسائي 3057).',
      en: '"Leave him, and pour a bucket of water over his urine: you were sent to make things easy, not to make them difficult" (al-Bukhārī 220). The mosque is purified, and the Bedouin is treated gently. The course links this story to the warnings against excess: "Religion is ease" (al-Bukhārī 39) and "Beware of excess in religion" (an-Nasā\'ī 3057).',
    },
    reference: {
      courseSlug: 'aqeedah-avancee',
      lessonId: 'aqeedah-adv-012',
    },
    points: 20,
    tags: ['aqeedah', 'wasatiyya', 'douceur'],
  },
];

export const quizAqeedahAvancee: Quiz = {
  id: 'quiz-aqeedah-avancee',
  type: 'module',
  courseSlug: 'aqeedah-avancee',
  title: {
    fr: 'Quiz : Aqeedah Avancée',
    ar: 'اختبار: العقيدة المتقدمة',
    en: 'Quiz: Advanced Aqeedah',
  },
  description: {
    fr: 'Testez vos connaissances sur les annulateurs de l\'Islam, le shirk, la magie et la voyance, l\'alliance et le désaveu, la foi, les règles du takfir, l\'innovation, le tawassul, les karāmāt, la croyance des imams et la modération.',
    ar: 'اختبر معلوماتك في نواقض الإسلام، والشرك، والسحر والكهانة، والولاء والبراء، والإيمان، وضوابط التكفير، والبدعة، والتوسل، والكرامات، وعقيدة الأئمة، والوسطية.',
    en: 'Test your knowledge of the nullifiers of Islam, shirk, magic and soothsaying, allegiance and disavowal, faith, the rules of takfir, innovation, tawassul, karāmāt, the creed of the imams and moderation.',
  },
  instructions: {
    fr: 'Répondez à chaque question en choisissant la meilleure réponse. Prenez le temps de lire les explications pour approfondir votre compréhension.',
    ar: 'أجب على كل سؤال باختيار أفضل إجابة. خذ وقتك في قراءة الشروحات لتعميق فهمك.',
    en: 'Answer each question by choosing the best answer. Take time to read the explanations to deepen your understanding.',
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

export default quizAqeedahAvancee;
