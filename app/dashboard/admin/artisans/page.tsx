'use client'

import { useCallback, useEffect, useState } from 'react'
import { CheckCircle2, ExternalLink, RefreshCw, Search, ShieldCheck, ShieldX, UserCheck, XCircle } from 'lucide-react'
import { apiRequest } from '@/lib/api'

type ArtisanApplication = {
  id: number
  nom: string
  prenom: string
  telephone: string
  email?: string | null
  commune: string
  quartier?: string | null
  experience_label?: string | null
  technology_level_label?: string | null
  biographie?: string | null
  status: 'pending' | 'approved' | 'rejected'
  created_at?: string
  categories?: Array<{ id: number; name: string }>
}

type ArtisanRow = {
  id: number
  nom: string
  prenom: string
  telephone: string
  email?: string | null
  commune?: string | null
  quartier?: string | null
  is_available?: number | boolean
  points?: number
  account_status: string
  kyc_status?: string | null
  kyc_document_url?: string | null
  kyc_selfie_url?: string | null
  created_at?: string
}

export default function AdminArtisansPage() {
  const [tab, setTab] = useState<'applications' | 'directory'>('applications')
  const [applications, setApplications] = useState<ArtisanApplication[]>([])
  const [artisans, setArtisans] = useState<ArtisanRow[]>([])
  const [search, setSearch] = useState('')
  const [accountFilter, setAccountFilter] = useState('')
  const [initialPasswords, setInitialPasswords] = useState<Record<number, string>>({})
  const [loading, setLoading] = useState(true)
  const [busyKey, setBusyKey] = useState('')
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [appRes, dirRes] = await Promise.all([
        apiRequest<{ applications: ArtisanApplication[] }>('/api/v16/applications', {
          role: 'admin',
          query: { limit: 50 },
        }),
        apiRequest<{ artisans: ArtisanRow[] }>('/api/v16/artisan-list', {
          role: 'admin',
          query: {
            search: search.trim() || undefined,
            account_status: accountFilter || undefined,
            limit: 50,
          },
        }),
      ])
      setApplications(Array.isArray(appRes.applications) ? appRes.applications : [])
      setArtisans(Array.isArray(dirRes.artisans) ? dirRes.artisans : [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de chargement des artisans.')
    } finally {
      setLoading(false)
    }
  }, [search, accountFilter])

  useEffect(() => {
    load()
  }, [load])

  const handleApplication = async (id: number, decision: 'approved' | 'rejected') => {
    setBusyKey(`app-${id}`)
    setError('')
    setFeedback('')
    try {
      const password = (initialPasswords[id] || '').trim()
      await apiRequest('/api/v16/applications', {
        method: 'PUT',
        role: 'admin',
        body: {
          id,
          status: decision,
          ...(decision === 'approved' && password ? { password } : {}),
        },
      })
      setFeedback(decision === 'approved' ? 'Candidature approuvée et compte artisan créé.' : 'Candidature rejetée.')
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Action candidature impossible.')
    } finally {
      setBusyKey('')
    }
  }

  const handleAccountStatus = async (id: number, accountStatus: string) => {
    setBusyKey(`art-${id}`)
    setError('')
    setFeedback('')
    try {
      await apiRequest('/api/v16/artisans', {
        method: 'PUT',
        role: 'admin',
        body: { id, account_status: accountStatus },
      })
      setFeedback('Statut du compte artisan mis à jour.')
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Mise à jour statut impossible.')
    } finally {
      setBusyKey('')
    }
  }

  const handleKycDecision = async (id: number, kycStatus: 'verified' | 'rejected') => {
    setBusyKey(`kyc-${id}`)
    setError('')
    setFeedback('')
    try {
      await apiRequest('/api/v1/kyc', {
        method: 'PUT',
        role: 'admin',
        body: { target_role: 'artisan', target_id: id, kyc_status: kycStatus },
      })
      setFeedback(`Dossier KYC artisan marqué : ${kycStatus}.`)
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Décision KYC impossible.')
    } finally {
      setBusyKey('')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Artisans, Candidatures &amp; KYC
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Validation des candidatures, gestion des comptes actifs/suspendus et contrôle des pièces d&apos;identité KYC.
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

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('applications')}
          className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
            tab === 'applications' ? 'bg-[#1f3d87] text-white' : 'bg-white border border-gray-200 text-gray-700'
          }`}
        >
          Candidatures ({applications.filter((a) => a.status === 'pending').length} en attente)
        </button>
        <button
          type="button"
          onClick={() => setTab('directory')}
          className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
            tab === 'directory' ? 'bg-[#1f3d87] text-white' : 'bg-white border border-gray-200 text-gray-700'
          }`}
        >
          Annuaire &amp; KYC ({artisans.length})
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium">
          {error}
        </div>
      )}
      {feedback && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800 font-semibold">
          {feedback}
        </div>
      )}

      {tab === 'applications' ? (
        <div className="space-y-3">
          {loading ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-400">
              Chargement des candidatures...
            </div>
          ) : applications.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">
              Aucune candidature artisan enregistrée.
            </div>
          ) : (
            applications.map((app) => (
              <div key={app.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-3">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-gray-900">
                        {app.prenom} {app.nom}
                      </span>
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          app.status === 'approved'
                            ? 'bg-emerald-50 text-emerald-700'
                            : app.status === 'rejected'
                            ? 'bg-red-50 text-red-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {app.status === 'approved' ? 'Approuvée' : app.status === 'rejected' ? 'Rejetée' : 'En attente'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">
                      {app.telephone} {app.email ? `· ${app.email}` : ''} · {app.commune}
                      {app.quartier ? ` (${app.quartier})` : ''}
                    </p>
                    <p className="text-xs text-gray-500">
                      {app.experience_label ? `Expérience : ${app.experience_label}` : ''}
                      {app.technology_level_label ? ` · Niveau : ${app.technology_level_label}` : ''}
                    </p>
                    {app.categories && app.categories.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {app.categories.map((c) => (
                          <span key={c.id} className="text-[11px] font-semibold bg-blue-50 text-[#1f3d87] px-2.5 py-0.5 rounded-full">
                            {c.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {app.status === 'pending' && (
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={initialPasswords[app.id] || ''}
                        onChange={(e) => setInitialPasswords((p) => ({ ...p, [app.id]: e.target.value }))}
                        placeholder="Mot de passe initial (optionnel)"
                        className="rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-[#1f3d87]"
                      />
                      <button
                        type="button"
                        disabled={busyKey === `app-${app.id}`}
                        onClick={() => handleApplication(app.id, 'approved')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
                      >
                        <UserCheck size={14} /> Approuver
                      </button>
                      <button
                        type="button"
                        disabled={busyKey === `app-${app.id}`}
                        onClick={() => handleApplication(app.id, 'rejected')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-60"
                      >
                        <XCircle size={14} /> Rejeter
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nom, prénom, téléphone ou email..."
                className="w-full rounded-xl border border-gray-200 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#1f3d87]"
              />
            </div>
            <select
              value={accountFilter}
              onChange={(e) => setAccountFilter(e.target.value)}
              className="rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-semibold text-gray-700 outline-none focus:border-[#1f3d87]"
            >
              <option value="">Tous les statuts</option>
              <option value="active">Actifs</option>
              <option value="pending_validation">Validation en attente</option>
              <option value="suspended">Suspendus</option>
              <option value="blocked">Bloqués</option>
            </select>
          </div>

          <div className="space-y-3">
            {loading ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-400">
                Chargement de l&apos;annuaire...
              </div>
            ) : artisans.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">
                Aucun artisan trouvé.
              </div>
            ) : (
              artisans.map((a) => (
                <div key={a.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-gray-900">
                        {a.prenom} {a.nom}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700">
                        Compte : {a.account_status}
                      </span>
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          a.kyc_status === 'verified'
                            ? 'bg-emerald-50 text-emerald-700'
                            : a.kyc_status === 'pending'
                            ? 'bg-amber-50 text-amber-800'
                            : a.kyc_status === 'rejected'
                            ? 'bg-red-50 text-red-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        KYC : {a.kyc_status || 'unverified'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      {a.telephone} {a.email ? `· ${a.email}` : ''} · {a.commune || 'Kinshasa'}
                      {a.quartier ? ` (${a.quartier})` : ''} · {a.points ?? 0} pts
                    </p>
                    {(a.kyc_document_url || a.kyc_selfie_url) && (
                      <div className="flex flex-wrap gap-3 pt-1">
                        {a.kyc_document_url && (
                          <a
                            href={a.kyc_document_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#1f3d87] hover:underline"
                          >
                            Pièce ID <ExternalLink size={12} />
                          </a>
                        )}
                        {a.kyc_selfie_url && (
                          <a
                            href={a.kyc_selfie_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#1f3d87] hover:underline"
                          >
                            Selfie KYC <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={a.account_status}
                      disabled={busyKey === `art-${a.id}`}
                      onChange={(e) => handleAccountStatus(a.id, e.target.value)}
                      aria-label={`Statut du compte ${a.prenom} ${a.nom}`}
                      className="rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-800 outline-none focus:border-[#1f3d87]"
                    >
                      <option value="active">Actif</option>
                      <option value="pending_validation">Validation en attente</option>
                      <option value="suspended">Suspendu</option>
                      <option value="blocked">Bloqué</option>
                    </select>

                    <button
                      type="button"
                      disabled={busyKey === `kyc-${a.id}` || a.kyc_status === 'verified'}
                      onClick={() => handleKycDecision(a.id, 'verified')}
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
                    >
                      <ShieldCheck size={14} /> Valider KYC
                    </button>
                    <button
                      type="button"
                      disabled={busyKey === `kyc-${a.id}` || a.kyc_status === 'rejected'}
                      onClick={() => handleKycDecision(a.id, 'rejected')}
                      className="inline-flex items-center gap-1 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      <ShieldX size={14} /> Rejeter KYC
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
