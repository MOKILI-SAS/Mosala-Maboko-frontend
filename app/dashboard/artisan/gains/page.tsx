'use client'

import { TrendingUp, TrendingDown, Wallet, CheckCircle } from 'lucide-react'

const transactions = [
  { id: 'MM-2025-001', service: 'Electricité', client: 'Jean MOSALA', date: '20 Jan', montant: 45000, statut: 'Payé' },
  { id: 'MM-2025-004', service: 'Electricité', client: 'Marie LUNDA', date: '22 Jan', montant: 25000, statut: 'En attente' },
  { id: 'MM-2024-022', service: 'Electricité', client: 'Sandra LELO', date: '15 Jan', montant: 60000, statut: 'Payé' },
  { id: 'MM-2024-018', service: 'Electricité', client: 'Bruno KASAI', date: '10 Jan', montant: 35000, statut: 'Payé' },
  { id: 'MM-2024-015', service: 'Electricité', client: 'Alain MBULA', date: '05 Jan', montant: 55000, statut: 'Payé' },
]

const moisData = [
  { mois: 'Sep', gain: 180000 },
  { mois: 'Oct', gain: 240000 },
  { mois: 'Nov', gain: 195000 },
  { mois: 'Dec', gain: 280000 },
  { mois: 'Jan', gain: 320000 },
]

const maxGain = Math.max(...moisData.map((m) => m.gain))

export default function GainsPage() {
  const totalPaye = transactions.filter((t) => t.statut === 'Payé').reduce((sum, t) => sum + t.montant, 0)
  const totalAttente = transactions.filter((t) => t.statut === 'En attente').reduce((sum, t) => sum + t.montant, 0)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Mes gains
        </h1>
        <p className="text-gray-500 text-sm mt-1">Suivi de vos revenus</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#1f3d87] rounded-2xl p-5 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Wallet size={18} />
            <span className="text-white/70 text-sm">Gains ce mois</span>
          </div>
          <p className="text-3xl font-black">320 000</p>
          <p className="text-white/60 text-xs mt-1">CDF</p>
          <div className="flex items-center gap-1 mt-2 text-green-300 text-xs">
            <TrendingUp size={13} />
            +14% vs mois dernier
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-3 text-gray-500">
            <CheckCircle size={18} className="text-green-500" />
            <span className="text-sm">Payé</span>
          </div>
          <p className="text-3xl font-black text-gray-900">{(totalPaye / 1000).toFixed(0)} 000</p>
          <p className="text-gray-400 text-xs mt-1">CDF reçus</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-3 text-gray-500">
            <TrendingDown size={18} className="text-[#f97316]" />
            <span className="text-sm">En attente</span>
          </div>
          <p className="text-3xl font-black text-gray-900">{totalAttente.toLocaleString()}</p>
          <p className="text-gray-400 text-xs mt-1">CDF à recevoir</p>
        </div>
      </div>

      {/* Bar chart */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-bold text-gray-900 mb-6">Evolution des gains (5 derniers mois)</h2>
        <div className="flex items-end gap-4 h-40">
          {moisData.map((m) => (
            <div key={m.mois} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-[10px] text-gray-500">{(m.gain / 1000).toFixed(0)}k</span>
              <div
                className="w-full rounded-t-lg transition-all"
                style={{
                  height: `${(m.gain / maxGain) * 100}%`,
                  background: m.mois === 'Jan' ? '#1f3d87' : '#1f3d8730',
                  minHeight: 8,
                }}
              />
              <span className="text-xs font-semibold text-gray-600">{m.mois}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-2xl border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Historique des paiements</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {transactions.map((t) => (
            <div key={t.id} className="px-6 py-4 flex items-center gap-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: t.statut === 'Payé' ? '#10b98115' : '#f9731615' }}>
                {t.statut === 'Payé'
                  ? <CheckCircle size={16} className="text-green-600" />
                  : <TrendingDown size={16} className="text-[#f97316]" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-gray-900">{t.service} — {t.client}</p>
                <p className="text-xs text-gray-400">{t.id} · {t.date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900 text-sm">+{t.montant.toLocaleString()} CDF</p>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    background: t.statut === 'Payé' ? '#10b98115' : '#f9731615',
                    color: t.statut === 'Payé' ? '#10b981' : '#f97316',
                  }}
                >
                  {t.statut}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
