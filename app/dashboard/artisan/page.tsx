'use client'

import Link from 'next/link'
import { Briefcase, TrendingUp, Star, CheckCircle, Clock, ArrowRight, MapPin, Phone } from 'lucide-react'

const stats = [
  { label: 'Missions totales', value: '47', icon: Briefcase, color: '#1f3d87' },
  { label: 'Ce mois-ci', value: '8', icon: Clock, color: '#f97316' },
  { label: 'Gains du mois', value: '320 000', suffix: 'CDF', icon: TrendingUp, color: '#10b981' },
  { label: 'Note moyenne', value: '4.9', icon: Star, color: '#f59e0b' },
]

const missionsEnCours = [
  {
    id: 'MM-2025-001',
    client: 'Jean MOSALA',
    telephone: '+243 812 345 678',
    service: 'Electricité',
    travaux: ['Installation Prise', 'Disjoncteur'],
    commune: 'Gombe', quartier: 'Socimat',
    date: '20 Jan 2025', heure: '09h00',
    statut: 'Confirmé',
  },
]

const missionsEnAttente = [
  {
    id: 'MM-2025-004',
    client: 'Marie LUNDA',
    telephone: '+243 812 111 222',
    service: 'Electricité',
    travaux: ['Dépannage électrique'],
    commune: 'Kalamu', quartier: 'Victoire',
    date: '22 Jan 2025', heure: '10h00',
    distance: '3.2 km',
  },
  {
    id: 'MM-2025-005',
    client: 'Paul MBAYA',
    telephone: '+243 812 333 444',
    service: 'Electricité',
    travaux: ['Installation Réglette', 'Brasseur air'],
    commune: 'Lingwala', quartier: 'Centre',
    date: '23 Jan 2025', heure: '14h00',
    distance: '4.8 km',
  },
]

export default function ArtisanDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
            Bonjour, Patient
          </h1>
          <p className="text-gray-500 text-sm mt-1">Voici l&apos;état de votre activité</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${stat.color}15` }}>
                <Icon size={20} style={{ color: stat.color }} />
              </div>
              <p className="text-2xl font-black text-gray-900">
                {stat.value}
                {stat.suffix && <span className="text-base font-semibold text-gray-500 ml-1">{stat.suffix}</span>}
              </p>
              <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Mission en cours */}
      {missionsEnCours.length > 0 && (
        <div>
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f97316] animate-pulse" />
            Mission en cours
          </h2>
          {missionsEnCours.map((m) => (
            <div key={m.id} className="bg-[#1f3d87] rounded-2xl p-5 text-white">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs bg-[#f97316] px-2 py-0.5 rounded-full font-bold">{m.statut}</span>
                    <span className="text-xs text-white/60">{m.id}</span>
                  </div>
                  <p className="font-bold text-lg">{m.service}</p>
                  <p className="text-white/70 text-sm">{m.travaux.join(', ')}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-sm">{m.date}</p>
                  <p className="text-white/70 text-xs">{m.heure}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-1.5 text-white/80 text-sm">
                  <MapPin size={14} />
                  {m.quartier}, {m.commune}
                </div>
                <div className="flex gap-2 ml-auto">
                  <a
                    href={`tel:${m.telephone}`}
                    className="flex items-center gap-1.5 px-3 py-2 bg-white/20 rounded-xl text-sm font-semibold hover:bg-white/30 transition-colors"
                  >
                    <Phone size={14} />
                    Appeler {m.client.split(' ')[0]}
                  </a>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 px-3 py-2 bg-[#f97316] rounded-xl text-sm font-semibold hover:bg-[#ea6600] transition-colors"
                  >
                    <CheckCircle size={14} />
                    Terminer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Missions en attente */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900">
            Nouvelles demandes ({missionsEnAttente.length})
          </h2>
          <Link href="/dashboard/artisan/missions" className="text-[#1f3d87] text-sm font-medium hover:underline flex items-center gap-1">
            Voir tout <ArrowRight size={14} />
          </Link>
        </div>
        <div className="space-y-3">
          {missionsEnAttente.map((m) => (
            <div key={m.id} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-bold text-gray-900 text-sm">{m.service}</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">
                      Nouvelle
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs mb-2">{m.travaux.join(', ')}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><MapPin size={11} />{m.quartier}, {m.commune} · {m.distance}</span>
                    <span>{m.date} à {m.heure}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    type="button"
                    className="px-4 py-2 bg-[#1f3d87] text-white text-xs font-semibold rounded-xl hover:bg-[#152c63] transition-colors"
                  >
                    Accepter
                  </button>
                  <button
                    type="button"
                    className="px-4 py-2 border border-red-200 text-red-500 text-xs font-semibold rounded-xl hover:bg-red-50 transition-colors"
                  >
                    Refuser
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
