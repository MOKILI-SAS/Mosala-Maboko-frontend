'use client'

import { useState, useCallback, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import {
  Zap, Droplets, Hammer, Paintbrush, Wind, Wrench, Package, Sparkles,
  MapPin, Calendar, Clock, User, CheckCircle, ArrowRight, ArrowLeft,
  Phone, Mail,
} from 'lucide-react'
import { SERVICE_CATALOG } from '@/lib/service-catalog'
import { CANONICAL_CATEGORIES, KINSHASA_COMMUNES } from '@/lib/taxonomy'
import { ApiError, createServiceRequest, fetchCategories, type CategoryDto } from '@/lib/api'
import KinshasaMapPicker, { type GeoPoint } from '@/components/mosala/KinshasaMapPicker'

const ICONS = {
  electricite: Zap,
  plomberie: Droplets,
  carrelage: Hammer,
  peinture: Paintbrush,
  froid: Wind,
  fixations: Wrench,
  montage: Package,
  cleaning: Sparkles,
} as const

const SERVICES = SERVICE_CATALOG.map((service) => ({
  id: service.id,
  label: service.label,
  icon: ICONS[service.id],
  color: service.color,
}))

const TRAVAUX_PAR_SERVICE: Record<string, readonly string[]> = Object.fromEntries(
  SERVICE_CATALOG.map((service) => [service.id, service.tasks])
)

const COMMUNES = KINSHASA_COMMUNES

const HEURES = Array.from({ length: 13 }, (_, i) => {
  const h = 7 + i
  return { value: String(h).padStart(2, '0') + ':00', label: String(h).padStart(2, '0') + 'h00' }
})

const ETATS_SURFACE = ['Bon état', 'État moyen', 'Mauvais état']
const OCCUPATIONS = ['Meublé et occupé', 'Meublé et inoccupé', 'Vide de mobilier et inoccupé']
const URGENCES = ['Urgent', 'Dans moins de deux semaines']

const STEPS = [
  { key: 'service', label: 'Service' },
  { key: 'travaux', label: 'Travaux' },
  { key: 'lieu', label: 'Lieu' },
  { key: 'datetime', label: 'Date & Heure' },
  { key: 'client', label: 'Client' },
]

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center justify-between mb-8 relative" aria-label="Progression du formulaire">
      <div className="absolute top-4 left-8 right-8 h-0.5 bg-gray-200" aria-hidden="true" />
      <div
        className="absolute top-4 left-8 h-0.5 bg-[#1f3d87] transition-all duration-500"
        style={{ width: `calc(${(current / (total - 1)) * 100}% - 4rem)` }}
        aria-hidden="true"
      />
      {STEPS.map((step, i) => {
        const isActive = i === current
        const isDone = i < current
        return (
          <div key={step.key} className="relative z-10 flex flex-col items-center gap-1.5">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                isActive ? 'bg-[#1f3d87] border-[#1f3d87] text-white scale-110'
                  : isDone ? 'bg-[#f97316] border-[#f97316] text-white'
                  : 'bg-white border-gray-300 text-gray-400'
              }`}
            >
              {isDone ? <CheckCircle size={14} /> : i + 1}
            </div>
            <span className={`text-xs font-semibold hidden sm:block ${isActive ? 'text-[#1f3d87]' : isDone ? 'text-[#f97316]' : 'text-gray-400'}`}>
              {step.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function ReservationContent() {
  const searchParams = useSearchParams()
  const requestedService = searchParams.get('service') || ''
  const initialService = requestedService === 'autres' ? 'cleaning' : requestedService
  const initialTravail = searchParams.get('travail') || ''

  const [step, setStep] = useState(initialService ? 1 : 0)
  const [form, setForm] = useState({
    service: initialService,
    travaux: initialTravail ? [initialTravail] : [] as string[],
    details: '',
    etatSurface: '',
    occupation: '',
    urgence: '',
    // Lieu
    commune: '',
    quartier: '',
    avenue: '',
    numero: '',
    geo: null as GeoPoint | null,
    // Datetime
    date: '',
    heure: '08:00',
    // Client
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    contactTiers: false,
    nomTiers: '',
    telephoneTiers: '',
    acceptedTerms: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [apiCategories, setApiCategories] = useState<CategoryDto[]>([])
  const [catalogError, setCatalogError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [saving, setSaving] = useState(false)
  const [createdRequest, setCreatedRequest] = useState<string | null>(null)

  useEffect(() => {
    fetchCategories().then(setApiCategories).catch(() => {
      setCatalogError('Le catalogue du serveur est indisponible. Réessayez plus tard ou contactez-nous.')
    })
  }, [])

  const update = useCallback((key: string, value: unknown) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: '' }))
  }, [])

  const toggleTravail = (val: string) => {
    setForm((f) => ({
      ...f,
      travaux: f.travaux.includes(val) ? f.travaux.filter((x) => x !== val) : [...f.travaux, val],
    }))
  }

  const validate = () => {
    const errs: Record<string, string> = {}
    if (step === 0 && !form.service) errs.service = 'Sélectionnez un service'
    if (step === 1) {
      if (form.travaux.length === 0) errs.travaux = 'Sélectionnez au moins un travail'
      if (!form.etatSurface) errs.etatSurface = 'Indiquez l’état de la surface'
      if (!form.occupation) errs.occupation = 'Indiquez si le lieu est occupé'
    }
    if (step === 2) {
      if (!form.commune) errs.commune = 'La commune est requise'
      if (!form.quartier.trim()) errs.quartier = 'Le quartier est requis'
    }
    if (step === 3) {
      if (!form.date) errs.date = 'La date est requise'
      if (!form.urgence) errs.urgence = 'Sélectionnez le délai souhaité'
    }
    if (step === 4) {
      if (!form.nom.trim()) errs.nom = 'Le nom est requis'
      if (!form.prenom.trim()) errs.prenom = 'Le prénom est requis'
      if (!form.telephone.trim()) errs.telephone = 'Le téléphone est requis'
      if (!form.acceptedTerms) errs.acceptedTerms = 'Vous devez accepter les conditions d’utilisation pour envoyer la demande'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const next = () => { if (validate()) setStep((s) => Math.min(s + 1, STEPS.length - 1)) }
  const prev = () => setStep((s) => Math.max(s - 1, 0))
  const handleSubmit = async () => {
    if (!validate() || saving) return
    setSubmitError('')
    const selectedCatalogService = SERVICE_CATALOG.find((service) => service.id === form.service)
    const canonicalCategory = CANONICAL_CATEGORIES.find((category) => category.name === selectedCatalogService?.label)
    const apiCategory = canonicalCategory && apiCategories.find((category) => Number(category.id) === canonicalCategory.id)
    const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
    const subServiceIds = form.travaux.map((label) => apiCategory?.sub_categories?.find((item) => normalize(item.name) === normalize(label))?.id)
    if (subServiceIds.some((id) => !id)) {
      setSubmitError('Le catalogue de services du serveur doit être synchronisé avant cette réservation. Contactez-nous par téléphone ou WhatsApp pour cette demande.')
      return
    }

    setSaving(true)
    try {
      const result = await createServiceRequest({
        sub_service_ids: subServiceIds as number[],
        surface_state_id: ETATS_SURFACE.indexOf(form.etatSurface) + 1,
        occupation_id: OCCUPATIONS.indexOf(form.occupation) + 1,
        desired_delay_id: URGENCES.indexOf(form.urgence) + 1,
        preferred_date: form.date,
        preferred_time: form.heure,
        location_commune: form.commune,
        location_quartier: form.quartier.trim(),
        location_avenue: form.avenue.trim() || undefined,
        location_numero: form.numero.trim() || undefined,
        latitude: form.geo?.latitude,
        longitude: form.geo?.longitude,
        location_accuracy_m: form.geo?.accuracy,
        location_source: form.geo ? form.geo.source : 'manual',
        alternative_contact_name: form.contactTiers ? form.nomTiers.trim() || undefined : undefined,
        alternative_contact_phone: form.contactTiers ? form.telephoneTiers.trim() || undefined : undefined,
        main_contact_name: `${form.prenom.trim()} ${form.nom.trim()}`,
        main_contact_phone: form.telephone.trim(),
        main_contact_email: form.email.trim() || undefined,
        additional_info: [form.details.trim(), `État du lieu : ${form.etatSurface}`, `Occupation : ${form.occupation}`].filter(Boolean).join('\n'),
      })
      setCreatedRequest(result.unique_code)
    } catch (error) {
      setSubmitError(error instanceof ApiError ? error.message : 'La demande n’a pas pu être enregistrée. Réessayez ou contactez-nous par téléphone.')
    } finally {
      setSaving(false)
    }
  }

  const inputClass = (field: string) =>
    `w-full px-4 py-3 border rounded-xl text-sm outline-none transition-colors focus:ring-2 focus:ring-[#1f3d87]/30 ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300 focus:border-[#1f3d87]'
    }`

  const selectedService = SERVICES.find((s) => s.id === form.service)
  const travauxDisponibles = form.service ? TRAVAUX_PAR_SERVICE[form.service] || [] : []

  if (createdRequest) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-xl px-4 py-16 text-center">
          <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm sm:p-10">
            <CheckCircle size={48} className="mx-auto mb-4 text-green-600" />
            <h1 className="text-2xl font-black text-gray-900">Votre demande est enregistrée</h1>
            <p className="mt-3 text-gray-600">Référence à conserver :</p>
            <p className="mt-1 text-xl font-bold text-[#1f3d87]">{createdRequest}</p>
            <p className="mt-4 text-sm text-gray-500">La disponibilité et le coût seront confirmés avant intervention.</p>
            <Link href="/" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1f3d87] px-6 py-3 font-semibold text-white">Retour à l’accueil</Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div>
      <Navbar />

      <div className="bg-[#0f1f4a] py-10 lg:py-14">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-black text-white mb-2" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Demander une prestation
          </h1>
          <p className="text-white/65 text-sm">Décrivez votre besoin, votre adresse et vos disponibilités. Vous pouvez envoyer une demande sans créer de compte.</p>
        </div>
      </div>

      <div className="bg-gray-50 py-10 lg:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {/* Step indicator */}
          <StepIndicator current={step} total={STEPS.length} />

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 lg:p-8">
            {/* Step 0: Service */}
            {step === 0 && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Quel service souhaitez-vous ?
                </h2>
                <p className="text-gray-500 text-sm mb-6">Sélectionnez une catégorie de service.</p>
                <div className="grid grid-cols-2 gap-3">
                  {SERVICES.map((s) => {
                    const Icon = s.icon
                    const isSelected = form.service === s.id
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => update('service', s.id)}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                          isSelected
                            ? 'border-[#1f3d87] bg-[#1f3d87]/5'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{ background: `${s.color}15` }}
                        >
                          <Icon size={20} color={s.color} />
                        </div>
                        <span className={`text-sm font-semibold ${isSelected ? 'text-[#1f3d87]' : 'text-gray-700'}`}>
                          {s.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
                {errors.service && <p className="text-red-500 text-xs mt-3">{errors.service}</p>}
              </div>
            )}

            {/* Step 1: Travaux */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-1" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Spécifiez les travaux
                </h2>
                <p className="text-gray-500 text-sm mb-5">Sélectionnez un ou plusieurs travaux à effectuer.</p>
                {catalogError && <p role="alert" className="mb-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">{catalogError}</p>}

                <div className="space-y-2 mb-5">
                  {travauxDisponibles.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => toggleTravail(t)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${
                        form.travaux.includes(t)
                          ? 'border-[#1f3d87] bg-[#1f3d87]/5 text-[#1f3d87]'
                          : 'border-gray-200 text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${form.travaux.includes(t) ? 'border-[#1f3d87] bg-[#1f3d87]' : 'border-gray-300'}`}>
                        {form.travaux.includes(t) && <CheckCircle size={12} className="text-white" />}
                      </div>
                      <span className="text-sm font-medium flex-1">{t}</span>
                    </button>
                  ))}
                </div>
                {errors.travaux && <p className="text-red-500 text-xs mb-3">{errors.travaux}</p>}

                {/* Context questions */}
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      État de la surface / lieu concerné <span className="text-red-500">*</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {ETATS_SURFACE.map((e) => (
                        <button
                          key={e}
                          type="button"
                          onClick={() => update('etatSurface', e)}
                          className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                            form.etatSurface === e
                              ? 'border-[#1f3d87] bg-[#1f3d87]/5 text-[#1f3d87]'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {e}
                        </button>
                      ))}
                    </div>
                    {errors.etatSurface && <p className="mt-1 text-xs text-red-500">{errors.etatSurface}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Occupation du lieu <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-2">
                      {OCCUPATIONS.map((o) => (
                        <button
                          key={o}
                          type="button"
                          onClick={() => update('occupation', o)}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition-all text-left ${
                            form.occupation === o
                              ? 'border-[#1f3d87] bg-[#1f3d87]/5 text-[#1f3d87]'
                              : 'border-gray-200 text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${form.occupation === o ? 'border-[#1f3d87]' : 'border-gray-300'}`}>
                            {form.occupation === o && <div className="w-2 h-2 rounded-full bg-[#1f3d87]" />}
                          </div>
                          {o}
                        </button>
                      ))}
                    </div>
                    {errors.occupation && <p className="mt-1 text-xs text-red-500">{errors.occupation}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Informations supplémentaires (facultatif)
                    </label>
                    <textarea
                      value={form.details}
                      onChange={(e) => update('details', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none resize-none focus:border-[#1f3d87] focus:ring-2 focus:ring-[#1f3d87]/30 transition-colors"
                      placeholder="Précisez les dimensions, accès, matériaux souhaités, etc."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Lieu */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-1" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Lieu d&apos;intervention
                </h2>
                <p className="text-gray-500 text-sm mb-5">Indiquez l&apos;adresse complète où les travaux seront effectués.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      <MapPin size={14} className="inline mr-1 text-[#f97316]" />
                      Commune (Kinshasa) <span className="text-red-500">*</span>
                    </label>
                    <select value={form.commune} onChange={(e) => update('commune', e.target.value)} className={inputClass('commune')}>
                      <option value="">Sélectionner une commune</option>
                      {COMMUNES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.commune && <p className="text-red-500 text-xs mt-1">{errors.commune}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Quartier <span className="text-red-500">*</span>
                    </label>
                    <input type="text" value={form.quartier} onChange={(e) => update('quartier', e.target.value)} className={inputClass('quartier')} placeholder="Nom du quartier" />
                    {errors.quartier && <p className="text-red-500 text-xs mt-1">{errors.quartier}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Avenue / Rue</label>
                      <input type="text" value={form.avenue} onChange={(e) => update('avenue', e.target.value)} className={inputClass('avenue')} placeholder="Nom de l'avenue" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Numéro de parcelle</label>
                      <input type="text" value={form.numero} onChange={(e) => update('numero', e.target.value)} className={inputClass('numero')} placeholder="N°" />
                    </div>
                  </div>

                  {/* Carte libre OpenStreetMap + GPS optionnel */}
                  <div className="pt-1">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Localisation sur carte (facultatif)
                    </label>
                    <KinshasaMapPicker
                      value={form.geo}
                      onChange={(pt) => update('geo', pt)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Date & Heure */}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-1" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Date & Heure souhaitée
                </h2>
                <p className="text-gray-500 text-sm mb-5">Choisissez quand vous souhaitez que le technicien intervienne.</p>
                <div className="space-y-5">
                  {/* Urgence */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Délai souhaité <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-2">
                      {URGENCES.map((u) => (
                        <button
                          key={u}
                          type="button"
                          onClick={() => update('urgence', u)}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium text-left transition-all ${
                            form.urgence === u
                              ? 'border-[#f97316] bg-[#f97316]/5 text-[#f97316]'
                              : 'border-gray-200 text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${form.urgence === u ? 'border-[#f97316]' : 'border-gray-300'}`}>
                            {form.urgence === u && <div className="w-2 h-2 rounded-full bg-[#f97316]" />}
                          </div>
                          {u === 'Urgent' && <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-semibold ml-1">URGENT</span>}
                          {u}
                        </button>
                      ))}
                    </div>
                    {errors.urgence && <p className="mt-1 text-xs text-red-500">{errors.urgence}</p>}
                  </div>

                  {/* Date picker */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      <Calendar size={14} className="inline mr-1 text-[#1f3d87]" />
                      Date préférée <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => update('date', e.target.value)}
                      className={inputClass('date')}
                    />
                    {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                  </div>

                  {/* Heure */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Clock size={14} className="inline mr-1 text-[#1f3d87]" />
                      Heure préférée
                    </label>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                      {HEURES.map((h) => (
                        <button
                          key={h.value}
                          type="button"
                          onClick={() => update('heure', h.value)}
                          className={`py-2.5 rounded-xl border text-sm font-medium transition-all text-center ${
                            form.heure === h.value
                              ? 'border-[#1f3d87] bg-[#1f3d87] text-white'
                              : 'border-gray-200 text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          {h.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Client */}
            {step === 4 && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-1" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Vos coordonnées
                </h2>
                <p className="text-gray-500 text-sm mb-5">Pour enregistrer la demande et nous permettre de vous contacter.</p>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        <User size={13} className="inline mr-1" />
                        Nom <span className="text-red-500">*</span>
                      </label>
                      <input type="text" value={form.nom} onChange={(e) => update('nom', e.target.value)} className={inputClass('nom')} placeholder="Votre nom" />
                      {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Prénom <span className="text-red-500">*</span>
                      </label>
                      <input type="text" value={form.prenom} onChange={(e) => update('prenom', e.target.value)} className={inputClass('prenom')} placeholder="Votre prénom" />
                      {errors.prenom && <p className="text-red-500 text-xs mt-1">{errors.prenom}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      <Phone size={13} className="inline mr-1 text-[#f97316]" />
                      Téléphone <span className="text-red-500">*</span>
                    </label>
                    <input type="tel" value={form.telephone} onChange={(e) => update('telephone', e.target.value)} className={inputClass('telephone')} placeholder="+243 XXX XXX XXX" />
                    {errors.telephone && <p className="text-red-500 text-xs mt-1">{errors.telephone}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      <Mail size={13} className="inline mr-1 text-[#1f3d87]" />
                      Email (facultatif)
                    </label>
                    <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} className={inputClass('email')} placeholder="votre@email.com" />
                  </div>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3 text-sm text-gray-700">
                      <input
                        type="checkbox"
                        checked={form.acceptedTerms}
                        onChange={(e) => update('acceptedTerms', e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#1f3d87]"
                      />
                      <span>J’ai lu et j’accepte les <Link href="/cgu" target="_blank" className="font-semibold text-[#1f3d87] underline">conditions d’utilisation</Link>.</span>
                    </label>
                    {errors.acceptedTerms && <p className="mt-1 text-xs text-red-500">{errors.acceptedTerms}</p>}
                  </div>

                  {/* Contact tiers */}
                  <div>
                    <button
                      type="button"
                      onClick={() => update('contactTiers', !form.contactTiers)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all text-left ${form.contactTiers ? 'border-[#1f3d87] bg-[#1f3d87]/5' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${form.contactTiers ? 'border-[#1f3d87] bg-[#1f3d87]' : 'border-gray-300'}`}>
                        {form.contactTiers && <CheckCircle size={12} className="text-white" />}
                      </div>
                      <span className="text-sm text-gray-700">Le contact sur place est une autre personne</span>
                    </button>

                    {form.contactTiers && (
                      <div className="mt-3 grid grid-cols-2 gap-3 pl-2">
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-1">Nom du contact</label>
                          <input type="text" value={form.nomTiers} onChange={(e) => update('nomTiers', e.target.value)} className={inputClass('nomTiers')} placeholder="Nom complet" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-1">Téléphone du contact</label>
                          <input type="tel" value={form.telephoneTiers} onChange={(e) => update('telephoneTiers', e.target.value)} className={inputClass('telephoneTiers')} placeholder="+243 XXX XXX XXX" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Summary */}
                  <div className="bg-[#f97316]/5 border border-[#f97316]/20 rounded-xl p-4 mt-2">
                    <h3 className="text-sm font-bold text-[#f97316] mb-2">Récapitulatif de votre demande</h3>
                    <div className="space-y-1.5 text-xs text-gray-700">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Service</span>
                        <span className="font-semibold">{selectedService?.label || form.service}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Travaux</span>
                        <span className="font-semibold text-right max-w-[60%]">{form.travaux.join(', ') || '—'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Commune</span>
                        <span className="font-semibold">{form.commune || '—'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Date</span>
                        <span className="font-semibold">{form.date || '—'} {form.date ? `à ${form.heure}` : ''}</span>
                      </div>
                    </div>
                  </div>
                  {submitError && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{submitError}</p>}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={prev}
                disabled={step === 0}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${step === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}
              >
                <ArrowLeft size={16} />
                Précédent
              </button>
              <span className="text-xs text-gray-400 hidden sm:block">
                {step + 1} / {STEPS.length}
              </span>
              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={next}
                  className="flex items-center gap-2 px-6 py-2.5 bg-[#1f3d87] text-white rounded-xl text-sm font-semibold hover:bg-[#152c63] transition-colors"
                >
                  Suivant
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2.5 bg-[#f97316] text-white rounded-xl text-sm font-bold hover:bg-[#ea6600] transition-colors"
                >
                  {saving ? 'Enregistrement…' : 'Envoyer la demande'}
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default function ReservationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-[#1f3d87] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ReservationContent />
    </Suspense>
  )
}
