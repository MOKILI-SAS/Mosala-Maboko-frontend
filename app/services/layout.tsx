import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nos Services Techniques à Kinshasa',
  description:
    'Découvrez les domaines de service de MOSALA MABOKO et décrivez les travaux souhaités à Kinshasa.',
  alternates: { canonical: '/services' },
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children
}
