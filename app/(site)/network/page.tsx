import type { Metadata } from 'next'
import { MapPin, Phone, Mail, Clock, Timer } from 'lucide-react'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import { getContent } from '@/cms/store'
import { tel } from '@/lib/site'

export const metadata: Metadata = { title: 'Our Network' }

export default function Network() {
  const { network: n, site } = getContent()
  return (
    <>
      <PageHero tag={n.tag} title={n.title} image={n.headerImage} text={n.intro} />
      {n.offices.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="head center"><span className="tag">{n.officesTag}</span><h2 className="h2">{n.officesTitle}</h2></div>
            <div className="grid">
              {n.offices.map((o, i) => {
                const hq = /^(y|oui|true|1)/i.test(o.hq.trim()); const phone = o.phone || (hq ? site.phone : ''), mail = o.email || (hq ? site.email : ''), addr = o.address || (hq ? site.address : '')
                return (
                  <article key={i} className="office">
                    <h3>{o.city}{o.country && <span style={{ color: 'var(--muted)', fontWeight: 600 }}>, {o.country}</span>}{hq && <span className="hq">Headquarters</span>}</h3>
                    <ul>
                      {addr && <li><MapPin size={16} aria-hidden /><span style={{ whiteSpace: 'pre-line' }}>{addr}</span></li>}
                      {phone && <li><Phone size={16} aria-hidden /><a href={tel(phone)}>{phone}</a></li>}
                      {mail && <li><Mail size={16} aria-hidden /><a href={`mailto:${mail}`}>{mail}</a></li>}
                      {o.hours && <li><Clock size={16} aria-hidden />{o.hours}</li>}
                    </ul>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}
      {n.routes.length > 0 && (
        <section className="section section--dark">
          <div className="container">
            <div className="head center"><span className="tag">{n.routesTag}</span><h2 className="h2">{n.routesTitle}</h2></div>
            <div className="grid">
              {n.routes.map((r, i) => (
                <article key={i} className="route">
                  <h3>{r.name}</h3>
                  {r.route && <p className="path">{r.route}</p>}
                  {r.desc && <p>{r.desc}</p>}
                  {r.transit && <span className="transit"><Timer size={15} aria-hidden /> {r.transit}</span>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  )
}
