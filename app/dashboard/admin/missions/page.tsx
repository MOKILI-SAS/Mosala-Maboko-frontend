'use client'

import { useState } from 'react'
import { ClipboardList, Search, Eye, Activity, CheckCircle, Clock, XCircle } from 'lucide-react'

const missions = [
  { id: 'M-1042', service: 'Electricite', client: 'Jean Mukendi', artisan: 'Patrick Lelo', commune: 'Gombe', statut: 'en_cours', montant: '85 $', urgence: true, date: '23/04/2026' },
  { id: 'M-1041', service: 'Plomberie', client: 'Marie Kabila', artisan: '—', commune: 'Limete', statut: 'en_attente', montant: '60 $', urgence: false, date: '23/04/2026' },
  { id: 'M-1040', service: 'Peinture', client: 'Paul Nzila', artisan: 'Bernard Kasa', commune: 'Ngaliema', statut: 'termine', montant: '120 $', urgence: false, date: '22/04/2026' },
  { id: 'M-1039', service: 'Climatisation', client: 'Sophie Tshiab', artisan: 'Eric Maloba', commune: 'Kinshasa', statut: 'annule', montant: '200 $', urgence: true, date: '22/04/2026' },
  { id: 'M-1038', service: 'Menuiserie', client: 'David Banza', artisan: 'Jules Mpemba', commune: 'Bandalungwa', statut: 'termine', montant: '95 $', urgence: false, date: '21/04/2026' },
  { id: 'M-1037', service: 'Carrelage', client: 'Alice Mbuyi', artisan: 'Michel Kasongo', commune: 'Kalamu', statut: 'en_cours', montant: '150 $', urgence: false, date: '21/04/2026' },
]

const statutConfig: Record<string, { label: string; className: string; icon: React.ReactNode }> = {
  en_cours: { label: 'En cours', className: 'bg-blue-100 text-blue-700', icon: <Activity size={12} /> },
  en_attente: { label: 'En attente', className: 'bg-yellow-100 text-yellow-700', icon: <Clock size={12} /> },
  termine: { label: 'Termine', className: 'bg-green-100 text-green-700', icon: <CheckCircle size={12} /> },
  annule: { label: 'Annule', className: 'bg-red-100 text-red-700', icon: <XCircle size={12} /> },
}

export default function AdminMissionsPage() {
  const [search, setSearch] = useState('')
  const [filtre, setFiltre] = useState('tous')

  const filtered = missions.filter(m => {
    const matchSearch = m.client.toLowerCase().includes(search.toLowerCase()) ||
      m.artisan.toLowerCase().includes(search.toLowerCase()) ||
      m.service.toLowerCase().includes(search.toLowerCase()) ||
      m.id.includes(search)
    const matchFiltre = filtre === 'tous' || m.statut === filtre
    return matchSearch && matchFiltre
  })

  const counts = {
    tous: missions.length,
    en_cours: missions.filter(m => m.statut === 'en_cours').length,
    en_attente: missions.filter(m => m.statut === 'en_attente').length,
    termine: missions.filter(m => m.statut === 'termine').length,
    annule: missions.filter(m => m.statut === 'annule').length,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
          Missions & Reservations
        </h1>
        <p className="text-gray-500 text-sm mt-1">{missions.length} missions enregistrees</p>
      </div>

      {/* Onglets statut */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: 'tous', label: 'Toutes' },
          { key: 'en_attente', label: 'En attente' },
          { key: 'en_cours', label: 'En cours' },
          { key: 'termine', label: 'Terminees' },
          { key: 'annule', label: 'Annulees' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFiltre(tab.key)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              filtre === tab.key ? 'bg-[#1f3d87] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab.label} <span className="ml-1 opacity-70">({counts[tab.key as keyof typeof counts]})</span>
          </button>
        ))}
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text" placeholder="Rechercher par ID, client, artisan, service..."
          value={search} onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1f3d87]/20"
        />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">ID</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Service</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Client</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Artisan</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Commune</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Montant</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Statut</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Date</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((m) => {
                const s = statutConfig[m.statut]
                return (
                  <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs text-gray-500">{m.id}</span>
                      {m.urgence && <span className="ml-2 px-1.5 py-0.5 rounded text-xs bg-red-100 text-red-600 font-semibold">URGENCE</span>}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">{m.service}</td>
                    <td className="px-6 py-4 text-gray-700">{m.client}</td>
                    <td className="px-6 py-4 text-gray-700">{m.artisan}</td>
                    <td className="px-6 py-4 text-gray-500">{m.commune}</td>
                    <td className="px-6 py-4 font-semibold">{m.montant}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${s.className}`}>
                        {s.icon}{s.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{m.date}</td>
                    <td className="px-6 py-4">
                      <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-blue-600 transition-colors">
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
