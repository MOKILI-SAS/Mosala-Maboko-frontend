'use client'

import { useEffect, useState } from 'react'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import { SITE_CONFIG } from '@/lib/config'
import { ApiError, fetchReferenceList, submitContactMessage, type ReferenceItemDto } from '@/lib/api'
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  CheckCircle,
  ArrowRight,
  Building2,
  User,
} from 'lucide-react'

const contactReasons = [
  'Demande de devis',
  'Question sur un service',
  'Signalement / réclamation',
  'Partenariat entreprise',
  'Devenir technicien',
  'Autre',
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [reasons, setReasons] = useState<Array<{ id: number; label: string }>>(
    contactReasons.map((label, idx) => ({ id: idx + 1, label }))
  )
  const [form, setForm] = useState({
    nom: '',
    email: '',
    telephone: '',
    raisonId: 1,
    message: '',
    type: 'particulier' as 'particulier' | 'entreprise',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    fetchReferenceList('contact_reasons')
      .then((items: ReferenceItemDto[]) => {
        if (items.length > 0) {
          const mapped = items.map((it) => ({
            id: Number(it.id),
            label: String(it.name || it.label || it.code || `Motif #${it.id}`),
          }))
          setReasons(mapped)
          setForm((f) => ({ ...f, raisonId: mapped[0].id }))
        }
      })
      .catch(() => {})
  }, [])

  const update = (key: string, value: string | number) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: '' }))
    setSubmitError('')
  }

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.nom.trim()) errs.nom = 'Votre nom est requis'
    if (!form.telephone.trim()) errs.telephone = 'Un numéro de téléphone est requis'
    if (!form.message.trim()) errs.message = 'Votre message est requis'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate() || sending) return
    setSending(true)
    setSubmitError('')
    try {
      await submitContactMessage({
        type: form.type,
        ...(form.type === 'entreprise' ? { entreprise_nom: form.nom.trim() } : { nom: form.nom.trim() }),
        telephone: form.telephone.trim(),
        email: form.email.trim() || undefined,
        motif_id: form.raisonId || 1,
        message: form.message.trim(),
      })
      setSubmitted(true)
    } catch (err) {
      setSubmitError(
        err instanceof ApiError
          ? err.message
          : 'Impossible de joindre le serveur API pour le moment. Contactez-nous par WhatsApp ou téléphone.'
      )
    } finally {
      setSending(false)
    }
  }

  const inputClass = (field: string) =>
    `w-full px-4 py-3 border rounded-xl text-sm outline-none transition-colors focus:ring-2 focus:ring-[#1f3d87]/30 ${
      errors[field]
        ? 'border-red-400 bg-red-50'
        : 'border-gray-200 bg-white hover:border-gray-300 focus:border-[#1f3d87]'
    }`

  if (submitted) {
    return (
      <div>
        <Navbar />
        <div className="min-h-[70vh] flex items-center justify-center bg-gray-50">
          <div className="text-center max-w-md mx-auto px-4 py-16">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-green-500" />
            </div>
            <h1
              className="text-3xl font-black text-gray-900 mb-3"
              style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
            >
              Message envoyé !
            </h1>
            <p className="text-gray-600 leading-relaxed mb-8">
              Merci de nous avoir contactés. Notre équipe vous répondra dans les meilleurs délais,
              dès que possible pendant les heures d’ouverture du service client.
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1f3d87] text-white font-semibold rounded-full hover:bg-[#152c63] transition-colors"
            >
              Retour à l&apos;accueil
            </a>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div>
      <Navbar />

      {/* Hero */}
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
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-4xl lg:text-5xl font-black text-white mb-4 text-balance"
            style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
          >
            Contactez-nous
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto text-pretty">
            Une question, une réclamation, un partenariat ? Nous sommes là pour vous répondre.
          </p>
        </div>
      </div>

      {/* Contact info bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneE164}`}
              className="flex items-center gap-4 py-5 px-4 hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#f97316]/10 flex items-center justify-center shrink-0">
                <Phone size={18} className="text-[#f97316]" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Téléphone</div>
                <div className="text-sm font-bold text-gray-900">{SITE_CONFIG.contact.phoneDisplay}</div>
              </div>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="flex items-center gap-4 py-5 px-4 hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#1f3d87]/10 flex items-center justify-center shrink-0">
                <Mail size={18} className="text-[#1f3d87]" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Email</div>
                <div className="text-sm font-bold text-gray-900">{SITE_CONFIG.contact.email}</div>
              </div>
            </a>
            <div className="flex items-center gap-4 py-5 px-4">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
                <Clock size={18} className="text-green-600" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Horaires</div>
                <div className="text-sm font-bold text-gray-900">Lun–Sam, 7h–20h</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="py-14 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-14">

            {/* Left: Info */}
            <div className="lg:col-span-1 space-y-6">

              {/* WhatsApp */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3
                  className="font-black text-gray-900 mb-2"
                  style={{ fontFamily: 'Barlow, sans-serif' }}
                >
                  Réponse rapide via WhatsApp
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Pour une réponse encore plus rapide, contactez-nous directement sur WhatsApp.
                  Nos conseillers répondent en quelques minutes.
                </p>
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#25D366] text-white text-sm font-semibold rounded-xl hover:bg-[#20bd5c] transition-colors"
                >
                  <MessageCircle size={16} />
                  Ouvrir WhatsApp
                </a>
              </div>

              {/* Address */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3
                  className="font-black text-gray-900 mb-4"
                  style={{ fontFamily: 'Barlow, sans-serif' }}
                >
                  Siège social
                </h3>
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#f97316] mt-0.5 shrink-0" />
                  <div className="text-sm text-gray-600 leading-relaxed">
                    <p className="font-semibold text-gray-900">MOSALA MABOKO</p>
                    <p>{SITE_CONFIG.legal.registeredOffice}</p>
                    <p className="mt-2 text-gray-500">{SITE_CONFIG.officialDomain}</p>
                  </div>
                </div>
              </div>

              {/* Enterprise */}
              <div
                id="entreprises"
                className="bg-[#1f3d87] rounded-2xl p-6 text-white"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Building2 size={18} className="text-white" />
                  </div>
                  <h3 className="font-black" style={{ fontFamily: 'Barlow, sans-serif' }}>
                    Solutions Entreprises
                  </h3>
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                  Vous avez des besoins réguliers en maintenance ou en travaux pour votre entreprise ?
                  Nous proposons des contrats dédiés aux PME et grandes entreprises.
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-2 text-[#f97316] text-sm font-semibold hover:underline"
                >
                  Contacter notre équipe B2B
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 lg:p-10">
                <h2
                  className="text-2xl font-black text-gray-900 mb-2"
                  style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
                >
                  Envoyez-nous un message
                </h2>
                <p className="text-gray-500 text-sm mb-7">
                  Remplissez ce formulaire pour transmettre votre message à notre équipe.
                </p>

                {/* Type toggle */}
                <div className="flex items-center gap-2 p-1 bg-gray-100 rounded-xl mb-6 w-fit">
                  <button
                    type="button"
                    onClick={() => update('type', 'particulier')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                      form.type === 'particulier'
                        ? 'bg-white text-[#1f3d87] shadow-sm'
                        : 'text-gray-500'
                    }`}
                  >
                    <User size={14} />
                    Particulier
                  </button>
                  <button
                    type="button"
                    onClick={() => update('type', 'entreprise')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                      form.type === 'entreprise'
                        ? 'bg-white text-[#1f3d87] shadow-sm'
                        : 'text-gray-500'
                    }`}
                  >
                    <Building2 size={14} />
                    Entreprise
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        {form.type === 'entreprise' ? 'Nom de l\'entreprise' : 'Votre nom'}{' '}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.nom}
                        onChange={(e) => update('nom', e.target.value)}
                        className={inputClass('nom')}
                        placeholder={form.type === 'entreprise' ? 'Nom de votre entreprise' : 'Votre nom complet'}
                      />
                      {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Téléphone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={form.telephone}
                        onChange={(e) => update('telephone', e.target.value)}
                        className={inputClass('telephone')}
                        placeholder="+243 XXX XXX XXX"
                      />
                      {errors.telephone && <p className="text-red-500 text-xs mt-1">{errors.telephone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Email (facultatif)
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className={inputClass('email')}
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Motif du contact
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {reasons.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => update('raisonId', r.id)}
                          className={`px-3 py-1.5 rounded-full border text-sm font-medium transition-all ${
                            form.raisonId === r.id
                              ? 'border-[#1f3d87] bg-[#1f3d87] text-white'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Votre message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      rows={5}
                      className={`w-full px-4 py-3 border rounded-xl text-sm outline-none resize-none focus:ring-2 focus:ring-[#1f3d87]/30 transition-colors ${
                        errors.message
                          ? 'border-red-400 bg-red-50'
                          : 'border-gray-200 hover:border-gray-300 focus:border-[#1f3d87]'
                      }`}
                      placeholder="Décrivez votre demande, votre question ou votre besoin en détail..."
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  {submitError && (
                    <p role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-[#1f3d87] text-white font-bold rounded-full hover:bg-[#152c63] disabled:opacity-60 transition-all shadow-lg shadow-blue-200 text-base"
                  >
                    {sending ? 'Envoi en cours...' : 'Envoyer le message'}
                    <ArrowRight size={18} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
