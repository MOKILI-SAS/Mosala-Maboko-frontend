'use client'

import { useState, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import {
  Zap, Droplets, Hammer, Paintbrush, Wind, Wrench, Package, Settings,
  MapPin, Calendar, Clock, User, CheckCircle, ArrowRight, ArrowLeft,
  Phone, Mail, Navigation,
} from 'lucide-react'

const SERVICES = [
  { id: 'electricite', label: 'Électricité', icon: Zap, color: '#f97316' },
  { id: 'plomberie', label: 'Plomberie & Cuisine', icon: Droplets, color: '#3b82f6' },
  { id: 'carrelage', label: 'Carrelage & Sol', icon: Hammer, color: '#8b5cf6' },
  { id: 'peinture', label: 'Peinture & Décoration', icon: Paintbrush, color: '#10b981' },
  { id: 'froid', label: 'Froid & Climatisation', icon: Wind, color: '#06b6d4' },
  { id: 'fixations', label: 'Fixations & Poses', icon: Wrench, color: '#f59e0b' },
  { id: 'montage', label: 'Montage & Démontage', icon: Package, color: '#ec4899' },
  { id: 'autres', label: 'Autres Services', icon: Settings, color: '#6b7280' },
]

const TRAVAUX_PAR_SERVICE: Record<string, string[]> = {
  electricite: ['Installation Prise', 'Installation Interrupteur', 'Installation Disjoncteur', 'Installation Réglette', 'Installation Brasseur d\'air', 'Détecteur de fumée', 'Dépannage électrique', 'Tableau électrique'],
  plomberie: ['Chauffe-eau', 'Installation hotte', 'Douche complète', 'WC ordinaire', 'WC suspendu', 'Robinetterie', 'Débouchage', 'Fuite d\'eau'],
  carrelage: ['Carrelage sol – entiers', 'Carrelage sol – cassés', 'Carrelage mural', 'Pose de chape', 'Ponçage marbre'],
  peinture: ['Peinture intérieure', 'Peinture extérieure', 'Enduit plâtre', 'Plafond décoratif', 'Papier peint', 'Parquet flottant', 'Home staging'],
  froid: ['Installation split mural', 'Installation split armoire', 'Entretien climatiseur', 'Dépannage fuite gaz'],
  fixations: ['TV murale', 'Étagère murale', 'Miroir mural', 'Tringle à rideaux', 'Applique murale'],
  montage: ['Armoire / Penderie', 'Dressing', 'Lit', 'Canapé', 'Bureau', 'Table', 'Buffet'],
  autres: ['Déménagement', 'Nettoyage', 'Réparations diverses', 'Menuiserie', 'Maçonnerie'],
}

const COMMUNES = [
  'Barumbu', 'Bumbu', 'Bandalungwa', 'Binza', 'Gombe', 'Kalamu', 'Kasa-Vubu',
  'Kimbanseke', 'Kisenso', 'Kitambo', 'Lemba', 'Limete', 'Lingwala', 'Makala',
  'Maluku', 'Masina', 'Matete', 'Mont-Ngafula', 'Ndjili', 'Ngaba', 'Ngaliema',
  'Ngiri-Ngiri', 'Nsele', 'Selembao',
]

const HEURES = Array.from({ length: 13 }, (_, i) => {
  const h = 7 + i
  return { value: String(h).padStart(2, '0') + ':00', label: String(h).padStart(2, '0') + 'h00' }
})

const ETATS_SURFACE = ['Bon état', 'État moyen', 'Mauvais état']
const OCCUPATIONS = ['Meublé et occupé', 'Meublé et inoccupé', 'Vide de mobilier et inoccupé']
const URGENCES = ['Urgent', 'Dans moins de deux semaines', 'Pas de date fixée']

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

export default function ReservationPage() {
  const searchParams = useSearchParams()
  const initialService = searchParams.get('service') || ''
  const initialTravail = searchParams.get('travail') || ''

  const [step, setStep] = useState(initialService ? 1 : 0)
  const [submitted, setSubmitted] = useState(false)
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
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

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
    if (step === 1 && form.travaux.length === 0) errs.travaux = 'Sélectionnez au moins un travail'
    if (step === 2) {
      if (!form.commune) errs.commune = 'La commune est requise'
      if (!form.quartier.trim()) errs.quartier = 'Le quartier est requis'
    }
    if (step === 3 && !form.date) errs.date = 'La date est requise'
    if (step === 4) {
      if (!form.nom.trim()) errs.nom = 'Le nom est requis'
      if (!form.prenom.trim()) errs.prenom = 'Le prénom est requis'
      if (!form.telephone.trim()) errs.telephone = 'Le téléphone est requis'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const next = () => { if (validate()) setStep((s) => Math.min(s + 1, STEPS.length - 1)) }
  const prev = () => setStep((s) => Math.max(s - 1, 0))
  const handleSubmit = () => { if (validate()) setSubmitted(true) }

  const inputClass = (field: string) =>
    `w-full px-4 py-3 border rounded-xl text-sm outline-none transition-colors focus:ring-2 focus:ring-[#1f3d87]/30 ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300 focus:border-[#1f3d87]'
    }`

  const selectedService = SERVICES.find((s) => s.id === form.service)
  const travauxDisponibles = form.service ? TRAVAUX_PAR_SERVICE[form.service] || [] : []

  if (submitted) {
    return (
      <div>
        <Navbar />
        <div className="min-h-[70vh] flex items-center justify-center bg-gray-50">
          <div className="text-center max-w-md mx-auto px-4 py-16">
            <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-green-500" />
            </div>
            <h1 className="text-3xl font-black text-gray-900 mb-3" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
              Réservation envoyée !
            </h1>
            <p className="text-gray-600 leading-relaxed mb-2">
              Votre demande a bien été reçue. MOSALA MABOKO va valider votre demande et vous
              envoyer un devis provisoire sous 2h.
            </p>
            <p className="text-gray-500 text-sm mb-8">
              Confirmation envoyée au : <strong>{form.telephone}</strong>
            </p>

            <div className="bg-[#1f3d87]/5 border border-[#1f3d87]/10 rounded-2xl p-6 text-left mb-8 space-y-3">
              <h3 className="font-bold text-[#1f3d87] text-sm mb-3">Récapitulatif</h3>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Service</span>
                <span className="font-semibold">{selectedService?.label || form.service}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Travaux</span>
                <span className="font-semibold text-right max-w-[60%]">{form.travaux.join(', ')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Commune</span>
                <span className="font-semibold">{form.commune}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Date</span>
                <span className="font-semibold">{form.date} à {form.heure}</span>
              </div>
            </div>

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

      <div className="bg-[#0f1f4a] py-10 lg:py-14">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-black text-white mb-2" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
            Demander une prestation
          </h1>
          <p className="text-white/65 text-sm">Remplissez ce formulaire en quelques étapes. Réponse garantie sous 2h.</p>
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
                      État de la surface / lieu concerné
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
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Occupation du lieu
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

                  {/* Localisation button */}
                  <button
                    type="button"
                    className="flex items-center gap-2 w-full px-4 py-3 border border-dashed border-[#1f3d87]/40 rounded-xl text-[#1f3d87] text-sm font-medium hover:bg-[#1f3d87]/5 transition-colors"
                  >
                    <Navigation size={16} />
                    Utiliser ma position actuelle comme lieu d&apos;intervention
                  </button>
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
                      Délai souhaité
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
                <p className="text-gray-500 text-sm mb-5">Pour confirmer votre réservation et vous envoyer le devis.</p>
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
                  className="flex items-center gap-2 px-6 py-2.5 bg-[#f97316] text-white rounded-xl text-sm font-bold hover:bg-[#ea6600] transition-colors"
                >
                  Confirmer la réservation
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
