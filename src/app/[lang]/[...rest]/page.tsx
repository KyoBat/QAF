/**
 * Toute URL /fr|ar|en/… qui ne correspond à aucune page. Sans cette route,
 * Next servait la 404 globale, en français quelle que soit la langue de l'URL ;
 * ici, la 404 est rendue dans le layout [lang] : <html lang/dir>, en-tête,
 * pied de page et texte dans la langue de l'URL, statut 404 (voir
 * PageIntrouvable).
 *
 * La route doit être prérendue (generateStaticParams, même vide : rendu à la
 * première demande puis mis en cache, comme les cours inexistants). Rendue
 * dynamiquement, elle envoie ses en-têtes avant que le notFound() de la
 * frontière <Suspense> n'arrive : la 404 partait avec un statut 200.
 */

import type { Metadata } from 'next'
import type { Locale } from '@/locales'
import { PageIntrouvable } from '@/components/PageIntrouvable'

const LOCALES: Locale[] = ['fr', 'ar', 'en']

const TITRES: Record<Locale, string> = {
  fr: 'Page introuvable',
  ar: 'الصفحة غير موجودة',
  en: 'Page not found',
}

interface PageInexistanteProps {
  params: Promise<{ lang: string }>
}

export function generateStaticParams() {
  return []
}

function langueDe(lang: string): Locale {
  return LOCALES.includes(lang as Locale) ? (lang as Locale) : 'fr'
}

export async function generateMetadata({ params }: PageInexistanteProps): Promise<Metadata> {
  const { lang } = await params
  return { title: TITRES[langueDe(lang)] }
}

export default async function PageInexistante({ params }: PageInexistanteProps) {
  const { lang } = await params
  return <PageIntrouvable locale={langueDe(lang)} />
}
