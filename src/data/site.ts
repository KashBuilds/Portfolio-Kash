import type {
  Belief,
  BootContent,
  ContactChannel,
  ContactField,
  ContactStatus,
  EasterEggConfig,
  EducationEntry,
  ExperienceEntry,
  HeroContent,
  HiddenPageContent,
  Idea,
  InfoRow,
  NavSection,
  Philosophy,
  Profile,
  RichParagraph,
  RichTextSegment,
  SiteMeta,
  SocialLink,
  TechCategoryMeta,
  TechItem
} from '../types';

/* ------------------------------------------------------------------ *
 * Site chrome
 * ------------------------------------------------------------------ */

export const siteMeta: SiteMeta = {
  windowTitle: 'Kashif Hussain · Portfolio',
  brand: 'Kash',
  domain: 'kashbuilds.com',
  description:
    'Portfolio of Kashif Hussain, developer working on AI adoption, internal systems and automation.'
};

/** Sidebar / drawer navigation. Ids match the `#` anchors in the DOM. */
export const navSections: NavSection[] = [
  { id: 'home', label: 'Overview', href: '#home' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'ideas', label: 'Ideas', href: '#ideas' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'tech', label: 'Stack', href: '#tech' },
  { id: 'contact', label: 'Contact', href: '#contact' }
];

/* ------------------------------------------------------------------ *
 * Profile
 * ------------------------------------------------------------------ */

export const profile: Profile = {
  name: 'Kashif Hussain',
  shortName: 'Kash',
  title: 'Developer · AI & Automation',
  role: 'Open to work, available January 2027',
  company: 'Previously Pomegranate Property Management',
  location: 'Manchester, United Kingdom',
  email: 'kashdzn@outlook.com',
  phone: '+44 7342 920045',
  phoneHref: 'tel:+447342920045',
  siteUrl: 'https://kashbuilds.com',
  github: 'https://github.com/KashBuilds',
  linkedin: 'https://www.linkedin.com/in/kashif-hussain-11b17a263/',
  summary:
    'First-Class Cyber Security and Web Programming graduate who builds AI-powered internal systems, workflow automation and web platforms that solve real operational problems. Most recently Trainee Property Manager and AI Lead at Pomegranate Property Management.'
};

export const socials: SocialLink[] = [
  { platform: 'github', label: 'GitHub', url: profile.github },
  { platform: 'linkedin', label: 'LinkedIn', url: profile.linkedin }
];

/* ------------------------------------------------------------------ *
 * Hero / overview pane
 * ------------------------------------------------------------------ */

export const hero: HeroContent = {
  eyebrow: 'Overview',
  name: 'Kashif Hussain',
  title: 'Developer · AI & Automation',
  tagline: 'I build internal systems, AI tooling and web apps that people use at work every day.',
  intro: [
    'First-Class Cyber Security and Web Programming graduate. Until November 2026 I was Trainee Property Manager and AI Lead at Pomegranate Property Management, where I designed and built the operations platform the team ran on every day and retired the paid system it replaced.',
    'I also run Kashweb, a small web design studio for local trades, and ship my own tools. I am looking for my next role in IT delivery, AI adoption or internal systems, available from January 2027.'
  ],
  facts: [
    { label: 'Previously', value: 'AI Lead, Pomegranate Property Management' },
    { label: 'Business', value: 'Kashweb, web design for local trades' },
    { label: 'Available', value: 'January 2027' },
    { label: 'Location', value: 'Manchester, United Kingdom' },
    { label: 'Degree', value: 'BSc Cyber Security with Web Programming, First Class' },
    { label: 'Focus', value: 'AI adoption, internal systems, delivery' }
  ],
  primaryCta: { label: 'View projects', href: '#projects' },
  secondaryCta: { label: 'Get in touch', href: '#contact' }
};

/** Compact key/value rows for a status bar or profile header. */
export const profileRows: InfoRow[] = [
  { label: 'Name', value: profile.name },
  { label: 'Role', value: profile.role },
  { label: 'Company', value: profile.company },
  { label: 'Location', value: profile.location },
  { label: 'Email', value: profile.email },
  { label: 'Site', value: siteMeta.domain }
];

