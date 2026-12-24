import Link from 'next/link'
import type { Img } from '@/cms/types'

export default function PageHero({ tag, title, image, text, crumbs }: { tag?: string; title: string; image?: Img; text?: string; crumbs?: [string, string][] }) {
  return (
    <section className={`page-hero${image?.src ? '' : ' page-hero--plain'}`}>
      {image?.src && <div className="page-hero-bg" style={{ backgroundImage: `url(${image.src})`, backgroundPosition: image.pos || 'center' }} />}
      <div className="container">
        {tag && <span className="tag" style={{ color: 'var(--gold-light)' }}>{tag}</span>}
        <h1>{title}</h1>
        {text && <p className="lead" style={{ color: 'rgba(255,255,255,0.75)' }}>{text}</p>}
        <p className="crumbs">
          <Link href="/">Home</Link>
          {(crumbs || []).map(([l, h]) => <span key={h}> / <Link href={h}>{l}</Link></span>)} / {title}
        </p>
      </div>
    </section>
  )
}
