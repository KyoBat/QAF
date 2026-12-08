/**
 * Seerah - Lesson 009: The Persecution of the Muslims
 * اضطهاد المسلمين - La Persécution des Musulmans
 */

import { content as contentAr } from './ar'
import { content as contentFr } from './fr'
import { content as contentEn } from './en'
import { Lesson } from '../../../types'

export const lesson009: Lesson = {
  id: 'seerah-009',
  order: 9,
  duration: '30 min',
  title: {
    ar: 'الاضطهاد والهجرة إلى الحبشة',
    fr: "La Persécution et l'Émigration en Abyssinie",
    en: 'Persecution and the Emigration to Abyssinia',
  },
  content: {
    ar: contentAr,
    fr: contentFr,
    en: contentEn,
  },
}

export default lesson009
