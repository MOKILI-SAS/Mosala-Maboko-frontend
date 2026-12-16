import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Particuliers & Entreprises',
  description:
    'Contactez MOSALA MABOKO à Kinshasa par téléphone (+243 997 839 000), WhatsApp ou email (contact@mosalamaboko.cd) pour un devis ou partenariat.',
  alternates: { canonical: '/contact' },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
