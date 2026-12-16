'use client'

import { useEffect, useState } from 'react'
import { apiRequest, getAuthToken, setAuthSession, uploadMediaFile, type UserProfileDto } from '@/lib/api'

export default function UserProfilPage() {
  const [form, setForm] = useState({ nom: '', prenom: '', telephone: '', email: '' })
  const [kycStatus, setKycStatus] = useState('unverified')
  const [passwords, setPasswords] = useState({ current_password: '', new_password: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    Promise.all([
      apiRequest<UserProfileDto & { user?: UserProfileDto }>('/api/v2/settings', { role: 'user' }),
      apiRequest<{ kyc_status?: string }>('/api/v1/kyc', { role: 'user' }).catch(() => ({ kyc_status: 'unverified' })),
    ])
      .then(([s, k]) => {
        const u = s.user || s
        setForm({
          nom: u.nom || '',
          prenom: u.prenom || '',
          telephone: u.telephone || '',
          email: u.email || '',
        })
        if (k?.kyc_status) setKycStatus(k.kyc_status)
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
      const res = await apiRequest<{ user?: UserProfileDto } & UserProfileDto>('/api/v2/settings', {
        method: 'PUT',
        role: 'user',
        body: {
          nom: form.nom.trim(),
          prenom: form.prenom.trim(),
          telephone: form.telephone.trim(),
          email: form.email.trim() || undefined,
        },
      })
      const tok = getAuthToken('user')
      if (tok) setAuthSession('user', tok, res.user || res)
      setMsg('Profil mis à jour.')
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Erreur lors de la sauvegarde.')
    } finally {
      setSaving(false)
    }
  }

  const handleKycUpload = async (field: 'avatar_url' | 'kyc_document_url' | 'kyc_selfie_url', file?: File | null) => {
    if (!file) return
    setMsg('')
    setErr('')
    try {
      const up = await uploadMediaFile(file, 'user', field === 'avatar_url' ? 'profile' : 'kyc')
      const res = await apiRequest<{ kyc_status?: string }>('/api/v1/kyc', {
        method: 'POST',
        role: 'user',
        body: { [field]: up.public_url },
      })
      if (res.kyc_status) setKycStatus(res.kyc_status)
      setMsg('Document envoyé avec succès.')
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Échec du téléversement.')
    }
  }

  const handlePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setMsg('')
    setErr('')
    try {
      await apiRequest('/api/v2/password/change', {
        method: 'POST',
        role: 'user',
        body: passwords,
      })
      setPasswords({ current_password: '', new_password: '' })
      setMsg('Mot de passe modifié.')
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Impossible de modifier le mot de passe.')
    }
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Mon profil &amp; KYC
        </h1>
        <p className="text-gray-500 text-sm mt-1">Gérez vos coordonnées, votre photo et vos justificatifs d&apos;identité</p>
      </div>

      {msg && <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800 font-semibold">{msg}</div>}
      {err && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{err}</div>}

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
        <h2 className="font-bold text-gray-900">Informations personnelles</h2>
        {loading ? (
          <p className="text-sm text-gray-500">Chargement...</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Nom</label>
                <input value={form.nom} onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))} className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Prénom</label>
                <input value={form.prenom} onChange={(e) => setForm((f) => ({ ...f, prenom: e.target.value }))} className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Téléphone</label>
                <input value={form.telephone} onChange={(e) => setForm((f) => ({ ...f, telephone: e.target.value }))} className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" />
              </div>
            </div>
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

      <form onSubmit={handlePassword} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
        <h2 className="font-bold text-gray-900">Sécurité — Mot de passe</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="password" required placeholder="Mot de passe actuel" value={passwords.current_password} onChange={(e) => setPasswords((p) => ({ ...p, current_password: e.target.value }))} className="px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" />
          <input type="password" required minLength={6} placeholder="Nouveau mot de passe (min. 6)" value={passwords.new_password} onChange={(e) => setPasswords((p) => ({ ...p, new_password: e.target.value }))} className="px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm" />
        </div>
        <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#0f1f4a] text-white text-sm font-bold hover:bg-[#1f3d87]">
          Changer le mot de passe
        </button>
      </form>
    </div>
  )
}
