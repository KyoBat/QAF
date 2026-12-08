/**
 * Histoire Islamique - Leçon 003 : 'Uthmān ibn 'Affān
 * Index des traductions
 */

import { content as frContent } from './fr';
import { content as arContent } from './ar';
import { content as enContent } from './en';

export const lesson003 = {
  id: 'lesson-003',
  slug: '003-uthman',
  duration: '35min',
  order: 3,
  title: {
    fr: '\'Uthmān ibn \'Affān — Celui Devant Qui les Anges Ont de la Pudeur',
    ar: 'عثمان بن عفان — الذي تستحي منه الملائكة',
    en: '\'Uthmān ibn \'Affān — The One Before Whom the Angels Are Modest'
  },
  description: {
    fr: 'Il équipa l\'armée de la détresse, réunit la communauté sur un même texte du Coran, et mourut assiégé, en martyr.',
    ar: 'جهّز جيش العسرة، وجمع الأمة على مصحف واحد، وقُتل محصورا شهيدا.',
    en: 'He equipped the army of hardship, united the community on a single copy of the Quran, and died besieged, a martyr.'
  },
  content: {
    fr: frContent,
    ar: arContent,
    en: enContent
  }
};

export default lesson003;
