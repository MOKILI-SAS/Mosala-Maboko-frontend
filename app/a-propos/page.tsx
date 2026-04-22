import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import Image from 'next/image'
import Link from 'next/link'
import {
  Target, Eye, Heart, Shield, TrendingUp, Users, Award, Globe, ArrowRight,
} from 'lucide-react'

const values = [
  { icon: Shield, title: 'Confiance', desc: 'Techniciens vérifiés, certifiés et évalués pour garantir votre tranquillité d\'esprit.' },
  { icon: Award, title: 'Excellence', desc: 'Des standards de qualité élevés dans chaque prestation, de l\'arrivée à la finalisation.' },
  { icon: Heart, title: 'Proximité', desc: 'Une plateforme pensée pour les réalités locales de la RDC et de l\'Afrique Francophone.' },
  { icon: TrendingUp, title: 'Innovation', desc: 'La technologie au service de l\'artisanat : réservation en ligne, suivi en temps réel.' },
]

const team = [
  { name: 'Équipe fondatrice', role: 'Direction générale', image: '/images/about-team.jpg' },
  { name: 'Nos techniciens', role: 'Le cœur de MOSALA MABOKO', image: '/images/tech-portrait-1.jpg' },
  { name: 'Support client', role: 'Disponible 7j/7', image: '/images/tech-portrait-2.jpg' },
]

const milestones = [
  { year: '2023', title: 'Création de MOSALA MABOKO', desc: 'Fondation de la plateforme à Kinshasa avec une vision claire : digitaliser l\'artisanat en RDC.' },
  { year: '2024', title: 'Lancement officiel', desc: 'Ouverture de la plateforme avec 50 techniciens certifiés couvrant Kinshasa.' },
  { year: '2025', title: 'Expansion', desc: 'Plus de 500 techniciens, 7 catégories de services, 1 200+ interventions réalisées.' },
  { year: '2026', title: 'Vision Afrique', desc: 'Extension vers d\'autres villes et pays d\'Afrique Francophone : Lubumbashi, Goma, Brazzaville.' },
]

