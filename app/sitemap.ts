import type { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/config'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{ path: string; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }> = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/reservation', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/urgence', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/inscription-technicien', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/a-propos', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/cgu', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/confidentialite', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/mentions-legales', changeFrequency: 'yearly', priority: 0.3 },
  ]

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
