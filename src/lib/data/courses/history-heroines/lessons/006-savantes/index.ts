import { Lesson } from '../../../types';
import { content as contentFr } from './fr';
import { content as contentAr } from './ar';
import { content as contentEn } from './en';

export const lesson006: Lesson = {
  id: 'heroines-006-savantes',
  title: {
    fr: 'Les Savantes — Celles qui ont Transmis le Savoir',
    ar: 'العالمات — اللواتي نقلن العلم',
    en: 'The Women Scholars — Those Who Passed On Knowledge',
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn,
  },
  duration: '45 min',
  order: 6,
};
