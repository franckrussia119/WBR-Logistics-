import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import ProjectCard from '@/components/ProjectCard'
import { getContent } from '@/cms/store'
import { projects } from '@/lib/site'

export const metadata: Metadata = { title: 'Projects' }

export default function Projects() {
  const list = projects()
  if (!list.length) notFound()
  const { projects: p } = getContent()
  return (
    <>
      <PageHero tag={p.tag} title={p.title} image={p.headerImage} text={p.intro} />
      <section className="section section--soft">
        <div className="container"><div className="grid">{list.map((x) => <ProjectCard key={x.slug} p={x} />)}</div></div>
      </section>
      <CtaBand />
    </>
  )
}
