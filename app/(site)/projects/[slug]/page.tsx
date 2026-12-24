import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check, MapPin, Tag } from 'lucide-react'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Pic from '@/components/Pic'
import { getContent } from '@/cms/store'
import { projects } from '@/lib/site'

type P = { params: { slug: string } }
const find = (slug: string) => projects().find((p) => p.slug === slug)

export function generateMetadata({ params }: P): Metadata {
  const p = find(params.slug)
  return p ? { title: p.title, description: p.desc } : {}
}

export default function ProjectPage({ params }: P) {
  const p = find(params.slug)
  if (!p) notFound()
  const page = getContent().projects
  return (
    <>
      <PageHero tag={page.title} title={p.title} image={p.image.src ? p.image : page.headerImage} crumbs={[['Projects', '/projects']]} />
      <section className="section">
        <div className="container detail">
          <div className="prose" style={{ maxWidth: 'none' }}>
            <Pic img={p.image} alt={p.title} className="detail-img" />
            {p.desc && <p style={{ fontSize: '1.08rem' }}>{p.desc}</p>}
            {p.challenge && <><h2>The Challenge</h2>{p.challenge.split(/\n+/).map((t, i) => <p key={i}>{t}</p>)}</>}
            {p.solution && <><h2>What We Did</h2>{p.solution.split(/\n+/).map((t, i) => <p key={i}>{t}</p>)}</>}
            {p.results.some(Boolean) && <><h2>Results</h2><ul className="checklist">{p.results.filter(Boolean).map((r, i) => <li key={i}><Check size={16} />{r}</li>)}</ul></>}
          </div>
          <aside className="side">
            <div className="side-box">
              <h3>Project Details</h3>
              <ul style={{ listStyle: 'none', display: 'grid', gap: '0.7rem', color: 'var(--muted)' }}>
                {p.category && <li style={{ display: 'flex', gap: 8 }}><Tag size={16} aria-hidden /> {p.category}</li>}
                {p.location && <li style={{ display: 'flex', gap: 8 }}><MapPin size={16} aria-hidden /> {p.location}</li>}
              </ul>
            </div>
            <div className="side-box side-box--dark">
              <h3>Have a similar project?</h3>
              <p>Tell us about it and we will propose a plan and a price.</p>
              <Link href="/quote" className="btn btn--primary">Get a Quote</Link>
            </div>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
