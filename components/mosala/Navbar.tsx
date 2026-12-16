'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, User, ChevronDown, Zap } from 'lucide-react'
import MosalaLogo from './MosalaLogo'
import { SITE_CONFIG } from '@/lib/config'

const navLinks = [
  { label: 'Accueil', href: '/' },
  {
    label: 'Services',
    href: '/services',
    submenu: [
      { label: 'Électricité', href: '/services#electricite' },
      { label: 'Plomberie & Cuisine', href: '/services#plomberie' },
      { label: 'Carrelage & Sol', href: '/services#carrelage' },
      { label: 'Peinture & Décoration', href: '/services#peinture' },
      { label: 'Froid & Climatisation', href: '/services#froid' },
      { label: 'Fixations & Poses', href: '/services#fixations' },
      { label: 'Montage & Démontage', href: '/services#montage' },
    ],
  },
  { label: 'Comment ça marche', href: '/#comment-ca-marche' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#152c63] text-white text-xs py-2 px-4 hidden md:flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#f97316]" aria-hidden="true" />
            Particuliers
          </span>
          <span className="text-white/40">|</span>
          <Link href="/inscription-technicien" className="hover:text-[#f97316] transition-colors">
            Espace Technicien
          </Link>
          <span className="text-white/40">|</span>
          <Link href="/contact#entreprises" className="hover:text-[#f97316] transition-colors">
            Espace Entreprise
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <span>Kinshasa, RDC</span>
          <a href={`tel:${SITE_CONFIG.contact.phoneE164}`} className="flex items-center gap-1 hover:text-[#f97316] transition-colors">
            <Phone size={11} />
            {SITE_CONFIG.contact.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main navbar */}
      <nav
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white shadow-lg border-b border-gray-100'
            : 'bg-white border-b border-gray-100'
        }`}
        role="navigation"
        aria-label="Navigation principale"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" aria-label="MOSALA MABOKO — Accueil">
              <MosalaLogo size="sm" />
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.submenu ? (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(link.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        pathname.startsWith('/services')
                          ? 'text-[#1f3d87] bg-blue-50'
                          : 'text-gray-700 hover:text-[#1f3d87] hover:bg-gray-50'
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${activeDropdown === link.label ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {activeDropdown === link.label && (
                      <div className="absolute top-full left-0 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 mt-1">
                        {link.submenu.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:text-[#1f3d87] hover:bg-blue-50 transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                        <div className="border-t border-gray-100 mt-2 pt-2">
                          <Link
                            href="/services"
                            className="flex items-center px-4 py-2.5 text-sm font-semibold text-[#f97316] hover:bg-orange-50 transition-colors"
                          >
                            Voir tous les services →
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      pathname === link.href
                        ? 'text-[#1f3d87] bg-blue-50'
                        : 'text-gray-700 hover:text-[#1f3d87] hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>

            {/* CTA buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/connexion"
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-[#1f3d87] transition-colors"
              >
                <User size={16} />
                Connexion
              </Link>
              <Link
                href="/reservation"
                className="flex items-center gap-2 px-5 py-2.5 bg-[#1f3d87] text-white text-sm font-semibold rounded-full hover:bg-[#152c63] transition-colors shadow-md shadow-blue-200"
              >
                Demander un service
              </Link>
              <Link
                href="/urgence"
                className="flex items-center gap-2 px-4 py-2.5 bg-[#f97316] text-white text-sm font-semibold rounded-full hover:bg-[#ea6600] transition-colors"
              >
                <Zap size={14} />
                Urgence
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <Link
                    href={link.href}
                    className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      pathname === link.href
                        ? 'text-[#1f3d87] bg-blue-50'
                        : 'text-gray-700 hover:text-[#1f3d87] hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.submenu && (
                    <div className="pl-4 mt-1 space-y-1">
                      {link.submenu.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="block px-4 py-2 text-sm text-gray-600 hover:text-[#1f3d87] hover:bg-gray-50 rounded-lg transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-3 space-y-2 border-t border-gray-100">
                <Link
                  href="/connexion"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:border-[#1f3d87] transition-colors"
                >
                  <User size={16} />
                  Connexion
                </Link>
                <Link
                  href="/reservation"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#1f3d87] text-white text-sm font-semibold rounded-xl hover:bg-[#152c63] transition-colors"
                >
                  Demander un service
                </Link>
                <Link
                  href="/urgence"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#f97316] text-white text-sm font-semibold rounded-xl hover:bg-[#ea6600] transition-colors"
                >
                  <Zap size={14} />
                  Urgence
                </Link>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <Link
                  href="/inscription-technicien"
                  className="block text-center text-sm text-[#1f3d87] font-medium py-2"
                >
                  Vous êtes technicien ? Rejoignez-nous →
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
