import type { Metadata } from 'next'
import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import { getContent } from '@/cms/store'

export const metadata: Metadata = { title: 'Industries' }

export default function Industries() {
  const { industries: d } = getContent()
  return (
    <>
      <PageHero tag={d.tag} title={d.title} image={d.headerImage} text={d.intro} />
      <section className="section section--soft">
        <div className="container">
          <div className="grid">
            {d.items.map((it, i) => (
              <article key={i} className="ind">
                <span className="icon-box"><Icon name={it.icon} /></span>
                <h3>{it.title}</h3>
                <p>{it.desc}</p>
                {(it.challenges.some(Boolean) || it.solutions.some(Boolean)) && (
                  <div className="ind-cols">
                    {it.challenges.some(Boolean) && <div className="bad"><h4>Challenges</h4><ul>{it.challenges.filter(Boolean).map((c, j) => <li key={j}><AlertTriangle size={14} aria-hidden />{c}</li>)}</ul></div>}
                    {it.solutions.some(Boolean) && <div className="good"><h4>How we help</h4><ul>{it.solutions.filter(Boolean).map((c, j) => <li key={j}><CheckCircle2 size={14} aria-hidden />{c}</li>)}</ul></div>}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
