/**
 * Page 404 globale (URL qui ne correspond à aucune route, ou langue inconnue).
 * Retourne un statut HTTP 404 pour que Googlebot identifie correctement les pages inexistantes.
 *
 * Le layout racine ne rend pas <html> (c'est DocumentShell, dans les layouts qui
 * connaissent la langue) : cette page rend donc sa propre coque, en français,
 * pour que le document ait bien son attribut lang.
 */

import { Metadata } from 'next'
import { DocumentShell } from '@/components/DocumentShell'
import { NotFoundContent } from '@/components/NotFoundContent'

export const metadata: Metadata = {
  title: 'Page Introuvable',
  description: 'La page demandée n\'existe pas.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <DocumentShell lang="fr" dir="ltr">
      <NotFoundContent locale="fr" />
    </DocumentShell>
  )
}
