/**
 * Cours: Le Pèlerinage (Al-Hajj)
 * Métadonnées du cours
 */

import { CourseMeta } from '../types'

export const hajjMeta: CourseMeta = {
  id: 'course-hajj',
  slug: 'fiqh-hajj',
  title: {
    fr: 'Le Pèlerinage : Hajj et Omra',
    ar: 'الحج والعمرة',
    en: 'Pilgrimage: Hajj and Umrah',
  },
  description: {
    fr: 'Les règles du Hajj et de la Omra d\'après le Coran, les hadiths authentiques et le Muwaṭṭa\' de l\'imam Mālik : conditions, piliers, obligations, interdits, compensations et les trois façons de faire le Hajj ; puis le Hajj et la Omra vécus pas à pas, la visite de Médine et les dix jours de Dhul-Hijja.',
    ar: 'أحكام الحج والعمرة من القرآن والأحاديث الصحيحة وموطأ الإمام مالك: الشروط والأركان والواجبات والمحظورات والجوابر وأنواع النسك، ثم الحج والعمرة خطوة خطوة، وزيارة المدينة، وعشر ذي الحجة.',
    en: 'The rules of Hajj and Umrah from the Qur\'an, authentic hadiths and Imam Malik\'s Muwatta\': conditions, pillars, obligations, prohibitions, compensations and the three types of Hajj; then Hajj and Umrah lived step by step, the visit to Madina and the ten days of Dhul-Hijja.',
  },
  category: 'fiqh',
  level: 'beginner',
  duration: '11h 00min',
  instructor: 'TahaLearn Academy',
  image: '/images/courses/fiqh/hajj.svg',
  tags: ['fiqh', 'hajj', 'umrah', 'pilgrimage', 'worship', 'makkah'],
  featured: true,
  published: true,
  resources: [],
  createdAt: '2025-12-05T00:00:00.000Z',
  updatedAt: '2026-12-08T00:00:00.000Z',
}
