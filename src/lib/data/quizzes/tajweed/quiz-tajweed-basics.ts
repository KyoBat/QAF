/**
 * Quiz Tajweed - Bases de la Récitation Coranique
 *
 * Ce quiz porte sur les trois leçons du cours (introduction-tajweed) : définition et
 * importance du tajwīd, points d'articulation (makhārij), caractéristiques des
 * lettres (ṣifāt). Chaque règle est vérifiée dans al-Muqaddima al-Jazariyya
 * d'Ibn al-Jazarī (éd. 'Abd al-Muḥsin al-Qāsim, Shamela n° 581), avec le numéro du
 * vers et la page ; le mérite de la récitation, dans Muslim et al-Bukhārī.
 *
 * Niveau : Débutant
 * Questions : 12
 */

import { Quiz, Question } from '../types';

const questions: Question[] = [
  // --- Questions Faciles (4) ---
  {
    id: 'tajweed-q001',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Comment Ibn al-Jazarī définit-il le tajwīd ?',
      ar: 'كيف عرّف ابن الجزري التجويد؟',
      en: 'How does Ibn al-Jazarī define tajwīd?',
    },
    options: [
      { id: 'a', text: { fr: 'Réciter le plus vite possible', ar: 'القراءة بأسرع ما يمكن', en: 'Reciting as fast as possible' } },
      { id: 'b', text: { fr: 'Donner aux lettres leur droit : leurs caractéristiques et ce qui leur revient', ar: 'إعطاء الحروف حقها من صفة لها ومستحقها', en: 'Giving the letters their due: their characteristics and what they are owed' } },
      { id: 'c', text: { fr: 'Traduire le Coran', ar: 'ترجمة القرآن', en: 'Translating the Quran' } },
      { id: 'd', text: { fr: 'Chanter le Coran sur des mélodies', ar: 'التغني بالقرآن على الألحان', en: 'Singing the Quran to melodies' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: 'Le tajwīd, c\'est « donner aux lettres leur droit, de leurs caractéristiques et de ce qui leur revient », sans affectation ni excès (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, vers 30-32, éd. al-Qāsim p. 63). Le mot vient de la racine j-w-d : améliorer, rendre excellent.',
      ar: 'قال ابن الجزري: وهو إعطاء الحروف حقها، من صفة لها ومستحقها (ابن الجزري، المقدمة الجزرية، البيت 30، ت القاسم ص 63).',
      en: 'Tajwīd is "giving the letters their due, of their characteristics and what they are owed", without affectation or excess (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, verses 30-32, al-Qāsim ed. p. 63). The word comes from the root j-w-d: to improve, to make excellent.',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['tajweed', 'definition'],
  },
  {
    id: 'tajweed-q002',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quel ordre Allah donne-t-Il au sujet de la récitation du Coran dans la sourate al-Muzzammil ?',
      ar: 'بم أمر الله في تلاوة القرآن في سورة المزمل؟',
      en: 'What command does Allah give about reciting the Quran in Sūrat al-Muzzammil?',
    },
    options: [
      { id: 'a', text: { fr: '« Et récite le Coran, lentement et clairement »', ar: 'ورتل القرآن ترتيلا', en: '"And recite the Qur\'an with measured recitation"' } },
      { id: 'b', text: { fr: 'Le réciter uniquement la nuit du vendredi', ar: 'قراءته ليلة الجمعة فقط', en: 'To recite it only on Friday night' } },
      { id: 'c', text: { fr: 'Le réciter le plus fort possible', ar: 'قراءته بأعلى صوت', en: 'To recite it as loudly as possible' } },
      { id: 'd', text: { fr: 'Ne le réciter qu\'en groupe', ar: 'قراءته جماعة فقط', en: 'To recite it only in a group' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Et récite le Coran, lentement et clairement » [Al-Muzzammil : 4].',
      ar: '﴿ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا ﴾ [المزمل: 4].',
      en: '"And recite the Qur\'an with measured recitation" [Al-Muzzammil : 4].',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['tajweed', 'coran', 'tartil'],
  },
  {
    id: 'tajweed-q003',
    type: 'boolean',
    difficulty: 'easy',
    question: {
      fr: 'Celui qui récite le Coran avec habileté sera avec les nobles et pieux scribes (les anges), et celui qui le récite en butant, avec peine, a deux récompenses.',
      ar: 'الماهر بالقرآن مع السفرة الكرام البررة، والذي يقرؤه ويتتعتع فيه وهو عليه شاق له أجران.',
      en: 'The one skilled in the Quran will be with the noble and righteous scribes (the angels), and the one who recites it stumbling, with difficulty, has two rewards.',
    },
    options: [
      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },
      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },
    ],
    correctAnswer: true,
    explanation: {
      fr: 'Vrai. « Celui qui est habile dans le Coran est avec les nobles et pieux scribes ; et celui qui le récite en butant, alors qu\'il lui est pénible, a deux récompenses » (Muslim 798 ; al-Bukhārī 4937).',
      ar: 'صحيح: « الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ » (مسلم 798؛ البخاري 4937).',
      en: 'True. "The one skilled in the Quran is with the noble and righteous scribes; and the one who recites it stumbling, finding it hard, has two rewards" (Muslim 798; al-Bukhārī 4937).',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-001',
    },
    points: 10,
    tags: ['tajweed', 'merite'],
  },
  {
    id: 'tajweed-q004',
    type: 'single',
    difficulty: 'easy',
    question: {
      fr: 'Quelles lettres sortent de la cavité (al-jawf) ?',
      ar: 'ما الحروف التي تخرج من الجوف؟',
      en: 'Which letters come from the cavity (al-jawf)?',
    },
    options: [
      { id: 'a', text: { fr: 'Le bā\', le mīm et le wāw', ar: 'الباء والميم والواو', en: 'Bā\', mīm and wāw' } },
      { id: 'b', text: { fr: 'Le hamza et le hā\'', ar: 'الهمزة والهاء', en: 'Hamza and hā\'' } },
      { id: 'c', text: { fr: 'Les lettres de prolongation : alif, wāw et yā\'', ar: 'حروف المد: الألف والواو والياء', en: 'The letters of prolongation: alif, wāw and yā\'' } },
      { id: 'd', text: { fr: 'Le qāf et le kāf', ar: 'القاف والكاف', en: 'Qāf and kāf' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« L\'alif est de la cavité, avec ses deux sœurs : ce sont les lettres de prolongation, qui s\'achèvent avec l\'air » (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, vers 10, éd. al-Qāsim p. 56).',
      ar: 'قال ابن الجزري: فألف الجوف وأختاها وهي حروف مد للهواء تنتهي (ابن الجزري، المقدمة الجزرية، البيت 10، ت القاسم ص 56).',
      en: '"The alif is from the cavity, with its two sisters: they are the letters of prolongation, ending with the air" (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, verse 10, al-Qāsim ed. p. 56).',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-002',
    },
    points: 10,
    tags: ['tajweed', 'makharij', 'jawf'],
  },
  // --- Questions Moyennes (5) ---
  {
    id: 'tajweed-q005',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'D\'après Ibn al-Jazarī, qui est en faute au sujet de la récitation ?',
      ar: 'من الآثم في تلاوة القرآن بحسب ابن الجزري؟',
      en: 'According to Ibn al-Jazarī, who is at fault regarding recitation?',
    },
    options: [
      { id: 'a', text: { fr: 'Celui qui ne connaît pas les noms des règles', ar: 'من لا يعرف أسماء الأحكام', en: 'One who does not know the names of the rules' } },
      { id: 'b', text: { fr: 'Celui qui ne récite pas avec une belle voix', ar: 'من لا يقرأ بصوت حسن', en: 'One who does not recite with a beautiful voice' } },
      { id: 'c', text: { fr: 'Celui qui ne connaît pas les dix lectures', ar: 'من لا يعرف القراءات العشر', en: 'One who does not know the ten readings' } },
      { id: 'd', text: { fr: 'Celui qui ne corrige pas sa récitation du Coran', ar: 'من لم يصحح القرآن', en: 'One who does not correct his recitation of the Quran' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Prendre le tajwīd est une obligation : celui qui ne corrige pas sa récitation du Coran est en faute » (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, vers 27, éd. al-Qāsim p. 62). L\'éditeur précise, d\'après l\'autographe, que le texte dit « ne corrige pas » (yuṣaḥḥiḥ) : la faute vise celui qui, pouvant corriger sa lecture, ne le fait pas.',
      ar: 'قال ابن الجزري: والأخذ بالتجويد حتم لازم، من لم يصحح القرآن آثم (ابن الجزري، المقدمة الجزرية، البيت 27، ت القاسم ص 62)، وبيّن المحقق أن لفظ « يصحح » هو الثابت بخط المصنف.',
      en: '"Taking up tajwīd is a binding obligation: whoever does not correct his recitation of the Quran is at fault" (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, verse 27, al-Qāsim ed. p. 62). The editor notes, from the author\'s autograph, that the text says "does not correct" (yuṣaḥḥiḥ): the fault concerns one who could correct his reading and does not.',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-001',
    },
    points: 15,
    tags: ['tajweed', 'obligation'],
  },
  {
    id: 'tajweed-q006',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Dans la gorge, d\'où sortent le hamza et le hā\' ?',
      ar: 'من أين يخرج الهمز والهاء من الحلق؟',
      en: 'Where in the throat do hamza and hā\' come from?',
    },
    options: [
      { id: 'a', text: { fr: 'Du fond de la gorge (le plus éloigné)', ar: 'من أقصى الحلق', en: 'From the deepest part of the throat' } },
      { id: 'b', text: { fr: 'Du milieu de la gorge', ar: 'من وسط الحلق', en: 'From the middle of the throat' } },
      { id: 'c', text: { fr: 'Du haut de la gorge (le plus proche)', ar: 'من أدنى الحلق', en: 'From the nearest part of the throat' } },
      { id: 'd', text: { fr: 'Des lèvres', ar: 'من الشفتين', en: 'From the lips' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Puis au fond de la gorge : hamza, hā\' ; puis à son milieu : \'ayn, ḥā\' ; au plus proche : ghayn, khā\' » (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, vers 11-12, éd. al-Qāsim p. 56).',
      ar: 'قال ابن الجزري: ثم لأقصى الحلق همز هاء، ثم لوسطه فعين حاء، أدناه غين خاؤها (ابن الجزري، المقدمة الجزرية، البيتان 11-12، ت القاسم ص 56).',
      en: '"Then at the deepest part of the throat: hamza, hā\'; then at its middle: \'ayn, ḥā\'; at the nearest: ghayn, khā\'" (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, verses 11-12, al-Qāsim ed. p. 56).',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-002',
    },
    points: 15,
    tags: ['tajweed', 'makharij', 'halq'],
  },
  {
    id: 'tajweed-q007',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelles lettres sortent des deux lèvres ?',
      ar: 'ما الحروف التي تخرج من الشفتين؟',
      en: 'Which letters come from the two lips?',
    },
    options: [
      { id: 'a', text: { fr: 'Le ṣād, le zāy et le sīn', ar: 'الصاد والزاي والسين', en: 'Ṣād, zāy and sīn' } },
      { id: 'b', text: { fr: 'Le wāw, le bā\' et le mīm ; le fā\' sort de l\'intérieur de la lèvre avec le bout des incisives supérieures', ar: 'الواو والباء والميم، والفاء من بطن الشفة مع أطراف الثنايا العليا', en: 'Wāw, bā\' and mīm; fā\' comes from the inner lip with the tips of the upper incisors' } },
      { id: 'c', text: { fr: 'Le qāf et le kāf', ar: 'القاف والكاف', en: 'Qāf and kāf' } },
      { id: 'd', text: { fr: 'L\'alif seul', ar: 'الألف وحدها', en: 'Alif alone' } },
    ],
    correctAnswer: 1,
    explanation: {
      fr: '« Et de l\'intérieur de la lèvre : le fā\', avec le bout des incisives supérieures ; des deux lèvres : le wāw, le bā\', le mīm ; et la ghunna a pour point de sortie le khayshūm » (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, vers 18-19, éd. al-Qāsim p. 58).',
      ar: 'قال ابن الجزري: ومن بطن الشفه فالفا مع اطراف الثنايا المشرفه، للشفتين الواو باء ميم، وغنة مخرجها الخيشوم (ابن الجزري، المقدمة الجزرية، البيتان 18-19، ت القاسم ص 58).',
      en: '"And from the inside of the lip: the fā\', with the tips of the upper incisors; from the two lips: wāw, bā\', mīm; and the ghunna comes out of the nasal cavity" (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, verses 18-19, al-Qāsim ed. p. 58).',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-002',
    },
    points: 15,
    tags: ['tajweed', 'makharij', 'levres'],
  },
  {
    id: 'tajweed-q008',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quel est le point de sortie de la ghunna (nasalisation) ?',
      ar: 'ما مخرج الغنة؟',
      en: 'What is the point of exit of the ghunna (nasalisation)?',
    },
    options: [
      { id: 'a', text: { fr: 'La gorge', ar: 'الحلق', en: 'The throat' } },
      { id: 'b', text: { fr: 'Le bout de la langue', ar: 'طرف اللسان', en: 'The tip of the tongue' } },
      { id: 'c', text: { fr: 'La cavité nasale (al-khayshūm)', ar: 'الخيشوم', en: 'The nasal cavity (al-khayshūm)' } },
      { id: 'd', text: { fr: 'Les lèvres', ar: 'الشفتان', en: 'The lips' } },
    ],
    correctAnswer: 2,
    explanation: {
      fr: '« Et la ghunna : son point de sortie est le khayshūm » (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, vers 19, éd. al-Qāsim p. 58).',
      ar: 'قال ابن الجزري: وغنة مخرجها الخيشوم (ابن الجزري، المقدمة الجزرية، البيت 19، ت القاسم ص 58).',
      en: '"And the ghunna: its point of exit is the khayshūm" (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, verse 19, al-Qāsim ed. p. 58).',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-002',
    },
    points: 15,
    tags: ['tajweed', 'ghunna'],
  },
  {
    id: 'tajweed-q009',
    type: 'single',
    difficulty: 'medium',
    question: {
      fr: 'Quelle caractéristique est l\'opposé d\'al-jahr (la sonorité) ?',
      ar: 'ما الصفة المقابلة للجهر؟',
      en: 'Which characteristic is the opposite of al-jahr (voicing)?',
    },
    options: [
      { id: 'a', text: { fr: 'Al-isti\'lā\'', ar: 'الاستعلاء', en: 'Al-isti\'lā\'' } },
      { id: 'b', text: { fr: 'Al-qalqala', ar: 'القلقلة', en: 'Al-qalqala' } },
      { id: 'c', text: { fr: 'Aṣ-ṣafīr', ar: 'الصفير', en: 'Aṣ-ṣafīr' } },
      { id: 'd', text: { fr: 'Al-hams (le chuchotement), dont les lettres sont réunies dans « fa-ḥaththahu shakhṣun sakat »', ar: 'الهمس، وحروفه: فحثه شخص سكت', en: 'Al-hams (whispering), whose letters are gathered in "fa-ḥaththahu shakhṣun sakat"' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Ses caractéristiques : sonorité, mollesse, abaissement, ouverture, retenue, et dis leurs contraires » ; « ses lettres chuchotées : fa-ḥaththahu shakhṣun sakat » (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, vers 20-21, éd. al-Qāsim p. 59).',
      ar: 'قال ابن الجزري: صفاتها جهر ورخو مستفل، منفتح مصمتة والضد قل، مهموسها فحثه شخص سكت (ابن الجزري، المقدمة الجزرية، البيتان 20-21، ت القاسم ص 59).',
      en: '"Its characteristics: voicing, softness, lowering, openness, restraint, and state their opposites"; "its whispered letters: fa-ḥaththahu shakhṣun sakat" (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, verses 20-21, al-Qāsim ed. p. 59).',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-003',
    },
    points: 15,
    tags: ['tajweed', 'sifat', 'hams'],
  },
  // --- Questions Difficiles (3) ---
  {
    id: 'tajweed-q010',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Combien de points d\'articulation (makhārij) Ibn al-Jazarī compte-t-il, selon l\'avis qu\'il retient ?',
      ar: 'كم عدد مخارج الحروف عند ابن الجزري على القول الذي اختاره؟',
      en: 'How many points of articulation (makhārij) does Ibn al-Jazarī count, according to the view he chooses?',
    },
    options: [
      { id: 'a', text: { fr: 'Cinq', ar: 'خمسة', en: 'Five' } },
      { id: 'b', text: { fr: 'Vingt-neuf', ar: 'تسعة وعشرون', en: 'Twenty-nine' } },
      { id: 'c', text: { fr: 'Dix', ar: 'عشرة', en: 'Ten' } },
      { id: 'd', text: { fr: 'Dix-sept', ar: 'سبعة عشر', en: 'Seventeen' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Les points de sortie des lettres sont dix-sept, selon ce que retient celui qui a examiné la question » (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, vers 9, éd. al-Qāsim p. 56). Ils se répartissent dans cinq zones : la cavité, la gorge, la langue, les lèvres et la cavité nasale.',
      ar: 'قال ابن الجزري: مخارج الحروف سبعة عشر، على الذي يختاره من اختبر (ابن الجزري، المقدمة الجزرية، البيت 9، ت القاسم ص 56).',
      en: '"The points of exit of the letters are seventeen, according to what one who has examined it chooses" (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, verse 9, al-Qāsim ed. p. 56). They fall into five zones: the cavity, the throat, the tongue, the lips and the nasal cavity.',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-002',
    },
    points: 20,
    tags: ['tajweed', 'makharij'],
  },
  {
    id: 'tajweed-q011',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelles sont les lettres de la qalqala (l\'écho) ?',
      ar: 'ما حروف القلقلة؟',
      en: 'What are the letters of qalqala (the echo)?',
    },
    options: [
      { id: 'a', text: { fr: 'Celles de « quṭbu jadin » : qāf, ṭā\', bā\', jīm, dāl', ar: 'حروف « قطب جد »: القاف والطاء والباء والجيم والدال', en: 'Those of "quṭbu jadin": qāf, ṭā\', bā\', jīm, dāl' } },
      { id: 'b', text: { fr: 'Le ṣād, le zāy et le sīn', ar: 'الصاد والزاي والسين', en: 'Ṣād, zāy and sīn' } },
      { id: 'c', text: { fr: 'Le wāw et le yā\'', ar: 'الواو والياء', en: 'Wāw and yā\'' } },
      { id: 'd', text: { fr: 'Le mīm et le nūn', ar: 'الميم والنون', en: 'Mīm and nūn' } },
    ],
    correctAnswer: 0,
    explanation: {
      fr: '« Ses lettres sifflantes : ṣād, zāy, sīn ; la qalqala : « quṭbu jadin » ; et la douceur : wāw et yā\' » (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, vers 24-25, éd. al-Qāsim p. 60).',
      ar: 'قال ابن الجزري: صفيرها صاد وزاي سين، قلقلة قطب جد، واللين واو وياء (ابن الجزري، المقدمة الجزرية، البيتان 24-25، ت القاسم ص 60).',
      en: '"Its whistling letters: ṣād, zāy, sīn; qalqala: \'quṭbu jadin\'; and softness: wāw and yā\'" (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, verses 24-25, al-Qāsim ed. p. 60).',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-003',
    },
    points: 20,
    tags: ['tajweed', 'sifat', 'qalqala'],
  },
  {
    id: 'tajweed-q012',
    type: 'single',
    difficulty: 'hard',
    question: {
      fr: 'Quelles sont les lettres sifflantes (aṣ-ṣafīr) ?',
      ar: 'ما حروف الصفير؟',
      en: 'What are the whistling letters (aṣ-ṣafīr)?',
    },
    options: [
      { id: 'a', text: { fr: 'Le hamza et le hā\'', ar: 'الهمزة والهاء', en: 'Hamza and hā\'' } },
      { id: 'b', text: { fr: 'Le qāf et le ṭā\'', ar: 'القاف والطاء', en: 'Qāf and ṭā\'' } },
      { id: 'c', text: { fr: 'Le lām et le rā\'', ar: 'اللام والراء', en: 'Lām and rā\'' } },
      { id: 'd', text: { fr: 'Le ṣād, le zāy et le sīn', ar: 'الصاد والزاي والسين', en: 'Ṣād, zāy and sīn' } },
    ],
    correctAnswer: 3,
    explanation: {
      fr: '« Ses lettres sifflantes : ṣād, zāy, sīn » (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, vers 24, éd. al-Qāsim p. 60).',
      ar: 'قال ابن الجزري: صفيرها صاد وزاي سين (ابن الجزري، المقدمة الجزرية، البيت 24، ت القاسم ص 60).',
      en: '"Its whistling letters: ṣād, zāy, sīn" (Ibn al-Jazarī, al-Muqaddima al-Jazariyya, verse 24, al-Qāsim ed. p. 60).',
    },
    reference: {
      courseSlug: 'introduction-tajweed',
      lessonId: 'lesson-003',
    },
    points: 20,
    tags: ['tajweed', 'sifat', 'safir'],
  },
];

// ============================================
// Export du Quiz
// ============================================

export const quizTajweed: Quiz = {
  id: 'quiz-tajweed-basics',
  type: 'module',
  courseSlug: 'introduction-tajweed',
  level: 'beginner',
  title: {
    fr: 'Quiz : Bases du Tajweed',
    ar: 'اختبار: أساسيات التجويد',
    en: 'Quiz: Tajweed Basics',
  },
  description: {
    fr: 'Testez vos connaissances sur le tajwīd, les points d\'articulation des lettres et leurs caractéristiques.',
    ar: 'اختبر معلوماتك عن التجويد ومخارج الحروف وصفاتها.',
    en: 'Test your knowledge of tajwīd, the points of articulation of the letters and their characteristics.',
  },
  instructions: {
    fr: 'Chaque règle est tirée d\'al-Muqaddima al-Jazariyya d\'Ibn al-Jazarī (vers et page indiqués). Le tajwīd s\'apprend surtout de vive voix : récite auprès d\'un enseignant qualifié.',
    ar: 'كل قاعدة مأخوذة من المقدمة الجزرية لابن الجزري (مع رقم البيت والصفحة). والتجويد يؤخذ بالتلقي: اقرأ على معلم متقن.',
    en: 'Each rule is taken from Ibn al-Jazarī\'s al-Muqaddima al-Jazariyya (verse and page given). Tajwīd is learned above all orally: recite to a qualified teacher.',
  },
  questions,
  duration: 10,
  passingScore: 70,
  maxAttempts: 3,
  shuffleQuestions: true,
  shuffleOptions: false,
  showCorrectAnswer: true,
  showExplanation: 'after_submit',
  allowReview: true,
  createdAt: '2026-01-30',
  updatedAt: '2026-12-08',
};

export default quizTajweed;
