/**
 * Fiqh - Leçon 015: فضائل الصلاة ومبطلاتها
 * Index de la leçon
 */

import { Lesson } from '../../../types'
import { content as contentFr } from './fr'
import { content as contentAr } from './ar'
import { content as contentEn } from './en'

export const lesson015: Lesson = {
  id: 'lesson-015',
  duration: '45 min',
  order: 5,
  title: {
    fr: 'Les Vertus et Annulatifs de la Salat',
    ar: 'فضائل الصلاة ومبطلاتها',
    en: 'Virtues and Nullifiers of Salah',
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn,
  },
}
