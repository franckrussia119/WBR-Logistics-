import Link from 'next/link'
import { MapPin } from 'lucide-react'
import Pic from './Pic'
import type { Img } from '@/cms/types'

export default function ProjectCard({ p }: { p: { slug: string; title: string; image: Img; category: string; location: string; desc: string } }) {
  return (
    <Link href={`/projects/${p.slug}`} className="project" style={{ display: 'block' }}>
      <div className="project-media"><Pic img={p.image} alt={p.title} />{p.category && <span className="chip">{p.category}</span>}</div>
      <div className="project-body">
        {p.location && <p className="loc"><MapPin size={13} aria-hidden /> {p.location}</p>}
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
      </div>
    </Link>
  )
}
