import type { CourseMeta } from '../types';

export const fiqhMuamalatMeta: CourseMeta = {
  id: 'course-022',
  slug: 'fiqh-muamalat',
  title: {
    ar: 'فقه المعاملات',
    fr: 'Fiqh des Transactions',
    en: 'Fiqh of Transactions',
  },
  description: {
    ar: 'أحكام البيوع والمعاملات المالية من القرآن والسنة الصحيحة وقرارات مجمع الفقه الإسلامي الدولي',
    fr: "Les règles du commerce et des transactions financières d'après le Coran, la Sunna authentique et les résolutions de l'Académie internationale du fiqh islamique",
    en: "The rules of trade and financial transactions from the Qur'an, the authentic Sunna and the resolutions of the International Islamic Fiqh Academy",
  },
  category: 'fiqh',
  level: 'intermediate',
  duration: '8h',
  instructor: 'TahaLearn Academy',
  image: '/images/courses/fiqh/muamalat.svg',
  tags: ['fiqh', 'muamalat', 'commerce', 'transactions', 'halal'],
  featured: false,
  published: true,
  resources: [],
  createdAt: '2026-01-24',
  updatedAt: '2026-01-24',
};
