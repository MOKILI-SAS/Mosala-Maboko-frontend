import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Devenir Technicien Partenaire',
  description:
    'Présentez vos domaines de travail et vos zones d’intervention pour rejoindre le réseau MOSALA MABOKO à Kinshasa.',
  alternates: { canonical: '/inscription-technicien' },
}

export default function InscriptionTechnicienLayout({ children }: { children: React.ReactNode }) {
  return children
}
