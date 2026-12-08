/**
 * Hajj - Leçon 012: Ton Hajj pas à pas (immersion)
 * Index du module
 */

import { Lesson } from '../../../types'
import { content as contentFr } from './fr'
import { content as contentAr } from './ar'
import { content as contentEn } from './en'

export const lesson012: Lesson = {
  id: 'lesson-012',
  duration: '50 min',
  order: 12,
  title: {
    fr: 'Ton Hajj pas à pas : une immersion',
    ar: 'حجُّك خطوةً خطوة: رحلة الحج كأنك فيها',
    en: 'Your Hajj Step by Step: An Immersion'
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn
  }
}

export default lesson012