/* ------------------------------------------------------------------ *
 * Ideas
 * ------------------------------------------------------------------ */

export const ideasHeading = 'Parked ideas';

export const ideasIntro =
  'I have more ideas than time, so every one gets written down with the evidence that would justify building it. Nothing gets built until something real backs it up: replies, conversations or money. These are a few that are parked, and the thinking behind them.';

export const ideas: Idea[] = [
  {
    id: 'guarda',
    name: 'Guarda',
    oneLiner:
      'A plug-in box that tells a household, in plain English, when something new or suspicious joins their network.',
    thinking:
      'The average home now has dozens of connected devices and nobody in the house knows what half of them are. The tools that exist are built for people who already understand networking. The idea was a small device and an app, with AI explaining each alert in one sentence.',
    whyParked:
      'Firewalla and Fing already serve enthusiasts, consumer security hardware has a history of companies shutting down, and I have no evidence that ordinary households would pay a monthly fee.',
    test: 'A free new-device alert that runs on a laptop. If people leave it switched on, the hardware is worth building.'
  },
  {
    id: 'looperly',
    name: 'Looperly',
    oneLiner:
      'An AI receptionist that answers the calls, texts and WhatsApps a tradesperson misses while they are on a job, and books the work in.',
    thinking:
      'Trades work with their hands full. A missed call is often a lost job, because the customer simply rings the next number on the list.',
    whyParked:
      'It works better as an add-on than a starting product. It needs a base of trades who already trust me with their website.',
    test: 'Offer it to the first five Kashweb clients and see who pays for it.'
  },
  {
    id: 'clarity-glasses',
    name: 'Clarity on glasses',
    oneLiner:
      'My sign language recognition project moved onto smart glasses, so a hearing person sees live captions of what is being signed.',
    thinking:
      'Clarity runs on a laptop webcam, which puts a screen between two people. Glasses would keep the conversation face to face.',
    whyParked:
      'Running recognition fast enough on wearable hardware is a research problem, and it needs deaf signers shaping it from the start rather than having it built for them.',
    test: 'Talk to deaf signers about whether they would want it at all, before touching any hardware.'
  },
  {
    id: 'tapi',
    name: 'TAPI',
    oneLiner: 'Point it at a website and get back a typed API for the data on that page.',
    thinking:
      'A lot of useful data sits on websites with no API, so every integration starts with a scraper somebody has to maintain. I built the engine that learns a page and returns structured data.',
    whyParked:
      'Scraping sits in a legal grey area that changes from site to site, and I have not shown that developers would pay for it rather than write their own scraper.',
    test: 'Ten developers paying for access before any more work on the engine.'
  }
];

/* ------------------------------------------------------------------ *
 * About
 * ------------------------------------------------------------------ */

export const aboutHeading = 'How I work';

/**
 * About copy as rich text. Paragraph 2 contains the inline `clarity` link that
 * deep-links to /project/clarity with `state: { fromAbout: true }`, that
 * behaviour must survive any restyle, so render the segments, do not flatten
 * these back into plain strings.
 */
export const aboutParagraphs: RichParagraph[] = [
  [
    {
      kind: 'text',
      text: 'I build software where the design decision and the engineering decision are the same decision: internal tools, AI-assisted workflows and web apps that have to hold up under daily use rather than demo well once.'
    }
  ],
  [
    {
      kind: 'text',
      text: 'I ship early, work in the open and improve things by iterating. That spans model training, interface prototyping and backend logic, always with an eye on performance, '
    },
    { kind: 'projectLink', text: 'clarity', projectId: 'clarity' },
    { kind: 'text', text: ' and craft.' }
  ],
  [
    {
      kind: 'text',
      text: 'Most recently that meant the systems a property business actually runs on: rent allocation, compliance tracking, inspections and maintenance. The part I enjoy most is the step after the build, getting a team to trust a new tool and actually change how they work.'
    }
  ]
];

