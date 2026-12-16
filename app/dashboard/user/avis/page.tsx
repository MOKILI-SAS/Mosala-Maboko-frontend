'use client'

import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import { apiRequest, extractIndexedItems, type ApiBaseResponse } from '@/lib/api'

interface PendingRatingItem {
  service_request_id: number
  unique_code: string
  artisan_id: number
  artisan_nom: string
  artisan_prenom: string
  category_name?: string
  sub_service_name?: string
}

interface RecentRatingItem {
  rating_id: number
  score: string
  comment?: string | null
  rating_date: string
  artisan_nom: string
  artisan_prenom: string
  category_name?: string
}

const SCORES = [
  { value: 'EXCELLENT', label: 'Excellent (5/5)' },
  { value: 'TRES_BIEN', label: 'Très bien (4/5)' },
  { value: 'BIEN', label: 'Bien (3/5)' },
  { value: 'PASSABLE', label: 'Passable (2/5)' },
  { value: 'MAUVAIS', label: 'Mauvais (1/5)' },
] as const

export default function UserAvisPage() {
  const [pending, setPending] = useState<PendingRatingItem[]>([])
  const [history, setHistory] = useState<RecentRatingItem[]>([])
  const [scores, setScores] = useState<Record<number, string>>({})
  const [comments, setComments] = useState<Record<number, string>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [msg, setMsg] = useState('')
  const [submittingId, setSubmittingId] = useState<number | null>(null)

  const load = () => {
    setLoading(true)
    Promise.all([
      apiRequest<ApiBaseResponse>('/api/v2/ratings', { role: 'user', query: { mode: 'pending' } }),
      apiRequest<ApiBaseResponse>('/api/v2/ratings', { role: 'user', query: { mode: 'history' } }),
    ])
      .then(([pRes, hRes]) => {
        setPending(extractIndexedItems<PendingRatingItem>(pRes))
        setHistory(extractIndexedItems<RecentRatingItem>(hRes))
        setError('')
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Impossible de charger vos avis.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const handleSubmit = async (requestId: number) => {
    setSubmittingId(requestId)
    setError('')
    setMsg('')
    try {
      await apiRequest('/api/v2/ratings', {
        method: 'POST',
        role: 'user',
        body: {
          service_request_id: requestId,
          score: scores[requestId] || 'EXCELLENT',
          comment: comments[requestId]?.trim() || undefined,
        },
      })
      setMsg('Merci ! Votre avis a bien été enregistré.')
      load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible d’enregistrer votre avis.')
    } finally {
      setSubmittingId(null)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Mes avis
        </h1>
        <p className="text-gray-500 text-sm mt-1">Évaluez les interventions terminées et consultez vos avis publiés</p>
      </div>

      {msg && <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800 font-semibold">{msg}</div>}
      {error && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>}

      {/* À évaluer */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
        <h2 className="font-bold text-gray-900">Missions terminées en attente d&apos;avis ({pending.length})</h2>
        {loading ? (
          <p className="text-sm text-gray-500">Chargement...</p>
        ) : pending.length === 0 ? (
          <p className="text-sm text-gray-500">Aucune intervention terminée en attente d&apos;évaluation.</p>
        ) : (
          <div className="space-y-4">
            {pending.map((p) => (
              <div key={p.service_request_id} className="border border-gray-200 rounded-2xl p-4 space-y-3">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#1f3d87]">{p.unique_code}</span>
                    <div className="font-bold text-sm text-gray-900">{p.artisan_prenom} {p.artisan_nom} · {p.category_name || 'Service'}</div>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <select
                    value={scores[p.service_request_id] || 'EXCELLENT'}
                    onChange={(e) => setScores((s) => ({ ...s, [p.service_request_id]: e.target.value }))}
                    className="px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white"
                  >
                    {SCORES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                  <input
                    type="text"
                    value={comments[p.service_request_id] || ''}
                    onChange={(e) => setComments((c) => ({ ...c, [p.service_request_id]: e.target.value }))}
                    placeholder="Commentaire (facultatif)"
                    className="sm:col-span-2 px-3 py-2 border border-gray-200 rounded-xl text-xs"
                  />
                </div>
                <button
                  type="button"
                  disabled={submittingId === p.service_request_id}
                  onClick={() => handleSubmit(p.service_request_id)}
                  className="px-5 py-2 rounded-xl bg-[#f97316] text-white text-xs font-bold hover:bg-[#ea6600] disabled:opacity-50"
                >
                  Publier mon avis
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Historique */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
        <h2 className="font-bold text-gray-900">Avis publiés ({history.length})</h2>
        {loading ? (
          <p className="text-sm text-gray-500">Chargement...</p>
        ) : history.length === 0 ? (
          <p className="text-sm text-gray-500">Vous n&apos;avez encore publié aucun avis.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {history.map((h) => (
              <div key={h.rating_id} className="py-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-gray-900">{h.artisan_prenom} {h.artisan_nom}</span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold">
                    <Star size={12} />
                    {h.score}
                  </span>
                </div>
                {h.comment && <p className="text-xs text-gray-600">{h.comment}</p>}
                <p className="text-[11px] text-gray-400">{h.category_name || 'Service'} · {h.rating_date}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
