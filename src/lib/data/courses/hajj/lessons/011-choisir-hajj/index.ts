/**
 * Hajj - Leçon 011: Choisir ton Hajj (Ifrād, Qirān, Tamattu')
 * Index du module
 */

import { Lesson } from '../../../types'
import { content as contentFr } from './fr'
import { content as contentAr } from './ar'
import { content as contentEn } from './en'

export const lesson011: Lesson = {
  id: 'lesson-011',
  duration: '40 min',
  order: 11,
  title: {
    fr: 'Choisir ton Hajj : Ifrâd, Qirân ou Tamattu\'',
    ar: 'اختر نسكك: الإفراد أو القران أو التمتع',
    en: 'Choosing Your Hajj: Ifrad, Qiran or Tamattu\''
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn
  }
}

export default lesson011
