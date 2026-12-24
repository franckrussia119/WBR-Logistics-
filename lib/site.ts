import { getContent } from '@/cms/store'

export const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item'

function withSlugs<T extends { title: string }>(items: T[]) {
  const seen = new Map<string, number>()
  return items.filter((i) => i.title.trim()).map((i) => {
    const base = slugify(i.title)
    const n = (seen.get(base) || 0) + 1
    seen.set(base, n)
    return { ...i, slug: n > 1 ? `${base}-${n}` : base }
  })
}

export const services = () => withSlugs(getContent().services.items)
export const projects = () => withSlugs(getContent().projects.items)
export const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`
