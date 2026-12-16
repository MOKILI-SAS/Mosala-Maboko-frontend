'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard, ClipboardList, MapPin, MessageSquare,
  Star, User, Bell, LogOut, Menu, Zap, ChevronRight,
} from 'lucide-react'
import MosalaLogo from '@/components/mosala/MosalaLogo'
import {
  clearAuthSession,
  getAuthToken,
  getStoredProfile,
  type UserProfileDto,
} from '@/lib/api'

const navItems = [
  { label: 'Tableau de bord', href: '/dashboard/user', icon: LayoutDashboard },
  { label: 'Mes demandes', href: '/dashboard/user/demandes', icon: ClipboardList },
  { label: 'Artisans proches', href: '/dashboard/user/artisans', icon: MapPin },
  { label: 'Messages', href: '/dashboard/user/messages', icon: MessageSquare },
  { label: 'Mes avis', href: '/dashboard/user/avis', icon: Star },
  { label: 'Mon profil', href: '/dashboard/user/profil', icon: User },
]

export default function UserDashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const [profile, setProfile] = useState<UserProfileDto | null>(null)

  useEffect(() => {
    const token = getAuthToken('user')
    if (!token) {
      router.replace(`/connexion?role=user&redirect=${encodeURIComponent(pathname || '/dashboard/user')}`)
      return
    }
    setProfile(getStoredProfile<UserProfileDto>('user'))
    setReady(true)
  }, [pathname, router])

  const handleLogout = () => {
    clearAuthSession('user')
    router.push('/connexion?role=user')
  }

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-[#1f3d87] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const fullName = profile ? `${profile.prenom || ''} ${profile.nom || ''}`.trim() : 'Client MOSALA'
  const initials = `${profile?.prenom?.[0] || 'C'}${profile?.nom?.[0] || 'M'}`.toUpperCase()
  const subLabel = profile?.telephone || profile?.email || 'Compte client'

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <aside
      className={`${mobile ? 'w-full' : 'w-64 hidden lg:flex'} flex-col bg-[#0f1f4a] text-white min-h-screen`}
      aria-label="Navigation espace client"
    >
      <div className="px-5 py-5 border-b border-white/10">
        <Link href="/" aria-label="Accueil MOSALA MABOKO">
          <MosalaLogo size="sm" colorScheme="white" />
        </Link>
        <p className="text-white/40 text-xs mt-1.5">Espace Client</p>
      </div>

      <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#f97316] flex items-center justify-center font-bold text-sm shrink-0">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-sm truncate">{fullName}</p>
          <p className="text-white/50 text-xs truncate">{subLabel}</p>
        </div>
        <Bell size={16} className="text-white/60 shrink-0" />
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1" role="navigation">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-[#f97316] text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon size={18} />
              <span className="flex-1">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="px-4 py-3 mx-3 mb-4 bg-[#f97316]/20 border border-[#f97316]/30 rounded-xl">
        <Link
          href="/urgence"
          className="flex items-center gap-2 text-[#f97316] text-sm font-semibold hover:text-orange-300 transition-colors"
        >
          <Zap size={15} />
          Urgence — Signaler
          <ChevronRight size={14} className="ml-auto" />
        </Link>
      </div>

      <div className="px-3 pb-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/10 text-sm font-medium transition-all"
        >
          <LogOut size={18} />
          Se déconnecter
        </button>
      </div>
    </aside>
  )

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 z-50">
            <Sidebar mobile />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            aria-label="Ouvrir le menu"
          >
            <Menu size={20} />
          </button>
          <MosalaLogo size="sm" />
          <Bell size={20} className="ml-auto text-gray-600" />
        </header>

        <main className="flex-1 p-4 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
