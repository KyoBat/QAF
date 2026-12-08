/**
 * Hajj - Leçon 016: Les dix jours de Dhul-Hijja, pour ceux qui restent
 * Index du module
 */

import { Lesson } from '../../../types'
import { content as contentFr } from './fr'
import { content as contentAr } from './ar'
import { content as contentEn } from './en'

export const lesson016: Lesson = {
  id: 'lesson-016',
  duration: '30 min',
  order: 16,
  title: {
    fr: 'Les dix jours de Dhul-Hijja, pour ceux qui restent',
    ar: 'عشر ذي الحجة لمن لم يحج',
    en: 'The Ten Days of Dhul-Hijja, for Those Who Stay Home'
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn
  }
}

export default lesson016
