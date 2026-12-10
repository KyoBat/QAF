/**
 * Fiqh - Lesson 020: صلاة المريض
 * Prayer of the Sick
 */

import type { Lesson } from '@/lib/schemas/course';
import { content as contentAr } from './ar';
import { content as contentEn } from './en';
import { content as contentFr } from './fr';

export const lesson020: Lesson = {
  id: 'lesson-020',
  title: {
    ar: 'صلاة المريض',
    en: 'Prayer of the Sick',
    fr: 'La Prière du Malade',
  },
  description: {
    fr: "La prière du malade selon l'école malikite, d'après la Risāla, al-Mudawwana et al-Kāfī : prière assis, sur le côté ou sur le dos, par signes (īmā'), tayammum, regroupement, perte de conscience et imam malade.",
    ar: "صلاة المريض عند المالكية من الرسالة والمدونة والكافي: الصلاة قاعدًا أو على جنب أو على الظهر بالإيماء، وطهارة المريض، وجمعه، والمغمى عليه، والإمام المريض.",
    en: "The prayer of the sick in the Maliki school, from the Risāla, al-Mudawwana and al-Kāfī: praying sitting, on the side or on the back by signs (ima'), tayammum, combining, loss of consciousness and the sick imam.",
  },
  duration: '25 min',
  content: {
    ar: contentAr,
    en: contentEn,
    fr: contentFr,
  },
  order: 2,
};

export default lesson020;
