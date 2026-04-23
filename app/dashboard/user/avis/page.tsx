'use client'

import { useState } from 'react'
import { Star, CheckCircle } from 'lucide-react'

const avisEnAttente = [
  { id: 1, artisan: 'Gervais BOLA', metier: 'Plombier', mission: 'Fuite eau — Lingwala', date: '10 Jan 2025' },
  { id: 2, artisan: 'Felix NGOMA', metier: 'Peintre', mission: 'Peinture intérieure — Lemba', date: '02 Jan 2025' },
]

const avisPublies = [
  { id: 3, artisan: 'Serge MPUTU', metier: 'Climatiseur', mission: 'Installation split', date: 'Déc 2024', note: 5, commentaire: 'Excellent travail, très propre et rapide.' },
]

export default function AvisPage() {
  const [submitted, setSubmitted] = useState<number[]>([])
  const [notes, setNotes] = useState<Record<number, number>>({})
  const [commentaires, setCommentaires] = useState<Record<number, string>>({})

  const handleSubmit = (id: number) => {
    if (!notes[id]) return
    setSubmitted((prev) => [...prev, id])
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Mes avis
        </h1>
        <p className="text-gray-500 text-sm mt-1">Évaluez vos artisans et consultez vos avis publiés</p>
      </div>

      {/* Avis en attente */}
      {avisEnAttente.filter((a) => !submitted.includes(a.id)).length > 0 && (
        <div>
          <h2 className="font-bold text-gray-900 mb-4">Avis à laisser ({avisEnAttente.filter((a) => !submitted.includes(a.id)).length})</h2>
          <div className="space-y-4">
            {avisEnAttente.filter((a) => !submitted.includes(a.id)).map((avis) => (
              <div key={avis.id} className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#1f3d87]/10 flex items-center justify-center font-bold text-[#1f3d87] shrink-0">
                    {avis.artisan.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{avis.artisan}</p>
                    <p className="text-gray-500 text-xs">{avis.metier} · {avis.mission}</p>
                    <p className="text-gray-400 text-xs">{avis.date}</p>
                  </div>
                </div>

                {/* Stars */}
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Note globale</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setNotes((prev) => ({ ...prev, [avis.id]: n }))}
                        className="transition-transform hover:scale-110"
                        aria-label={`${n} étoile${n > 1 ? 's' : ''}`}
                      >
                        <Star
                          size={28}
                          className={n <= (notes[avis.id] || 0) ? 'text-[#f59e0b] fill-[#f59e0b]' : 'text-gray-300'}
                        />
                      </button>
                    ))}
                    {notes[avis.id] && (
                      <span className="text-sm text-gray-600 self-center ml-1 font-medium">
                        {['', 'Mauvais', 'Passable', 'Bien', 'Très bien', 'Excellent'][notes[avis.id]]}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Commentaire (facultatif)
                  </label>
                  <textarea
                    value={commentaires[avis.id] || ''}
                    onChange={(e) => setCommentaires((prev) => ({ ...prev, [avis.id]: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none resize-none focus:border-[#1f3d87]"
                    placeholder="Décrivez votre expérience avec cet artisan..."
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleSubmit(avis.id)}
                  disabled={!notes[avis.id]}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#f97316] text-white text-sm font-semibold rounded-xl hover:bg-[#ea6600] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Publier mon avis
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Avis publies */}
      <div>
        <h2 className="font-bold text-gray-900 mb-4">
          Avis publiés ({avisPublies.length + submitted.length})
        </h2>
        <div className="space-y-4">
          {/* Nouvellement soumis */}
          {submitted.map((id) => {
            const avis = avisEnAttente.find((a) => a.id === id)!
            return (
              <div key={id} className="bg-white rounded-2xl border border-green-200 bg-green-50/30 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-green-700 text-sm font-semibold">Avis publié avec succès</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#1f3d87]/10 flex items-center justify-center font-bold text-[#1f3d87] text-sm">
                    {avis.artisan.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{avis.artisan} · {avis.metier}</p>
                    <div className="flex gap-0.5 mt-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} size={13} className={n <= notes[id] ? 'text-[#f59e0b] fill-[#f59e0b]' : 'text-gray-300'} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
          {/* Existants */}
          {avisPublies.map((avis) => (
            <div key={avis.id} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-[#1f3d87]/10 flex items-center justify-center font-bold text-[#1f3d87] text-sm">
                  {avis.artisan.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-sm">{avis.artisan} · {avis.metier}</p>
                  <p className="text-gray-400 text-xs">{avis.mission} · {avis.date}</p>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={14} className={n <= avis.note ? 'text-[#f59e0b] fill-[#f59e0b]' : 'text-gray-300'} />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{avis.commentaire}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
