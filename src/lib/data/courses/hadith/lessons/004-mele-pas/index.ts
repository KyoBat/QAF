/**
 * Sciences du Hadith - Leçon 004: إن الله كره لكم قيل وقال
 * Délaisser ce qui ne te concerne pas
 * Leave What Does Not Concern You
 */

import { Lesson } from '../../../types'
import { content as contentFr } from './fr'
import { content as contentAr } from './ar'
import { content as contentEn } from './en'

export const lesson004: Lesson = {
  id: 'lesson-004',
  duration: '35 min',
  order: 4,
  title: {
    fr: 'Délaisser ce qui ne te concerne pas',
    ar: 'إن الله كره لكم قيل وقال',
    en: 'Leave What Does Not Concern You',
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn,
  },
}
