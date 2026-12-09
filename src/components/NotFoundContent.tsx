/**
 * Contenu de la page 404, dans la langue de la page.
 * Utilisé par la 404 globale (app/not-found, en français) et par celle des
 * routes localisées (app/[lang]/not-found).
 */

import Link from 'next/link'

type Langue = 'fr' | 'ar' | 'en'

const TEXTES: Record<Langue, { titre: string; texte: string; accueil: string; cours: string }> = {
  fr: {
    titre: 'Page introuvable',
    texte: "La page que vous recherchez n'existe pas ou a été déplacée.",
    accueil: 'Accueil',
    cours: 'Voir les cours',
  },
  ar: {
    titre: 'الصفحة غير موجودة',
    texte: 'الصفحة التي تبحث عنها غير موجودة أو نُقلت إلى مكان آخر.',
    accueil: 'الرئيسية',
    cours: 'تصفح الدورات',
  },
  en: {
    titre: 'Page not found',
    texte: 'The page you are looking for does not exist or has been moved.',
    accueil: 'Home',
    cours: 'Browse the courses',
  },
}

export function NotFoundContent({ locale }: { locale: string }) {
  const lang: Langue = locale === 'ar' || locale === 'en' ? locale : 'fr'
  const t = TEXTES[lang]
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <h1 className="text-6xl font-bold text-primary-600 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-foreground mb-2">{t.titre}</h2>
      <p className="text-muted-foreground mb-8 max-w-md">{t.texte}</p>
      <div className="flex gap-4">
        <Link
          href={`/${lang}`}
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          {t.accueil}
        </Link>
        <Link
          href={`/${lang}/courses`}
          className="px-6 py-3 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
        >
          {t.cours}
        </Link>
      </div>
    </div>
  )
}
