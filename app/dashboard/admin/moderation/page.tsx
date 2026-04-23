'use client'

import { useState } from 'react'
import { Star, CheckCircle, XCircle, Flag, MessageSquare } from 'lucide-react'

const avis = [
  { id: 1, client: 'Jean Mukendi', artisan: 'Patrick Lelo', service: 'Electricite', note: 5, commentaire: 'Excellent travail, rapide et professionnel. Je recommande vivement !', date: '23/04/2026', signale: false, valide: true },
  { id: 2, client: 'Marie Kabila', artisan: 'Bernard Kasa', service: 'Peinture', note: 2, commentaire: 'Travail mediocre, retard de 3 heures et finitions bâclées. Pas satisfaite du tout.', date: '22/04/2026', signale: true, valide: false },
  { id: 3, client: 'Paul Nzila', artisan: 'Jules Mpemba', service: 'Menuiserie', note: 4, commentaire: 'Bon artisan, meuble de qualite. Quelques petits defauts mais globalement satisfait.', date: '21/04/2026', signale: false, valide: true },
  { id: 4, client: 'Sophie Tshiab', artisan: 'Eric Maloba', service: 'Climatisation', note: 1, commentaire: 'Arnaque ! Il a pris l\'argent et n\'a rien fait correctement. Signalement en cours.', date: '20/04/2026', signale: true, valide: false },
]

const signalements = [
  { id: 1, type: 'artisan', auteur: 'Marie Kabila', cible: 'Bernard Kasa', motif: 'Travail non conforme', date: '22/04/2026', traite: false },
  { id: 2, type: 'artisan', auteur: 'Sophie Tshiab', cible: 'Eric Maloba', motif: 'Arnaque / fraude', date: '20/04/2026', traite: false },
  { id: 3, type: 'utilisateur', auteur: 'Patrick Lelo', cible: 'David Banza', motif: 'Fausse reservation', date: '18/04/2026', traite: true },
]

export default function AdminModerationPage() {
  const [onglet, setOnglet] = useState<'avis' | 'signalements'>('signalements')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
          Moderation
        </h1>
        <p className="text-gray-500 text-sm mt-1">Gestion des avis clients et signalements</p>
      </div>

      {/* Alertes non traitees */}
      {signalements.filter(s => !s.traite).length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
          <Flag size={18} className="text-red-600 shrink-0" />
          <p className="text-sm text-red-800 font-medium">
            {signalements.filter(s => !s.traite).length} signalement(s) non traites necessitent votre attention
          </p>
        </div>
      )}

      {/* Onglets */}
      <div className="flex gap-2">
        <button onClick={() => setOnglet('signalements')}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${onglet === 'signalements' ? 'bg-[#1f3d87] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
          Signalements ({signalements.filter(s => !s.traite).length} en attente)
        </button>
        <button onClick={() => setOnglet('avis')}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${onglet === 'avis' ? 'bg-[#1f3d87] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
          Avis clients
        </button>
      </div>

      {onglet === 'signalements' && (
        <div className="space-y-3">
          {signalements.map((s) => (
            <div key={s.id} className={`bg-white rounded-2xl border p-5 shadow-sm ${s.traite ? 'border-gray-100 opacity-60' : 'border-red-100'}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Flag size={15} className={s.traite ? 'text-gray-400' : 'text-red-500'} />
                    <span className="font-semibold text-gray-900">{s.motif}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.type === 'artisan' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                      {s.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Signale par <strong>{s.auteur}</strong> contre <strong>{s.cible}</strong>
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{s.date}</p>
                </div>
                {!s.traite && (
                  <div className="flex gap-2 shrink-0">
                    <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-green-50 text-green-700 text-sm font-semibold hover:bg-green-100 transition-colors">
                      <CheckCircle size={14} /> Traite
                    </button>
                    <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 text-red-700 text-sm font-semibold hover:bg-red-100 transition-colors">
                      <XCircle size={14} /> Rejeter
                    </button>
                  </div>
                )}
                {s.traite && <span className="text-xs text-gray-400 font-medium shrink-0">Traite</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {onglet === 'avis' && (
        <div className="space-y-3">
          {avis.map((a) => (
            <div key={a.id} className={`bg-white rounded-2xl border p-5 shadow-sm ${a.signale ? 'border-red-100' : 'border-gray-100'}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-900">{a.client}</span>
                    <span className="text-gray-400 text-sm">sur</span>
                    <span className="font-semibold text-[#f97316]">{a.artisan}</span>
                    {a.signale && <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-600 text-xs font-semibold">Signale</span>}
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={13} className={i < a.note ? 'text-yellow-400' : 'text-gray-200'} fill={i < a.note ? 'currentColor' : 'none'} />
                    ))}
                    <span className="text-xs text-gray-400 ml-1">{a.service} · {a.date}</span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{a.commentaire}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button className="p-2 rounded-xl hover:bg-green-50 text-gray-400 hover:text-green-600 transition-colors" title="Valider">
                    <CheckCircle size={16} />
                  </button>
                  <button className="p-2 rounded-xl hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors" title="Supprimer">
                    <XCircle size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
