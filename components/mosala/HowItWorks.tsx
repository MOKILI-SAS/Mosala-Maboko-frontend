'use client'

import Link from 'next/link'
import { ClipboardList, UserCheck, Wrench, Star, ArrowRight } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: ClipboardList,
    title: 'Décrivez votre besoin',
    description:
      'Choisissez votre service parmi nos catégories ou décrivez librement votre problème. Notre formulaire intelligent vous guide étape par étape.',
    color: '#f97316',
  },
  {
    step: '02',
    icon: UserCheck,
    title: 'Confirmation & Devis',
    description:
      "MOSALA MABOKO vous envoie une confirmation et un devis provisoire. Un technicien certifié est affecté à votre demande sous 2h.",
    color: '#1f3d87',
  },
  {
    step: '03',
    icon: Wrench,
    title: 'Intervention chez vous',
    description:
      'Le technicien se déplace à votre adresse à la date convenue. Il établit un devis définitif sur place et commence les travaux après validation.',
    color: '#10b981',
  },
  {
    step: '04',
    icon: Star,
    title: 'Évaluez la prestation',
    description:
      'Après les travaux, réglez par mobile money, espèces ou carte. Notez votre technicien pour maintenir la qualité de notre réseau.',
    color: '#8b5cf6',
  },
]

export default function HowItWorks() {
  return (
    <section
      id="comment-ca-marche"
      className="py-16 lg:py-24 bg-white"
      aria-labelledby="how-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#f97316]" aria-hidden="true" />
            <span className="text-[#f97316] text-sm font-semibold">Simple & Rapide</span>
          </div>
          <h2
            id="how-heading"
            className="text-3xl lg:text-4xl font-black text-gray-900 text-balance"
            style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
          >
            Comment ça marche ?
          </h2>
          <div className="w-12 h-1 bg-[#1f3d87] mx-auto mt-3 rounded-full" aria-hidden="true" />
          <p className="text-gray-600 mt-4 text-base max-w-xl mx-auto text-pretty">
            En 4 étapes simples, trouvez et réservez votre technicien certifié MOSALA MABOKO.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={step.step}
                className="relative flex flex-col items-start p-6 lg:p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all"
              >
                {/* Connector arrow on desktop */}
                {index < steps.length - 1 && (
                  <div
                    className="hidden lg:flex absolute top-10 -right-4 z-10 items-center justify-center w-8 h-8 bg-white rounded-full border border-gray-200 shadow-sm"
                    aria-hidden="true"
                  >
                    <ArrowRight size={14} className="text-[#f97316]" />
                  </div>
                )}

                {/* Step number */}
                <span
                  className="text-5xl font-black leading-none mb-4 opacity-10"
                  style={{ color: step.color, fontFamily: 'Barlow, sans-serif' }}
                  aria-hidden="true"
                >
                  {step.step}
                </span>

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${step.color}15` }}
                >
                  <Icon size={24} color={step.color} />
                </div>

                {/* Content */}
                <h3
                  className="text-lg font-bold text-gray-900 mb-2"
                  style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
                >
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/reservation"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#f97316] text-white font-bold rounded-full hover:bg-[#ea6600] transition-all shadow-xl shadow-orange-200 text-base"
          >
            Commencer ma réservation
            <ArrowRight size={18} />
          </Link>
          <p className="mt-3 text-gray-500 text-sm">Gratuit, sans engagement, réponse en 2h</p>
        </div>
      </div>
    </section>
  )
}
