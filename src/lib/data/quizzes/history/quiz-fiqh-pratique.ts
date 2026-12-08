/**
 * Quiz - Les Écoles de Fiqh au Quotidien
 *
 * Ce quiz porte sur les cinq leçons du cours vérifié (fiqh-pratique) : choisir et
 * suivre une école, les questions nouvelles, l'unité au-delà des écoles, les
 * écoles disparues, le fiqh ja'farite vu par Ahl as-Sunna. Chaque explication cite
 * un hadith authentique numéroté, une résolution de l'Académie internationale du
 * fiqh islamique, ou l'ouvrage, le tome et la page d'une parole de savant.
 *
 * Niveau : Intermédiaire
 * Questions : 10
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (4) ---
  {
    id: 'fiqhp-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Un calife voulait suspendre al-Muwaṭṭa\' dans la Ka\'ba et obliger tous les musulmans à le suivre. Que répondit l\'imam Mālik ?',
      ar: 'أراد خليفة أن يعلّق الموطأ في الكعبة ويحمل المسلمين كلهم على ما فيه. فبم أجاب الإمام مالك؟',
      en: 'A caliph wanted to hang al-Muwaṭṭa\' in the Ka\'ba and oblige all Muslims to follow it. What did Imam Mālik answer?',
    },
    options: [
      { id: 'a', text: { fr: 'Il accepta avec joie', ar: 'وافق مسرورا', en: 'He gladly accepted' } },
      { id: 'b', text: { fr: 'Il demanda d\'y ajouter ses avis récents', ar: 'طلب أن تضاف آراؤه الأخيرة', en: 'He asked to add his latest opinions' } },
      { id: 'c', text: { fr: 'Il refusa : les Compagnons ont divergé dans les détails, et chacun, à ses propres yeux, était dans le vrai', ar: 'أبى، لأن الصحابة اختلفوا في الفروع وتفرقوا، وكلٌّ عند نفسه مصيب', en: 'He refused: the Companions differed in the details, and each, in his own eyes, was right' } },
      { id: 'd', text: { fr: 'Il conseilla d\'imposer plutôt le livre d\'Abū Ḥanīfa', ar: 'أشار بحمل الناس على كتاب أبي حنيفة', en: 'He advised imposing Abū Ḥanīfa\'s book instead' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Mālik répondit : « Les Compagnons ont divergé dans les questions de détail, ils se sont dispersés, et chacun, à ses propres yeux, était dans le vrai » ; adh-Dhahabī juge la chaîne de ce récit bonne (Siyar A\'lām an-Nubalā\', t. 8 p. 98).',
      ar: 'قال مالك: فقلت: أما تعليق الموطأ، فإن الصحابة اختلفوا في الفروع، وتفرقوا، وكل عند نفسه مصيب (سير أعلام النبلاء، ج 8 ص 98)، وحسّن الذهبي إسناده.',
      en: 'Mālik answered: "The Companions differed in matters of detail, they spread out, and each, in his own eyes, was right"; adh-Dhahabī judges the chain of this report good (Siyar A\'lām an-Nubalā\', vol. 8 p. 98).',
    },
    reference: {
      courseSlug: 'fiqh-pratique',
      lessonId: '019-choisir-madhab',
    },
    points: 10,
    tags: ['fiqh-pratique', 'malik', 'divergence'],
  },
  {
    id: 'fiqhp-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Le savant qui fait l\'effort de juger (ijtihād) et se trompe, que reçoit-il ?',
      ar: 'ما للعالم إذا اجتهد فأخطأ؟',
      en: 'What does the scholar who strives to judge (ijtihād) and errs receive?',
    },
    options: [
      { id: 'a', text: { fr: 'Un péché', ar: 'إثم', en: 'A sin' } },
      { id: 'b', text: { fr: 'Une récompense ; et deux s\'il atteint la vérité', ar: 'أجر واحد، وأجران إن أصاب', en: 'One reward; and two if he reaches the truth' } },
      { id: 'c', text: { fr: 'Rien du tout', ar: 'لا شيء', en: 'Nothing at all' } },
      { id: 'd', text: { fr: 'Il doit expier', ar: 'تلزمه كفارة', en: 'He must expiate' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Quand le juge juge en faisant l\'effort et atteint la vérité, il a deux récompenses ; quand il juge en faisant l\'effort et se trompe, il a une récompense » (al-Bukhārī 7352, Muslim 1716).',
      ar: 'قال النبي ﷺ: « إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ » (البخاري 7352، مسلم 1716).',
      en: '"When a judge judges, strives and is right, he has two rewards; when he judges, strives and errs, he has one reward" (al-Bukhārī 7352, Muslim 1716).',
    },
    reference: {
      courseSlug: 'fiqh-pratique',
      lessonId: '019-choisir-madhab',
    },
    points: 10,
    tags: ['fiqh-pratique', 'ijtihad'],
  },
  {
    id: 'fiqhp-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Le jour des Banū Qurayẓa, deux groupes de Compagnons comprirent différemment l\'ordre de prier le \'Aṣr là-bas. Le Prophète ﷺ ne blâma aucun des deux.',
      ar: 'يوم بني قريظة فهم فريقان من الصحابة الأمر بصلاة العصر هناك فهمين مختلفين، فلم يعنّف النبي ﷺ أحدا منهما.',
      en: 'On the day of the Banū Qurayẓa, two groups of Companions understood the order to pray \'Aṣr there differently. The Prophet ﷺ blamed neither.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. Les uns prièrent en route, les autres attendirent d\'arriver ; on le rapporta au Prophète ﷺ, « et il ne blâma aucun d\'eux » (al-Bukhārī 946).',
      ar: 'صحيح: فذُكر للنبي ﷺ « فَلَمْ يُعَنِّفْ وَاحِدًا مِنْهُمْ » (البخاري 946).',
      en: 'True. Some prayed on the way, others waited until they arrived; this was reported to the Prophet ﷺ, "and he did not blame any of them" (al-Bukhārī 946).',
    },
    reference: {
      courseSlug: 'fiqh-pratique',
      lessonId: '019-choisir-madhab',
    },
    points: 10,
    tags: ['fiqh-pratique', 'banu-qurayza'],
  },
  {
    id: 'fiqhp-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Avant de suivre une fatwa vue sur internet, que rappelle la parole d\'Ibn Sīrīn citée dans le cours ?',
      ar: 'قبل الأخذ بفتوى منتشرة على الإنترنت، بم يذكّر قول ابن سيرين الوارد في الدرس؟',
      en: 'Before following a fatwa seen online, what does the statement of Ibn Sīrīn quoted in the course remind us?',
    },
    options: [
      { id: 'a', text: { fr: '« Regardez de qui vous prenez votre religion »', ar: 'انظروا عمن تأخذون دينكم', en: '"Look to whom you take your religion from"' } },
      { id: 'b', text: { fr: '« Prenez l\'avis le plus facile »', ar: 'خذوا بالأيسر', en: '"Take the easiest opinion"' } },
      { id: 'c', text: { fr: '« Suivez la majorité des commentaires »', ar: 'اتبعوا أكثر التعليقات', en: '"Follow the majority of comments"' } },
      { id: 'd', text: { fr: '« Toute fatwa partagée est sûre »', ar: 'كل فتوى منتشرة موثوقة', en: '"Every shared fatwa is reliable"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Ibn Sīrīn : « Cette science est une religion : regardez donc de qui vous prenez votre religion » (Muslim, introduction de son Sahih, chapitre 5). Le Prophète ﷺ a averti contre ceux qui « répondent sans savoir, s\'égarent et égarent les autres » (al-Bukhārī 100).',
      ar: 'قال ابن سيرين: إن هذا العلم دين، فانظروا عمن تأخذون دينكم (مقدمة صحيح مسلم، الباب 5)، وحذّر النبي ﷺ ممن « أَفْتَوْا بِغَيْرِ عِلْمٍ فَضَلُّوا وَأَضَلُّوا » (البخاري 100).',
      en: 'Ibn Sīrīn: "This knowledge is religion, so look to whom you take your religion from" (Muslim, introduction to his Sahih, chapter 5). The Prophet ﷺ warned against those who "give verdicts without knowledge, go astray and lead others astray" (al-Bukhārī 100).',
    },
    reference: {
      courseSlug: 'fiqh-pratique',
      lessonId: '020-vivre-madhab-21e-siecle',
    },
    points: 10,
    tags: ['fiqh-pratique', 'qui-interroger'],
  },
  // --- Questions Moyennes (4) ---
  {
    id: 'fiqhp-q005',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Que dit la résolution n° 26 de l\'Académie internationale du fiqh islamique (Djeddah, 1988) sur le don d\'organes d\'un défunt ?',
      ar: 'ماذا قرر المجمع الدولي للفقه الإسلامي في قراره رقم 26 (جدة، 1988) في نقل أعضاء الميت؟',
      en: 'What does resolution no. 26 of the International Islamic Fiqh Academy (Jeddah, 1988) say about organ donation from a deceased person?',
    },
    options: [
      { id: 'a', text: { fr: 'Il est interdit dans tous les cas', ar: 'محرّم في كل حال', en: 'It is forbidden in all cases' } },
      { id: 'b', text: { fr: 'Il est permis pour sauver une vie ou une fonction essentielle, si le défunt l\'a autorisé ou ses héritiers après lui, et jamais par une vente', ar: 'جائز لإنقاذ حياة أو وظيفة أساسية بإذن الميت أو ورثته بعده، ولا يجوز بالبيع', en: 'It is allowed to save a life or an essential function, if the deceased authorised it or his heirs after him, and never by sale' } },
      { id: 'c', text: { fr: 'Il est permis contre paiement', ar: 'جائز بعوض', en: 'It is allowed for payment' } },
      { id: 'd', text: { fr: 'L\'Académie n\'a rien dit à ce sujet', ar: 'لم يقرر المجمع فيه شيئا', en: 'The Academy said nothing on this' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La résolution n° 26, 4ᵉ session (Djeddah, 1988) le permet pour sauver la vie ou une fonction essentielle, avec l\'autorisation du défunt avant sa mort ou de ses héritiers, et jamais par une vente. Pour les monnaies numériques, l\'Académie n\'a pas tranché (résolution n° 237).',
      ar: 'أجاز القرار رقم 26 في الدورة الرابعة (جدة، 1988) نقل عضو الميت لإنقاذ حياة أو وظيفة أساسية بإذنه قبل موته أو بإذن ورثته، ولا يجوز ذلك بطريق البيع. ولم يحسم المجمع حكم العملات الرقمية (القرار رقم 237).',
      en: 'Resolution no. 26, 4th session (Jeddah, 1988) allows it to save a life or an essential function, with the deceased\'s authorisation before death or his heirs\', and never by sale. On digital currencies, the Academy has not decided (resolution no. 237).',
    },
    reference: {
      courseSlug: 'fiqh-pratique',
      lessonId: '020-vivre-madhab-21e-siecle',
    },
    points: 15,
    tags: ['fiqh-pratique', 'iifa', 'organes'],
  },
  {
    id: 'fiqhp-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'À Minā, \'Uthmān pria quatre rak\'at au lieu de deux. Ibn Mas\'ūd le désapprouvait. Que fit-il ?',
      ar: 'صلى عثمان بمنى أربع ركعات بدل ركعتين، وكان ابن مسعود ينكر ذلك. فماذا فعل؟',
      en: 'At Minā, \'Uthmān prayed four rak\'as instead of two. Ibn Mas\'ūd disapproved. What did he do?',
    },
    options: [
      { id: 'a', text: { fr: 'Il quitta la prière en commun', ar: 'ترك الجماعة', en: 'He left the congregational prayer' } },
      { id: 'b', text: { fr: 'Il pria seul deux rak\'at à côté', ar: 'صلى ركعتين منفردا', en: 'He prayed two rak\'as alone beside' } },
      { id: 'c', text: { fr: 'Il pria les quatre rak\'at derrière lui, en souhaitant que deux d\'entre elles soient acceptées', ar: 'صلى خلفه أربعا، وقال: فليت حظي من أربع ركعات ركعتان متقبلتان', en: 'He prayed the four rak\'as behind him, wishing that two of them be accepted' } },
      { id: 'd', text: { fr: 'Il le dénonça publiquement au calife', ar: 'شكاه علانية إلى الخليفة', en: 'He denounced him publicly to the caliph' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn Mas\'ūd rappela qu\'il avait prié deux rak\'at à Minā avec le Prophète ﷺ, Abū Bakr et \'Umar, puis dit : « Puisse ma part de ces quatre rak\'at être deux rak\'at acceptées » ; et il pria derrière \'Uthmān (al-Bukhārī 1084). « Ils prient pour vous : s\'ils font juste, c\'est pour vous ; s\'ils se trompent, c\'est pour vous, et contre eux » (al-Bukhārī 694).',
      ar: 'قال ابن مسعود: « فَلَيْتَ حَظِّي مِنْ أَرْبَعِ رَكَعَاتٍ رَكْعَتَانِ مُتَقَبَّلَتَانِ » (البخاري 1084)، وقال النبي ﷺ: « يُصَلُّونَ لَكُمْ، فَإِنْ أَصَابُوا فَلَكُمْ » (البخاري 694).',
      en: 'Ibn Mas\'ūd recalled that he had prayed two rak\'as at Minā with the Prophet ﷺ, Abū Bakr and \'Umar, then said: "May my share of these four rak\'as be two accepted rak\'as"; and he prayed behind \'Uthmān (al-Bukhārī 1084). "They lead you in prayer: if they are right, it is for you; if they err, it is for you and against them" (al-Bukhārī 694).',
    },
    reference: {
      courseSlug: 'fiqh-pratique',
      lessonId: '021-au-dela-madhahib-unite',
    },
    points: 15,
    tags: ['fiqh-pratique', 'ibn-masud', 'unite'],
  },
  {
    id: 'fiqhp-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Après un débat avec Yūnus aṣ-Ṣadafī, ash-Shāfi\'ī le retrouva et lui prit la main. Que lui dit-il ?',
      ar: 'بعد مناظرة مع يونس الصدفي لقيه الشافعي فأخذ بيده. فماذا قال له؟',
      en: 'After a debate with Yūnus aṣ-Ṣadafī, ash-Shāfi\'ī met him again and took his hand. What did he say?',
    },
    options: [
      { id: 'a', text: { fr: '« Ô Abū Mūsā, ne pouvons-nous pas rester frères, même si nous ne sommes pas d\'accord sur une question ? »', ar: 'يا أبا موسى، ألا يستقيم أن نكون إخوانا وإن لم نتفق في مسألة', en: '"O Abū Mūsā, can we not remain brothers, even if we do not agree on a question?"' } },
      { id: 'b', text: { fr: '« Tu dois reconnaître ton erreur »', ar: 'عليك أن تعترف بخطئك', en: '"You must admit your mistake"' } },
      { id: 'c', text: { fr: '« Ne m\'adresse plus la parole »', ar: 'لا تكلمني بعد اليوم', en: '"Never speak to me again"' } },
      { id: 'd', text: { fr: '« Ton école est égarée »', ar: 'مذهبك ضال', en: '"Your school is misguided"' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Ô Abū Mūsā, ne pouvons-nous pas rester frères, même si nous ne sommes pas d\'accord sur une question ? » (Siyar A\'lām an-Nubalā\', t. 10 p. 16). Le Prophète ﷺ a dit : « ne vous haïssez pas, et soyez, serviteurs d\'Allah, des frères » (al-Bukhārī 6064).',
      ar: 'قال الشافعي: يا أبا موسى، ألا يستقيم أن نكون إخوانا وإن لم نتفق في مسألة (سير أعلام النبلاء، ج 10 ص 16)، وقال النبي ﷺ: « وَلاَ تَبَاغَضُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا » (البخاري 6064).',
      en: '"O Abū Mūsā, can we not remain brothers, even if we do not agree on a question?" (Siyar A\'lām an-Nubalā\', vol. 10 p. 16). The Prophet ﷺ said: "do not hate one another, and be, servants of Allah, brothers" (al-Bukhārī 6064).',
    },
    reference: {
      courseSlug: 'fiqh-pratique',
      lessonId: '021-au-dela-madhahib-unite',
    },
    points: 15,
    tags: ['fiqh-pratique', 'shafii', 'fraternite'],
  },
  {
    id: 'fiqhp-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'À quel imam, « l\'imam de l\'Égypte », Mālik écrivit-il une lettre où il saluait son rang et la confiance des gens de son pays ?',
      ar: 'إلى أي إمام، إمام مصر، كتب مالك رسالة أثنى فيها على منزلته وثقة أهل بلده به؟',
      en: 'To which imam, "the imam of Egypt", did Mālik write a letter praising his rank and the trust of his people?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-Awzā\'ī', ar: 'الأوزاعي', en: 'Al-Awzā\'ī' } },
      { id: 'b', text: { fr: 'Sufyān ath-Thawrī', ar: 'سفيان الثوري', en: 'Sufyān ath-Thawrī' } },
      { id: 'c', text: { fr: 'Dāwūd aẓ-Ẓāhirī', ar: 'داود الظاهري', en: 'Dāwūd aẓ-Ẓāhirī' } },
      { id: 'd', text: { fr: 'Al-Layth ibn Sa\'d', ar: 'الليث بن سعد', en: 'Al-Layth ibn Sa\'d' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'Mālik écrivit à al-Layth ibn Sa\'d : « Et toi, avec ton rang d\'imam, ton mérite, ta place auprès des gens de ton pays… » (Siyar A\'lām an-Nubalā\', t. 8 p. 156). L\'école d\'al-Layth s\'est éteinte : Ibn Khaldūn note que le taqlīd s\'est arrêté aux quatre imams (al-Muqaddima, t. 1 p. 566).',
      ar: 'كتب مالك إلى الليث بن سعد: وأنت في إمامتك وفضلك ومنزلتك من أهل بلدك (سير أعلام النبلاء، ج 8 ص 156)، وذكر ابن خلدون أن التقليد وقف في الأمصار عند الأربعة (المقدمة، ج 1 ص 566).',
      en: 'Mālik wrote to al-Layth ibn Sa\'d: "And you, with your rank as imam, your merit, your standing among the people of your land…" (Siyar A\'lām an-Nubalā\', vol. 8 p. 156). Al-Layth\'s school died out: Ibn Khaldūn notes that taqlīd came to rest on the four imams (al-Muqaddima, vol. 1 p. 566).',
    },
    reference: {
      courseSlug: 'fiqh-pratique',
      lessonId: '022-madhahib-disparus',
    },
    points: 15,
    tags: ['fiqh-pratique', 'layth', 'ecoles-disparues'],
  },
  // --- Questions Difficiles (2) ---
  {
    id: 'fiqhp-q009',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Ash-Shāfi\'ī, qui n\'était pas ḥanafite, qu\'a-t-il dit d\'Abū Ḥanīfa ?',
      ar: 'ماذا قال الشافعي، وليس حنفيا، في أبي حنيفة؟',
      en: 'What did ash-Shāfi\'ī, who was not a Ḥanafī, say about Abū Ḥanīfa?',
    },
    options: [
      { id: 'a', text: { fr: '« Ne prenez rien de lui »', ar: 'لا تأخذوا عنه شيئا', en: '"Take nothing from him"' } },
      { id: 'b', text: { fr: '« Il ne connaissait pas le hadith »', ar: 'لم يكن يعرف الحديث', en: '"He did not know hadith"' } },
      { id: 'c', text: { fr: '« En fiqh, les gens dépendent tous d\'Abū Ḥanīfa »', ar: 'الناس في الفقه عيال على أبي حنيفة', en: '"In fiqh, people all depend on Abū Ḥanīfa"' } },
      { id: 'd', text: { fr: '« Il était moins savant que ses élèves »', ar: 'كان دون تلاميذه علما', en: '"He was less learned than his students"' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ash-Shāfi\'ī : « En fiqh, les gens dépendent tous d\'Abū Ḥanīfa » (Siyar A\'lām an-Nubalā\', t. 6 p. 403). Et Aḥmad priait à l\'aube pour ash-Shāfi\'ī (Siyar, t. 10 p. 45) : les imams se respectaient malgré leurs divergences.',
      ar: 'قال الشافعي: الناس في الفقه عيال على أبي حنيفة (سير أعلام النبلاء، ج 6 ص 403)، وكان أحمد يدعو للشافعي في السحر (السير، ج 10 ص 45).',
      en: 'Ash-Shāfi\'ī: "In fiqh, people all depend on Abū Ḥanīfa" (Siyar A\'lām an-Nubalā\', vol. 6 p. 403). And Aḥmad prayed for ash-Shāfi\'ī before dawn (Siyar, vol. 10 p. 45): the imams respected each other despite their differences.',
    },
    reference: {
      courseSlug: 'fiqh-pratique',
      lessonId: '021-au-dela-madhahib-unite',
    },
    points: 20,
    tags: ['fiqh-pratique', 'shafii', 'abu-hanifa'],
  },
  {
    id: 'fiqhp-q010',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Voyant des Compagnons essuyer leurs pieds aux ablutions au lieu de les laver, qu\'a crié le Prophète ﷺ ?',
      ar: 'لما رأى النبي ﷺ بعض أصحابه يمسحون على أرجلهم في الوضوء، بم نادى؟',
      en: 'Seeing some Companions wiping their feet in ablution instead of washing them, what did the Prophet ﷺ call out?',
    },
    options: [
      { id: 'a', text: { fr: '« Essuyer suffit, ne vous inquiétez pas »', ar: 'المسح يكفي فلا تقلقوا', en: '"Wiping is enough, do not worry"' } },
      { id: 'b', text: { fr: '« Refaites votre prière »', ar: 'أعيدوا صلاتكم', en: '"Repeat your prayer"' } },
      { id: 'c', text: { fr: '« Lavez seulement la main droite »', ar: 'اغسلوا اليمنى فقط', en: '"Wash only the right hand"' } },
      { id: 'd', text: { fr: '« Malheur aux talons, à cause du Feu ! », deux ou trois fois', ar: 'ويل للأعقاب من النار، مرتين أو ثلاثا', en: '"Woe to the heels from the Fire!", two or three times' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Il appela de toute sa voix : Malheur aux talons, à cause du Feu ! deux ou trois fois » (al-Bukhārī 60). An-Nawawī en conclut que laver les pieds est obligatoire et que les essuyer ne suffit pas (Sharḥ Muslim).',
      ar: 'قال عبد الله بن عمرو: « فَجَعَلْنَا نَمْسَحُ عَلَى أَرْجُلِنَا، فَنَادَى بِأَعْلَى صَوْتِهِ وَيْلٌ لِلأَعْقَابِ مِنَ النَّارِ » (البخاري 60).',
      en: '"He called out at the top of his voice: Woe to the heels from the Fire! two or three times" (al-Bukhārī 60). An-Nawawī concludes that washing the feet is obligatory and wiping them is not enough (Sharḥ Muslim).',
    },
    reference: {
      courseSlug: 'fiqh-pratique',
      lessonId: '023-madhab-jafari',
    },
    points: 20,
    tags: ['fiqh-pratique', 'wudu', 'pieds'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizFiqhPratique: Quiz = {
  id: 'quiz-fiqh-pratique',
  type: 'module',
  courseSlug: 'fiqh-pratique',
  level: 'intermediate',
  title: {
    fr: 'Quiz : Les Écoles de Fiqh au Quotidien',
    ar: 'اختبار: المذاهب الفقهية في الحياة اليومية',
    en: 'Quiz: The Schools of Fiqh in Daily Life',
  },
  description: {
    fr: 'Testez vos connaissances sur la façon de suivre une école, les questions nouvelles, le respect entre imams et les écoles disparues.',
    ar: 'اختبر معلوماتك عن اتباع المذهب والنوازل واحترام الأئمة بعضهم بعضا والمذاهب المندثرة.',
    en: 'Test your knowledge of following a school, new questions, respect between imams and the schools that disappeared.',
  },
  instructions: {
    fr: 'Chaque explication cite sa source : hadith numéroté, résolution de l\'Académie, ou ouvrage, tome et page. Pour toute question personnelle, rapproche-toi des savants et des enseignants de confiance.',
    ar: 'كل شرح يذكر مصدره: حديثا برقمه، أو قرار المجمع، أو الكتاب والجزء والصفحة. ولكل سؤال شخصي ارجع إلى العلماء والمعلمين الموثوقين.',
    en: 'Each explanation gives its source: a numbered hadith, an Academy resolution, or book, volume and page. For any personal question, turn to trusted scholars and teachers.',
  },
  questions,
  duration: 8,
  passingScore: 70,
  maxAttempts: 3,
  shuffleQuestions: true,
  shuffleOptions: false,
  showCorrectAnswer: true,
  showExplanation: 'after_submit',
  allowReview: true,
  createdAt: '2026-12-08',
  updatedAt: '2026-12-08',
};

export default quizFiqhPratique;
