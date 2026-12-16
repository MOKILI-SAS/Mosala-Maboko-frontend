'use client'

import { useEffect, useState } from 'react'
import { DollarSign, TrendingUp, Percent, Activity } from 'lucide-react'
import { fetchAdminPayments, type PaymentTransactionDto } from '@/lib/api'

export default function AdminFinancesPage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [transactions, setTransactions] = useState<PaymentTransactionDto[]>([])
  const [summary, setSummary] = useState({
    total_count: 0,
    successful_count: 0,
    pending_count: 0,
    failed_count: 0,
    total_usd_successful: 0,
    artisan_share_percent: 70,
    platform_commission_percent: 30,
    total_artisan_payout_usd: 0,
    total_platform_commission_usd: 0,
    usd_to_cdf_rate: 2850,
  })

  useEffect(() => {
    fetchAdminPayments()
      .then((res) => {
        if (res.summary) setSummary((s) => ({ ...s, ...res.summary }))
        setTransactions(Array.isArray(res.transactions) ? res.transactions : [])
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Impossible de charger les finances FreshPay.')
      })
      .finally(() => setLoading(false))
  }, [])

  const artisanPct = summary.artisan_share_percent ?? 70
  const platformPct = summary.platform_commission_percent ?? 30

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
          Finances &amp; Répartition 70 / 30
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Suivi FreshPay (USD / CDF · Taux : 1 USD = {summary.usd_to_cdf_rate} CDF · Part technicien {artisanPct}% / Plateforme {platformPct}%)
        </p>
      </div>

      {error && (
        <div role="alert" className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Volume validé (USD)', value: `${Number(summary.total_usd_successful || 0).toFixed(2)} $`, icon: DollarSign },
          { label: `Part Technicien (${artisanPct}%)`, value: `${Number(summary.total_artisan_payout_usd || 0).toFixed(2)} $`, icon: TrendingUp },
          { label: `Commission Mosala (${platformPct}%)`, value: `${Number(summary.total_platform_commission_usd || 0).toFixed(2)} $`, icon: Percent },
          { label: 'Transactions réussies / total', value: `${summary.successful_count} / ${summary.total_count}`, icon: Activity },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <kpi.icon size={20} className="text-[#1f3d87] mb-3" />
            <p className="text-2xl font-black text-gray-900">{loading ? '…' : kpi.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Transactions FreshPay</h2>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-gray-500">Chargement...</div>
        ) : transactions.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500">Aucune transaction enregistrée pour le moment.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Référence</th>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Montant</th>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Technicien ({artisanPct}%)</th>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Plateforme ({platformPct}%)</th>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Opérateur</th>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Statut</th>
                  <th className="text-left px-6 py-3 text-gray-500 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {transactions.map((t) => {
                  const usd = Number(t.amount_usd || 0)
                  const techUsd = (usd * (artisanPct / 100)).toFixed(2)
                  const platUsd = (usd * (platformPct / 100)).toFixed(2)
                  return (
                    <tr key={t.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-mono text-xs font-bold text-[#1f3d87]">{t.reference}</td>
                      <td className="px-6 py-4 font-semibold text-gray-900">{t.amount_charged} {t.currency}</td>
                      <td className="px-6 py-4 text-green-700 font-semibold">{techUsd} $</td>
                      <td className="px-6 py-4 text-[#1f3d87] font-semibold">{platUsd} $</td>
                      <td className="px-6 py-4 uppercase text-xs font-bold text-gray-600">{t.method}</td>
                      <td className="px-6 py-4 text-xs font-semibold">{t.status}</td>
                      <td className="px-6 py-4 text-xs text-gray-500">{t.created_at}</td>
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
