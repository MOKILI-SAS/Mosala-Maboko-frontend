'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ClipboardList, Clock, CheckCircle, MapPin,
  ArrowRight, Plus, MessageSquare, Search,
} from 'lucide-react'
import {
  apiRequest,
  getStoredProfile,
  trackGuestRequest,
  type UserProfileDto,
} from '@/lib/api'
import { CANONICAL_STATUS_META, normalizeMissionStatus } from '@/lib/taxonomy'

interface UserRequestItem {
  id: number
  unique_code: string
  status: string
  created_at: string
  location_commune: string
  location_quartier: string
  latitude?: number | null
  longitude?: number | null
  artisan_nom?: string | null
  artisan_prenom?: string | null
  category_name?: string | null
  sub_services_names?: string | null
}

export default function DashboardUserPage() {
  const [profile, setProfile] = useState<UserProfileDto | null>(null)
  const [requests, setRequests] = useState<UserRequestItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [trackCode, setTrackCode] = useState('')
  const [trackPhone, setTrackPhone] = useState('')
  const [tracked, setTracked] = useState<Awaited<ReturnType<typeof trackGuestRequest>>['request'] | null>(null)
  const [trackError, setTrackError] = useState('')
  const [tracking, setTracking] = useState(false)

  useEffect(() => {
    setProfile(getStoredProfile<UserProfileDto>('user'))
    apiRequest<{ requests?: UserRequestItem[]; status?: string }>('/api/v2/requests', {
      role: 'user',
      query: { page: 1, limit: 10 },
    })
      .then((res) => {
        setRequests(Array.isArray(res.requests) ? res.requests : [])
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Impossible de charger vos demandes.')
      })
      .finally(() => setLoading(false))
  }, [])

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault()
    setTrackError('')
    setTracked(null)
    if (!trackCode.trim() || !trackPhone.trim()) {
      setTrackError('Renseignez le code MOS-... et votre numéro.')
      return
    }
    setTracking(true)
    try {
      const res = await trackGuestRequest(trackCode, trackPhone)
      setTracked(res.request)
    } catch (err) {
      setTrackError(err instanceof Error ? err.message : 'Demande introuvable.')
    } finally {
      setTracking(false)
    }
  }

  const total = requests.length
  const pendingCount = requests.filter((r) => normalizeMissionStatus(r.status) === 'pending').length
  const activeCount = requests.filter((r) => normalizeMissionStatus(r.status) === 'in_progress').length
  const doneCount = requests.filter((r) => normalizeMissionStatus(r.status) === 'completed').length

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
            Bonjour{profile?.prenom ? `, ${profile.prenom}` : ''}
          </h1>
          <p className="text-gray-500 text-sm mt-1">Suivez vos demandes et échanges sur MOSALA MABOKO</p>
        </div>
        <Link
          href="/reservation"
          className="flex items-center gap-2 px-5 py-2.5 bg-[#1f3d87] text-white text-sm font-semibold rounded-xl hover:bg-[#152c63] transition-colors"
        >
          <Plus size={16} />
          Nouvelle demande
        </Link>
      </div>

      {/* Real Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Demandes récentes', value: total, icon: ClipboardList, color: '#1f3d87' },
          { label: 'En attente', value: pendingCount, icon: Clock, color: '#f97316' },
          { label: 'En cours', value: activeCount, icon: ArrowRight, color: '#0891b2' },
          { label: 'Terminées', value: doneCount, icon: CheckCircle, color: '#10b981' },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${stat.color}15` }}>
                <Icon size={20} style={{ color: stat.color }} />
              </div>
              <p className="text-2xl font-black text-gray-900">{loading ? '…' : stat.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {error && (
        <div role="alert" className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800">
          {error}
        </div>
      )}

      {/* Demandes récentes */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Mes demandes récentes</h2>
          <Link href="/dashboard/user/demandes" className="text-sm text-[#1f3d87] font-semibold hover:underline">
            Voir tout
          </Link>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-gray-500">Chargement de vos demandes...</div>
        ) : requests.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-gray-700">Aucune demande associée à ce compte pour le moment.</p>
            <p className="text-xs text-gray-500">Créez une demande ou retrouvez une demande envoyée en mode invité ci-dessous.</p>
            <Link
              href="/reservation"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f97316] text-white text-xs font-bold hover:bg-[#ea6600]"
            >
              Demander un service
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {requests.slice(0, 5).map((r) => {
              const st = normalizeMissionStatus(r.status)
              const meta = CANONICAL_STATUS_META[st] || { label: r.status, color: '#4b5563' }
              const artisanName = (r.artisan_prenom || r.artisan_nom)
                ? `${r.artisan_prenom || ''} ${r.artisan_nom || ''}`.trim()
                : 'En attente d’affectation'
              return (
                <div key={r.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-[#1f3d87]">{r.unique_code}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100" style={{ color: meta.color }}>
                        {meta.label}
                      </span>
                    </div>
                    <p className="font-bold text-sm text-gray-900">
                      {r.category_name || 'Service Mosala'}{r.sub_services_names ? ` · ${r.sub_services_names}` : ''}
                    </p>
                    <p className="text-xs text-gray-500 flex items-center gap-1.5 flex-wrap">
                      <MapPin size={12} className="text-[#f97316]" />
                      {r.location_commune} — {r.location_quartier} · Technicien : {artisanName}
                      {r.latitude != null && r.longitude != null && (
                        <a
                          href={`https://www.openstreetmap.org/?mlat=${r.latitude}&mlon=${r.longitude}#map=16/${r.latitude}/${r.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1f3d87] font-semibold hover:underline ml-1"
                        >
                          (Carte GPS)
                        </a>
                      )}
                    </p>
                  </div>
                  <Link
                    href="/dashboard/user/messages"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 shrink-0"
                  >
                    <MessageSquare size={14} />
                    Messages
                  </Link>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Retrouver une demande invité */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Search size={18} className="text-[#1f3d87]" />
          <h2 className="font-bold text-gray-900 text-base">Suivre une demande par code (mode invité)</h2>
        </div>
        <form onSubmit={handleTrack} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={trackCode}
            onChange={(e) => setTrackCode(e.target.value)}
            placeholder="Code (ex : MOS-20261216-ABCD)"
            className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87]"
          />
          <input
            type="tel"
            value={trackPhone}
            onChange={(e) => setTrackPhone(e.target.value)}
            placeholder="Téléphone utilisé (+243...)"
            className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87]"
          />
          <button
            type="submit"
            disabled={tracking}
            className="px-5 py-2.5 rounded-xl bg-[#0f1f4a] text-white text-sm font-semibold hover:bg-[#1f3d87] disabled:opacity-60"
          >
            {tracking ? 'Recherche...' : 'Vérifier le statut'}
          </button>
        </form>
        {trackError && <p className="text-xs font-semibold text-red-600">{trackError}</p>}
        {tracked && (
          <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 text-sm space-y-1">
            <div className="font-bold text-[#0f1f4a]">{tracked.unique_code} — {tracked.category_name}</div>
            <div className="text-xs text-gray-700">
              Statut : <strong>{(CANONICAL_STATUS_META[normalizeMissionStatus(tracked.status)] || { label: tracked.status }).label}</strong> · {tracked.location_commune} ({tracked.location_quartier}) · Technicien : {tracked.artisan_name}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
