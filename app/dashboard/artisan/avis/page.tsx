'use client'

import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import { apiRequest, getStoredProfile, type ArtisanProfileDto } from '@/lib/api'

interface ArtisanRatingRow {
  id: number
  score: string
  comment?: string | null
  created_at: string
  user_prenom?: string | null
  user_nom?: string | null
}

export default function ArtisanAvisPage() {
  const [ratings, setRatings] = useState<ArtisanRatingRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const profile = getStoredProfile<ArtisanProfileDto>('artisan')
    if (!profile?.id) {
      setLoading(false)
      return
    }
    apiRequest<{ ratings?: ArtisanRatingRow[] }>('/api/v1/artisans', { query: { id: profile.id } })
      .then((res) => setRatings(Array.isArray(res.ratings) ? res.ratings : []))
      .catch((e) => setError(e instanceof Error ? e.message : 'Impossible de charger les avis.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Avis clients reçus
        </h1>
        <p className="text-gray-500 text-sm mt-1">Retours publiés par les clients après intervention</p>
      </div>

      {error && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>}

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">Chargement...</div>
      ) : ratings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">Aucun avis reçu pour le moment.</div>
      ) : (
        <div className="space-y-3">
          {ratings.map((r) => (
            <div key={r.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-bold text-sm text-gray-900">
                  {`${r.user_prenom || ''} ${r.user_nom || ''}`.trim() || 'Client Mosala'}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold">
                  <Star size={12} />
                  {r.score}
                </span>
              </div>
              {r.comment && <p className="text-xs text-gray-600">{r.comment}</p>}
              <p className="text-[11px] text-gray-400">{r.created_at}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
