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
  windowTitle: 'Kashif Hussain — Portfolio',
  brand: 'Kash',
  domain: 'kashbuilds.com',
  description:
    'Portfolio of Kashif Hussain — software developer working on AI tooling, internal systems and PropTech.'
};

/** Sidebar / drawer navigation. Ids match the `#` anchors in the DOM. */
export const navSections: NavSection[] = [
  { id: 'home', label: 'Overview', href: '#home' },
  { id: 'projects', label: 'Projects', href: '#projects' },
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
  title: 'Software Developer — AI & PropTech',
  role: 'Trainee Property Manager & AI Lead',
  company: 'Pomegranate Property Management',
  location: 'Manchester, United Kingdom',
  email: 'kashdzn@outlook.com',
  phone: '+44 7342 920045',
  phoneHref: 'tel:+447342920045',
  siteUrl: 'https://kashbuilds.com',
  github: 'https://github.com/KashBuilds',
  linkedin: 'https://www.linkedin.com/in/kashif-hussain-11b17a263/',
  summary:
    'First-Class Cyber Security and Web Programming graduate, building AI-powered applications, full-stack web apps and PropTech tools. I work on internal business systems, workflow automation and web platforms that solve real operational problems — currently as Trainee Property Manager and AI Lead at Pomegranate Property Management.'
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
  title: 'Software Developer — AI & PropTech',
  tagline: 'I build internal systems, AI tooling and web apps that people use at work every day.',
  intro: [
    'First-Class Cyber Security and Web Programming graduate. At Pomegranate Property Management I am Trainee Property Manager and AI Lead, which in practice means I build the CRM, the dashboards and the automation the business runs on.',
    'Outside that I ship my own things: trading tools, on-chain apps and AI assistants. Most of them exist because I wanted the thing to exist and nobody had built it the way I wanted it.'
  ],
  facts: [
    { label: 'Role', value: 'Trainee Property Manager & AI Lead' },
    { label: 'Company', value: 'Pomegranate Property Management' },
    { label: 'Location', value: 'Manchester, United Kingdom' },
    { label: 'Degree', value: 'BSc Cyber Security with Web Programming — First Class' },
    { label: 'Focus', value: 'AI tooling, internal systems, PropTech' }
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
 * About
 * ------------------------------------------------------------------ */

export const aboutHeading = 'How I work';

/**
 * About copy as rich text. Paragraph 2 contains the inline `clarity` link that
 * deep-links to /project/clarity with `state: { fromAbout: true }` — that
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
      text: 'I ship early, work in the open and improve things by iterating. That spans model training, interface prototyping and backend logic — always with an eye on performance, '
    },
    { kind: 'projectLink', text: 'clarity', projectId: 'clarity' },
    { kind: 'text', text: ' and craft.' }
  ],
  [
    {
      kind: 'text',
      text: 'Right now most of my time goes on AI agents and the systems a property business actually runs on: compliance tracking, inspections, maintenance and the reporting around them.'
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
    end: 'Present',
    summary:
      'Supporting the management of a residential and commercial property portfolio while developing AI solutions and internal systems to improve business efficiency.',
    bullets: [
      'Designed and implemented a custom CRM and operational dashboard to centralise property management workflows.',
      'Spearheaded AI adoption across the business, automating repetitive administrative tasks and document generation.',
      'Collaborated with senior management to identify operational bottlenecks and deliver technology-led process improvements.',
      'Developed internal tools using AI to streamline compliance tracking, inspections and maintenance workflows.'
    ]
  },
  {
    id: 'independent',
    title: 'Independent Builder — AI & Web3 Projects',
    org: 'Self-employed',
    start: 'July 2024',
    end: 'Present',
    bullets: [
      'Designed and launched multiple full-stack projects integrating blockchain, AI and real-time user experiences.',
      'Built Intent, a tool for tracking trading psychology and execution reasoning.',
      'Developed Rayna, an AI assistant guiding users through on-chain tools.',
      'Created GramChain, a blockchain-style social app with a mock explorer.',
      'Running an AI Twitter Agent Experiment — a live study using GPT-4, Claude and Grok-powered bots to test growth strategies and behavioural dynamics on social media.',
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
      'Managed high-footfall periods — answering customer queries, processing transactions accurately and minimising queue times through proactive floor support.',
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
 * hard-codes row indices 0–14 (5 / 4 / 3 / 2 / 1). Changing the length without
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
export const techIntro = 'What I reach for. Drag the pills — they collide.';

/* ------------------------------------------------------------------ *
 * Contact
 * ------------------------------------------------------------------ */

export const contactHeading = 'Contact';

export const contactIntro =
  'If you are hiring, building something, or want to talk about property software or AI tooling, send a message. It reaches my inbox directly.';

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
  error: 'Send failed — try email'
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
