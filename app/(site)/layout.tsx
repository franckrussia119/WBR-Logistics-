import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { WhatsAppIcon, waLink } from '@/components/WhatsApp'
import { getContent } from '@/cms/store'
import { services, projects } from '@/lib/site'

export const dynamic = 'force-dynamic'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { site } = getContent()
  return (
    <>
      <Header mark={site.shortName} sub={site.logoSub} email={site.email} phone={site.phone} hours={site.hours} announcement={site.announcement}
        services={services().map((s) => [s.title, s.slug] as [string, string])} hasProjects={projects().length > 0} />
      <main>{children}</main>
      <Footer />
      {site.whatsapp && <a className="wa-float" href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WhatsAppIcon size={28} /></a>}
    </>
  )
}
