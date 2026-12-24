import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import { getContent } from '@/cms/store'

export const metadata: Metadata = { title: 'Terms of Service' }

export default function Page() {
  const { legal, site } = getContent()
  return (
    <>
      <PageHero title="Terms of Service" />
      <section className="section">
        <div className="container prose">
          {legal.terms.filter(Boolean).map((t, i) => <p key={i}>{t}</p>)}
          {site.email && <p>Questions? Write to <a href={`mailto:${site.email}`} style={{ color: 'var(--gold-dark)', fontWeight: 600 }}>{site.email}</a>.</p>}
        </div>
      </section>
    </>
  )
}
