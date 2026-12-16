'use client'

import { useEffect, useState } from 'react'
import { apiRequest, getAuthToken, setAuthSession, uploadMediaFile, type ArtisanProfileDto } from '@/lib/api'

export default function ArtisanProfilPage() {
  const [form, setForm] = useState({ nom: '', prenom: '', commune: '', quartier: '', experience_description: '' })
  const [kycStatus, setKycStatus] = useState('unverified')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    Promise.all([
      apiRequest<ArtisanProfileDto & { artisan?: ArtisanProfileDto; experience_description?: string }>('/api/v3/profile', { role: 'artisan' }),
      apiRequest<{ kyc_status?: string }>('/api/v1/kyc', { role: 'artisan' }).catch(() => ({ kyc_status: 'unverified' })),
    ])
      .then(([pRes, kRes]) => {
        const a = (pRes.artisan || pRes) as ArtisanProfileDto & { experience_description?: string }
        setForm({
          nom: a.nom || '',
          prenom: a.prenom || '',
          commune: a.commune || '',
          quartier: a.quartier || '',
          experience_description: a.experience_description || '',
        })
        if (kRes?.kyc_status) setKycStatus(kRes.kyc_status)
      })
      .catch((e) => setErr(e instanceof Error ? e.message : 'Impossible de charger votre profil.'))
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMsg('')
    setErr('')
    try {
      const res = await apiRequest<{ artisan?: ArtisanProfileDto } & ArtisanProfileDto>('/api/v3/profile', {
        method: 'PUT',
        role: 'artisan',
        body: {
          nom: form.nom.trim(),
          prenom: form.prenom.trim(),
          commune: form.commune.trim() || undefined,
          quartier: form.quartier.trim() || undefined,
          experience_description: form.experience_description.trim() || undefined,
        },
      })
      const tok = getAuthToken('artisan')
      if (tok) setAuthSession('artisan', tok, res.artisan || res)
      setMsg('Profil artisan mis à jour.')
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Sauvegarde impossible.')
    } finally {
      setSaving(false)
    }
  }

  const handleKycUpload = async (field: 'avatar_url' | 'kyc_document_url' | 'kyc_selfie_url', file?: File | null) => {
    if (!file) return
    setMsg('')
    setErr('')
    try {
      const up = await uploadMediaFile(file, 'artisan', field === 'avatar_url' ? 'profile' : 'kyc')
      const res = await apiRequest<{ kyc_status?: string }>('/api/v1/kyc', {
        method: 'POST',
        role: 'artisan',
        body: { [field]: up.public_url },
      })
      if (res.kyc_status) setKycStatus(res.kyc_status)
      setMsg('Document envoyé pour vérification.')
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Échec du téléversement.')
    }
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Mon profil technicien &amp; KYC
        </h1>
        <p className="text-gray-500 text-sm mt-1">Mettez à jour vos coordonnées, votre bio et vos pièces de vérification</p>
      </div>

      {msg && <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800 font-semibold">{msg}</div>}
      {err && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{err}</div>}

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
        <h2 className="font-bold text-gray-900">Informations publiques</h2>
        {loading ? (
          <p className="text-sm text-gray-500">Chargement...</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input value={form.nom} onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))} placeholder="Nom" className="px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" />
              <input value={form.prenom} onChange={(e) => setForm((f) => ({ ...f, prenom: e.target.value }))} placeholder="Prénom" className="px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input value={form.commune} onChange={(e) => setForm((f) => ({ ...f, commune: e.target.value }))} placeholder="Commune principale" className="px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" />
              <input value={form.quartier} onChange={(e) => setForm((f) => ({ ...f, quartier: e.target.value }))} placeholder="Quartier" className="px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" />
            </div>
            <textarea value={form.experience_description} onChange={(e) => setForm((f) => ({ ...f, experience_description: e.target.value }))} rows={3} placeholder="Présentation de votre expertise..." className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm resize-none" />
            <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-[#1f3d87] text-white text-sm font-bold hover:bg-[#152c63] disabled:opacity-50">
              {saving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </>
        )}
      </form>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="font-bold text-gray-900">Photo &amp; Vérification KYC</h2>
          <span className="px-3 py-1 rounded-full bg-gray-100 text-xs font-bold text-gray-700">{kycStatus}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <label className="block p-3 border border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50">
            <span className="font-bold text-[#1f3d87] block mb-1">Photo de profil</span>
            <input type="file" accept="image/*" onChange={(e) => handleKycUpload('avatar_url', e.target.files?.[0])} className="w-full text-[11px]" />
          </label>
          <label className="block p-3 border border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50">
            <span className="font-bold text-[#1f3d87] block mb-1">Pièce d&apos;identité</span>
            <input type="file" accept="image/*,.pdf" onChange={(e) => handleKycUpload('kyc_document_url', e.target.files?.[0])} className="w-full text-[11px]" />
          </label>
          <label className="block p-3 border border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50">
            <span className="font-bold text-[#1f3d87] block mb-1">Selfie avec pièce</span>
            <input type="file" accept="image/*" onChange={(e) => handleKycUpload('kyc_selfie_url', e.target.files?.[0])} className="w-full text-[11px]" />
          </label>
        </div>
      </div>
    </div>
  )
}
