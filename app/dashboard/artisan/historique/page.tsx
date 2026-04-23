'use client'

import { MapPin, Star, CheckCircle } from 'lucide-react'

const historique = [
  { id: 'MM-2025-001', client: 'Jean MOSALA', service: 'Electricité', travaux: 'Installation Prise, Disjoncteur', commune: 'Gombe', date: '20 Jan 2025', montant: '45 000 CDF', note: 5 },
  { id: 'MM-2024-022', client: 'Sandra LELO', service: 'Electricité', travaux: 'Tableau électrique', commune: 'Lemba', date: '15 Jan 2025', montant: '60 000 CDF', note: 5 },
  { id: 'MM-2024-018', client: 'Bruno KASAI', service: 'Electricité', travaux: 'Dépannage électrique', commune: 'Kalamu', date: '10 Jan 2025', montant: '35 000 CDF', note: 4 },
  { id: 'MM-2024-015', client: 'Alain MBULA', service: 'Electricité', travaux: 'Installation complète', commune: 'Gombe', date: '05 Jan 2025', montant: '55 000 CDF', note: 5 },
  { id: 'MM-2024-010', client: 'Christine KASI', service: 'Electricité', travaux: 'Installation Brasseur d\'air', commune: 'Ngaliema', date: 'Déc 2024', montant: '22 000 CDF', note: 5 },
]

export default function HistoriquePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Historique
        </h1>
        <p className="text-gray-500 text-sm mt-1">{historique.length} missions terminées</p>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
        {historique.map((h) => (
          <div key={h.id} className="px-5 py-4 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
              <CheckCircle size={16} className="text-green-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="font-bold text-sm text-gray-900">{h.service}</span>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">Terminé</span>
              </div>
              <p className="text-gray-500 text-xs truncate">{h.travaux}</p>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400 flex-wrap">
                <span>{h.client}</span>
                <span className="flex items-center gap-1"><MapPin size={11} />{h.commune}</span>
                <span>{h.date}</span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="font-bold text-gray-900 text-sm">{h.montant}</p>
              <div className="flex items-center gap-0.5 justify-end mt-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={11} className={n <= h.note ? 'text-[#f59e0b] fill-[#f59e0b]' : 'text-gray-300'} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
