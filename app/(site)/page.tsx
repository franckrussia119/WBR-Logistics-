import Link from 'next/link'
import { ArrowRight, Quote } from 'lucide-react'
import Pic from '@/components/Pic'
import Icon from '@/components/Icon'
import CtaBand from '@/components/CtaBand'
import ServiceCard from '@/components/ServiceCard'
import ProjectCard from '@/components/ProjectCard'
import TrackForm from '@/components/TrackForm'
import { getContent } from '@/cms/store'
import { services, projects } from '@/lib/site'

export default function Home() {
  const { home: h, industries, tracking } = getContent()
  const svc = services(), prj = projects().slice(0, 3)
  return (
    <>
      <section className="hero hero--left">
        {h.hero.image.src && <div className="hero-bg" style={{ backgroundImage: `url(${h.hero.image.src})`, backgroundPosition: h.hero.image.pos || 'center' }} />}
        <div className="hero-shade" />
        <div className="container">
          <div className="hero-inner">
            {h.hero.tag && <span className="tag" style={{ color: 'var(--gold-light)' }}>{h.hero.tag}</span>}
            <h1>{h.hero.title} {h.hero.highlight && <span>{h.hero.highlight}</span>}</h1>
            {h.hero.text && <p className="hero-text">{h.hero.text}</p>}
            <div className="btn-row">
              <Link href="/quote" className="btn btn--primary">{h.hero.primary} <ArrowRight size={16} aria-hidden /></Link>
              <Link href="/tracking" className="btn btn--ghost">{h.hero.secondary}</Link>
            </div>
            {h.stats.length > 0 && (
              <div className="stats">
                {h.stats.map((s, i) => <div key={i}><b>{s.value}</b><span>{s.label}</span></div>)}
              </div>
            )}
          </div>
        </div>
      </section>

      {svc.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="head center">
              <span className="tag">{h.servicesTag}</span>
              <h2 className="h2">{h.servicesTitle}</h2>
              {h.servicesText && <p className="lead">{h.servicesText}</p>}
            </div>
            <div className="grid grid--sm">{svc.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="panel-split">
            <div className="media"><Pic img={h.feature.image} /></div>
            <div className="panel">
              <span className="tag">{h.feature.tag}</span>
              <h2 className="h2">{h.feature.title}</h2>
              <div className="rule" />
              {h.feature.text && <p>{h.feature.text}</p>}
              {h.feature.points.filter(Boolean).length > 0 && <ul className="dots">{h.feature.points.filter(Boolean).map((p, i) => <li key={i}>{p}</li>)}</ul>}
              <div><Link href="/about" className="btn btn--primary">About Us <ArrowRight size={16} aria-hidden /></Link></div>
            </div>
          </div>
        </div>
      </section>

      {h.process.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="head center"><span className="tag">{h.processTag}</span><h2 className="h2">{h.processTitle}</h2></div>
            <ol className="steps">{h.process.map((s, i) => <li key={i}><h3>{s.title}</h3><p>{s.desc}</p></li>)}</ol>
          </div>
        </section>
      )}

      <section className="track-band" id="track">
        {h.trackImage.src && <div className="track-band-bg" style={{ backgroundImage: `url(${h.trackImage.src})`, backgroundPosition: h.trackImage.pos || 'center' }} />}
        <div className="container">
          <div>
            <span className="tag">{h.trackTag}</span>
            <h2 className="h2">{h.trackTitle}</h2>
            {h.trackText && <p className="lead">{h.trackText}</p>}
          </div>
          <div className="track-card"><TrackForm notFound={tracking.notFound} /></div>
        </div>
      </section>

      {industries.items.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="head center"><span className="tag">{h.industriesTag}</span><h2 className="h2">{h.industriesTitle}</h2></div>
            <div className="grid grid--sm">
              {industries.items.map((it, i) => (
                <Link key={i} href="/industries" className="ind"><span className="icon-box"><Icon name={it.icon} /></span><h3>{it.title}</h3><p>{it.desc}</p></Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {h.why.length > 0 && (
        <section className="section section--dark">
          <div className="container">
            <div className="head center"><span className="tag">{h.whyTag}</span><h2 className="h2">{h.whyTitle}</h2></div>
            <div className="grid">
              {h.why.map((w, i) => <div key={i} className="feature"><span className="icon-box"><Icon name={w.icon} /></span><h3>{w.title}</h3><p>{w.desc}</p></div>)}
            </div>
          </div>
        </section>
      )}

      {prj.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="head center"><span className="tag">{h.projectsTag}</span><h2 className="h2">{h.projectsTitle}</h2></div>
            <div className="grid">{prj.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
            <div className="btn-row" style={{ justifyContent: 'center', marginTop: '2.5rem' }}><Link href="/projects" className="btn btn--primary">All Projects</Link></div>
          </div>
        </section>
      )}

      {h.testimonials.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="head center"><span className="tag">{h.testimonialsTag}</span><h2 className="h2">{h.testimonialsTitle}</h2></div>
            <div className="grid">
              {h.testimonials.map((t, i) => <figure key={i} className="quote-card"><Quote size={24} aria-hidden /><p>“{t.text}”</p><b>{t.name}</b><small>{t.role}</small></figure>)}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
