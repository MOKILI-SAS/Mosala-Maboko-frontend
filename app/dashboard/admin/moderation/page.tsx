'use client'

import { useCallback, useEffect, useState } from 'react'
import { CheckCircle2, RefreshCw, Star, Trash2 } from 'lucide-react'
import { apiRequest } from '@/lib/api'

type ModerationRating = {
  id: number
  service_request_id: number
  unique_code?: string | null
  score: string | number
  comment?: string | null
  created_at?: string
  user_prenom?: string | null
  user_nom?: string | null
  artisan_prenom?: string | null
  artisan_nom?: string | null
}

export default function AdminModerationPage() {
  const [ratings, setRatings] = useState<ModerationRating[]>([])
  const [total, setTotal] = useState(0)
  const [scoreFilter, setScoreFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await apiRequest<{ total: number; ratings: ModerationRating[] }>('/api/v16/ratings', {
        role: 'admin',
        query: {
          score: scoreFilter || undefined,
          limit: 50,
        },
      })
      setRatings(Array.isArray(res.ratings) ? res.ratings : [])
      setTotal(res.total || 0)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de charger les avis.')
    } finally {
      setLoading(false)
    }
  }, [scoreFilter])

  useEffect(() => {
    load()
  }, [load])

  const handleDelete = async (id: number) => {
    setBusyId(id)
    setError('')
    setFeedback('')
    try {
      await apiRequest('/api/v16/ratings', {
        method: 'DELETE',
        role: 'admin',
        body: { id },
      })
      setFeedback('Avis supprimé par la modération.')
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Suppression impossible.')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Modération des Avis Clients ({total})
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Contrôle qualité des évaluations soumises après intervention et suppression des contenus abusifs.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={scoreFilter}
            onChange={(e) => setScoreFilter(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm font-semibold text-gray-700 outline-none focus:border-[#1f3d87]"
          >
            <option value="">Toutes les notes</option>
            <option value="5">5 étoiles</option>
            <option value="4">4 étoiles</option>
            <option value="3">3 étoiles</option>
            <option value="2">2 étoiles</option>
            <option value="1">1 étoile</option>
          </select>
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Actualiser
          </button>
        </div>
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

      <div className="space-y-3">
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-400">
            Chargement des avis...
          </div>
        ) : ratings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">
            Aucun avis enregistré pour le moment.
          </div>
        ) : (
          ratings.map((r) => (
            <div key={r.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  {r.unique_code && (
                    <span className="text-xs font-black text-[#1f3d87] bg-blue-50 px-2.5 py-0.5 rounded-full">
                      {r.unique_code}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-700">
                    <Star size={12} fill="#f59e0b" className="text-amber-500" /> {r.score} / 5
                  </span>
                  {r.created_at && (
                    <span className="text-xs text-gray-400">{new Date(r.created_at).toLocaleDateString('fr-FR')}</span>
                  )}
                </div>
                <p className="text-sm font-bold text-gray-900">
                  Client : {r.user_prenom || ''} {r.user_nom || `#${r.id}`} · Technicien : {r.artisan_prenom || ''} {r.artisan_nom || 'Non précisé'}
                </p>
                {r.comment && <p className="text-sm text-gray-600">{r.comment}</p>}
              </div>

              <button
                type="button"
                disabled={busyId === r.id}
                onClick={() => handleDelete(r.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-100 disabled:opacity-60 shrink-0"
              >
                <Trash2 size={14} /> {busyId === r.id ? 'Suppression...' : 'Supprimer'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
