import Link from 'next/link'
import { getContent } from '@/cms/store'
import { WhatsAppIcon, waLink } from './WhatsApp'

export default function CtaBand() {
  const { cta, site } = getContent()
  return (
    <section className="cta-band">
      {cta.image.src && <div className="cta-band-bg" style={{ backgroundImage: `url(${cta.image.src})`, backgroundPosition: cta.image.pos || 'center' }} />}
      <div className="container">
        {cta.tag && <span className="tag">{cta.tag}</span>}
        <h2>{cta.title}</h2>
        {cta.text && <p>{cta.text}</p>}
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <Link href="/quote" className="btn btn--primary">Get a Free Quote</Link>
          {site.whatsapp
            ? <a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp"><WhatsAppIcon /> WhatsApp Us</a>
            : <Link href="/contact" className="btn btn--ghost">Contact Us</Link>}
        </div>
      </div>
    </section>
  )
}
