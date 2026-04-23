'use client'

import { useState } from 'react'
import { MapPin, Phone, CheckCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react'

const FILTRES = ['Toutes', 'Nouvelles', 'Confirmées', 'Terminées', 'Refusées']

const missions = [
  {
    id: 'MM-2025-001', client: 'Jean MOSALA', tel: '+243 812 345 678',
    service: 'Electricité', travaux: ['Installation Prise', 'Disjoncteur'],
    commune: 'Gombe', quartier: 'Socimat', distance: '1.2 km',
    date: '20 Jan 2025', heure: '09h00', devis: '45 000 CDF',
    statut: 'Confirmée', statutColor: '#f97316',
  },
  {
    id: 'MM-2025-004', client: 'Marie LUNDA', tel: '+243 812 111 222',
    service: 'Electricité', travaux: ['Dépannage électrique'],
    commune: 'Kalamu', quartier: 'Victoire', distance: '3.2 km',
    date: '22 Jan 2025', heure: '10h00', devis: '25 000 CDF',
    statut: 'Nouvelle', statutColor: '#1f3d87',
  },
  {
    id: 'MM-2025-005', client: 'Paul MBAYA', tel: '+243 812 333 444',
    service: 'Electricité', travaux: ['Réglette', 'Brasseur air'],
    commune: 'Lingwala', quartier: 'Centre', distance: '4.8 km',
    date: '23 Jan 2025', heure: '14h00', devis: '38 000 CDF',
    statut: 'Nouvelle', statutColor: '#1f3d87',
  },
  {
    id: 'MM-2024-022', client: 'Sandra LELO', tel: '+243 812 555 666',
    service: 'Electricité', travaux: ['Tableau électrique'],
    commune: 'Lemba', quartier: 'Righini', distance: '6 km',
    date: '15 Jan 2025', heure: '08h00', devis: '60 000 CDF',
    statut: 'Terminée', statutColor: '#10b981',
  },
]

export default function MissionsPage() {
  const [filtre, setFiltre] = useState('Toutes')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [statuts, setStatuts] = useState<Record<string, string>>({})

  const filtered = missions.filter((m) =>
    filtre === 'Toutes' || m.statut === filtre || (filtre === 'Nouvelles' && m.statut === 'Nouvelle')
  )

  const accepter = (id: string) => setStatuts((s) => ({ ...s, [id]: 'Confirmée' }))
  const refuser = (id: string) => setStatuts((s) => ({ ...s, [id]: 'Refusée' }))
  const terminer = (id: string) => setStatuts((s) => ({ ...s, [id]: 'Terminée' }))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Missions reçues
        </h1>
        <p className="text-gray-500 text-sm mt-1">{missions.length} missions au total</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {FILTRES.map((f) => (
          <button
            key={f}
            onClick={() => setFiltre(f)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              filtre === f ? 'bg-[#1f3d87] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((m) => {
          const statutActuel = statuts[m.id] || m.statut
          const statutColors: Record<string, string> = {
            'Nouvelle': '#1f3d87', 'Confirmée': '#f97316', 'Terminée': '#10b981', 'Refusée': '#ef4444',
          }
          const color = statutColors[statutActuel] || m.statutColor

          return (
            <div key={m.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <button
                type="button"
                onClick={() => setExpanded(expanded === m.id ? null : m.id)}
                className="w-full flex items-start gap-4 px-5 py-4 hover:bg-gray-50/50 transition-colors text-left"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-bold text-sm text-gray-900">{m.service}</span>
                    <span
                      className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                      style={{ background: `${color}15`, color }}
                    >
                      {statutActuel}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs truncate">{m.travaux.join(', ')}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400 flex-wrap">
                    <span className="flex items-center gap-1"><MapPin size={11} />{m.quartier}, {m.commune}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{m.date} à {m.heure}</span>
                    <span className="font-semibold text-gray-700">{m.devis}</span>
                  </div>
                </div>
                {expanded === m.id ? <ChevronUp size={16} className="text-gray-400 shrink-0 mt-1" /> : <ChevronDown size={16} className="text-gray-400 shrink-0 mt-1" />}
              </button>

              {expanded === m.id && (
                <div className="border-t border-gray-100 px-5 py-4 bg-gray-50/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-full bg-[#1f3d87]/10 flex items-center justify-center font-bold text-[#1f3d87] text-sm">
                      {m.client.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">{m.client}</p>
                      <p className="text-xs text-gray-500">{m.tel}</p>
                    </div>
                    <a
                      href={`tel:${m.tel}`}
                      className="ml-auto flex items-center gap-1 px-3 py-1.5 bg-[#1f3d87] text-white text-xs font-semibold rounded-lg"
                    >
                      <Phone size={12} />
                      Appeler
                    </a>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    {statutActuel === 'Nouvelle' && (
                      <>
                        <button
                          type="button"
                          onClick={() => accepter(m.id)}
                          className="flex items-center gap-1.5 px-4 py-2 bg-[#1f3d87] text-white text-xs font-semibold rounded-xl hover:bg-[#152c63] transition-colors"
                        >
                          <CheckCircle size={13} />
                          Accepter la mission
                        </button>
                        <button
                          type="button"
                          onClick={() => refuser(m.id)}
                          className="px-4 py-2 border border-red-200 text-red-500 text-xs font-semibold rounded-xl hover:bg-red-50 transition-colors"
                        >
                          Refuser
                        </button>
                      </>
                    )}
                    {statutActuel === 'Confirmée' && (
                      <button
                        type="button"
                        onClick={() => terminer(m.id)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white text-xs font-semibold rounded-xl hover:bg-green-700 transition-colors"
                      >
                        <CheckCircle size={13} />
                        Marquer comme terminée
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
