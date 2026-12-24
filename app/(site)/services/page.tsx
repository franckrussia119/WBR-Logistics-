import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import ServiceCard from '@/components/ServiceCard'
import { getContent } from '@/cms/store'
import { services } from '@/lib/site'

export const metadata: Metadata = { title: 'Services' }

export default function Services() {
  const { services: s } = getContent()
  return (
    <>
      <PageHero tag={s.tag} title={s.title} image={s.headerImage} text={s.intro} />
      <section className="section">
        <div className="container">
          <div className="grid grid--sm">{services().map((x) => <ServiceCard key={x.slug} s={x} />)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
