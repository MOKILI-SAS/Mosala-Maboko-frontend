'use client'

import { useState, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import {
  Eye, EyeOff, Phone, Mail, Lock, ArrowRight,
  CheckCircle, Shield, Wrench, User,
} from 'lucide-react'
import MosalaLogo from '@/components/mosala/MosalaLogo'
import { ApiError, loginActor, registerUser, type ActorRole } from '@/lib/api'

const ROLE_REDIRECT: Record<ActorRole, string> = {
  user: '/dashboard/user',
  artisan: '/dashboard/artisan',
  admin: '/dashboard/admin',
}

function ConnexionContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const action = searchParams.get('action')
  const roleParam = searchParams.get('role')
  const initialRole: ActorRole =
    roleParam === 'artisan' || roleParam === 'admin' ? roleParam : 'user'
  const redirectParam = searchParams.get('redirect')

  const [role, setRole] = useState<ActorRole>(initialRole)
  const [tab, setTab] = useState<'login' | 'register'>('login')
  const [showPwd, setShowPwd] = useState(false)
  const [busy, setBusy] = useState(false)
  const [apiError, setApiError] = useState('')
  const [apiMessage, setApiMessage] = useState('')
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [registerForm, setRegisterForm] = useState({
    nom: '', prenom: '', telephone: '', email: '', password: '', confirmPassword: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const inputClass = (field: string) =>
    `w-full px-4 py-3 border rounded-xl text-sm outline-none transition-colors focus:ring-2 focus:ring-[#1f3d87]/20 ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-[#1f3d87]'
    }`

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setApiError('')
    setApiMessage('')
    const errs: Record<string, string> = {}
    if (!loginForm.email.trim()) errs.email = role === 'admin' ? 'E-mail requis' : 'Téléphone ou e-mail requis'
    if (!loginForm.password) errs.password = 'Mot de passe requis'
    setErrors(errs)
    if (Object.keys(errs).length > 0 || busy) return

    setBusy(true)
    try {
      await loginActor(role, {
        login: loginForm.email.trim(),
        email: loginForm.email.trim(),
        password: loginForm.password,
      })
      router.push(redirectParam || ROLE_REDIRECT[role])
    } catch (err) {
      setApiError(err instanceof ApiError ? err.message : 'Connexion impossible. Vérifiez vos identifiants et l’API.')
    } finally {
      setBusy(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setApiError('')
    setApiMessage('')
    if (role === 'artisan') {
      router.push('/inscription-technicien')
      return
    }
    if (role === 'admin') {
      setApiError('La création de compte administrateur se fait uniquement depuis le backoffice.')
      return
    }

    const errs: Record<string, string> = {}
    if (!registerForm.nom.trim()) errs.nom = 'Nom requis'
    if (!registerForm.prenom.trim()) errs.prenom = 'Prénom requis'
    if (!registerForm.telephone.trim()) errs.telephone = 'Téléphone requis'
    if (!registerForm.password) errs.password = 'Mot de passe requis'
    else if (registerForm.password.length < 6) errs.password = 'Minimum 6 caractères'
    if (registerForm.password !== registerForm.confirmPassword) errs.confirmPassword = 'Mots de passe différents'
    setErrors(errs)
    if (Object.keys(errs).length > 0 || busy) return

    setBusy(true)
    try {
      const reg = await registerUser({
        nom: registerForm.nom.trim(),
        prenom: registerForm.prenom.trim(),
        telephone: registerForm.telephone.trim(),
        email: registerForm.email.trim() || undefined,
        password: registerForm.password,
      })
      try {
        await loginActor('user', {
          login: registerForm.telephone.trim(),
          password: registerForm.password,
        })
        router.push(redirectParam || '/dashboard/user')
      } catch (loginErr) {
        if (loginErr instanceof ApiError && loginErr.statusCode === 403) {
          setApiMessage(reg.message || 'Compte créé ! Vérifiez votre e-mail ou activez votre compte avant de vous connecter.')
          setTab('login')
          setLoginForm((f) => ({ ...f, email: registerForm.telephone.trim() }))
        } else {
          setApiMessage(reg.message || 'Compte créé ! Vous pouvez maintenant vous connecter.')
          setTab('login')
        }
      }
    } catch (err) {
      setApiError(err instanceof ApiError ? err.message : 'Inscription impossible pour le moment.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {action === 'reservation' && (
            <div className="mb-6 bg-[#1f3d87] text-white rounded-2xl p-4 flex items-start gap-3">
              <CheckCircle size={20} className="shrink-0 mt-0.5 text-[#f97316]" />
              <div>
                <p className="font-semibold text-sm">Accédez à votre espace client</p>
                <p className="text-white/75 text-xs mt-0.5">
                  Connectez-vous ou créez un compte pour suivre vos demandes et échanger avec votre technicien.
                </p>
              </div>
            </div>
          )}

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#0f1f4a] px-6 pt-8 pb-6 text-center">
              <div className="flex justify-center mb-4">
                <MosalaLogo size="sm" colorScheme="white" />
              </div>
              <p className="text-white/65 text-sm">Accédez à votre espace Mosala ya Maboko</p>
            </div>

            {/* Role selector */}
            <div className="grid grid-cols-3 gap-1.5 p-3 bg-gray-50 border-b border-gray-100">
              {([
                { id: 'user', label: 'Client', icon: User },
                { id: 'artisan', label: 'Technicien', icon: Wrench },
                { id: 'admin', label: 'Backoffice', icon: Shield },
              ] as const).map((item) => {
                const Icon = item.icon
                const active = role === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setRole(item.id)
                      setApiError('')
                      setApiMessage('')
                      if (item.id === 'admin') setTab('login')
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-colors ${
                      active ? 'bg-[#1f3d87] text-white shadow-sm' : 'text-gray-600 hover:bg-white'
                    }`}
                  >
                    <Icon size={13} />
                    {item.label}
                  </button>
                )
              })}
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-100">
              <button
                type="button"
                onClick={() => { setTab('login'); setApiError('') }}
                className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                  tab === 'login' ? 'text-[#1f3d87] border-b-2 border-[#1f3d87]' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Se connecter
              </button>
              {role !== 'admin' && (
                <button
                  type="button"
                  onClick={() => { setTab('register'); setApiError('') }}
                  className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                    tab === 'register' ? 'text-[#1f3d87] border-b-2 border-[#1f3d87]' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {role === 'artisan' ? 'Devenir technicien' : 'Créer un compte'}
                </button>
              )}
            </div>

            <div className="px-6 py-6 space-y-4">
              {apiMessage && (
                <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-xs font-semibold text-green-800">
                  {apiMessage}
                </div>
              )}
              {apiError && (
                <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700">
                  {apiError}
                </div>
              )}

              {tab === 'login' && (
                <form onSubmit={handleLogin} noValidate className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      <Mail size={13} className="inline mr-1" />
                      {role === 'admin' ? 'Email administrateur' : 'Email ou Téléphone'}
                    </label>
                    <input
                      type="text"
                      value={loginForm.email}
                      onChange={(e) => setLoginForm((f) => ({ ...f, email: e.target.value }))}
                      className={inputClass('email')}
                      placeholder={role === 'admin' ? 'admin@mosalamaboko.cd' : 'email@exemple.com ou +243...'}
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
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-[#1f3d87] text-white text-sm font-semibold rounded-xl hover:bg-[#152c63] disabled:opacity-60 transition-colors"
                  >
                    {busy ? 'Connexion en cours...' : 'Se connecter'}
                    <ArrowRight size={16} />
                  </button>
                </form>
              )}

              {tab === 'register' && role === 'artisan' && (
                <div className="space-y-4 text-center py-2">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Pour devenir technicien sur Mosala ya Maboko, complétez votre dossier de candidature (domaine, commune, expérience).
                  </p>
                  <Link
                    href="/inscription-technicien"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 bg-[#f97316] text-white text-sm font-semibold rounded-xl hover:bg-[#ea6600] transition-colors"
                  >
                    Ouvrir le formulaire technicien
                    <ArrowRight size={16} />
                  </Link>
                </div>
              )}

              {tab === 'register' && role === 'user' && (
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
                      placeholder="+243 997 839 000"
                    />
                    {errors.telephone && <p className="text-red-500 text-xs mt-1">{errors.telephone}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      <Mail size={12} className="inline mr-1 text-[#1f3d87]" />
                      Email (recommandé pour confirmation)
                    </label>
                    <input
                      type="email"
                      value={registerForm.email}
                      onChange={(e) => setRegisterForm((f) => ({ ...f, email: e.target.value }))}
                      className={inputClass('email')}
                      placeholder="vous@exemple.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Mot de passe <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="password"
                      value={registerForm.password}
                      onChange={(e) => setRegisterForm((f) => ({ ...f, password: e.target.value }))}
                      className={inputClass('password')}
                      placeholder="Minimum 6 caractères"
                    />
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
                      placeholder="Répétez le mot de passe"
                    />
                    {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-[#f97316] text-white text-sm font-semibold rounded-xl hover:bg-[#ea6600] disabled:opacity-60 transition-colors"
                  >
                    {busy ? 'Création du compte...' : 'Créer mon compte client'}
                    <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default function ConnexionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <ConnexionContent />
    </Suspense>
  )
}
