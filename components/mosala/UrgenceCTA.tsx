'use client'

import Link from 'next/link'
import { Phone, Zap, ArrowRight, MessageCircle, MapPin, Briefcase, Percent } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/config'

export default function UrgenceCTA() {
  return (
    <>
      {/* Urgence banner */}
      <section className="py-6 bg-[#f97316]" aria-label="Service d'urgence">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Zap size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-white font-bold text-lg" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Vous avez une urgence ?
                </h2>
                <p className="text-white/80 text-sm">
                  Décrivez la situation à notre équipe par téléphone ou WhatsApp.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-white/20 text-white font-semibold rounded-full hover:bg-white/30 transition-colors text-sm border border-white/30"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a
                href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                className="flex items-center gap-2 px-5 py-2.5 bg-white text-[#f97316] font-bold rounded-full hover:bg-white/90 transition-colors text-sm shadow-lg"
              >
                <Phone size={16} />
                Appeler maintenant
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Technicien CTA */}
      <section className="py-16 lg:py-20 bg-gray-50" aria-labelledby="tech-cta-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0f1f4a] rounded-3xl p-8 lg:p-14 text-white overflow-hidden relative">
            {/* Decorative circles */}
            <div
              className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-5"
              style={{ background: '#f97316' }}
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full opacity-5"
              style={{ background: '#f97316' }}
              aria-hidden="true"
            />

            <div className="relative grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2
                  id="tech-cta-heading"
                  className="text-3xl lg:text-4xl font-black text-white mb-4 text-balance"
                  style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
                >
                  Vous êtes technicien(ne) ?
                  <br />
                  <span className="text-[#f97316]">Rejoignez notre réseau !</span>
                </h2>
                <p className="text-white/70 leading-relaxed mb-6 text-pretty">
                  Présentez vos domaines de travail et vos zones d&apos;intervention à Kinshasa.
                  La règle de rémunération prévue est de 70% pour l&apos;artisan et 30% pour la plateforme.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'Choisissez un ou plusieurs domaines officiels',
                    'Indiquez les communes où vous intervenez',
                    'Votre candidature est examinée par l’équipe',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-white/80">
                      <span className="w-5 h-5 rounded-full bg-[#f97316] flex items-center justify-center text-white shrink-0">
                        <ArrowRight size={10} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/inscription-technicien"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-[#f97316] text-white font-bold rounded-full hover:bg-[#ea6600] transition-all shadow-xl shadow-orange-500/20"
                >
                  Postuler maintenant
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Communes à Kinshasa', value: '24', icon: MapPin },
                  { label: 'Domaines officiels', value: '8', icon: Briefcase },
                  { label: 'Part prévue artisan', value: '70%', icon: Percent },
                  { label: 'Part plateforme', value: '30%', icon: Percent },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                  <div
                    key={item.label}
                    className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center hover:bg-white/10 transition-colors"
                  >
                    <div className="mb-2 text-[#f97316]" aria-hidden="true"><Icon size={24} /></div>
                    <div
                      className="text-2xl font-black text-[#f97316]"
                      style={{ fontFamily: 'Barlow, sans-serif' }}
                    >
                      {item.value}
                    </div>
                    <div className="text-white/60 text-xs mt-1">{item.label}</div>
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
