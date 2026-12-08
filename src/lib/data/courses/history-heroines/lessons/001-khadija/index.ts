import { Lesson } from '../../../types';
import { content as contentFr } from './fr';
import { content as contentAr } from './ar';
import { content as contentEn } from './en';

export const lesson001: Lesson = {
  id: 'heroines-001-khadija',
  title: {
    fr: 'Khadīja bint Khuwaylid — La Première Mère des Croyants',
    ar: 'خديجة بنت خويلد — أم المؤمنين الأولى',
    en: 'Khadīja bint Khuwaylid — The First Mother of the Believers',
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn,
  },
  duration: '40 min',
  order: 1,
};
