'use client'

import Link from 'next/link'
import {
  ClipboardList, Clock, CheckCircle, Star, MapPin,
  ArrowRight, Plus, AlertCircle, Zap,
} from 'lucide-react'

const stats = [
  { label: 'Demandes totales', value: '4', icon: ClipboardList, color: '#1f3d87', bg: '#1f3d87' },
  { label: 'En cours', value: '1', icon: Clock, color: '#f97316', bg: '#f97316' },
  { label: 'Terminées', value: '3', icon: CheckCircle, color: '#10b981', bg: '#10b981' },
  { label: 'Note moyenne', value: '4.8', icon: Star, color: '#f59e0b', bg: '#f59e0b' },
]

const recentDemandes = [
  {
    id: 'MM-2024-001',
    service: 'Electricité',
    travaux: 'Installation Prise, Installation Disjoncteur',
    statut: 'En cours',
    statutColor: '#f97316',
    date: '20 Jan 2025',
    commune: 'Gombe',
    artisan: 'Patient MWAMBA',
    artisanNote: 4.9,
  },
  {
    id: 'MM-2024-002',
    service: 'Plomberie',
    travaux: 'Fuite eau, Robinetterie',
    statut: 'Terminé',
    statutColor: '#10b981',
    date: '10 Jan 2025',
    commune: 'Kinshasa',
    artisan: 'Gervais BOLA',
    artisanNote: 4.7,
  },
  {
    id: 'MM-2024-003',
    service: 'Peinture',
    travaux: 'Peinture intérieure',
    statut: 'Terminé',
    statutColor: '#10b981',
    date: '02 Jan 2025',
    commune: 'Lemba',
    artisan: 'Felix NGOMA',
    artisanNote: 4.8,
  },
]

export default function DashboardUserPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
            Bonjour, Jean
          </h1>
          <p className="text-gray-500 text-sm mt-1">Bienvenue sur votre espace MOSALA MABOKO</p>
        </div>
        <Link
          href="/reservation"
          className="flex items-center gap-2 px-5 py-2.5 bg-[#1f3d87] text-white text-sm font-semibold rounded-xl hover:bg-[#152c63] transition-colors"
        >
          <Plus size={16} />
          Nouvelle demande
        </Link>
      </div>

      {/* Pending reservation banner */}
      <div className="bg-[#f97316]/10 border border-[#f97316]/30 rounded-2xl p-4 flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-[#f97316]/20 flex items-center justify-center shrink-0">
          <AlertCircle size={20} className="text-[#f97316]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 text-sm">Demande en attente de validation</p>
          <p className="text-gray-500 text-xs mt-0.5">
            Votre demande <strong>#MM-2024-001</strong> est en attente. Un artisan vous contactera sous 2h.
          </p>
        </div>
        <Link href="/dashboard/user/demandes" className="shrink-0 text-[#f97316] text-xs font-semibold hover:underline">
          Voir
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: `${stat.bg}15` }}
              >
                <Icon size={20} style={{ color: stat.color }} />
              </div>
              <p className="text-2xl font-black text-gray-900">{stat.value}</p>
              <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Recent demandes */}
      <div className="bg-white rounded-2xl border border-gray-100">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Mes dernières demandes</h2>
          <Link href="/dashboard/user/demandes" className="text-[#1f3d87] text-sm font-medium hover:underline flex items-center gap-1">
            Voir tout <ArrowRight size={14} />
          </Link>
        </div>
        <div className="divide-y divide-gray-50">
          {recentDemandes.map((d) => (
            <div key={d.id} className="px-6 py-4 flex items-start gap-4 hover:bg-gray-50/50 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-semibold text-sm text-gray-900">{d.service}</span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: `${d.statutColor}15`, color: d.statutColor }}
                  >
                    {d.statut}
                  </span>
                </div>
                <p className="text-gray-500 text-xs truncate">{d.travaux}</p>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <MapPin size={11} />
                    {d.commune}
                  </span>
                  <span>{d.date}</span>
                  <span className="text-gray-600 font-medium">{d.artisan}</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs text-gray-400">{d.id}</p>
                <div className="flex items-center gap-1 mt-1 justify-end">
                  <Star size={11} className="text-[#f59e0b] fill-[#f59e0b]" />
                  <span className="text-xs font-semibold text-gray-700">{d.artisanNote}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/dashboard/user/artisans"
          className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-[#1f3d87]/30 hover:shadow-sm transition-all flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-[#1f3d87]/10 flex items-center justify-center">
            <MapPin size={22} className="text-[#1f3d87]" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">Artisans proches</p>
            <p className="text-gray-500 text-xs mt-0.5">Activez la localisation pour voir les techniciens disponibles près de chez vous</p>
          </div>
          <ArrowRight size={16} className="text-gray-400 ml-auto shrink-0" />
        </Link>
        <Link
          href="/urgence"
          className="bg-[#f97316]/5 border border-[#f97316]/20 rounded-2xl p-5 hover:border-[#f97316]/40 hover:shadow-sm transition-all flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-[#f97316]/15 flex items-center justify-center">
            <Zap size={22} className="text-[#f97316]" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">Intervention urgente</p>
            <p className="text-gray-500 text-xs mt-0.5">Un technicien disponible dans les 30 minutes</p>
          </div>
          <ArrowRight size={16} className="text-gray-400 ml-auto shrink-0" />
        </Link>
      </div>
    </div>
  )
}
