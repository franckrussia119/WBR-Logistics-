import Link from 'next/link'
import { Truck } from 'lucide-react'
import { BrandIcon, BRAND_LABELS } from './Brands'
import { getContent } from '@/cms/store'
import { services, projects, tel } from '@/lib/site'
import { waLink } from './WhatsApp'

const SOCIAL = ['facebook', 'linkedin', 'instagram', 'x', 'youtube'] as const

export default function Footer() {
  const { site } = getContent()
  const social = SOCIAL.filter((k) => site.social[k])
  const company: [string, string][] = [['/about', 'About Us'], ['/industries', 'Industries'], ['/network', 'Our Network'], ...(projects().length ? [['/projects', 'Projects'] as [string, string]] : []), ['/tracking', 'Track a Shipment'], ['/quote', 'Get a Quote'], ['/contact', 'Contact']]
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo">
              <span className="logo-mark"><Truck size={22} strokeWidth={2.5} aria-hidden /></span>
              <span className="logo-text"><b>{site.shortName}</b><small>{site.logoSub}</small></span>
            </Link>
            <p className="footer-desc">{site.footerText}</p>
            {social.length > 0 && (
              <div className="social">
                {social.map((k) => <a key={k} href={site.social[k]} target="_blank" rel="noopener noreferrer" aria-label={BRAND_LABELS[k]}><BrandIcon name={k} size={17} /></a>)}
              </div>
            )}
          </div>
          <div className="footer-links">
            <h4>Company</h4>
            {company.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
          </div>
          <div className="footer-links">
            <h4>Services</h4>
            {services().slice(0, 8).map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}
          </div>
          <div>
            <h4>Contact Us</h4>
            <div className="footer-contact">
              {site.phone && <div><small>Phone</small><a href={tel(site.phone)}>{site.phone}</a></div>}
              {site.whatsapp && <div><small>WhatsApp</small><a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer">{site.whatsapp}</a></div>}
              {site.email && <div><small>Email</small><a href={`mailto:${site.email}`}>{site.email}</a></div>}
              {site.address && <div><small>Address</small><span style={{ whiteSpace: 'pre-line' }}>{site.address}</span></div>}
              {site.hours && <div><small>Hours</small><span>{site.hours}</span></div>}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            <span>{site.tagline}</span>
            <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
