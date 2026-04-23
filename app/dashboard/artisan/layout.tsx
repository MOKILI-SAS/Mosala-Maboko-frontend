'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard, Briefcase, History, MessageSquare,
  Star, User, Bell, LogOut, Menu, TrendingUp, ToggleLeft, ToggleRight,
} from 'lucide-react'
import MosalaLogo from '@/components/mosala/MosalaLogo'

const navItems = [
  { label: 'Tableau de bord', href: '/dashboard/artisan', icon: LayoutDashboard },
  { label: 'Missions reçues', href: '/dashboard/artisan/missions', icon: Briefcase, badge: 3 },
  { label: 'Historique', href: '/dashboard/artisan/historique', icon: History },
  { label: 'Mes gains', href: '/dashboard/artisan/gains', icon: TrendingUp },
  { label: 'Messages', href: '/dashboard/artisan/messages', icon: MessageSquare, badge: 1 },
  { label: 'Avis clients', href: '/dashboard/artisan/avis', icon: Star },
  { label: 'Mon profil', href: '/dashboard/artisan/profil', icon: User },
]

export default function DashboardArtisanLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [disponible, setDisponible] = useState(true)

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <aside
      className={`${mobile ? 'w-full' : 'w-64 hidden lg:flex'} flex-col bg-[#0f1f4a] text-white min-h-screen`}
    >
      <div className="px-5 py-5 border-b border-white/10">
        <Link href="/">
          <MosalaLogo size="sm" colorScheme="white" />
        </Link>
        <p className="text-white/40 text-xs mt-1.5">Espace Artisan</p>
      </div>

      {/* Artisan info + dispo toggle */}
      <div className="px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-[#f97316] flex items-center justify-center font-bold text-sm shrink-0">
            PM
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-sm truncate">Patient MWAMBA</p>
            <p className="text-white/50 text-xs">Electricien · Gombe</p>
          </div>
          <div className="relative shrink-0">
            <Bell size={16} className="text-white/60" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#f97316] rounded-full text-[9px] flex items-center justify-center">1</span>
          </div>
        </div>

        {/* Bouton disponibilite */}
        <button
          type="button"
          onClick={() => setDisponible((v) => !v)}
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
            disponible
              ? 'bg-green-500/20 border border-green-500/40 text-green-400'
              : 'bg-red-500/20 border border-red-500/40 text-red-400'
          }`}
        >
          {disponible ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
          {disponible ? 'Je suis DISPONIBLE' : 'Je suis INDISPONIBLE'}
        </button>
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1">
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
              {item.badge && (
                <span className="bg-[#f97316] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="px-3 pb-4">
        <button
          onClick={() => router.push('/')}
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
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg text-gray-600 hover:bg-gray-100" aria-label="Menu">
            <Menu size={20} />
          </button>
          <MosalaLogo size="sm" />
          <button
            type="button"
            onClick={() => setDisponible((v) => !v)}
            className={`ml-auto px-3 py-1 rounded-full text-xs font-bold transition-all ${
              disponible ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {disponible ? 'Disponible' : 'Indisponible'}
          </button>
        </header>

        <main className="flex-1 p-4 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
