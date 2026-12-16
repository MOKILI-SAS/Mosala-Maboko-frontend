import type { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/services',
          '/a-propos',
          '/contact',
          '/urgence',
          '/reservation',
          '/inscription-technicien',
          '/cgu',
          '/confidentialite',
          '/mentions-legales',
        ],
        disallow: ['/dashboard/', '/connexion', '/api/'],
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  }
}
