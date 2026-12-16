import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Signaler une urgence à Kinshasa",
  description:
    'Panne électrique, court-circuit ou fuite d’eau importante à Kinshasa ? Signalez votre urgence en ligne ou appelez le +243 997 839 000.',
  alternates: { canonical: '/urgence' },
}

export default function UrgenceLayout({ children }: { children: React.ReactNode }) {
  return children
}
