/**
 * Hajj - Leçon 013: Fidya, Hady et Ihsâr (quand il faut compenser)
 * Index du module
 */

import { Lesson } from '../../../types'
import { content as contentFr } from './fr'
import { content as contentAr } from './ar'
import { content as contentEn } from './en'

export const lesson013: Lesson = {
  id: 'lesson-013',
  duration: '40 min',
  order: 13,
  title: {
    fr: 'Quand il faut compenser : Fidya, Hady et Ihsâr',
    ar: 'حين يلزمك الجبر: الفدية والهدي والإحصار',
    en: 'When Compensation Is Due: Fidya, Hady and Ihsar'
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn
  }
}

export default lesson013
