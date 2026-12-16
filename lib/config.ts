export const SITE_CONFIG = {
  name: 'Mosala ya Maboko',
  tagline: 'Votre partenaire pour tous vos travaux à Kinshasa',
  description:
    'Plateforme de mise en relation entre particuliers, entreprises et professionnels des services techniques à Kinshasa : électricité, carrelage, plomberie et cuisine, climatisation, fixations, montage, peinture et nettoyage.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://mosalamaboko.cd').replace(/\/+$/, ''),
  officialDomain: 'mosalamaboko.cd',
  apiUrl: (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/+$/, ''),
  env: process.env.NEXT_PUBLIC_APP_ENV || 'development',
  legal: {
    entity: 'Gifted Hands Technology SARL',
    capital: '1 000 000 CDF',
    registryNumber: 'CD/KNG/RCCM/21-B-02901',
    registeredOffice:
      'Av. OUA, Concession PROCOKI, Quartier Basoko, Commune de la Ngaliema, Kinshasa',
    representative: 'KANKU KATALAYI Elisée',
  },
  contact: {
    email: 'contact@mosalamaboko.cd',
    phoneDisplay: '+243 997 839 000',
    phoneE164: '+243997839000',
    whatsappNumber: '243997839000',
    whatsappUrl: 'https://wa.me/243997839000',
    city: 'Kinshasa',
    country: 'République Démocratique du Congo',
    countryCode: 'CD',
  },
} as const
