/**
 * Shared type surface for the portfolio.
 *
 * Dependency direction: this module is a leaf. It imports nothing and is
 * imported by `src/data/*` and by components. Data modules never import
 * components; components never define content types of their own.
 *
 * All arrays exported from `src/data/*` are treated as immutable by
 * convention, read them, map them, never mutate them in place.
 */

/* ------------------------------------------------------------------ *
 * Navigation
 * ------------------------------------------------------------------ */

/** Section anchor ids. These map 1:1 to the `#` anchors in the DOM. */
export type SectionId = 'home' | 'projects' | 'ideas' | 'about' | 'tech' | 'contact';

export interface NavSection {
  id: SectionId;
  /** Label shown in the sidebar / drawer. */
  label: string;
  /** Always `#${id}`, safe to pass straight to `querySelector`. */
  href: `#${SectionId}`;
}

/* ------------------------------------------------------------------ *
 * Rich text (needed because one About paragraph contains an inline link)
 * ------------------------------------------------------------------ */

export type RichTextSegment =
  | { kind: 'text'; text: string }
  /**
   * Renders as a react-router `<Link to={`/project/${projectId}`} state={{ fromAbout: true }}>`.
   * This is the mechanism behind the "clarity" deep-link in the About copy.
   */
  | { kind: 'projectLink'; text: string; projectId: ProjectId };

/** A paragraph is an ordered list of segments. Render by mapping the array. */
export type RichParagraph = RichTextSegment[];

/* ------------------------------------------------------------------ *
 * Projects
 * ------------------------------------------------------------------ */

export type ProjectStatus = 'live' | 'completed' | 'ongoing' | 'archived';

/**
 * Every project id. Route `/project/:projectId` is validated against this
 * union via `isProjectId` / `getProject`.
 */
export type ProjectId =
  | 'pomegranate-dashboard'
  | 'kashweb'
  | 'showmode'
  | 'msk'
  | 'lp-developments'
  | 'libertys'
  | 'tradingintent'
  | 'clarity'
  | 'gramchain'
  | 'plan-landlords'
  | 'coinvert'
  | 'bonkchain'
  | 'ai-twitter-agent'
  | 'cyber';

export interface ProjectChallenge {
  problem: string;
  solution: string;
}

export interface ProjectScreenshot {
  /** Path under /public. Every url here is guaranteed to exist on disk. */
  url: string;
  caption: string;
  isEasterEgg?: boolean;
}

/**
 * One project record. This is the single source of truth for BOTH the
 * projects index card and the `/project/:projectId` detail page.
 *
 * Optional fields are optional on purpose: absence means "we have nothing
 * honest to put here", and the UI must omit the corresponding row/section
 * rather than render a placeholder or a broken asset.
 */
export interface Project {
  id: ProjectId;
  /** Full display title, used on the detail page. */
  title: string;
  /** Shorter label for sidebar rows and cards. Fall back to `title`. */
  shortTitle?: string;
  /** Display date or period, e.g. "June 2025" or "April 2026, present". Absent when unknown. */
  date?: string;
  /** One sentence, shown under the title. */
  oneLiner: string;
  /** Path under /public. ABSENT for projects with no artwork, render a typographic panel. */
  heroImage?: string;
  /**
   * Set when the artwork is deliberately withheld rather than merely missing -
   * internal client systems that cannot be shown publicly. Renders a redacted
   * panel instead of the neutral "no artwork" one, so the absence reads as a
   * decision rather than an oversight.
   */
  classified?: boolean;
  /** Path under /public. */
  heroVideo?: string;
  /** Embedded (iframe) video, used only when there is no `heroVideo`. */
  embedVideo?: string;
  /** Long-form body copy, one string per paragraph. */
  description: string[];
  techStack: string[];
  /** Absent when there is no truthful problem/solution pair to show. */
  challenges?: ProjectChallenge[];
  /** May be empty. Never contains a path that does not exist. */
  screenshots: ProjectScreenshot[];
  reflection: string;
  status: ProjectStatus;
  liveUrl?: string;
  /** GitHub repo, or a document path such as `/cyber-report.pdf`. */
  codeUrl?: string;
  /** A short "what went wrong" note. Absent where none can be told honestly. */
  devLog?: string;

  /* --- index-card fields (ProjectsSection / ProjectCard) --- */

  /** The reason the project exists. Shown on the index card. */
  why: string;
  tags: string[];
  /** Optional flavour line revealed on the card. Absent where it would be invented. */
  easterEgg?: string;
}

/* ------------------------------------------------------------------ *
 * Profile / CV
 * ------------------------------------------------------------------ */

