/**
 * Hajj - Leçon 014: Ta 'Umra pas à pas (immersion)
 * Index du module
 */

import { Lesson } from '../../../types'
import { content as contentFr } from './fr'
import { content as contentAr } from './ar'
import { content as contentEn } from './en'

export const lesson014: Lesson = {
  id: 'lesson-014',
  duration: '40 min',
  order: 14,
  title: {
    fr: 'Ta \'Umra pas à pas : une immersion',
    ar: 'عمرتك خطوة خطوة',
    en: 'Your \'Umra Step by Step: An Immersion'
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn
  }
}

export default lesson014
