// THE BUILDS — edit this file to update the site. No component code here.
//
// slug      → the card's address on the home page: /#<slug>
// kind      → 'app' (Applications) | 'system' (Intelligent systems) | 'exploration' (Explorations)
// status    → short, honest: what the thing is today
// year      → when it was started
// hero      → the main screenshot (wide, 1920×890 like a landing page; the cards show all of it)
// views     → more screens of the same build, shown when the card is opened
// url       → the real address, or '' when there is nothing public to open yet
// film      → the run-through: a short recorded walk through the build (mp4/webm in /film/), or . when not recorded yet
// access    → how a visitor gets in when the url is not open to all, e.g. "By request"
// ORDER     → the carousel order on the home page (below)

export type Kind = 'app' | 'system' | 'exploration'

export type Build = {
  slug: string
  name: string
  line: string
  kind: Kind
  status: string
  year: number
  hero: string
  views: string[]
  url: string
  film?: string
  access?: string
  /** The showroom (2026-11-26): a read-only copy any visitor can walk through, remix.iaos21.com/try. */
  try?: string
| 'half'
  about: string[]
  facts?: [string, string][]
}

export const KINDS: Record<Kind, string> = {
  app: 'Application',
  system: 'Intelligent system',
  exploration: 'Exploration',
}

const img = (f: string) => `/img/builds/${f}`

