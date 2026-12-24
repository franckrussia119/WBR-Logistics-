import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import TrackForm from '@/components/TrackForm'
import { getContent } from '@/cms/store'
import { tel } from '@/lib/site'

export const metadata: Metadata = { title: 'Track Your Shipment' }

export default function Tracking({ searchParams }: { searchParams: { n?: string } }) {
  const { tracking: t, site } = getContent()
  return (
    <>
      <PageHero tag={t.tag} title={t.title} image={t.headerImage} />
      <section className="section section--soft">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="track-card">
            {t.intro && <p className="body" style={{ marginBottom: '1.25rem' }}>{t.intro}</p>}
            <TrackForm notFound={t.notFound} initial={typeof searchParams.n === 'string' ? searchParams.n.slice(0, 40) : ''} />
          </div>
          <p className="body center" style={{ marginTop: '2rem' }}>
            Need help with a shipment? <Link href="/contact" style={{ color: 'var(--gold-dark)', fontWeight: 600 }}>Contact us</Link>
            {site.phone && <> or call <a href={tel(site.phone)} style={{ color: 'var(--gold-dark)', fontWeight: 600 }}>{site.phone}</a></>}.
          </p>
        </div>
      </section>
    </>
  )
}
