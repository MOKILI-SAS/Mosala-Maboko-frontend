import type { Metadata } from 'next'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import { SITE_CONFIG } from '@/lib/config'

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation",
  description:
    "Conditions générales d'utilisation de la plateforme MOSALA MABOKO pour clients et techniciens partenaires en RDC.",
  alternates: { canonical: '/cgu' },
}

export default function CguPage() {
  return (
    <div>
      <Navbar />
      <main className="py-14 lg:py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white rounded-3xl border border-gray-100 p-8 lg:p-12 space-y-6">
          <h1 className="text-3xl font-black text-[#0f1f4a]" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Conditions Générales d&apos;Utilisation
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed">
            La plateforme <strong>{SITE_CONFIG.name}</strong> permet aux particuliers et aux entreprises à Kinshasa (RDC) de décrire une demande de travaux et de la transmettre à l’équipe MOSALA MABOKO.
          </p>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-gray-900">1. Objet du service</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les demandes de prestation sont enregistrées pour étude par l’équipe. La disponibilité du professionnel, le périmètre des travaux et les conditions d’intervention doivent être confirmés avant toute intervention.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-gray-900">2. Devis et réalisation</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le périmètre des travaux et les conditions tarifaires font l&apos;objet d&apos;une validation préalable avant l&apos;exécution de l&apos;intervention.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-gray-900">3. Support et réclamations</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour toute question, contactez notre support à{' '}
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[#1f3d87] font-semibold underline">
                {SITE_CONFIG.contact.email}
              </a>{' '}
              ou par téléphone au {SITE_CONFIG.contact.phoneDisplay}.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
