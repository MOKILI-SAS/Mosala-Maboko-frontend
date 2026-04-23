'use client'

import { Star } from 'lucide-react'

const avisClients = [
  { id: 1, client: 'Jean MOSALA', date: '20 Jan 2025', note: 5, commentaire: 'Excellent technicien, très ponctuel et propre. Installation parfaite !', mission: 'Electricité' },
  { id: 2, client: 'Sandra LELO', date: '15 Jan 2025', note: 5, commentaire: 'Travail impeccable. Je recommande vivement Patient pour tout travail électrique.', mission: 'Electricité' },
  { id: 3, client: 'Bruno KASAI', date: '10 Jan 2025', note: 4, commentaire: 'Bon travail, arrivé un peu en retard mais a su rattraper le temps.', mission: 'Electricité' },
  { id: 4, client: 'Alain MBULA', date: '05 Jan 2025', note: 5, commentaire: 'Professionnel et efficace. Le tableau électrique est parfaitement installé.', mission: 'Electricité' },
  { id: 5, client: 'Christine KASI', date: 'Déc 2024', note: 5, commentaire: 'Super expérience ! Patient a tout expliqué clairement.', mission: 'Electricité' },
]

const noteGlobale = (avisClients.reduce((s, a) => s + a.note, 0) / avisClients.length).toFixed(1)
const repartition = [5, 4, 3, 2, 1].map((n) => ({
  note: n,
  count: avisClients.filter((a) => a.note === n).length,
  pct: Math.round((avisClients.filter((a) => a.note === n).length / avisClients.length) * 100),
}))

export default function AvisClientsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Avis clients
        </h1>
        <p className="text-gray-500 text-sm mt-1">{avisClients.length} avis reçus</p>
      </div>

      {/* Note globale */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-start gap-8 flex-wrap">
        <div className="text-center">
          <p className="text-6xl font-black text-gray-900">{noteGlobale}</p>
          <div className="flex gap-0.5 justify-center my-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} size={18} className={n <= Math.round(Number(noteGlobale)) ? 'text-[#f59e0b] fill-[#f59e0b]' : 'text-gray-300'} />
            ))}
          </div>
          <p className="text-gray-500 text-sm">{avisClients.length} avis</p>
        </div>
        <div className="flex-1 space-y-2 min-w-0">
          {repartition.map((r) => (
            <div key={r.note} className="flex items-center gap-3">
              <span className="text-xs text-gray-500 w-4 shrink-0">{r.note}</span>
              <Star size={12} className="text-[#f59e0b] fill-[#f59e0b] shrink-0" />
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#f59e0b] rounded-full" style={{ width: `${r.pct}%` }} />
              </div>
              <span className="text-xs text-gray-400 w-8 text-right shrink-0">{r.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Liste avis */}
      <div className="space-y-4">
        {avisClients.map((avis) => (
          <div key={avis.id} className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1f3d87]/10 flex items-center justify-center font-bold text-[#1f3d87] text-sm">
                  {avis.client.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-900">{avis.client}</p>
                  <p className="text-xs text-gray-400">{avis.mission} · {avis.date}</p>
                </div>
              </div>
              <div className="flex gap-0.5 shrink-0">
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
  )
}
