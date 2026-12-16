'use client'

import { useEffect, useState } from 'react'
import { TrendingUp, Award, CheckCircle, CreditCard } from 'lucide-react'
import { apiRequest, fetchMyPayments, initiateFreshPay, type PaymentTransactionDto } from '@/lib/api'

export default function ArtisanGainsPage() {
  const [stats, setStats] = useState<{ total_missions?: number; completed?: number; points?: number; avg_rating?: number }>({})
  const [payments, setPayments] = useState<PaymentTransactionDto[]>([])
  const [rate, setRate] = useState(2850)
  const [amount, setAmount] = useState('15')
  const [currency, setCurrency] = useState<'USD' | 'CDF'>('USD')
  const [method, setMethod] = useState<'mpesa' | 'airtel' | 'orange' | 'afrimoney'>('mpesa')
  const [phone, setPhone] = useState('')
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    Promise.all([
      apiRequest<{ stats?: { total_missions?: number; completed?: number; points?: number; avg_rating?: number } }>('/api/v3/stats', { role: 'artisan' }),
      fetchMyPayments('artisan'),
    ])
      .then(([sRes, pRes]) => {
        setStats(sRes.stats || (sRes as typeof stats))
        setPayments(Array.isArray(pRes.transactions) ? pRes.transactions : [])
        if (pRes.usd_to_cdf_rate) setRate(Number(pRes.usd_to_cdf_rate))
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Chargement impossible.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const handleBadgePay = async (e: React.FormEvent) => {
    e.preventDefault()
    setMsg('')
    setError('')
    try {
      const res = await initiateFreshPay('artisan', {
        amount_usd: Math.max(0.5, Number(amount) || 15),
        currency,
        method,
        customer_number: phone.trim(),
        purpose: 'artisan_badge',
      })
      setMsg(`Paiement FreshPay initié (${res.transaction.reference}) : ${res.transaction.amount_charged} ${res.transaction.currency}.`)
      load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible d’initier le paiement.')
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Points, Revenus &amp; FreshPay
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Rémunération : 70 % reversés au technicien / 30 % plateforme (montant fixé après évaluation du travail)
        </p>
      </div>

      {msg && <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800 font-semibold">{msg}</div>}
      {error && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <Award size={20} className="text-[#f97316] mb-2" />
          <p className="text-2xl font-black text-gray-900">{loading ? '…' : (stats.points ?? 0)}</p>
          <p className="text-xs text-gray-500">Points disponibles</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <CheckCircle size={20} className="text-green-600 mb-2" />
          <p className="text-2xl font-black text-gray-900">{loading ? '…' : (stats.completed ?? 0)}</p>
          <p className="text-xs text-gray-500">Missions terminées</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <TrendingUp size={20} className="text-[#1f3d87] mb-2" />
          <p className="text-2xl font-black text-gray-900">70 %</p>
          <p className="text-xs text-gray-500">Part nette technicien</p>
        </div>
      </div>

      <form onSubmit={handleBadgePay} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 font-bold text-gray-900">
          <CreditCard size={18} className="text-[#f97316]" />
          Régler / renouveler via FreshPay (1 USD = {rate} CDF)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input type="number" min="0.5" step="0.5" value={amount} onChange={(e) => setAmount(e.target.value)} className="px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" placeholder="USD" />
          <select value={currency} onChange={(e) => setCurrency(e.target.value as 'USD' | 'CDF')} className="px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm bg-white">
            <option value="USD">USD</option>
            <option value="CDF">CDF</option>
          </select>
          <select value={method} onChange={(e) => setMethod(e.target.value as 'mpesa' | 'airtel' | 'orange' | 'afrimoney')} className="px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm bg-white">
            <option value="mpesa">M-Pesa</option>
            <option value="airtel">Airtel Money</option>
            <option value="orange">Orange Money</option>
            <option value="afrimoney">Afrimoney</option>
          </select>
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="N° Mobile Money" className="px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" />
        </div>
        <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#f97316] text-white text-sm font-bold hover:bg-[#ea6600]">
          Initier le paiement FreshPay
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 font-bold text-gray-900">Mes paiements ({payments.length})</div>
        {payments.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-500">Aucun paiement enregistré pour le moment.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {payments.map((p) => (
              <div key={p.id} className="p-4 flex justify-between items-center text-sm">
                <div>
                  <span className="font-mono text-xs font-bold text-[#1f3d87]">{p.reference}</span>
                  <div className="font-semibold">{p.amount_charged} {p.currency} · {String(p.method).toUpperCase()}</div>
                </div>
                <span className="text-xs font-bold">{p.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
