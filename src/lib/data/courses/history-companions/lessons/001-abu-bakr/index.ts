/**
 * Histoire Islamique - Leçon 001 : Abū Bakr al-Ṣiddīq
 * Index des traductions
 */

import { content as frContent } from './fr';
import { content as arContent } from './ar';
import { content as enContent } from './en';

export const lesson001 = {
  id: 'lesson-001',
  slug: '001-abu-bakr',
  duration: '35min',
  order: 1,
  title: {
    fr: 'Abū Bakr al-Ṣiddīq — Le Véridique',
    ar: 'أبو بكر الصديق — الخليفة الأول',
    en: 'Abū Bakr al-Ṣiddīq — The Truthful'
  },
  description: {
    fr: 'Celui qui a dit « Il dit vrai » quand les autres disaient « Tu mens », le compagnon de la grotte, le premier calife.',
    ar: 'الذي قال « صدق » حين قال الناس « كذبت »، صاحب الغار، والخليفة الأول.',
    en: 'The one who said "He speaks the truth" when others said "You are lying", the companion of the cave, the first caliph.'
  },
  content: {
    fr: frContent,
    ar: arContent,
    en: enContent
  }
};

export default lesson001;
