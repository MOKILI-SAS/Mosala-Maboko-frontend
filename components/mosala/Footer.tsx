'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, MessageCircle } from 'lucide-react'
import MosalaLogo from './MosalaLogo'

const services = [
  { label: 'Électricité', href: '/services#electricite' },
  { label: 'Plomberie & Cuisine', href: '/services#plomberie' },
  { label: 'Carrelage & Sol', href: '/services#carrelage' },
  { label: 'Peinture & Décoration', href: '/services#peinture' },
  { label: 'Froid & Climatisation', href: '/services#froid' },
  { label: 'Fixations & Poses', href: '/services#fixations' },
  { label: 'Montage & Démontage', href: '/services#montage' },
]

const company = [
  { label: 'À propos de nous', href: '/a-propos' },
  { label: 'Comment ça marche', href: '/#comment-ca-marche' },
  { label: 'Nos techniciens', href: '/techniciens' },
  { label: 'Devenir technicien', href: '/inscription-technicien' },
  { label: 'Solutions entreprises', href: '/entreprises' },
  { label: 'Contact', href: '/contact' },
]

const legal = [
  { label: "Conditions d'utilisation", href: '/cgu' },
  { label: 'Politique de confidentialité', href: '/confidentialite' },
  { label: 'Mentions légales', href: '/mentions-legales' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0f1f4a] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <MosalaLogo size="sm" colorScheme="white" />
            <p className="mt-4 text-white/70 text-sm leading-relaxed">
              La plateforme de référence en RDC et en Afrique Francophone pour trouver des techniciens
              certifiés rapidement et en toute confiance.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook MOSALA MABOKO"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f97316] transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter MOSALA MABOKO"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f97316] transition-colors"
              >
                <Twitter size={16} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram MOSALA MABOKO"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f97316] transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn MOSALA MABOKO"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f97316] transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://wa.me/243000000000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp MOSALA MABOKO"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] transition-colors"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-bold mb-5 text-white">Nos Services</h3>
            <ul className="space-y-2.5">
              {services.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/70 text-sm hover:text-[#f97316] transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#f97316]" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-base font-bold mb-5 text-white">La Plateforme</h3>
            <ul className="space-y-2.5">
              {company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/70 text-sm hover:text-[#f97316] transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#f97316]" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-bold mb-5 text-white">Nous Contacter</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+243000000000"
                  className="flex items-start gap-3 text-white/70 hover:text-[#f97316] transition-colors"
                >
                  <Phone size={16} className="mt-0.5 shrink-0 text-[#f97316]" />
                  <div>
                    <div className="text-sm">+243 XXX XXX XXX</div>
                    <div className="text-xs text-white/50">Lun–Sam, 7h–20h</div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@mosalamaboko.com"
                  className="flex items-start gap-3 text-white/70 hover:text-[#f97316] transition-colors"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-[#f97316]" />
                  <span className="text-sm">info@mosalamaboko.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/70">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[#f97316]" />
                  <div>
                    <div className="text-sm">Kinshasa, RDC</div>
                    <div className="text-xs text-white/50">www.mosalamaboko.com</div>
                  </div>
                </div>
              </li>
            </ul>

            {/* CTA urgence */}
            <Link
              href="/urgence"
              className="mt-6 flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#f97316] text-white text-sm font-semibold rounded-xl hover:bg-[#ea6600] transition-colors"
            >
              <Phone size={14} />
              Appel d&apos;urgence 24h/24
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} MOSALA MABOKO. Tous droits réservés. RDC & Afrique Francophone.
          </p>
          <div className="flex items-center gap-4">
            {legal.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-white/50 text-xs hover:text-white/80 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
