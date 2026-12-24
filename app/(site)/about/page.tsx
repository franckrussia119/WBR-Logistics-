import type { Metadata } from 'next'
import Link from 'next/link'
import Pic from '@/components/Pic'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import { getContent } from '@/cms/store'

export const metadata: Metadata = { title: 'About Us' }

export default function About() {
  const { about: a, site } = getContent()
  return (
    <>
      <PageHero tag="Who We Are" title="About Us" image={a.headerImage} />
      <section className="section">
        <div className="container split">
          <div className="framed"><Pic img={a.image} alt={site.name} /></div>
          <div>
            <span className="tag">{a.storyTag}</span>
            <h2 className="h2">{a.storyTitle}</h2>
            <div className="rule" />
            {a.story.filter(Boolean).map((p, i) => <p key={i} className="body">{p}</p>)}
            <div className="btn-row" style={{ marginTop: '1.5rem' }}>
              <Link href="/services" className="btn btn--primary">Our Services</Link>
              <Link href="/contact" className="btn" style={{ borderColor: 'var(--navy)', color: 'var(--navy)' }}>Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
      {a.stats.length > 0 && (
        <section><div className="stats stats--band">{a.stats.map((s, i) => <div key={i}><b>{s.value}</b><span>{s.label}</span></div>)}</div></section>
      )}
      {a.values.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="head center"><span className="tag">{a.valuesTag}</span><h2 className="h2">{a.valuesTitle}</h2></div>
            <div className="grid">
              {a.values.map((v, i) => <div key={i} className="feature feature--light"><span className="icon-box"><Icon name={v.icon} /></span><h3>{v.title}</h3><p>{v.desc}</p></div>)}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  )
}
