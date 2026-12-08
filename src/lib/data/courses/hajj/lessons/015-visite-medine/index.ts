/**
 * Hajj - Leçon 015: La visite de Médine
 * Index du module
 */

import { Lesson } from '../../../types'
import { content as contentFr } from './fr'
import { content as contentAr } from './ar'
import { content as contentEn } from './en'

export const lesson015: Lesson = {
  id: 'lesson-015',
  duration: '30 min',
  order: 15,
  title: {
    fr: 'La visite de Médine',
    ar: 'زيارة المدينة',
    en: 'Visiting Madina'
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn
  }
}

export default lesson015
