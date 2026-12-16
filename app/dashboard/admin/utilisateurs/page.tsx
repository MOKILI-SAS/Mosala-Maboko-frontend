'use client'

import { useCallback, useEffect, useState } from 'react'
import { CheckCircle2, RefreshCw, Search, UserCheck, UserX } from 'lucide-react'
import { apiRequest } from '@/lib/api'

type AdminUserRow = {
  id: number
  nom: string
  prenom: string
  telephone: string
  email?: string | null
  is_active: number | boolean
  created_at?: string
  requests_count?: number
}

export default function AdminUtilisateursPage() {
  const [users, setUsers] = useState<AdminUserRow[]>([])
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await apiRequest<{ total: number; users: AdminUserRow[] }>('/api/v16/users', {
        role: 'admin',
        query: {
          search: search.trim() || undefined,
          status: statusFilter || undefined,
          limit: 50,
        },
      })
      setUsers(Array.isArray(res.users) ? res.users : [])
      setTotal(res.total || 0)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de charger les clients.')
    } finally {
      setLoading(false)
    }
  }, [search, statusFilter])

  useEffect(() => {
    load()
  }, [load])

  const toggleActive = async (u: AdminUserRow) => {
    const nextState = Number(u.is_active) === 1 ? 0 : 1
    setBusyId(u.id)
    setError('')
    setFeedback('')
    try {
      await apiRequest('/api/v16/users', {
        method: 'PUT',
        role: 'admin',
        body: { id: u.id, is_active: nextState },
      })
      setFeedback(`Compte de ${u.prenom} ${u.nom} ${nextState === 1 ? 'activé' : 'désactivé'}.`)
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Action impossible.')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Utilisateurs Clients ({total})
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Liste des comptes particuliers inscrits, volume de demandes et activation/désactivation.
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Actualiser
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Nom, prénom, téléphone ou email..."
            className="w-full rounded-xl border border-gray-200 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#1f3d87]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-semibold text-gray-700 outline-none focus:border-[#1f3d87]"
        >
          <option value="">Tous les statuts</option>
          <option value="active">Actifs</option>
          <option value="inactive">Désactivés</option>
        </select>
      </div>

      {error && (
        <div role="alert" className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium">
          {error}
        </div>
      )}
      {feedback && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800 font-semibold flex items-center gap-2">
          <CheckCircle2 size={16} /> {feedback}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold">
            <tr>
              <th className="px-5 py-3.5">Client</th>
              <th className="px-5 py-3.5">Contact</th>
              <th className="px-5 py-3.5">Demandes</th>
              <th className="px-5 py-3.5">Statut</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-gray-400">
                  Chargement des clients...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-gray-500">
                  Aucun utilisateur trouvé.
                </td>
              </tr>
            ) : (
              users.map((u) => {
                const active = Number(u.is_active) === 1
                return (
                  <tr key={u.id} className="hover:bg-gray-50/70">
                    <td className="px-5 py-4 font-bold text-gray-900">
                      {u.prenom} {u.nom}
                    </td>
                    <td className="px-5 py-4 text-gray-600 text-xs">
                      <p>{u.telephone}</p>
                      {u.email && <p className="text-gray-400">{u.email}</p>}
                    </td>
                    <td className="px-5 py-4 font-bold text-gray-800">{u.requests_count ?? 0}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold ${
                          active ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {active ? 'Actif' : 'Désactivé'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        disabled={busyId === u.id}
                        onClick={() => toggleActive(u)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold border transition-colors ${
                          active
                            ? 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
                            : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        }`}
                      >
                        {active ? <UserX size={14} /> : <UserCheck size={14} />}
                        {active ? 'Désactiver' : 'Activer'}
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
