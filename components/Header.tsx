'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, Mail, Phone, Clock, PackageSearch, Truck } from 'lucide-react'

type Props = { mark: string; sub: string; email: string; phone: string; hours: string; announcement: string; services: [string, string][]; hasProjects: boolean }

export default function Header({ mark, sub, email, phone, hours, announcement, services, hasProjects }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    fn(); window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  useEffect(() => { setOpen(false); setMenu(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setMenu(false) } }
    window.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc) }
  }, [open])

  const cur = (h: string): 'page' | undefined => (h === '/' ? pathname === '/' : pathname.startsWith(h)) ? 'page' : undefined
  const links: [string, string][] = [['/about', 'About'], ['/industries', 'Industries'], ['/network', 'Network'], ...(hasProjects ? [['/projects', 'Projects'] as [string, string]] : []), ['/contact', 'Contact']]

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="topbar-info">
            {announcement && !phone && <span className="hide-sm">{announcement}</span>}
            {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}><Phone size={13} aria-hidden /> {phone}</a>}
            {email && <a href={`mailto:${email}`} className="hide-xs"><Mail size={13} aria-hidden /> {email}</a>}
            {hours && phone && <span className="hide-sm"><Clock size={13} aria-hidden /> {hours}</span>}
          </div>
          <Link href="/tracking" className="topbar-btn"><PackageSearch size={12} aria-hidden style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />Track Shipment</Link>
        </div>
      </div>
      <nav className={`nav${scrolled || open ? ' scrolled' : ''}`} aria-label="Main">
        <div className="container">
          <Link href="/" className="logo" aria-label={`${mark} ${sub}, home`}>
            <span className="logo-mark"><Truck size={22} strokeWidth={2.5} aria-hidden /></span>
            <span className="logo-text"><b>{mark}</b><small>{sub}</small></span>
          </Link>
          <div className="nav-links">
            <Link href="/" className="nav-link" aria-current={cur('/')}>Home</Link>
            <Link href="/about" className="nav-link" aria-current={cur('/about')}>About</Link>
            <div className="dropdown" onMouseEnter={() => setMenu(true)} onMouseLeave={() => setMenu(false)}>
              <button type="button" className="nav-link" aria-expanded={menu} aria-haspopup="true" onClick={() => setMenu(!menu)} aria-current={cur('/services')}>
                Services <ChevronDown size={14} aria-hidden />
              </button>
              {menu && (
                <div className="dropdown-menu">
                  {services.map(([l, s]) => <Link key={s} href={`/services/${s}`}>{l}</Link>)}
                  <Link href="/services" style={{ color: 'var(--gold-light)' }}>All services</Link>
                </div>
              )}
            </div>
            {links.slice(1).map(([h, l]) => <Link key={h} href={h} className="nav-link" aria-current={cur(h)}>{l}</Link>)}
            <Link href="/quote" className="btn btn--primary nav-cta">Get a Quote</Link>
          </div>
          <button type="button" className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="mobile-menu">
          {[['/', 'Home'], ['/services', 'Services'], ...links, ['/tracking', 'Track a Shipment']].map(([h, l]) => (
            <Link key={h} href={h} aria-current={cur(h)}>{l}</Link>
          ))}
          <Link href="/quote" className="btn btn--primary">Get a Quote</Link>
        </div>
      )}
    </>
  )
}
