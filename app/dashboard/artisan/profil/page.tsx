'use client'

import { useState } from 'react'
import { Phone, MapPin, Briefcase, Save, CheckCircle, Star } from 'lucide-react'

const METIERS = ['Electricien', 'Plombier', 'Peintre', 'Carreleur', 'Climatiseur', 'Menuisier', 'Maçon', 'Autre']
const COMMUNES = ['Gombe', 'Kalamu', 'Lingwala', 'Lemba', 'Ngaliema', 'Barumbu', 'Kinshasa', 'Kasa-Vubu']

export default function ArtisanProfilPage() {
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    nom: 'MWAMBA', prenom: 'Patient', telephone: '+243 812 000 001',
    email: 'patient.mwamba@email.com', metier: 'Electricien',
    commune: 'Gombe', experience: '5', bio: 'Electricien certifié avec 5 ans d\'expérience à Kinshasa. Spécialisé en installation résidentielle et industrielle.',
    tarifHeure: '15 000',
    specialites: ['Installation', 'Dépannage', 'Tableau électrique'],
    certifie: true,
  })

  const inputClass = 'w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87] focus:ring-2 focus:ring-[#1f3d87]/20 transition-colors'

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>Mon profil artisan</h1>
        <p className="text-gray-500 text-sm mt-1">Ces informations sont visibles par les clients</p>
      </div>

      {saved && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-green-700 text-sm font-medium">
          <CheckCircle size={16} />
          Profil mis à jour avec succès
        </div>
      )}

      {/* Preview card */}
      <div className="bg-[#0f1f4a] rounded-2xl p-5 text-white">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-[#f97316] flex items-center justify-center font-black text-xl shrink-0">
            {form.prenom.charAt(0)}{form.nom.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-black text-lg">{form.prenom} {form.nom}</p>
              {form.certifie && (
                <span className="bg-[#f97316] text-white text-[10px] px-2 py-0.5 rounded font-bold">CERTIFIE</span>
              )}
            </div>
            <p className="text-white/70 text-sm">{form.metier} · {form.commune}</p>
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center gap-1">
                <Star size={13} className="text-[#f59e0b] fill-[#f59e0b]" />
                <span className="font-bold text-sm">4.9</span>
                <span className="text-white/50 text-xs">(47 avis)</span>
              </div>
              <span className="text-white/30">·</span>
              <span className="text-white/70 text-xs">{form.tarifHeure} CDF/h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Infos perso */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
        <h2 className="font-bold text-gray-900">Informations personnelles</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Nom</label>
            <input type="text" value={form.nom} onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Prénom</label>
            <input type="text" value={form.prenom} onChange={(e) => setForm((f) => ({ ...f, prenom: e.target.value }))} className={inputClass} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5"><Phone size={12} className="inline mr-1" />Téléphone</label>
          <input type="tel" value={form.telephone} onChange={(e) => setForm((f) => ({ ...f, telephone: e.target.value }))} className={inputClass} />
        </div>
      </div>

      {/* Metier */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
        <h2 className="font-bold text-gray-900 flex items-center gap-2"><Briefcase size={18} className="text-[#1f3d87]" />Métier & Expertise</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Métier principal</label>
            <select value={form.metier} onChange={(e) => setForm((f) => ({ ...f, metier: e.target.value }))} className={inputClass}>
              {METIERS.map((m) => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5"><MapPin size={12} className="inline mr-1" />Zone d&apos;intervention</label>
            <select value={form.commune} onChange={(e) => setForm((f) => ({ ...f, commune: e.target.value }))} className={inputClass}>
              {COMMUNES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Années d&apos;expérience</label>
            <input type="number" min="0" value={form.experience} onChange={(e) => setForm((f) => ({ ...f, experience: e.target.value }))} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Tarif horaire (CDF)</label>
            <input type="text" value={form.tarifHeure} onChange={(e) => setForm((f) => ({ ...f, tarifHeure: e.target.value }))} className={inputClass} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">Bio / Description</label>
          <textarea value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} rows={3} className={inputClass + ' resize-none'} />
        </div>
      </div>

      <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-[#1f3d87] text-white font-semibold rounded-xl hover:bg-[#152c63] transition-colors">
        <Save size={16} />
        Enregistrer les modifications
      </button>
    </div>
  )
}
