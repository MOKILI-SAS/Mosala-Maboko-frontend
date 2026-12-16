'use client'

import { useCallback, useEffect, useState } from 'react'
import { AlertTriangle, CheckCircle2, Mail, Phone, RefreshCw } from 'lucide-react'
import { apiRequest } from '@/lib/api'

type EmergencyItem = {
  id: number
  nom: string
  telephone: string
  adresse?: string | null
  commune?: string | null
  description?: string | null
  status: 'new' | 'treated'
  created_at?: string
}

type ContactItem = {
  id: number
  type: 'particulier' | 'entreprise'
  nom: string
  telephone: string
  email?: string | null
  motif?: string | null
  message: string
  status?: string
  created_at?: string
}

export default function AdminAlertesPage() {
  const [emergencies, setEmergencies] = useState<EmergencyItem[]>([])
  const [contacts, setContacts] = useState<ContactItem[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [emRes, coRes] = await Promise.all([
        apiRequest<{ emergencies: EmergencyItem[] }>('/api/v16/emergencies', {
          role: 'admin',
          query: { limit: 30 },
        }),
        apiRequest<{ contacts: ContactItem[] }>('/api/v16/contacts', {
          role: 'admin',
          query: { limit: 30 },
        }),
      ])
      setEmergencies(Array.isArray(emRes.emergencies) ? emRes.emergencies : [])
      setContacts(Array.isArray(coRes.contacts) ? coRes.contacts : [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de chargement des alertes et messages.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const toggleEmergency = async (item: EmergencyItem) => {
    const nextStatus = item.status === 'treated' ? 'new' : 'treated'
    setBusyId(item.id)
    setError('')
    setFeedback('')
    try {
      await apiRequest('/api/v16/emergencies', {
        method: 'PUT',
        role: 'admin',
        body: { id: item.id, status: nextStatus },
      })
      setFeedback(`Urgence #${item.id} marquée ${nextStatus === 'treated' ? 'traitée' : 'nouvelle'}.`)
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Mise à jour impossible.')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Alertes Urgences &amp; Messages Contact
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Appels d&apos;urgence envoyés depuis `/urgence` et boîte de réception `/contact` (Particuliers &amp; Entreprises).
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Actualiser
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium">
          {error}
        </div>
      )}
      {feedback && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800 font-semibold flex items-center gap-2">
          <CheckCircle2 size={16} /> {feedback}
        </div>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <AlertTriangle size={18} className="text-[#ef6621]" /> Urgences terrain ({emergencies.length})
        </h2>
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-sm text-gray-400">
            Chargement des urgences...
          </div>
        ) : emergencies.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-sm text-gray-500">
            Aucune demande d&apos;urgence enregistrée.
          </div>
        ) : (
          emergencies.map((em) => (
            <div key={em.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-gray-900">{em.nom}</span>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      em.status === 'treated' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {em.status === 'treated' ? 'Traitée' : 'Nouvelle alerte'}
                  </span>
                </div>
                <p className="text-xs text-gray-600 inline-flex items-center gap-1.5">
                  <Phone size={12} /> {em.telephone}
                  {em.commune ? ` · ${em.commune}` : ''}
                  {em.adresse ? ` — ${em.adresse}` : ''}
                </p>
                {em.description && <p className="text-sm text-gray-700 pt-1">{em.description}</p>}
              </div>

              <button
                type="button"
                disabled={busyId === em.id}
                onClick={() => toggleEmergency(em)}
                className={`rounded-xl px-4 py-2 text-xs font-bold shrink-0 ${
                  em.status === 'treated'
                    ? 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                    : 'bg-[#1f3d87] text-white hover:bg-[#17316e]'
                }`}
              >
                {busyId === em.id
                  ? 'Mise à jour...'
                  : em.status === 'treated'
                  ? 'Réouvrir'
                  : 'Marquer traitée'}
              </button>
            </div>
          ))
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <Mail size={18} className="text-[#1f3d87]" /> Messages Contact reçus ({contacts.length})
        </h2>
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-sm text-gray-400">
            Chargement des messages...
          </div>
        ) : contacts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-sm text-gray-500">
            Aucun message de contact pour le moment.
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {contacts.map((c) => (
              <div key={`${c.type}-${c.id}`} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-gray-900">{c.nom}</span>
                  <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1f3d87]">
                    {c.type}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  {c.telephone} {c.email ? `· ${c.email}` : ''} {c.motif ? `· Motif : ${c.motif}` : ''}
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">{c.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
