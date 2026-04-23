'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Calendar, Star, MessageSquare, Phone, ChevronDown, ChevronUp, Plus, Search } from 'lucide-react'

const STATUTS = ['Tous', 'En attente', 'En cours', 'Terminé', 'Annulé']

const demandes = [
  {
    id: 'MM-2025-001',
    service: 'Electricité',
    travaux: ['Installation Prise', 'Installation Disjoncteur'],
    statut: 'En cours',
    statutColor: '#f97316',
    date: '20 Jan 2025',
    heure: '09h00',
    commune: 'Gombe',
    quartier: 'Socimat',
    artisan: { nom: 'Patient MWAMBA', tel: '+243 812 000 001', note: 4.9, metier: 'Electricien' },
    devis: '45 000 CDF',
  },
  {
    id: 'MM-2025-002',
    service: 'Plomberie',
    travaux: ['Fuite eau', 'Robinetterie'],
    statut: 'Terminé',
    statutColor: '#10b981',
    date: '10 Jan 2025',
    heure: '10h00',
    commune: 'Kinshasa',
    quartier: 'Ma Campagne',
    artisan: { nom: 'Gervais BOLA', tel: '+243 812 000 002', note: 4.7, metier: 'Plombier' },
    devis: '35 000 CDF',
  },
  {
    id: 'MM-2025-003',
    service: 'Peinture',
    travaux: ['Peinture intérieure'],
    statut: 'Terminé',
    statutColor: '#10b981',
    date: '02 Jan 2025',
    heure: '08h00',
    commune: 'Lemba',
    quartier: 'Righini',
    artisan: { nom: 'Felix NGOMA', tel: '+243 812 000 003', note: 4.8, metier: 'Peintre' },
    devis: '120 000 CDF',
  },
  {
    id: 'MM-2024-004',
    service: 'Carrelage',
    travaux: ['Carrelage sol – entiers'],
    statut: 'En attente',
    statutColor: '#6b7280',
    date: '25 Jan 2025',
    heure: '11h00',
    commune: 'Ngaliema',
    quartier: 'Binza',
    artisan: null,
    devis: 'Devis en cours',
  },
]

export default function DemandesPage() {
  const [filtre, setFiltre] = useState('Tous')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const filtered = demandes.filter((d) => {
    const matchStatut = filtre === 'Tous' || d.statut === filtre
    const matchSearch = d.service.toLowerCase().includes(search.toLowerCase()) ||
      d.id.toLowerCase().includes(search.toLowerCase())
    return matchStatut && matchSearch
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
            Mes demandes
          </h1>
          <p className="text-gray-500 text-sm mt-1">{demandes.length} demandes au total</p>
        </div>
        <Link
          href="/reservation"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#1f3d87] text-white text-sm font-semibold rounded-xl hover:bg-[#152c63] transition-colors"
        >
          <Plus size={16} />
          Nouvelle demande
        </Link>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par service ou ID..."
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87]"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {STATUTS.map((s) => (
            <button
              key={s}
              onClick={() => setFiltre(s)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                filtre === s
                  ? 'bg-[#1f3d87] text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Liste */}
      <div className="space-y-3">
        {filtered.map((d) => (
          <div key={d.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <button
              type="button"
              onClick={() => setExpanded(expanded === d.id ? null : d.id)}
              className="w-full flex items-start gap-4 px-5 py-4 hover:bg-gray-50/50 transition-colors text-left"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-gray-900 text-sm">{d.service}</span>
                  <span
                    className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                    style={{ background: `${d.statutColor}15`, color: d.statutColor }}
                  >
                    {d.statut}
                  </span>
                </div>
                <p className="text-gray-500 text-xs mt-1 truncate">{d.travaux.join(', ')}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><MapPin size={11} />{d.commune}</span>
                  <span className="flex items-center gap-1"><Calendar size={11} />{d.date} à {d.heure}</span>
                  <span className="font-medium text-gray-600">{d.devis}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-gray-400 hidden sm:block">{d.id}</span>
                {expanded === d.id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
              </div>
            </button>

            {/* Detail expanded */}
            {expanded === d.id && (
              <div className="border-t border-gray-100 px-5 py-4 bg-gray-50/50">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Adresse</p>
                    <p className="text-sm text-gray-900">{d.quartier}, {d.commune}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Travaux</p>
                    <ul className="space-y-1">
                      {d.travaux.map((t) => (
                        <li key={t} className="text-sm text-gray-900 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] shrink-0" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {d.artisan && (
                    <div className="sm:col-span-2">
                      <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Artisan assigné</p>
                      <div className="bg-white border border-gray-200 rounded-xl p-3 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#1f3d87]/10 flex items-center justify-center font-bold text-[#1f3d87] text-sm shrink-0">
                          {d.artisan.nom.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-sm text-gray-900">{d.artisan.nom}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span>{d.artisan.metier}</span>
                            <span className="flex items-center gap-0.5">
                              <Star size={10} className="text-[#f59e0b] fill-[#f59e0b]" />
                              {d.artisan.note}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <a
                            href={`tel:${d.artisan.tel}`}
                            className="flex items-center gap-1 px-3 py-1.5 bg-[#1f3d87] text-white text-xs font-semibold rounded-lg hover:bg-[#152c63] transition-colors"
                          >
                            <Phone size={12} />
                            Appeler
                          </a>
                          <Link
                            href="/dashboard/user/messages"
                            className="flex items-center gap-1 px-3 py-1.5 border border-gray-200 text-gray-700 text-xs font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            <MessageSquare size={12} />
                            Message
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                  {d.statut === 'Terminé' && (
                    <div className="sm:col-span-2">
                      <Link
                        href="/dashboard/user/avis"
                        className="flex items-center gap-2 px-4 py-2 bg-[#f97316]/10 border border-[#f97316]/20 rounded-xl text-[#f97316] text-sm font-semibold hover:bg-[#f97316]/20 transition-colors w-fit"
                      >
                        <Star size={14} />
                        Laisser un avis
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center">
            <p className="text-gray-400 text-sm">Aucune demande trouvée</p>
          </div>
        )}
      </div>
    </div>
  )
}
