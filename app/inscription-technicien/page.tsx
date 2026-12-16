'use client'

import { useState } from 'react'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import { User, Briefcase, MapPin, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react'
import { ApiError, submitArtisanApplication } from '@/lib/api'
import { KINSHASA_COMMUNES } from '@/lib/taxonomy'

const STEPS = [
  { label: 'Identité', icon: User, key: 'identity' },
  { label: 'Expertise', icon: Briefcase, key: 'expertise' },
  { label: 'Localisation', icon: MapPin, key: 'location' },
  { label: 'Confirmation', icon: CheckCircle, key: 'confirm' },
]

const DOMAINES = [
  { id: 'electricite', label: 'Électricité' },
  { id: 'plomberie', label: 'Plomberie & Cuisine' },
  { id: 'carrelage', label: 'Carrelage' },
  { id: 'peinture', label: 'Peinture, décoration & ébénisterie' },
  { id: 'froid', label: 'Froid & Climatisation' },
  { id: 'fixations', label: "Fixations d'objets" },
  { id: 'montage', label: 'Montage – Démontage de meubles' },
  { id: 'cleaning', label: 'Cleaning' },
]

const COMMUNES_KINSHASA = KINSHASA_COMMUNES

const NIVEAUX_TECH = [
  { value: 'base', label: 'Niveau de base (utilisation courante)' },
  { value: 'intermediaire', label: 'Intermédiaire (smartphone, applications)' },
  { value: 'avance', label: 'Avancé (internet, email, GPS)' },
]

const LANGUES = ['Français', 'Lingala', 'Swahili', 'Tshiluba', 'Kikongo', 'Anglais']
const EXPERIENCES = ['Moins d\'1 an', '1–3 ans', '3–5 ans', '5–10 ans', 'Plus de 10 ans']
const DOMAIN_CATEGORY_IDS: Record<string, number> = {
  electricite: 1,
  plomberie: 2,
  carrelage: 3,
  peinture: 4,
  froid: 5,
  fixations: 6,
  montage: 7,
  cleaning: 8,
}
const LANGUAGE_IDS: Record<string, number> = {
  Français: 1,
  Lingala: 2,
  Swahili: 3,
  Tshiluba: 4,
  Kikongo: 5,
  Anglais: 6,
}

export default function InscriptionTechnicienPage() {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [form, setForm] = useState({
    // Identity
    nom: '',
    prenom: '',
    sexe: '',
    telephone: '',
    email: '',
    dateNaissance: '',
    // Expertise
    domaines: [] as string[],
    experience: '',
    langues: [] as string[],
    niveauTech: '',
    description: '',
    // Location
    province: 'Kinshasa',
    commune: '',
    quartier: '',
    avenue: '',
    numero: '',
    // Terms
    acceptTerms: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const update = (key: string, value: unknown) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: '' }))
  }

  const toggleArray = (key: 'domaines' | 'langues', val: string) => {
    setForm((f) => {
      const arr = f[key] as string[]
      return {
        ...f,
        [key]: arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val],
      }
    })
  }

  const validate = () => {
    const errs: Record<string, string> = {}
    if (step === 0) {
      if (!form.nom.trim()) errs.nom = 'Le nom est requis'
      if (!form.prenom.trim()) errs.prenom = 'Le prénom est requis'
      if (!form.sexe) errs.sexe = 'Le sexe est requis'
      if (!form.telephone.trim()) errs.telephone = 'Le téléphone est requis'
    }
    if (step === 1) {
      if (form.domaines.length === 0) errs.domaines = 'Sélectionnez au moins un domaine'
      if (!form.experience) errs.experience = "L'expérience est requise"
      if (!form.niveauTech) errs.niveauTech = 'Indiquez votre niveau avec les outils numériques'
    }
    if (step === 2) {
      if (!form.commune) errs.commune = 'La commune est requise'
      if (!form.quartier.trim()) errs.quartier = 'Le quartier est requis'
    }
    if (step === 3) {
      if (!form.acceptTerms) errs.acceptTerms = 'Vous devez accepter les conditions'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const next = () => {
    if (validate()) setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }

  const prev = () => setStep((s) => Math.max(s - 1, 0))

  const handleSubmit = async () => {
    if (!validate() || submitting) return
    setSubmitting(true)
    setSubmitError('')
    try {
      await submitArtisanApplication({
        nom: form.nom.trim(),
        prenom: form.prenom.trim(),
        telephone: form.telephone.trim(),
        email: form.email.trim() || undefined,
        sexe: form.sexe || undefined,
        date_naissance: form.dateNaissance || undefined,
        years_of_experience_id: EXPERIENCES.indexOf(form.experience) + 1,
        technology_level_id: NIVEAUX_TECH.findIndex((level) => level.value === form.niveauTech) + 1,
        experience_description: form.description.trim() || undefined,
        province: form.province,
        commune: form.commune,
        quartier: form.quartier.trim(),
        avenue: form.avenue.trim() || undefined,
        numero: form.numero.trim() || undefined,
        category_ids: form.domaines.map((id) => DOMAIN_CATEGORY_IDS[id]).filter(Boolean),
        language_ids: form.langues.map((language) => LANGUAGE_IDS[language]).filter(Boolean),
      })
      setSubmitted(true)
    } catch (error) {
      setSubmitError(error instanceof ApiError ? error.message : 'Votre candidature n’a pas pu être enregistrée. Réessayez ou contactez-nous par téléphone.')
    } finally {
      setSubmitting(false)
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
            <h1 className="text-3xl font-black text-gray-900 mb-3" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
              Candidature enregistrée
            </h1>
            <p className="text-gray-600 leading-relaxed mb-6">
              Votre candidature a été transmise à l’équipe MOSALA MABOKO. Elle sera étudiée avant toute mise en relation.
            </p>
            <div className="bg-[#1f3d87]/5 border border-[#1f3d87]/20 rounded-xl p-4 text-sm text-[#1f3d87] text-left mb-8">
              <p className="font-semibold mb-2">Prochaines étapes :</p>
              <ul className="space-y-1 text-sm">
                <li className="flex items-center gap-2"><ArrowRight size={12} />Vérification des informations transmises</li>
                <li className="flex items-center gap-2"><ArrowRight size={12} />Prise de contact si des précisions sont nécessaires</li>
                <li className="flex items-center gap-2"><ArrowRight size={12} />Confirmation avant toute mise en relation</li>
              </ul>
            </div>
            <a href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-[#1f3d87] text-white font-semibold rounded-full hover:bg-[#152c63] transition-colors">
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
      <div className="bg-[#0f1f4a] py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1
            className="text-3xl lg:text-4xl font-black text-white mb-3 text-balance"
            style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
          >
            Devenir Technicien{' '}
            <span className="text-[#f97316]">MOSALA MABOKO</span>
          </h1>
          <p className="text-white/70 text-base max-w-xl mx-auto">
            Présentez vos domaines de travail et vos zones d’intervention à Kinshasa.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 py-12 lg:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {/* Steps indicator */}
          <div className="flex items-center justify-between mb-10 relative">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200" aria-hidden="true" />
            {STEPS.map((s, i) => {
              const Icon = s.icon
              const isActive = i === step
              const isDone = i < step
              return (
                <div key={s.key} className="relative flex flex-col items-center gap-2 z-10">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      isActive
                        ? 'bg-[#1f3d87] border-[#1f3d87] text-white'
                        : isDone
                        ? 'bg-[#f97316] border-[#f97316] text-white'
                        : 'bg-white border-gray-300 text-gray-400'
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <span className={`text-xs font-semibold hidden sm:block ${isActive ? 'text-[#1f3d87]' : isDone ? 'text-[#f97316]' : 'text-gray-400'}`}>
                    {s.label}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Form card */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 lg:p-8">
            {/* Step 0: Identity */}
            {step === 0 && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Vos informations personnelles
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Nom <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.nom}
                      onChange={(e) => update('nom', e.target.value)}
                      className={inputClass('nom')}
                      placeholder="Votre nom de famille"
                    />
                    {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Prénom <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.prenom}
                      onChange={(e) => update('prenom', e.target.value)}
                      className={inputClass('prenom')}
                      placeholder="Votre prénom"
                    />
                    {errors.prenom && <p className="text-red-500 text-xs mt-1">{errors.prenom}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Sexe <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={form.sexe}
                      onChange={(e) => update('sexe', e.target.value)}
                      className={inputClass('sexe')}
                    >
                      <option value="">Sélectionner</option>
                      <option value="M">Masculin</option>
                      <option value="F">Féminin</option>
                    </select>
                    {errors.sexe && <p className="text-red-500 text-xs mt-1">{errors.sexe}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Date de naissance
                    </label>
                    <input
                      type="date"
                      value={form.dateNaissance}
                      onChange={(e) => update('dateNaissance', e.target.value)}
                      className={inputClass('dateNaissance')}
                    />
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
                </div>

              </div>
            )}

            {/* Step 1: Expertise */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Votre domaine d&apos;expertise
                </h2>
                <div className="space-y-6">
                  {/* Domaines */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Domaines professionnels <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {DOMAINES.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => toggleArray('domaines', d.id)}
                          className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all text-left ${
                            form.domaines.includes(d.id)
                              ? 'border-[#1f3d87] bg-[#1f3d87]/5 text-[#1f3d87]'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 ${form.domaines.includes(d.id) ? 'border-[#1f3d87] bg-[#1f3d87]' : 'border-gray-300'}`}>
                            {form.domaines.includes(d.id) && <CheckCircle size={10} className="text-white" />}
                          </div>
                          {d.label}
                        </button>
                      ))}
                    </div>
                    {errors.domaines && <p className="text-red-500 text-xs mt-2">{errors.domaines}</p>}
                  </div>

                  {/* Experience */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Années d&apos;expérience <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {EXPERIENCES.map((exp) => (
                        <button
                          key={exp}
                          type="button"
                          onClick={() => update('experience', exp)}
                          className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                            form.experience === exp
                              ? 'border-[#f97316] bg-[#f97316]/5 text-[#f97316]'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {exp}
                        </button>
                      ))}
                    </div>
                    {errors.experience && <p className="text-red-500 text-xs mt-2">{errors.experience}</p>}
                  </div>

                  {/* Langues */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Langues parlées
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {LANGUES.map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => toggleArray('langues', lang)}
                          className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                            form.langues.includes(lang)
                              ? 'border-[#1f3d87] bg-[#1f3d87] text-white'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Niveau tech */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Niveau technologique <span className="text-red-500">*</span>
                    </label>
                    <div className="space-y-2">
                      {NIVEAUX_TECH.map((n) => (
                        <button
                          key={n.value}
                          type="button"
                          onClick={() => update('niveauTech', n.value)}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition-all text-left ${
                            form.niveauTech === n.value
                              ? 'border-[#1f3d87] bg-[#1f3d87]/5 text-[#1f3d87]'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${form.niveauTech === n.value ? 'border-[#1f3d87]' : 'border-gray-300'}`}>
                            {form.niveauTech === n.value && <div className="w-2 h-2 rounded-full bg-[#1f3d87]" />}
                          </div>
                          {n.label}
                        </button>
                      ))}
                    </div>
                    {errors.niveauTech && <p className="text-red-500 text-xs mt-2">{errors.niveauTech}</p>}
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Décrivez votre expérience (facultatif)
                    </label>
                    <textarea
                      value={form.description}
                      onChange={(e) => update('description', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none resize-none focus:border-[#1f3d87] focus:ring-2 focus:ring-[#1f3d87]/30 transition-colors"
                      placeholder="Ex: 5 ans d'expérience en installation électrique résidentielle et commerciale..."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Location */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Zone d&apos;intervention
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Province</label>
                    <select
                      value={form.province}
                      onChange={(e) => update('province', e.target.value)}
                      className={inputClass('province')}
                    >
                      <option value="Kinshasa">Kinshasa</option>
                      <option value="Lubumbashi">Lubumbashi</option>
                      <option value="Goma">Goma</option>
                      <option value="Autre">Autre province</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Commune <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={form.commune}
                      onChange={(e) => update('commune', e.target.value)}
                      className={inputClass('commune')}
                    >
                      <option value="">Sélectionner une commune</option>
                      {COMMUNES_KINSHASA.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {errors.commune && <p className="text-red-500 text-xs mt-1">{errors.commune}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Quartier <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.quartier}
                      onChange={(e) => update('quartier', e.target.value)}
                      className={inputClass('quartier')}
                      placeholder="Nom du quartier"
                    />
                    {errors.quartier && <p className="text-red-500 text-xs mt-1">{errors.quartier}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Avenue / Rue</label>
                      <input
                        type="text"
                        value={form.avenue}
                        onChange={(e) => update('avenue', e.target.value)}
                        className={inputClass('avenue')}
                        placeholder="Nom de l'avenue"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Numéro</label>
                      <input
                        type="text"
                        value={form.numero}
                        onChange={(e) => update('numero', e.target.value)}
                        className={inputClass('numero')}
                        placeholder="N° de parcelle"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Barlow, sans-serif' }}>
                  Récapitulatif & Confirmation
                </h2>
                <div className="space-y-4 mb-6">
                  {/* Summary */}
                  <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Nom complet</span>
                      <span className="font-semibold text-gray-900">{form.prenom} {form.nom}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Téléphone</span>
                      <span className="font-semibold text-gray-900">{form.telephone}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Domaines</span>
                      <span className="font-semibold text-gray-900 text-right max-w-[60%]">
                        {form.domaines.map(d => DOMAINES.find(x => x.id === d)?.label).join(', ') || '—'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Expérience</span>
                      <span className="font-semibold text-gray-900">{form.experience || '—'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Commune</span>
                      <span className="font-semibold text-gray-900">{form.commune || '—'}</span>
                    </div>
                  </div>

                  {/* Info box */}
                  <div className="bg-[#1f3d87]/5 border border-[#1f3d87]/20 rounded-xl p-4 text-sm text-[#1f3d87]">
                    <p className="font-semibold mb-1">Processus après soumission :</p>
                    <p className="text-sm leading-relaxed">
                      L’équipe examinera les informations avant toute mise en relation. La disponibilité, les conditions et les prochaines étapes seront précisées au candidat.
                    </p>
                  </div>

                  {/* Terms */}
                  <button
                    type="button"
                    onClick={() => update('acceptTerms', !form.acceptTerms)}
                    className={`w-full flex items-start gap-3 p-4 rounded-xl border text-left transition-colors ${
                      form.acceptTerms ? 'border-[#1f3d87] bg-[#1f3d87]/5' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 shrink-0 ${form.acceptTerms ? 'border-[#1f3d87] bg-[#1f3d87]' : 'border-gray-300'}`}>
                      {form.acceptTerms && <CheckCircle size={12} className="text-white" />}
                    </div>
                    <span className="text-sm text-gray-700">
                      J&apos;accepte les{' '}
                      <span className="text-[#1f3d87] font-semibold">conditions d&apos;utilisation</span>
                      {' '}et la{' '}
                      <span className="text-[#1f3d87] font-semibold">politique de confidentialité</span>
                      {' '}de MOSALA MABOKO.
                    </span>
                  </button>
                  {errors.acceptTerms && <p className="text-red-500 text-xs">{errors.acceptTerms}</p>}
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            {submitError && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{submitError}</p>}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={prev}
                disabled={step === 0}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  step === 0
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <ArrowLeft size={16} />
                Précédent
              </button>

              <span className="text-xs text-gray-400 hidden sm:block">
                Étape {step + 1} sur {STEPS.length}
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
                  disabled={submitting}
                  className="flex items-center gap-2 px-6 py-2.5 bg-[#f97316] text-white rounded-xl text-sm font-bold hover:bg-[#ea6600] disabled:opacity-60 transition-colors"
                >
                  {submitting ? 'Envoi…' : 'Soumettre ma candidature'}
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
