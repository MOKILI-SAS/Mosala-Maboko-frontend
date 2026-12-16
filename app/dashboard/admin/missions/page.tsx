'use client'

import { useCallback, useEffect, useState } from 'react'
import { MapPin, RefreshCw, Search, Wrench, CheckCircle2 } from 'lucide-react'
import { apiRequest } from '@/lib/api'
import { CANONICAL_STATUS_META, normalizeMissionStatus } from '@/lib/taxonomy'

type AdminRequest = {
  id: number
  unique_code: string
  user_id?: number | null
  main_contact_name: string
  main_contact_phone: string
  location_commune: string
  location_quartier?: string | null
  latitude?: number | string | null
  longitude?: number | string | null
  location_source?: string | null
  preferred_date?: string | null
  preferred_time?: string | null
  status: string
  artisan_id?: number | null
  created_at?: string
}

type ActiveArtisan = {
  id: number
  nom: string
  prenom: string
  telephone: string
  commune?: string | null
}

export default function AdminMissionsPage() {
  const [requests, setRequests] = useState<AdminRequest[]>([])
  const [artisans, setArtisans] = useState<ActiveArtisan[]>([])
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')
  const [selectedArtisans, setSelectedArtisans] = useState<Record<number, string>>({})
  const [selectedStatuses, setSelectedStatuses] = useState<Record<number, string>>({})

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [reqRes, artRes] = await Promise.all([
        apiRequest<{ total: number; requests: AdminRequest[] }>('/api/v16/service-requests', {
          role: 'admin',
          query: {
            status: statusFilter || undefined,
            search: search.trim() || undefined,
            limit: 50,
          },
        }),
        apiRequest<{ artisans: ActiveArtisan[] }>('/api/v16/artisan-list', {
          role: 'admin',
          query: { account_status: 'active', limit: 100 },
        }),
      ])
      const list = Array.isArray(reqRes.requests) ? reqRes.requests : []
      setRequests(list)
      setArtisans(Array.isArray(artRes.artisans) ? artRes.artisans : [])
      const artMap: Record<number, string> = {}
      const stMap: Record<number, string> = {}
      list.forEach((r) => {
        artMap[r.id] = r.artisan_id ? String(r.artisan_id) : ''
        stMap[r.id] = normalizeMissionStatus(r.status)
      })
      setSelectedArtisans(artMap)
      setSelectedStatuses(stMap)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de chargement des missions.')
    } finally {
      setLoading(false)
    }
  }, [statusFilter, search])

  useEffect(() => {
    load()
  }, [load])

  const handleSave = async (req: AdminRequest) => {
    const newStatus = selectedStatuses[req.id]
    const artVal = selectedArtisans[req.id]
    const artisanId = artVal ? Number(artVal) : undefined

    setBusyId(req.id)
    setError('')
    setFeedback('')
    try {
      await apiRequest('/api/v16/service-requests', {
        method: 'PUT',
        role: 'admin',
        body: {
          id: req.id,
          status: newStatus || undefined,
          artisan_id: artisanId || undefined,
        },
      })
      setFeedback(`Mission ${req.unique_code} mise à jour.`)
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Mise à jour impossible.')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Gestion des Missions &amp; Demandes
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Assignation artisan actif, suivi statut et géolocalisation Kinshasa · Prix fixé après évaluation (70% technicien / 30% plateforme).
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
            placeholder="Code unique (MM-...), nom client ou téléphone..."
            className="w-full rounded-xl border border-gray-200 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#1f3d87]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-semibold text-gray-700 outline-none focus:border-[#1f3d87]"
        >
          <option value="">Tous les statuts</option>
          <option value="pending">En attente</option>
          <option value="in_progress">En cours</option>
          <option value="completed">Terminées</option>
          <option value="cancelled">Annulées</option>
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

      <div className="space-y-3">
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-400">
            Chargement des missions...
          </div>
        ) : requests.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">
            Aucune demande de service pour ces critères.
          </div>
        ) : (
          requests.map((req) => {
            const norm = normalizeMissionStatus(req.status)
            const meta = CANONICAL_STATUS_META[norm] || CANONICAL_STATUS_META.pending
            const lat = req.latitude !== null && req.latitude !== undefined ? Number(req.latitude) : null
            const lng = req.longitude !== null && req.longitude !== undefined ? Number(req.longitude) : null
            const hasCoords = lat !== null && lng !== null && !Number.isNaN(lat) && !Number.isNaN(lng) && lat !== 0

            return (
              <div key={req.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-black text-[#1f3d87] bg-blue-50 px-2.5 py-1 rounded-full">
                        {req.unique_code}
                      </span>
                      <span
                        className="text-xs font-bold px-2.5 py-1 rounded-full"
                        style={{ color: meta.color, backgroundColor: meta.bg }}
                      >
                        {meta.label}
                      </span>
                      {req.preferred_date && (
                        <span className="text-xs text-gray-500">
                          Souhaité : {req.preferred_date} {req.preferred_time ? `à ${req.preferred_time}` : ''}
                        </span>
                      )}
                    </div>
                    <p className="font-bold text-gray-900">
                      {req.main_contact_name} · <span className="text-gray-500 font-medium">{req.main_contact_phone}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} className="text-[#ef6621]" />
                        {req.location_commune}{req.location_quartier ? ` · ${req.location_quartier}` : ''}
                      </span>
                      {hasCoords && (
                        <a
                          href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1f3d87] font-bold hover:underline"
                        >
                          Voir GPS ({lat.toFixed(4)}, {lng.toFixed(4)})
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <div className="flex items-center gap-1.5">
                      <Wrench size={14} className="text-gray-400 shrink-0" />
                      <select
                        value={selectedArtisans[req.id] ?? ''}
                        onChange={(e) => setSelectedArtisans((p) => ({ ...p, [req.id]: e.target.value }))}
                        aria-label={`Artisan pour ${req.unique_code}`}
                        className="rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-800 outline-none focus:border-[#1f3d87]"
                      >
                        <option value="">Non assigné</option>
                        {artisans.map((a) => (
                          <option key={a.id} value={String(a.id)}>
                            {a.prenom} {a.nom} ({a.commune || a.telephone})
                          </option>
                        ))}
                      </select>
                    </div>

                    <select
                      value={selectedStatuses[req.id] ?? norm}
                      onChange={(e) => setSelectedStatuses((p) => ({ ...p, [req.id]: e.target.value }))}
                      aria-label={`Statut pour ${req.unique_code}`}
                      className="rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-800 outline-none focus:border-[#1f3d87]"
                    >
                      <option value="pending">En attente</option>
                      <option value="in_progress">En cours</option>
                      <option value="completed">Terminée</option>
                      <option value="cancelled">Annulée</option>
                    </select>

                    <button
                      type="button"
                      disabled={busyId === req.id}
                      onClick={() => handleSave(req)}
                      className="rounded-xl bg-[#1f3d87] px-4 py-2 text-xs font-bold text-white hover:bg-[#17316e] disabled:opacity-60"
                    >
                      {busyId === req.id ? 'Enregistrement...' : 'Enregistrer'}
                    </button>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
