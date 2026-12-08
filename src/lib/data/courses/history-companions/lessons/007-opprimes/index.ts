/**
 * Les Opprimés — Bilāl, Ṣuhayb, 'Ammār
 * Lesson index - exports all language versions
 */

import { content as contentFr } from './fr';
import { content as contentAr } from './ar';
import { content as contentEn } from './en';

export const lesson007 = {
  id: 'lesson-007',
  slug: '007-opprimes',
  duration: '35min',
  order: 7,
  title: {
    fr: 'Les Opprimés — Bilāl, Ṣuhayb, \'Ammār',
    ar: 'المستضعفون — بلال وصهيب وعمار',
    en: 'The Oppressed — Bilāl, Ṣuhayb, \'Ammār'
  },
  description: {
    fr: 'Bilāl qui répétait « Un ! Un ! », Ṣuhayb l\'enfant enlevé, \'Ammār et ses deux briques : ceux qu\'Allah a élevés après les avoir éprouvés.',
    ar: 'بلال الذي كان يقول: أحد أحد، وصهيب الصبي المسروق، وعمار ولبنتاه: الذين رفعهم الله بعد أن ابتلاهم.',
    en: 'Bilāl who kept saying "One! One!", Ṣuhayb the stolen child, \'Ammār and his two bricks: those whom Allah raised after testing them.'
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn
  }
};

export default lesson007;
