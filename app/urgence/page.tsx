'use client'

import { useEffect, useState } from 'react'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import { SITE_CONFIG } from '@/lib/config'
import { KINSHASA_COMMUNES } from '@/lib/taxonomy'
import { ApiError, createEmergencyRequest, fetchReferenceList } from '@/lib/api'
import Link from 'next/link'
import {
  Zap,
  Droplets,
  Flame,
  ShieldAlert,
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle,
  MapPin,
} from 'lucide-react'

const urgenceTypes = [
  {
    id: 'court-circuit',
    icon: Zap,
    color: '#f97316',
    bg: '#fff7ed',
    label: 'Court-circuit / Panne électrique',
    desc: 'Disjoncteur qui saute, court-circuit, panne générale',
  },
  {
    id: 'fuite-eau',
    icon: Droplets,
    color: '#3b82f6',
    bg: '#eff6ff',
    label: 'Fuite d\'eau importante',
    desc: 'Fuite de tuyau, dégât des eaux, robinet cassé',
  },
  {
    id: 'incendie',
    icon: Flame,
    color: '#ef4444',
    bg: '#fef2f2',
    label: 'Risque incendie / Odeur de brûlé',
    desc: 'Câble qui chauffe, odeur électrique, étincelles',
  },
  {
    id: 'autre-urgence',
    icon: ShieldAlert,
    color: '#8b5cf6',
    bg: '#f5f3ff',
    label: 'Autre urgence',
    desc: 'Toute autre situation nécessitant une intervention immédiate',
  },
]

const steps = [
  { num: '01', title: 'Décrivez la situation', desc: 'Choisissez le type de problème et indiquez votre numéro de téléphone.' },
  { num: '02', title: 'Préparez le message', desc: 'Ajoutez votre commune pour aider à situer le besoin.' },
  { num: '03', title: 'Contactez-nous', desc: 'Le message est préparé dans WhatsApp. Vérifiez-le puis envoyez-le.' },
]

