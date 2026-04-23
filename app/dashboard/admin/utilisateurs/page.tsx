'use client'

import { useState } from 'react'
import { Users, Search, Filter, MoreVertical, Ban, Mail, Eye } from 'lucide-react'

const utilisateurs = [
  { id: 1, nom: 'Jean Mukendi', email: 'jean@email.com', telephone: '+243 81 000 0001', commune: 'Gombe', demandes: 4, statut: 'actif', inscription: '12/01/2026' },
  { id: 2, nom: 'Marie Kabila', email: 'marie@email.com', telephone: '+243 82 000 0002', commune: 'Limete', demandes: 2, statut: 'actif', inscription: '03/02/2026' },
  { id: 3, nom: 'Paul Nzila', email: 'paul@email.com', telephone: '+243 83 000 0003', commune: 'Ngaliema', demandes: 7, statut: 'suspendu', inscription: '18/02/2026' },
  { id: 4, nom: 'Sophie Tshiab', email: 'sophie@email.com', telephone: '+243 84 000 0004', commune: 'Kinshasa', demandes: 1, statut: 'actif', inscription: '01/03/2026' },
  { id: 5, nom: 'David Banza', email: 'david@email.com', telephone: '+243 85 000 0005', commune: 'Bandalungwa', demandes: 3, statut: 'actif', inscription: '15/03/2026' },
  { id: 6, nom: 'Alice Mbuyi', email: 'alice@email.com', telephone: '+243 86 000 0006', commune: 'Kalamu', demandes: 0, statut: 'inactif', inscription: '20/03/2026' },
]

export default function AdminUtilisateursPage() {
  const [search, setSearch] = useState('')
  const [filtre, setFiltre] = useState('tous')

  const filtered = utilisateurs.filter(u => {
    const matchSearch = u.nom.toLowerCase().includes(search.toLowerCase()) || u.email.includes(search)
    const matchFiltre = filtre === 'tous' || u.statut === filtre
    return matchSearch && matchFiltre
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Utilisateurs
          </h1>
          <p className="text-gray-500 text-sm mt-1">{utilisateurs.length} comptes enregistres</p>
        </div>
      </div>

      {/* Filtres */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text" placeholder="Rechercher un utilisateur..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1f3d87]/20"
          />
        </div>
        <select
          value={filtre} onChange={e => setFiltre(e.target.value)}
          className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1f3d87]/20"
        >
          <option value="tous">Tous les statuts</option>
          <option value="actif">Actifs</option>
          <option value="inactif">Inactifs</option>
          <option value="suspendu">Suspendus</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Nom</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Contact</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Commune</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Demandes</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Statut</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Inscription</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#1f3d87]/10 flex items-center justify-center text-[#1f3d87] font-bold text-xs">
                        {u.nom.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-medium text-gray-900">{u.nom}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-700">{u.email}</p>
                    <p className="text-gray-400 text-xs">{u.telephone}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{u.commune}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">{u.demandes}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      u.statut === 'actif' ? 'bg-green-100 text-green-700' :
                      u.statut === 'suspendu' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-500'
                    }`}>{u.statut}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{u.inscription}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-blue-600 transition-colors" title="Voir le profil">
                        <Eye size={15} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-orange-600 transition-colors" title="Envoyer un message">
                        <Mail size={15} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-red-600 transition-colors" title="Suspendre">
                        <Ban size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-16 text-center text-gray-400">
            <Users size={32} className="mx-auto mb-3 opacity-30" />
            <p>Aucun utilisateur trouve</p>
          </div>
        )}
      </div>
    </div>
  )
}
