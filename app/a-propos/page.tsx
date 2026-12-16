import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import { SERVICE_CATALOG } from '@/lib/service-catalog'
import { SITE_CONFIG } from '@/lib/config'
import { ArrowRight, BadgeCheck, Handshake, MapPin, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'À propos de MOSALA MABOKO',
  description: 'MOSALA MABOKO aide les particuliers et les entreprises à organiser leurs demandes de travaux à Kinshasa.',
  alternates: { canonical: '/a-propos' },
}

export default function AProposPage() {
  return (
    <div>
      <Navbar />
      <main>
        <section className="bg-[#0f1f4a] px-4 py-16 text-white sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#f97316]">À propos</p>
            <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
              Des services techniques plus simples à organiser à Kinshasa.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
              MOSALA MABOKO aide les particuliers et les entreprises à décrire leurs travaux,
              préciser leur adresse et transmettre une demande à un professionnel.
            </p>
            <Link href="/reservation" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f97316] px-6 py-3 font-bold text-white hover:bg-[#ea6600]">
              Décrire mon besoin <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <section className="bg-white px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
            {[
              { icon: MapPin, title: 'Une demande située', text: 'La réservation recueille la commune, le quartier et les détails du travail demandé.' },
              { icon: Handshake, title: 'Une mise en relation', text: 'Les informations transmises servent à organiser le contact entre le client et le professionnel.' },
              { icon: ShieldCheck, title: 'Des conditions à confirmer', text: 'La disponibilité, le prix et le périmètre du travail sont à convenir avant toute intervention.' },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-gray-100 bg-gray-50 p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1f3d87]/10 text-[#1f3d87]"><Icon size={23} /></div>
                <h2 className="mb-2 text-xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>{title}</h2>
                <p className="text-sm leading-relaxed text-gray-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-gray-50 px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-[#f97316]">Notre catalogue</p>
                <h2 className="mt-2 text-3xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>Huit domaines de services</h2>
              </div>
              <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-[#1f3d87] hover:underline">Voir les services <ArrowRight size={16} /></Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICE_CATALOG.map((service) => (
                <div key={service.id} className="rounded-xl border border-gray-100 bg-white p-4 font-semibold text-gray-800">{service.label}</div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0f1f4a] px-4 py-12 text-white sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <BadgeCheck className="mt-1 shrink-0 text-[#f97316]" size={22} />
              <p className="max-w-3xl text-sm leading-relaxed text-white/75">
                La plateforme applique une répartition prévue de 70 % pour l’artisan et 30 % pour MOSALA MABOKO.
                Le paiement et le versement effectif dépendent de la mise en service des moyens de paiement.
              </p>
            </div>
            <Link href="/contact" className="shrink-0 font-semibold text-white underline decoration-[#f97316] underline-offset-4">Nous contacter</Link>
          </div>
          <p className="mx-auto mt-5 max-w-7xl text-xs text-white/45">{SITE_CONFIG.legal.entity} · Kinshasa, RDC · {SITE_CONFIG.officialDomain}</p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
