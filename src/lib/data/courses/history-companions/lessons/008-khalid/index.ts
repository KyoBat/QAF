/**
 * L'Épée d'Allah — Khālid ibn al-Walīd
 * Lesson index - exports all language versions
 */

import { content as contentFr } from './fr';
import { content as contentAr } from './ar';
import { content as contentEn } from './en';

export const lesson008 = {
  id: 'lesson-008',
  slug: '008-khalid',
  duration: '40min',
  order: 8,
  title: {
    fr: 'L\'Épée d\'Allah — Khālid ibn al-Walīd',
    ar: 'سيف الله — خالد بن الوليد',
    en: 'The Sword of Allah — Khālid ibn al-Walīd'
  },
  description: {
    fr: 'De la cavalerie de Quraysh à l\'étendard de Mu\'ta : un héros que le Prophète ﷺ défendit, et dont il désavoua aussi l\'erreur.',
    ar: 'من خيل قريش إلى راية مؤتة: بطل دافع عنه النبي ﷺ، وتبرأ من خطئه أيضا.',
    en: 'From the cavalry of Quraysh to the banner of Mu\'ta: a hero whom the Prophet ﷺ defended, and whose mistake he also disavowed.'
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn
  }
};

export default lesson008;
