/**
 * Histoire Islamique - Leçon 006 : Khadīja et 'Ā'isha
 * Index des traductions
 */

import { content as frContent } from './fr';
import { content as arContent } from './ar';
import { content as enContent } from './en';

export const lesson006 = {
  id: 'lesson-006',
  slug: '006-khadija-aicha',
  duration: '40min',
  order: 6,
  title: {
    fr: 'Khadīja et \'Ā\'isha — Les Mères des Croyants',
    ar: 'خديجة وعائشة — أمهات المؤمنين',
    en: 'Khadīja and \'Ā\'isha — The Mothers of the Believers'
  },
  description: {
    fr: 'Celle qui le rassura au premier jour de la Révélation, et celle chez qui les Compagnons venaient chercher la science.',
    ar: 'التي ثبّتته في أول يوم من الوحي، والتي كان الصحابة يسألونها عن العلم.',
    en: 'The one who reassured him on the first day of the Revelation, and the one to whom the Companions came for knowledge.'
  },
  content: {
    fr: frContent,
    ar: arContent,
    en: enContent
  }
};

export default lesson006;
