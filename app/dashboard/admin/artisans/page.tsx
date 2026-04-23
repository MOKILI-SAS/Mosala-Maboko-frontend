'use client'

import { useState } from 'react'
import { Wrench, Search, CheckCircle, XCircle, Clock, Star, Shield, Eye } from 'lucide-react'

const artisans = [
  { id: 1, nom: 'Patrick Lelo', metier: 'Electricien', telephone: '+243 81 111 0001', commune: 'Gombe', note: 4.8, missions: 34, statut: 'valide', disponible: true, inscription: '10/01/2026' },
  { id: 2, nom: 'Bernard Kasa', metier: 'Peintre', telephone: '+243 82 111 0002', commune: 'Ngaliema', note: 4.5, missions: 21, statut: 'valide', disponible: false, inscription: '15/01/2026' },
  { id: 3, nom: 'Eric Maloba', metier: 'Climaticien', telephone: '+243 83 111 0003', commune: 'Kinshasa', note: 4.2, missions: 12, statut: 'en_attente', disponible: true, inscription: '02/02/2026' },
  { id: 4, nom: 'Jules Mpemba', metier: 'Menuisier', telephone: '+243 84 111 0004', commune: 'Bandalungwa', note: 4.7, missions: 18, statut: 'valide', disponible: true, inscription: '20/02/2026' },
  { id: 5, nom: 'Michel Kasongo', metier: 'Plombier', telephone: '+243 85 111 0005', commune: 'Limete', note: 3.9, missions: 8, statut: 'en_attente', disponible: false, inscription: '01/03/2026' },
  { id: 6, nom: 'Roger Tshimb', metier: 'Carreleur', telephone: '+243 86 111 0006', commune: 'Kalamu', note: 0, missions: 0, statut: 'rejete', disponible: false, inscription: '10/03/2026' },
]

export default function AdminArtisansPage() {
  const [search, setSearch] = useState('')
  const [filtre, setFiltre] = useState('tous')

  const filtered = artisans.filter(a => {
    const matchSearch = a.nom.toLowerCase().includes(search.toLowerCase()) || a.metier.toLowerCase().includes(search.toLowerCase())
    const matchFiltre = filtre === 'tous' || a.statut === filtre
    return matchSearch && matchFiltre
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
          Artisans
        </h1>
        <p className="text-gray-500 text-sm mt-1">{artisans.length} artisans enregistres</p>
      </div>

      {/* En attente de validation */}
      {artisans.filter(a => a.statut === 'en_attente').length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-center gap-3">
          <Clock size={18} className="text-yellow-600 shrink-0" />
          <p className="text-sm text-yellow-800 font-medium">
            {artisans.filter(a => a.statut === 'en_attente').length} artisan(s) en attente de validation de dossier
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text" placeholder="Rechercher un artisan..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1f3d87]/20"
          />
        </div>
        <select
          value={filtre} onChange={e => setFiltre(e.target.value)}
          className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none"
        >
          <option value="tous">Tous les statuts</option>
          <option value="valide">Valides</option>
          <option value="en_attente">En attente</option>
          <option value="rejete">Rejetes</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Artisan</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Metier</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Commune</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Note</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Missions</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Disponible</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Statut</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#f97316]/10 flex items-center justify-center text-[#f97316] font-bold text-xs">
                        {a.nom.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{a.nom}</p>
                        <p className="text-xs text-gray-400">{a.telephone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{a.metier}</td>
                  <td className="px-6 py-4 text-gray-500">{a.commune}</td>
                  <td className="px-6 py-4">
                    {a.note > 0 ? (
                      <span className="flex items-center gap-1 text-yellow-600 font-semibold">
                        <Star size={13} fill="currentColor" />{a.note}
                      </span>
                    ) : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900">{a.missions}</td>
                  <td className="px-6 py-4">
                    <span className={`w-2.5 h-2.5 rounded-full inline-block ${a.disponible ? 'bg-green-500' : 'bg-gray-300'}`} />
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      a.statut === 'valide' ? 'bg-green-100 text-green-700' :
                      a.statut === 'en_attente' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>{a.statut === 'en_attente' ? 'En attente' : a.statut === 'valide' ? 'Valide' : 'Rejete'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-blue-600 transition-colors" title="Voir le dossier">
                        <Eye size={15} />
                      </button>
                      {a.statut === 'en_attente' && (
                        <>
                          <button className="p-1.5 rounded-lg hover:bg-green-50 text-gray-500 hover:text-green-600 transition-colors" title="Valider">
                            <CheckCircle size={15} />
                          </button>
                          <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors" title="Rejeter">
                            <XCircle size={15} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
