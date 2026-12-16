'use client'

import { useEffect, useState } from 'react'
import { CheckCircle, MapPin } from 'lucide-react'
import { apiRequest } from '@/lib/api'

interface HistoryMission {
  id: number
  unique_code: string
  main_contact_name: string
  location_commune: string
  location_quartier: string
  preferred_date?: string | null
  sub_services?: Array<{ id: number; name: string }>
}

export default function ArtisanHistoriquePage() {
  const [missions, setMissions] = useState<HistoryMission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    apiRequest<{ missions?: HistoryMission[] }>('/api/v3/missions', {
      role: 'artisan',
      query: { status: 'completed', limit: 50 },
    })
      .then((res) => setMissions(Array.isArray(res.missions) ? res.missions : []))
      .catch((err) => setError(err instanceof Error ? err.message : 'Impossible de charger l’historique.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Historique des missions terminées
        </h1>
        <p className="text-gray-500 text-sm mt-1">Interventions achevées sur votre espace technicien</p>
      </div>

      {error && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>}

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">Chargement...</div>
      ) : missions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">Aucune mission terminée pour le moment.</div>
      ) : (
        <div className="space-y-3">
          {missions.map((m) => (
            <div key={m.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#1f3d87]">{m.unique_code}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700">
                    <CheckCircle size={12} />
                    Terminée
                  </span>
                </div>
                <p className="font-bold text-sm text-gray-900">
                  {m.main_contact_name} — {(m.sub_services || []).map((s) => s.name).join(', ') || 'Intervention'}
                </p>
                <p className="text-xs text-gray-500 inline-flex items-center gap-1">
                  <MapPin size={12} />
                  {m.location_commune} · {m.location_quartier} {m.preferred_date ? `· ${m.preferred_date}` : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
