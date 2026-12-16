'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Users, Wrench, ClipboardList, AlertTriangle,
  ArrowRight, MapPin, Megaphone, DollarSign,
} from 'lucide-react'
import { apiRequest } from '@/lib/api'
import { CANONICAL_STATUS_META, normalizeMissionStatus } from '@/lib/taxonomy'

interface AdminOverviewDto {
  artisans?: { total?: number; active?: number; pending_validation?: number }
  applications_pending?: number
  service_requests?: { total?: number; pending?: number; in_progress?: number; completed?: number }
  emergencies_new?: number
  contacts_unread?: number
  users_active?: number
}

interface AdminRequestRow {
  id: number
  unique_code: string
  main_contact_name: string
  main_contact_phone: string
  location_commune: string
  location_quartier: string
  latitude?: number | null
  longitude?: number | null
  status: string
  created_at: string
}

export default function AdminOverviewPage() {
  const [overview, setOverview] = useState<AdminOverviewDto>({})
  const [missions, setMissions] = useState<AdminRequestRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([
      apiRequest<AdminOverviewDto>('/api/v16/overview', { role: 'admin' }),
      apiRequest<{ requests?: AdminRequestRow[] }>('/api/v16/service-requests', {
        role: 'admin',
        query: { page: 1, limit: 8 },
      }),
    ])
      .then(([ov, reqs]) => {
        setOverview(ov)
        setMissions(Array.isArray(reqs.requests) ? reqs.requests : [])
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Impossible de charger le backoffice.')
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Vue d&apos;ensemble Backoffice
          </h1>
          <p className="text-gray-500 text-sm mt-1">Supervision temps réel — MOSALA MABOKO</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/admin/publicites"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0f1f4a] text-white text-xs font-semibold hover:bg-[#1f3d87]"
          >
            <Megaphone size={14} />
            Gérer les publicités
          </Link>
          <Link
            href="/dashboard/admin/finances"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f97316] text-white text-xs font-semibold hover:bg-[#ea6600]"
          >
            <DollarSign size={14} />
            Finances 70/30
          </Link>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium">
          {error}
        </div>
      )}

      {/* Alertes réelles */}
      <div className="space-y-2">
        {(overview.applications_pending ?? 0) > 0 && (
          <Link href="/dashboard/admin/artisans" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-yellow-50 text-yellow-800 border border-yellow-200">
            <AlertTriangle size={16} />
            <span className="flex-1">{overview.applications_pending} candidature(s) artisan en attente de validation</span>
            <ArrowRight size={14} />
          </Link>
        )}
        {(overview.emergencies_new ?? 0) > 0 && (
          <Link href="/dashboard/admin/alertes" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-red-50 text-red-800 border border-red-200">
            <AlertTriangle size={16} />
            <span className="flex-1">{overview.emergencies_new} alerte(s) urgence nouvelle(s) à traiter</span>
            <ArrowRight size={14} />
          </Link>
        )}
      </div>

      {/* KPIs réels */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Clients actifs', value: overview.users_active ?? 0, icon: Users, color: 'bg-blue-50 text-blue-600' },
          { label: 'Artisans actifs', value: overview.artisans?.active ?? 0, icon: Wrench, color: 'bg-orange-50 text-orange-600' },
          { label: 'Demandes totales', value: overview.service_requests?.total ?? 0, icon: ClipboardList, color: 'bg-green-50 text-green-600' },
          { label: 'Messages contact non lus', value: overview.contacts_unread ?? 0, icon: AlertTriangle, color: 'bg-purple-50 text-purple-600' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <p className="text-2xl font-black text-gray-900">{loading ? '…' : stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Demandes récentes */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Dernières demandes reçues</h2>
          <Link href="/dashboard/admin/missions" className="text-sm text-[#1f3d87] font-medium hover:underline flex items-center gap-1">
            Tout voir <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-gray-500">Chargement...</div>
        ) : missions.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500">Aucune demande enregistrée pour le moment.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Code</th>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Client</th>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Localisation</th>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Statut</th>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {missions.map((m) => {
                  const st = normalizeMissionStatus(m.status)
                  const meta = CANONICAL_STATUS_META[st] || { label: m.status, color: '#4b5563' }
                  return (
                    <tr key={m.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-mono text-xs font-bold text-[#1f3d87]">{m.unique_code}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {m.main_contact_name}
                        <span className="block text-xs text-gray-400">{m.main_contact_phone}</span>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-600">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={12} className="text-[#f97316]" />
                          {m.location_commune} — {m.location_quartier}
                        </span>
                        {m.latitude != null && m.longitude != null && (
                          <a
                            href={`https://www.openstreetmap.org/?mlat=${m.latitude}&mlon=${m.longitude}#map=16/${m.latitude}/${m.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-[#1f3d87] font-semibold hover:underline"
                          >
                            Voir GPS OSM
                          </a>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100" style={{ color: meta.color }}>
                          {meta.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-500">{m.created_at}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
