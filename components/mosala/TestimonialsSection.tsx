'use client'

import { useState } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const testimonials = [
  {
    id: 1,
    name: 'Marie-Claire Ngalula',
    role: 'Cliente particulière',
    company: 'Kinshasa, Gombe',
    rating: 5,
    text: 'Première fois avec MOSALA MABOKO pour une installation électrique et je ne suis pas déçue ! Le technicien est arrivé à l\'heure, a tout expliqué et le travail est impeccable. Je recommande vivement !',
    service: 'Électricité',
    avatar: null,
    initials: 'MN',
    color: '#1f3d87',
  },
  {
    id: 2,
    name: 'Joël Mbumba',
    role: 'Directeur d\'une PME',
    company: 'Kinshasa, Limete',
    rating: 5,
    text: 'En tant qu\'entreprise, nous avons besoin de techniciens fiables. MOSALA MABOKO nous a fourni une équipe compétente pour la rénovation de nos bureaux. Travail soigné, délais respectés. Excellent service !',
    service: 'Peinture & Décoration',
    avatar: null,
    initials: 'JM',
    color: '#f97316',
  },
  {
    id: 3,
    name: 'Patience Kasonga',
    role: 'Cliente particulière',
    company: 'Kinshasa, Ngaliema',
    rating: 5,
    text: 'J\'avais une fuite d\'eau urgente. En moins de 2h, un plombier MOSALA MABOKO était chez moi. Problème résolu rapidement, prix transparent. C\'est exactement ce dont on avait besoin à Kinshasa !',
    service: 'Plomberie',
    avatar: null,
    initials: 'PK',
    color: '#10b981',
  },
  {
    id: 4,
    name: 'Robert Lulendo',
    role: 'Propriétaire immobilier',
    company: 'Kinshasa, Bandalungwa',
    rating: 5,
    text: 'Pose de carrelage dans 3 appartements. Le technicien était professionnel, ponctuel et le résultat est magnifique. MOSALA MABOKO change vraiment la façon de trouver des artisans de qualité au Congo.',
    service: 'Carrelage',
    avatar: null,
    initials: 'RL',
    color: '#8b5cf6',
  },
]

const techTestimonial = {
  name: 'Fabrice Mukendi',
  role: 'Technicien électricien',
  text: '« Faire partie de MOSALA MABOKO, c\'est travailler dans un cadre professionnel et structuré. Les clients ont confiance, les paiements sont transparents et j\'ai plus de travail qu\'avant. C\'est une opportunité réelle pour les techniciens congolais. »',
  initials: 'FM',
  image: '/images/tech-portrait-1.jpg',
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Note: ${rating} sur 5`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? 'text-[#f97316]' : 'text-gray-200'}
          fill={i < rating ? '#f97316' : 'none'}
        />
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1))

  return (
    <>
      {/* Client testimonials */}
      <section className="py-16 lg:py-24 bg-gray-50" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#f97316]" aria-hidden="true" />
              <span className="text-[#f97316] text-sm font-semibold">Témoignages</span>
            </div>
            <h2
              id="testimonials-heading"
              className="text-3xl lg:text-4xl font-black text-gray-900 text-balance"
              style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
            >
              Nos Clients
            </h2>
            <div className="w-12 h-1 bg-[#f97316] mx-auto mt-3 rounded-full" aria-hidden="true" />
            <p className="text-gray-600 mt-4 text-base">Ils nous font confiance, pourquoi pas vous ?</p>
          </div>

          {/* Desktop: grid of 3 visible */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <StarRating rating={t.rating} />
                  <Quote size={18} className="text-gray-200" />
                </div>
                <p className="text-gray-700 text-sm leading-relaxed flex-1">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-gray-50">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                    style={{ background: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.company}</div>
                  </div>
                </div>
                <span className="inline-flex text-xs font-semibold text-[#1f3d87] bg-[#1f3d87]/10 px-2 py-1 rounded-full w-fit">
                  {t.service}
                </span>
              </div>
            ))}
          </div>

          {/* Mobile: carousel */}
          <div className="md:hidden">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <StarRating rating={testimonials[current].rating} />
                <Quote size={18} className="text-gray-200" />
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-gray-50">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ background: testimonials[current].color }}
                >
                  {testimonials[current].initials}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{testimonials[current].name}</div>
                  <div className="text-sm text-gray-500">{testimonials[current].company}</div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-5">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#1f3d87] hover:text-[#1f3d87] transition-colors"
                aria-label="Avis précédent"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${i === current ? 'bg-[#1f3d87]' : 'bg-gray-300'}`}
                    aria-label={`Aller à l'avis ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#1f3d87] hover:text-[#1f3d87] transition-colors"
                aria-label="Avis suivant"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <p className="text-center text-gray-500 text-sm mt-6">
            Vous êtes technicien ?{' '}
            <Link href="/inscription-technicien" className="text-[#f97316] font-semibold hover:underline">
              Postulez maintenant
            </Link>
          </p>
        </div>
      </section>

      {/* Technicien testimonial */}
      <section className="py-16 lg:py-20 bg-white" aria-labelledby="team-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2
              id="team-heading"
              className="text-3xl font-black text-gray-900 text-balance"
              style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
            >
              Tous engagés{' '}
              <span className="text-[#f97316]">pour vous servir</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            {/* Technicien card */}
            <div className="bg-[#1f3d87] rounded-2xl p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30">
                  <Image
                    src="/images/tech-portrait-1.jpg"
                    alt={techTestimonial.name}
                    width={48}
                    height={48}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <div className="font-bold">{techTestimonial.name}</div>
                  <div className="text-[#f97316] text-xs font-semibold">{techTestimonial.role}</div>
                </div>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">{techTestimonial.text}</p>
            </div>

            {/* Values */}
            <div className="bg-gray-50 rounded-2xl p-6 flex flex-col gap-4">
              <h3 className="font-bold text-gray-900 text-lg" style={{ fontFamily: 'Barlow, sans-serif' }}>
                Des pros qu&apos;on connaît bien
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Chaque technicien MOSALA MABOKO passe par un processus rigoureux de recrutement, de test
                et de certification avant d&apos;intégrer notre réseau. Nous garantissons leur compétence.
              </p>
              <Link
                href="/a-propos"
                className="text-[#1f3d87] text-sm font-semibold hover:underline mt-auto"
              >
                Qui sommes-nous ? →
              </Link>
            </div>

            {/* Team image */}
            <div className="rounded-2xl overflow-hidden h-60 md:h-auto">
              <Image
                src="/images/about-team.jpg"
                alt="Équipe MOSALA MABOKO"
                width={400}
                height={280}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
