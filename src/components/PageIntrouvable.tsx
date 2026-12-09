/**
 * Réponse « introuvable » d'une page localisée (cours ou leçon inexistants) :
 * statut 404, et un HTML servi qui garde son <html lang/dir>.
 *
 * Un notFound() appelé directement dans la page fait échouer le rendu serveur
 * de tout le document : Next 16 sert alors une coque de secours
 * <html id="__next_error__"> sans lang, que seul le JavaScript corrige, et ce
 * quel que soit le layout qui rend <html>. Lancé ici, sous une frontière
 * <Suspense>, le notFound() n'échoue que cette frontière : le layout [lang]
 * (langue, en-tête, pied de page) est rendu côté serveur, le repli affiche
 * déjà la 404 dans la langue de l'URL, et Next renvoie bien le statut 404.
 * Côté client, la frontière de app/[lang]/not-found prend le relais.
 */

import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { NotFoundContent } from '@/components/NotFoundContent'

function Introuvable(): never {
  notFound()
}

export function PageIntrouvable({ locale }: { locale: string }) {
  return (
    <Suspense fallback={<NotFoundContent locale={locale} />}>
      <Introuvable />
    </Suspense>
  )
}
