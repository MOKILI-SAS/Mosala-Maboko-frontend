'use client'

import Link from 'next/link'
import {
  ArrowRight,
  Droplets,
  Hammer,
  Package,
  Paintbrush,
  Sparkles,
  Wrench,
  Wind,
  Zap,
} from 'lucide-react'
import { SERVICE_CATALOG } from '@/lib/service-catalog'

const ICONS = {
  electricite: Zap,
  plomberie: Droplets,
  carrelage: Hammer,
  peinture: Paintbrush,
  froid: Wind,
  fixations: Wrench,
  montage: Package,
  cleaning: Sparkles,
} as const

export const serviceCategories = SERVICE_CATALOG.map((service) => ({
  ...service,
  title: service.label,
  icon: ICONS[service.id],
}))

export default function ServicesGrid({ compact = false }: { compact?: boolean }) {
  const displayed = compact ? serviceCategories.slice(0, 8) : serviceCategories

  return (
    <section id="services" className="bg-gray-50 py-16 lg:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1f3d87]/20 bg-[#1f3d87]/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#f97316]" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#1f3d87]">Nos Domaines</span>
          </div>
          <h2
            id="services-heading"
            className="text-3xl font-black text-gray-900 text-balance lg:text-4xl"
            style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
          >
            Travaux &amp; Dépannages
          </h2>
          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#f97316]" aria-hidden="true" />
          <p className="mx-auto mt-4 max-w-xl text-base text-gray-600 text-pretty">
            Choisissez un domaine d&apos;intervention, consultez les techniciens et préparez votre demande.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {displayed.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="service-card group flex cursor-pointer flex-col items-start gap-3 rounded-2xl border border-gray-100 bg-white p-5 lg:p-6"
                aria-label={`${service.title} — découvrir les travaux proposés`}
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-110"
                  style={{ background: service.bg }}
                >
                  <Icon size={24} color={service.color} />
                </div>
                <div>
                  <h3 className="text-sm font-bold leading-tight text-gray-900 lg:text-base">{service.title}</h3>
                  <p className="mt-1 hidden text-xs leading-relaxed text-gray-500 md:block">{service.description}</p>
                </div>
                <div className="mt-auto flex items-center gap-1">
                  <span className="text-xs text-gray-400">Voir les travaux</span>
                  <ArrowRight size={12} className="text-gray-300 transition-all group-hover:translate-x-1 group-hover:text-[#f97316]" />
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-[#1f3d87] px-8 py-4 font-bold text-white shadow-lg shadow-blue-200 transition-colors hover:bg-[#152c63]"
          >
            Voir tous nos services
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
