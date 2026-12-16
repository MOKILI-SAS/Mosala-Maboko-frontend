'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { MapPin, Star, Search, CheckCircle } from 'lucide-react'
import { apiRequest } from '@/lib/api'
import { CANONICAL_CATEGORIES, KINSHASA_COMMUNES } from '@/lib/taxonomy'

interface PublicArtisanRow {
  id: number
  nom: string
  commune?: string
  primary_category?: string
  avg_rating?: number
  rating_count?: number
  verifie?: boolean
  is_available?: boolean
  experience_description?: string | null
  categories?: Array<{ id: number; name: string }>
}

export default function UserArtisansPage() {
  const [artisans, setArtisans] = useState<PublicArtisanRow[]>([])
  const [categoryId, setCategoryId] = useState('')
  const [commune, setCommune] = useState('')
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = () => {
    setLoading(true)
    apiRequest<{ artisans?: PublicArtisanRow[] }>('/api/v1/artisans', {
      query: {
        category_id: categoryId || undefined,
        commune: commune || undefined,
        q: q.trim() || undefined,
        limit: 50,
      },
    })
      .then((res) => {
        setArtisans(Array.isArray(res.artisans) ? res.artisans : [])
        setError('')
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Impossible de charger les techniciens.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId, commune])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Techniciens disponibles
        </h1>
        <p className="text-gray-500 text-sm mt-1">Consultez les profils enregistrés à Kinshasa avant ou après votre demande</p>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); load() }}
        className="bg-white rounded-2xl border border-gray-100 p-4 grid grid-cols-1 sm:grid-cols-4 gap-3"
      >
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Nom, spécialité..."
            className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-xs outline-none focus:border-[#1f3d87]"
          />
        </div>
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white">
          <option value="">Tous les domaines</option>
          {CANONICAL_CATEGORIES.map((c) => <option key={c.id} value={String(c.id)}>{c.name}</option>)}
        </select>
        <select value={commune} onChange={(e) => setCommune(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white">
          <option value="">Toutes les communes</option>
          {KINSHASA_COMMUNES.map((cm) => <option key={cm} value={cm}>{cm}</option>)}
        </select>
        <button type="submit" className="px-4 py-2 rounded-xl bg-[#1f3d87] text-white text-xs font-bold hover:bg-[#152c63]">
          Filtrer
        </button>
      </form>

      {error && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>}

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-sm text-gray-500">Chargement de l&apos;annuaire...</div>
      ) : artisans.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-gray-700">Aucun technicien trouvé pour ces critères.</p>
          <Link href="/reservation" className="inline-flex px-5 py-2.5 rounded-xl bg-[#f97316] text-white text-xs font-bold">
            Envoyer une demande générale
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {artisans.map((a) => (
            <div key={a.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h2 className="font-bold text-gray-900">{a.nom}</h2>
                      {a.verifie && <CheckCircle size={15} className="text-[#1f3d87]" />}
                    </div>
                    <p className="text-xs text-[#f97316] font-semibold">
                      {a.categories?.[0]?.name || a.primary_category || 'Technicien Mosala'}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold">
                    <Star size={12} />
                    {Number(a.avg_rating || 0).toFixed(1)} ({a.rating_count || 0})
                  </span>
                </div>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <MapPin size={12} className="text-[#1f3d87]" />
                  {a.commune || 'Kinshasa'} · {a.is_available ? 'Disponible' : 'Indisponible'}
                </p>
                {a.experience_description && <p className="text-xs text-gray-600 line-clamp-2">{a.experience_description}</p>}
              </div>
              <Link
                href="/reservation"
                className="w-full text-center py-2.5 rounded-xl bg-[#0f1f4a] text-white text-xs font-bold hover:bg-[#1f3d87]"
              >
                Demander une intervention
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
