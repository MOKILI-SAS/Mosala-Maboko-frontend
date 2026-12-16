'use client'

import type { ReactNode } from 'react'
import { Smartphone } from 'lucide-react'

function GooglePlayLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.52.23-.99.61-1.34z" />
      <path fill="#34A853" d="M17.224 8.568L13.793 12l-10.183-10.186a1.73 1.73 0 0 1 1.656-.132l11.958 6.886z" />
      <path fill="#FBBC05" d="M21.028 10.758c.83.478.83 2.006 0 2.484l-3.804 2.19L13.793 12l3.431-3.432 3.804 2.19z" />
      <path fill="#EA4335" d="M13.793 12l3.431 3.432-11.958 6.886a1.73 1.73 0 0 1-1.656-.132L13.793 12z" />
    </svg>
  )
}

function AppStoreLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.68-.83 1.14-1.98 1.01-3.13-.98.04-2.17.65-2.87 1.48-.62.72-1.17 1.9-1.02 3.02 1.1.08 2.2-.54 2.88-1.37z" />
    </svg>
  )
}

function StoreBadge({
  href,
  label,
  eyebrow,
  children,
}: {
  href?: string
  label: string
  eyebrow: string
  children: ReactNode
}) {
  const className = 'inline-flex min-h-[60px] min-w-[160px] items-center justify-center gap-3 rounded-2xl border border-white/20 bg-[#0a1628] px-5 py-3 text-white shadow-lg transition-colors'
  const content = (
    <>
      {children}
      <span className="text-left leading-tight">
        <span className="block text-[10px] uppercase tracking-wider text-white/65">{eyebrow}</span>
        <span className="block text-base font-bold">{label}</span>
      </span>
    </>
  )

  if (!href) {
    return (
      <div role="group" aria-label={`${label}, ${eyebrow}`} className={`${className} cursor-default opacity-90`}>
        {content}
      </div>
    )
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${className} hover:border-[#f97316] hover:bg-black/60`}>
      {content}
    </a>
  )
}

export default function AppDownloadSection() {
  const androidStoreUrl = process.env.NEXT_PUBLIC_ANDROID_STORE_URL?.trim()
  const iosStoreUrl = process.env.NEXT_PUBLIC_IOS_STORE_URL?.trim()

  return (
    <section
      id="telecharger-app"
      className="border-t border-gray-100 bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
      aria-labelledby="app-download-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1f4a] via-[#152c63] to-[#1f3d87] px-7 py-9 text-white shadow-xl sm:px-10 lg:px-12 lg:py-11">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#f97316]/15 blur-2xl" aria-hidden="true" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f97316]/30 bg-[#f97316]/20 px-3.5 py-1 text-xs font-bold text-[#ff7a1a]">
                <Smartphone size={14} aria-hidden="true" />
                Application mobile MOSALA MABOKO
              </div>
              <h2
                id="app-download-heading"
                className="text-2xl font-black leading-tight text-white text-balance sm:text-3xl"
                style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
              >
                Commandez un technicien <span className="text-[#ff7417]">depuis votre mobile</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                Les applications Android et iPhone arrivent bientôt. En attendant, vous pouvez réserver directement sur mosalamaboko.cd.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <StoreBadge
                href={androidStoreUrl}
                label="Google Play"
                eyebrow={androidStoreUrl ? 'Disponible sur' : 'Bientôt sur'}
              >
                <GooglePlayLogo />
              </StoreBadge>
              <StoreBadge
                href={iosStoreUrl}
                label="l’App Store"
                eyebrow={iosStoreUrl ? 'Télécharger dans' : 'Bientôt dans'}
              >
                <AppStoreLogo />
              </StoreBadge>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