export const BUILDS: Build[] = [
  {
    slug: 'remix',
    name: 'REMIX',
    line: 'Your own intelligent environment',
    kind: 'system',
    status: 'Live · in daily use',
    year: 2026,
    hero: img('remix-home.webp'),
    film: '/film/remix.mp4',
    views: [img('remix-desk.webp'), img('remix-desk2.webp'), img('remix-dunes2.webp'), img('remix-phone.webp')],
    url: 'https://remix.iaos21.com',
    try: 'https://remix.iaos21.com/try',
    access: 'By invitation',

    about: [
      "REMIX is a platform designed to make AI accessible to everyone.",
      "Share your ideas and visions for the future, or explore a growing library of applications and products that can become part of your personal or professional ecosystem.",
      "Through MCP connectivity, bring your own agents, explore new possibilities and turn your ideas into reality.",
      "Together, we can build a more intelligent world.",
    ],
    facts: [
      ['Kind', 'Personal intelligent environment'],
      ['Where', 'Web and desktop app'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'kosmo',
    name: 'KOSMO',
    line: 'A kitchen that knows its menu',
    kind: 'app',
    status: 'Live · one restaurant',
    year: 2026,
    hero: img('kosmo-pantry.webp'),
    film: '/film/kosmo.mp4',
    views: [img('kosmo-larder.webp'), img('kosmo-desk.webp'), img('kosmo-desk2.webp')],
    url: 'https://iaos21.com/kosmo/',
    try: 'https://iaos21.com/kosmo/try',
    access: 'The kitchen is by request',

    about: [
      "KOSMO is a creative culinary workspace designed for cafés, restaurants and passionate home cooks to explore, develop and refine ingredients, components, dishes and menus.",
      "Dive deeper into the development process, reconnect with the seasons, explore sauces, ferments and the techniques behind them, and imagine new ways of preparing and experiencing food.",
      "MCP-compatible, KOSMO allows you to connect your own agents, extending your knowledge and supporting your exploration of food science, nutrition and culinary creativity.",
    ],
    facts: [
      ['Kind', 'Restaurant operations'],
      ['Where', 'Web'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'kissa',
    name: 'KISSA',
    line: 'Zero-commission point of sale',
    kind: 'app',
    status: 'Live · 2026 pilot',
    year: 2026,
    hero: img('kissa-home.webp'),
    film: '/film/kissa.mp4',
    views: [img('kissa-desk.webp'), img('kissa-desk2.webp')],
    url: 'https://kissa-site.vercel.app/',
    access: 'The counter and kitchen screens are by request',

    about: [
      'KISSA is a browser-based, zero-commission point-of-sale system for independent shops. Nothing to install, nothing taken from each sale.',
      'Piloting with independent merchants in 2026, with Europe and Japan in view for 2026/27.',
    ],
    facts: [
      ['Kind', 'Point of sale'],
      ['Where', 'Browser'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'deploy',
    name: 'DEPLOY',
    line: 'A cutting room for films made with models',
    kind: 'system',
    status: 'Online · in development',
    year: 2026,
    hero: img('deploy-drive.webp'),
    film: '/film/deploy.mp4',
    views: [img('deploy-salt.webp'), img('deploy-v1.webp'), img('deploy-desk.webp')],
    url: 'https://deploy.iaos21.com',
    try: 'https://deploy.iaos21.com/try',
    access: 'By request',

    about: [
      "DEPLOY is your AI-assisted film studio. From the script to the director's chair, develop, produce and publish your creative projects within a single environment.",
      "Built to connect with your personal or professional ecosystem through MCP, DEPLOY offers agentic support throughout the creation, production and launch of your projects.",
    ],
    facts: [
      ['Kind', 'Film tooling'],
      ['Where', 'Web'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'mojima',
    name: 'Mojima',
    line: 'A quieter place to write',
    kind: 'app',
    status: 'Live · by request',
    year: 2026,
    hero: img('mojima-door.webp'),
    views: [img('mojima.webp'), img('mojima-v1.webp')],
    url: 'https://mojima.iaos21.com/',
    film: '/film/mojima.mp4',
    try: 'https://remix.iaos21.com/try/mojima',
    access: 'By request',

    about: [
      "Mojima is a quiet space for writing and structuring your creative projects, from screenplays to full-length novels.",
      "A writing suite that is MCP-compatible, so you can connect it to your own ecosystem and have agentic support throughout your creative process.",
      "A space to think, write, explore and organise. Your intelligent creative workspace.",
    ],
    facts: [
      ['Kind', 'Writing environment'],
      ['Where', 'Web'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'lisa',
    name: 'Make Life Less Difficult',
    line: 'A site for a podcast and its host',
    kind: 'app',
    status: 'Test build · with the client',
    year: 2026,
    hero: img('lisa-home.webp'),
    views: [img('lisa-desk2.webp'), img('lisa-phone.webp')],
    url: 'https://iaos21.com/lisa/',

    about: [
      "An exploratory digital home for the Make Life Less Difficult podcast and the work surrounding it: coaching, training, facilitation and story retreats.",
      "Nearly three hundred conversations, a portrait wall and an integrated audio player that accompanies you as you explore the site.",
    ],
    facts: [
      ['Kind', 'Editorial site'],
      ['Where', 'Web'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'aeon',
    name: 'AEON',
    line: 'A native music workstation',
    kind: 'app',
    status: 'In build · first native version',
    year: 2026,
    hero: img('aeon-splash.webp'),
    views: [img('aeon-soundlab.webp'), img('aeon-decks.webp'), img('aeon-perform.webp'), img('aeon-fm.webp'), img('aeon-arrange.webp'), img('aeon-overview.webp')],
    url: '',
    try: 'https://iaos21.com/try/aeon',
    access: 'Native app, not public yet',

    about: [
      "AEON is a native music workstation and creative sound lab, featuring an effects rack, drums, keys with an FM synthesis engine, an arranger, a performance surface, four decks and a mixer.",
      "Built in C++, with a companion for phone and tablet, AEON is an environment for exploring, creating and performing music.",
    ],
    facts: [
      ['Kind', 'Music software'],
      ['Where', 'Desktop, native'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'trendinq',
    name: 'TrendinQ × VIX',
    line: 'Two brands, one front door',
    kind: 'app',
    status: 'Live build · with the client',
    year: 2026,
    hero: img('vix-home.webp'),
    views: [img('vix-desk2.webp'), img('vix-phone.webp')],
    url: 'https://vix-eight.vercel.app',

    about: [
      "An exploratory website and back-office environment for a paper-trading company and its associated supplies shop.",
      "Featuring a public-facing website, authenticated access and a receivables management interface.",
      "Built live, inside REMIX.",
    ],
    facts: [
      ['Kind', 'Site and back office'],
      ['Where', 'Web'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'orbit',
    name: 'Orbit',
    line: 'Discovery platform for makers',
    kind: 'exploration',
    status: 'Live · prototype',
    year: 2026,
    hero: img('orbit-home.webp'),
    views: [img('orbit-desk2.webp'), img('orbit-phone.webp')],
    url: 'https://orbit-nine-liard.vercel.app/',

    about: ['A gamified discovery platform where makers ship, remix and climb.'],
    facts: [
      ['Kind', 'Platform prototype'],
      ['Where', 'Web'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'wordmark',
    name: 'Wordmark',
    line: 'Describe a page, get a real one',
    kind: 'exploration',
    status: 'Prototype',
    year: 2026,
    hero: img('wordmark-gallery.webp'),
    views: [img('wordmark-home.webp')],
    url: '',
    access: 'By request',

    about: [
      'One screen. You describe what you want to make and Wordmark returns a real, self-contained page: type, colour, imagery, motion. Then you change anything by selecting it and saying so.',
    ],
    facts: [
      ['Kind', 'Page maker'],
      ['Where', 'Browser'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'lingua',
    name: 'Lingua',
    line: 'Chat, learn, connect',
    kind: 'app',
    status: 'Prototype',
    year: 2026,
    hero: img('lingua-home.webp'),
    views: [],
    url: '',
    access: 'By request',

    about: [
      'A conversation app for learning a language with the people who speak it: you write in yours, they read in theirs, and the words you need stay with you.',
    ],
    facts: [
      ['Kind', 'Language app'],
      ['Where', 'Web'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'neko-no-michi',
    name: 'Neko no Michi',
    line: 'A shiatsu practice, by donation',
    kind: 'app',
    status: 'Live',
    year: 2026,
    hero: img('neko-splash.webp'),
    views: [img('neko-v1.webp'), img('neko-desk.webp'), img('neko-phone.webp'), img('neko-v2.webp')],
    url: 'https://nekonomichi.iaos21.com',
    about: ['A bilingual site and booking system for a shiatsu practice in Belgium, where sessions are given by donation.'],
    facts: [
      ['Kind', 'Site and bookings'],
      ['Where', 'Web'],
      ['Since', '2026'],
    ],
  },
  {
    slug: 'chip',
    name: 'CHIP',
    line: 'Agents with a world to work in',
    kind: 'system',
    status: 'Research · first experiments',
    year: 2026,
    hero: img('chip-landing.webp'),
    views: [img('chip.webp'), img('chip-v1.webp'), img('chip-v2.webp')],
    url: 'https://remix.iaos21.com/chip',
    about: [
      "CHIP is an intelligent execution architecture designed to coordinate multiple autonomous agents within a shared environment.",
      "A complete matrix of agents, their responsibilities, activities, shared world state and memory, governed by permissions, verification and an integrated security architecture.",
      "CHIP provides the foundations for a coordinated, accountable and secure agentic ecosystem.",
    ],
    facts: [
      ['Kind', 'Agent architecture'],
      ['Where', 'Desktop'],
      ['Since', '2026'],
    ],
  },
]

export const bySlug = (slug: string) => BUILDS.find((b) => b.slug === slug)
// The carousel, left to right. MOJIMA first; the rest as Jack sets it.
// KISSA, Neko no Michi, Orbit, Lingua and Wordmark stay in BUILDS but are off the carousel; their links get a new place.
export const ORDER = [
  'mojima',
  'remix',
  'deploy',
  'aeon',
  'chip',
  'kosmo',
  'lisa',
  'trendinq',
]
export const CAROUSEL: Build[] = ORDER.map((s) => bySlug(s)).filter((b): b is Build => !!b)
