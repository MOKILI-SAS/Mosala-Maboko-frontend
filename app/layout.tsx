import type { Metadata, Viewport } from 'next'
import { Inter, Barlow } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SITE_CONFIG } from '@/lib/config'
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
  metadataBase: new URL(SITE_CONFIG.url),
  title: 'MOSALA MABOKO — Services techniques à Kinshasa',
  description:
    "Trouvez un professionnel pour vos travaux à Kinshasa : électricité, plomberie et cuisine, carrelage, froid et climatisation, fixations, montage de meubles, peinture et nettoyage.",
  keywords: [
    'technicien Kinshasa',
    'artisan RDC',
    'plombier Kinshasa',
    'électricien Congo',
    'MOSALA MABOKO',
    'réparation maison',
    'mise en relation technicien',
    'services techniques Kinshasa',
  ],
  authors: [{ name: 'MOSALA MABOKO' }],
  creator: 'MOSALA MABOKO',
  openGraph: {
    title: 'MOSALA MABOKO — Services techniques à Kinshasa',
    description: 'Réservez des services techniques à Kinshasa : électricité, plomberie, carrelage, climatisation, peinture et nettoyage.',
    type: 'website',
    locale: 'fr_CD',
    siteName: 'MOSALA MABOKO',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MOSALA MABOKO — Services techniques à Kinshasa',
    description: 'Trouvez un professionnel pour vos travaux à Kinshasa.',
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