export const philosophy: Philosophy = {
  heading: 'Core philosophy',
  lines: [
    'Technology should extend human potential without compromising integrity.',
    "Great software isn't just useful: it's thoughtful, secure and well-crafted."
  ]
};

export const beliefsHeading = 'Things I live by';

export const beliefs: Belief[] = [
  {
    statement: 'AI agents will change how we build.',
    context:
      "We're moving from writing code to directing intelligence. The future developer stack includes AI as a partner."
  },
  {
    statement: 'Good code is code that ships.',
    context:
      "Perfection is the enemy of done. I'd rather have something imperfect in user's hands than something perfect in my localhost."
  },
  {
    statement: 'If it failed, I learned.',
    context:
      'Every failed project is a compressed lesson. The archive of my side projects is my real education.'
  }
];

/* ------------------------------------------------------------------ *
 * CV
 * ------------------------------------------------------------------ */

export const experience: ExperienceEntry[] = [
  {
    id: 'pomegranate',
    title: 'Trainee Property Manager & AI Lead',
    org: 'Pomegranate Property Management',
    start: 'April 2026',
    end: 'November 2026',
    summary:
      'Managed a residential and commercial property portfolio while leading AI adoption and building the internal systems the business ran on.',
    bullets: [
      'Designed and built a custom CRM and operations dashboard used daily by around 15 staff, centralising property management workflows.',
      'Built an in-house rent ledger that replaced a paid property management system (about £3,000 a year) and cut daily rent allocation from up to an hour per person to around 10 minutes.',
      'Spearheaded AI adoption across the business, automating repetitive administrative tasks and document generation.',
      'Collaborated with senior management to identify operational bottlenecks and deliver technology-led process improvements.',
      'Developed internal tools using AI to streamline compliance tracking, inspections and maintenance workflows.'
    ]
  },
  {
    id: 'independent',
    title: 'Independent Builder, AI & Web3 Projects',
    org: 'Self-employed',
    start: 'July 2024',
    end: 'Present',
    bullets: [
      'Designed and launched multiple full-stack projects integrating blockchain, AI and real-time user experiences.',
      'Built Intent, a tool for tracking trading psychology and execution reasoning.',
      'Developed Rayna, an AI assistant guiding users through on-chain tools.',
      'Created GramChain, a blockchain-style social app with a mock explorer.',
      'Started Kashweb, a web design studio for local trades with personalised pitch pages and live demos built from each business\'s real reviews.',
      'Ran an AI Twitter Agent Experiment, a study using GPT-4, Claude and Grok-powered bots to test growth strategies and behavioural dynamics on social media.',
      'Stack includes Supabase, Flask, Solana, OpenAI APIs, Tailwind and Framer.'
    ]
  },
  {
    id: 'tesco',
    title: 'Customer Assistant',
    org: 'Tesco Extra, Failsworth',
    start: 'October 2022',
    end: 'October 2025',
    bullets: [
      'Oversaw key store responsibilities including checkout operations, restocking essential lines and standards of presentation across the shop floor.',
      'Managed high-footfall periods by answering customer queries, processing transactions accurately and minimising queue times through proactive floor support.',
      'Held the role alongside university and technical projects, which is where the time management and reliability came from.'
    ]
  }
];

export const education: EducationEntry[] = [
  {
    id: 'huddersfield',
    qualification: 'BSc Cyber Security with Web Programming',
    institution: 'University of Huddersfield',
    year: '2025',
    grade: 'First Class'
  },
  {
    id: 'north-chadderton',
    qualification: 'A-Levels in Information Technology',
    institution: 'North Chadderton Sixth Form College',
    year: '2022',
    grade: 'GPA A'
  }
];

/* ------------------------------------------------------------------ *
 * Tech stack
 * ------------------------------------------------------------------ */

/**
 * IMPORTANT: exactly 15 items. The matter-js pyramid layout in TechStack.tsx
 * hard-codes row indices 0-14 (5 / 4 / 3 / 2 / 1). Changing the length without
 * changing that layout will break the physics initialisation.
 */
