import type { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import PageHero from '@/components/PageHero'
import { ContactForm } from '@/components/Forms'
import { WhatsAppIcon, waLink } from '@/components/WhatsApp'
import { getContent } from '@/cms/store'
import { services, tel } from '@/lib/site'

export const metadata: Metadata = { title: 'Contact Us' }

export default function Contact() {
  const { contact: c, site } = getContent()
  return (
    <>
      <PageHero tag={c.tag} title={c.title} image={c.headerImage} />
      <section className="section section--soft">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {site.phone && <div className="info-card"><span className="icon-box"><Phone size={20} /></span><div><small>Phone</small><a href={tel(site.phone)}>{site.phone}</a></div></div>}
            {site.whatsapp && <div className="info-card"><span className="icon-box"><WhatsAppIcon size={20} /></span><div><small>WhatsApp</small><a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer">{site.whatsapp}</a></div></div>}
            {site.email && <div className="info-card"><span className="icon-box"><Mail size={20} /></span><div><small>Email</small><a href={`mailto:${site.email}`}>{site.email}</a></div></div>}
            {site.address && <div className="info-card"><span className="icon-box"><MapPin size={20} /></span><div><small>Address</small><p style={{ whiteSpace: 'pre-line' }}>{site.address}</p></div></div>}
            {site.hours && <div className="info-card"><span className="icon-box"><Clock size={20} /></span><div><small>Business hours</small><p>{site.hours}</p></div></div>}
            {c.mapQuery && <iframe className="map" title={`Map: ${c.mapQuery}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`} />}
          </div>
          <div className="form-card">
            <h2 className="h2" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>{c.formTitle}</h2>
            <ContactForm services={services().map((s) => s.title)} success={c.success} email={site.email} />
          </div>
        </div>
      </section>
    </>
  )
}
