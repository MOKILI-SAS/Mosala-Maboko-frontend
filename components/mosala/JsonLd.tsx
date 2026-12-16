import { SITE_CONFIG } from '@/lib/config'

function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function OrganizationJsonLd() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legal.entity,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.contact.email,
    telephone: SITE_CONFIG.contact.phoneE164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.legal.registeredOffice,
      addressLocality: SITE_CONFIG.contact.city,
      addressCountry: SITE_CONFIG.contact.countryCode,
    },
    areaServed: {
      '@type': 'City',
      name: 'Kinshasa',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:00',
        closes: '20:00',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_CONFIG.contact.phoneE164,
      email: SITE_CONFIG.contact.email,
      contactType: 'customer service',
      areaServed: 'CD',
      availableLanguage: ['fr', 'ln'],
    },
  }

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    inLanguage: 'fr-CD',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_CONFIG.url}/services?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(website) }}
      />
    </>
  )
}

export function HomeFaqJsonLd() {
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Quels services techniques propose MOSALA MABOKO à Kinshasa ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'MOSALA MABOKO présente des services à Kinshasa dans huit domaines : électricité, carrelage, plomberie et cuisine, froid et climatisation, fixations d’objets, montage et démontage de meubles, peinture décoration et ébénisterie, nettoyage et entretien.',
        },
      },
      {
        '@type': 'Question',
        name: 'Quelles communes de Kinshasa sont couvertes ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Le service est proposé à Kinshasa. Lors d'une demande, indiquez votre commune et votre quartier pour vérifier la prise en charge.",
        },
      },
      {
        '@type': 'Question',
        name: 'Comment contacter MOSALA MABOKO en cas d’urgence ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Pour signaler une situation urgente, appelez ou écrivez sur WhatsApp au ${SITE_CONFIG.contact.phoneDisplay}.`,
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(faq) }}
    />
  )
}
