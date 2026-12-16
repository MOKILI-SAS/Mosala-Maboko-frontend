import Link from 'next/link'
import { ArrowRight, CalendarDays, MapPin, Wrench } from 'lucide-react'

const preparation = [
  {
    icon: Wrench,
    title: 'Choisissez les travaux',
    text: 'Le catalogue présente les domaines et les prestations de la liste officielle.',
    color: '#1f3d87',
  },
  {
    icon: MapPin,
    title: 'Indiquez le quartier',
    text: 'Précisez la commune et le quartier où le technicien devra intervenir.',
    color: '#f97316',
  },
  {
    icon: CalendarDays,
    title: 'Proposez une date',
    text: 'Ajoutez la date souhaitée et un numéro où l’équipe peut vous joindre.',
    color: '#127a42',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="bg-gray-50 py-16 lg:py-24" aria-labelledby="preparation-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f97316]/20 bg-[#f97316]/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#f97316]" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#f97316]">Avant de réserver</span>
          </div>
          <h2 id="preparation-heading" className="text-3xl font-black text-gray-900 text-balance lg:text-4xl" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Préparez votre demande
          </h2>
          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#f97316]" aria-hidden="true" />
          <p className="mx-auto mt-4 max-w-xl text-base text-gray-600">
            Quelques informations aident à comprendre le besoin et à organiser l’intervention.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {preparation.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.title} className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: `${item.color}15` }}>
                  <Icon size={23} color={item.color} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.text}</p>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-9 text-center">
          <Link href="/reservation" className="inline-flex items-center gap-2 rounded-full bg-[#1f3d87] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#152c63]">
            Préparer ma demande <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
