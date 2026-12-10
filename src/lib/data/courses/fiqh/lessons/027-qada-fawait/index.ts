/**
 * Fiqh - Lesson 027: قضاء الفوائت
 * Making Up Missed Prayers
 */

import type { Lesson } from '@/lib/schemas/course';
import { content as contentAr } from './ar';
import { content as contentEn } from './en';
import { content as contentFr } from './fr';

export const lesson027: Lesson = {
  id: 'lesson-027',
  title: {
    ar: 'قضاء الفوائت',
    en: 'Making Up Missed Prayers',
    fr: 'Le Rattrapage des Prières Manquées',
  },
  description: {
    fr: "Comment rattraper ses prières manquées selon l'école malikite : la prier dès qu'on s'en souvient, à toute heure, l'ordre de rattrapage, les nombreuses prières manquées et le repentir de celui qui a délaissé la prière, d'après la Risāla, al-Mudawwana et al-Kāfī.",
    ar: "كيف تُقضى الفوائت في المذهب المالكي: يصليها حين يذكرها في أي ساعة، وترتيبها، ومن عليه صلوات كثيرة، وتوبة تارك الصلاة عمدًا مع القضاء، من الرسالة والمدونة والكافي.",
    en: "How to make up missed prayers in the Maliki school: praying them when remembered at any hour, the order of making up, owing many prayers, and the repentance of one who abandoned prayer, from the Risāla, al-Mudawwana and al-Kāfī.",
  },
  duration: '25 min',
  content: {
    ar: contentAr,
    en: contentEn,
    fr: contentFr,
  },
  order: 9,
};

export default lesson027;