export interface SocialLink {
  /** Stable key for picking an icon. */
  platform: 'github' | 'linkedin';
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  shortName: string;
  /** Headline role line, e.g. "Software Developer, AI & PropTech". */
  title: string;
  /** Current job title at the current employer. */
  role: string;
  company: string;
  location: string;
  email: string;
  /** Human-readable phone number. */
  phone: string;
  /** `tel:` href for `phone`. */
  phoneHref: string;
  siteUrl: string;
  github: string;
  linkedin: string;
  /** 2-3 sentences, adapted from the CV opener. */
  summary: string;
}

/** A label/value pair rendered as an inspector row. */
export interface InfoRow {
  label: string;
  value: string;
}

export interface ExperienceEntry {
  id: string;
  title: string;
  org: string;
  /** e.g. "April 2026". */
  start: string;
  /** e.g. "October 2025", or the literal 'Present'. */
  end: string | 'Present';
  /** Optional one-line framing above the bullets. */
  summary?: string;
  bullets: string[];
}

export interface EducationEntry {
  id: string;
  qualification: string;
  institution: string;
  /** Year of completion. */
  year: string;
  /** e.g. "First Class", "GPA A". */
  grade?: string;
}

/* ------------------------------------------------------------------ *
 * Tech stack (matter-js pills)
 * ------------------------------------------------------------------ */

export type TechCategory =
  | 'language'
  | 'frontend'
  | 'backend'
  | 'ai'
  | 'design'
  | 'build';

export interface TechItem {
  name: string;
  category: TechCategory;
  /** Only present on Three.js / 3D. */
  badge?: 'learning';
}

export interface TechCategoryMeta {
  id: TechCategory;
  label: string;
}

/* ------------------------------------------------------------------ *
 * About
 * ------------------------------------------------------------------ */

export interface Belief {
  statement: string;
  context: string;
}

export interface Philosophy {
  heading: string;
  /** Rendered as separate lines inside one blockquote. */
  lines: string[];
}

/* ------------------------------------------------------------------ *
 * Hero
 * ------------------------------------------------------------------ */

export interface CallToAction {
  label: string;
  href: `#${SectionId}`;
}

export interface HeroContent {
  /** Small label above the name, e.g. the window/pane title. */
  eyebrow: string;
  name: string;
  title: string;
  tagline: string;
  intro: string[];
  /** Inspector-style key/value rows. */
  facts: InfoRow[];
  primaryCta: CallToAction;
  secondaryCta: CallToAction;
}

/* ------------------------------------------------------------------ *
 * Contact
 * ------------------------------------------------------------------ */

export type ContactStatus = 'idle' | 'sending' | 'success' | 'error';

export interface ContactChannel {
  /** Stable key for picking an icon. */
  kind: 'email' | 'phone' | 'location';
  label: string;
  value: string;
  /** `mailto:` / `tel:` href. Absent for location. */
  href?: string;
}

export interface ContactField {
  /**
   * MUST match the EmailJS template variables. Do not rename these:
   * the form is submitted with `emailjs.sendForm`, which reads `name`
   * attributes straight off the DOM.
   */
  name: 'name' | 'email' | 'message';
  label: string;
  type: 'text' | 'email' | 'textarea';
  placeholder: string;
  required: boolean;
  /** Only set for the textarea. */
  rows?: number;
}

/* ------------------------------------------------------------------ *
 * Easter egg + chrome
 * ------------------------------------------------------------------ */

/** The only emoji permitted anywhere in this codebase. */
export type SecretEmoji = '🤖' | '☕' | '🚀';

export interface SecretBadge {
  emoji: SecretEmoji;
  label: string;
}

export interface EasterEggConfig {
  /** Ordered, length 3. `total` is derived from this. */
  emojis: SecretEmoji[];
  total: number;
  /** e.g. "Secret hunt", the progress indicator prefix. */
  progressLabel: string;
}

export interface HiddenPageContent {
  heading: string;
  paragraphs: string[];
  quote: string;
  attribution: string;
  quoteHeading: string;
  badges: SecretBadge[];
  closeLabel: string;
}

export interface BootContent {
  /** Status line above the command. */
  status: string;
  /** The command that types itself out. */
  command: string;
}

export interface SiteMeta {
  /** Window chrome title bar text. */
  windowTitle: string;
  /** Short brand mark. */
  brand: string;
  domain: string;
  description: string;
}

/* ------------------------------------------------------------------ *
 * Theme
 * ------------------------------------------------------------------ */

export type ThemeMode = 'light' | 'dark';

/** A parked idea shown in the Ideas section: the thinking, not a product. */
export interface Idea {
  id: string;
  name: string;
  /** One sentence: what it is. */
  oneLiner: string;
  /** Why it seemed worth doing. */
  thinking: string;
  /** Honest reason it is not being built right now. */
  whyParked: string;
  /** The cheapest piece of evidence that would justify building it. */
  test: string;
}
