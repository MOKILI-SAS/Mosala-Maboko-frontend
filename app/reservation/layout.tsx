import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Demander une Prestation ou un Devis',
  description:
    'Décrivez les travaux, le lieu et la date souhaitée pour une demande de service technique à Kinshasa.',
  alternates: { canonical: '/reservation' },
}

export default function ReservationLayout({ children }: { children: React.ReactNode }) {
  return children
}
