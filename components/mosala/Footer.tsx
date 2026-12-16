'use client'

import Link from 'next/link'
import { MessageCircle, Phone } from 'lucide-react'
import MosalaLogo from './MosalaLogo'
import { SITE_CONFIG } from '@/lib/config'

const services = [
  { label: 'Électricité', href: '/services#electricite' },
  { label: 'Plomberie & Cuisine', href: '/services#plomberie' },
  { label: 'Carrelage', href: '/services#carrelage' },
  { label: 'Froid & Climatisation', href: '/services#froid' },
  { label: "Fixations d'objets", href: '/services#fixations' },
  { label: 'Montage de meubles', href: '/services#montage' },
  { label: 'Peinture, décoration & ébénisterie', href: '/services#peinture' },
  { label: 'Cleaning', href: '/services#cleaning' },
]

const company = [
  { label: 'À propos de nous', href: '/a-propos' },
  { label: 'Comment ça marche', href: '/#comment-ca-marche' },
  { label: 'Application mobile', href: '/#telecharger-app' },
  { label: 'Devenir technicien', href: '/inscription-technicien' },
  { label: 'Solutions entreprises', href: '/contact?objet=entreprise' },
  { label: 'Contact', href: '/contact' },
]

const legal = [
  { label: "Conditions d'utilisation", href: '/cgu' },
  { label: 'Confidentialité', href: '/confidentialite' },
  { label: 'Mentions légales', href: '/mentions-legales' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0f1f4a] text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12">
          <div>
            <MosalaLogo size="sm" colorScheme="white" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Une plateforme de mise en relation entre les habitants de Kinshasa et des artisans pour leurs travaux et dépannages.
            </p>
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contacter MOSALA MABOKO sur WhatsApp"
              className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#25D366]"
            >
              <MessageCircle size={16} />
            </a>
          </div>

          <div>
            <h3 className="mb-4 text-base font-bold text-white">Nos Services</h3>
            <ul className="space-y-1.5">
              {services.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-white/70 transition-colors hover:text-[#ff7a1a]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-base font-bold text-white">La Plateforme</h3>
            <ul className="space-y-1.5">
              {company.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-white/70 transition-colors hover:text-[#ff7a1a]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-base font-bold text-white">Nous Contacter</h3>
            <div className="space-y-2.5 text-sm text-white/80">
              <a href={`tel:${SITE_CONFIG.contact.phoneE164}`} className="block transition-colors hover:text-[#ff7a1a]">
                {SITE_CONFIG.contact.phoneDisplay} <span className="text-white/55">· Lun–Sam, 7h–20h</span>
              </a>
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="block transition-colors hover:text-[#ff7a1a]">
                {SITE_CONFIG.contact.email}
              </a>
              <p className="text-white/55">{SITE_CONFIG.contact.city}, RDC · {SITE_CONFIG.officialDomain}</p>
            </div>
            <Link
              href="/urgence"
              className="mt-5 flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#f97316] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#ea6600]"
            >
              <Phone size={14} aria-hidden="true" />
              Demander une intervention urgente
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-5 py-5 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left lg:px-8">
          <p className="text-xs text-white/55">© {new Date().getFullYear()} MOSALA MABOKO. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:justify-end">
            {legal.map((item) => (
              <Link key={item.label} href={item.href} className="text-xs text-white/60 transition-colors hover:text-white">
                {item.label}
              </Link>
            ))}
            <span className="hidden h-4 border-l border-white/25 sm:block" aria-hidden="true" />
            <span className="text-xs font-semibold text-white">Propulsé par Mokili</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
