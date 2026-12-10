/**
 * Fiqh - Lesson 021: صلاة الجمعة
 * Friday Prayer
 */

import type { Lesson } from '@/lib/schemas/course';
import { content as contentAr } from './ar';
import { content as contentEn } from './en';
import { content as contentFr } from './fr';

export const lesson021: Lesson = {
  id: 'lesson-021',
  title: {
    ar: 'صلاة الجمعة',
    en: 'Friday Prayer',
    fr: 'La Prière du Vendredi',
  },
  description: {
    fr: "Règles de la prière du vendredi (jumu'a) selon le rite malékite : sur qui elle est obligatoire, ses conditions, le sermon et l'écoute en silence, celui qui entre pendant le sermon, et la fête tombant un vendredi.",
    ar: "أحكام صلاة الجمعة عند المالكية: على من تجب، وشروطها، والخطبة والإنصات لها، ومن دخل والإمام يخطب، وإذا وافق العيد يوم الجمعة.",
    en: "Rules of the Friday prayer (jumu'ah) in Maliki fiqh: on whom it is obligatory, its conditions, the sermon and listening in silence, one who enters during the sermon, and Eid falling on a Friday.",
  },
  duration: '30 min',
  content: {
    ar: contentAr,
    en: contentEn,
    fr: contentFr,
  },
  order: 3,
};

export default lesson021;
