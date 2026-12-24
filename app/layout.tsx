import type { Metadata, Viewport } from 'next'
import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'
import '@fontsource/barlow-condensed/800.css'
import './globals.css'
import { getContent } from '@/cms/store'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { site, home } = getContent()
  let base: URL
  try { base = new URL(site.url) } catch { base = new URL('https://wbrtrans.com') }
  return {
    metadataBase: base,
    title: { default: site.seoTitle, template: `%s | ${site.name}` },
    description: site.seoDescription,
    openGraph: { title: site.seoTitle, description: site.seoDescription, type: 'website', siteName: site.name, images: home.hero.image.src ? [home.hero.image.src] : [] },
  }
}

export const viewport: Viewport = { themeColor: '#001326', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
