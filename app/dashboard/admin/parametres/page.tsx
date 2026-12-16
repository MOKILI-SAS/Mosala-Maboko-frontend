'use client'

import { useCallback, useEffect, useState } from 'react'
import { CheckCircle2, RefreshCw, Save, Sliders } from 'lucide-react'
import { fetchAdminSettings, updateAdminSettings } from '@/lib/api'

type CategoryTariff = {
  id: number
  name: string
  slug: string
  base_price_usd?: number | null
  price_note?: string | null
}

export default function AdminParametresPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')

  const [usdToCdfRate, setUsdToCdfRate] = useState('2850')
  const [freshpayMode, setFreshpayMode] = useState<'sandbox' | 'live'>('sandbox')
  const [badgeFeeUsd, setBadgeFeeUsd] = useState('15')
  const [depositUsd, setDepositUsd] = useState('10')
  const [artisanShare, setArtisanShare] = useState('70')
  const [platformCommission, setPlatformCommission] = useState('30')
  const [categories, setCategories] = useState<CategoryTariff[]>([])

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetchAdminSettings()
      const s = res.settings || {}
      setUsdToCdfRate(String(s.usd_to_cdf_rate?.value || res.usd_to_cdf_rate || 2850))
      setFreshpayMode(s.freshpay_mode?.value === 'live' ? 'live' : 'sandbox')
      setBadgeFeeUsd(String(s.artisan_badge_fee_usd?.value || '15'))
      setDepositUsd(String(s.default_service_deposit_usd?.value || '10'))
      setArtisanShare(String(s.artisan_share_percent?.value || '70'))
      setPlatformCommission(String(s.platform_commission_percent?.value || '30'))
      setCategories(Array.isArray(res.categories) ? res.categories : [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de charger les paramètres plateforme.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setFeedback('')
    try {
      await updateAdminSettings({
        usd_to_cdf_rate: Number(usdToCdfRate),
        freshpay_mode: freshpayMode,
        artisan_badge_fee_usd: Number(badgeFeeUsd),
        default_service_deposit_usd: Number(depositUsd),
        artisan_share_percent: Number(artisanShare),
        platform_commission_percent: Number(platformCommission),
        category_tariffs: categories.map((c) => ({
          id: c.id,
          base_price_usd: c.base_price_usd ?? null,
          price_note: c.price_note || null,
        })),
      })
      setFeedback('Paramètres plateforme et notes tarifaires enregistrés.')
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sauvegarde impossible.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Paramètres Plateforme, Taux &amp; FreshPay
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Configuration du taux de change USD/CDF, mode FreshPay, répartition 70/30 et règles d&apos;évaluation.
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

      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2 text-gray-900 font-bold">
          <Sliders size={18} className="text-[#1f3d87]" /> Paramètres financiers &amp; FreshPay
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Taux USD → CDF</label>
            <input
              type="number"
              min="1"
              step="1"
              value={usdToCdfRate}
              onChange={(e) => setUsdToCdfRate(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1f3d87]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Environnement FreshPay</label>
            <select
              value={freshpayMode}
              onChange={(e) => setFreshpayMode(e.target.value === 'live' ? 'live' : 'sandbox')}
              className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#1f3d87]"
            >
              <option value="sandbox">Sandbox (Test)</option>
              <option value="live">Production (Live)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Frais Badge Vérifié Artisan (USD)</label>
            <input
              type="number"
              min="1"
              step="0.5"
              value={badgeFeeUsd}
              onChange={(e) => setBadgeFeeUsd(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1f3d87]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Acompte service par défaut (USD)</label>
            <input
              type="number"
              min="1"
              step="0.5"
              value={depositUsd}
              onChange={(e) => setDepositUsd(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1f3d87]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Part Technicien (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={artisanShare}
              onChange={(e) => setArtisanShare(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1f3d87]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Commission Mosala Maboko (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={platformCommission}
              onChange={(e) => setPlatformCommission(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1f3d87]"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-gray-900">Catégories de service &amp; mentions d&apos;évaluation</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Conformément aux règles métier, laissez le montant indicatif vide lorsque le prix final est fixé après évaluation technique.
          </p>
        </div>

        {loading ? (
          <p className="text-sm text-gray-400">Chargement des catégories...</p>
        ) : categories.length === 0 ? (
          <p className="text-sm text-gray-500">Aucune catégorie configurée.</p>
        ) : (
          <div className="space-y-3">
            {categories.map((cat) => (
              <div key={cat.id} className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                <p className="font-bold text-sm text-gray-900">{cat.name}</p>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={cat.base_price_usd ?? ''}
                  onChange={(e) =>
                    setCategories((prev) =>
                      prev.map((c) =>
                        c.id === cat.id
                          ? { ...c, base_price_usd: e.target.value === '' ? null : Number(e.target.value) }
                          : c
                      )
                    )
                  }
                  placeholder="Sur évaluation (vide)"
                  className="rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-[#1f3d87]"
                />
                <input
                  type="text"
                  value={cat.price_note || ''}
                  onChange={(e) =>
                    setCategories((prev) =>
                      prev.map((c) => (c.id === cat.id ? { ...c, price_note: e.target.value } : c))
                    )
                  }
                  placeholder="Prix fixé après évaluation du travail"
                  className="rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-[#1f3d87]"
                />
              </div>
            ))}
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={saving || loading}
            className="inline-flex items-center gap-2 rounded-xl bg-[#ef6621] px-5 py-3 text-sm font-bold text-white hover:bg-[#d95717] disabled:opacity-60"
          >
            <Save size={16} /> {saving ? 'Enregistrement...' : 'Enregistrer les paramètres'}
          </button>
        </div>
      </div>
    </form>
  )
}
