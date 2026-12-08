/**
 * Les Jeunes Compagnons — Ibn 'Abbās et Ibn 'Umar
 * Lesson index - exports all language versions
 */

import { content as contentFr } from './fr';
import { content as contentAr } from './ar';
import { content as contentEn } from './en';

export const lesson009 = {
  id: 'lesson-009',
  slug: '009-jeunes',
  duration: '35min',
  order: 9,
  title: {
    fr: 'Les Jeunes Compagnons — Ibn \'Abbās et Ibn \'Umar',
    ar: 'الصحابة الشباب — ابن عباس وابن عمر',
    en: 'The Young Companions — Ibn \'Abbās and Ibn \'Umar'
  },
  description: {
    fr: 'Deux jeunes Compagnons devenus des références : Ibn \'Abbās, pour qui le Prophète ﷺ demanda la science du Livre, et Ibn \'Umar, qui suivait ses traces jusque dans les détails.',
    ar: 'صحابيان شابان صارا مرجعا: ابن عباس الذي دعا له النبي ﷺ بعلم الكتاب، وابن عمر الذي اتبع آثاره حتى في الدقائق.',
    en: 'Two young Companions who became references: Ibn \'Abbās, for whom the Prophet ﷺ asked for knowledge of the Book, and Ibn \'Umar, who followed his footsteps down to the details.'
  },
  content: {
    fr: contentFr,
    ar: contentAr,
    en: contentEn
  }
};

export default lesson009;
