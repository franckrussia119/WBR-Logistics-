import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Icon from './Icon'
import Pic from './Pic'
import type { Img } from '@/cms/types'

export default function ServiceCard({ s }: { s: { slug: string; title: string; icon: string; image: Img; short: string } }) {
  return (
    <Link href={`/services/${s.slug}`} className="svc">
      {s.image.src && <div className="svc-media"><Pic img={s.image} alt={s.title} /><span className="svc-icon"><Icon name={s.icon} /></span></div>}
      <div className="svc-body">
        {!s.image.src && <span className="icon-box" style={{ background: '#fbf6e6', borderColor: '#efe1b0', color: 'var(--gold-dark)' }}><Icon name={s.icon} /></span>}
        <h3>{s.title}</h3>
        <p>{s.short}</p>
        <span className="more">Learn more <ArrowRight size={15} aria-hidden /></span>
      </div>
    </Link>
  )
}
