'use client'

import { useState } from 'react'
import { User, Phone, Mail, MapPin, Bell, Lock, Save, CheckCircle } from 'lucide-react'

export default function ProfilPage() {
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    nom: 'MOSALA', prenom: 'Jean', telephone: '+243 812 345 678',
    email: 'jean.mosala@email.com', commune: 'Gombe', quartier: 'Socimat',
    notifWhatsapp: true, notifEmail: false, notifSms: true,
  })

  const inputClass = 'w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87] focus:ring-2 focus:ring-[#1f3d87]/20 transition-colors'

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, sans-serif' }}>
          Mon profil
        </h1>
        <p className="text-gray-500 text-sm mt-1">Gérez vos informations personnelles</p>
      </div>

      {saved && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-green-700 text-sm font-medium">
          <CheckCircle size={16} />
          Profil mis à jour avec succès
        </div>
      )}

      {/* Avatar */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#1f3d87] flex items-center justify-center font-black text-white text-xl">
            {form.prenom.charAt(0)}{form.nom.charAt(0)}
          </div>
          <div>
            <p className="font-bold text-gray-900">{form.prenom} {form.nom}</p>
            <p className="text-gray-500 text-sm">{form.telephone}</p>
            <span className="inline-block mt-1 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-semibold">
              Compte vérifié
            </span>
          </div>
          <button type="button" className="ml-auto text-sm text-[#1f3d87] font-semibold hover:underline">
            Changer la photo
          </button>
        </div>
      </div>

      {/* Informations */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
        <h2 className="font-bold text-gray-900 flex items-center gap-2">
          <User size={18} className="text-[#1f3d87]" />
          Informations personnelles
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Nom</label>
            <input
              type="text"
              value={form.nom}
              onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Prénom</label>
            <input
              type="text"
              value={form.prenom}
              onChange={(e) => setForm((f) => ({ ...f, prenom: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">
            <Phone size={12} className="inline mr-1 text-[#f97316]" />
            Téléphone (WhatsApp)
          </label>
          <input
            type="tel"
            value={form.telephone}
            onChange={(e) => setForm((f) => ({ ...f, telephone: e.target.value }))}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">
            <Mail size={12} className="inline mr-1" />
            Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className={inputClass}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              <MapPin size={12} className="inline mr-1 text-[#f97316]" />
              Commune
            </label>
            <input
              type="text"
              value={form.commune}
              onChange={(e) => setForm((f) => ({ ...f, commune: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Quartier</label>
            <input
              type="text"
              value={form.quartier}
              onChange={(e) => setForm((f) => ({ ...f, quartier: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
        <h2 className="font-bold text-gray-900 flex items-center gap-2">
          <Bell size={18} className="text-[#1f3d87]" />
          Préférences de notifications
        </h2>
        {[
          { key: 'notifWhatsapp', label: 'Notifications WhatsApp', desc: 'Recevez les mises à jour via WhatsApp' },
          { key: 'notifEmail', label: 'Notifications Email', desc: 'Recevez les confirmations par email' },
          { key: 'notifSms', label: 'Notifications SMS', desc: 'Recevez les alertes par SMS' },
        ].map((notif) => (
          <div key={notif.key} className="flex items-center gap-4">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">{notif.label}</p>
              <p className="text-xs text-gray-500">{notif.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, [notif.key]: !f[notif.key as keyof typeof f] }))}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                form[notif.key as keyof typeof form] ? 'bg-[#1f3d87]' : 'bg-gray-200'
              }`}
              role="switch"
              aria-checked={!!form[notif.key as keyof typeof form]}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                  form[notif.key as keyof typeof form] ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      {/* Securite */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-bold text-gray-900 flex items-center gap-2 mb-4">
          <Lock size={18} className="text-[#1f3d87]" />
          Sécurité
        </h2>
        <button
          type="button"
          className="text-sm text-[#1f3d87] font-semibold hover:underline"
        >
          Changer mon mot de passe →
        </button>
      </div>

      <button
        type="button"
        onClick={handleSave}
        className="flex items-center gap-2 px-6 py-3 bg-[#1f3d87] text-white font-semibold rounded-xl hover:bg-[#152c63] transition-colors"
      >
        <Save size={16} />
        Enregistrer les modifications
      </button>
    </div>
  )
}
