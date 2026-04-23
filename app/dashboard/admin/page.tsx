'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Users, Wrench, ClipboardList, TrendingUp, AlertTriangle,
  CheckCircle, Clock, XCircle, ArrowRight, Star, DollarSign,
  Activity, Shield,
} from 'lucide-react'

const stats = [
  { label: 'Utilisateurs inscrits', value: '1 284', icon: Users, color: 'bg-blue-50 text-blue-600', change: '+12 cette semaine' },
  { label: 'Artisans actifs', value: '348', icon: Wrench, color: 'bg-orange-50 text-orange-600', change: '+5 cette semaine' },
  { label: 'Missions en cours', value: '76', icon: ClipboardList, color: 'bg-green-50 text-green-600', change: '23 urgences' },
  { label: 'Revenus du mois', value: '4 820 $', icon: DollarSign, color: 'bg-purple-50 text-purple-600', change: '+18% vs mois dernier' },
]

const recentMissions = [
  { id: 'M-1042', service: 'Electricite', client: 'Jean Mukendi', artisan: 'Patrick Lelo', commune: 'Gombe', statut: 'en_cours', montant: '85 $', date: '23/04/2026' },
  { id: 'M-1041', service: 'Plomberie', client: 'Marie Kabila', artisan: 'Non attribue', commune: 'Limete', statut: 'en_attente', montant: '60 $', date: '23/04/2026' },
  { id: 'M-1040', service: 'Peinture', client: 'Paul Nzila', artisan: 'Bernard Kasa', commune: 'Ngaliema', statut: 'termine', montant: '120 $', date: '22/04/2026' },
  { id: 'M-1039', service: 'Climatisation', client: 'Sophie Tshiab', artisan: 'Eric Maloba', commune: 'Kinshasa', statut: 'annule', montant: '200 $', date: '22/04/2026' },
  { id: 'M-1038', service: 'Menuiserie', client: 'David Banza', artisan: 'Jules Mpemba', commune: 'Bandalungwa', statut: 'termine', montant: '95 $', date: '21/04/2026' },
]

const alertes = [
  { type: 'warning', message: '3 artisans en attente de validation de documents', lien: '/dashboard/admin/artisans' },
  { type: 'error', message: '2 signalements clients non traites', lien: '/dashboard/admin/moderation' },
  { type: 'info', message: '8 nouvelles inscriptions artisans cette semaine', lien: '/dashboard/admin/artisans' },
]

const statutConfig: Record<string, { label: string; className: string; icon: React.ReactNode }> = {
  en_cours: { label: 'En cours', className: 'bg-blue-100 text-blue-700', icon: <Activity size={12} /> },
  en_attente: { label: 'En attente', className: 'bg-yellow-100 text-yellow-700', icon: <Clock size={12} /> },
  termine: { label: 'Termine', className: 'bg-green-100 text-green-700', icon: <CheckCircle size={12} /> },
  annule: { label: 'Annule', className: 'bg-red-100 text-red-700', icon: <XCircle size={12} /> },
}

export default function AdminOverviewPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Barlow, Inter, sans-serif' }}>
          Vue d&apos;ensemble
        </h1>
        <p className="text-gray-500 text-sm mt-1">Tableau de bord administrateur — MOSALA MABOKO</p>
      </div>

      {/* Alertes */}
      {alertes.length > 0 && (
        <div className="space-y-2">
          {alertes.map((alerte, i) => (
            <Link href={alerte.lien} key={i}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-opacity hover:opacity-80 ${
                alerte.type === 'warning' ? 'bg-yellow-50 text-yellow-800 border border-yellow-200' :
                alerte.type === 'error' ? 'bg-red-50 text-red-800 border border-red-200' :
                'bg-blue-50 text-blue-800 border border-blue-200'
              }`}>
              <AlertTriangle size={16} className="shrink-0" />
              <span className="flex-1">{alerte.message}</span>
              <ArrowRight size={14} />
            </Link>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <p className="text-2xl font-black text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
            <p className="text-xs text-green-600 font-medium mt-1">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Missions recentes */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Missions recentes</h2>
          <Link href="/dashboard/admin/missions" className="text-sm text-[#1f3d87] font-medium hover:underline flex items-center gap-1">
            Voir tout <ArrowRight size={14} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">ID</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Service</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Client</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Artisan</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Commune</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Montant</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Statut</th>
                <th className="text-left px-6 py-3 text-gray-500 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentMissions.map((m) => {
                const s = statutConfig[m.statut]
                return (
                  <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-gray-500">{m.id}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">{m.service}</td>
                    <td className="px-6 py-4 text-gray-700">{m.client}</td>
                    <td className="px-6 py-4 text-gray-700">{m.artisan}</td>
                    <td className="px-6 py-4 text-gray-500">{m.commune}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{m.montant}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${s.className}`}>
                        {s.icon}{s.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{m.date}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Liens rapides */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { href: '/dashboard/admin/utilisateurs', label: 'Gerer les utilisateurs', icon: Users, color: 'text-blue-600' },
          { href: '/dashboard/admin/artisans', label: 'Valider les artisans', icon: Shield, color: 'text-orange-600' },
          { href: '/dashboard/admin/finances', label: 'Voir les finances', icon: TrendingUp, color: 'text-green-600' },
          { href: '/dashboard/admin/moderation', label: 'Moderer les avis', icon: Star, color: 'text-purple-600' },
        ].map((item) => (
          <Link key={item.href} href={item.href}
            className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3">
            <item.icon size={24} className={item.color} />
            <span className="text-sm font-semibold text-gray-800">{item.label}</span>
            <ArrowRight size={14} className="text-gray-400" />
          </Link>
        ))}
      </div>
    </div>
  )
}
