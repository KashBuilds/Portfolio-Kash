import { motion, useReducedMotion } from 'framer-motion';
import { easterEgg, hero, profile } from '../data/site';
import SecretMarker from './SecretMarker';
import type { SecretEmoji } from '../types';

/**
 * The "Overview" pane — the first thing you see when the app opens.
 *
 * File name and default export are unchanged so App.tsx keeps compiling; the
 * component itself is no longer a terminal. It is an identity block plus the
 * inspector panel described in DESIGN.md §8.
 */
export interface TerminalHeroProps {
  onEmojiClick?: (emoji: SecretEmoji) => void;
  clickedEmojis?: string[];
}

/** Availability state shown in the inspector. Not prose — a UI status label. */
const AVAILABILITY = 'Open to work';

/** The one easter-egg marker that lives in this pane (🤖). */
const SECRET_MARKER = easterEgg.emojis[0];

/** DESIGN.md §6: 180ms, ease-out, 6px offset, ~40ms stagger. */
const ENTER = { duration: 0.18, ease: 'easeOut' } as const;
const OFFSET = { opacity: 0, y: 6 } as const;
const REST = { opacity: 1, y: 0 } as const;

const ROW = 'flex items-start gap-4 border-b border-line py-2.5 last:border-b-0 md:py-2';
const ROW_KEY = 'w-20 shrink-0 font-mono text-2xs uppercase tracking-wide text-ink-faint sm:w-24';
const ROW_VALUE = 'min-w-0 flex-1 text-sm text-ink';

const BUTTON_BASE =
  'inline-flex h-8 min-h-11 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors duration-120 md:min-h-0';

function OverviewPane({ onEmojiClick, clickedEmojis }: TerminalHeroProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const markerFound = clickedEmojis?.includes(SECRET_MARKER) ?? false;

  const scrollToSection = (href: string) => {
    const target = document.getElementById(href.replace('#', ''));
    if (!target) return;
    target.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  };

  /** Entrance props for the nth block. Skipped entirely under reduced motion. */
  const enter = (step: number) => ({
    initial: reduceMotion ? false : OFFSET,
    animate: REST,
    transition: { ...ENTER, delay: step * 0.04 }
  });

  return (
    <section id="home" className="border-b border-line px-6 py-10 md:px-10 md:py-14">
      <div className="mx-auto w-full max-w-5xl">
        <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
          {/* Identity ------------------------------------------------- */}
          <div className="min-w-0 lg:col-span-3">
            <motion.div {...enter(0)}>
              <p className="text-2xs font-medium uppercase tracking-wide text-ink-faint">
                {hero.eyebrow}
              </p>
              <h1 className="mt-1.5 text-3xl font-semibold text-ink md:text-4xl">{hero.name}</h1>
              <p className="mt-1.5 text-lg text-ink-muted">{hero.title}</p>
            </motion.div>

            <motion.div {...enter(1)} className="mt-4 max-w-prose space-y-3">
              <p className="text-base text-ink-muted">{hero.tagline}</p>
              {hero.intro.map((paragraph, index) => (
                <p key={paragraph.slice(0, 32)} className="text-base text-ink-muted">
                  {paragraph}
                  {index === 0 ? (
                    <SecretMarker
                      emoji={SECRET_MARKER}
                      onFind={onEmojiClick}
                      found={markerFound}
                    />
                  ) : null}
                </p>
              ))}
            </motion.div>

            <motion.div {...enter(2)} className="mt-6 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSection(hero.primaryCta.href)}
                className={`${BUTTON_BASE} bg-accent-solid text-white hover:bg-accent-solid-hover`}
              >
                {hero.primaryCta.label}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection(hero.secondaryCta.href)}
                className={`${BUTTON_BASE} border border-line bg-elevated text-ink hover:border-line-strong hover:bg-hover`}
              >
                {hero.secondaryCta.label}
              </button>
            </motion.div>
          </div>

          {/* Inspector ------------------------------------------------ */}
          <motion.div {...enter(3)} className="min-w-0 lg:col-span-2">
            <div className="rounded-md border border-line bg-panel">
              <div className="border-b border-line px-4 py-2.5">
                <h2 className="text-sm font-medium text-ink">Profile</h2>
              </div>
              <dl className="px-4 py-1.5">
                {hero.facts.map((fact) => (
                  <div key={fact.label} className={ROW}>
                    <dt className={ROW_KEY}>{fact.label}</dt>
                    <dd className={ROW_VALUE}>{fact.value}</dd>
                  </div>
                ))}

                <div className={ROW}>
                  <dt className={ROW_KEY}>Status</dt>
                  <dd className={ROW_VALUE}>
                    <span className="inline-flex items-center gap-1.5 rounded border border-line bg-elevated px-2 py-0.5 text-2xs font-medium uppercase tracking-wide text-ink">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ok" aria-hidden="true" />
                      {AVAILABILITY}
                    </span>
                  </dd>
                </div>

                <div className={ROW}>
                  <dt className={ROW_KEY}>Email</dt>
                  <dd className={ROW_VALUE}>
                    <a
                      href={`mailto:${profile.email}`}
                      className="break-all text-link underline decoration-line-strong underline-offset-2 transition-colors duration-120 hover:text-link-hover hover:decoration-current"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default OverviewPane;
