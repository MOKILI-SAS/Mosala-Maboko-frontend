'use client'

import { useEffect, useState } from 'react'
import { Briefcase, TrendingUp, Star, CheckCircle, Clock, MapPin, Phone } from 'lucide-react'
import { apiRequest, getStoredProfile, type ArtisanProfileDto } from '@/lib/api'
import { CANONICAL_STATUS_META, normalizeMissionStatus } from '@/lib/taxonomy'

interface ArtisanMissionItem {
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

interface ArtisanStatsDto {
  total_missions?: number
  in_progress?: number
  completed?: number
  points?: number
  avg_rating?: number
  rating_count?: number
}

export default function ArtisanDashboardPage() {
  const [profile, setProfile] = useState<ArtisanProfileDto | null>(null)
  const [stats, setStats] = useState<ArtisanStatsDto>({})
  const [missions, setMissions] = useState<ArtisanMissionItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState<number | null>(null)

  const loadAll = () => {
    setLoading(true)
    Promise.all([
      apiRequest<ArtisanStatsDto & { stats?: ArtisanStatsDto }>('/api/v3/stats', { role: 'artisan' }),
      apiRequest<{ missions?: ArtisanMissionItem[] }>('/api/v3/missions', {
        role: 'artisan',
        query: { page: 1, limit: 20 },
      }),
    ])
      .then(([sRes, mRes]) => {
        setStats(sRes.stats || sRes)
        setMissions(Array.isArray(mRes.missions) ? mRes.missions : [])
        setError('')
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Impossible de charger les données artisan.')
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    setProfile(getStoredProfile<ArtisanProfileDto>('artisan'))
    loadAll()
  }, [])

  const handleTransition = async (id: number, newStatus: 'in_progress' | 'completed') => {
    setUpdatingId(id)
    try {
      await apiRequest('/api/v3/missions', {
        method: 'PUT',
        role: 'artisan',
        body: { id, status: newStatus },
      })
      loadAll()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Mise à jour impossible.')
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Bonjour{profile?.prenom ? `, ${profile.prenom}` : ''}
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Tableau de bord technicien · Part technicien : 70 % (tarif fixé après évaluation)
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Missions totales', value: stats.total_missions ?? missions.length, icon: Briefcase, color: '#1f3d87' },
          { label: 'En cours', value: stats.in_progress ?? 0, icon: Clock, color: '#f97316' },
          { label: 'Terminées', value: stats.completed ?? 0, icon: CheckCircle, color: '#10b981' },
          { label: 'Note / Points', value: `${Number(stats.avg_rating || 0).toFixed(1)} · ${stats.points ?? profile?.points ?? 0} pts`, icon: Star, color: '#f59e0b' },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${stat.color}15` }}>
                <Icon size={20} style={{ color: stat.color }} />
              </div>
              <p className="text-2xl font-black text-gray-900">{loading ? '…' : stat.value}</p>
              <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {error && (
        <div role="alert" className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Missions affectées</h2>
          <span className="text-xs font-semibold text-gray-500 flex items-center gap-1">
            <TrendingUp size={14} className="text-[#1f3d87]" />
            Rémunération : 70 % technicien / 30 % plateforme
          </span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-gray-500">Chargement de vos missions...</div>
        ) : missions.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500">
            Aucune mission affectée pour le moment. Vérifiez que votre disponibilité est activée dans la barre latérale.
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {missions.map((m) => {
              const st = normalizeMissionStatus(m.status)
              const meta = CANONICAL_STATUS_META[st] || { label: m.status, color: '#4b5563' }
              const subList = (m.sub_services || []).map((s) => s.name).join(', ')
              return (
                <div key={m.id} className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-[#1f3d87]">{m.unique_code}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100" style={{ color: meta.color }}>
                        {meta.label}
                      </span>
                    </div>
                    <p className="font-bold text-sm text-gray-900">
                      {m.main_contact_name}{subList ? ` · ${subList}` : ''}
                    </p>
                    <p className="text-xs text-gray-500 flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={12} className="text-[#f97316]" />
                        {m.location_commune} — {m.location_quartier}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Phone size={12} className="text-green-600" />
                        {m.main_contact_phone}
                      </span>
                      {m.latitude != null && m.longitude != null && (
                        <a
                          href={`https://www.openstreetmap.org/?mlat=${m.latitude}&mlon=${m.longitude}#map=16/${m.latitude}/${m.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1f3d87] font-semibold hover:underline"
                        >
                          Ouvrir sur carte GPS
                        </a>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {st === 'pending' && (
                      <button
                        type="button"
                        disabled={updatingId === m.id}
                        onClick={() => handleTransition(m.id, 'in_progress')}
                        className="px-4 py-2 rounded-xl bg-[#1f3d87] text-white text-xs font-semibold hover:bg-[#152c63] disabled:opacity-50"
                      >
                        Démarrer la mission
                      </button>
                    )}
                    {st === 'in_progress' && (
                      <button
                        type="button"
                        disabled={updatingId === m.id}
                        onClick={() => handleTransition(m.id, 'completed')}
                        className="px-4 py-2 rounded-xl bg-green-600 text-white text-xs font-semibold hover:bg-green-700 disabled:opacity-50"
                      >
                        Marquer terminée
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
