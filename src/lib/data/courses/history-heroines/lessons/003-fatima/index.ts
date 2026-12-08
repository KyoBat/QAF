import { Lesson } from '../../../types';
import { content as contentFr } from './fr';
import { content as contentAr } from './ar';
import { content as contentEn } from './en';

export const lesson003: Lesson = {
  id: 'heroines-003-fatima',
  title: {
    fr: 'Fāṭima bint Muḥammad — Maîtresse des Femmes du Paradis',
    ar: 'فاطمة بنت محمد ﷺ — سيدة نساء أهل الجنة',
    en: 'Fāṭima bint Muḥammad — Mistress of the Women of Paradise',
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn,
  },
  duration: '40 min',
  order: 3,
};
