'use client'

import { useEffect, useState } from 'react'
import { Megaphone, Plus, Trash2 } from 'lucide-react'
import { createAdminAd, deleteAdminAd, fetchAdminAds, type BoutiqueAdDto } from '@/lib/api'
import { KINSHASA_COMMUNES } from '@/lib/taxonomy'

export default function AdminPublicitesPage() {
  const [ads, setAds] = useState<BoutiqueAdDto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title: '',
    banner_label: 'PUBLICITÉ',
    slogan: '',
    commune: 'Gombe',
    telephone: '',
  })

  const load = () => {
    setLoading(true)
    fetchAdminAds()
      .then((res) => {
        setAds(Array.isArray(res.ads) ? res.ads : [])
        setError('')
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Impossible de charger les publicités.')
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || saving) return
    setSaving(true)
    setError('')
    try {
      await createAdminAd({
        title: form.title.trim(),
        banner_label: form.banner_label.trim() || 'PUBLICITÉ',
        slogan: form.slogan.trim() || undefined,
        commune: form.commune,
        telephone: form.telephone.trim() || undefined,
        is_active: true,
      })
      setForm({ title: '', banner_label: 'PUBLICITÉ', slogan: '', commune: 'Gombe', telephone: '' })
      load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Création impossible.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await deleteAdminAd(id)
      load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Suppression impossible.')
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
          Publicités &amp; Partenaires (Backoffice)
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Les annonces créées ici alimentent la bannière PUBLICITÉ et l&apos;onglet Shop de l&apos;application mobile.
        </p>
      </div>

      {error && (
        <div role="alert" className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleCreate} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 font-bold text-gray-900">
          <Megaphone size={18} className="text-[#f97316]" />
          Nouvelle publicité
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            placeholder="Nom de la boutique / annonce *"
            className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87]"
          />
          <input
            type="text"
            value={form.slogan}
            onChange={(e) => setForm((f) => ({ ...f, slogan: e.target.value }))}
            placeholder="Accroche / slogan"
            className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87]"
          />
          <select
            value={form.commune}
            onChange={(e) => setForm((f) => ({ ...f, commune: e.target.value }))}
            className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white outline-none focus:border-[#1f3d87]"
          >
            {KINSHASA_COMMUNES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <button
          type="submit"
          disabled={saving || !form.title.trim()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1f3d87] text-white text-sm font-semibold hover:bg-[#152c63] disabled:opacity-60"
        >
          <Plus size={16} />
          {saving ? 'Publication...' : 'Publier l’annonce'}
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 font-bold text-gray-900">
          Annonces publiées ({ads.length})
        </div>
        {loading ? (
          <div className="p-8 text-center text-sm text-gray-500">Chargement...</div>
        ) : ads.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500">Aucune publicité configurée pour le moment.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {ads.map((ad) => (
              <div key={ad.id} className="p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-[#f97316] uppercase">{ad.banner_label || 'PUBLICITÉ'} · {ad.commune}</div>
                  <div className="font-bold text-sm text-gray-900">{ad.title}</div>
                  {ad.slogan && <div className="text-xs text-gray-500">{ad.slogan}</div>}
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(ad.id)}
                  className="p-2 rounded-xl text-red-600 hover:bg-red-50"
                  aria-label="Supprimer l'annonce"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