export default function UrgencePage() {
  const [selectedType, setSelectedType] = useState('')
  const [emergencyTypeMap, setEmergencyTypeMap] = useState<Record<string, number>>({
    'court-circuit': 1,
    'fuite-eau': 2,
    incendie: 3,
    'autre-urgence': 4,
  })
  const [commune, setCommune] = useState('')
  const [nom, setNom] = useState('')
  const [tel, setTel] = useState('')
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [createdCode, setCreatedCode] = useState<string | null>(null)
  const [submitErr, setSubmitErr] = useState('')

  useEffect(() => {
    fetchReferenceList('emergency_types')
      .then((items) => {
        if (items.length > 0) {
          const map: Record<string, number> = {}
          urgenceTypes.forEach((u, idx) => {
            const match = items[idx]
            if (match) map[u.id] = Number(match.id)
          })
          setEmergencyTypeMap((prev) => ({ ...prev, ...map }))
        }
      })
      .catch(() => {})
  }, [])

  const handleCall = () => {
    window.location.href = `tel:${SITE_CONFIG.contact.phoneE164}`
  }

  const handleWhatsAppSubmit = async () => {
    setSubmitErr('')
    if (!selectedType || !tel.trim() || !commune.trim()) {
      setSubmitErr('Sélectionnez le type d’urgence, votre commune et votre téléphone.')
      return
    }
    setSending(true)
    const typeLabel = urgenceTypes.find((item) => item.id === selectedType)?.label ?? 'Urgence'
    let refCode: string | null = null
    try {
      const res = await createEmergencyRequest({
        emergency_type_id: emergencyTypeMap[selectedType] || 1,
        commune: commune.trim(),
        nom: nom.trim() || undefined,
        telephone: tel.trim(),
      })
      refCode = res.unique_code || (res.id ? `URG-${res.id}` : null)
      setCreatedCode(refCode)
    } catch (err) {
      if (err instanceof ApiError && err.statusCode >= 400 && err.statusCode < 500) {
        setSending(false)
        setSubmitErr(err.message)
        return
      }
      // Si API hors ligne, on autorise tout de même la bascule WhatsApp d'urgence
    } finally {
      setSending(false)
    }

    const message = [
      'Bonjour, je souhaite signaler une situation urgente.',
      refCode ? `Référence : ${refCode}` : null,
      `Type : ${typeLabel}`,
      `Nom : ${nom.trim() || 'Non précisé'}`,
      `Téléphone : ${tel.trim()}`,
      `Commune : ${commune.trim()}`,
    ].filter(Boolean).join('\n')
    window.open(`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <div>
      <Navbar />

      {/* Hero — urgent red/orange */}
      <div className="relative bg-[#0f1f4a] py-14 lg:py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
          aria-hidden="true"
        />
        {/* Pulsing urgence badge */}
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 border border-red-400/40 mb-6">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" aria-hidden="true" />
            <span className="text-red-300 text-sm font-bold uppercase tracking-wide">Besoin urgent</span>
          </div>

          <h1
            className="text-4xl lg:text-6xl font-black text-white mb-5 text-balance"
            style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
          >
            Vous avez une <span className="text-[#f97316]">urgence ?</span>
          </h1>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto text-pretty">
            Appelez-nous ou préparez un message WhatsApp pour décrire la situation. La disponibilité
            et le délai d&apos;intervention sont à confirmer avec notre équipe.
          </p>

          {/* Big CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleCall}
              className="flex items-center gap-3 px-8 py-5 bg-[#f97316] text-white font-black rounded-2xl hover:bg-[#ea6600] transition-all shadow-2xl shadow-orange-500/30 text-xl"
              aria-label="Appeler le numéro d'urgence MOSALA MABOKO"
            >
              <Phone size={26} />
              {SITE_CONFIG.contact.phoneDisplay}
            </button>
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-7 py-5 bg-[#25D366] text-white font-bold rounded-2xl hover:bg-[#20bd5c] transition-all text-base"
            >
              <MessageCircle size={20} />
              WhatsApp Urgence
            </a>
          </div>

          <p className="text-white/55 text-sm mt-4">En cas de danger immédiat, contactez les services de secours officiels.</p>
        </div>
      </div>

      {/* Process */}
      <section className="py-14 bg-white" aria-labelledby="process-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="process-heading"
            className="text-2xl lg:text-3xl font-black text-gray-900 text-center mb-10"
            style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
          >
            Comment signaler une urgence ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div key={step.num} className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-100">
                <div
                  className="text-4xl font-black text-[#f97316] opacity-20 mb-3"
                  aria-hidden="true"
                  style={{ fontFamily: 'Barlow, sans-serif' }}
                >
                  {step.num}
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#f97316]/10 flex items-center justify-center mx-auto mb-4">
                  {step.num === '01' && <Phone size={22} className="text-[#f97316]" />}
                  {step.num === '02' && <MessageCircle size={22} className="text-[#f97316]" />}
                  {step.num === '03' && <CheckCircle size={22} className="text-[#f97316]" />}
                </div>
                <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Type d'urgence + Quick form */}
      <section className="py-14 lg:py-20 bg-gray-50" aria-labelledby="urgence-form-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="urgence-form-heading"
            className="text-2xl font-black text-gray-900 mb-2 text-center"
            style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
          >
            Signaler une urgence en ligne
          </h2>
          <p className="text-gray-500 text-center text-sm mb-10">
            Le formulaire prépare un message WhatsApp ; vous gardez la main pour le vérifier et l&apos;envoyer.
          </p>

          {sent ? (
            <div className="text-center max-w-md mx-auto bg-white rounded-3xl border border-gray-100 shadow-sm p-10">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-green-500" />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Barlow, sans-serif' }}>
                Urgence signalée
              </h3>
              {createdCode && <p className="text-sm font-bold text-[#1f3d87] mb-2">Réf : {createdCode}</p>}
              <p className="text-gray-600 text-sm mb-6">
                {createdCode
                  ? 'Votre alerte a été enregistrée sur la plateforme et préparée dans WhatsApp.'
                  : 'WhatsApp a été ouvert avec les informations saisies. Envoyez le message pour nous transmettre votre demande.'}
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1f3d87] text-white text-sm font-semibold rounded-full hover:bg-[#152c63] transition-colors"
              >
                Retour à l&apos;accueil
              </Link>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 lg:p-10">
              {/* Type selection */}
              <div className="mb-8">
                <p className="text-sm font-semibold text-gray-700 mb-4">
                  Type d&apos;urgence <span className="text-red-500">*</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {urgenceTypes.map((u) => {
                    const Icon = u.icon
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setSelectedType(u.id)}
                        className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                          selectedType === u.id
                            ? 'border-[#1f3d87] bg-[#1f3d87]/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                          style={{ background: u.bg }}
                        >
                          <Icon size={18} color={u.color} />
                        </div>
                        <div>
                          <div
                            className={`font-semibold text-sm ${
                              selectedType === u.id ? 'text-[#1f3d87]' : 'text-gray-800'
                            }`}
                          >
                            {u.label}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">{u.desc}</div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Quick info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Votre nom
                  </label>
                  <input
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87] focus:ring-2 focus:ring-[#1f3d87]/30 transition-colors"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Téléphone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={tel}
                    onChange={(e) => setTel(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1f3d87] focus:ring-2 focus:ring-[#1f3d87]/30 transition-colors"
                    placeholder="+243 XXX XXX XXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    <MapPin size={13} className="inline mr-1 text-[#f97316]" />
                    Commune <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={commune}
                    onChange={(e) => setCommune(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white outline-none focus:border-[#1f3d87] focus:ring-2 focus:ring-[#1f3d87]/30 transition-colors"
                  >
                    <option value="">Sélectionner une commune</option>
                    {KINSHASA_COMMUNES.map((cm) => (
                      <option key={cm} value={cm}>{cm}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Information about what the form does */}
              <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-xl mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MessageCircle size={14} className="text-[#f97316]" />
                  Message préparé dans WhatsApp
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={14} className="text-green-600" />
                  Commune facultative
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={14} className="text-green-500" />
                  Envoi confirmé par vous
                </div>
              </div>

              {submitErr && (
                <p role="alert" className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium">
                  {submitErr}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleWhatsAppSubmit}
                  disabled={sending || !tel.trim() || !selectedType || !commune.trim()}
                  className="flex items-center justify-center gap-2 px-7 py-4 bg-[#f97316] text-white font-bold rounded-full hover:bg-[#ea6600] disabled:opacity-50 disabled:cursor-not-allowed transition-all text-base"
                >
                  {sending ? 'Enregistrement...' : 'Envoyer et ouvrir WhatsApp'}
                  <ArrowRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleCall}
                  className="flex items-center justify-center gap-2 px-7 py-4 border-2 border-[#1f3d87] text-[#1f3d87] font-bold rounded-full hover:bg-[#1f3d87]/5 transition-all text-base"
                >
                  <Phone size={18} />
                  Appeler directement
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Safety note */}
      <div className="bg-red-50 border-y border-red-100 py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-red-800 text-sm font-semibold">
            En cas de danger immédiat (incendie, explosion, fuite de gaz), évacuez les lieux et
            contactez d&apos;abord les services de secours officiels. MOSALA MABOKO n&apos;est pas un service de secours.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  )
}
