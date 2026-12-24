// Admin page forms: which fields can be edited, with labels and help texts.
import { type Section, img, text, area, url, email, strings, list, at } from '@/cms/types'

const ICON_HINT = 'One of: truck, ship, plane, warehouse, file, package, route, van, shield, globe, lock, users, headset, sliders, target, compass, sprout, pickaxe, droplet, heart, bag, factory, hammer, handshake, clock, award.'
const itd = [text('icon', 'Icon', ICON_HINT), text('title', 'Title'), area('desc', 'Description')]
const stats = (k: string) => list(k, 'Figures', 'figure', [text('value', 'Figure', 'e.g. 12+'), text('label', 'Label', 'e.g. Years of experience')], { titleKey: 'label', hint: 'Only real, verifiable figures. Hidden while empty.' })
const IMG0 = { src: '', pos: '', alt: '' }

export const ITEM_TEMPLATES: Record<string, unknown> = {
  'home.stats': { value: '', label: '' },
  'about.stats': { value: '', label: '' },
  'home.testimonials': { name: '', role: '', text: '' },
  'projects.items': { image: IMG0, title: '', category: '', location: '', desc: '', challenge: '', solution: '', results: [] },
  'projects.items.results': '',
  'tracking.shipments': { number: '', status: '', origin: '', destination: '', current: '', eta: '', updates: [] },
  'tracking.shipments.updates': { date: '', place: '', note: '' },
}

