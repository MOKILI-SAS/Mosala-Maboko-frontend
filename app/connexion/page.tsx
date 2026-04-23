'use client'

import { useState, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import {
  Eye, EyeOff, Phone, Mail, Lock, ArrowRight,
  CheckCircle, Zap,
} from 'lucide-react'
import MosalaLogo from '@/components/mosala/MosalaLogo'

function ConnexionContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const action = searchParams.get('action')
  const redirect = searchParams.get('redirect') || '/dashboard/user'

  const [tab, setTab] = useState<'login' | 'register'>('register')
  const [showPwd, setShowPwd] = useState(false)
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [registerForm, setRegisterForm] = useState({
    nom: '', prenom: '', telephone: '', email: '', password: '', confirmPassword: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const inputClass = (field: string) =>
    `w-full px-4 py-3 border rounded-xl text-sm outline-none transition-colors focus:ring-2 focus:ring-[#1f3d87]/20 ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-[#1f3d87]'
    }`

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!loginForm.email) errs.email = 'Email requis'
    if (!loginForm.password) errs.password = 'Mot de passe requis'
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      router.push(redirect)
    }
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!registerForm.nom.trim()) errs.nom = 'Nom requis'
    if (!registerForm.prenom.trim()) errs.prenom = 'Prénom requis'
    if (!registerForm.telephone.trim()) errs.telephone = 'Téléphone requis'
    if (!registerForm.email.trim()) errs.email = 'Email requis'
    if (!registerForm.password) errs.password = 'Mot de passe requis'
    else if (registerForm.password.length < 6) errs.password = 'Minimum 6 caractères'
    if (registerForm.password !== registerForm.confirmPassword) errs.confirmPassword = 'Mots de passe différents'
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      router.push(redirect)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">

          {/* Context banner when coming from reservation */}
          {action === 'reservation' && (
            <div className="mb-6 bg-[#1f3d87] text-white rounded-2xl p-4 flex items-start gap-3">
              <CheckCircle size={20} className="shrink-0 mt-0.5 text-[#f97316]" />
              <div>
                <p className="font-semibold text-sm">Votre demande est prête !</p>
                <p className="text-white/75 text-xs mt-0.5">
                  Créez un compte ou connectez-vous pour finaliser votre réservation et suivre son avancement en temps réel.
                </p>
              </div>
            </div>
          )}

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="bg-[#0f1f4a] px-6 pt-8 pb-6 text-center">
              <div className="flex justify-center mb-4">
                <MosalaLogo size="sm" colorScheme="white" />
              </div>
              <p className="text-white/65 text-sm">
                {action === 'reservation'
                  ? 'Finalisez votre réservation'
                  : 'Accédez à votre espace personnel'}
              </p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-100">
              <button
                onClick={() => setTab('register')}
                className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                  tab === 'register'
                    ? 'text-[#1f3d87] border-b-2 border-[#1f3d87]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Créer un compte
              </button>
              <button
                onClick={() => setTab('login')}
                className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                  tab === 'login'
                    ? 'text-[#1f3d87] border-b-2 border-[#1f3d87]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Se connecter
              </button>
            </div>

            <div className="px-6 py-6">
              {/* LOGIN FORM */}
              {tab === 'login' && (
                <form onSubmit={handleLogin} noValidate className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      <Mail size={13} className="inline mr-1" />
                      Email ou Téléphone
                    </label>
                    <input
                      type="text"
                      value={loginForm.email}
                      onChange={(e) => setLoginForm((f) => ({ ...f, email: e.target.value }))}
                      className={inputClass('email')}
                      placeholder="email@exemple.com ou +243..."
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      <Lock size={13} className="inline mr-1" />
                      Mot de passe
                    </label>
                    <div className="relative">
                      <input
                        type={showPwd ? 'text' : 'password'}
                        value={loginForm.password}
                        onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                        className={inputClass('password') + ' pr-12'}
                        placeholder="Votre mot de passe"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPwd((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                  </div>
                  <div className="flex justify-end">
                    <button type="button" className="text-xs text-[#1f3d87] hover:underline">
                      Mot de passe oublié ?
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 bg-[#1f3d87] text-white text-sm font-semibold rounded-xl hover:bg-[#152c63] transition-colors"
                  >
                    Se connecter
                    <ArrowRight size={16} />
                  </button>

                  <div className="relative my-2">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="px-3 bg-white text-gray-400">ou continuer avec</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Phone size={16} className="text-green-500" />
                    WhatsApp / Téléphone
                  </button>
                </form>
              )}

              {/* REGISTER FORM */}
              {tab === 'register' && (
                <form onSubmit={handleRegister} noValidate className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Nom <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={registerForm.nom}
                        onChange={(e) => setRegisterForm((f) => ({ ...f, nom: e.target.value }))}
                        className={inputClass('nom')}
                        placeholder="Nom"
                      />
                      {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Prénom <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={registerForm.prenom}
                        onChange={(e) => setRegisterForm((f) => ({ ...f, prenom: e.target.value }))}
                        className={inputClass('prenom')}
                        placeholder="Prénom"
                      />
                      {errors.prenom && <p className="text-red-500 text-xs mt-1">{errors.prenom}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      <Phone size={12} className="inline mr-1 text-[#f97316]" />
                      Téléphone (WhatsApp) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={registerForm.telephone}
                      onChange={(e) => setRegisterForm((f) => ({ ...f, telephone: e.target.value }))}
                      className={inputClass('telephone')}
                      placeholder="+243 XXX XXX XXX"
                    />
                    {errors.telephone && <p className="text-red-500 text-xs mt-1">{errors.telephone}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      <Mail size={12} className="inline mr-1" />
                      Email (facultatif)
                    </label>
                    <input
                      type="email"
                      value={registerForm.email}
                      onChange={(e) => setRegisterForm((f) => ({ ...f, email: e.target.value }))}
                      className={inputClass('email')}
                      placeholder="votre@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      <Lock size={12} className="inline mr-1" />
                      Mot de passe <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showPwd ? 'text' : 'password'}
                        value={registerForm.password}
                        onChange={(e) => setRegisterForm((f) => ({ ...f, password: e.target.value }))}
                        className={inputClass('password') + ' pr-12'}
                        placeholder="Minimum 6 caractères"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPwd((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Confirmer le mot de passe <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="password"
                      value={registerForm.confirmPassword}
                      onChange={(e) => setRegisterForm((f) => ({ ...f, confirmPassword: e.target.value }))}
                      className={inputClass('confirmPassword')}
                      placeholder="Répétez votre mot de passe"
                    />
                    {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 bg-[#f97316] text-white text-sm font-semibold rounded-xl hover:bg-[#ea6600] transition-colors"
                  >
                    Créer mon compte
                    <ArrowRight size={16} />
                  </button>

                  <p className="text-xs text-gray-500 text-center leading-relaxed">
                    En créant un compte, vous acceptez nos{' '}
                    <Link href="/conditions" className="text-[#1f3d87] hover:underline">
                      conditions d&apos;utilisation
                    </Link>
                  </p>
                </form>
              )}
            </div>

            {/* Artisan CTA */}
            <div className="border-t border-gray-100 px-6 py-4 bg-gray-50 rounded-b-3xl text-center">
              <p className="text-xs text-gray-500">
                Vous êtes technicien ?{' '}
                <Link href="/inscription-technicien" className="text-[#f97316] font-semibold hover:underline">
                  Rejoignez MOSALA MABOKO →
                </Link>
              </p>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="mt-6 flex items-center justify-center gap-6 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <CheckCircle size={12} className="text-green-500" />
              Données sécurisées
            </span>
            <span className="flex items-center gap-1">
              <Zap size={12} className="text-[#f97316]" />
              Accès immédiat
            </span>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default function ConnexionPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-[#1f3d87] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ConnexionContent />
    </Suspense>
  )
}
