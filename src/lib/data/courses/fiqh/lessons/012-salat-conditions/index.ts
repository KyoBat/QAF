/**
 * Fiqh - Leçon 012: شروط الصلاة
 * Index de la leçon
 */

import { Lesson } from '../../../types'
import { content as contentFr } from './fr'
import { content as contentAr } from './ar'
import { content as contentEn } from './en'

export const lesson012: Lesson = {
  id: 'lesson-012',
  duration: '50 min',
  order: 2,
  title: {
    fr: 'Les Conditions de la Salat',
    ar: 'شروط الصلاة',
    en: 'The Conditions of Salah',
  },
  description: {
    fr: "Les conditions de la prière en islam selon le rite malékite, chacune avec sa preuve : purification, couverture de la awra, entrée du temps, orientation vers la qibla, et les deux avis de l'école sur la pureté du vêtement et du lieu.",
    ar: "شروط الصلاة عند المالكية بأدلتها: الطهارة، ستر العورة، دخول الوقت، استقبال القبلة، والقولان في المذهب في طهارة الثوب والمكان.",
    en: "The conditions of prayer in Maliki fiqh, each with its proof: ritual purity, covering the awra, prayer time, facing the qibla, and the school's two views on clean clothing and place.",
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn,
  },
}
