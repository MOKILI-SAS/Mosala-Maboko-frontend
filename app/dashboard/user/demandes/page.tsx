'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { MapPin, Search, Plus, CreditCard } from 'lucide-react'
import { apiRequest, initiateFreshPay, fetchPaymentQuote } from '@/lib/api'
import { CANONICAL_STATUS_META, normalizeMissionStatus } from '@/lib/taxonomy'

interface UserRequestRow {
  id: number
  unique_code: string
  status: string
  created_at: string
  location_commune: string
  location_quartier: string
  location_avenue?: string | null
  latitude?: number | null
  longitude?: number | null
  artisan_nom?: string | null
  artisan_prenom?: string | null
  category_name?: string | null
  sub_services_names?: string | null
}

const FILTERS = [
  { id: '', label: 'Toutes' },
  { id: 'pending', label: 'En attente' },
  { id: 'in_progress', label: 'En cours' },
  { id: 'completed', label: 'Terminées' },
  { id: 'cancelled', label: 'Annulées' },
]

export default function UserDemandesPage() {
  const [requests, setRequests] = useState<UserRequestRow[]>([])
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [payOpenId, setPayOpenId] = useState<number | null>(null)
  const [payAmount, setPayAmount] = useState('10')
  const [payCurrency, setPayCurrency] = useState<'USD' | 'CDF'>('USD')
  const [payMethod, setPayMethod] = useState<'mpesa' | 'airtel' | 'orange' | 'afrimoney'>('mpesa')
  const [payPhone, setPayPhone] = useState('')
  const [rate, setRate] = useState(2850)
  const [payMsg, setPayMsg] = useState('')
  const [paying, setPaying] = useState(false)

  const load = () => {
    setLoading(true)
    apiRequest<{ requests?: UserRequestRow[] }>('/api/v2/requests', {
      role: 'user',
      query: { page: 1, limit: 50, status: statusFilter || undefined, search: search.trim() || undefined },
    })
      .then((res) => {
        setRequests(Array.isArray(res.requests) ? res.requests : [])
        setError('')
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Impossible de charger vos demandes.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
    fetchPaymentQuote(10).then((q) => { if (q.usd_to_cdf_rate) setRate(Number(q.usd_to_cdf_rate)) }).catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter])

  const handlePaySubmit = async (e: React.FormEvent, requestId: number) => {
    e.preventDefault()
    setPayMsg('')
    setPaying(true)
    try {
      const res = await initiateFreshPay('user', {
        amount_usd: Math.max(0.5, Number(payAmount) || 10),
        currency: payCurrency,
        method: payMethod,
        customer_number: payPhone.trim(),
        purpose: 'service_payment',
        purpose_ref_id: requestId,
      })
      setPayMsg(`Demande FreshPay envoyée (${res.transaction.reference}) : ${res.transaction.amount_charged} ${res.transaction.currency}. Validez sur votre téléphone.`)
      setPayOpenId(null)
    } catch (err) {
      setPayMsg(err instanceof Error ? err.message : 'Erreur paiement FreshPay.')
    } finally {
      setPaying(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
            Mes demandes
          </h1>
          <p className="text-gray-500 text-sm mt-1">Historique complet, localisation GPS et paiement FreshPay après évaluation</p>
        </div>
        <Link href="/reservation" className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1f3d87] text-white text-sm font-semibold rounded-xl hover:bg-[#152c63]">
          <Plus size={16} />
          Nouvelle demande
        </Link>
      </div>

      {/* Filters & search */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.id || 'all'}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                statusFilter === f.id ? 'bg-[#1f3d87] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); load() }}
          className="flex gap-2"
        >
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Code MOS-..., artisan..."
              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-xs bg-white outline-none focus:border-[#1f3d87]"
            />
          </div>
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#0f1f4a] text-white text-xs font-bold">
            Chercher
          </button>
        </form>
      </div>

      {error && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>}
      {payMsg && <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-[#0f1f4a] font-semibold">{payMsg}</div>}

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">Chargement...</div>
      ) : requests.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-gray-700">Aucune demande trouvée.</p>
          <Link href="/reservation" className="inline-flex px-5 py-2.5 rounded-xl bg-[#f97316] text-white text-xs font-bold">
            Créer une demande
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((r) => {
            const st = normalizeMissionStatus(r.status)
            const meta = CANONICAL_STATUS_META[st] || { label: r.status, color: '#4b5563', bg: '#f3f4f6' }
            const artisanName = (r.artisan_prenom || r.artisan_nom) ? `${r.artisan_prenom || ''} ${r.artisan_nom || ''}`.trim() : 'Attribution en cours'
            const isPayOpen = payOpenId === r.id
            const converted = payCurrency === 'CDF' ? `${Math.round((Number(payAmount) || 0) * rate).toLocaleString()} CDF` : `${(Number(payAmount) || 0).toFixed(2)} USD`
            return (
              <div key={r.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-[#1f3d87]">{r.unique_code}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold" style={{ color: meta.color, background: meta.bg }}>
                        {meta.label}
                      </span>
                    </div>
                    <h2 className="font-bold text-gray-900 mt-1">{r.category_name || 'Service Mosala'}</h2>
                    {r.sub_services_names && <p className="text-xs text-gray-600 mt-0.5">{r.sub_services_names}</p>}
                  </div>
                  <div className="flex gap-2">
                    <Link href="/dashboard/user/messages" className="px-3.5 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50">
                      Chat
                    </Link>
                    <button
                      type="button"
                      onClick={() => setPayOpenId(isPayOpen ? null : r.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f97316] text-white text-xs font-bold hover:bg-[#ea6600]"
                    >
                      <CreditCard size={13} />
                      Payer FreshPay
                    </button>
                  </div>
                </div>

                <div className="text-xs text-gray-500 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} className="text-[#f97316]" />
                    {r.location_commune} — {r.location_quartier}{r.location_avenue ? `, ${r.location_avenue}` : ''}
                  </span>
                  {r.latitude != null && r.longitude != null && (
                    <a
                      href={`https://www.openstreetmap.org/?mlat=${r.latitude}&mlon=${r.longitude}#map=16/${r.latitude}/${r.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1f3d87] font-semibold hover:underline"
                    >
                      Carte OSM ↗
                    </a>
                  )}
                  <span>· Technicien : {artisanName}</span>
                </div>

                {isPayOpen && (
                  <form onSubmit={(e) => handlePaySubmit(e, r.id)} className="pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-end">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">Montant USD</label>
                      <input type="number" min="0.5" step="0.5" value={payAmount} onChange={(e) => setPayAmount(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">Devise ({converted})</label>
                      <select value={payCurrency} onChange={(e) => setPayCurrency(e.target.value as 'USD' | 'CDF')} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white">
                        <option value="USD">USD</option>
                        <option value="CDF">CDF (1$={rate} FC)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">Opérateur</label>
                      <select value={payMethod} onChange={(e) => setPayMethod(e.target.value as 'mpesa' | 'airtel' | 'orange' | 'afrimoney')} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white">
                        <option value="mpesa">M-Pesa</option>
                        <option value="airtel">Airtel Money</option>
                        <option value="orange">Orange Money</option>
                        <option value="afrimoney">Afrimoney</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">N° Mobile Money</label>
                      <input type="tel" required value={payPhone} onChange={(e) => setPayPhone(e.target.value)} placeholder="0812345678" className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs" />
                    </div>
                    <button type="submit" disabled={paying} className="py-2 px-4 rounded-xl bg-[#1f3d87] text-white text-xs font-bold hover:bg-[#152c63] disabled:opacity-60">
                      {paying ? 'Envoi...' : `Payer ${converted}`}
                    </button>
                  </form>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
