import type { Metadata, Viewport } from 'next'
import { Inter, Barlow } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const barlow = Barlow({
  subsets: ['latin'],
  variable: '--font-barlow',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MOSALA MABOKO — Techniciens Certifiés RDC & Afrique Francophone',
  description:
    "La plateforme de mise en relation #1 en RDC. Connectez-vous instantanément à des techniciens certifiés : électricité, plomberie, carrelage, peinture, menuiserie et bien plus. Des pros qualifiés près de chez vous.",
  keywords: [
    'technicien Kinshasa',
    'artisan RDC',
    'plombier Kinshasa',
    'électricien Congo',
    'MOSALA MABOKO',
    'réparation maison',
    'mise en relation technicien',
    'Afrique francophone',
  ],
  authors: [{ name: 'MOSALA MABOKO' }],
  creator: 'MOSALA MABOKO',
  openGraph: {
    title: 'MOSALA MABOKO — Techniciens Certifiés RDC',
    description: 'Des techniciens certifiés près de chez vous. Électricité, plomberie, peinture et plus.',
    type: 'website',
    locale: 'fr_CD',
    siteName: 'MOSALA MABOKO',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MOSALA MABOKO — Techniciens Certifiés RDC',
    description: 'Des techniciens certifiés près de chez vous.',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#1f3d87',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${barlow.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
