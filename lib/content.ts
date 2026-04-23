export type NavItem = {
  id: string
  label: string
}

export const siteContent = {
  nav: [
    { id: 'home', label: 'Home' },
    { id: 'story', label: 'Story' },
    { id: 'origin', label: 'Origin' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'process', label: 'Process' },
    { id: 'export', label: 'Export' },
    { id: 'global', label: 'Global' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'faq', label: 'FAQ' },
  ] satisfies NavItem[],

  hero: {
    eyebrow: "Joseph's House — Premium Ugandan Robusta",
    title: 'Rooted in Kabulasoke. Crafted for the world.',
    body:
      "From Kabulasoke in Gomba District, Joseph's House presents Ugandan Robusta through a premium, story-led experience designed for global buyers, roasters, hospitality brands, and trade conversations.",
    primaryCta: {
      label: 'Inquire by Email',
      href: 'mailto:hello@josephshouse.coffee',
    },
    secondaryCta: {
      label: 'Explore the Story',
      href: '#story',
    },
    video: '/media/josephs-house-hero.mp4',
    poster: '/media/josephs-house-hero-poster.jpg',
    stats: [
      { label: 'Origin', value: 'Uganda' },
      { label: 'Coffee', value: 'Robusta' },
      { label: 'Location', value: 'Kabulasoke' },
    ],
  },

  founder: {
    title: 'Built by land, discipline, and steady work.',
    body: [
      "Joseph's House was founded by Joseph Kaweesa in Kabulasoke, Gomba District, Central Region, Uganda.",
      'The brand stands for care, discipline, community, and the long patience that coffee farming demands. The story is grounded in real agricultural rhythm: early mornings, seasonal labor, practical knowledge, and the pride of growing coffee that can travel from Ugandan soil to buyers around the world.',
    ],
    quote:
      'We believe good coffee carries more than flavor. It carries the dignity of the land, the work behind it, and the people who care for it.',
    image: '/media/josephs-house-founder.jpg',
  },

  origin: {
    title: 'Ugandan origin with depth and resilience.',
    body:
      "Joseph's House is based in Kabulasoke in Gomba District, part of Central Uganda's long Robusta-growing tradition. The story here is not only scale. It is attentive cultivation, local growing knowledge, and an origin identity strong enough to support premium presentation.",
    image: '/media/josephs-house-origin.jpg',
    highlights: [
      'Kabulasoke, Gomba District, Central Region, Uganda',
      'Robusta coffee focus',
      'Origin-led and export-minded positioning',
      'Built for importers, roasters, distributors, and hospitality buyers',
    ],
  },

  products: {
    title: 'Ugandan Robusta, presented with modern clarity.',
    intro:
      "Joseph's House highlights Robusta as its signature coffee, presented with emphasis on origin, consistency, and commercial potential.",
    items: [
      {
        name: 'Estate Robusta',
        description:
          'A dependable Robusta profile for buyers seeking body, crema support, and strong coffee character for roasting and blending programs.',
        image: '/media/josephs-house-robusta-beans.jpg',
      },
      {
        name: 'Select Robusta Lots',
        description:
          'A curated presentation for buyers interested in differentiated lot storytelling and premium Ugandan positioning.',
        image: '/media/josephs-house-cherries1.jpg',
      },
      {
        name: 'Bulk Supply / Trade Inquiry',
        description:
          'A buyer-facing route for distributors, exporters, wholesalers, and hospitality partners exploring ongoing supply conversations.',
        image: '/media/josephs-house-global.jpg',
      },
    ],
  },

  process: {
    title: 'Care through every stage.',
    body:
      'The process story communicates seriousness and discipline: cultivation, harvest timing, sorting, drying, storage, and preparation for trade.',
    video: '/media/josephs-house-processing.mp4',
    steps: [
      'Farm cultivation and seasonal care',
      'Harvest selection',
      'Sorting and handling',
      'Drying and moisture protection',
      'Storage and preparation for trade',
    ],
  },

  exportReadiness: {
    title: 'Prepared for serious conversations.',
    body:
      "Joseph's House signals that export and distribution are possible, welcome, and worth exploring. The wording stays truthful and aspirational until exact certifications and buyer records are confirmed.",
    points: [
      'International buyer and distributor inquiries welcome',
      'Export-oriented presentation and communication',
      'Origin-driven brand story suitable for premium positioning',
      'Product details and commercial discussions available on request',
      'Compliance and certification details can be added as the business formalizes them',
    ],
  },

  globalReach: {
    title: 'From Central Uganda to the international market.',
    body:
      "Joseph's House is local in roots and global in outlook. This section expresses ambition through motion, light, and subtle 3D rather than exaggerated claims.",
  },

  gallery: {
    title: 'The mood of the farm.',
    intro:
      'Land, cherries, hands at work, drying, product detail, and atmosphere.',
    loopVideo: '/media/josephs-house-processing.mp4',
    items: [
      '/media/josephs-house-gallery-01.jpg',
      '/media/josephs-house-gallery-02.jpg',
      '/media/josephs-house-gallery-03.jpg',
      '/media/josephs-house-gallery-04.jpg',
    ],
  },

  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        question: "Where is Joseph's House located?",
        answer:
          "Joseph's House is based in Kabulasoke, Gomba District, in the Central Region of Uganda.",
      },
      {
        question: 'What type of coffee do you produce?',
        answer:
          "The site currently highlights Robusta as the farm's signature coffee.",
      },
      {
        question: 'Do you work with international buyers?',
        answer:
          'Yes. The brand is presented to welcome conversations with buyers, roasters, distributors, and hospitality partners.',
      },
      {
        question: 'Can product details be shared on request?',
        answer:
          'Yes. Product, lot, and commercial details can be shared during direct inquiry.',
      },
    ],
  },

  contact: {
    title: 'Start the conversation.',
    body:
      "Use placeholder email, phone, WhatsApp, and social handles for now, but present Joseph's House as ready for international inquiry.",
    email: 'hello@josephshouse.coffee',
    phone: '+256 700 000000',
    whatsapp: '+256 700 000000',
    socials: [
      { label: 'Instagram', href: '#' },
      { label: 'Facebook', href: '#' },
      { label: 'X', href: '#' },
    ],
  },
}