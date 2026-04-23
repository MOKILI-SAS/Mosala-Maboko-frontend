'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard, Users, Briefcase, TrendingUp,
  Star, Settings, Bell, LogOut, Menu, Shield, ClipboardList, AlertTriangle,
} from 'lucide-react'
import MosalaLogo from '@/components/mosala/MosalaLogo'

const navItems = [
  { label: 'Vue d\'ensemble', href: '/dashboard/admin', icon: LayoutDashboard },
  { label: 'Utilisateurs', href: '/dashboard/admin/utilisateurs', icon: Users },
  { label: 'Artisans', href: '/dashboard/admin/artisans', icon: Briefcase },
  { label: 'Missions', href: '/dashboard/admin/missions', icon: ClipboardList, badge: 5 },
  { label: 'Finances', href: '/dashboard/admin/finances', icon: TrendingUp },
  { label: 'Avis & Modération', href: '/dashboard/admin/moderation', icon: Star },
  { label: 'Alertes', href: '/dashboard/admin/alertes', icon: AlertTriangle, badge: 2 },
  { label: 'Paramètres', href: '/dashboard/admin/parametres', icon: Settings },
]

export default function DashboardAdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <aside className={`${mobile ? 'w-full' : 'w-64 hidden lg:flex'} flex-col bg-[#0a1628] text-white min-h-screen`}>
      <div className="px-5 py-5 border-b border-white/10">
        <Link href="/">
          <MosalaLogo size="sm" colorScheme="white" />
        </Link>
        <div className="flex items-center gap-2 mt-2">
          <Shield size={12} className="text-[#f97316]" />
          <p className="text-[#f97316] text-xs font-bold uppercase tracking-wider">Administration</p>
        </div>
      </div>

      <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#f97316] flex items-center justify-center font-bold text-sm shrink-0">
          A
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-sm truncate">Administrateur</p>
          <p className="text-white/50 text-xs">Super Admin</p>
        </div>
        <div className="ml-auto relative shrink-0">
          <Bell size={16} className="text-white/60" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full text-[9px] flex items-center justify-center">2</span>
        </div>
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
                isActive ? 'bg-[#f97316] text-white' : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon size={18} />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className="bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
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
        </header>
        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
