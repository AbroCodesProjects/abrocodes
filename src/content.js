export const DEFAULT_CONTENT = {
  settings: {
    displayName: 'abrocodes',
    location: 'Lagos, Nigeria',
    email: 'hello@abrocodes.dev',
    githubUrl: 'https://github.com/abrocodes',
    linkedinUrl: 'https://www.linkedin.com/in/areo-abraham-temitope',
  },
  hero: {
    availability: 'Available for select work',
    year: '2026',
    eyebrow: 'MERN FullStack Developer · Nigeria',
    name: 'Areo.',
    accent: 'useful',
    titleTail: 'things for the web.',
    description: 'Abrocodes is the studio name of Areo Abraham Temitope — a full-stack developer who cares about the quiet details: a clear interface, a dependable API, and software that earns its place in someone\'s day.',
    microNote: 'Currently building with intention, from first route to final deploy.',
  },
  about: {
    heading: 'I make the complex',
    headingAccent: 'feel considered.',
    signature: '— Areo',
    lede: 'The best software does more than work. It gives people a little more confidence in what happens next.',
    body: 'I\'m a MERN FullStack Developer based in Nigeria, working across the seam between product ideas and the systems that bring them to life. I like sturdy architecture, expressive interfaces, and teams that value clarity over ceremony.',
    secondary: 'When I\'m not shipping, I\'m usually studying how a small interaction can make a whole product feel more human.',
  },
  contact: {
    heading: 'Have a problem',
    headingAccent: 'worth solving?',
    description: 'Tell me where you want to go. I\'ll bring a clear head, a full-stack toolkit, and a soft spot for the last 10%.',
  },
  projects: [
    {
      id: 'fieldnote',
      number: '01',
      title: 'Fieldnote',
      type: 'Product platform',
      description: 'A calm operations hub for small teams to turn scattered updates into a shared, searchable rhythm.',
      details: 'Fieldnote combines a clear React workspace with a Node.js API and MongoDB data model so teams can move from status updates to decisions without the usual noise.',
      tags: ['React', 'Node.js', 'MongoDB'],
      tone: 'mint',
      link: 'https://github.com/abrocodes',
    },
    {
      id: 'monument',
      number: '02',
      title: 'Monument',
      type: 'Commerce system',
      description: 'A focused storefront experience that keeps product storytelling expressive while checkout stays quick.',
      details: 'Monument is a flexible commerce foundation with a typed client, Express services, and REST contracts designed to stay legible as the catalogue grows.',
      tags: ['TypeScript', 'Express', 'REST API'],
      tone: 'peach',
      link: 'https://github.com/abrocodes',
    },
    {
      id: 'relay-room',
      number: '03',
      title: 'Relay room',
      type: 'Internal tooling',
      description: 'A live support workspace that gives distributed teams the context they need without adding more noise.',
      details: 'Relay room brings customer context, lightweight live updates, and deployment-ready workflows into one focused internal tool for support teams.',
      tags: ['React', 'WebSockets', 'Deployment'],
      tone: 'blue',
      link: 'https://github.com/abrocodes',
    },
  ],
  skills: [
    { label: 'MongoDB', detail: 'Data models & queries', mark: 'M' },
    { label: 'Express', detail: 'Lean APIs & middleware', mark: 'E' },
    { label: 'React', detail: 'Interfaces with intent', mark: 'R' },
    { label: 'Node.js', detail: 'Reliable server-side flow', mark: 'N' },
    { label: 'TypeScript', detail: 'Confidence at scale', mark: 'TS' },
    { label: 'REST APIs', detail: 'Clear system contracts', mark: 'API' },
    { label: 'Deployment', detail: 'From local to live', mark: '↗' },
  ],
  // Inside DEFAULT_CONTENT in content.js
features: [
  {
    id: 'independent-ng-profile',
    publication: 'Independent.ng',
    domain: 'independent.ng',
    type: 'Profile',
    featured: true,
    // Drafted from your URL slug — replace with the exact live headline
    title: 'From Lagos to Osogbo: Engineering Software Journey of 20-Year-Old Areo Abraham Temitope',
    // Replace with a 1–2 sentence excerpt or key angle from the published article
    excerpt: 'A feature profile highlighting my path into software engineering—from Lagos to Osogbo—and my approach to building dependable web products.',
    url: 'https://independent.ng/from-lagos-to-osogbo-engineering-software-journey-of-20-year-old-areo-abraham-temitope/',
    // Fill in the exact publish date from the article
    dateLabel: 'December 2026', // e.g. 'May 2026'
    isoDate: '2026-12-16',   // e.g. '2026-05-14' (optional, for valid <time dateTime>)
    logo: 'https://independent.ng/wp-content/uploads/2026/12/bbdd97d0-330b-4515-9a2d-41bcd4e6aac6.jpeg',      // optional image path later if you add official logos
  },
  // To add more features later, just push another object like this:
  // {
  //   id: 'future-interview',
  //   publication: 'TechCabal',
  //   domain: 'techcabal.com',
  //   type: 'Interview',
  //   featured: false,
  //   title: 'Article or episode headline',
  //   excerpt: 'Short 1–2 sentence summary of what the piece covered.',
  //   url: 'https://example.com/article',
  //   dateLabel: 'Dec 2026',
  //   isoDate: '2026-12-01',
  //   logo: '',
  // },
],
}
