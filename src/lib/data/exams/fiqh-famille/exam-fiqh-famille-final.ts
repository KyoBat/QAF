/**
 * Examen Final - Fiqh de la Famille
 *
 * Relu le 8 décembre 2026 sur le cours vérifié (fiqh-famille, 14 leçons) : mêmes
 * 62 identifiants, catégories, niveaux et points ; chaque explication cite sa
 * preuve (Coran, hadith authentique numéroté, résolutions n° 6, 16, 39 et 52 de
 * l'Académie internationale du fiqh islamique). Les parts d'héritage sont
 * celles du Coran (An-Nisa 11-12). Retirés : « le licite le plus détesté d'Allah
 * est le divorce » (Abū Dāwūd 2178, chaîne discutée), positions d'écoles sans
 * source, avis contemporains non sourcés (SMS, viol conjugal, ADN, travail),
 * 'awl et khuntha (hors cours), mère non musulmane et garde (hors cours).
 */

import { ExamConfig, ExamQuestion } from '../types';

// ============================================
// Questions - Mariage (Nikah)
// ============================================

const mariageQuestions: ExamQuestion[] = [
  {
    id: 'famille-mariage-001',
    question: {
      fr: 'Quels sont les piliers (Arkan) du contrat de mariage ?',
      ar: 'ما هي أركان عقد النكاح؟',
      en: 'What are the pillars (Arkan) of the marriage contract?',
    },
    options: [
      { id: 'a', text: { fr: 'Uniquement l\'amour', ar: 'الحب فقط', en: 'Only love' } },
      { id: 'b', text: { fr: 'Les deux époux, le Wali (tuteur), les témoins, l\'offre et l\'acceptation (Ijab wa Qabul)', ar: 'الزوجان، الولي، الشهود، الإيجاب والقبول', en: 'The two spouses, the Wali (guardian), witnesses, offer and acceptance (Ijab wa Qabul)' } },
      { id: 'c', text: { fr: 'La dot uniquement', ar: 'المهر فقط', en: 'Dowry only' } },
      { id: 'd', text: { fr: 'La fête de mariage', ar: 'حفل الزفاف', en: 'Wedding party' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le consentement de la femme (al-Bukhārī 5136) ; « pas de mariage sans tuteur » (Abū Dāwūd 2085, at-Tirmidhī 1101) ; les témoins, selon les Compagnons et les Successeurs (at-Tirmidhī, Jāmi\', après le hadith 1104), et l\'Académie internationale du fiqh islamique rappelle que le mariage exige des témoins (résolution n° 52, 6ᵉ session, Djeddah, 1990).',
      ar: 'رضا المرأة (البخاري 5136)، و« لاَ نِكَاحَ إِلاَّ بِوَلِيٍّ » (أبو داود 2085، الترمذي 1101)، والشهود عند الصحابة والتابعين (الترمذي، الجامع، بعد الحديث 1104)، وذكر مجمع الفقه الإسلامي الدولي أن النكاح يشترط فيه الإشهاد (القرار رقم 52، الدورة السادسة، جدة، 1990).',
      en: 'The woman\'s consent (al-Bukhārī 5136); "no marriage without a guardian" (Abū Dāwūd 2085, at-Tirmidhī 1101); witnesses, according to the Companions and Successors (at-Tirmidhī, Jāmi\', after hadith 1104), and the International Islamic Fiqh Academy recalls that marriage requires witnesses (resolution no. 52, 6th session, Jeddah, 1990).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'mariage',
  },
  {
    id: 'famille-mariage-002',
    question: {
      fr: 'Qu\'est-ce que le Mahr (dot) ?',
      ar: 'ما هو المهر؟',
      en: 'What is the Mahr (dowry)?',
    },
    options: [
      { id: 'a', text: { fr: 'Un droit obligatoire de l\'épouse, don du mari comme marque d\'honneur', ar: 'حق واجب للزوجة، عطية من الزوج إكرامًا لها', en: 'An obligatory right of the wife, gift from husband as a mark of honor' } },
      { id: 'b', text: { fr: 'Un cadeau optionnel de la femme au mari', ar: 'هدية اختيارية من الزوجة للزوج', en: 'An optional gift from wife to husband' } },
      { id: 'c', text: { fr: 'Le prix d\'achat de la femme', ar: 'ثمن شراء المرأة', en: 'The purchase price of the woman' } },
      { id: 'd', text: { fr: 'Un impôt gouvernemental', ar: 'ضريبة حكومية', en: 'A government tax' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et donnez aux épouses leur mahr, de bonne grâce. Si de bon gré, elles vous en abandonnent quelque chose, disposez-en alors à votre aise et de bon cœur » [An-Nisa : 4] : le mahr appartient à l\'épouse.',
      ar: '﴿ وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً ۚ فَإِنْ طِبْنَ لَكُمْ عَنْ شَيْءٍ مِنْهُ نَفْسًا فَكُلُوهُ هَنِيئًا مَرِيئًا ﴾ [النساء: 4].',
      en: '"And give the women [upon marriage] their [bridal] gifts graciously. But if they give up willingly to you anything of it, then take it in satisfaction and ease" [An-Nisa : 4]: the mahr belongs to the wife.',
    },
    points: 2,
    difficulty: 'easy',
    category: 'mariage',
  },
  {
    id: 'famille-mariage-003',
    question: {
      fr: 'Que dit le hadith rapporté par Abū Dāwūd et at-Tirmidhī sur le tuteur (walī) ?',
      ar: 'ماذا ورد في حديث أبي داود والترمذي في الولي؟',
      en: 'What does the hadith reported by Abū Dāwūd and at-Tirmidhī say about the guardian (walī)?',
    },
    options: [
      { id: 'a', text: { fr: '« Pas de mariage sans tuteur »', ar: 'لا نكاح إلا بولي', en: '"No marriage without a guardian"' } },
      { id: 'b', text: { fr: 'Que le tuteur choisit seul, sans consulter la femme', ar: 'يزوّج الولي دون استئذان المرأة', en: 'That the guardian chooses alone, without consulting the woman' } },
      { id: 'c', text: { fr: 'Que le tuteur n\'a aucun rôle', ar: 'لا دور للولي', en: 'That the guardian has no role' } },
      { id: 'd', text: { fr: 'Qu\'il faut deux tuteurs', ar: 'يشترط وليان', en: 'That two guardians are needed' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Pas de mariage sans tuteur » (Abū Dāwūd 2085, at-Tirmidhī 1101). Le tuteur ne contraint pas : « la vierge n\'est mariée qu\'après avoir donné sa permission » (al-Bukhārī 5136), et le Prophète ﷺ annula le mariage imposé à Khansā\' (al-Bukhārī 5138).',
      ar: 'قال النبي ﷺ: « لاَ نِكَاحَ إِلاَّ بِوَلِيٍّ » (أبو داود 2085، الترمذي 1101)، ولا تُنكح البكر حتى تستأذن (البخاري 5136)، وردّ نكاح خنساء (البخاري 5138).',
      en: '"No marriage without a guardian" (Abū Dāwūd 2085, at-Tirmidhī 1101). The guardian does not compel: "a virgin is not married until she gives her permission" (al-Bukhārī 5136), and the Prophet ﷺ annulled the marriage imposed on Khansā\' (al-Bukhārī 5138).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'mariage',
  },
  {
    id: 'famille-mariage-004',
    question: {
      fr: 'Quelles femmes sont interdites en mariage de manière permanente ?',
      ar: 'من المحرمات في النكاح تحريمًا مؤبدًا؟',
      en: 'Which women are permanently forbidden in marriage?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucune restriction', ar: 'لا قيود', en: 'No restrictions' } },
      { id: 'b', text: { fr: 'Seulement les sœurs', ar: 'الأخوات فقط', en: 'Only sisters' } },
      { id: 'c', text: { fr: 'Seulement les mères', ar: 'الأمهات فقط', en: 'Only mothers' } },
      { id: 'd', text: { fr: 'Mères, filles, sœurs, tantes, nièces, mères/filles d\'épouses, belles-filles, mères allaitantes, sœurs de lait', ar: 'الأمهات، البنات، الأخوات، العمات، الخالات، بنات الأخ، بنات الأخت، أمهات الزوجات، الربائب، المرضعات، أخوات الرضاعة', en: 'Mothers, daughters, sisters, aunts, nieces, wives\' mothers/daughters, stepdaughters, nursing mothers, milk sisters' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Vous sont interdites vos mères, filles, sœurs, tantes paternelles et tantes maternelles, filles d\'un frère et filles d\'une sœur, mères qui vous ont allaités, sœurs de lait, mères de vos femmes… » [An-Nisa : 23] ; l\'allaitement interdit ce qu\'interdit la parenté (al-Bukhārī 2645).',
      ar: '﴿ حُرِّمَتْ عَلَيْكُمْ أُمَّهَاتُكُمْ وَبَنَاتُكُمْ وَأَخَوَاتُكُمْ وَعَمَّاتُكُمْ وَخَالَاتُكُمْ وَبَنَاتُ الْأَخِ وَبَنَاتُ الْأُخْتِ وَأُمَّهَاتُكُمُ اللَّاتِي أَرْضَعْنَكُمْ وَأَخَوَاتُكُمْ مِنَ الرَّضَاعَةِ ﴾ [النساء: 23]، ويحرم من الرضاع ما يحرم من النسب (البخاري 2645).',
      en: '"Prohibited to you [for marriage] are your mothers, your daughters, your sisters, your father\'s sisters, your mother\'s sisters, your brother\'s daughters, your sister\'s daughters, your [milk] mothers who nursed you, your sisters through nursing, your wives\' mothers…" [An-Nisa : 23]; nursing forbids what kinship forbids (al-Bukhārī 2645).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'mariage',
  },
];

// ============================================
// Questions - Droits Conjugaux
// ============================================

const droitsConjugauxQuestions: ExamQuestion[] = [
  {
    id: 'famille-droits-001',
    question: {
      fr: 'Qu\'est-ce que la Nafaqa (entretien) ?',
      ar: 'ما هي النفقة؟',
      en: 'What is Nafaqa (maintenance)?',
    },
    options: [
      { id: 'a', text: { fr: 'Un cadeau optionnel', ar: 'هدية اختيارية', en: 'An optional gift' } },
      { id: 'b', text: { fr: 'L\'obligation du mari de subvenir aux besoins de sa femme : nourriture, logement, vêtements', ar: 'واجب الزوج في توفير حاجات زوجته: طعام، سكن، كسوة', en: 'Husband\'s obligation to provide for wife: food, housing, clothing' } },
      { id: 'c', text: { fr: 'L\'argent que la femme donne au mari', ar: 'المال الذي تعطيه الزوجة للزوج', en: 'Money wife gives to husband' } },
      { id: 'd', text: { fr: 'Le salaire du travail', ar: 'راتب العمل', en: 'Work salary' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Que celui qui est aisé dépense de sa fortune ; et que celui dont les biens sont restreints dépense selon ce qu\'Allah lui a accordé » [At-Talaq : 7] ; « Prends ce qui te suffit, à toi et à ton enfant, selon l\'usage » (al-Bukhārī 5364).',
      ar: '﴿ لِيُنْفِقْ ذُو سَعَةٍ مِنْ سَعَتِهِ ۖ وَمَنْ قُدِرَ عَلَيْهِ رِزْقُهُ فَلْيُنْفِقْ مِمَّا آتَاهُ اللَّهُ ﴾ [الطلاق: 7]، و« خُذِي مَا يَكْفِيكِ وَوَلَدَكِ بِالْمَعْرُوفِ » (البخاري 5364).',
      en: '"Let a man of wealth spend from his wealth, and he whose provision is restricted - let him spend from what Allah has given him" [At-Talaq : 7]; "Take what suffices you and your child, according to custom" (al-Bukhārī 5364).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'droits',
  },
  {
    id: 'famille-droits-002',
    question: {
      fr: 'Quels sont les droits de l\'épouse sur son mari ?',
      ar: 'ما حقوق الزوجة على زوجها؟',
      en: 'What are the wife\'s rights over her husband?',
    },
    options: [
      { id: 'a', text: { fr: 'Mahr, Nafaqa (entretien), bon traitement (Mu\'ashara bil Ma\'ruf), équité entre coépouses', ar: 'المهر، النفقة، المعاشرة بالمعروف، العدل بين الزوجات', en: 'Mahr, Nafaqa (maintenance), good treatment (Mu\'ashara bil Ma\'ruf), equity between co-wives' } },
      { id: 'b', text: { fr: 'Aucun droit', ar: 'لا حقوق', en: 'No rights' } },
      { id: 'c', text: { fr: 'Seulement de l\'argent', ar: 'المال فقط', en: 'Only money' } },
      { id: 'd', text: { fr: 'Le droit de le quitter sans raison', ar: 'حق تركه بلا سبب', en: 'Right to leave without reason' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le mahr [An-Nisa : 4] ; « elles ont droit, de votre part, à leur subsistance et à leur habillement, selon l\'usage » (Muslim 1218) ; « et comportez-vous convenablement envers elles » [An-Nisa : 19].',
      ar: 'المهر [النساء: 4]، و« وَلَهُنَّ عَلَيْكُمْ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ » (مسلم 1218)، ﴿ وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ ﴾ [النساء: 19].',
      en: 'The mahr [An-Nisa : 4]; "they have the right, from you, to their provision and clothing according to custom" (Muslim 1218); "and live with them in kindness" [An-Nisa : 19].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'droits',
  },
  {
    id: 'famille-droits-003',
    question: {
      fr: 'L\'homme peut-il avoir plus d\'une épouse ? Sous quelles conditions ?',
      ar: 'هل يجوز للرجل التعدد؟ بأي شروط؟',
      en: 'Can a man have more than one wife? Under what conditions?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, sans limite ni condition', ar: 'نعم، بلا حد ولا شرط', en: 'Yes, without limit or condition' } },
      { id: 'b', text: { fr: 'Totalement interdit', ar: 'محرم تمامًا', en: 'Totally forbidden' } },
      { id: 'c', text: { fr: 'Jusqu\'à 4 maximum, avec obligation d\'équité et capacité d\'entretien', ar: 'حتى 4 كحد أقصى، مع وجوب العدل والقدرة على الإنفاق', en: 'Up to 4 maximum, with obligation of equity and ability to maintain' } },
      { id: 'd', text: { fr: 'Seulement en temps de guerre', ar: 'في الحرب فقط', en: 'Only in wartime' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Il est permis d\'épouser deux, trois ou quatre, parmi les femmes qui vous plaisent, mais, si vous craignez de n\'être pas justes avec celles-ci, alors une seule » [An-Nisa : 3].',
      ar: '﴿ فَانْكِحُوا مَا طَابَ لَكُمْ مِنَ النِّسَاءِ مَثْنَىٰ وَثُلَاثَ وَرُبَاعَ ۖ فَإِنْ خِفْتُمْ أَلَّا تَعْدِلُوا فَوَاحِدَةً ﴾ [النساء: 3].',
      en: '"…marry those that please you of [other] women, two or three or four. But if you fear that you will not be just, then [marry only] one" [An-Nisa : 3].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'droits',
  },
];

// ============================================
// Questions - Divorce (Talaq)
// ============================================

const divorceQuestions: ExamQuestion[] = [
  {
    id: 'famille-divorce-001',
    question: {
      fr: 'Combien de fois le divorce est-il révocable, d\'après le Coran ?',
      ar: 'كم مرة يكون الطلاق رجعيا بحسب القرآن؟',
      en: 'How many times is divorce revocable, according to the Quran?',
    },
    options: [
      { id: 'a', text: { fr: 'Une seule fois', ar: 'مرة واحدة', en: 'Once only' } },
      { id: 'b', text: { fr: 'Deux fois ; ensuite, c\'est la reprise convenable ou la libération avec gentillesse', ar: 'مرتان، فإمساك بمعروف أو تسريح بإحسان', en: 'Twice; then it is keeping in kindness or releasing with good treatment' } },
      { id: 'c', text: { fr: 'Sans limite', ar: 'بلا حد', en: 'Without limit' } },
      { id: 'd', text: { fr: 'Cinq fois', ar: 'خمس مرات', en: 'Five times' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le divorce est permis pour seulement deux fois. Alors, c\'est soit la reprise conformément à la bienséance, ou la libération avec gentillesse » [Al-Baqara : 229] ; après un troisième, « elle ne lui sera plus licite tant qu\'elle n\'aura pas épousé un autre » [Al-Baqara : 230].',
      ar: '﴿ الطَّلَاقُ مَرَّتَانِ ۖ فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ ﴾ [البقرة: 229]، ﴿ فَإِنْ طَلَّقَهَا فَلَا تَحِلُّ لَهُ مِنْ بَعْدُ حَتَّىٰ تَنْكِحَ زَوْجًا غَيْرَهُ ﴾ [البقرة: 230].',
      en: '"Divorce is twice. Then, either keep [her] in an acceptable manner or release [her] with good treatment" [Al-Baqara : 229]; after a third, "she is not lawful to him afterward until [after] she marries a husband other than him" [Al-Baqara : 230].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'divorce',
  },
  {
    id: 'famille-divorce-002',
    question: {
      fr: 'Qu\'est-ce que la \'Idda (période d\'attente) ?',
      ar: 'ما هي العدة؟',
      en: 'What is \'Idda (waiting period)?',
    },
    options: [
      { id: 'a', text: { fr: 'Vacances après le mariage', ar: 'إجازة بعد الزواج', en: 'Vacation after marriage' } },
      { id: 'b', text: { fr: 'Période obligatoire avant qu\'une femme divorcée/veuve puisse se remarier', ar: 'فترة إلزامية قبل أن تتمكن المطلقة/الأرملة من الزواج', en: 'Mandatory period before a divorced/widowed woman can remarry' } },
      { id: 'c', text: { fr: 'Période de fiançailles', ar: 'فترة الخطوبة', en: 'Engagement period' } },
      { id: 'd', text: { fr: 'Temps de réflexion du mari', ar: 'وقت تفكير الزوج', en: 'Husband\'s reflection time' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Divorcée : trois menstrues [Al-Baqara : 228] ; veuve : quatre mois et dix jours [Al-Baqara : 234] ; enceinte : « leur période d\'attente se terminera à leur accouchement » [At-Talaq : 4].',
      ar: 'المطلقة ثلاثة قروء [البقرة: 228]، والمتوفى عنها أربعة أشهر وعشر [البقرة: 234]، والحامل ﴿ أَجَلُهُنَّ أَنْ يَضَعْنَ حَمْلَهُنَّ ﴾ [الطلاق: 4].',
      en: 'Divorced: three periods [Al-Baqara : 228]; widow: four months and ten days [Al-Baqara : 234]; pregnant: "their term is until they give birth" [At-Talaq : 4].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'divorce',
  },
  {
    id: 'famille-divorce-003',
    question: {
      fr: 'Qu\'est-ce que le Khul\' ?',
      ar: 'ما هو الخُلع؟',
      en: 'What is Khul\'?',
    },
    options: [
      { id: 'a', text: { fr: 'Séparation à l\'initiative de la femme en échange d\'une compensation (généralement le Mahr)', ar: 'فسخ بطلب الزوجة مقابل عوض (عادةً المهر)', en: 'Separation initiated by wife in exchange for compensation (usually the Mahr)' } },
      { id: 'b', text: { fr: 'Divorce prononcé par le mari', ar: 'طلاق من الزوج', en: 'Divorce pronounced by husband' } },
      { id: 'c', text: { fr: 'Annulation par le juge', ar: 'فسخ من القاضي', en: 'Annulment by judge' } },
      { id: 'd', text: { fr: 'Séparation temporaire', ar: 'انفصال مؤقت', en: 'Temporary separation' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'La femme de Thābit ibn Qays ne lui reprochait rien mais ne pouvait plus vivre avec lui ; « Rends-tu son jardin ? » — « Oui. » — « Accepte le jardin et divorce-la d\'un divorce » (al-Bukhārī 5273) ; « ils ne commettent aucun péché si la femme se rachète avec quelque bien » [Al-Baqara : 229].',
      ar: 'قال النبي ﷺ لامرأة ثابت بن قيس: « أَتَرُدِّينَ عَلَيْهِ حَدِيقَتَهُ » قالت: نعم، فقال: « اقْبَلِ الْحَدِيقَةَ وَطَلِّقْهَا تَطْلِيقَةً » (البخاري 5273)، ﴿ فَلَا جُنَاحَ عَلَيْهِمَا فِيمَا افْتَدَتْ بِهِ ﴾ [البقرة: 229].',
      en: 'Thābit ibn Qays\'s wife had nothing against him but could no longer live with him; "Will you give back his garden?" — "Yes." — "Accept the garden and divorce her once" (al-Bukhārī 5273); "there is no blame upon either of them concerning that by which she ransoms herself" [Al-Baqara : 229].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'divorce',
  },
  {
    id: 'famille-divorce-004',
    question: {
      fr: 'Combien de Talaq (divorces) sont révocables ?',
      ar: 'كم طلقة يمكن الرجوع فيها؟',
      en: 'How many Talaq (divorces) are revocable?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucun', ar: 'لا شيء', en: 'None' } },
      { id: 'b', text: { fr: 'Les 3 sont révocables', ar: 'الثلاث رجعيات', en: 'All 3 are revocable' } },
      { id: 'c', text: { fr: 'Les 2 premiers sont révocables pendant la \'Idda ; le 3ème est définitif', ar: 'الطلقتان الأوليان رجعيتان خلال العدة؛ والثالثة بائنة', en: 'First 2 are revocable during \'Idda; the 3rd is final' } },
      { id: 'd', text: { fr: 'Seulement le 3ème', ar: 'الثالثة فقط', en: 'Only the 3rd' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Le divorce est permis pour seulement deux fois » [Al-Baqara : 229] ; « leurs époux seront plus en droit de les reprendre pendant cette période » [Al-Baqara : 228] ; après le troisième, elle ne lui est plus licite avant d\'avoir épousé un autre [Al-Baqara : 230].',
      ar: '﴿ الطَّلَاقُ مَرَّتَانِ ﴾ [البقرة: 229]، ﴿ وَبُعُولَتُهُنَّ أَحَقُّ بِرَدِّهِنَّ فِي ذَٰلِكَ ﴾ [البقرة: 228]، وبعد الثالثة لا تحل له حتى تنكح زوجا غيره [البقرة: 230].',
      en: '"Divorce is twice" [Al-Baqara : 229]; "their husbands have more right to take them back in this [period]" [Al-Baqara : 228]; after the third, she is not lawful to him until she marries another [Al-Baqara : 230].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'divorce',
  },
];

// ============================================
// Questions - Garde des Enfants (Hadana)
// ============================================

const hadanaQuestions: ExamQuestion[] = [
  {
    id: 'famille-hadana-001',
    question: {
      fr: 'À qui revient la garde (Hadana) des enfants en bas âge après un divorce ?',
      ar: 'لمن حضانة الأطفال الصغار بعد الطلاق؟',
      en: 'Who gets custody (Hadana) of young children after divorce?',
    },
    options: [
      { id: 'a', text: { fr: 'Toujours au père', ar: 'دائمًا للأب', en: 'Always to the father' } },
      { id: 'b', text: { fr: 'À l\'État', ar: 'للدولة', en: 'To the State' } },
      { id: 'c', text: { fr: 'Tirage au sort', ar: 'القرعة', en: 'Drawing lots' } },
      { id: 'd', text: { fr: 'Priorité à la mère, puis aux femmes de sa famille, selon l\'intérêt de l\'enfant', ar: 'الأولوية للأم، ثم لقريباتها، حسب مصلحة الطفل', en: 'Priority to mother, then to women of her family, according to child\'s interest' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: 'À la mère qui craignait qu\'on lui prenne son enfant : « Tu y as plus droit, tant que tu ne te remaries pas » (Abū Dāwūd 2276) ; et pour la fille de Ḥamza, « la tante maternelle a le rang de la mère » (al-Bukhārī 2699).',
      ar: 'قال النبي ﷺ للأم: أنت أحق به ما لم تنكحي (أبو داود 2276)، وقال في ابنة حمزة: « الْخَالَةُ بِمَنْزِلَةِ الأُمِّ » (البخاري 2699).',
      en: 'To the mother who feared her child would be taken: "You have more right to him as long as you do not remarry" (Abū Dāwūd 2276); and for Ḥamza\'s daughter, "the maternal aunt has the rank of the mother" (al-Bukhārī 2699).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'hadana',
  },
  {
    id: 'famille-hadana-002',
    question: {
      fr: 'Que fit le Prophète ﷺ quand un père et une mère se disputèrent la garde de leur garçon déjà grand ?',
      ar: 'ماذا فعل النبي ﷺ حين اختصم أب وأم في غلام قد عقل؟',
      en: 'What did the Prophet ﷺ do when a father and mother disputed custody of their boy who was already older?',
    },
    options: [
      { id: 'a', text: { fr: 'Il le confia toujours au père', ar: 'جعله للأب دائما', en: 'He always gave him to the father' } },
      { id: 'b', text: { fr: 'Il le confia à un tiers', ar: 'جعله لغيرهما', en: 'He gave him to a third party' } },
      { id: 'c', text: { fr: 'Il laissa l\'enfant choisir entre son père et sa mère', ar: 'خيّر الغلام بين أبيه وأمه', en: 'He let the child choose between his father and mother' } },
      { id: 'd', text: { fr: 'Il refusa de trancher', ar: 'أبى أن يقضي', en: 'He refused to decide' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Il dit à l\'enfant : « Voici ton père et voici ta mère : prends la main de celui que tu veux » ; l\'enfant prit la main de sa mère (Abū Dāwūd 2277, an-Nasā\'ī 3496). La garde suit l\'intérêt de l\'enfant : « La mère n\'a pas à subir de dommage à cause de son enfant, ni le père, à cause de son enfant » [Al-Baqara : 233].',
      ar: 'قال النبي ﷺ للغلام: هذا أبوك وهذه أمك فخذ بيد أيهما شئت، فأخذ بيد أمه (أبو داود 2277، النسائي 3496)، ﴿ لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا وَلَا مَوْلُودٌ لَهُ بِوَلَدِهِ ﴾ [البقرة: 233].',
      en: 'He said to the child: "This is your father and this is your mother: take the hand of whichever you wish"; the child took his mother\'s hand (Abū Dāwūd 2277, an-Nasā\'ī 3496). Custody follows the child\'s interest: "No mother should be harmed through her child, and no father through his child" [Al-Baqara : 233].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'hadana',
  },
];

// ============================================
// Questions - Héritage (Mirath)
// ============================================

const heritageQuestions: ExamQuestion[] = [
  {
    id: 'famille-heritage-001',
    question: {
      fr: 'Qu\'est-ce que le Fard (part fixe) dans l\'héritage ?',
      ar: 'ما هو الفرض في الميراث؟',
      en: 'What is Fard (fixed share) in inheritance?',
    },
    options: [
      { id: 'a', text: { fr: 'Part déterminée par le Coran : 1/2, 1/4, 1/8, 2/3, 1/3, 1/6', ar: 'حصة محددة بالقرآن: 1/2، 1/4، 1/8، 2/3، 1/3، 1/6', en: 'Share determined by Quran: 1/2, 1/4, 1/8, 2/3, 1/3, 1/6' } },
      { id: 'b', text: { fr: 'Une part décidée par le défunt', ar: 'حصة يقررها المتوفى', en: 'A share decided by the deceased' } },
      { id: 'c', text: { fr: 'Partage égal entre tous', ar: 'تقسيم متساوٍ بين الجميع', en: 'Equal share among all' } },
      { id: 'd', text: { fr: 'Décision du juge', ar: 'قرار القاضي', en: 'Judge\'s decision' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Coran fixe les parts dans les versets de l\'héritage : la moitié, le quart, le huitième, les deux tiers, le tiers et le sixième [An-Nisa : 11-12].',
      ar: 'الفروض المقدرة في كتاب الله: النصف والربع والثمن والثلثان والثلث والسدس [النساء: 11-12].',
      en: 'The Quran fixes the shares in the inheritance verses: a half, a quarter, an eighth, two thirds, a third and a sixth [An-Nisa : 11-12].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'heritage',
  },
  {
    id: 'famille-heritage-002',
    question: {
      fr: 'Quelle est la part de la fille unique ?',
      ar: 'ما نصيب البنت الوحيدة؟',
      en: 'What is the share of an only daughter?',
    },
    options: [
      { id: 'a', text: { fr: 'Rien', ar: 'لا شيء', en: 'Nothing' } },
      { id: 'b', text: { fr: 'Tout', ar: 'كل شيء', en: 'Everything' } },
      { id: 'c', text: { fr: 'La moitié (1/2)', ar: 'النصف', en: 'Half (1/2)' } },
      { id: 'd', text: { fr: 'Un quart', ar: 'الربع', en: 'One quarter' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« S\'il n\'y a que des filles, même plus de deux, à elles alors deux tiers de ce que le défunt laisse. Et s\'il n\'y en a qu\'une, à elle alors la moitié » [An-Nisa : 11].',
      ar: '﴿ فَإِنْ كُنَّ نِسَاءً فَوْقَ اثْنَتَيْنِ فَلَهُنَّ ثُلُثَا مَا تَرَكَ ۖ وَإِنْ كَانَتْ وَاحِدَةً فَلَهَا النِّصْفُ ﴾ [النساء: 11].',
      en: '"But if there are [only] daughters, two or more, for them is two thirds of one\'s estate. And if there is only one, for her is half" [An-Nisa : 11].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'heritage',
  },
  {
    id: 'famille-heritage-003',
    question: {
      fr: 'Quelle est la règle "للذكر مثل حظ الأنثيين" ?',
      ar: 'ما هي قاعدة "للذكر مثل حظ الأنثيين"؟',
      en: 'What is the rule "for the male, the share of two females"?',
    },
    options: [
      { id: 'a', text: { fr: 'Le fils hérite toujours le double de la fille', ar: 'الابن يرث دائمًا ضعف البنت', en: 'Son always inherits double the daughter' } },
      { id: 'b', text: { fr: 'La fille hérite le double', ar: 'البنت ترث الضعف', en: 'Daughter inherits double' } },
      { id: 'c', text: { fr: 'Ils héritent également', ar: 'يرثون بالتساوي', en: 'They inherit equally' } },
      { id: 'd', text: { fr: 'Quand fils et filles héritent ensemble comme \'Asaba, le fils a le double de la fille', ar: 'عندما يرث الأبناء والبنات معًا تعصيبًا، للذكر مثل حظ الأنثيين', en: 'When sons and daughters inherit together as \'Asaba, son gets double the daughter' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Voici ce qu\'Allah vous enjoint au sujet de vos enfants : au fils, une part équivalente à celle de deux filles » [An-Nisa : 11]. Les frères et sœurs utérins, eux, « participeront au tiers » à parts égales [An-Nisa : 12].',
      ar: '﴿ يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ ۖ لِلذَّكَرِ مِثْلُ حَظِّ الْأُنْثَيَيْنِ ﴾ [النساء: 11]، والإخوة لأم شركاء في الثلث [النساء: 12].',
      en: '"Allah instructs you concerning your children: for the male, what is equal to the share of two females" [An-Nisa : 11]. Maternal brothers and sisters "share a third" equally [An-Nisa : 12].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'heritage',
  },
  {
    id: 'famille-heritage-004',
    question: {
      fr: 'Qu\'est-ce que la Wasiyya (testament) et sa limite ?',
      ar: 'ما هي الوصية وحدها؟',
      en: 'What is Wasiyya (bequest) and its limit?',
    },
    options: [
      { id: 'a', text: { fr: 'On peut léguer tout son patrimoine', ar: 'يمكن وصية كل التركة', en: 'One can bequeath entire estate' } },
      { id: 'b', text: { fr: 'Au maximum le tiers des biens', ar: 'الثلث على الأكثر', en: 'At most a third of the estate' } },
      { id: 'c', text: { fr: 'Aucune limite', ar: 'لا حد', en: 'No limit' } },
      { id: 'd', text: { fr: 'Seulement aux non-musulmans', ar: 'فقط لغير المسلمين', en: 'Only to non-Muslims' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'À Sa\'d, qui voulait léguer davantage : « Le tiers, et le tiers c\'est beaucoup » (al-Bukhārī 2742).',
      ar: 'قال النبي ﷺ لسعد: « الثُّلُثُ وَالثُّلُثُ كَثِيرٌ » (البخاري 2742).',
      en: 'To Sa\'d, who wanted to bequeath more: "A third, and a third is a lot" (al-Bukhārī 2742).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'heritage',
  },
];

// ============================================
// Questions - Filiation et Allaitement
// ============================================

const filiationQuestions: ExamQuestion[] = [
  {
    id: 'famille-filiation-001',
    question: {
      fr: 'Combien de tétées établissent la parenté de lait (Rada\'a) ?',
      ar: 'كم رضعة تُثبت حرمة الرضاع؟',
      en: 'How many breastfeedings establish milk kinship (Rada\'a)?',
    },
    options: [
      { id: 'a', text: { fr: 'Cinq tétées connues', ar: 'خمس رضعات معلومات', en: 'Five known feedings' } },
      { id: 'b', text: { fr: 'Une seule suffit', ar: 'رضعة واحدة تكفي', en: 'One is enough' } },
      { id: 'c', text: { fr: '10 tétées', ar: '10 رضعات', en: '10 feedings' } },
      { id: 'd', text: { fr: 'Aucune limite', ar: 'لا حد', en: 'No limit' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '\'Ā\'isha : il avait été révélé « dix tétées connues qui rendent interdit », puis elles furent abrogées par cinq tétées connues (Muslim 1452) ; « une ou deux succions ne rendent pas interdit » (Muslim 1450).',
      ar: 'قالت عائشة: « عَشْرُ رَضَعَاتٍ مَعْلُومَاتٍ يُحَرِّمْنَ ثُمَّ نُسِخْنَ بِخَمْسٍ مَعْلُومَاتٍ » (مسلم 1452)، و« لاَ تُحَرِّمُ الْمَصَّةُ وَالْمَصَّتَانِ » (مسلم 1450).',
      en: '\'Ā\'isha: it had been revealed "ten known feedings make unlawful", then they were abrogated by five known feedings (Muslim 1452); "one or two sucks do not make unlawful" (Muslim 1450).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'filiation',
  },
  {
    id: 'famille-filiation-002',
    question: {
      fr: 'L\'adoption (Tabanni) dans le sens occidental est-elle permise en Islam ?',
      ar: 'هل التبني بالمفهوم الغربي جائز في الإسلام؟',
      en: 'Is adoption (Tabanni) in the Western sense permitted in Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, totalement permise', ar: 'نعم، جائز تمامًا', en: 'Yes, totally permitted' } },
      { id: 'b', text: { fr: 'Seulement pour les orphelins', ar: 'للأيتام فقط', en: 'Only for orphans' } },
      { id: 'c', text: { fr: 'Non pour la filiation fictive ; Oui pour la Kafala (prise en charge sans changer la filiation)', ar: 'لا للنسب الوهمي؛ نعم للكفالة (الرعاية دون تغيير النسب)', en: 'No for fictitious lineage; Yes for Kafala (care without changing lineage)' } },
      { id: 'd', text: { fr: 'Seulement pour les garçons', ar: 'للذكور فقط', en: 'Only for boys' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Appelez-les du nom de leurs pères : c\'est plus équitable devant Allah » [Al-Ahzab : 5] ; on appelait Zayd « Zayd ibn Muḥammad » jusqu\'à la révélation de ce verset (al-Bukhārī 4782).',
      ar: '﴿ ادْعُوهُمْ لِآبَائِهِمْ هُوَ أَقْسَطُ عِنْدَ اللَّهِ ﴾ [الأحزاب: 5]، وكانوا يدعون زيدا زيد بن محمد حتى نزلت (البخاري 4782).',
      en: '"Call them by [the names of] their fathers; it is more just in the sight of Allah" [Al-Ahzab : 5]; Zayd was called "Zayd ibn Muḥammad" until this verse was revealed (al-Bukhārī 4782).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'filiation',
  },
];

// ============================================
// Questions - 'Iddah (Période d'attente) - NOUVEAU
// ============================================

const iddahQuestions: ExamQuestion[] = [
  {
    id: 'famille-iddah-001',
    question: {
      fr: 'Qu\'est-ce que la \'Iddah ?',
      ar: 'ما هي العدة؟',
      en: 'What is the \'Iddah?',
    },
    options: [
      { id: 'a', text: { fr: 'Période d\'attente obligatoire après divorce ou décès du mari avant remariage', ar: 'فترة انتظار واجبة بعد الطلاق أو وفاة الزوج قبل الزواج مجددًا', en: 'Mandatory waiting period after divorce or husband\'s death before remarriage' } },
      { id: 'b', text: { fr: 'Le temps des fiançailles', ar: 'فترة الخطوبة', en: 'Engagement period' } },
      { id: 'c', text: { fr: 'La cérémonie de mariage', ar: 'حفل الزفاف', en: 'Wedding ceremony' } },
      { id: 'd', text: { fr: 'La période de grossesse', ar: 'فترة الحمل', en: 'Pregnancy period' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Divorcées : « trois menstrues » [Al-Baqara : 228] ; veuves : quatre mois et dix jours [Al-Baqara : 234]. Pendant cette période, « leurs époux seront plus en droit de les reprendre » [Al-Baqara : 228].',
      ar: '﴿ وَالْمُطَلَّقَاتُ يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ ثَلَاثَةَ قُرُوءٍ ﴾ [البقرة: 228]، والمتوفى عنها أربعة أشهر وعشرا [البقرة: 234].',
      en: 'Divorced women: "three periods" [Al-Baqara : 228]; widows: four months and ten days [Al-Baqara : 234]. During this period, "their husbands have more right to take them back" [Al-Baqara : 228].',
    },
    points: 2,
    difficulty: 'easy',
    category: 'iddah',
  },
  {
    id: 'famille-iddah-002',
    question: {
      fr: 'Quelle est la durée de la \'Iddah pour une femme divorcée qui a des menstruations ?',
      ar: 'كم مدة عدة المطلقة التي تحيض؟',
      en: 'What is the \'Iddah duration for a divorced woman who menstruates?',
    },
    options: [
      { id: 'a', text: { fr: 'Un mois', ar: 'شهر واحد', en: 'One month' } },
      { id: 'b', text: { fr: 'Trois cycles menstruels (Quru\')', ar: 'ثلاثة قروء', en: 'Three menstrual cycles (Quru\')' } },
      { id: 'c', text: { fr: 'Six mois', ar: 'ستة أشهر', en: 'Six months' } },
      { id: 'd', text: { fr: 'Un an', ar: 'سنة', en: 'One year' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Et les femmes divorcées doivent observer un délai d\'attente de trois menstrues » [Al-Baqara : 228].',
      ar: '﴿ وَالْمُطَلَّقَاتُ يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ ثَلَاثَةَ قُرُوءٍ ﴾ [البقرة: 228].',
      en: '"Divorced women remain in waiting for three periods" [Al-Baqara : 228].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'iddah',
  },
  {
    id: 'famille-iddah-003',
    question: {
      fr: 'Quelle est la \'Iddah d\'une veuve (mari décédé) ?',
      ar: 'ما عدة المتوفى عنها زوجها؟',
      en: 'What is the \'Iddah for a widow (husband deceased)?',
    },
    options: [
      { id: 'a', text: { fr: 'Trois mois', ar: 'ثلاثة أشهر', en: 'Three months' } },
      { id: 'b', text: { fr: 'Pas de \'Iddah', ar: 'لا عدة', en: 'No \'Iddah' } },
      { id: 'c', text: { fr: 'Quatre mois et dix jours', ar: 'أربعة أشهر وعشرة أيام', en: 'Four months and ten days' } },
      { id: 'd', text: { fr: 'Un an', ar: 'سنة كاملة', en: 'One year' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Ceux des vôtres que la mort frappe et qui laissent des épouses : celles-ci doivent observer une période d\'attente de quatre mois et dix jours » [Al-Baqara : 234] ; enceinte, son terme est l\'accouchement [At-Talaq : 4] (Muslim 1484).',
      ar: '﴿ وَالَّذِينَ يُتَوَفَّوْنَ مِنْكُمْ وَيَذَرُونَ أَزْوَاجًا يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ أَرْبَعَةَ أَشْهُرٍ وَعَشْرًا ﴾ [البقرة: 234]، والحامل أجلها وضع الحمل [الطلاق: 4] (مسلم 1484).',
      en: '"And those who are taken in death among you and leave wives behind - they, [the wives, shall] wait four months and ten [days]" [Al-Baqara : 234]; if pregnant, her term is childbirth [At-Talaq : 4] (Muslim 1484).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'iddah',
  },
];

// ============================================
// Questions - Khul' (Demande de divorce par la femme) - NOUVEAU
// ============================================

const khulQuestions: ExamQuestion[] = [
  {
    id: 'famille-khul-001',
    question: {
      fr: 'Qu\'est-ce que le Khul\' ?',
      ar: 'ما هو الخلع؟',
      en: 'What is Khul\'?',
    },
    options: [
      { id: 'a', text: { fr: 'Divorce à l\'initiative de la femme en restituant une compensation (souvent le Mahr)', ar: 'طلاق بطلب الزوجة مقابل تعويض (غالبًا المهر)', en: 'Divorce initiated by wife by returning compensation (often the Mahr)' } },
      { id: 'b', text: { fr: 'Divorce à l\'initiative du mari', ar: 'طلاق بطلب الزوج', en: 'Divorce initiated by husband' } },
      { id: 'c', text: { fr: 'Annulation du mariage par le juge', ar: 'فسخ العقد من القاضي', en: 'Marriage annulment by judge' } },
      { id: 'd', text: { fr: 'Séparation temporaire', ar: 'انفصال مؤقت', en: 'Temporary separation' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« …alors ils ne commettent aucun péché si la femme se rachète avec quelque bien » [Al-Baqara : 229] ; la femme de Thābit ibn Qays rendit le jardin (al-Bukhārī 5273).',
      ar: '﴿ فَلَا جُنَاحَ عَلَيْهِمَا فِيمَا افْتَدَتْ بِهِ ﴾ [البقرة: 229]، وردّت امرأة ثابت بن قيس الحديقة (البخاري 5273).',
      en: '"…then there is no blame upon either of them concerning that by which she ransoms herself" [Al-Baqara : 229]; Thābit ibn Qays\'s wife gave back the garden (al-Bukhārī 5273).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'khul',
  },
  {
    id: 'famille-khul-002',
    question: {
      fr: 'Quelle était la plainte de la femme de Thābit ibn Qays ?',
      ar: 'ما كانت شكوى امرأة ثابت بن قيس؟',
      en: 'What was the complaint of Thābit ibn Qays\'s wife?',
    },
    options: [
      { id: 'a', text: { fr: 'Il la frappait', ar: 'كان يضربها', en: 'He beat her' } },
      { id: 'b', text: { fr: 'Il ne lui donnait pas d\'entretien', ar: 'لا ينفق عليها', en: 'He did not provide for her' } },
      { id: 'c', text: { fr: 'Elle ne lui reprochait rien dans son caractère ni sa religion, mais craignait l\'ingratitude en restant', ar: 'ما تعتب عليه في خلق ولا دين، ولكنها تكره الكفر في الإسلام', en: 'She reproached him nothing in character or religion, but feared ingratitude if she stayed' } },
      { id: 'd', text: { fr: 'Il était parti en voyage', ar: 'كان مسافرا', en: 'He had gone travelling' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Je ne lui reproche rien, ni dans son caractère ni dans sa religion, mais je crains l\'ingratitude dans l\'Islam. » Le Prophète ﷺ lui demanda : « Rends-tu son jardin ? » (al-Bukhārī 5273).',
      ar: 'قالت: « مَا أَعْتِبُ عَلَيْهِ فِي خُلُقٍ وَلاَ دِينٍ، وَلَكِنِّي أَكْرَهُ الْكُفْرَ فِي الإِسْلاَمِ » (البخاري 5273).',
      en: '"I do not blame him in character or religion, but I dislike ingratitude in Islam." The Prophet ﷺ asked her: "Will you give back his garden?" (al-Bukhārī 5273).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'khul',
  },
];

// ============================================
// Questions - Types de Talaq (Divorce) - NOUVEAU
// ============================================

const typeTalaqQuestions: ExamQuestion[] = [
  {
    id: 'famille-talaq-type-001',
    question: {
      fr: 'Quelle est la différence entre Talaq Raj\'i et Talaq Ba\'in ?',
      ar: 'ما الفرق بين الطلاق الرجعي والبائن؟',
      en: 'What is the difference between Talaq Raj\'i and Talaq Ba\'in?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucune différence', ar: 'لا فرق', en: 'No difference' } },
      { id: 'b', text: { fr: 'Raj\'i : le mari peut reprendre sa femme pendant la \'Iddah sans nouveau contrat ; Ba\'in : nouveau contrat requis', ar: 'الرجعي: يمكن للزوج مراجعة زوجته في العدة دون عقد جديد؛ البائن: يتطلب عقدًا جديدًا', en: 'Raj\'i: husband can take wife back during \'Iddah without new contract; Ba\'in: new contract required' } },
      { id: 'c', text: { fr: 'Raj\'i est interdit', ar: 'الرجعي محرم', en: 'Raj\'i is forbidden' } },
      { id: 'd', text: { fr: 'Ba\'in n\'existe pas', ar: 'البائن غير موجود', en: 'Ba\'in doesn\'t exist' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Révocable : « leurs époux seront plus en droit de les reprendre pendant cette période » [Al-Baqara : 228] ; après le troisième divorce, elle ne lui est plus licite avant d\'avoir épousé un autre [Al-Baqara : 230] ; après la \'idda, il faut un nouveau mariage [Al-Baqara : 232].',
      ar: '﴿ وَبُعُولَتُهُنَّ أَحَقُّ بِرَدِّهِنَّ فِي ذَٰلِكَ ﴾ [البقرة: 228]، وبعد الثالثة لا تحل حتى تنكح زوجا غيره [البقرة: 230]، وبعد العدة بعقد جديد [البقرة: 232].',
      en: 'Revocable: "their husbands have more right to take them back in this [period]" [Al-Baqara : 228]; after the third divorce she is not lawful to him until she marries another [Al-Baqara : 230]; after the \'idda, a new marriage is needed [Al-Baqara : 232].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'divorce-types',
  },
  {
    id: 'famille-talaq-type-002',
    question: {
      fr: 'Qu\'est-ce que le Talaq Sunni (selon la Sunna) ?',
      ar: 'ما هو الطلاق السني؟',
      en: 'What is Talaq Sunni (according to Sunnah)?',
    },
    options: [
      { id: 'a', text: { fr: 'Prononcer 3 divorces d\'un coup', ar: 'إيقاع ثلاث طلقات دفعة واحدة', en: 'Pronouncing 3 divorces at once' } },
      { id: 'b', text: { fr: 'Divorcer pendant les menstrues', ar: 'الطلاق أثناء الحيض', en: 'Divorcing during menstruation' } },
      { id: 'c', text: { fr: 'Un seul divorce pendant la pureté (sans rapport), puis laisser passer la \'Iddah', ar: 'طلقة واحدة في طهر لم يمسها فيه، ثم تركها حتى تنقضي العدة', en: 'One divorce during purity (without intercourse), then let \'Iddah pass' } },
      { id: 'd', text: { fr: 'Divorcer en colère', ar: 'الطلاق في الغضب', en: 'Divorcing in anger' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Ibn \'Umar divorça pendant les règles : « Ordonne-lui de la reprendre, puis de la garder jusqu\'à ce qu\'elle soit pure, puis qu\'elle ait ses règles, puis qu\'elle soit pure ; ensuite, s\'il veut, il divorce avant de la toucher » (al-Bukhārī 5251, Muslim 1471) ; « répudiez-les conformément à leur période d\'attente prescrite » [At-Talaq : 1].',
      ar: 'قال النبي ﷺ: « مُرْهُ فَلْيُرَاجِعْهَا، ثُمَّ لِيُمْسِكْهَا حَتَّى تَطْهُرَ، ثُمَّ تَحِيضَ، ثُمَّ تَطْهُرَ » (البخاري 5251، مسلم 1471)، ﴿ فَطَلِّقُوهُنَّ لِعِدَّتِهِنَّ ﴾ [الطلاق: 1].',
      en: 'Ibn \'Umar divorced during menses: "Tell him to take her back, then keep her until she becomes pure, then menstruates, then becomes pure; then, if he wishes, he divorces before touching her" (al-Bukhārī 5251, Muslim 1471); "divorce them for [the commencement of] their waiting period" [At-Talaq : 1].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'divorce-types',
  },
];

// ============================================
// Questions - Mariage Moderne
// ============================================

const mariageModerneQuestions: ExamQuestion[] = [
  {
    id: 'famille-mariage-moderne-001',
    question: {
      fr: 'Un mariage conclu par visioconférence : que dit l\'Académie internationale du fiqh islamique ?',
      ar: 'عقد النكاح عبر الاتصال المرئي: ماذا قرر مجمع الفقه الإسلامي الدولي؟',
      en: 'A marriage concluded by videoconference: what does the International Islamic Fiqh Academy say?',
    },
    options: [
      { id: 'a', text: { fr: 'Qu\'il est valide comme tout contrat à distance', ar: 'يصح كسائر العقود عن بعد', en: 'That it is valid like any distance contract' } },
      { id: 'b', text: { fr: 'Que les règles des contrats à distance ne s\'appliquent pas au mariage, qui exige des témoins', ar: 'قواعد العقد بوسائل الاتصال لا تشمل النكاح لاشتراط الإشهاد فيه', en: 'That the rules of distance contracts do not apply to marriage, which requires witnesses' } },
      { id: 'c', text: { fr: 'Qu\'elle n\'en a jamais parlé', ar: 'لم تتكلم فيه', en: 'That it never spoke of it' } },
      { id: 'd', text: { fr: 'Qu\'il suffit d\'un message écrit', ar: 'تكفي رسالة مكتوبة', en: 'That a written message suffices' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'l\'Académie internationale du fiqh islamique a fixé les règles des contrats conclus par les moyens de communication modernes, puis précisé qu\'elles ne s\'appliquent pas au mariage, parce que le mariage exige des témoins (résolution n° 52, 6ᵉ session, Djeddah, 1990).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي أن القواعد السابقة لا تشمل النكاح لاشتراط الإشهاد فيه (القرار رقم 52، الدورة السادسة، جدة، 1990).',
      en: 'the International Islamic Fiqh Academy set the rules for contracts concluded by modern means of communication, then specified that they do not apply to marriage, because marriage requires witnesses (resolution no. 52, 6th session, Jeddah, 1990).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'mariage-moderne',
  },
  {
    id: 'famille-mariage-moderne-002',
    question: {
      fr: 'Le mariage d\'un musulman avec une femme des Gens du Livre (Kitabiya : juive/chrétienne) est-il permis ?',
      ar: 'هل يجوز زواج المسلم من كتابية (يهودية/مسيحية)؟',
      en: 'Is a Muslim man\'s marriage to a woman of People of the Book (Kitabiya: Jewish/Christian) permitted?',
    },
    options: [
      { id: 'a', text: { fr: 'Interdit absolument', ar: 'محرم مطلقاً', en: 'Absolutely forbidden' } },
      { id: 'b', text: { fr: 'Permis par le Coran (Al-Ma\'ida 5) ; la Sunna oriente le choix vers la religion', ar: 'أباحه القرآن (المائدة 5)، والسنة ترشد إلى ذات الدين', en: 'Permitted by the Quran (Al-Ma\'ida 5); the Sunna guides the choice towards religion' } },
      { id: 'c', text: { fr: 'Permis uniquement en terre non-musulmane', ar: 'جائز فقط في بلاد غير المسلمين', en: 'Permitted only in non-Muslim lands' } },
      { id: 'd', text: { fr: 'Permis mais elle doit se convertir avant le mariage', ar: 'جائز لكن يجب أن تسلم قبل الزواج', en: 'Permitted but she must convert before marriage' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« (Vous sont permises) les femmes vertueuses d\'entre les croyantes, et les femmes vertueuses d\'entre les gens qui ont reçu le Livre avant vous » [Al-Ma\'ida : 5] ; et la Sunna oriente le choix : « choisis celle qui a la religion » (al-Bukhārī 5090, Muslim 1466).',
      ar: '﴿ وَالْمُحْصَنَاتُ مِنَ الْمُؤْمِنَاتِ وَالْمُحْصَنَاتُ مِنَ الَّذِينَ أُوتُوا الْكِتَابَ مِنْ قَبْلِكُمْ ﴾ [المائدة: 5]، و« فَاظْفَرْ بِذَاتِ الدِّينِ » (البخاري 5090، مسلم 1466).',
      en: '"And [lawful in marriage are] chaste women from among the believers and chaste women from among those who were given the Scripture before you" [Al-Ma\'ida : 5]; and the Sunna guides the choice: "choose the one with religion" (al-Bukhārī 5090, Muslim 1466).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'mariage-moderne',
  },
  {
    id: 'famille-mariage-moderne-003',
    question: {
      fr: 'Qu\'est-ce que le Nikah al-Mut\'ah (mariage temporaire) et quelle est sa position en Islam sunnite ?',
      ar: 'ما هو نكاح المتعة وما حكمه في الإسلام السني؟',
      en: 'What is Nikah al-Mut\'ah (temporary marriage) and what is its position in Sunni Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'Permis selon toutes les écoles sunnites', ar: 'جائز عند جميع المذاهب السنية', en: 'Permitted by all Sunni schools' } },
      { id: 'b', text: { fr: 'Permis un temps, puis interdit par le Prophète ﷺ jusqu\'au Jour de la Résurrection', ar: 'أُذن فيه ثم حرّمه النبي ﷺ إلى يوم القيامة', en: 'Permitted for a time, then forbidden by the Prophet ﷺ until the Day of Resurrection' } },
      { id: 'c', text: { fr: 'Valide pour voyageurs uniquement', ar: 'صحيح للمسافرين فقط', en: 'Valid for travelers only' } },
      { id: 'd', text: { fr: 'Recommandé pour éviter la fornication', ar: 'مستحب لتجنب الزنا', en: 'Recommended to avoid fornication' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Sabra al-Juhanī entendit le Prophète ﷺ dire : « Je vous avais permis le mariage temporaire, et Allah l\'a interdit jusqu\'au Jour de la Résurrection » (Muslim 1406) ; \'Alī rapporte qu\'il l\'interdit le jour de Khaybar (al-Bukhārī 4216, Muslim 1407).',
      ar: 'قال النبي ﷺ: إني قد كنت أذنت لكم في الاستمتاع من النساء، وإن الله قد حرم ذلك إلى يوم القيامة (مسلم 1406)، ونهى عنها يوم خيبر (البخاري 4216، مسلم 1407).',
      en: 'Sabra al-Juhanī heard the Prophet ﷺ say: "I had permitted you temporary marriage, and Allah has forbidden it until the Day of Resurrection" (Muslim 1406); \'Alī reports that he forbade it on the day of Khaybar (al-Bukhārī 4216, Muslim 1407).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'mariage-moderne',
  },
  {
    id: 'famille-mariage-moderne-004',
    question: {
      fr: 'Une épouse pose une condition licite dans son contrat de mariage (poursuivre ses études, par exemple). Que dit le hadith ?',
      ar: 'اشترطت الزوجة في العقد شرطا مباحا (كإتمام دراستها). ماذا ورد في الحديث؟',
      en: 'A wife sets a lawful condition in her marriage contract (continuing her studies, for example). What does the hadith say?',
    },
    options: [
      { id: 'a', text: { fr: 'Les conditions n\'ont aucune valeur dans le mariage', ar: 'لا قيمة للشروط في النكاح', en: 'Conditions have no value in marriage' } },
      { id: 'b', text: { fr: '« Les conditions les plus dignes d\'être honorées sont celles par lesquelles vous rendez licites les rapports »', ar: 'أحق الشروط أن توفوا به ما استحللتم به الفروج', en: '"The conditions most worthy of fulfilment are those by which you make intimacy lawful"' } },
      { id: 'c', text: { fr: 'Seul le tuteur peut poser des conditions', ar: 'لا يشترط إلا الولي', en: 'Only the guardian may set conditions' } },
      { id: 'd', text: { fr: 'Toute condition annule le mariage', ar: 'كل شرط يبطل النكاح', en: 'Any condition voids the marriage' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Les conditions les plus dignes d\'être honorées sont celles par lesquelles vous rendez licites les rapports » (al-Bukhārī 2721, Muslim 1418).',
      ar: 'قال النبي ﷺ: « أَحَقُّ الشُّرُوطِ أَنْ تُوفُوا بِهِ مَا اسْتَحْلَلْتُمْ بِهِ الْفُرُوجَ » (البخاري 2721، مسلم 1418).',
      en: '"The conditions most worthy of fulfilment are those by which you make intimacy lawful" (al-Bukhārī 2721, Muslim 1418).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'mariage-moderne',
  },
  {
    id: 'famille-mariage-moderne-005',
    question: {
      fr: 'Le mariage forcé (Ijbar) sans consentement de la femme est-il valide ?',
      ar: 'هل الزواج بالإجبار بدون رضا المرأة صحيح؟',
      en: 'Is forced marriage (Ijbar) without woman\'s consent valid?',
    },
    options: [
      { id: 'a', text: { fr: 'Valide si le père décide pour sa fille vierge', ar: 'صحيح إن قرر الأب لابنته البكر', en: 'Valid if father decides for virgin daughter' } },
      { id: 'b', text: { fr: 'Invalide - Le Prophète a annulé un mariage forcé et dit "la vierge doit être consultée"', ar: 'باطل - النبي فسخ نكاح مُكرَهة وقال "البكر تُستأذن"', en: 'Invalid - Prophet annulled forced marriage and said "virgin must be consulted"' } },
      { id: 'c', text: { fr: 'Valide uniquement pour femmes mineures', ar: 'صحيح فقط للقاصرات', en: 'Valid only for minor females' } },
      { id: 'd', text: { fr: 'Valide si les deux familles sont d\'accord', ar: 'صحيح إن وافقت العائلتان', en: 'Valid if both families agree' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« La femme qui a déjà été mariée n\'est mariée qu\'après avoir été consultée, et la vierge n\'est mariée qu\'après avoir donné sa permission » (al-Bukhārī 5136) ; le Prophète ﷺ annula le mariage imposé à Khansā\' bint Khidhām (al-Bukhārī 5138).',
      ar: 'قال النبي ﷺ: لا تُنكح الأيم حتى تُستأمر، ولا تُنكح البكر حتى تُستأذن (البخاري 5136)، وردّ نكاح خنساء بنت خذام (البخاري 5138).',
      en: '"A previously married woman is not married until she is consulted, and a virgin is not married until she gives her permission" (al-Bukhārī 5136); the Prophet ﷺ annulled the marriage imposed on Khansā\' bint Khidhām (al-Bukhārī 5138).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'mariage-moderne',
  },
  {
    id: 'famille-mariage-moderne-006',
    question: {
      fr: 'Qu\'est-ce que le mariage shighār, interdit par le Prophète ﷺ ?',
      ar: 'ما نكاح الشغار الذي نهى عنه النبي ﷺ؟',
      en: 'What is the shighār marriage forbidden by the Prophet ﷺ?',
    },
    options: [
      { id: 'a', text: { fr: 'Un homme marie sa fille à un autre à condition que celui-ci lui marie la sienne, sans dot entre eux', ar: 'أن يزوج الرجل ابنته على أن يزوجه الآخر ابنته ليس بينهما صداق', en: 'A man marries his daughter to another on condition that the other marries him his own, with no dowry between them' } },
      { id: 'b', text: { fr: 'Un mariage sans fête', ar: 'نكاح بلا وليمة', en: 'A marriage without a celebration' } },
      { id: 'c', text: { fr: 'Un mariage avec une veuve', ar: 'نكاح الأرملة', en: 'A marriage with a widow' } },
      { id: 'd', text: { fr: 'Un mariage le vendredi', ar: 'النكاح يوم الجمعة', en: 'A marriage on Friday' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Le Prophète ﷺ interdit le shighār : « qu\'un homme marie sa fille à condition que l\'autre lui marie sa fille, sans dot entre eux » (al-Bukhārī 5112, Muslim 1415).',
      ar: 'نهى رسول الله ﷺ عن الشغار، « وَالشِّغَارُ أَنْ يُزَوِّجَ الرَّجُلُ ابْنَتَهُ عَلَى أَنْ يُزَوِّجَهُ الآخَرُ ابْنَتَهُ، لَيْسَ بَيْنَهُمَا صَدَاقٌ » (البخاري 5112، مسلم 1415).',
      en: 'The Prophet ﷺ forbade shighār: "that a man marries his daughter on condition that the other marries him his daughter, with no dowry between them" (al-Bukhārī 5112, Muslim 1415).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'mariage-moderne',
  },
  {
    id: 'famille-mariage-moderne-007',
    question: {
      fr: 'Quel critère le Prophète ﷺ met-il en avant dans le choix d\'une épouse ?',
      ar: 'ما المعيار الذي قدّمه النبي ﷺ في اختيار الزوجة؟',
      en: 'Which criterion did the Prophet ﷺ put first in choosing a wife?',
    },
    options: [
      { id: 'a', text: { fr: 'La richesse avant tout', ar: 'المال قبل كل شيء', en: 'Wealth above all' } },
      { id: 'b', text: { fr: 'La beauté seulement', ar: 'الجمال وحده', en: 'Beauty only' } },
      { id: 'c', text: { fr: 'La religion : « Choisis celle qui a la religion »', ar: 'الدين: فاظفر بذات الدين', en: 'Religion: "Choose the one with religion"' } },
      { id: 'd', text: { fr: 'Le rang social', ar: 'الحسب وحده', en: 'Social rank' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« On épouse une femme pour quatre choses : ses biens, son rang, sa beauté et sa religion. Choisis celle qui a la religion, que tes mains soient couvertes de poussière ! » (al-Bukhārī 5090, Muslim 1466).',
      ar: 'قال النبي ﷺ: « تُنْكَحُ الْمَرْأَةُ لأَرْبَعٍ لِمَالِهَا وَلِحَسَبِهَا وَجَمَالِهَا وَلِدِينِهَا، فَاظْفَرْ بِذَاتِ الدِّينِ تَرِبَتْ يَدَاكَ » (البخاري 5090، مسلم 1466).',
      en: '"A woman is married for four things: her wealth, her lineage, her beauty and her religion. Choose the one with religion, may your hands be covered in dust!" (al-Bukhārī 5090, Muslim 1466).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'mariage-moderne',
  },
  {
    id: 'famille-mariage-moderne-008',
    question: {
      fr: 'Un homme peut-il demander en mariage une femme déjà demandée par un autre ?',
      ar: 'هل يخطب الرجل على خطبة أخيه؟',
      en: 'May a man propose to a woman already proposed to by another?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, sans restriction', ar: 'نعم بلا قيد', en: 'Yes, without restriction' } },
      { id: 'b', text: { fr: 'Non, jusqu\'à ce que le premier épouse ou renonce', ar: 'لا، حتى ينكح الأول أو يترك', en: 'No, until the first marries or withdraws' } },
      { id: 'c', text: { fr: 'Seulement s\'il est plus riche', ar: 'إن كان أغنى فقط', en: 'Only if he is richer' } },
      { id: 'd', text: { fr: 'Seulement avec l\'accord du juge', ar: 'بإذن القاضي فقط', en: 'Only with the judge\'s consent' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Que nul ne demande en mariage une femme déjà demandée par son frère, jusqu\'à ce que le prétendant épouse ou renonce » (al-Bukhārī 5144). Les fiançailles ne sont pas le mariage : l\'isolement reste interdit (al-Bukhārī 5233).',
      ar: 'قال النبي ﷺ: ولا يخطب الرجل على خطبة أخيه حتى ينكح أو يترك (البخاري 5144)، ولا يخلون رجل بامرأة إلا مع ذي محرم (البخاري 5233).',
      en: '"Let no one propose to a woman already proposed to by his brother, until the suitor marries or withdraws" (al-Bukhārī 5144). Engagement is not marriage: being alone together remains forbidden (al-Bukhārī 5233).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'mariage-moderne',
  },
];

// ============================================
// Questions - Droits de la Femme & Violences
// ============================================

const droitsFemmeModerneQuestions: ExamQuestion[] = [
  {
    id: 'famille-femme-001',
    question: {
      fr: 'Quelle est la position de l\'Islam sur la violence conjugale ?',
      ar: 'ما موقف الإسلام من العنف الزوجي؟',
      en: 'What is Islam\'s position on domestic violence?',
    },
    options: [
      { id: 'a', text: { fr: 'Permise en cas de désobéissance majeure', ar: 'مباحة في حال العصيان الكبير', en: 'Permitted in case of major disobedience' } },
      { id: 'b', text: { fr: 'Le Prophète ﷺ n\'a jamais frappé une femme, et il blâma celui qui frappe sa femme comme un esclave', ar: 'ما ضرب النبي ﷺ امرأة قط، وذم من يجلد امرأته جلد العبد', en: 'The Prophet ﷺ never struck a woman, and he blamed one who flogs his wife like a slave' } },
      { id: 'c', text: { fr: 'Permise si légère et sans blessure', ar: 'مباحة إن كانت خفيفة وبلا إصابة', en: 'Permitted if light and without injury' } },
      { id: 'd', text: { fr: 'Obligatoire pour corriger l\'épouse', ar: 'واجبة لتقويم الزوجة', en: 'Mandatory to correct wife' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '\'Ā\'isha : « Le Messager d\'Allah ﷺ n\'a jamais rien frappé de sa main, ni une femme ni un serviteur » (Muslim 2328) ; « Que l\'un de vous ne fouette pas sa femme comme on fouette un esclave, pour s\'unir à elle à la fin de la journée » (al-Bukhārī 4942).',
      ar: 'قالت عائشة: « مَا ضَرَبَ رَسُولُ اللَّهِ ﷺ شَيْئًا قَطُّ بِيَدِهِ وَلاَ امْرَأَةً وَلاَ خَادِمًا » (مسلم 2328)، وقال: لا يجلد أحدكم امرأته جلد العبد ثم يجامعها في آخر اليوم (البخاري 4942).',
      en: '\'Ā\'isha: "The Messenger of Allah ﷺ never struck anything with his hand, neither a woman nor a servant" (Muslim 2328); "Let none of you flog his wife as a slave is flogged, then lie with her at the end of the day" (al-Bukhārī 4942).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'droits-femme',
  },
  {
    id: 'famille-femme-002',
    question: {
      fr: 'Quels droits le Prophète ﷺ rappela-t-il pour les épouses dans son sermon de \'Arafa ?',
      ar: 'ما الحقوق التي ذكرها النبي ﷺ للزوجات في خطبة عرفة؟',
      en: 'What rights did the Prophet ﷺ recall for wives in his sermon at \'Arafa?',
    },
    options: [
      { id: 'a', text: { fr: 'Aucun droit particulier', ar: 'لا حقوق خاصة', en: 'No particular rights' } },
      { id: 'b', text: { fr: 'Leur subsistance et leur habillement, selon l\'usage ; « craignez Allah au sujet des femmes »', ar: 'رزقهن وكسوتهن بالمعروف، واتقوا الله في النساء', en: 'Their provision and clothing according to custom; "fear Allah regarding women"' } },
      { id: 'c', text: { fr: 'Le droit d\'hériter du double', ar: 'أن يرثن الضعف', en: 'The right to inherit double' } },
      { id: 'd', text: { fr: 'L\'obligation de travailler', ar: 'وجوب العمل', en: 'The obligation to work' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Craignez Allah au sujet des femmes… Elles ont droit, de votre part, à leur subsistance et à leur habillement, selon l\'usage » (Muslim 1218).',
      ar: 'قال النبي ﷺ: فاتقوا الله في النساء... « وَلَهُنَّ عَلَيْكُمْ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ » (مسلم 1218).',
      en: '"Fear Allah regarding women… They have the right, from you, to their provision and clothing according to custom" (Muslim 1218).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'droits-femme',
  },
  {
    id: 'famille-femme-003',
    question: {
      fr: 'En cas de discorde grave entre les époux (shiqāq), que prescrit le Coran ?',
      ar: 'إذا خيف الشقاق بين الزوجين، ماذا أمر القرآن؟',
      en: 'In case of serious discord between spouses (shiqāq), what does the Quran prescribe?',
    },
    options: [
      { id: 'a', text: { fr: 'Le divorce immédiat', ar: 'الطلاق فورا', en: 'Immediate divorce' } },
      { id: 'b', text: { fr: 'Ne rien faire', ar: 'لا شيء', en: 'Do nothing' } },
      { id: 'c', text: { fr: 'Un arbitre de la famille de l\'homme et un arbitre de la famille de la femme', ar: 'حكما من أهله وحكما من أهلها', en: 'An arbitrator from the man\'s family and an arbitrator from the woman\'s family' } },
      { id: 'd', text: { fr: 'Un tribunal non musulman', ar: 'محكمة غير إسلامية', en: 'A non-Muslim court' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Si vous craignez le désaccord entre les deux [époux], envoyez alors un arbitre de sa famille à lui, et un arbitre de sa famille à elle. Si les deux veulent la réconciliation, Allah rétablira l\'entente entre eux » [An-Nisa : 35].',
      ar: '﴿ وَإِنْ خِفْتُمْ شِقَاقَ بَيْنِهِمَا فَابْعَثُوا حَكَمًا مِنْ أَهْلِهِ وَحَكَمًا مِنْ أَهْلِهَا إِنْ يُرِيدَا إِصْلَاحًا يُوَفِّقِ اللَّهُ بَيْنَهُمَا ﴾ [النساء: 35].',
      en: '"And if you fear dissension between the two, send an arbitrator from his people and an arbitrator from her people. If they both desire reconciliation, Allah will cause it between them" [An-Nisa : 35].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'droits-femme',
  },
  {
    id: 'famille-femme-004',
    question: {
      fr: 'Comment le Coran ordonne-t-il au mari de se comporter envers son épouse ?',
      ar: 'كيف أمر القرآن الزوج أن يعاشر زوجته؟',
      en: 'How does the Quran command the husband to behave towards his wife?',
    },
    options: [
      { id: 'a', text: { fr: '« Et comportez-vous convenablement envers elles »', ar: 'وعاشروهن بالمعروف', en: '"And live with them in kindness"' } },
      { id: 'b', text: { fr: 'En maître absolu', ar: 'تسلطا مطلقا', en: 'As an absolute master' } },
      { id: 'c', text: { fr: 'Sans lui parler', ar: 'بلا كلام', en: 'Without speaking to her' } },
      { id: 'd', text: { fr: 'Comme envers un serviteur', ar: 'كمعاملة الخادم', en: 'As towards a servant' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et comportez-vous convenablement envers elles. Si vous avez de l\'aversion envers elles durant la vie commune, il se peut que vous ayez de l\'aversion pour une chose où Allah a déposé un grand bien » [An-Nisa : 19].',
      ar: '﴿ وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ ۚ فَإِنْ كَرِهْتُمُوهُنَّ فَعَسَىٰ أَنْ تَكْرَهُوا شَيْئًا وَيَجْعَلَ اللَّهُ فِيهِ خَيْرًا كَثِيرًا ﴾ [النساء: 19].',
      en: '"And live with them in kindness. For if you dislike them - perhaps you dislike a thing and Allah makes therein much good" [An-Nisa : 19].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'droits-femme',
  },
  {
    id: 'famille-femme-005',
    question: {
      fr: 'Le harcèlement psychologique ou l\'abus économique (priver l\'épouse de Nafaqah) sont-ils permis ?',
      ar: 'هل التحرش النفسي أو الإساءة الاقتصادية (حرمان الزوجة من النفقة) مباح؟',
      en: 'Are psychological harassment or economic abuse (depriving wife of Nafaqah) permitted?',
    },
    options: [
      { id: 'a', text: { fr: 'Permis pour corriger la femme', ar: 'مباح لتقويم المرأة', en: 'Permitted to correct woman' } },
      { id: 'b', text: { fr: 'Non : l\'entretien est un droit de l\'épouse, et le priver est un péché', ar: 'لا: النفقة حق للزوجة، ومنعها إثم', en: 'No: maintenance is the wife\'s right, and withholding it is a sin' } },
      { id: 'c', text: { fr: 'Permis si la femme est désobéissante', ar: 'مباح إن كانت المرأة عاصية', en: 'Permitted if woman is disobedient' } },
      { id: 'd', text: { fr: 'Aucune règle sur ce sujet', ar: 'لا حكم في هذا الموضوع', en: 'No ruling on this subject' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'L\'entretien est un droit : « Que celui qui est aisé dépense de sa fortune » [At-Talaq : 7] ; « Prends ce qui te suffit, à toi et à ton enfant, selon l\'usage » (al-Bukhārī 5364) ; « Il suffit comme péché à l\'homme de négliger ceux qu\'il nourrit » (Muslim 996).',
      ar: 'النفقة حق: ﴿ لِيُنْفِقْ ذُو سَعَةٍ مِنْ سَعَتِهِ ﴾ [الطلاق: 7]، و« خُذِي مَا يَكْفِيكِ وَوَلَدَكِ بِالْمَعْرُوفِ » (البخاري 5364)، وكفى بالمرء إثما أن يحبس عمن يملك قوته (مسلم 996).',
      en: 'Maintenance is a right: "Let a man of wealth spend from his wealth" [At-Talaq : 7]; "Take what suffices you and your child, according to custom" (al-Bukhārī 5364); "It is sin enough for a man to withhold provision from those in his charge" (Muslim 996).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'droits-femme',
  },
  {
    id: 'famille-femme-006',
    question: {
      fr: 'Une femme peut-elle demander le divorce si elle est malheureuse (sans violence physique) ?',
      ar: 'هل يمكن للمرأة طلب الطلاق إن كانت تعيسة (بدون عنف جسدي)؟',
      en: 'Can a woman request divorce if she is unhappy (without physical violence)?',
    },
    options: [
      { id: 'a', text: { fr: 'Non - elle doit rester quel que soit son état', ar: 'لا - يجب عليها البقاء مهما كان حالها', en: 'No - she must stay regardless of her state' } },
      { id: 'b', text: { fr: 'Oui via Khul\' (divorce par compensation) - rend la dot et se libère', ar: 'نعم عبر الخلع - ترد المهر وتتحرر', en: 'Yes via Khul\' (compensatory divorce) - returns dowry and frees herself' } },
      { id: 'c', text: { fr: 'Uniquement si mari accepte gracieusement', ar: 'فقط إن وافق الزوج طواعية', en: 'Only if husband graciously agrees' } },
      { id: 'd', text: { fr: 'Jamais permis selon toutes les écoles', ar: 'غير مباح أبداً عند جميع المذاهب', en: 'Never permitted according to all schools' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'La femme de Thābit ibn Qays ne lui reprochait rien mais ne pouvait plus vivre avec lui : elle rendit le jardin et il la libéra d\'un divorce (al-Bukhārī 5273) ; « ils ne commettent aucun péché si la femme se rachète avec quelque bien » [Al-Baqara : 229].',
      ar: 'لم تعتب امرأة ثابت بن قيس عليه في خلق ولا دين، فردّت الحديقة وطلّقها (البخاري 5273)، ﴿ فَلَا جُنَاحَ عَلَيْهِمَا فِيمَا افْتَدَتْ بِهِ ﴾ [البقرة: 229].',
      en: 'Thābit ibn Qays\'s wife had nothing against him but could no longer live with him: she gave back the garden and he released her with a divorce (al-Bukhārī 5273); "there is no blame upon either of them concerning that by which she ransoms herself" [Al-Baqara : 229].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'droits-femme',
  },
  {
    id: 'famille-femme-007',
    question: {
      fr: 'Une femme mariée conserve-t-elle le droit de propriété sur ses biens personnels et revenus ?',
      ar: 'هل تحتفظ المرأة المتزوجة بحق الملكية على أموالها الشخصية ودخلها؟',
      en: 'Does a married woman retain property rights over her personal assets and income?',
    },
    options: [
      { id: 'a', text: { fr: 'Non - tous ses biens passent au mari', ar: 'لا - جميع أموالها تنتقل للزوج', en: 'No - all her assets transfer to husband' } },
      { id: 'b', text: { fr: 'Oui : elle garde ses biens et son mahr ; l\'entretien du foyer incombe au mari', ar: 'نعم: لها مالها ومهرها، والنفقة على الزوج', en: 'Yes: she keeps her property and her mahr; household maintenance falls on the husband' } },
      { id: 'c', text: { fr: 'Seulement ce qu\'elle avait avant le mariage', ar: 'فقط ما كانت تملكه قبل الزواج', en: 'Only what she had before marriage' } },
      { id: 'd', text: { fr: 'Le mari décide comment elle utilise son argent', ar: 'الزوج يقرر كيف تستخدم مالها', en: 'Husband decides how she uses her money' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Aux hommes la part qu\'ils ont acquise, et aux femmes la part qu\'elles ont acquise » [An-Nisa : 32] ; le mahr lui appartient [An-Nisa : 4], et c\'est au mari d\'assurer l\'entretien (al-Bukhārī 5364).',
      ar: '﴿ لِلرِّجَالِ نَصِيبٌ مِمَّا اكْتَسَبُوا ۖ وَلِلنِّسَاءِ نَصِيبٌ مِمَّا اكْتَسَبْنَ ﴾ [النساء: 32]، والمهر لها [النساء: 4]، والنفقة على الزوج (البخاري 5364).',
      en: '"For men is a share of what they have earned, and for women is a share of what they have earned" [An-Nisa : 32]; the mahr is hers [An-Nisa : 4], and maintenance falls on the husband (al-Bukhārī 5364).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'droits-femme',
  },
];

// ============================================
// Questions - Divorce Moderne
// ============================================

const divorceModerneQuestions: ExamQuestion[] = [
  {
    id: 'famille-divorce-moderne-001',
    question: {
      fr: 'Un homme pense en lui-même à divorcer, sans le dire ni l\'écrire. Son divorce compte-t-il ?',
      ar: 'حدّث رجل نفسه بالطلاق ولم يتكلم به ولم يكتبه. هل يقع؟',
      en: 'A man thinks to himself of divorcing, without saying or writing it. Does it count?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, dès qu\'il y pense', ar: 'نعم بمجرد التفكير', en: 'Yes, as soon as he thinks it' } },
      { id: 'b', text: { fr: 'Non : Allah a pardonné ce que l\'âme se dit, tant qu\'on ne l\'a pas fait ou dit', ar: 'لا، تجاوز الله عما حدثت به الأنفس ما لم تعمل أو تتكلم', en: 'No: Allah has pardoned what the soul says to itself, as long as it is not acted upon or spoken' } },
      { id: 'c', text: { fr: 'Seulement s\'il y pense trois fois', ar: 'إن فكر ثلاثا', en: 'Only if he thinks it three times' } },
      { id: 'd', text: { fr: 'Cela dépend de la femme', ar: 'يتوقف على الزوجة', en: 'It depends on the wife' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Allah a pardonné à ma communauté ce que leur âme leur suggère, tant qu\'ils ne l\'ont pas fait ou dit » (al-Bukhārī 5269, Muslim 127).',
      ar: 'قال النبي ﷺ: « إِنَّ اللَّهَ تَجَاوَزَ عَنْ أُمَّتِي مَا حَدَّثَتْ بِهِ أَنْفُسَهَا، مَا لَمْ تَعْمَلْ أَوْ تَتَكَلَّمْ » (البخاري 5269، مسلم 127).',
      en: '"Allah has pardoned my community what their souls whisper to them, as long as they do not act on it or speak of it" (al-Bukhārī 5269, Muslim 127).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'divorce-moderne',
  },
  {
    id: 'famille-divorce-moderne-002',
    question: {
      fr: 'Ibn \'Umar avait divorcé pendant les règles et dut reprendre sa femme. Ce divorce lui fut-il compté ?',
      ar: 'طلق ابن عمر امرأته وهي حائض فأُمر بمراجعتها. هل حُسبت عليه تطليقة؟',
      en: 'Ibn \'Umar had divorced during menses and had to take his wife back. Was that divorce counted against him?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, il fut annulé', ar: 'لا، أُلغي', en: 'No, it was cancelled' } },
      { id: 'b', text: { fr: 'Oui : « Il m\'a été compté comme un divorce »', ar: 'نعم: حُسبت علي بتطليقة', en: 'Yes: "It was counted against me as one divorce"' } },
      { id: 'c', text: { fr: 'Il compta comme trois', ar: 'حُسب ثلاثا', en: 'It counted as three' } },
      { id: 'd', text: { fr: 'On ne le sait pas', ar: 'لا يُعلم', en: 'It is not known' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Ibn \'Umar reprit sa femme et dit : « Il m\'a été compté comme un divorce » (al-Bukhārī 5253).',
      ar: 'قال ابن عمر: حُسبت علي بتطليقة (البخاري 5253).',
      en: 'Ibn \'Umar took his wife back and said: "It was counted against me as one divorce" (al-Bukhārī 5253).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'divorce-moderne',
  },
  {
    id: 'famille-divorce-moderne-003',
    question: {
      fr: '« Rejoins ta famille » : cette phrase est-elle un divorce ?',
      ar: 'قول الرجل لامرأته « الحقي بأهلك »: هل هو طلاق؟',
      en: '"Go back to your family": is this phrase a divorce?',
    },
    options: [
      { id: 'a', text: { fr: 'Toujours', ar: 'دائما', en: 'Always' } },
      { id: 'b', text: { fr: 'Jamais', ar: 'أبدا', en: 'Never' } },
      { id: 'c', text: { fr: 'Selon l\'intention : le Prophète ﷺ la dit pour se séparer de la fille d\'al-Jawn, et Ka\'b ibn Mālik pour renvoyer sa femme chez ses parents sans divorcer', ar: 'بحسب النية: قالها النبي ﷺ لابنة الجون يريد الفراق، وقالها كعب بن مالك لامرأته ولم يرد الطلاق', en: 'According to intention: the Prophet ﷺ said it to separate from the daughter of al-Jawn, and Ka\'b ibn Mālik to send his wife to her parents without divorcing' } },
      { id: 'd', text: { fr: 'Seulement devant témoins', ar: 'أمام الشهود فقط', en: 'Only before witnesses' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le Prophète ﷺ dit à la fille d\'al-Jawn : « Tu as cherché refuge auprès d\'un Immense. Rejoins ta famille » (al-Bukhārī 5254) ; Ka\'b ibn Mālik dit la même phrase à sa femme pendant sa mise à l\'écart, sans divorcer (al-Bukhārī 4418). « Les actes ne valent que par les intentions » (al-Bukhārī 1).',
      ar: 'قال النبي ﷺ لابنة الجون: « لَقَدْ عُذْتِ بِعَظِيمٍ، الْحَقِي بِأَهْلِكِ » (البخاري 5254)، وقالها كعب بن مالك لامرأته ولم يرد الطلاق (البخاري 4418)، و« إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ » (البخاري 1).',
      en: 'The Prophet ﷺ said to the daughter of al-Jawn: "You have sought refuge with One who is Great. Go back to your family" (al-Bukhārī 5254); Ka\'b ibn Mālik said the same phrase to his wife during his isolation, without divorcing (al-Bukhārī 4418). "Deeds are only by intentions" (al-Bukhārī 1).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'divorce-moderne',
  },
  {
    id: 'famille-divorce-moderne-004',
    question: {
      fr: 'Quelle est la durée de la \'Iddah (délai de viduité) pour une femme enceinte divorcée ?',
      ar: 'ما مدة العدة للمرأة الحامل المطلقة؟',
      en: 'What is the duration of \'Iddah (waiting period) for a pregnant divorced woman?',
    },
    options: [
      { id: 'a', text: { fr: '3 mois comme toutes les femmes', ar: 'ثلاثة أشهر كجميع النساء', en: '3 months like all women' } },
      { id: 'b', text: { fr: 'Jusqu\'à l\'accouchement - Coran 65:4 "Celles qui sont enceintes leur terme est l\'accouchement"', ar: 'حتى الوضع - القرآن 65:4 "وأولات الأحمال أجلهن أن يضعن حملهن"', en: 'Until childbirth - Quran 65:4 "Those who are pregnant their term is delivery"' } },
      { id: 'c', text: { fr: '40 jours après accouchement', ar: '40 يوماً بعد الوضع', en: '40 days after childbirth' } },
      { id: 'd', text: { fr: 'Aucune \'Iddah pour femme enceinte', ar: 'لا عدة للمرأة الحامل', en: 'No \'Iddah for pregnant woman' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Et quant à celles qui sont enceintes, leur période d\'attente se terminera à leur accouchement » [At-Talaq : 4] (Muslim 1484).',
      ar: '﴿ وَأُولَاتُ الْأَحْمَالِ أَجَلُهُنَّ أَنْ يَضَعْنَ حَمْلَهُنَّ ﴾ [الطلاق: 4] (مسلم 1484).',
      en: '"And for those who are pregnant, their term is until they give birth" [At-Talaq : 4] (Muslim 1484).',
    },
    points: 2,
    difficulty: 'easy',
    category: 'divorce-moderne',
  },
  {
    id: 'famille-divorce-moderne-005',
    question: {
      fr: 'La pension alimentaire (Nafaqah) après divorce est-elle obligatoire ?',
      ar: 'هل النفقة بعد الطلاق واجبة؟',
      en: 'Is maintenance (Nafaqah) after divorce mandatory?',
    },
    options: [
      { id: 'a', text: { fr: 'Non, jamais', ar: 'لا أبدا', en: 'No, never' } },
      { id: 'b', text: { fr: 'Pendant la \'idda : logement selon ses moyens ; et pour la femme enceinte, entretien jusqu\'à l\'accouchement', ar: 'في العدة: السكنى من الوُجد، والنفقة على الحامل حتى تضع', en: 'During the \'idda: lodging according to one\'s means; and for the pregnant woman, maintenance until childbirth' } },
      { id: 'c', text: { fr: 'Toute la vie', ar: 'مدى الحياة', en: 'For life' } },
      { id: 'd', text: { fr: 'Seulement si elle a des enfants majeurs', ar: 'إن كان لها أولاد بالغون فقط', en: 'Only if she has adult children' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Et faites que ces femmes habitent où vous habitez, et suivant vos moyens… Et si elles sont enceintes, pourvoyez à leurs besoins jusqu\'à ce qu\'elles aient accouché » [At-Talaq : 6].',
      ar: '﴿ أَسْكِنُوهُنَّ مِنْ حَيْثُ سَكَنْتُمْ مِنْ وُجْدِكُمْ ... وَإِنْ كُنَّ أُولَاتِ حَمْلٍ فَأَنْفِقُوا عَلَيْهِنَّ حَتَّىٰ يَضَعْنَ حَمْلَهُنَّ ﴾ [الطلاق: 6].',
      en: '"Lodge them [in a section] of where you dwell out of your means… And if they should be pregnant, then spend on them until they give birth" [At-Talaq : 6].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'divorce-moderne',
  },
  {
    id: 'famille-divorce-moderne-006',
    question: {
      fr: 'La sœur de Ma\'qil ibn Yasār, sa \'idda terminée, voulait se remarier avec son ancien mari ; Ma\'qil refusait. Qu\'est-il advenu ?',
      ar: 'أرادت أخت معقل بن يسار بعد عدتها الرجوع إلى زوجها الأول فأبى معقل. فماذا حدث؟',
      en: 'Ma\'qil ibn Yasār\'s sister, her \'idda over, wanted to remarry her former husband; Ma\'qil refused. What happened?',
    },
    options: [
      { id: 'a', text: { fr: 'Allah révéla « ne les empêchez pas de renouer avec leurs époux », et Ma\'qil se soumit', ar: 'نزلت ﴿ فَلَا تَعْضُلُوهُنَّ ﴾ فانقاد معقل لأمر الله', en: 'Allah revealed "do not prevent them from remarrying their [former] husbands", and Ma\'qil submitted' } },
      { id: 'b', text: { fr: 'Le Prophète ﷺ approuva Ma\'qil', ar: 'أقرّ النبي ﷺ معقلا', en: 'The Prophet ﷺ approved Ma\'qil' } },
      { id: 'c', text: { fr: 'Elle dut épouser un autre homme', ar: 'لزمها أن تنكح غيره', en: 'She had to marry another man' } },
      { id: 'd', text: { fr: 'Le mari la reprit sans contrat', ar: 'راجعها بلا عقد', en: 'The husband took her back without a contract' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: 'Allah révéla : « alors ne les empêchez pas de renouer avec leurs époux, s\'ils s\'agréent l\'un l\'autre » [Al-Baqara : 232] ; Ma\'qil renonça à son orgueil et se soumit (al-Bukhārī 5331).',
      ar: 'فأنزل الله ﴿ فَلَا تَعْضُلُوهُنَّ أَنْ يَنْكِحْنَ أَزْوَاجَهُنَّ ﴾ [البقرة: 232]، « فَتَرَكَ الْحَمِيَّةَ وَاسْتَقَادَ لأَمْرِ اللَّهِ » (البخاري 5331).',
      en: 'Allah revealed: "do not prevent them from remarrying their [former] husbands if they agree among themselves on an acceptable basis" [Al-Baqara : 232]; Ma\'qil gave up his pride and submitted (al-Bukhārī 5331).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'divorce-moderne',
  },
];

// ============================================
// Questions - Procréation & Bioéthique
// ============================================

const procreationBioethiqueQuestions: ExamQuestion[] = [
  {
    id: 'famille-bioe-001',
    question: {
      fr: 'La fécondation in vitro est-elle permise, selon l\'Académie internationale du fiqh islamique ?',
      ar: 'ما حكم التلقيح الصناعي (أطفال الأنابيب) عند مجمع الفقه الإسلامي الدولي؟',
      en: 'Is in vitro fertilisation permitted, according to the International Islamic Fiqh Academy?',
    },
    options: [
      { id: 'a', text: { fr: 'Toujours interdite', ar: 'محرم دائما', en: 'Always forbidden' } },
      { id: 'b', text: { fr: 'Permise en cas de besoin, entre le sperme du mari et l\'ovule de son épouse, l\'embryon étant placé dans l\'utérus de cette épouse ; interdite avec un tiers', ar: 'جائز عند الحاجة بنطفة الزوج وبييضة زوجته وزرع اللقيحة في رحمها، ومحرم بتدخل طرف ثالث', en: 'Permitted when needed, between the husband\'s sperm and his wife\'s ovum, the embryo placed in that wife\'s womb; forbidden with a third party' } },
      { id: 'c', text: { fr: 'Permise avec n\'importe quel donneur', ar: 'جائز بأي متبرع', en: 'Permitted with any donor' } },
      { id: 'd', text: { fr: 'Permise seulement après divorce', ar: 'بعد الطلاق فقط', en: 'Permitted only after divorce' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'l\'Académie internationale du fiqh islamique interdit les méthodes faisant intervenir un tiers (sperme, ovule ou utérus étranger au couple) et permet, en cas de besoin et avec toutes les précautions, la fécondation entre le sperme du mari et l\'ovule de son épouse, l\'embryon étant placé dans l\'utérus de celle-ci (résolution n° 16, 3ᵉ session, Amman, 1986).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي تحريم الطرق التي فيها طرف ثالث، وجواز التلقيح بين نطفة الزوج وبييضة زوجته ثم زرع اللقيحة في رحمها عند الحاجة مع الاحتياط (القرار رقم 16، الدورة الثالثة، عمّان، 1986).',
      en: 'the International Islamic Fiqh Academy forbids methods involving a third party (sperm, ovum or womb outside the couple) and permits, when needed and with every precaution, fertilisation between the husband\'s sperm and his wife\'s ovum, the embryo placed in her womb (resolution no. 16, 3rd session, Amman, 1986).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'procreation',
  },
  {
    id: 'famille-bioe-002',
    question: {
      fr: 'Placer l\'embryon d\'un couple dans l\'utérus d\'une autre femme qui le porte (mère porteuse) : qu\'a décidé l\'Académie ?',
      ar: 'زرع لقيحة الزوجين في رحم امرأة متطوعة بحملها: ماذا قرر المجمع؟',
      en: 'Placing a couple\'s embryo in another woman\'s womb who carries it (surrogacy): what did the Academy decide?',
    },
    options: [
      { id: 'a', text: { fr: 'Permis si elle est volontaire', ar: 'جائز إن تطوعت', en: 'Permitted if she volunteers' } },
      { id: 'b', text: { fr: 'Permis contre rémunération', ar: 'جائز بأجر', en: 'Permitted for payment' } },
      { id: 'c', text: { fr: 'Interdit, pour éviter la confusion des lignées et la perte de la maternité', ar: 'محرم لما فيه من اختلاط الأنساب وضياع الأمومة', en: 'Forbidden, to avoid confusion of lineages and loss of motherhood' } },
      { id: 'd', text: { fr: 'Permis pour une sœur', ar: 'جائز للأخت', en: 'Permitted for a sister' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Parmi les méthodes interdites : « une fécondation externe entre les gamètes des deux époux, puis l\'embryon est placé dans l\'utérus d\'une femme volontaire pour le porter », interdite à cause de la confusion des lignées et de la perte de la maternité (l\'Académie internationale du fiqh islamique, résolution n° 16, 3ᵉ session, Amman, 1986).',
      ar: 'من الطرق المحرمة عند مجمع الفقه الإسلامي الدولي: أن يجري تلقيح خارجي بين بذرتي زوجين ثم تزرع اللقيحة في رحم امرأة متطوعة بحملها، لما فيه من اختلاط الأنساب وضياع الأمومة (القرار رقم 16، الدورة الثالثة، عمّان، 1986).',
      en: 'Among the forbidden methods: "external fertilisation between the spouses\' gametes, then the embryo is placed in the womb of a woman who volunteers to carry it", forbidden because of the confusion of lineages and loss of motherhood (the International Islamic Fiqh Academy, resolution no. 16, 3rd session, Amman, 1986).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'procreation',
  },
  {
    id: 'famille-bioe-003',
    question: {
      fr: 'L\'espacement des naissances est-il permis, selon l\'Académie internationale du fiqh islamique ?',
      ar: 'ما حكم تنظيم النسل بالمباعدة بين الأحمال عند المجمع؟',
      en: 'Is spacing births permitted, according to the International Islamic Fiqh Academy?',
    },
    options: [
      { id: 'a', text: { fr: 'Interdit dans tous les cas', ar: 'محرم مطلقا', en: 'Forbidden in all cases' } },
      { id: 'b', text: { fr: 'Permis temporairement, pour un besoin reconnu, par accord mutuel des époux, sans préjudice, par un moyen licite et sans atteinte à une grossesse en cours', ar: 'يجوز التحكم المؤقت لحاجة معتبرة بتشاور الزوجين وتراضيهما، بلا ضرر وبوسيلة مشروعة ولا عدوان على حمل قائم', en: 'Permitted temporarily, for a recognised need, by mutual agreement of the spouses, without harm, by a lawful means and without harming an existing pregnancy' } },
      { id: 'c', text: { fr: 'Imposé par la loi de l\'État', ar: 'تفرضه الدولة', en: 'Imposed by state law' } },
      { id: 'd', text: { fr: 'Laissé au seul mari', ar: 'للزوج وحده', en: 'Left to the husband alone' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Il est permis de contrôler temporairement la procréation pour espacer les grossesses ou les suspendre un temps, pour un besoin reconnu, selon l\'appréciation des époux par concertation et accord mutuel, sans préjudice, par un moyen licite et sans atteinte à une grossesse en cours (l\'Académie internationale du fiqh islamique, résolution n° 39, 5ᵉ session, Koweït, 1988, art. 3).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي: يجوز التحكم المؤقت في الإنجاب بقصد المباعدة بين فترات الحمل إذا دعت إليه حاجة معتبرة شرعا، بحسب تقدير الزوجين عن تشاور بينهما وتراض (القرار رقم 39، الدورة الخامسة، الكويت، 1988).',
      en: 'It is permitted to control procreation temporarily to space pregnancies or suspend them for a time, for a recognised need, as the spouses judge by consultation and mutual agreement, without harm, by a lawful means and without harming an existing pregnancy (the International Islamic Fiqh Academy, resolution no. 39, 5th session, Kuwait, 1988, art. 3).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'procreation',
  },
  {
    id: 'famille-bioe-004',
    question: {
      fr: 'La stérilisation définitive (supprimer la capacité de procréer) est-elle permise, selon l\'Académie ?',
      ar: 'ما حكم استئصال القدرة على الإنجاب (التعقيم) عند المجمع؟',
      en: 'Is permanent sterilisation (removing the ability to procreate) permitted, according to the Academy?',
    },
    options: [
      { id: 'a', text: { fr: 'Permise sans condition', ar: 'جائز مطلقا', en: 'Permitted without condition' } },
      { id: 'b', text: { fr: 'Interdite, sauf nécessité reconnue', ar: 'محرم ما لم تدع إليه الضرورة', en: 'Forbidden, except in recognised necessity' } },
      { id: 'c', text: { fr: 'Obligatoire après trois enfants', ar: 'واجب بعد ثلاثة أولاد', en: 'Obligatory after three children' } },
      { id: 'd', text: { fr: 'Permise pour l\'homme seulement', ar: 'للرجل فقط', en: 'Permitted for men only' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Il est interdit de supprimer la capacité de procréer chez l\'homme ou la femme, ce qu\'on appelle la stérilisation, sauf si la nécessité l\'impose selon ses critères légaux (l\'Académie internationale du fiqh islamique, résolution n° 39, 5ᵉ session, Koweït, 1988, art. 2).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي: يحرم استئصال القدرة على الإنجاب في الرجل أو المرأة، وهو ما يعرف بالإعقام أو التعقيم، ما لم تدع إلى ذلك الضرورة بمعاييرها الشرعية (القرار رقم 39، الدورة الخامسة، الكويت، 1988).',
      en: 'It is forbidden to remove the ability to procreate in a man or woman, known as sterilisation, unless necessity requires it by its legal criteria (the International Islamic Fiqh Academy, resolution no. 39, 5th session, Kuwait, 1988, art. 2).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'procreation',
  },
  {
    id: 'famille-bioe-005',
    question: {
      fr: 'Un homme doute de son enfant, qui ne lui ressemble pas. Que lui répondit le Prophète ﷺ ?',
      ar: 'رجل شك في ولده لأنه لا يشبهه. فبم أجابه النبي ﷺ؟',
      en: 'A man doubts his child, who does not resemble him. What did the Prophet ﷺ answer him?',
    },
    options: [
      { id: 'a', text: { fr: 'De le renier', ar: 'أن ينفيه', en: 'To disown him' } },
      { id: 'b', text: { fr: 'Que la couleur prouve l\'adultère', ar: 'أن اللون دليل الزنا', en: 'That colour proves adultery' } },
      { id: 'c', text: { fr: '« Peut-être ton fils tient-il d\'un ascendant » ; l\'enfant appartient au lit conjugal', ar: 'لعل ابنك هذا نزعه عرق، والولد للفراش', en: '"Perhaps your son takes after an ancestor"; the child belongs to the marriage bed' } },
      { id: 'd', text: { fr: 'De consulter un devin', ar: 'أن يسأل كاهنا', en: 'To consult a soothsayer' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: 'Le Prophète ﷺ compara avec les chameaux roux qui ont un petit gris : « Peut-être ton fils tient-il d\'un ascendant » (al-Bukhārī 5305) ; « l\'enfant appartient au lit conjugal » (al-Bukhārī 2053).',
      ar: 'قال النبي ﷺ: فلعل ابنك هذا نزعه عرق (البخاري 5305)، و« الْوَلَدُ لِلْفِرَاشِ » (البخاري 2053).',
      en: 'The Prophet ﷺ compared it with red camels that have a grey young: "Perhaps your son takes after an ancestor" (al-Bukhārī 5305); "the child belongs to the marriage bed" (al-Bukhārī 2053).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'procreation',
  },
  {
    id: 'famille-bioe-006',
    question: {
      fr: 'L\'adoption pleine (enfant prend nom adoptant) est-elle permise en Islam ?',
      ar: 'هل التبني الكامل (الطفل يأخذ اسم المتبني) مباح في الإسلام؟',
      en: 'Is full adoption (child takes adopter name) permitted in Islam?',
    },
    options: [
      { id: 'a', text: { fr: 'Permise comme en Occident', ar: 'مباحة كما في الغرب', en: 'Permitted as in West' } },
      { id: 'b', text: { fr: 'Interdite - Kafala (parrainage) permise : élever enfant mais garde nom biologique', ar: 'محرمة - الكفالة مباحة: تربية الطفل لكن يحتفظ باسمه البيولوجي', en: 'Forbidden - Kafala (sponsorship) permitted: raise child but keeps biological name' } },
      { id: 'c', text: { fr: 'Obligatoire pour orphelins', ar: 'واجبة للأيتام', en: 'Mandatory for orphans' } },
      { id: 'd', text: { fr: 'Permise uniquement entre membres famille', ar: 'مباحة فقط بين أفراد العائلة', en: 'Permitted only between family members' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Il n\'a point fait de vos enfants adoptifs vos propres enfants » [Al-Ahzab : 4] ; « Appelez-les du nom de leurs pères » [Al-Ahzab : 5] ; « celui qui se réclame d\'un autre que son père, en le sachant, le Paradis lui est interdit » (al-Bukhārī 6766). Recueillir et élever l\'orphelin reste une grande œuvre (al-Bukhārī 5304).',
      ar: '﴿ ادْعُوهُمْ لِآبَائِهِمْ ﴾ [الأحزاب: 5]، و« مَنِ ادَّعَى إِلَى غَيْرِ أَبِيهِ، وَهْوَ يَعْلَمُ أَنَّهُ غَيْرُ أَبِيهِ، فَالْجَنَّةُ عَلَيْهِ حَرَامٌ » (البخاري 6766)، [الأحزاب: 4] وكفالة اليتيم فضل (البخاري 5304).',
      en: '"He has not made your adopted sons your [true] sons" [Al-Ahzab : 4]; "Call them by [the names of] their fathers" [Al-Ahzab : 5]; "whoever claims descent from other than his father, knowingly, Paradise is forbidden to him" (al-Bukhārī 6766). Taking in and raising an orphan remains a great deed (al-Bukhārī 5304).',
    },
    points: 2,
    difficulty: 'medium',
    category: 'procreation',
  },
  {
    id: 'famille-bioe-007',
    question: {
      fr: 'Quel allaitement crée la parenté de lait, d\'après le hadith d\'al-Bukhārī ?',
      ar: 'أي رضاع يحرم بحسب حديث البخاري؟',
      en: 'Which nursing creates milk kinship, according to al-Bukhārī\'s hadith?',
    },
    options: [
      { id: 'a', text: { fr: 'Tout allaitement, même à l\'âge adulte', ar: 'كل رضاع ولو في الكبر', en: 'Any nursing, even in adulthood' } },
      { id: 'b', text: { fr: 'Celui qui apaise la faim, dans la petite enfance', ar: 'ما كان من المجاعة في الصغر', en: 'That which satisfies hunger, in early childhood' } },
      { id: 'c', text: { fr: 'Une seule tétée', ar: 'رضعة واحدة', en: 'A single feeding' } },
      { id: 'd', text: { fr: 'Aucun', ar: 'لا شيء', en: 'None' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Regardez bien qui sont vos frères : l\'allaitement n\'est que celui qui apaise la faim » (al-Bukhārī 5102, Muslim 1455) ; et il faut cinq tétées connues (Muslim 1452).',
      ar: 'قال النبي ﷺ: « انْظُرْنَ مَنْ إِخْوَانُكُنَّ، فَإِنَّمَا الرَّضَاعَةُ مِنَ الْمَجَاعَةِ » (البخاري 5102، مسلم 1455)، والمحرّم خمس رضعات معلومات (مسلم 1452).',
      en: '"Look carefully at who your brothers are: nursing is only that which satisfies hunger" (al-Bukhārī 5102, Muslim 1455); and five known feedings are required (Muslim 1452).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'procreation',
  },
  {
    id: 'famille-bioe-008',
    question: {
      fr: 'Les banques de lait maternel : qu\'a décidé l\'Académie internationale du fiqh islamique ?',
      ar: 'بنوك الحليب: ماذا قرر مجمع الفقه الإسلامي الدولي؟',
      en: 'Human milk banks: what did the International Islamic Fiqh Academy decide?',
    },
    options: [
      { id: 'a', text: { fr: 'Les encourager partout', ar: 'تشجيعها في كل مكان', en: 'Encourage them everywhere' } },
      { id: 'b', text: { fr: 'Interdire leur création dans le monde musulman, car l\'allaitement crée une parenté et ces banques mènent à la confusion des lignées', ar: 'منع إنشائها في العالم الإسلامي، لأن الرضاع يحرّم كالنسب وهي تفضي إلى اختلاط الأنساب', en: 'Forbid their creation in the Muslim world, since nursing creates kinship and these banks lead to confusion of lineages' } },
      { id: 'c', text: { fr: 'Les réserver aux riches', ar: 'قصرها على الأغنياء', en: 'Reserve them for the rich' } },
      { id: 'd', text: { fr: 'Elle n\'a rien décidé', ar: 'لم تقرر شيئا', en: 'It decided nothing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'L\'allaitement crée une parenté comme la filiation, et les banques de lait mènent à la confusion des lignées ou au doute : l\'Académie a décidé d\'interdire leur création dans le monde musulman (l\'Académie internationale du fiqh islamique, résolution n° 6, 2ᵉ session, Djeddah, 1985).',
      ar: 'قرر مجمع الفقه الإسلامي الدولي منع إنشاء بنوك الحليب في العالم الإسلامي، لأن الرضاع يحرم كالنسب وهي تفضي إلى اختلاط الأنساب أو الريبة (القرار رقم 6، الدورة الثانية، جدة، 1985).',
      en: 'Nursing creates kinship like lineage, and milk banks lead to confusion of lineages or doubt: the Academy decided to forbid their creation in the Muslim world (the International Islamic Fiqh Academy, resolution no. 6, 2nd session, Jeddah, 1985).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'procreation',
  },
];

// ============================================
// Questions - Héritage Avancé
// ============================================

const heritageAvanceQuestions: ExamQuestion[] = [
  {
    id: 'famille-heritage-avance-001',
    question: {
      fr: 'Si un défunt laisse des dettes, que se passe-t-il pour l\'héritage ?',
      ar: 'إن ترك المتوفى ديوناً، ماذا يحدث للإرث؟',
      en: 'If deceased leaves debts, what happens to inheritance?',
    },
    options: [
      { id: 'a', text: { fr: 'Héritage partagé d\'abord, dettes ignorées', ar: 'الإرث يُقسّم أولاً، الديون تُتجاهل', en: 'Inheritance divided first, debts ignored' } },
      { id: 'b', text: { fr: 'Le testament et les dettes passent avant le partage', ar: 'تُقدّم الوصية والدين على القسمة', en: 'The bequest and debts come before the division' } },
      { id: 'c', text: { fr: 'Héritiers choisissent s\'ils paient', ar: 'الورثة يختارون إن كانوا يدفعون', en: 'Heirs choose if they pay' } },
      { id: 'd', text: { fr: 'Uniquement dettes envers Allah (Zakat impayée)', ar: 'فقط الديون لله (زكاة غير مدفوعة)', en: 'Only debts to Allah (unpaid Zakat)' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Les parts se calculent « après exécution du testament qu\'il aurait fait ou paiement d\'une dette » [An-Nisa : 11].',
      ar: '﴿ مِنْ بَعْدِ وَصِيَّةٍ يُوصِي بِهَا أَوْ دَيْنٍ ﴾ [النساء: 11].',
      en: 'The shares are calculated "after any bequest he [may have] made or debt" [An-Nisa : 11].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'heritage-avance',
  },
  {
    id: 'famille-heritage-avance-002',
    question: {
      fr: 'Quelle est la part de chacun des parents du défunt s\'il laisse un enfant ?',
      ar: 'ما نصيب كل واحد من أبوي الميت إن ترك ولدا؟',
      en: 'What is the share of each of the deceased\'s parents if he leaves a child?',
    },
    options: [
      { id: 'a', text: { fr: 'La moitié', ar: 'النصف', en: 'A half' } },
      { id: 'b', text: { fr: 'Le sixième', ar: 'السدس', en: 'A sixth' } },
      { id: 'c', text: { fr: 'Le quart', ar: 'الربع', en: 'A quarter' } },
      { id: 'd', text: { fr: 'Rien', ar: 'لا شيء', en: 'Nothing' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Quant aux père et mère du défunt, à chacun d\'eux le sixième de ce qu\'il laisse, s\'il a un enfant » [An-Nisa : 11].',
      ar: '﴿ وَلِأَبَوَيْهِ لِكُلِّ وَاحِدٍ مِنْهُمَا السُّدُسُ مِمَّا تَرَكَ إِنْ كَانَ لَهُ وَلَدٌ ﴾ [النساء: 11].',
      en: '"And for one\'s parents, to each one of them is a sixth of his estate if he left children" [An-Nisa : 11].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'heritage-avance',
  },
  {
    id: 'famille-heritage-avance-003',
    question: {
      fr: 'L\'enfant recueilli (kafāla) hérite-t-il de ceux qui l\'élèvent ?',
      ar: 'هل يرث المكفول من كافليه؟',
      en: 'Does a fostered child (kafāla) inherit from those who raise him?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui, comme un fils', ar: 'نعم كالابن', en: 'Yes, like a son' } },
      { id: 'b', text: { fr: 'Non : il garde le nom de son père ; on peut lui léguer jusqu\'au tiers', ar: 'لا، ويُدعى لأبيه، ويجوز أن يوصى له في حدود الثلث', en: 'No: he keeps his father\'s name; he may be bequeathed up to a third' } },
      { id: 'c', text: { fr: 'Oui, la moitié', ar: 'نعم النصف', en: 'Yes, half' } },
      { id: 'd', text: { fr: 'Seulement s\'il porte leur nom', ar: 'إن حمل اسمهم فقط', en: 'Only if he bears their name' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Appelez-les du nom de leurs pères : c\'est plus équitable devant Allah » [Al-Ahzab : 5] ; le recueillir et l\'élever est une grande œuvre (al-Bukhārī 5304), et l\'on peut lui léguer dans la limite du tiers (al-Bukhārī 2742).',
      ar: '﴿ ادْعُوهُمْ لِآبَائِهِمْ هُوَ أَقْسَطُ عِنْدَ اللَّهِ ﴾ [الأحزاب: 5]، وكفالة اليتيم فضل عظيم (البخاري 5304)، ويوصى له في حدود الثلث (البخاري 2742).',
      en: '"Call them by [the names of] their fathers; it is more just in the sight of Allah" [Al-Ahzab : 5]; taking him in and raising him is a great deed (al-Bukhārī 5304), and he may be bequeathed within a third (al-Bukhārī 2742).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'heritage-avance',
  },
  {
    id: 'famille-heritage-avance-004',
    question: {
      fr: 'Un non-musulman peut-il hériter d\'un musulman ?',
      ar: 'هل يمكن لغير المسلم أن يرث من مسلم؟',
      en: 'Can a non-Muslim inherit from a Muslim?',
    },
    options: [
      { id: 'a', text: { fr: 'Oui sans restriction', ar: 'نعم بلا قيد', en: 'Yes without restriction' } },
      { id: 'b', text: { fr: 'Non : le musulman n\'hérite pas du mécréant, ni le mécréant du musulman', ar: 'لا: لا يرث المسلم الكافر ولا الكافر المسلم', en: 'No: the Muslim does not inherit from the disbeliever, nor the disbeliever from the Muslim' } },
      { id: 'c', text: { fr: 'Oui mais moitié de part musulman', ar: 'نعم لكن نصف حصة المسلم', en: 'Yes but half of Muslim share' } },
      { id: 'd', text: { fr: 'Uniquement si converti avant décès', ar: 'فقط إن أسلم قبل الوفاة', en: 'Only if converted before death' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Le musulman n\'hérite pas du mécréant, ni le mécréant du musulman » (al-Bukhārī 6764, Muslim 1614).',
      ar: 'قال النبي ﷺ: « لاَ يَرِثُ الْمُسْلِمُ الْكَافِرَ، وَلاَ الْكَافِرُ الْمُسْلِمَ » (البخاري 6764، مسلم 1614).',
      en: '"The Muslim does not inherit from the disbeliever, nor the disbeliever from the Muslim" (al-Bukhārī 6764, Muslim 1614).',
    },
    points: 3,
    difficulty: 'hard',
    category: 'heritage-avance',
  },
  {
    id: 'famille-heritage-avance-005',
    question: {
      fr: 'Quelle est la part de l\'épouse si son mari meurt sans enfant ?',
      ar: 'ما نصيب الزوجة إن مات زوجها ولا ولد له؟',
      en: 'What is the wife\'s share if her husband dies without children?',
    },
    options: [
      { id: 'a', text: { fr: 'Le quart', ar: 'الربع', en: 'A quarter' } },
      { id: 'b', text: { fr: 'La moitié', ar: 'النصف', en: 'A half' } },
      { id: 'c', text: { fr: 'Le huitième', ar: 'الثمن', en: 'An eighth' } },
      { id: 'd', text: { fr: 'Rien', ar: 'لا شيء', en: 'Nothing' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et à elles un quart de ce que vous laissez, si vous n\'avez pas d\'enfant. Mais si vous avez un enfant, à elles alors le huitième » [An-Nisa : 12].',
      ar: '﴿ وَلَهُنَّ الرُّبُعُ مِمَّا تَرَكْتُمْ إِنْ لَمْ يَكُنْ لَكُمْ وَلَدٌ ۚ فَإِنْ كَانَ لَكُمْ وَلَدٌ فَلَهُنَّ الثُّمُنُ ﴾ [النساء: 12].',
      en: '"And for the wives is one fourth if you leave no child. But if you leave a child, then for them is an eighth" [An-Nisa : 12].',
    },
    points: 2,
    difficulty: 'medium',
    category: 'heritage-avance',
  },
  {
    id: 'famille-heritage-avance-006',
    question: {
      fr: 'Quelle est la part du mari si son épouse meurt sans enfant ?',
      ar: 'ما نصيب الزوج إن ماتت زوجته ولا ولد لها؟',
      en: 'What is the husband\'s share if his wife dies without children?',
    },
    options: [
      { id: 'a', text: { fr: 'Le huitième', ar: 'الثمن', en: 'An eighth' } },
      { id: 'b', text: { fr: 'Le sixième', ar: 'السدس', en: 'A sixth' } },
      { id: 'c', text: { fr: 'Tout', ar: 'كل التركة', en: 'Everything' } },
      { id: 'd', text: { fr: 'La moitié', ar: 'النصف', en: 'A half' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Et à vous la moitié de ce que laissent vos épouses, si elles n\'ont pas d\'enfants. Si elles ont un enfant, alors à vous le quart » [An-Nisa : 12].',
      ar: '﴿ وَلَكُمْ نِصْفُ مَا تَرَكَ أَزْوَاجُكُمْ إِنْ لَمْ يَكُنْ لَهُنَّ وَلَدٌ ﴾ [النساء: 12].',
      en: '"And for you is half of what your wives leave if they have no child. But if they have a child, for you is one fourth" [An-Nisa : 12].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'heritage-avance',
  },
  {
    id: 'famille-heritage-avance-007',
    question: {
      fr: 'S\'il n\'y a que des filles, au nombre de deux ou plus, quelle part ont-elles ensemble ?',
      ar: 'إن كن بنات اثنتين فأكثر، فما نصيبهن جميعا؟',
      en: 'If there are only daughters, two or more, what share do they have together?',
    },
    options: [
      { id: 'a', text: { fr: 'La moitié', ar: 'النصف', en: 'A half' } },
      { id: 'b', text: { fr: 'Le tiers', ar: 'الثلث', en: 'A third' } },
      { id: 'c', text: { fr: 'Les deux tiers', ar: 'الثلثان', en: 'Two thirds' } },
      { id: 'd', text: { fr: 'Tout', ar: 'كل التركة', en: 'Everything' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« S\'il n\'y a que des filles, même plus de deux, à elles alors deux tiers de ce que le défunt laisse » [An-Nisa : 11].',
      ar: '﴿ فَإِنْ كُنَّ نِسَاءً فَوْقَ اثْنَتَيْنِ فَلَهُنَّ ثُلُثَا مَا تَرَكَ ﴾ [النساء: 11].',
      en: '"But if there are [only] daughters, two or more, for them is two thirds of one\'s estate" [An-Nisa : 11].',
    },
    points: 3,
    difficulty: 'hard',
    category: 'heritage-avance',
  },
];

// ============================================
// Assemblage de l'examen COMPLET
// ============================================

const allQuestions: ExamQuestion[] = [
  ...mariageQuestions,                    // 4 questions
  ...droitsConjugauxQuestions,            // 3 questions
  ...divorceQuestions,                    // 4 questions
  ...hadanaQuestions,                     // 2 questions
  ...heritageQuestions,                   // 4 questions
  ...filiationQuestions,                  // 2 questions
  ...iddahQuestions,                      // 3 questions
  ...khulQuestions,                       // 2 questions
  ...typeTalaqQuestions,                  // 2 questions
  ...mariageModerneQuestions,             // 8 questions (NOUVEAU Phase 3)
  ...droitsFemmeModerneQuestions,         // 7 questions (NOUVEAU Phase 3)
  ...divorceModerneQuestions,             // 6 questions (NOUVEAU Phase 3)
  ...procreationBioethiqueQuestions,      // 8 questions (NOUVEAU Phase 3)
  ...heritageAvanceQuestions,             // 7 questions (NOUVEAU Phase 3)
  // Total : 62 questions (26 initial + 36 Phase 3)
];

export const examFiqhFamilleFinal: ExamConfig = {
  id: 'exam-fiqh-famille-final',
  type: 'course',
  level: 'advanced',
  title: {
    fr: 'Examen Complet - Fiqh Famille',
    ar: 'الامتحان الشامل - فقه الأسرة',
    en: 'Complete Exam - Fiqh Family',
  },
  description: {
    fr: 'Examen de 50 questions sélectionnées aléatoirement parmi une banque de 62 questions. Couvre le droit de la famille islamique classique et moderne : mariage, droits conjugaux, divorce, procréation bioéthique, héritage.',
    ar: 'امتحان من 50 سؤالاً يتم اختيارها عشوائياً من بنك يضم 62 سؤالاً. يغطي فقه الأسرة الكلاسيكي والحديث: الزواج، الحقوق الزوجية، الطلاق، الإنجاب والأخلاق الحيوية، الإرث.',
    en: 'Exam with 50 questions randomly selected from a pool of 62. Covers classical and modern Islamic family law: marriage, marital rights, divorce, procreation bioethics, inheritance.',
  },
  instructions: {
    fr: 'Vous avez 70 minutes pour répondre à 50 questions. Chaque question a une seule bonne réponse. Un score de 70% est requis pour réussir.',
    ar: 'لديك 70 دقيقة للإجابة على 50 سؤالاً. لكل سؤال إجابة صحيحة واحدة. يُشترط 70% للنجاح.',
    en: 'You have 70 minutes to answer 50 questions. Each question has one correct answer. A score of 70% is required to pass.',
  },
  courseSlug: 'fiqh-famille',
  questionPool: allQuestions,
  questionsPerExam: 50,
  categoryConfig: [
    { category: 'mariage', count: 4 },
    { category: 'droits', count: 3 },
    { category: 'divorce', count: 4 },
    { category: 'hadana', count: 2 },
    { category: 'heritage', count: 4 },
    { category: 'filiation', count: 2 },
    { category: 'iddah', count: 3 },
    { category: 'khul', count: 2 },
    { category: 'divorce-types', count: 2 },
    { category: 'mariage-moderne', count: 6 },
    { category: 'droits-femme', count: 5 },
    { category: 'divorce-moderne', count: 4 },
    { category: 'procreation', count: 6 },
    { category: 'heritage-avance', count: 3 },
  ],
  questions: [],
  duration: 70,
  passingScore: 70,
  maxAttempts: 5,
  shuffleQuestions: true,
  shuffleOptions: true,
  showAnswersAfter: 'complete',
  hasCertificate: true,
  certificateName: {
    fr: 'Certificat de réussite - Fiqh Famille',
    ar: 'شهادة النجاح - فقه الأسرة',
    en: 'Certificate of Achievement - Fiqh Family',
  },
  createdAt: '2026-01-31',
};

export default examFiqhFamilleFinal;
