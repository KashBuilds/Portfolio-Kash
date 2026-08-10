import { Fragment, useCallback, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import {
  aboutHeading,
  aboutParagraphs,
  beliefs,
  beliefsHeading,
  education,
  experience,
  easterEgg,
  philosophy
} from '../data/site';
import SecretMarker from './SecretMarker';
import type { RichTextSegment, SecretEmoji } from '../types';

/**
 * Prefix for the experience disclosure ids so the trigger/panel wiring cannot
 * collide with ids owned by other sections.
 */
const EXP = 'about-experience';

/** The inline-link recipe from DESIGN.md §8. Used by the `clarity` deep link. */
const INLINE_LINK =
  'rounded-sm text-link underline decoration-line-strong underline-offset-2 transition-colors duration-120 hover:text-link-hover hover:decoration-current';

/**
 * Renders one rich-text segment.
 *
 * The `projectLink` branch is what preserves the "clarity" deep link:
 * /project/clarity carrying `state: { fromAbout: true }`, which ProjectDetail's
 * back button reads. Hoisted to module scope so it is not re-created per render.
 */
function renderSegment(segment: RichTextSegment, index: number) {
  if (segment.kind === 'projectLink') {
    return (
      <Link
        key={index}
        to={`/project/${segment.projectId}`}
        state={{ fromAbout: true }}
        className={INLINE_LINK}
      >
        {segment.text}
      </Link>
    );
  }
  return <Fragment key={index}>{segment.text}</Fragment>;
}

/** The one easter-egg marker that lives in this section (☕). */
const SECRET_MARKER = easterEgg.emojis[1];

export interface AboutSectionProps {
  onEmojiClick?: (emoji: SecretEmoji) => void;
  clickedEmojis?: string[];
}

const AboutSection = ({ onEmojiClick, clickedEmojis }: AboutSectionProps) => {
  const reduceMotion = useReducedMotion();
  const markerFound = clickedEmojis?.includes(SECRET_MARKER) ?? false;

  /**
   * Multi-open disclosure set (native outline-view behaviour), seeded with the
   * current Pomegranate role.
   */
  const [openExperience, setOpenExperience] = useState<ReadonlySet<string>>(
    () => new Set(experience.length > 0 ? [experience[0].id] : [])
  );
  const [currentBelief, setCurrentBelief] = useState(0);

  const toggleExperience = useCallback((id: string) => {
    setOpenExperience((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const showPreviousBelief = useCallback(() => {
    setCurrentBelief((prev) => (prev - 1 + beliefs.length) % beliefs.length);
  }, []);

  const showNextBelief = useCallback(() => {
    setCurrentBelief((prev) => (prev + 1) % beliefs.length);
  }, []);

  const belief = beliefs[currentBelief];
  const enterOffset = reduceMotion ? 0 : 4;
  const enterDuration = reduceMotion ? 0 : 0.15;
  const exitDuration = reduceMotion ? 0 : 0.12;

  return (
    <section id="about" className="border-b border-line px-6 py-10 md:px-10 md:py-14">
      <div className="mx-auto w-full max-w-5xl">
        <header className="mb-6 md:mb-8">
          <p className="text-2xs font-medium uppercase tracking-wide text-ink-faint">About</p>
          <h2 className="mt-1.5 text-xl font-semibold text-ink md:text-2xl">{aboutHeading}</h2>
        </header>

        <div className="space-y-6">
          {/* Prose + philosophy ------------------------------------------- */}
          <div className="space-y-5">
            <div className="max-w-prose space-y-4 text-base text-ink-muted">
              {aboutParagraphs.map((paragraph, index) => (
                <p key={index}>
                  {paragraph.map(renderSegment)}
                  {index === aboutParagraphs.length - 1 ? (
                    <SecretMarker
                      emoji={SECRET_MARKER}
                      onFind={onEmojiClick}
                      found={markerFound}
                    />
                  ) : null}
                </p>
              ))}
            </div>

            <figure className="max-w-prose border-l-2 border-line-strong pl-4">
              <h3 className="text-2xs font-medium uppercase tracking-wide text-ink-faint">
                {philosophy.heading}
              </h3>
              <blockquote className="mt-1.5 space-y-1 text-base text-ink">
                {philosophy.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </blockquote>
            </figure>
          </div>

          <div className="grid items-start gap-4 lg:grid-cols-2">
            {/* Experience ------------------------------------------------- */}
            <section
              aria-labelledby={`${EXP}-heading`}
              className="rounded-md border border-line bg-panel"
            >
              <header className="border-b border-line px-4 py-2.5">
                <h3 id={`${EXP}-heading`} className="text-sm font-medium text-ink">
                  Experience
                </h3>
              </header>

              <div className="divide-y divide-line">
                {experience.map((entry) => {
                  const isOpen = openExperience.has(entry.id);
                  const range = `${entry.start} to ${entry.end}`;
                  const triggerId = `${EXP}-${entry.id}-trigger`;
                  const panelId = `${EXP}-${entry.id}-panel`;

                  return (
                    <div key={entry.id}>
                      <h4>
                        <button
                          type="button"
                          id={triggerId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleExperience(entry.id)}
                          className="flex w-full items-start gap-3 px-4 py-3 text-left transition-colors duration-120 hover:bg-hover md:py-2.5"
                        >
                          <ChevronRight
                            aria-hidden="true"
                            strokeWidth={1.75}
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-faint transition-transform duration-120 ${
                              isOpen ? 'rotate-90' : ''
                            }`}
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium text-ink">{entry.org}</span>
                            <span className="mt-0.5 block text-sm text-ink-muted">
                              {entry.title}
                            </span>
                            <span className="mt-1 block font-mono text-2xs uppercase tracking-wide text-ink-faint sm:hidden">
                              {range}
                            </span>
                          </span>
                          <span className="hidden shrink-0 whitespace-nowrap pt-0.5 text-right font-mono text-2xs uppercase tracking-wide text-ink-faint sm:block">
                            {range}
                          </span>
                        </button>
                      </h4>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        hidden={!isOpen}
                        className="px-4 pb-4 pl-11"
                      >
                        {entry.summary ? (
                          <p className="max-w-prose text-sm text-ink-muted">{entry.summary}</p>
                        ) : null}
                        <ul className="mt-2 max-w-prose list-disc space-y-1.5 pl-4 text-sm text-ink-muted marker:text-line-strong">
                          {entry.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="space-y-4">
              {/* Beliefs ------------------------------------------------- */}
              <section
                aria-labelledby="about-beliefs-heading"
                className="rounded-md border border-line bg-panel"
              >
                <header className="flex min-h-11 items-center gap-2 border-b border-line bg-elevated pl-3 pr-2 md:h-9 md:min-h-0">
                  <h3
                    id="about-beliefs-heading"
                    className="min-w-0 flex-1 truncate text-sm font-medium text-ink"
                  >
                    {beliefsHeading}
                  </h3>
                  <span className="shrink-0 font-mono text-2xs text-ink-faint">
                    {currentBelief + 1} / {beliefs.length}
                  </span>
                  <span className="h-4 w-px shrink-0 bg-line" aria-hidden="true" />
                  <div className="flex shrink-0 items-center gap-2 md:gap-1">
                    <button
                      type="button"
                      onClick={showPreviousBelief}
                      aria-label="Previous belief"
                      aria-controls="about-beliefs-content"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink md:h-8 md:w-8"
                    >
                      <ChevronLeft aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={showNextBelief}
                      aria-label="Next belief"
                      aria-controls="about-beliefs-content"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink md:h-8 md:w-8"
                    >
                      <ChevronRight aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                    </button>
                  </div>
                </header>

                <div className="p-4">
                  <div id="about-beliefs-content" aria-live="polite" aria-atomic="true">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={currentBelief}
                        initial={{ opacity: 0, y: enterOffset }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, transition: { duration: exitDuration } }}
                        transition={{ duration: enterDuration, ease: 'easeOut' }}
                      >
                        <blockquote className="text-lg font-semibold text-ink">
                          {belief.statement}
                        </blockquote>
                        <p className="mt-2 max-w-prose text-base text-ink-muted">
                          {belief.context}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div
                    role="group"
                    aria-label="Select a belief"
                    className="mt-4 flex items-center gap-1"
                  >
                    {beliefs.map((item, index) => {
                      const isCurrent = index === currentBelief;
                      return (
                        <button
                          key={item.statement}
                          type="button"
                          onClick={() => setCurrentBelief(index)}
                          aria-label={`Belief ${index + 1} of ${beliefs.length}: ${item.statement}`}
                          aria-current={isCurrent}
                          className="inline-flex h-8 w-8 items-center justify-center md:h-6 md:w-6"
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 transition-colors duration-120 ${
                              isCurrent ? 'bg-accent' : 'bg-field'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Education --------------------------------------------- */}
              <section
                aria-labelledby="about-education-heading"
                className="rounded-md border border-line bg-panel"
              >
                <header className="border-b border-line px-4 py-2.5">
                  <h3 id="about-education-heading" className="text-sm font-medium text-ink">
                    Education
                  </h3>
                </header>
                <dl className="px-4 py-1">
                  {education.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-start gap-4 border-b border-line py-2 last:border-b-0"
                    >
                      <dt className="w-20 shrink-0 font-mono text-2xs uppercase tracking-wide text-ink-faint sm:w-24">
                        {entry.year}
                      </dt>
                      <dd className="min-w-0 flex-1 text-sm text-ink">
                        {entry.qualification}
                        <span className="mt-0.5 block text-sm text-ink-muted">
                          {entry.grade
                            ? `${entry.institution} · ${entry.grade}`
                            : entry.institution}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
