'use client'

import { useState } from 'react'
import { Save, Settings, Bell, Shield, Globe, DollarSign } from 'lucide-react'

export default function AdminParametresPage() {
  const [commission, setCommission] = useState('10')
  const [delaiValidation, setDelaiValidation] = useState('48')
  const [notifEmail, setNotifEmail] = useState(true)
  const [notifSMS, setNotifSMS] = useState(true)
  const [maintenanceMode, setMaintenanceMode] = useState(false)

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
          Parametres
        </h1>
        <p className="text-gray-500 text-sm mt-1">Configuration generale de la plateforme MOSALA MABOKO</p>
      </div>

      {/* Finances */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign size={18} className="text-[#1f3d87]" />
          <h2 className="font-bold text-gray-900">Finances & Commissions</h2>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Taux de commission (%)</label>
          <input type="number" value={commission} onChange={e => setCommission(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1f3d87]/20" />
          <p className="text-xs text-gray-400 mt-1">Pourcentage preleve sur chaque mission terminee</p>
        </div>
      </div>

      {/* Artisans */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2 mb-4">
          <Shield size={18} className="text-[#1f3d87]" />
          <h2 className="font-bold text-gray-900">Validation des artisans</h2>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Delai de validation du dossier (heures)</label>
          <input type="number" value={delaiValidation} onChange={e => setDelaiValidation(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1f3d87]/20" />
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Bell size={18} className="text-[#1f3d87]" />
          <h2 className="font-bold text-gray-900">Notifications</h2>
        </div>
        {[
          { label: 'Notifications par email', desc: 'Envoyer des emails automatiques aux clients et artisans', value: notifEmail, set: setNotifEmail },
          { label: 'Notifications SMS', desc: 'Envoyer des SMS via les operateurs locaux (M-PESA, Airtel)', value: notifSMS, set: setNotifSMS },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-gray-900">{item.label}</p>
              <p className="text-xs text-gray-400">{item.desc}</p>
            </div>
            <button
              onClick={() => item.set(!item.value)}
              className={`relative w-12 h-6 rounded-full transition-colors ${item.value ? 'bg-[#1f3d87]' : 'bg-gray-200'}`}>
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${item.value ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
        ))}
      </div>

      {/* Maintenance */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Globe size={18} className="text-[#1f3d87]" />
          <h2 className="font-bold text-gray-900">Plateforme</h2>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-gray-900">Mode maintenance</p>
            <p className="text-xs text-gray-400">Desactiver temporairement l&apos;acces public a la plateforme</p>
          </div>
          <button
            onClick={() => setMaintenanceMode(!maintenanceMode)}
            className={`relative w-12 h-6 rounded-full transition-colors ${maintenanceMode ? 'bg-red-500' : 'bg-gray-200'}`}>
            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${maintenanceMode ? 'translate-x-7' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>

      <button className="flex items-center gap-2 px-6 py-3 bg-[#1f3d87] text-white font-semibold rounded-xl hover:bg-[#152c63] transition-colors">
        <Save size={16} /> Sauvegarder les modifications
      </button>
    </div>
  )
}
