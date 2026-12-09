/**
 * Page 404 des routes localisées (/fr/*, /ar/*, /en/*), rendue dans le layout
 * [lang] : le document garde son <html lang/dir>, l'en-tête et le pied de page.
 */

'use client'

import { useLocale } from '@/components/providers'
import { NotFoundContent } from '@/components/NotFoundContent'

export default function LangNotFound() {
  const { locale } = useLocale()
  return <NotFoundContent locale={locale} />
}
