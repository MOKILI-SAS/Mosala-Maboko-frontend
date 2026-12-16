'use client'

import { useEffect, useState } from 'react'
import { MapPin, Phone, Calendar } from 'lucide-react'
import { apiRequest } from '@/lib/api'
import { CANONICAL_STATUS_META, normalizeMissionStatus } from '@/lib/taxonomy'

interface MissionItem {
  id: number
  unique_code: string
  main_contact_name: string
  main_contact_phone: string
  location_commune: string
  location_quartier: string
  location_avenue?: string | null
  latitude?: number | null
  longitude?: number | null
  preferred_date?: string | null
  preferred_time?: string | null
  additional_info?: string | null
  status: string
  sub_services?: Array<{ id: number; name: string; category_name: string }>
}

const FILTERS = [
  { id: '', label: 'Toutes' },
  { id: 'pending', label: 'À démarrer' },
  { id: 'in_progress', label: 'En cours' },
  { id: 'completed', label: 'Terminées' },
]

export default function ArtisanMissionsPage() {
  const [missions, setMissions] = useState<MissionItem[]>([])
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState<number | null>(null)

  const load = () => {
    setLoading(true)
    apiRequest<{ missions?: MissionItem[] }>('/api/v3/missions', {
      role: 'artisan',
      query: { page: 1, limit: 50, status: statusFilter || undefined },
    })
      .then((res) => {
        setMissions(Array.isArray(res.missions) ? res.missions : [])
        setError('')
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Impossible de charger vos missions.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter])

  const handleTransition = async (id: number, status: 'in_progress' | 'completed') => {
    setUpdatingId(id)
    try {
      await apiRequest('/api/v3/missions', { method: 'PUT', role: 'artisan', body: { id, status } })
      load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Transition refusée.')
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Missions reçues
        </h1>
        <p className="text-gray-500 text-sm mt-1">Démarrez et clôturez vos interventions affectées</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id || 'all'}
            type="button"
            onClick={() => setStatusFilter(f.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
              statusFilter === f.id ? 'bg-[#1f3d87] text-white' : 'bg-white border border-gray-200 text-gray-600'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>}

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">Chargement...</div>
      ) : missions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">Aucune mission trouvée.</div>
      ) : (
        <div className="space-y-4">
          {missions.map((m) => {
            const st = normalizeMissionStatus(m.status)
            const meta = CANONICAL_STATUS_META[st] || { label: m.status, color: '#4b5563', bg: '#f3f4f6' }
            const works = (m.sub_services || []).map((s) => s.name).join(', ')
            return (
              <div key={m.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-3">
                <div className="flex flex-wrap justify-between items-start gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#1f3d87]">{m.unique_code}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold" style={{ color: meta.color, background: meta.bg }}>
                        {meta.label}
                      </span>
                    </div>
                    <h2 className="font-bold text-gray-900 mt-1">{m.main_contact_name}</h2>
                    {works && <p className="text-xs text-gray-600 mt-0.5">{works}</p>}
                  </div>
                  <div className="flex gap-2">
                    {st === 'pending' && (
                      <button type="button" disabled={updatingId === m.id} onClick={() => handleTransition(m.id, 'in_progress')} className="px-4 py-2 rounded-xl bg-[#1f3d87] text-white text-xs font-bold">
                        Démarrer
                      </button>
                    )}
                    {st === 'in_progress' && (
                      <button type="button" disabled={updatingId === m.id} onClick={() => handleTransition(m.id, 'completed')} className="px-4 py-2 rounded-xl bg-green-600 text-white text-xs font-bold">
                        Terminer
                      </button>
                    )}
                  </div>
                </div>
                <div className="text-xs text-gray-500 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1"><MapPin size={12} className="text-[#f97316]" />{m.location_commune} — {m.location_quartier}</span>
                  <span className="inline-flex items-center gap-1"><Phone size={12} className="text-green-600" />{m.main_contact_phone}</span>
                  {m.preferred_date && <span className="inline-flex items-center gap-1"><Calendar size={12} />{m.preferred_date} {m.preferred_time || ''}</span>}
                  {m.latitude != null && m.longitude != null && (
                    <a
                      href={`https://www.openstreetmap.org/?mlat=${m.latitude}&mlon=${m.longitude}#map=16/${m.latitude}/${m.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1f3d87] font-bold hover:underline"
                    >
                      Itinéraire OSM ↗
                    </a>
                  )}
                </div>
                {m.additional_info && <p className="text-xs text-gray-500 bg-gray-50 rounded-xl p-3">{m.additional_info}</p>}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
