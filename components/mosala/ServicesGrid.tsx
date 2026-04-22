'use client'

import Link from 'next/link'
import {
  Zap,
  Droplets,
  Hammer,
  Paintbrush,
  Wind,
  Wrench,
  Package,
  Settings,
  ArrowRight,
} from 'lucide-react'

export const serviceCategories = [
  {
    id: 'electricite',
    title: 'Électricité',
    description: 'Installation, dépannage, câblage et mise aux normes électriques.',
    icon: Zap,
    color: '#f97316',
    bg: '#fff7ed',
    count: 12,
    popular: true,
  },
  {
    id: 'plomberie',
    title: 'Plomberie & Cuisine',
    description: 'Robinetterie, WC, douche, chauffe-eau et installations sanitaires.',
    icon: Droplets,
    color: '#3b82f6',
    bg: '#eff6ff',
    count: 15,
    popular: true,
  },
  {
    id: 'carrelage',
    title: 'Carrelage & Sol',
    description: 'Pose de carrelage, chape, marbres, granites et sols décorés.',
    icon: Hammer,
    color: '#8b5cf6',
    bg: '#f5f3ff',
    count: 8,
    popular: false,
  },
  {
    id: 'peinture',
    title: 'Peinture & Décoration',
    description: 'Peinture intérieure, extérieure, enduits, plâtrage et home staging.',
    icon: Paintbrush,
    color: '#10b981',
    bg: '#ecfdf5',
    count: 14,
    popular: true,
  },
  {
    id: 'froid',
    title: 'Froid & Climatisation',
    description: 'Installation, entretien et dépannage de splits muraux et armoires.',
    icon: Wind,
    color: '#06b6d4',
    bg: '#ecfeff',
    count: 6,
    popular: false,
  },
  {
    id: 'fixations',
    title: 'Fixations & Poses',
    description: 'TV murale, étagères, miroirs, tringles, appliques et store/volets.',
    icon: Wrench,
    color: '#f59e0b',
    bg: '#fffbeb',
    count: 9,
    popular: false,
  },
  {
    id: 'montage',
    title: 'Montage & Démontage',
    description: 'Meubles, dressings, armoires, lits, bureaux et canapés.',
    icon: Package,
    color: '#ec4899',
    bg: '#fdf2f8',
    count: 11,
    popular: false,
  },
  {
    id: 'autres',
    title: 'Autres Services',
    description: 'Réparations diverses, déménagement, nettoyage et plus encore.',
    icon: Settings,
    color: '#6b7280',
    bg: '#f9fafb',
    count: 7,
    popular: false,
  },
]

export default function ServicesGrid({ compact = false }: { compact?: boolean }) {
  const displayed = compact ? serviceCategories.slice(0, 8) : serviceCategories

  return (
    <section id="services" className="py-16 lg:py-24 bg-gray-50" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1f3d87]/10 border border-[#1f3d87]/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#f97316]" aria-hidden="true" />
            <span className="text-[#1f3d87] text-sm font-semibold">Nos Domaines</span>
          </div>
          <h2
            id="services-heading"
            className="text-3xl lg:text-4xl font-black text-gray-900 text-balance"
            style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
          >
            Travaux & Dépannages
          </h2>
          <div className="w-12 h-1 bg-[#f97316] mx-auto mt-3 rounded-full" aria-hidden="true" />
          <p className="text-gray-600 mt-4 text-base max-w-xl mx-auto text-pretty">
            Réservez une prestation et payez en espèces ou par mobile money.
            Des techniciens certifiés MOSALA MABOKO interviennent chez vous.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {displayed.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="service-card group relative bg-white rounded-2xl p-5 lg:p-6 flex flex-col items-start gap-3 border border-gray-100 cursor-pointer"
                aria-label={`${service.title} — ${service.count} services disponibles`}
              >
                {/* Popular badge */}
                {service.popular && (
                  <span className="absolute top-3 right-3 text-xs font-semibold text-[#f97316] bg-[#fff7ed] px-2 py-0.5 rounded-full border border-[#f97316]/20">
                    Populaire
                  </span>
                )}

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                  style={{ background: service.bg }}
                >
                  <Icon size={24} color={service.color} />
                </div>

                {/* Text */}
                <div>
                  <h3 className="font-bold text-gray-900 text-sm lg:text-base leading-tight">{service.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mt-1 hidden md:block">{service.description}</p>
                </div>

                {/* Service count */}
                <div className="flex items-center gap-1 mt-auto">
                  <span className="text-xs text-gray-400">{service.count} services</span>
                  <ArrowRight
                    size={12}
                    className="text-gray-300 group-hover:text-[#f97316] group-hover:translate-x-1 transition-all"
                  />
                </div>
              </Link>
            )
          })}
        </div>

        {/* All services CTA */}
        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1f3d87] text-white font-bold rounded-full hover:bg-[#152c63] transition-colors shadow-lg shadow-blue-200"
          >
            Voir tous nos services
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
