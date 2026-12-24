import type { MetadataRoute } from 'next'
import { getContent } from '@/cms/store'

export const dynamic = 'force-dynamic'

export default function robots(): MetadataRoute.Robots {
  const base = getContent().site.url.replace(/\/$/, '')
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api'] }, sitemap: `${base}/sitemap.xml` }
}
