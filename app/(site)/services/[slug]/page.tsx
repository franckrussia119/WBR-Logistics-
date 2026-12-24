import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check, ChevronRight } from 'lucide-react'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Pic from '@/components/Pic'
import { getContent } from '@/cms/store'
import { services, tel } from '@/lib/site'

type P = { params: { slug: string } }
const find = (slug: string) => services().find((s) => s.slug === slug)

export function generateMetadata({ params }: P): Metadata {
  const s = find(params.slug)
  return s ? { title: s.title, description: s.short } : {}
}

export default function ServicePage({ params }: P) {
  const all = services(), s = find(params.slug)
  if (!s) notFound()
  const { site, services: page } = getContent()
  return (
    <>
      <PageHero tag={page.title} title={s.title} image={s.image.src ? s.image : page.headerImage} crumbs={[['Services', '/services']]} />
      <section className="section">
        <div className="container detail">
          <div>
            <Pic img={s.image} alt={s.title} className="detail-img" />
            <div className="prose">
              {s.desc.split(/\n+/).filter(Boolean).map((p, i) => <p key={i} style={{ fontSize: '1.05rem' }}>{p}</p>)}
            </div>
            {s.benefits.filter(Boolean).length > 0 && (<><h2>Benefits</h2><ul className="checklist">{s.benefits.filter(Boolean).map((b, i) => <li key={i}><Check size={16} />{b}</li>)}</ul></>)}
            {s.features.filter(Boolean).length > 0 && (<><h2>What’s Included</h2><ul className="checklist">{s.features.filter(Boolean).map((b, i) => <li key={i}><Check size={16} />{b}</li>)}</ul></>)}
          </div>
          <aside className="side">
            <div className="side-box">
              <h3>All Services</h3>
              {all.map((x) => <Link key={x.slug} href={`/services/${x.slug}`} className="side-link" aria-current={x.slug === s.slug ? 'page' : undefined}>{x.title} <ChevronRight size={15} aria-hidden /></Link>)}
            </div>
            <div className="side-box side-box--dark">
              <h3>Need {s.title.toLowerCase()}?</h3>
              <p>Tell us about your cargo and route. We will reply with a price and the best option.</p>
              <Link href={`/quote?service=${encodeURIComponent(s.title)}`} className="btn btn--primary">Get a Quote</Link>
              {site.phone && <a className="tel" href={tel(site.phone)}>{site.phone}</a>}
            </div>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