export const SECTIONS: Section[] = [
  {
    id: 'site', label: 'Company & contact', page: '/contact',
    intro: 'Name, phone, WhatsApp, email and social links. They appear in the top bar, footer and contact page.',
    fields: [
      text('site.name', 'Company name'),
      text('site.shortName', 'Logo: big letters', 'e.g. WBR'), text('site.logoSub', 'Logo: small line'),
      text('site.tagline', 'Slogan'),
      email('site.email', 'Email', 'Shown on the site. Form messages are also sent here when email is set up.'),
      text('site.phone', 'Phone', 'Leave empty to hide.'),
      text('site.whatsapp', 'WhatsApp number', 'With country code, e.g. +237 6XX XXX XXX. Leave empty to hide the WhatsApp buttons.'),
      area('site.address', 'Address'),
      text('site.hours', 'Business hours'),
      text('site.announcement', 'Top bar text'),
      area('site.footerText', 'Footer description'),
      url('site.social.facebook', 'Facebook link', 'Full address starting with https://. Leave empty to hide.'),
      url('site.social.linkedin', 'LinkedIn link'), url('site.social.instagram', 'Instagram link'), url('site.social.x', 'X (Twitter) link'), url('site.social.youtube', 'YouTube link'),
      text('site.seoTitle', 'Title in Google'), area('site.seoDescription', 'Description in Google'), url('site.url', 'Website address'),
    ],
  },
  {
    id: 'tracking', label: 'Shipment tracking', page: '/tracking',
    intro: 'Add a shipment here and give its tracking number to your client. They can then follow it on the Tracking page. Update the status and add a line to "Updates" each time the cargo moves.',
    fields: [
      list('tracking.shipments', 'Shipments', 'shipment', [
        text('number', 'Tracking number', 'e.g. WBR-24015. The client types this on the Tracking page.'),
        text('status', 'Status', 'e.g. Collected, In transit, At port, Customs clearance, Out for delivery, Delivered, On hold'),
        text('origin', 'From', 'e.g. Douala, Cameroon'), text('destination', 'To', 'e.g. N’Djamena, Chad'),
        text('current', 'Current location'), text('eta', 'Expected delivery', 'e.g. 14 March 2027'),
        list('updates', 'Updates (newest first)', 'update', [text('date', 'Date'), text('place', 'Place'), text('note', 'What happened')], { titleKey: 'note' }),
      ], { titleKey: 'number', hint: 'Shipments are never listed on the site: a visitor only sees the one whose exact number they type.' }),
      img('tracking.headerImage', 'Tracking page: top photo'), text('tracking.tag', 'Small line'), text('tracking.title', 'Title'), area('tracking.intro', 'Text'),
      area('tracking.notFound', 'Message when a number is not found'),
    ],
  },
  {
    id: 'home', label: 'Home page', page: '/',
    fields: [
      ...at('home.hero', [img('image', 'Banner photo', 'Wide photo, at least 1920 px.'), text('tag', 'Banner: small line'), text('title', 'Banner: title'), text('highlight', 'Banner: gold word(s)'), area('text', 'Banner: text'), text('primary', 'Banner: quote button'), text('secondary', 'Banner: tracking button')]),
      stats('home.stats'),
      text('home.servicesTag', 'Services: small line'), text('home.servicesTitle', 'Services: title', 'The services themselves are in the "Services" tab.'), area('home.servicesText', 'Services: text'),
      ...at('home.feature', [img('image', 'Expertise: photo'), text('tag', 'Expertise: small line'), text('title', 'Expertise: title'), area('text', 'Expertise: text'), strings('points', 'Expertise: points', 'point')]),
      text('home.processTag', 'Process: small line'), text('home.processTitle', 'Process: title'),
      list('home.process', 'Process steps', 'step', [text('title', 'Title'), area('desc', 'Description')]),
      text('home.industriesTag', 'Industries: small line'), text('home.industriesTitle', 'Industries: title', 'The industries are in the "Industries" tab.'),
      text('home.trackTag', 'Tracking band: small line'), text('home.trackTitle', 'Tracking band: title'), area('home.trackText', 'Tracking band: text'), img('home.trackImage', 'Tracking band: photo'),
      text('home.whyTag', '"Why us": small line'), text('home.whyTitle', '"Why us": title'), list('home.why', '"Why us" points', 'point', itd),
      text('home.testimonialsTag', 'Testimonials: small line'), text('home.testimonialsTitle', 'Testimonials: title'),
      list('home.testimonials', 'Testimonials', 'testimonial', [text('name', 'Name'), text('role', 'Role and company'), area('text', 'What they said')], { titleKey: 'name', hint: 'Only real client feedback, with their permission. Hidden while empty.' }),
      text('home.projectsTag', 'Projects: small line'), text('home.projectsTitle', 'Projects: title', 'The first three projects of the "Projects" tab appear here.'),
    ],
  },
  {
    id: 'services', label: 'Services', page: '/services',
    intro: 'Each service has its own page. Changing a service name also changes its web address.',
    fields: [
      list('services.items', 'Services', 'service', [text('title', 'Name'), text('icon', 'Icon', ICON_HINT), img('image', 'Photo'), area('short', 'Short description (cards)'), area('desc', 'Full description'), strings('benefits', 'Benefits', 'benefit'), strings('features', 'What’s included', 'item')]),
      img('services.headerImage', 'Services page: top photo'), text('services.tag', 'Small line'), text('services.title', 'Title'), area('services.intro', 'Introduction'),
    ],
  },
  {
    id: 'industries', label: 'Industries', page: '/industries',
    fields: [
      list('industries.items', 'Industries', 'industry', [text('icon', 'Icon', ICON_HINT), text('title', 'Name'), area('desc', 'Short description'), strings('challenges', 'Challenges', 'challenge'), strings('solutions', 'How we help', 'point')]),
      img('industries.headerImage', 'Top photo'), text('industries.tag', 'Small line'), text('industries.title', 'Title'), area('industries.intro', 'Introduction'),
    ],
  },
  {
    id: 'network', label: 'Offices & routes', page: '/network',
    fields: [
      list('network.offices', 'Offices', 'office', [text('city', 'City'), text('country', 'Country'), area('address', 'Address'), text('phone', 'Phone'), email('email', 'Email'), text('hours', 'Opening hours'), text('hq', 'Headquarters?', 'Type "yes" for the head office, leave empty otherwise.')], { titleKey: 'city' }),
      list('network.routes', 'Routes', 'route', [text('name', 'Name'), text('route', 'Cities on the route'), text('transit', 'Usual transit time (optional)'), area('desc', 'Description')]),
      img('network.headerImage', 'Top photo'), text('network.tag', 'Small line'), text('network.title', 'Title'), area('network.intro', 'Introduction'),
      text('network.officesTag', 'Offices: small line'), text('network.officesTitle', 'Offices: title'), text('network.routesTag', 'Routes: small line'), text('network.routesTitle', 'Routes: title'),
    ],
  },
  {
    id: 'projects', label: 'Projects', page: '/projects',
    intro: 'The Projects page and menu link appear once you add a first project.',
    fields: [
      list('projects.items', 'Projects', 'project', [img('image', 'Photo'), text('title', 'Project name'), text('category', 'Service'), text('location', 'Location'), area('desc', 'Short description'), area('challenge', 'The challenge'), area('solution', 'What we did'), strings('results', 'Results', 'result')], { hint: 'Only real projects. Newest first.' }),
      img('projects.headerImage', 'Top photo'), text('projects.tag', 'Small line'), text('projects.title', 'Title'), area('projects.intro', 'Introduction'),
    ],
  },
  {
    id: 'about', label: 'About page', page: '/about',
    fields: [
      img('about.headerImage', 'Top photo'), img('about.image', 'Photo next to the story'),
      text('about.storyTag', 'Story: small line'), text('about.storyTitle', 'Story: title'), strings('about.story', 'Story: paragraphs', 'paragraph'),
      stats('about.stats'),
      text('about.valuesTag', 'Values: small line'), text('about.valuesTitle', 'Values: title'), list('about.values', 'Values', 'value', itd),
    ],
  },
  {
    id: 'contact', label: 'Contact & quote pages', page: '/contact',
    intro: 'The email, phone and hours are in "Company & contact".',
    fields: [
      img('contact.headerImage', 'Contact page: top photo'), text('contact.tag', 'Contact page: small line'), text('contact.title', 'Contact page: title'),
      text('contact.formTitle', 'Contact form: title'), area('contact.success', 'Message after sending (contact)'),
      text('contact.mapQuery', 'Map location', 'Address or place shown on the map, e.g. Bonapriso, Douala, Cameroon. Leave empty to hide the map.'),
      text('quote.tag', 'Quote page: small line'), text('quote.title', 'Quote page: title'), area('quote.text', 'Quote page: text'), area('quote.success', 'Message after sending (quote)'),
      text('cta.tag', 'Final band (all pages): small line'), text('cta.title', 'Final band: title'), area('cta.text', 'Final band: text'), img('cta.image', 'Final band: photo'),
    ],
  },
  {
    id: 'legal', label: 'Privacy & terms', page: '/privacy',
    fields: [strings('legal.privacy', 'Privacy policy', 'paragraph'), strings('legal.terms', 'Terms of service', 'paragraph')],
  },
]
