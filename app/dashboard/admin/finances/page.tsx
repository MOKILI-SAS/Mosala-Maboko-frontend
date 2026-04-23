'use client'

import { DollarSign, TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react'

const transactions = [
  { id: 'T-501', mission: 'M-1040', service: 'Peinture', client: 'Paul Nzila', artisan: 'Bernard Kasa', montant: 120, commission: 12, net: 108, date: '22/04/2026', mode: 'M-PESA' },
  { id: 'T-500', mission: 'M-1038', service: 'Menuiserie', client: 'David Banza', artisan: 'Jules Mpemba', montant: 95, commission: 9.5, net: 85.5, date: '21/04/2026', mode: 'Cash' },
  { id: 'T-499', mission: 'M-1035', service: 'Electricite', client: 'Jean Mukendi', artisan: 'Patrick Lelo', montant: 75, commission: 7.5, net: 67.5, date: '20/04/2026', mode: 'Airtel Money' },
  { id: 'T-498', mission: 'M-1033', service: 'Plomberie', client: 'Marie Kabila', artisan: 'Michel Kasongo', montant: 60, commission: 6, net: 54, date: '19/04/2026', mode: 'M-PESA' },
  { id: 'T-497', mission: 'M-1030', service: 'Carrelage', client: 'Alice Mbuyi', artisan: 'Roger Tshimb', montant: 200, commission: 20, net: 180, date: '18/04/2026', mode: 'Cash' },
]

const moisData = [
  { mois: 'Jan', revenus: 2400 }, { mois: 'Fev', revenus: 3100 }, { mois: 'Mar', revenus: 2800 },
  { mois: 'Avr', revenus: 4820 },
]
const maxRevenu = Math.max(...moisData.map(m => m.revenus))

export default function AdminFinancesPage() {
  const totalCommissions = transactions.reduce((sum, t) => sum + t.commission, 0)
  const totalMontant = transactions.reduce((sum, t) => sum + t.montant, 0)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
          Finances
        </h1>
        <p className="text-gray-500 text-sm mt-1">Suivi des revenus et commissions</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Revenus ce mois', value: '4 820 $', icon: DollarSign, trend: '+18%', up: true },
          { label: 'Commissions (10%)', value: '482 $', icon: TrendingUp, trend: '+18%', up: true },
          { label: 'Missions payees', value: '38', icon: ArrowUpRight, trend: '+5 vs mois dernier', up: true },
          { label: 'Taux annulation', value: '4.2%', icon: TrendingDown, trend: '-1.1% vs mois dernier', up: false },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <kpi.icon size={20} className="text-[#1f3d87]" />
              <span className={`text-xs font-semibold ${kpi.up ? 'text-green-600' : 'text-red-500'}`}>{kpi.trend}</span>
            </div>
            <p className="text-2xl font-black text-gray-900">{kpi.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Graphique simplifie */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h2 className="font-bold text-gray-900 mb-6">Evolution des revenus (2026)</h2>
        <div className="flex items-end gap-4 h-40">
          {moisData.map((m) => (
            <div key={m.mois} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs text-gray-500 font-medium">{m.revenus} $</span>
              <div
                className="w-full rounded-t-lg bg-[#1f3d87] transition-all"
                style={{ height: `${(m.revenus / maxRevenu) * 100}%` }}
              />
              <span className="text-xs text-gray-400">{m.mois}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Dernieres transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">ID</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Service</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Client</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Artisan</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Montant</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Commission</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Mode paiement</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">{t.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{t.service}</td>
                  <td className="px-6 py-4 text-gray-700">{t.client}</td>
                  <td className="px-6 py-4 text-gray-700">{t.artisan}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">{t.montant} $</td>
                  <td className="px-6 py-4 font-semibold text-green-600">{t.commission} $</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">{t.mode}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
