import { Lesson } from '../../../types';
import { content as contentFr } from './fr';
import { content as contentAr } from './ar';
import { content as contentEn } from './en';

export const lesson005: Lesson = {
  id: 'heroines-005-combattantes',
  title: {
    fr: 'Au Cœur des Batailles — Umm Sulaym, Umm Ḥarām et les Croyantes',
    ar: 'في قلب المعارك — أم سليم وأم حرام والمؤمنات',
    en: 'At the Heart of the Battles — Umm Sulaym, Umm Ḥarām and the Believing Women',
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn,
  },
  duration: '40 min',
  order: 5,
};
