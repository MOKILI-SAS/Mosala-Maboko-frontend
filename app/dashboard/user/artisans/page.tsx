'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Navigation, Star, Phone, Clock, CheckCircle, Filter, Zap } from 'lucide-react'

const METIERS = ['Tous', 'Electricien', 'Plombier', 'Peintre', 'Carreleur', 'Climatiseur']

const artisans = [
  {
    id: 1, nom: 'Patient MWAMBA', metier: 'Electricien', note: 4.9, avis: 47,
    distance: '1.2 km', temps: '8 min', disponible: true,
    missions: 120, commune: 'Gombe', certifie: true,
    specialites: ['Installation', 'Dépannage', 'Tableau électrique'],
    tarif: '15 000 CDF/h',
  },
  {
    id: 2, nom: 'Gervais BOLA', metier: 'Plombier', note: 4.7, avis: 31,
    distance: '2.4 km', temps: '12 min', disponible: true,
    missions: 87, commune: 'Lingwala', certifie: true,
    specialites: ['Fuite eau', 'Robinetterie', 'WC'],
    tarif: '12 000 CDF/h',
  },
  {
    id: 3, nom: 'Felix NGOMA', metier: 'Peintre', note: 4.8, avis: 24,
    distance: '3.1 km', temps: '18 min', disponible: false,
    missions: 64, commune: 'Kalamu', certifie: true,
    specialites: ['Peinture intérieure', 'Enduit', 'Plafond'],
    tarif: '10 000 CDF/h',
  },
  {
    id: 4, nom: 'Albert KASONGO', metier: 'Carreleur', note: 4.6, avis: 18,
    distance: '4.0 km', temps: '22 min', disponible: true,
    missions: 45, commune: 'Lemba', certifie: false,
    specialites: ['Carrelage sol', 'Carrelage mural', 'Marbre'],
    tarif: '18 000 CDF/h',
  },
  {
    id: 5, nom: 'Serge MPUTU', metier: 'Climatiseur', note: 4.5, avis: 12,
    distance: '5.3 km', temps: '28 min', disponible: true,
    missions: 33, commune: 'Ngaliema', certifie: true,
    specialites: ['Installation split', 'Entretien', 'Dépannage gaz'],
    tarif: '20 000 CDF/h',
  },
]

export default function ArtisansProchesPage() {
  const [locationGranted, setLocationGranted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [filtre, setFiltre] = useState('Tous')
  const [seulsDispo, setSeulsDispo] = useState(false)

  const handleGeolocation = () => {
    setLoading(true)
    if (typeof window !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => { setLoading(false); setLocationGranted(true) },
        () => { setLoading(false); setLocationGranted(true) } // demo: on accepte meme si refuse
      )
    } else {
      setTimeout(() => { setLoading(false); setLocationGranted(true) }, 1200)
    }
  }

  const filtered = artisans.filter((a) => {
    const matchMetier = filtre === 'Tous' || a.metier === filtre
    const matchDispo = !seulsDispo || a.disponible
    return matchMetier && matchDispo
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Artisans proches
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Trouvez un technicien disponible dans votre quartier
        </p>
      </div>

      {/* Geolocation gate */}
      {!locationGranted && (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-[#1f3d87]/10 flex items-center justify-center mx-auto mb-4">
            <Navigation size={28} className="text-[#1f3d87]" />
          </div>
          <h2 className="font-bold text-gray-900 text-lg mb-2">Activez votre localisation</h2>
          <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto leading-relaxed">
            Pour vous montrer les artisans disponibles les plus proches de chez vous en temps réel, nous avons besoin d&apos;accéder à votre position.
          </p>
          <button
            onClick={handleGeolocation}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-[#1f3d87] text-white font-semibold rounded-xl hover:bg-[#152c63] transition-colors mx-auto disabled:opacity-60"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <MapPin size={18} />
            )}
            {loading ? 'Localisation en cours...' : 'Activer la localisation'}
          </button>
          <p className="text-xs text-gray-400 mt-4">Votre position n&apos;est jamais stockée sur nos serveurs</p>
        </div>
      )}

      {/* Results */}
      {locationGranted && (
        <>
          {/* Location info banner */}
          <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
            <CheckCircle size={16} className="text-green-500 shrink-0" />
            <p className="text-sm text-green-700 font-medium">
              Localisation activée — Vous etes à Gombe, Kinshasa
            </p>
            <button
              onClick={() => setLocationGranted(false)}
              className="ml-auto text-xs text-green-600 hover:underline shrink-0"
            >
              Modifier
            </button>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="flex gap-2 overflow-x-auto pb-1 flex-1">
              {METIERS.map((m) => (
                <button
                  key={m}
                  onClick={() => setFiltre(m)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    filtre === m
                      ? 'bg-[#1f3d87] text-white'
                      : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              onClick={() => setSeulsDispo((v) => !v)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all shrink-0 ${
                seulsDispo ? 'bg-green-500 text-white border-green-500' : 'bg-white border-gray-200 text-gray-600'
              }`}
            >
              <Filter size={13} />
              Disponibles seulement
            </button>
          </div>

          {/* Artisans grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((a) => (
              <div key={a.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-sm hover:border-gray-200 transition-all">
                {/* Card header */}
                <div className="px-4 pt-4 pb-3 flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#1f3d87]/10 flex items-center justify-center font-bold text-[#1f3d87] text-base shrink-0">
                    {a.nom.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <p className="font-bold text-gray-900 text-sm">{a.nom}</p>
                      {a.certifie && (
                        <span className="bg-[#1f3d87]/10 text-[#1f3d87] text-[10px] px-1.5 py-0.5 rounded font-semibold">
                          CERTIFIE
                        </span>
                      )}
                    </div>
                    <p className="text-gray-500 text-xs">{a.metier}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-0.5">
                        <Star size={11} className="text-[#f59e0b] fill-[#f59e0b]" />
                        <span className="text-xs font-semibold text-gray-700">{a.note}</span>
                        <span className="text-xs text-gray-400">({a.avis})</span>
                      </div>
                      <span className="text-gray-300">·</span>
                      <span className="text-xs text-gray-500">{a.missions} missions</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        a.disponible ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${a.disponible ? 'bg-green-500' : 'bg-gray-400'}`} />
                      {a.disponible ? 'Dispo' : 'Occupé'}
                    </span>
                  </div>
                </div>

                {/* Specialites */}
                <div className="px-4 pb-3 flex flex-wrap gap-1">
                  {a.specialites.map((s) => (
                    <span key={s} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t border-gray-100 px-4 py-3 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <MapPin size={11} />
                      {a.distance} — {a.commune}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock size={11} />
                      {a.temps} de trajet · {a.tarif}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href="tel:+243812000001"
                      className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                      aria-label="Appeler"
                    >
                      <Phone size={14} />
                    </a>
                    <Link
                      href={`/reservation?artisan=${a.id}`}
                      className="flex items-center gap-1 px-3 py-1.5 bg-[#1f3d87] text-white text-xs font-semibold rounded-lg hover:bg-[#152c63] transition-colors"
                    >
                      <Zap size={12} />
                      Réserver
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