export default function AProposPage() {
  return (
    <div>
      <Navbar />

      {/* Hero */}
      <div className="relative bg-[#0f1f4a] py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-5xl font-black text-white mb-5 text-balance" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
              À propos de <span className="text-[#f97316]">MOSALA MABOKO</span>
            </h1>
            <p className="text-white/70 text-lg leading-relaxed text-pretty">
              MOSALA MABOKO est la première plateforme de mise en relation entre particuliers, ménages
              et entreprises avec des techniciens certifiés en RDC. Notre mission : rendre l&apos;accès à
              des professionnels qualifiés simple, rapide et transparent.
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-20 bg-white" aria-labelledby="mission-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#1f3d87] rounded-2xl p-7 text-white">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                <Target size={24} className="text-white" />
              </div>
              <h2 className="text-xl font-black mb-3" style={{ fontFamily: 'Barlow, sans-serif' }}>Notre Mission</h2>
              <p className="text-white/75 text-sm leading-relaxed">
                Briser la chaîne de recommandations incertaines en mettant à disposition une plateforme
                fiable qui connecte des techniciens certifiés aux personnes qui en ont besoin, en toute
                transparence et efficacité.
              </p>
            </div>
            <div className="bg-[#f97316] rounded-2xl p-7 text-white">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                <Eye size={24} className="text-white" />
              </div>
              <h2 className="text-xl font-black mb-3" style={{ fontFamily: 'Barlow, sans-serif' }}>Notre Vision</h2>
              <p className="text-white/90 text-sm leading-relaxed">
                Devenir la plateforme de référence de l&apos;artisanat et des services techniques en Afrique
                Francophone, en offrant une expérience numérique de classe mondiale adaptée aux réalités locales.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-7 border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-[#1f3d87]/10 flex items-center justify-center mb-4">
                <Globe size={24} className="text-[#1f3d87]" />
              </div>
              <h2 className="text-xl font-black text-gray-900 mb-3" style={{ fontFamily: 'Barlow, sans-serif' }}>Notre Impact</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Créer des opportunités économiques pour les techniciens locaux tout en simplifiant
                la vie des habitants de RDC et d&apos;Afrique Francophone grâce à la digitalisation des services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-20 bg-gray-50" aria-labelledby="story-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1f3d87]/10 border border-[#1f3d87]/20 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#1f3d87]" aria-hidden="true" />
                <span className="text-[#1f3d87] text-sm font-semibold">Notre Histoire</span>
              </div>
              <h2 id="story-heading" className="text-3xl font-black text-gray-900 mb-5 text-balance" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
                Un problème réel,{' '}
                <span className="text-[#f97316]">une solution concrète</span>
              </h2>
              <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  Trouver un technicien compétent en RDC n&apos;est pas chose facile. Tout le monde se prétend
                  expert, et la plupart du temps, on s&apos;en remet à des recommandations de membres de la
                  famille ou d&apos;amis — un processus long, incertain et souvent décevant.
                </p>
                <p>
                  MOSALA MABOKO est né de cette frustration. Notre équipe fondatrice a décidé de briser
                  cette chaîne de recommandations en créant une plateforme où chaque technicien est
                  <strong className="text-gray-900"> recruté, testé et certifié</strong> avant d&apos;être mis en service.
                </p>
                <p>
                  Aujourd&apos;hui, MOSALA MABOKO c&apos;est plus de 500 techniciens certifiés couvrant toutes
                  les communes de Kinshasa, avec une ambition claire : s&apos;étendre à toute l&apos;Afrique
                  Francophone.
                </p>
              </div>
            </div>
            <div className="relative h-[380px] rounded-3xl overflow-hidden shadow-xl">
              <Image src="/images/about-team.jpg" alt="L'équipe MOSALA MABOKO" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f4a]/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-lg font-bold" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  &ldquo;Nous croyons que chaque congolais mérite accès à des techniciens de qualité.&rdquo;
                </p>
                <p className="text-white/70 text-sm mt-1">— L&apos;équipe fondatrice MOSALA MABOKO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-20 bg-white" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="values-heading" className="text-3xl font-black text-gray-900 text-balance" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
              Nos Valeurs
            </h2>
            <div className="w-12 h-1 bg-[#f97316] mx-auto mt-3 rounded-full" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <div key={v.title} className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-2xl bg-[#1f3d87]/10 flex items-center justify-center mx-auto mb-4">
                    <Icon size={26} className="text-[#1f3d87]" />
                  </div>
                  <h3 className="font-black text-gray-900 text-lg mb-2" style={{ fontFamily: 'Barlow, sans-serif' }}>{v.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-20 bg-[#0f1f4a]" aria-labelledby="timeline-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="timeline-heading" className="text-3xl font-black text-white text-balance" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
              Notre Parcours
            </h2>
            <p className="text-white/60 mt-3">De la vision à la réalité.</p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2 hidden md:block" aria-hidden="true" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={m.year} className={`flex flex-col md:flex-row items-start md:items-center gap-4 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors">
                      <span className="text-[#f97316] font-black text-xl" style={{ fontFamily: 'Barlow, sans-serif' }}>{m.year}</span>
                      <h3 className="text-white font-bold mt-1">{m.title}</h3>
                      <p className="text-white/60 text-sm mt-1.5">{m.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-10 h-10 rounded-full bg-[#f97316] items-center justify-center shrink-0 z-10 shadow-lg">
                    <span className="text-white text-xs font-bold">{i + 1}</span>
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-20 bg-gray-50" aria-labelledby="team-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="team-heading" className="text-3xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
              Les personnes derrière MOSALA MABOKO
            </h2>
            <div className="w-12 h-1 bg-[#f97316] mx-auto mt-3 rounded-full" aria-hidden="true" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
                <div className="h-48 relative">
                  <Image src={t.image} alt={t.name} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>{t.name}</h3>
                  <p className="text-[#f97316] text-sm font-semibold">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats impact */}
      <section className="py-14 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '500+', label: 'Techniciens certifiés' },
              { value: '1 200+', label: 'Interventions réalisées' },
              { value: '24', label: 'Communes couvertes' },
              { value: '98%', label: 'Taux de satisfaction' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl lg:text-4xl font-black text-[#1f3d87]" style={{ fontFamily: 'Barlow, sans-serif' }}>{s.value}</div>
                <div className="text-gray-500 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#f97316]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Prêt à rejoindre l&apos;aventure ?
          </h2>
          <p className="text-white/80 mb-8">Que vous soyez client ou technicien, MOSALA MABOKO est fait pour vous.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/reservation" className="flex items-center gap-2 px-7 py-3.5 bg-white text-[#f97316] font-bold rounded-full hover:bg-white/90 transition-colors">
              Demander un service <ArrowRight size={16} />
            </Link>
            <Link href="/inscription-technicien" className="flex items-center gap-2 px-7 py-3.5 border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors">
              Devenir technicien <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
