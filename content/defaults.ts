// ---------------------------------------------------------------------------
// Default content of the site. Everything here can be changed from the admin
// page (/admin); saved changes are stored in DATA_DIR/content.json.
// Figures, testimonials, projects and shipments start empty on purpose: they
// appear on the site once real ones are entered.
// ---------------------------------------------------------------------------
import type { Img } from '@/cms/types'

const U = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80`
const im = (src: string, alt = '', pos = 'center'): Img => ({ src, pos, alt })
const TRUCK = 'photo-1601584115197-04ecc0da31d7', SHIP = 'photo-1494412574643-ff11b0a5c1c3', PLANE = 'photo-1583500178690-f7fd806ff7ac',
  WAREHOUSE = 'photo-1553413077-190dd305871c', DOCS = 'photo-1554224155-6726b3ff858f', HANDLING = 'photo-1519003722824-194d4455a60c',
  CHAIN = 'photo-1566576912321-d58ddd7a6088', VAN = 'photo-1620714223084-8fcacc6dfd8d', PORT = 'photo-1495364141860-b0d03eccd065'

type Stat = { value: string; label: string }
type ITD = { icon: string; title: string; desc: string }
type Shipment = { number: string; status: string; origin: string; destination: string; current: string; eta: string; updates: { date: string; place: string; note: string }[] }
type Project = { image: Img; title: string; category: string; location: string; desc: string; challenge: string; solution: string; results: string[] }
type Testimonial = { name: string; role: string; text: string }

const service = (title: string, icon: string, image: string, short: string, desc: string, benefits: string[], features: string[]) =>
  ({ title, icon, image: im(U(image, 1200), title), short, desc, benefits, features })

export const DEFAULT_CONTENT = {
  site: {
    name: 'WBR Trans-Logistics',
    shortName: 'WBR',
    logoSub: 'Trans-Logistics',
    tagline: 'American Standards, African Excellence',
    email: 'logistics@wbrtrans.com',
    phone: '',
    whatsapp: '',
    address: 'Douala, Cameroon',
    hours: 'Mon – Sat: 8:00 AM – 6:00 PM',
    announcement: 'Road, sea and air freight, warehousing and customs clearance from Douala',
    footerText: 'Transport and logistics solutions that keep your business moving: road, sea and air freight, warehousing and customs clearance from Douala to Africa and beyond.',
    url: 'https://wbrtrans.com',
    seoTitle: 'WBR Trans-Logistics | Freight, Warehousing and Customs Clearance in Cameroon',
    seoDescription: 'WBR Trans-Logistics moves cargo by road, sea and air, stores it and clears it through customs. Based in Douala, Cameroon, serving Central and West Africa and international routes.',
    social: { facebook: '', linkedin: '', instagram: '', x: '', youtube: '' },
  },

  home: {
    hero: {
      image: im(U(TRUCK, 1920), 'Freight truck on the highway'),
      tag: 'Logistics & Transportation',
      title: 'Moving Your Business',
      highlight: 'Forward',
      text: 'Reliable transportation and logistics designed to keep your business moving: road, sea and air freight, warehousing and customs clearance across Africa and beyond.',
      primary: 'Get a Quote',
      secondary: 'Track a Shipment',
    },
    stats: [] as Stat[],
    servicesTag: 'What We Do',
    servicesTitle: 'Our Services',
    servicesText: 'Logistics solutions shaped around your cargo, your route and your timeline.',
    feature: {
      image: im(U(CHAIN, 1200), 'Logistics coordination'),
      tag: 'Our Expertise',
      title: 'End-to-End Logistics Solutions',
      text: 'From first-mile pickup to final delivery, we coordinate every stage of your shipment with the same standard of care and accountability.',
      points: ['Reliable transportation', 'Clear communication at every stage', 'Professional cargo handling', 'Flexible solutions for every budget'],
    },
    processTag: 'Our Process',
    processTitle: 'How It Works',
    process: [
      { title: 'Request a Quote', desc: 'Tell us what you are shipping, from where and to where.' },
      { title: 'Plan the Shipment', desc: 'We choose the best route, mode and schedule for your cargo.' },
      { title: 'Collection', desc: 'We collect your cargo from the agreed pickup point.' },
      { title: 'Transport & Clearance', desc: 'Your cargo moves by road, sea or air, and we handle the paperwork.' },
      { title: 'Delivery', desc: 'Your cargo arrives at its destination with proof of delivery.' },
    ],
    industriesTag: 'Who We Serve',
    industriesTitle: 'Industries We Serve',
    trackTag: 'Shipment Tracking',
    trackTitle: 'Where is my cargo?',
    trackText: 'Enter the tracking number we gave you to see the latest status of your shipment.',
    trackImage: im(U(SHIP, 1600), 'Container ship at port'),
    whyTag: 'Our Promise',
    whyTitle: 'Why Choose WBR?',
    why: [
      { icon: 'shield', title: 'Reliable Delivery', desc: 'Consistent, dependable transport you can plan around.' },
      { icon: 'globe', title: 'Regional & International Reach', desc: 'Road links across Central and West Africa, with sea and air connections worldwide.' },
      { icon: 'lock', title: 'Secure Handling', desc: 'Careful cargo handling and protection at every touchpoint.' },
      { icon: 'users', title: 'Experienced Team', desc: 'Logistics professionals who know the routes, ports and border procedures.' },
      { icon: 'headset', title: 'Responsive Support', desc: 'One contact who keeps you informed from pickup to delivery.' },
      { icon: 'sliders', title: 'Flexible Solutions', desc: 'Services adapted to your cargo, schedule and budget.' },
    ] as ITD[],
    testimonialsTag: 'Testimonials',
    testimonialsTitle: 'What Our Clients Say',
    testimonials: [] as Testimonial[],
    projectsTag: 'Our Work',
    projectsTitle: 'Recent Projects',
  },

  services: {
    headerImage: im(U(PORT, 1920), 'Containers at port'),
    tag: 'What We Do',
    title: 'Our Services',
    intro: 'Road, sea and air freight, storage, customs clearance and delivery: one partner for the whole journey of your cargo.',
    items: [
      service('Road Transport', 'truck', TRUCK, 'Trucking across regional and cross-border routes.',
        'Our road transport service moves cargo of all sizes across regional and cross-border routes, coordinated by a team that knows the roads and the border procedures.',
        ['Flexible scheduling for time-sensitive cargo', 'Cross-border documents prepared for you', 'Regular updates while your cargo is on the road'],
        ['Full truckload (FTL) and groupage (LTL)', 'Temperature-controlled options on request', 'Regional and cross-border coverage']),
      service('Sea Freight', 'ship', SHIP, 'Cost-effective ocean freight for large volumes.',
        'For large-volume cargo, our sea freight service connects the Port of Douala with major ports worldwide, with full container (FCL) and shared container (LCL) options.',
        ['The most cost-effective option for bulk cargo', 'Full and shared container options', 'Port-to-port or door-to-door'],
        ['FCL and LCL shipping', 'Port handling coordination', 'Bill of lading and documentation support']),
      service('Air Freight', 'plane', PLANE, 'Fast air cargo for time-critical shipments.',
        'When speed matters most, air freight gets urgent shipments where they need to go, with priority handling and updates from departure to arrival.',
        ['The fastest transit times', 'Priority handling for urgent cargo', 'Door-to-door options'],
        ['Express and standard air freight', 'Booking with partner airlines', 'Updates from departure to arrival']),
      service('Warehousing', 'warehouse', WAREHOUSE, 'Secure storage and inventory management.',
        'Secure, organised storage for your goods, short or long term, with stock records that keep everything accounted for.',
        ['Secure, monitored storage', 'Stock records and reporting', 'Cross-docking and distribution'],
        ['Short and long-term storage', 'Pick, pack and dispatch', 'Bonded storage on request']),
      service('Customs Clearance', 'file', DOCS, 'Import and export documents handled for you.',
        'Customs procedures can slow down even the best-planned shipment. Our customs team prepares your documents and follows your file with the authorities so your cargo keeps moving.',
        ['Fewer clearance delays', 'Compliance with local and international rules', 'One contact for your customs file'],
        ['Import and export declarations', 'Duty and tariff classification support', 'Bonded transit coordination']),
      service('Cargo Handling', 'package', HANDLING, 'Professional loading, unloading and protection.',
        'Proper handling protects your cargo from the first touchpoint to the last. Our teams manage loading, unloading and packing with care.',
        ['Lower risk of damage in transit', 'Trained handling teams', 'Equipment for fragile or oversized cargo'],
        ['Loading and unloading', 'Palletising and crating', 'Fragile and oversized cargo']),
      service('Supply Chain Management', 'route', CHAIN, 'One partner for your whole supply chain.',
        'We coordinate every link of your supply chain, from suppliers to final delivery, so you deal with one accountable partner instead of many.',
        ['One point of contact', 'Less coordination work for your team', 'Clear reporting on every shipment'],
        ['Route and carrier planning', 'Supplier coordination', 'Shipment reports']),
      service('Last-Mile Delivery', 'van', VAN, 'Reliable delivery to your customer’s door.',
        'The last mile is where customer experience is won or lost. We deliver the final leg on time, with confirmation of delivery.',
        ['Reliable delivery windows', 'Delivery updates', 'Proof of delivery on every shipment'],
        ['Scheduled and same-day options', 'Delivery confirmation and signatures', 'Deliveries in Douala, Yaoundé and other cities']),
    ],
  },

  industries: {
    headerImage: im(U(HANDLING, 1920), 'Cargo being loaded'),
    tag: 'Who We Serve',
    title: 'Industries',
    intro: 'Every industry moves different cargo under different rules. These are the sectors we work with and how we help them.',
    items: [
      { icon: 'sprout', title: 'Agriculture & Food', desc: 'Linking producers with city markets and export ports.', challenges: ['Perishable goods that spoil with heat and delays', 'Slow border crossings'], solutions: ['Refrigerated transport on request', 'Documents prepared before the cargo reaches the border'] },
      { icon: 'pickaxe', title: 'Mining & Minerals', desc: 'Moving equipment in and bulk cargo out of remote sites.', challenges: ['Remote sites with poor roads', 'High-value cargo'], solutions: ['Heavy-duty trucks for difficult roads', 'Tracked, escorted convoys on request'] },
      { icon: 'droplet', title: 'Oil, Gas & Energy', desc: 'Equipment and spare parts for energy operations.', challenges: ['Oversized, heavy equipment', 'No room for delays on urgent spares'], solutions: ['Project cargo planning and heavy haulage', 'Express transport for urgent parts'] },
      { icon: 'heart', title: 'Healthcare & Pharma', desc: 'Medicines and medical equipment delivered in good condition.', challenges: ['Temperature-sensitive products', 'Urgent deadlines'], solutions: ['Cold chain transport and storage on request', 'Priority air freight and customs handling'] },
      { icon: 'bag', title: 'Retail & E-commerce', desc: 'Keeping shelves stocked and online orders moving.', challenges: ['Many small deliveries', 'Demand that changes quickly'], solutions: ['Groupage to lower freight costs', 'Warehousing with last-mile delivery'] },
      { icon: 'factory', title: 'Manufacturing', desc: 'Raw materials in, finished goods out.', challenges: ['Production stops when parts are late', 'Complex customs codes for components'], solutions: ['Scheduled deliveries timed to production', 'Customs support for imported components'] },
      { icon: 'hammer', title: 'Construction', desc: 'Steel, cement and machinery delivered to site.', challenges: ['Heavy, long or awkward materials', 'Tight project schedules'], solutions: ['Flatbeds and equipment for heavy loads', 'Deliveries planned with your site schedule'] },
      { icon: 'handshake', title: 'NGOs & Aid', desc: 'Relief and development supplies to the people who need them.', challenges: ['Difficult access to remote areas', 'Special customs rules for aid'], solutions: ['Route planning with local partners', 'Customs handling for humanitarian goods'] },
    ],
  },

  network: {
    headerImage: im(U(SHIP, 1920), 'Container ship'),
    tag: 'Where We Operate',
    title: 'Our Network',
    intro: 'Our headquarters in Douala sits next to Central Africa’s busiest port. From here we serve Cameroon, its neighbours and international routes by sea and air.',
    officesTag: 'Offices',
    officesTitle: 'Find Us',
    offices: [
      { city: 'Douala', country: 'Cameroon', address: '', phone: '', email: '', hours: 'Mon – Sat: 8:00 AM – 6:00 PM', hq: 'yes' },
    ],
    routesTag: 'Routes',
    routesTitle: 'Main Routes',
    routes: [
      { name: 'Central Africa Corridor', route: 'Douala – Yaoundé – Bangui – N’Djamena', transit: '', desc: 'Road transport from the Port of Douala to inland Cameroon and the landlocked capitals of the CEMAC region.' },
      { name: 'West Africa Corridor', route: 'Douala – Lagos – Accra – Abidjan', transit: '', desc: 'Road and coastal links between Cameroon and the main West African markets and ports.' },
      { name: 'International Sea & Air', route: 'Douala – Europe, Asia, Americas', transit: '', desc: 'Sea and air freight between Cameroon and the rest of the world, with customs clearance on arrival.' },
    ],
  },

  projects: {
    headerImage: im(U(WAREHOUSE, 1920), 'Warehouse'),
    tag: 'Our Work',
    title: 'Projects',
    intro: 'A selection of shipments and logistics projects we have handled for our clients.',
    items: [] as Project[],
  },

  about: {
    headerImage: im(U(WAREHOUSE, 1920), 'Warehouse'),
    image: im(U(TRUCK, 1000), 'WBR truck'),
    storyTag: 'Our Story',
    storyTitle: 'Your Trusted Logistics Partner',
    story: [
      'WBR Trans-Logistics was built on a simple standard: American standards, African excellence. We bring dependable, professional logistics practices to every shipment, wherever it is headed.',
      'From our base in Douala we coordinate road, sea and air freight, warehousing and customs clearance for clients who need a logistics partner they can plan around.',
      'Our network grows with our clients, and every new route is held to the same standard of care as our very first shipment.',
    ],
    stats: [] as Stat[],
    valuesTag: 'What Drives Us',
    valuesTitle: 'Mission, Vision & Values',
    values: [
      { icon: 'target', title: 'Mission', desc: 'Deliver reliable, professional logistics that keep our clients’ businesses moving.' },
      { icon: 'compass', title: 'Vision', desc: 'Be the logistics partner Africa trusts for operational excellence on every route we serve.' },
      { icon: 'shield', title: 'Values', desc: 'Reliability, transparency and accountability in every shipment we handle.' },
    ] as ITD[],
  },

  tracking: {
    headerImage: im(U(SHIP, 1920), 'Container ship at port'),
    tag: 'Shipment Tracking',
    title: 'Track Your Shipment',
    intro: 'Enter the tracking number we gave you when your cargo was collected.',
    notFound: 'We could not find that tracking number. Check it and try again, or contact us and we will give you an update.',
    shipments: [] as Shipment[],
  },

  contact: {
    headerImage: im(U(PORT, 1920), 'Port'),
    tag: 'Get in Touch',
    title: 'Contact Us',
    formTitle: 'Send Us a Message',
    success: 'Thank you! Your message has been sent. Our team will reply within one business day.',
    mapQuery: 'Douala, Cameroon',
  },

  quote: {
    tag: 'Get Started',
    title: 'Request a Quote',
    text: 'Tell us about your cargo and route. We will reply with a price and the best transport option.',
    success: 'Thank you! Your quote request has been received. Our team will contact you shortly.',
  },

  cta: {
    tag: 'Ready to Ship?',
    title: 'Let’s Move Your Cargo',
    text: 'Get a free quote today and find out how we can make your logistics simpler.',
    image: im(U(PORT, 1600), 'Containers at port'),
  },

  legal: {
    privacy: [
      'We collect only the information you send us through our forms (such as your name, email, phone number and shipment details) so that we can answer your request and deliver our services.',
      'We do not sell your information. We share it only with partners who need it to move your cargo (carriers, customs authorities) or when the law requires it.',
      'You can ask us at any time to see, correct or delete the information we hold about you by writing to our email address.',
    ],
    terms: [
      'Prices given on this website or in a quote are estimates until confirmed in writing by WBR Trans-Logistics.',
      'Transport, storage and customs services are provided under the terms of the agreement signed for each shipment.',
      'Tracking information is provided for convenience and may not always reflect the exact real-time position of a shipment.',
    ],
  },
}

export type Content = typeof DEFAULT_CONTENT
