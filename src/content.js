export const DEFAULT_CONTENT = {
  settings: {
    displayName: 'abrocodes',
    location: 'Osogbo, Nigeria',
    regionTag: 'LAGOS → OSOGBO',
    email: 'hello@abrocodes.dev',
    githubUrl: 'https://github.com/AbroCode',
    linkedinUrl: 'https://www.linkedin.com/in/abraham-temitope-areo-b05629331',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q141161810',
    imdbUrl: 'https://www.imdb.com/name/nm18938062/',
  },
  hero: {
    availability: 'Open for freelance & white-label work',
    year: '2026',
    eyebrow: 'Full-Stack Engineer · SEO · Wikipedia & Wikidata',
    name: 'Areo.',
    accent: 'reliable',
    titleTail: 'software & signal.',
    description:
      'Abrocodes is the independent studio of Areo Abraham Temitope. I build full-stack web apps, run self-hosted infrastructure, tighten technical SEO, and structure Wikipedia and Wikidata presence — direct or white-label behind your brand.',
    microNote: 'Freelance & agency-ready — clear handoffs, zero fluff.',
  },
  marquee: [
    'Full-Stack Web Systems',
    'Self-Hosted Infrastructure',
    'Technical SEO & Entities',
    'Wikipedia & Wikidata',
    'Freelance & White-Label',
  ],
  about: {
    heading: 'I turn messy specs',
    headingAccent: 'into working systems.',
    signature: '— Areo',
    lede: 'Strong technical work covers both sides: systems that stay up and search signals that help people actually find you.',
    body: "I'm Areo Abraham Temitope, working across full-stack web engineering, self-hosted Linux and Docker infrastructure, technical SEO, and Wikipedia/Wikidata curation. Whether I'm building an API, fixing crawlability, or cleaning up citations and templates, I focus on fundamentals that hold up.",
    secondary:
      'I partner directly with founders and operate comfortably behind the scenes on a white-label basis for agencies and teams.',
  },
  contact: {
    heading: 'Need these skills',
    headingAccent: 'on your team?',
    description:
      'Share the scope, stack, or brief. Available for standalone freelance work or white-label delivery under your agency brand.',
  },
  capabilities: [
    {
      id: 'full-stack-web',
      number: '01',
      category: 'Engineering',
      title: 'Full-Stack Web Apps',
      visualLabel: 'WEB',
      description:
        'Responsive React interfaces, typed Node.js APIs, real-time features, and database models engineered to stay fast and maintainable.',
      details:
        'I design and build web applications end to end — from clean UI flows and authentication to REST APIs, real-time Socket.IO events, and relational or document schemas built for growth.',
      deliverables: [
        'Frontend interfaces with React, Vite, TypeScript & Tailwind CSS',
        'Backend APIs with Node.js, Express, REST contracts & webhooks',
        'Real-time dashboards, chat & live updates via Socket.IO',
        'PostgreSQL and MongoDB modeling, auth flows & integrations',
      ],
      tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
      tone: 'mint',
    },
    {
      id: 'infra-apis',
      number: '02',
      category: 'Systems',
      title: 'Infrastructure & APIs',
      visualLabel: 'INFRA',
      description:
        'Self-hosted Linux servers, containerized deployments, reverse proxies, SSL automation, object storage, and messaging integrations.',
      details:
        'Skip brittle hand-deployments and avoidable SaaS overhead. I configure reproducible Docker stacks on Ubuntu VPS environments with HTTPS, self-hosted S3-compatible storage, and custom API gateways.',
      deliverables: [
        'Ubuntu VPS provisioning, Docker & Docker Compose stacks',
        'Nginx reverse proxies & automated Certbot TLS certificates',
        'Self-hosted S3-compatible storage (MinIO) & presigned uploads',
        'Database migrations, backups & messaging/WhatsApp API automation',
      ],
      tags: ['Docker', 'Linux VPS', 'Nginx', 'MinIO / S3'],
      tone: 'blue',
    },
    {
      id: 'seo-visibility',
      number: '03',
      category: 'Search',
      title: 'SEO & Search Visibility',
      visualLabel: 'SEARCH',
      description:
        'Technical SEO, crawl and indexing setup, structured entity signals, and Google Knowledge Panel optimization for brands and public figures.',
      details:
        'Good search presence is structural before it is promotional. I clean up metadata, indexing blockers, and cross-platform entity signals so search engines understand who you are and surface your properties reliably.',
      deliverables: [
        'Technical SEO audits, metadata, sitemaps & indexing checks',
        'Schema markup & consistent structured entity references',
        'Google Knowledge Panel setup, alignment & link verification',
        'Search visibility strategy for personal brands and businesses',
      ],
      tags: ['Technical SEO', 'Indexing', 'Schema', 'Knowledge Graph'],
      tone: 'peach',
    },
    {
      id: 'wikipedia-wikidata',
      number: '04',
      category: 'Knowledge',
      title: 'Wikipedia & Wikidata',
      visualLabel: 'WIKI',
      description:
        'Policy-aware article drafting, sourcing and citation cleanup, template and Lua module maintenance, and Wikidata entity creation.',
      details:
        'Hands-on encyclopedic editing focused on verifiable sources, clean markup, and technical maintenance across English and Nigerian Pidgin Wikipedia alongside structured Wikidata items.',
      deliverables: [
        'Drafting, copyediting & neutrally toned biography/topic cleanup',
        'Citation formatting & independent source verification',
        'Broken template, infobox & Lua module debugging',
        'Wikidata item creation, statements & cross-project linking',
      ],
      tags: ['Wikipedia', 'Wikidata', 'Lua / Templates', 'Citations'],
      tone: 'lilac',
    },
  ],
  skills: [
    { id: 'react-vite', label: 'React & Vite', detail: 'Fast, modular UI', mark: 'UI' },
    { id: 'typescript', label: 'TypeScript', detail: 'Typed end-to-end', mark: 'TS' },
    { id: 'tailwind', label: 'Tailwind CSS', detail: 'Responsive styling', mark: 'TW' },
    { id: 'node-express', label: 'Node & Express', detail: 'REST APIs & middleware', mark: 'N' },
    { id: 'socketio', label: 'Socket.IO', detail: 'Real-time events', mark: 'RT' },
    { id: 'postgresql', label: 'PostgreSQL', detail: 'Relational data & SQL', mark: 'PG' },
    { id: 'mongodb', label: 'MongoDB', detail: 'Document modeling', mark: 'M' },
    { id: 'docker-vps', label: 'Docker & VPS', detail: 'Linux, Nginx & TLS', mark: 'OPS' },
    { id: 'minio-s3', label: 'S3 / MinIO', detail: 'Self-hosted storage', mark: 'S3' },
    { id: 'tech-seo', label: 'Technical SEO', detail: 'Crawl, schema & indexing', mark: 'SEO' },
    { id: 'knowledge-graph', label: 'Knowledge Graph', detail: 'Entity & panel setup', mark: 'KG' },
    { id: 'wiki-wikidata', label: 'Wiki & Wikidata', detail: 'Drafting, Lua & templates', mark: 'W' },
  ],
  projects: [
    {
      id: 'celeb-board',
      label: 'Shipped Build',
      title: 'Celeb Board',
      summary:
        'Real-time TikTok creator ranking leaderboard surfacing publicly available stats for Nigerian and African creators. Covered by Vanguard News in December 2026.',
      url: 'https://celebboard.abrocodes.name.ng',
      ctaLabel: 'Visit Celeb Board',
      tags: ['React', 'Socket.IO', 'Live Rankings'],
    },
  ],
  features: [
    {
      id: 'vanguard-ngr-celeb-board',
      publication: 'Vanguard News',
      domain: 'vanguardngr.com',
      type: 'News',
      featured: true,
      title: 'Nigerian developer, Areo Abraham builds TikTok ranking platform for African creators',
      excerpt:
        'A news feature covering Celeb Board, a TikTok ranking platform I built to surface publicly available creator statistics across Africa.',
      url: 'https://www.vanguardngr.com/2026/12/nigerian-developer-areo-abraham-builds-tiktok-ranking-platform-for-african-creators/',
      dateLabel: 'December 25, 2026',
      isoDate: '2026-12-25',
      logo: 'https://cdn.vanguardngr.com/wp-content/uploads/2026/12/tmp-e1798183790274.jpeg',
    },
    {
      id: 'independent-ng-profile',
      publication: 'Independent.ng',
      domain: 'independent.ng',
      type: 'Profile',
      featured: false,
      title: 'From Lagos to Osogbo: Engineering Software Journey of 20-Year-Old Areo Abraham Temitope',
      excerpt:
        'A feature profile highlighting my path into software engineering—from Lagos to Osogbo—and my approach to building dependable web products.',
      url: 'https://independent.ng/from-lagos-to-osogbo-engineering-software-journey-of-20-year-old-areo-abraham-temitope/',
      dateLabel: 'December 16, 2026',
      isoDate: '2026-12-16',
      logo: 'https://independent.ng/wp-content/uploads/2026/12/bbdd97d0-330b-4515-9a2d-41bcd4e6aac6.jpeg',
    },
  ],
  media: [
    {
      id: 'portrait-1',
      category: 'Portrait',
      title: 'Areo Abraham Temitope (Abrocodes) — Primary Portrait',
      caption: 'Approved headshot for editorial features, event bios, and press profiles.',
      alt: 'Portrait of Areo Abraham Temitope, known as Abrocodes, wearing glasses and a black sweater outdoors',
      src: '/images/areo-abraham-temitope-image1.webp',
      credit: 'Areo Abraham Temitope',
      fit: 'cover',
      position: 'center 18%',
    },
    {
      id: 'portrait-2',
      category: 'Portrait',
      title: 'Areo Abraham Temitope (Abrocodes) — Alternate Portrait',
      caption: 'Outdoor editorial portrait in patterned vest.',
      alt: 'Areo Abraham Temitope (Abrocodes) smiling outdoors in a patterned sweater vest and glasses',
      src: '/images/areo-abraham-temitope-image2.webp',
      credit: 'Areo Abraham Temitope',
      fit: 'cover',
      position: 'center 18%',
    },
    {
      id: 'portrait-3',
      category: 'Portrait',
      title: 'Areo Abraham Temitope (Abrocodes) — Vertical Portrait',
      caption: 'Casual indoor vertical photo; click to view the full uncropped frame.',
      alt: 'Vertical indoor portrait of Areo Abraham Temitope, known as Abrocodes',
      src: '/images/areo-abraham-temitope-image3.webp',
      credit: 'Areo Abraham Temitope',
      fit: 'cover',
      position: 'center 16%',
    },
    {
      id: 'brand-logo',
      category: 'Brand',
      title: 'Abrocodes Official Logo',
      caption: 'Primary curly-brace mark and wordmark for light backgrounds.',
      alt: 'Abrocodes brand logo featuring curly braces around blue OO mark',
      src: '/images/abrocodes-logo.webp',
      credit: 'Abrocodes',
      fit: 'contain',
      position: 'center',
    },
  ],
}

export const mergeContent = (base, incoming) => {
  if (!incoming || typeof incoming !== 'object') return base
  return {
    ...base,
    ...incoming,
    settings: { ...base.settings, ...(incoming.settings || {}) },
    hero: { ...base.hero, ...(incoming.hero || {}) },
    about: { ...base.about, ...(incoming.about || {}) },
    contact: { ...base.contact, ...(incoming.contact || {}) },
    marquee:
      Array.isArray(incoming.marquee) && incoming.marquee.length > 0
        ? incoming.marquee
        : base.marquee,
    capabilities:
      Array.isArray(incoming.capabilities) && incoming.capabilities.length > 0
        ? incoming.capabilities
        : base.capabilities,
    skills:
      Array.isArray(incoming.skills) && incoming.skills.length > 0
        ? incoming.skills
        : base.skills,
    projects:
      Array.isArray(incoming.projects) && incoming.projects.length > 0
        ? incoming.projects
        : base.projects,
    features: Array.isArray(incoming.features) ? incoming.features : base.features,
    media:
      Array.isArray(incoming.media) && incoming.media.length > 0
        ? incoming.media
        : base.media,
  }
}
