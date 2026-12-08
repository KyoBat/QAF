/**
 * Histoire Islamique - Leçon 004 : 'Alī ibn Abī Ṭālib
 * Index des traductions
 */

import { content as frContent } from './fr';
import { content as arContent } from './ar';
import { content as enContent } from './en';

export const lesson004 = {
  id: 'lesson-004',
  slug: '004-ali',
  duration: '35min',
  order: 4,
  title: {
    fr: '\'Alī ibn Abī Ṭālib — Celui qu\'Aiment Allah et Son Messager',
    ar: 'علي بن أبي طالب — يحبه الله ورسوله',
    en: '\'Alī ibn Abī Ṭālib — Beloved of Allah and His Messenger'
  },
  description: {
    fr: 'Le porteur de l\'étendard de Khaybar, « comme Aaron pour Moïse », Abū Turāb, le meilleur juge selon \'Umar.',
    ar: 'حامل راية خيبر، بمنزلة هارون من موسى، أبو تراب، وأقضى الصحابة كما قال عمر.',
    en: 'The bearer of the banner at Khaybar, "like Aaron to Moses", Abū Turāb, the best judge according to \'Umar.'
  },
  content: {
    fr: frContent,
    ar: arContent,
    en: enContent
  }
};

export default lesson004;
