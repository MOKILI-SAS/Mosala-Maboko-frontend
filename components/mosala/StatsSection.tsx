import { ClipboardList, MapPin, Percent, Wrench } from 'lucide-react'
import Image from 'next/image'

const facts = [
  { value: '8', label: 'domaines de services', detail: 'selon la liste officielle' },
  { value: '24', label: 'communes de Kinshasa', detail: 'zones de sélection' },
  { value: '70%', label: 'part prévue pour l’artisan', detail: 'règle de rémunération' },
  { value: '30%', label: 'part de la plateforme', detail: 'règle de rémunération' },
]

const steps = [
  {
    icon: Wrench,
    title: 'Choisir le travail',
    description: 'Le catalogue reprend les domaines et travaux du document officiel de services.',
  },
  {
    icon: MapPin,
    title: 'Préciser le lieu',
    description: 'La demande indique une commune et un quartier à Kinshasa.',
  },
  {
    icon: ClipboardList,
    title: 'Envoyer la demande',
    description: 'Le formulaire recueille le besoin, la date souhaitée et un contact joignable.',
  },
  {
    icon: Percent,
    title: 'Clarifier la rémunération',
    description: 'La règle annoncée répartit la rémunération entre l’artisan et la plateforme.',
  },
]

export default function StatsSection() {
  return (
    <>
      <section className="bg-[#0f1f4a] py-16 lg:py-20" aria-labelledby="stats-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 id="stats-heading" className="text-3xl font-black text-white text-balance lg:text-4xl" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
              Un service pensé pour Kinshasa
            </h2>
            <p className="mt-3 text-base text-white/65">Des repères concrets sur les services, les zones et la rémunération.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
                <div className="text-3xl font-black text-[#f97316]" style={{ fontFamily: 'Barlow, sans-serif' }}>{fact.value}</div>
                <div className="mt-1 text-sm font-semibold text-white/90">{fact.label}</div>
                <div className="mt-1 text-xs text-white/50">{fact.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24" aria-labelledby="why-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1f4a] to-[#1f3d87] text-white shadow-xl">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image src="/images/about-team.jpg" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f4a]/35 to-transparent" aria-hidden="true" />
            </div>
            <div className="p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#ff7a1a]">Mosala ya Maboko</p>
              <h3 className="mt-4 max-w-md text-3xl font-black leading-tight sm:text-4xl" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
                Travaux et dépannages, dans les 24 communes de Kinshasa.
              </h3>
              <p className="mt-4 max-w-md leading-relaxed text-white/70">
                Le parcours commence par le choix d’un travail, puis précise le lieu, la date souhaitée et les coordonnées de contact.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm">8 domaines officiels</span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm">Kinshasa, RDC</span>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1f3d87]/20 bg-[#1f3d87]/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#f97316]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#1f3d87]">Comment préparer une demande</span>
            </div>
            <h2 id="why-heading" className="mb-4 text-3xl font-black text-gray-900 text-balance lg:text-4xl" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
              Les informations utiles, dès le départ.
            </h2>
            <p className="mb-8 text-base leading-relaxed text-gray-600">
              Un bon descriptif aide l’équipe à comprendre le besoin et à organiser la suite avec le client.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {steps.map((step) => {
                const Icon = step.icon
                return (
                  <div key={step.title} className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1f3d87]/10">
                      <Icon size={18} className="text-[#1f3d87]" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-sm font-bold text-gray-900">{step.title}</h3>
                      <p className="text-xs leading-relaxed text-gray-600">{step.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
