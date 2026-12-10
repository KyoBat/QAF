/**
 * Fiqh - Lesson 019: صلاة المسافر
 * Traveler's Prayer
 */

import type { Lesson } from '@/lib/schemas/course';
import { content as contentAr } from './ar';
import { content as contentEn } from './en';
import { content as contentFr } from './fr';

export const lesson019: Lesson = {
  id: 'lesson-019',
  title: {
    ar: 'صلاة المسافر',
    en: "The Traveler's Prayer",
    fr: 'La Prière du Voyageur',
  },
  description: {
    fr: "La prière du voyageur selon l'école malikite, d'après la Risāla, al-Mudawwana et al-Kāfī : distance de quatre burud, raccourcissement (qasr) à 2 rak'at, début et fin du voyage, séjour de quatre jours, regroupement (jam') et prière derrière un résident.",
    ar: "أحكام صلاة المسافر عند المالكية من الرسالة والمدونة والكافي: مسافة القصر، ومتى يبدأ ومتى ينتهي، ومدة الإقامة، والجمع بين الصلاتين، والمسافر خلف المقيم.",
    en: "The traveler's prayer in the Maliki school, from the Risāla, al-Mudawwana and al-Kāfī: the distance of four burud, shortening (qasr) to 2 rak'at, when travel begins and ends, the four-day stay, combining (jam') and praying behind a resident.",
  },
  duration: '30 min',
  content: {
    ar: contentAr,
    en: contentEn,
    fr: contentFr,
  },
  order: 1,
};

export default lesson019;
