'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import {
  Zap,
  Droplets,
  Hammer,
  Paintbrush,
  Wind,
  Wrench,
  Package,
  Settings,
  Search,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'

const allServices = [
  {
    id: 'electricite',
    title: 'Électricité',
    icon: Zap,
    color: '#f97316',
    bg: '#fff7ed',
    description: 'Installation, dépannage électrique, câblage et mise aux normes.',
    travaux: [
      'Installation Prise',
      'Installation Interrupteur',
      'Installation Disjoncteur monophasé',
      'Installation Disjoncteur triphasé',
      'Installation Réglette',
      'Installation Douille',
      'Installation Brasseur d\'air',
      'Détecteur de fumée autonome',
      'Détecteur de fumée connecté',
      'Dépannage électrique',
      'Contrôle et bon fonctionnement',
      'Tableau électrique',
    ],
    image: '/images/service-electricite.jpg',
  },
  {
    id: 'plomberie',
    title: 'Plomberie & Cuisine',
    icon: Droplets,
    color: '#3b82f6',
    bg: '#eff6ff',
    description: 'Robinetterie, douche, WC, chauffe-eau et toutes installations sanitaires.',
    travaux: [
      'Installation chauffe-eau (40–120L)',
      'Installation hotte aspirante',
      'Douche complète ordinaire / luxe / jacuzzi',
      'Installation baignoire et lavabo',
      'Installation WC ordinaire / suspendu',
      'Changement mécanisme WC',
      'Débouchage WC / évier',
      'Installation robinet ordinaire / mitigeur',
      'Pose évier / syphon lavabo',
      'Robinet équerre',
      'Fuite au-dessus du socle',
    ],
    image: '/images/service-plomberie.jpg',
  },
  {
    id: 'carrelage',
    title: 'Carrelage & Sol',
    icon: Hammer,
    color: '#8b5cf6',
    bg: '#f5f3ff',
    description: 'Pose de carrelage au sol ou mural, chape, marbres et granites.',
    travaux: [
      'Pose carrelage sol – entiers (ancien carrelage à enlever)',
      'Pose carrelage sol – cassés (avec chape)',
      'Pose carrelage mural – entiers sans crépissage',
      'Pose carrelage mural – avec crépissage',
      'Pose de chape',
      'Ponçage marbres et granites',
      'Réparation carrelage endommagé',
      'Carrelage salle de bain',
      'Joints carrelage',
    ],
    image: null,
  },
  {
    id: 'peinture',
    title: 'Peinture & Décoration',
    icon: Paintbrush,
    color: '#10b981',
    bg: '#ecfdf5',
    description: 'Peinture intérieure et extérieure, enduits, home staging et travaux de finition.',
    travaux: [
      'Peinture intérieure',
      'Peinture extérieure',
      'Enduit plâtre',
      'Home staging',
      'Isolation des murs contre l\'humidité',
      'Isolation intérieure',
      'Moulure décorative',
      'Plafond décoratif',
      'Plafond suspendu',
      'Plâtrage',
      'Papier peint',
      'Parquet flottant (pose/réparation)',
      'Béton ciré',
      'Sablage',
    ],
    image: '/images/service-peinture.jpg',
  },
  {
    id: 'froid',
    title: 'Froid & Climatisation',
    icon: Wind,
    color: '#06b6d4',
    bg: '#ecfeff',
    description: 'Installation, entretien et dépannage de tous systèmes de climatisation.',
    travaux: [
      'Installation split mural',
      'Installation split armoire',
      'Entretien split mural',
      'Dépannage problème électrique',
      'Dépannage fuite de gaz',
      'Nettoyage climatiseur',
      'Rechargement gaz réfrigérant',
    ],
    image: null,
  },
  {
    id: 'fixations',
    title: 'Fixations & Poses',
    icon: Wrench,
    color: '#f59e0b',
    bg: '#fffbeb',
    description: 'Fixation murale de tous types d\'objets : TV, étagères, miroirs, stores.',
    travaux: [
      'Store / Volet',
      'Tringle à rideaux',
      'Porte-manteau mural',
      'Étagère murale',
      'TV murale',
      'Miroir mural',
      'Meuble standard',
      'Applique murale',
    ],
    image: null,
  },
  {
    id: 'montage',
    title: 'Montage & Démontage',
    icon: Package,
    color: '#ec4899',
    bg: '#fdf2f8',
    description: 'Montage et démontage de tous types de meubles à domicile.',
    travaux: [
      'Buffet',
      'Dressing',
      'Armoire / Penderie',
      'Lit',
      'Lit superposé',
      'Canapé',
      'Bureau',
      'Table',
    ],
    image: '/images/service-menuiserie.jpg',
  },
  {
    id: 'autres',
    title: 'Autres Services',
    icon: Settings,
    color: '#6b7280',
    bg: '#f9fafb',
    description: 'Autres travaux et services sur demande pour particuliers et entreprises.',
    travaux: [
      'Déménagement',
      'Hygiène & Nettoyage',
      'Réparations diverses',
      'Travaux de maçonnerie',
      'Travaux de menuiserie bois',
      'Serrurerie',
    ],
    image: null,
  },
]

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('tous')

  const filtered = allServices.filter((s) => {
    const matchesSearch =
      !searchQuery ||
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.travaux.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesFilter = activeFilter === 'tous' || s.id === activeFilter
    return matchesSearch && matchesFilter
  })

  return (
    <div>
      <Navbar />

      {/* Page hero */}
      <div className="bg-[#0f1f4a] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-4xl lg:text-5xl font-black text-white mb-4 text-balance"
            style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
          >
            Nos Services
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-8 text-pretty">
            Trouvez le technicien certifié qu&apos;il vous faut parmi nos 7 catégories de services.
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto flex items-center bg-white rounded-2xl shadow-xl overflow-hidden p-2">
            <Search size={18} className="ml-3 text-gray-400 shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un service ou un travail..."
              className="flex-1 px-3 py-2.5 text-gray-800 bg-transparent outline-none text-sm"
              aria-label="Rechercher un service"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="px-3 text-gray-400 hover:text-gray-600 text-sm"
                aria-label="Effacer la recherche"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="bg-white border-b border-gray-100 sticky top-[64px] lg:top-[80px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveFilter('tous')}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === 'tous'
                  ? 'bg-[#1f3d87] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Tous les services
            </button>
            {allServices.map((s) => {
              const Icon = s.icon
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveFilter(s.id)}
                  className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeFilter === s.id
                      ? 'text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  style={activeFilter === s.id ? { background: s.color } : {}}
                >
                  <Icon size={13} />
                  {s.title}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Services list */}
      <div className="py-12 lg:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {filtered.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              <p className="text-xl font-semibold">Aucun service trouvé</p>
              <p className="mt-2">Essayez un autre terme de recherche.</p>
            </div>
          )}
          {filtered.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.id}
                id={service.id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Header */}
                <div
                  className="p-6 flex items-center gap-4 border-b border-gray-100"
                  style={{ background: service.bg }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm bg-white"
                  >
                    <Icon size={28} color={service.color} />
                  </div>
                  <div className="flex-1">
                    <h2
                      className="text-xl font-black text-gray-900"
                      style={{ fontFamily: 'Barlow, Inter, sans-serif', color: service.color }}
                    >
                      {service.title}
                    </h2>
                    <p className="text-gray-600 text-sm mt-0.5">{service.description}</p>
                  </div>
                  <Link
                    href={`/reservation?service=${service.id}`}
                    className="hidden sm:flex items-center gap-2 px-5 py-2.5 text-white text-sm font-semibold rounded-full transition-colors shrink-0"
                    style={{ background: service.color }}
                  >
                    Réserver
                    <ArrowRight size={14} />
                  </Link>
                </div>

                {/* Travaux grid */}
                <div className="p-6">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                    Travaux disponibles
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {service.travaux.map((t) => (
                      <Link
                        key={t}
                        href={`/reservation?service=${service.id}&travail=${encodeURIComponent(t)}`}
                        className="flex items-center gap-2.5 p-3 rounded-xl hover:bg-gray-50 border border-gray-100 hover:border-gray-200 transition-all group"
                      >
                        <CheckCircle
                          size={15}
                          style={{ color: service.color }}
                          className="shrink-0"
                        />
                        <span className="text-sm text-gray-700 group-hover:text-gray-900 flex-1">{t}</span>
                        <ArrowRight
                          size={12}
                          className="text-gray-300 group-hover:text-gray-500 transition-colors shrink-0"
                        />
                      </Link>
                    ))}
                  </div>

                  {/* Mobile CTA */}
                  <div className="mt-5 sm:hidden">
                    <Link
                      href={`/reservation?service=${service.id}`}
                      className="flex items-center justify-center gap-2 w-full py-3 text-white text-sm font-semibold rounded-xl transition-colors"
                      style={{ background: service.color }}
                    >
                      Réserver ce service
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <Footer />
    </div>
  )
}
