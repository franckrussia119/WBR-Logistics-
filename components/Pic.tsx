import type { Img } from '@/cms/types'

// <img> for an editable photo. Renders nothing when no photo is set.
export default function Pic({ img, alt, className, style }: { img?: Img; alt?: string; className?: string; style?: React.CSSProperties }) {
  if (!img?.src) return null
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={img.src} alt={alt ?? img.alt ?? ''} loading="lazy" className={className} style={{ objectPosition: img.pos || 'center', ...style }} />
}
