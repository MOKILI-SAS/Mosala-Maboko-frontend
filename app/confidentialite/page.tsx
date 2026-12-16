import type { Metadata } from 'next'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import { SITE_CONFIG } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Politique de Confidentialité',
  description:
    'Protection et traitement des données personnelles des clients et artisans sur MOSALA MABOKO.',
  alternates: { canonical: '/confidentialite' },
}

export default function ConfidentialitePage() {
  return (
    <div>
      <Navbar />
      <main className="py-14 lg:py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white rounded-3xl border border-gray-100 p-8 lg:p-12 space-y-6">
          <h1 className="text-3xl font-black text-[#0f1f4a]" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Politique de Confidentialité
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed">
            <strong>{SITE_CONFIG.name}</strong> collecte uniquement les informations nécessaires à la création de votre compte, la coordination de vos interventions techniques à Kinshasa et le traitement des candidatures artisans.
          </p>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-gray-900">Données collectées</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Identité, numéro de téléphone, adresse d&apos;intervention (commune, quartier, avenue) et email facultatif. Les mots de passe sont chiffrés côté serveur et les accès aux espaces privés sont protégés par jeton JWT.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-gray-900">Exercice de vos droits</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour demander la mise à jour ou la suppression de vos données, écrivez à{' '}
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[#1f3d87] font-semibold underline">
                {SITE_CONFIG.contact.email}
              </a>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
