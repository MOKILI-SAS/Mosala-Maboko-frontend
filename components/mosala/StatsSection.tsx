'use client'

import Image from 'next/image'
import { ShieldCheck, Clock, Smartphone, Award, Users, TrendingUp } from 'lucide-react'

const stats = [
  {
    value: '500+',
    label: 'Techniciens certifiés',
    sublabel: 'formés et évalués',
    icon: Award,
    color: '#f97316',
    bg: '#fff7ed',
    large: true,
  },
  {
    value: '98%',
    label: 'Clients satisfaits',
    sublabel: 'après intervention',
    icon: ShieldCheck,
    color: '#10b981',
    bg: '#ecfdf5',
    large: false,
  },
  {
    value: '2h',
    label: 'Temps de réponse',
    sublabel: 'moyen garanti',
    icon: Clock,
    color: '#1f3d87',
    bg: '#eff6ff',
    large: false,
  },
  {
    value: '7',
    label: 'Catégories',
    sublabel: 'de services disponibles',
    icon: TrendingUp,
    color: '#8b5cf6',
    bg: '#f5f3ff',
    large: false,
  },
  {
    value: '1 200+',
    label: 'Interventions réalisées',
    sublabel: "depuis l'ouverture",
    icon: Users,
    color: '#ec4899',
    bg: '#fdf2f8',
    large: false,
  },
  {
    value: '100%',
    label: 'Paiement sécurisé',
    sublabel: 'Mobile Money & cash',
    icon: Smartphone,
    color: '#06b6d4',
    bg: '#ecfeff',
    large: false,
  },
]

const trustItems = [
  {
    icon: ShieldCheck,
    title: 'Techniciens vérifiés',
    desc: 'Chaque technicien est recruté, testé et certifié par notre équipe avant toute mise en service.',
  },
  {
    icon: Clock,
    title: 'Disponibilité élargie',
    desc: 'Disponibles du lundi au samedi de 7h à 20h, et 24h/24 pour les urgences.',
  },
  {
    icon: Smartphone,
    title: 'Suivi en temps réel',
    desc: "Suivez l'avancement de vos travaux, communiquez avec le technicien depuis la plateforme.",
  },
  {
    icon: Award,
    title: 'Devis transparent',
    desc: 'Aucune surprise : devis provisoire en ligne, devis final sur place, facturation claire.',
  },
]

export default function StatsSection() {
  return (
    <>
      {/* Stats */}
      <section className="py-16 lg:py-20 bg-[#0f1f4a]" aria-labelledby="stats-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              id="stats-heading"
              className="text-3xl lg:text-4xl font-black text-white text-balance"
              style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
            >
              Les chiffres{' '}
              <span className="text-[#f97316]">qui parlent</span>
            </h2>
            <p className="text-white/60 mt-3 text-base">Notre engagement en quelques chiffres clés.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: `${stat.color}20` }}
                  >
                    <Icon size={20} color={stat.color} />
                  </div>
                  <div
                    className="text-2xl lg:text-3xl font-black text-white"
                    style={{ fontFamily: 'Barlow, sans-serif', color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-white/80 text-xs font-semibold mt-1">{stat.label}</div>
                  <div className="text-white/40 text-xs">{stat.sublabel}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why us section */}
      <section className="py-16 lg:py-24 bg-white" aria-labelledby="why-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Image */}
            <div className="relative">
              <div className="relative h-[400px] lg:h-[520px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-team.jpg"
                  alt="L'équipe MOSALA MABOKO"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f4a]/50 to-transparent" />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-5 bg-[#f97316] text-white rounded-2xl p-5 shadow-xl">
                <div className="text-3xl font-black" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  98%
                </div>
                <div className="text-xs font-semibold opacity-90">Clients satisfaits</div>
              </div>
              <div className="absolute -top-5 -left-5 bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#1f3d87]/10 flex items-center justify-center">
                    <ShieldCheck size={16} className="text-[#1f3d87]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">Certifié</div>
                    <div className="text-xs text-gray-500">MOSALA MABOKO</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1f3d87]/10 border border-[#1f3d87]/20 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#1f3d87]" aria-hidden="true" />
                <span className="text-[#1f3d87] text-sm font-semibold">Pourquoi nous choisir</span>
              </div>

              <h2
                id="why-heading"
                className="text-3xl lg:text-4xl font-black text-gray-900 mb-4 text-balance"
                style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
              >
                Le bon technicien,{' '}
                <span className="text-[#f97316]">au bon moment !</span>
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-8 text-pretty">
                MOSALA MABOKO brise la chaîne de recommandations incertaines. Nous recrutons, formons
                et certifions nos techniciens pour vous garantir une prestation de qualité, sans surprises.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trustItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#1f3d87]/10 flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-[#1f3d87]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 mb-1">{item.title}</h3>
                        <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