export const techStack: TechItem[] = [
  { name: 'TypeScript', category: 'language' },
  { name: 'JavaScript', category: 'language' },
  { name: 'Python', category: 'language' },
  { name: 'React', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend' },
  { name: 'Vite', category: 'build' },
  { name: 'Supabase', category: 'backend' },
  { name: 'PostgreSQL', category: 'backend' },
  { name: 'Flask', category: 'backend' },
  { name: 'REST APIs', category: 'backend' },
  { name: 'OpenAI API', category: 'ai' },
  { name: 'Prompt Engineering', category: 'ai' },
  { name: 'YOLOv5', category: 'ai' },
  { name: 'Framer', category: 'design' },
  { name: 'Three.js / 3D', category: 'design', badge: 'learning' }
];

/** Legend order. Every category here is used by at least one pill. */
export const techCategories: TechCategoryMeta[] = [
  { id: 'language', label: 'Language' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'ai', label: 'AI' },
  { id: 'design', label: 'Design' },
  { id: 'build', label: 'Build' }
];

export const techHeading = 'Stack';
export const techIntro = 'What I reach for. Drag the pills and they collide.';

/* ------------------------------------------------------------------ *
 * Contact
 * ------------------------------------------------------------------ */

export const contactHeading = 'Contact';

export const contactIntro =
  'If you are hiring, building something or want to talk about property software or AI tooling, send a message. It reaches my inbox directly.';

export const contactChannels: ContactChannel[] = [
  { kind: 'email', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { kind: 'phone', label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { kind: 'location', label: 'Location', value: profile.location }
];

/**
 * Field `name` values are wired to the EmailJS template. `emailjs.sendForm`
 * reads them off the DOM, so renaming them silently breaks delivery.
 */
export const contactFields: ContactField[] = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name', required: true },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', required: true },
  {
    name: 'message',
    label: 'Message',
    type: 'textarea',
    placeholder: 'What are you working on?',
    required: true,
    rows: 5
  }
];

/** Button copy for each state of the contact form. */
export const contactStatusLabels: Record<ContactStatus, string> = {
  idle: 'Send message',
  sending: 'Sending…',
  success: 'Message sent',
  error: 'Send failed, try email'
};

/* ------------------------------------------------------------------ *
 * Boot loader
 * ------------------------------------------------------------------ */

export const boot: BootContent = {
  status: 'Initialising portfolio',
  command: 'npx kash-portfolio'
};

/* ------------------------------------------------------------------ *
 * Secret emoji hunt
 * ------------------------------------------------------------------ */

/**
 * The three emoji below are the ONLY emoji permitted in this codebase, and
 * only because the mechanic is literally "click these three emoji".
 */
export const easterEgg: EasterEggConfig = {
  emojis: ['🤖', '☕', '🚀'],
  total: 3,
  progressLabel: 'Secret hunt'
};

export const hiddenPage: HiddenPageContent = {
  heading: 'You found it',
  paragraphs: [
    'You opened this by finding and clicking all three hidden markers. That is the kind of poking about that makes people good at this job.',
    'There is nothing to claim here. Consider it a note left for whoever reads the whole page.'
  ],
  quoteHeading: 'Secret developer wisdom',
  quote:
    '"The best features are often discovered by accident, but the best easter eggs are hidden intentionally."',
  attribution: "Kash's law of hidden features",
  badges: [
    { emoji: '🤖', label: 'AI curious' },
    { emoji: '☕', label: 'Caffeine powered' },
    { emoji: '🚀', label: 'Always shipping' }
  ],
  closeLabel: 'Back to portfolio'
};

/* ------------------------------------------------------------------ *
 * Runtime configuration shared across components
 * ------------------------------------------------------------------ */

/** localStorage key for the light/dark preference. */
export const THEME_STORAGE_KEY = 'kash-theme';


/* ------------------------------------------------------------------ *
 * Helpers
 * ------------------------------------------------------------------ */

/** Flatten a rich paragraph to plain text (for `title`/`aria-label` use). */
export function plainText(paragraph: RichParagraph): string {
  return paragraph.map((segment: RichTextSegment) => segment.text).join('');
}
