import type { Metadata } from 'next'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import { SITE_CONFIG } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Mentions Légales',
  description: 'Mentions légales et coordonnées officielles de MOSALA MABOKO à Kinshasa, RDC.',
  alternates: { canonical: '/mentions-legales' },
}

export default function MentionsLegalesPage() {
  return (
    <div>
      <Navbar />
      <main className="py-14 lg:py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white rounded-3xl border border-gray-100 p-8 lg:p-12 space-y-6">
          <h1 className="text-3xl font-black text-[#0f1f4a]" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Mentions Légales
          </h1>
          <div className="text-sm text-gray-600 space-y-2 leading-relaxed">
            <p><strong>Éditeur du site :</strong> {SITE_CONFIG.legal.entity}</p>
            <p><strong>Nom commercial :</strong> MOSALA MABOKO</p>
            <p><strong>Capital social :</strong> {SITE_CONFIG.legal.capital}</p>
            <p><strong>RCCM :</strong> {SITE_CONFIG.legal.registryNumber}</p>
            <p><strong>Siège social :</strong> {SITE_CONFIG.legal.registeredOffice}</p>
            <p><strong>Représentant légal :</strong> {SITE_CONFIG.legal.representative}</p>
            <p><strong>Zone principale d&apos;activité :</strong> Kinshasa, {SITE_CONFIG.contact.country}</p>
            <p><strong>Email officiel :</strong> {SITE_CONFIG.contact.email}</p>
            <p><strong>Téléphone / WhatsApp :</strong> {SITE_CONFIG.contact.phoneDisplay}</p>
            <p><strong>Domaine officiel :</strong> https://{SITE_CONFIG.officialDomain}</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
