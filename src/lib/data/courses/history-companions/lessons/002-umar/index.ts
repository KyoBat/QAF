/**
 * Histoire Islamique - Leçon 002 : 'Umar ibn al-Khaṭṭāb
 * Index des traductions
 */

import { content as frContent } from './fr';
import { content as arContent } from './ar';
import { content as enContent } from './en';

export const lesson002 = {
  id: 'lesson-002',
  slug: '002-umar',
  duration: '35min',
  order: 2,
  title: {
    fr: '\'Umar ibn al-Khaṭṭāb — Celui qui S\'Arrêtait Devant le Livre d\'Allah',
    ar: 'عمر بن الخطاب — الوقّاف عند كتاب الله',
    en: '\'Umar ibn al-Khaṭṭāb — The One Who Stopped at the Book of Allah'
  },
  description: {
    fr: 'Celui qui ligotait les musulmans devint leur force : un calife dur envers lui-même, attentif aux faibles, martyr à l\'aube.',
    ar: 'الذي كان يوثق المسلمين صار عزّهم: خليفة شديد على نفسه، رحيم بالضعفاء، استُشهد في صلاة الفجر.',
    en: 'The man who tied up the Muslims became their strength: a caliph hard on himself, caring for the weak, martyred at dawn.'
  },
  content: {
    fr: frContent,
    ar: arContent,
    en: enContent
  }
};

export default lesson002;
