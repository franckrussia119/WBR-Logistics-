import type { Metadata } from 'next'
import { Mail, Phone, Clock } from 'lucide-react'
import PageHero from '@/components/PageHero'
import { QuoteForm } from '@/components/Forms'
import { getContent } from '@/cms/store'
import { services, tel } from '@/lib/site'

export const metadata: Metadata = { title: 'Request a Quote' }

export default function QuotePage({ searchParams }: { searchParams: { service?: string } }) {
  const { quote: q, site } = getContent()
  return (
    <>
      <PageHero tag={q.tag} title={q.title} text={q.text} />
      <section className="section section--soft">
        <div className="container detail">
          <div className="form-card">
            <QuoteForm services={services().map((s) => s.title)} success={q.success} email={site.email} initialService={typeof searchParams.service === 'string' ? searchParams.service : ''} />
          </div>
          <aside className="side">
            {site.phone && <div className="info-card"><span className="icon-box"><Phone size={20} /></span><div><small>Call us</small><a href={tel(site.phone)}>{site.phone}</a></div></div>}
            {site.email && <div className="info-card"><span className="icon-box"><Mail size={20} /></span><div><small>Email</small><a href={`mailto:${site.email}`}>{site.email}</a></div></div>}
            {site.hours && <div className="info-card"><span className="icon-box"><Clock size={20} /></span><div><small>Hours</small><p>{site.hours}</p></div></div>}
          </aside>
        </div>
      </section>
    </>
  )
}
