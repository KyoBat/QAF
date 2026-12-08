/**
 * Index des Quizzes
 * 
 * Ce fichier exporte tous les quizzes disponibles
 * et fournit des fonctions utilitaires pour les récupérer.
 */

// Types
export * from './types';

// Quizzes par cours - Fiqh
export { quizSalatModule } from './fiqh/quiz-salat-module';
import quizPurification from './fiqh/quiz-purification';
export { quizPurification };
import quizZakat from './fiqh/quiz-zakat';
export { quizZakat };
import quizUsulFiqh from './fiqh/quiz-usul-fiqh';
export { quizUsulFiqh };
import quizMuamalat from './fiqh/quiz-muamalat';
export { quizMuamalat };
import quizSalawatKhassa from './fiqh/quiz-salawat-khassa';
export { quizSalawatKhassa };
import quizFamille from './fiqh/quiz-famille';
export { quizFamille };

// Quizzes - Aqeedah
import quizFondementsFoi from './aqeedah/quiz-fondements-foi';
export { quizFondementsFoi };
import quizAqeedahAvancee from './aqeedah/quiz-aqeedah-avancee';
export { quizAqeedahAvancee };
import quizAqeedahNiveau2 from './aqeedah/quiz-aqeedah-niveau-2';
export { quizAqeedahNiveau2 };
import quizSectesRefutations from './aqeedah/quiz-sectes-refutations';
export { quizSectesRefutations };

// Quizzes - Invocations (ADIA)
import quizAdiaQuotidiennes from './adia/quiz-invocations-quotidiennes';
export { quizAdiaQuotidiennes };
import quizAdiaSalat from './adia/quiz-invocations-salat';
export { quizAdiaSalat };
import quizAdiaSituationsVie from './adia/quiz-invocations-situations-vie';
export { quizAdiaSituationsVie };
import quizAdiaSpirituelles from './adia/quiz-invocations-spirituelles';
export { quizAdiaSpirituelles };

// Quizzes - Siyam (Jeûne)
import quizRamadan from './siyam/quiz-ramadan';
export { quizRamadan };

// Quizzes - Hajj
import quizHajjOumra from './hajj/quiz-hajj-oumra';
export { quizHajjOumra };

// Quizzes - Histoire des 4 Imams
import quizHistory4Imams from './history/quiz-4-imams';
export { quizHistory4Imams };
import quizCompagnons from './history/quiz-compagnons';
export { quizCompagnons };
import quizFiqhPratique from './history/quiz-fiqh-pratique';
export { quizFiqhPratique };
import quizViesDesSavants from './history/quiz-vies-des-savants';
export { quizViesDesSavants };
import quizHeroines from './history/quiz-heroines';
export { quizHeroines };

// Quizzes - Seerah
import quizSeerahModule1 from './seerah/quiz-seerah-module-1';
export { quizSeerahModule1 };
import quizSeerahModule2 from './seerah/quiz-seerah-module-2';
export { quizSeerahModule2 };
import quizSeerahModule3 from './seerah/quiz-seerah-module-3';
export { quizSeerahModule3 };
import quizSeerahModule4 from './seerah/quiz-seerah-module-4';
export { quizSeerahModule4 };
import quizSeerahModule5 from './seerah/quiz-seerah-module-5';
export { quizSeerahModule5 };

// Quizzes - Tajweed
import quizTajweed from './tajweed/quiz-tajweed-basics';
export { quizTajweed };

// Quizzes - Hadith Sciences
import quizHadithSciences from './hadith/quiz-hadith-sciences';
export { quizHadithSciences };
import quizHadithsEssentiels from './hadith/quiz-hadiths-essentiels';
export { quizHadithsEssentiels };

// Quizzes - Placement (Évaluation de niveau)
import { quizPlacement, allPlacementQuestions } from './placement/quiz-placement';
export { quizPlacement, allPlacementQuestions };

// Recommendation Engine
export * from './placement/recommendation-engine';

// ============================================
// Fonctions utilitaires
// ============================================

import { Quiz } from './types';
import { quizSalatModule } from './fiqh/quiz-salat-module';

// Registre de tous les quizzes
const allQuizzes: Quiz[] = [
  // Fiqh
  quizSalatModule,
  quizPurification,
  quizZakat,
  quizUsulFiqh,
  quizMuamalat,
  quizSalawatKhassa,
  quizFamille,
  // Aqeedah
  quizFondementsFoi,
  quizAqeedahNiveau2,
  quizAqeedahAvancee,
  quizSectesRefutations,
  // Invocations (ADIA)
  quizAdiaQuotidiennes,
  quizAdiaSalat,
  quizAdiaSituationsVie,
  quizAdiaSpirituelles,
  // Siyam
  quizRamadan,
  // Hajj
  quizHajjOumra,
  // Histoire
  quizHistory4Imams,
  quizCompagnons,
  quizFiqhPratique,
  quizViesDesSavants,
  quizHeroines,
  // Seerah
  quizSeerahModule1,
  quizSeerahModule2,
  quizSeerahModule3,
  quizSeerahModule4,
  quizSeerahModule5,
  // Tajweed
  quizTajweed,
  // Hadith
  quizHadithSciences,
  quizHadithsEssentiels,
  // Placement
  quizPlacement,
];

/**
 * Récupère tous les quizzes disponibles
 */
export function getAllQuizzes(): Quiz[] {
  return allQuizzes;
}

/**
 * Récupère un quiz par son ID
 */
export function getQuizById(id: string): Quiz | undefined {
  return allQuizzes.find(quiz => quiz.id === id);
}

/**
 * Récupère tous les quizzes d'un cours
 */
export function getQuizzesByCourse(courseSlug: string): Quiz[] {
  return allQuizzes.filter(quiz => quiz.courseSlug === courseSlug);
}

/**
 * Récupère les quizzes par type
 */
export function getQuizzesByType(type: Quiz['type']): Quiz[] {
  return allQuizzes.filter(quiz => quiz.type === type);
}

/**
 * Récupère le quiz d'une leçon spécifique (mini-quiz)
 */
export function getMiniQuizByLesson(courseSlug: string, lessonId: string): Quiz | undefined {
  return allQuizzes.find(
    quiz => quiz.type === 'mini' && quiz.courseSlug === courseSlug && quiz.lessonId === lessonId
  );
}

/**
 * Récupère le quiz d'un module spécifique
 */
export function getModuleQuiz(courseSlug: string, moduleId: string): Quiz | undefined {
  return allQuizzes.find(
    quiz => quiz.type === 'module' && quiz.courseSlug === courseSlug && quiz.moduleId === moduleId
  );
}

/**
 * Récupère les quizzes globaux par niveau
 */
export function getGlobalQuizzes(): Quiz[] {
  return allQuizzes.filter(quiz => quiz.type === 'global');
}

/**
 * Statistiques rapides sur les quizzes
 */
export function getQuizStats() {
  const stats = {
    total: allQuizzes.length,
    byCourse: {} as Record<string, number>,
    byType: {
      mini: 0,
      module: 0,
      global: 0,
      placement: 0,
    },
    totalQuestions: 0,
  };

  for (const quiz of allQuizzes) {
    // Par cours
    if (quiz.courseSlug) {
      stats.byCourse[quiz.courseSlug] = (stats.byCourse[quiz.courseSlug] || 0) + 1;
    }
    
    // Par type
    stats.byType[quiz.type]++;
    
    // Total questions
    stats.totalQuestions += quiz.questions.length;
  }

  return stats;
}
