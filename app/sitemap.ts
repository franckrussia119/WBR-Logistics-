import type { MetadataRoute } from 'next'
import { getContent } from '@/cms/store'
import { services, projects } from '@/lib/site'

export const dynamic = 'force-dynamic'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getContent().site.url.replace(/\/$/, '')
  const pages = ['', '/about', '/services', '/industries', '/network', '/tracking', '/quote', '/contact', '/privacy', '/terms', ...(projects().length ? ['/projects'] : [])]
  return [...pages, ...services().map((s) => `/services/${s.slug}`), ...projects().map((p) => `/projects/${p.slug}`)].map((p) => ({ url: base + p }))
}
