'use client'

import { AlertTriangle, CheckCircle, Info, XCircle, Bell } from 'lucide-react'
import { useState } from 'react'

const alertes = [
  { id: 1, type: 'erreur', titre: 'Paiement echoue', message: 'La transaction T-496 n\'a pas pu etre traitee. Verifier le compte M-PESA de l\'artisan Roger Tshimb.', date: '23/04/2026 14:32', traite: false },
  { id: 2, type: 'avertissement', titre: 'Artisan sans mission depuis 30 jours', message: '4 artisans valides n\'ont recu aucune mission depuis plus de 30 jours. Envisager une relance.', date: '23/04/2026 09:15', traite: false },
  { id: 3, type: 'info', titre: 'Pic de demandes detecte', message: 'Le nombre de demandes de plomberie a augmente de 45% ce week-end dans la commune de Gombe.', date: '22/04/2026 18:00', traite: false },
  { id: 4, type: 'avertissement', titre: 'Note artisan critique', message: 'L\'artisan Eric Maloba a recu 2 avis negatifs consecutifs. Son dossier necessite un controle.', date: '21/04/2026 11:40', traite: false },
  { id: 5, type: 'info', titre: 'Mise a jour systeme effectuee', message: 'La plateforme a ete mise a jour avec succes. Version 2.4.1 deployee sans interruption de service.', date: '20/04/2026 03:00', traite: true },
  { id: 6, type: 'succes', titre: 'Objectif mensuel atteint', message: 'La plateforme a depasse son objectif de 100 missions pour le mois d\'avril avec 112 missions terminees.', date: '19/04/2026 16:00', traite: true },
]

const typeConfig: Record<string, { icon: React.ReactNode; className: string; badgeClass: string; label: string }> = {
  erreur: { icon: <XCircle size={18} />, className: 'border-red-200 bg-red-50', badgeClass: 'bg-red-100 text-red-700', label: 'Erreur' },
  avertissement: { icon: <AlertTriangle size={18} />, className: 'border-yellow-200 bg-yellow-50', badgeClass: 'bg-yellow-100 text-yellow-700', label: 'Avertissement' },
  info: { icon: <Info size={18} />, className: 'border-blue-200 bg-blue-50', badgeClass: 'bg-blue-100 text-blue-700', label: 'Info' },
  succes: { icon: <CheckCircle size={18} />, className: 'border-green-200 bg-green-50', badgeClass: 'bg-green-100 text-green-700', label: 'Succes' },
}

export default function AdminAlertesPage() {
  const [filtre, setFiltre] = useState<'toutes' | 'non_traitees'>('non_traitees')
  const nonTraitees = alertes.filter(a => !a.traite).length

  const filtered = filtre === 'non_traitees' ? alertes.filter(a => !a.traite) : alertes

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
          Alertes
        </h1>
        <p className="text-gray-500 text-sm mt-1">{nonTraitees} alerte(s) non traitee(s)</p>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setFiltre('non_traitees')}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${filtre === 'non_traitees' ? 'bg-[#1f3d87] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
          Non traitees ({nonTraitees})
        </button>
        <button onClick={() => setFiltre('toutes')}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${filtre === 'toutes' ? 'bg-[#1f3d87] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
          Toutes ({alertes.length})
        </button>
      </div>

      <div className="space-y-3">
        {filtered.map((alerte) => {
          const config = typeConfig[alerte.type]
          return (
            <div key={alerte.id} className={`rounded-2xl border p-5 ${alerte.traite ? 'opacity-60 bg-white border-gray-100' : config.className}`}>
              <div className="flex items-start gap-4">
                <div className={`shrink-0 mt-0.5 ${
                  alerte.type === 'erreur' ? 'text-red-600' :
                  alerte.type === 'avertissement' ? 'text-yellow-600' :
                  alerte.type === 'info' ? 'text-blue-600' : 'text-green-600'
                }`}>
                  {config.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-bold text-gray-900">{alerte.titre}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${config.badgeClass}`}>{config.label}</span>
                    {alerte.traite && <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500">Traite</span>}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{alerte.message}</p>
                  <p className="text-xs text-gray-400 mt-2">{alerte.date}</p>
                </div>
                {!alerte.traite && (
                  <button className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors">
                    <CheckCircle size={14} /> Marquer traite
                  </button>
                )}
              </div>
            </div>
          )
        })}
        {filtered.length === 0 && (
          <div className="py-16 text-center text-gray-400">
            <Bell size={32} className="mx-auto mb-3 opacity-30" />
            <p>Aucune alerte en attente</p>
          </div>
        )}
      </div>
    </div>
  )
}
