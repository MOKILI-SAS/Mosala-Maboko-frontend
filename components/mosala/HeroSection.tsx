'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, Zap, CheckCircle, ArrowRight } from 'lucide-react'

const heroSlides = [
  {
    metier: 'Électricien',
    image: '/images/hero-technician.jpg',
    couleur: '#f97316',
  },
  {
    metier: 'Plombier',
    image: '/images/hero-plombier.jpg',
    couleur: '#f97316',
  },
  {
    metier: 'Peintre',
    image: '/images/hero-peintre.jpg',
    couleur: '#f97316',
  },
  {
    metier: 'Monteur de meubles',
    image: '/images/hero-menuisier.jpg',
    couleur: '#f97316',
  },
  {
    metier: 'Climaticien',
    image: '/images/hero-climaticien.jpg',
    couleur: '#f97316',
  },
]

const stats = [
  { value: '8', label: 'Domaines de services' },
  { value: '24', label: 'Communes de Kinshasa' },
  { value: '70%', label: 'Part prévue pour l’artisan' },
  { value: '30%', label: 'Part de la plateforme' },
]

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      // Fade out
      setVisible(false)
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % heroSlides.length)
        // Fade in
        setVisible(true)
      }, 500)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const slide = heroSlides[currentIndex]

  return (
    <section className="relative flex flex-col overflow-hidden bg-[#0f1f4a] lg:min-h-[90vh] lg:flex-row lg:items-center" aria-label="Section principale">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />

      {/* Blue gradient overlay left */}
      <div
        className="absolute left-0 top-0 hidden h-full w-2/3 lg:block"
        style={{ background: 'linear-gradient(135deg, #0f1f4a 60%, transparent)' }}
        aria-hidden="true"
      />

      {/* Hero image right — fades with artisan */}
      <div
        className="relative order-1 h-[clamp(230px,60vw,400px)] w-full shrink-0 overflow-hidden lg:absolute lg:right-0 lg:top-0 lg:h-full lg:w-1/2"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out',
        }}
      >
        <Image
          src={slide.image}
          alt={`Professionnel en ${slide.metier} MOSALA MABOKO`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[center_30%] lg:object-center"
          priority
        />
        <div
          className="absolute inset-0 hidden lg:block"
          style={{ background: 'linear-gradient(90deg, #0f1f4a 15%, transparent 60%)' }}
        />
        <div className="absolute bottom-4 right-4 flex gap-2 rounded-full bg-[#0f1f4a]/65 p-2 lg:hidden" aria-label="Navigation des images">
          {heroSlides.map((s, i) => (
            <button
              key={s.metier}
              type="button"
              onClick={() => { setCurrentIndex(i); setVisible(true) }}
              aria-label={`Voir service ${s.metier}`}
              aria-pressed={i === currentIndex}
              className={`h-3 rounded-full transition-all ${i === currentIndex ? 'w-6 bg-[#f97316]' : 'w-3 bg-white/70'}`}
            />
          ))}
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2 z-20" aria-label="Navigation slides">
        {heroSlides.map((s, i) => (
          <button
            key={s.metier}
            onClick={() => { setVisible(false); setTimeout(() => { setCurrentIndex(i); setVisible(true) }, 300) }}
            className="w-2 rounded-full transition-all duration-300"
            style={{
              height: i === currentIndex ? '32px' : '8px',
              backgroundColor: i === currentIndex ? '#f97316' : 'rgba(255,255,255,0.3)',
            }}
            aria-label={`Voir service ${s.metier}`}
          />
        ))}
      </div>

      <div className="relative z-10 order-2 mx-auto w-full max-w-7xl px-4 pb-8 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="max-w-2xl lg:w-[55%]">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f97316]/20 border border-[#f97316]/30 mb-6">
            <Zap size={14} className="text-[#f97316]" fill="#f97316" />
            <span className="text-[#f97316] text-sm font-semibold">
              Des services techniques à Kinshasa
            </span>
          </div>

          {/* Heading with animated metier */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight text-balance mb-4"
            style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
          >
            Trouvez un{' '}
            <span
              className="text-[#f97316] inline-block"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(-10px)',
                transition: 'opacity 0.5s ease-in-out, transform 0.5s ease-in-out',
              }}
            >
              {slide.metier}
            </span>
            <br />
            pour vos travaux à Kinshasa.
          </h1>

          <p className="text-white/75 text-lg leading-relaxed mb-8 text-pretty">
            Choisissez un service, décrivez votre besoin et indiquez où et quand vous souhaitez une intervention.
          </p>

          {/* Search bar */}
          <div className="flex items-center bg-white rounded-2xl shadow-2xl overflow-hidden p-2 mb-4">
            <Search size={20} className="ml-3 text-gray-400 shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Quel service recherchez-vous ? (ex: plombier, électricien...)"
              className="min-w-0 flex-1 px-3 py-3 text-gray-800 bg-transparent outline-none text-sm placeholder:text-gray-400"
              aria-label="Rechercher un service"
            />
            <Link
              href={`/services${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ''}`}
              className="flex items-center gap-2 px-5 py-3 bg-[#f97316] text-white font-semibold rounded-xl hover:bg-[#ea6600] transition-colors text-sm shrink-0"
            >
              Trouver
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Quick service tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {['Plombier', 'Électricien', 'Peintre', 'Carreleur', 'Climatisation'].map((tag) => (
              <button
                key={tag}
                onClick={() => setSearchQuery(tag)}
                className="px-3 py-1.5 text-xs text-white/80 border border-white/20 rounded-full hover:border-[#f97316] hover:text-[#f97316] transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <CheckCircle size={16} className="text-[#f97316]" />
              8 domaines de services
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <CheckCircle size={16} className="text-[#f97316]" />
              24 communes à Kinshasa
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <CheckCircle size={16} className="text-[#f97316]" />
              70% de rémunération prévue pour l’artisan
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              href="/reservation"
              className="flex items-center gap-2 px-7 py-4 bg-[#f97316] text-white font-bold rounded-full hover:bg-[#ea6600] transition-all shadow-xl shadow-orange-500/30 text-base"
            >
              Demander un service
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/urgence"
              className="flex items-center gap-2 px-7 py-4 border-2 border-white/30 text-white font-bold rounded-full hover:bg-white/10 hover:border-white transition-all text-base"
            >
              <Zap size={18} className="text-[#f97316]" />
              Demander une intervention urgente
            </Link>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative order-3 hidden w-full border-t border-white/10 bg-white/10 backdrop-blur-sm md:block lg:absolute lg:bottom-0 lg:left-0 lg:right-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-4 divide-x divide-white/10">
            {stats.map((stat) => (
              <div key={stat.label} className="px-6 py-4 text-center">
                <div className="text-2xl font-black text-[#f97316]" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  {stat.value}
                </div>
                <div className="text-white/70 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
