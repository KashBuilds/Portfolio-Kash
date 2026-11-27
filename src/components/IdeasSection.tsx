import { ideas, ideasHeading, ideasIntro } from '../data/site';

/** Label/value row recipe, matching the inspector rows used elsewhere. */
const ROW_LABEL = 'text-2xs font-medium uppercase tracking-wide text-ink-faint';
const ROW_VALUE = 'mt-1 text-sm text-ink-muted';

/**
 * Parked ideas: the thinking behind each one, why it is not being built and the
 * evidence that would change that. Deliberately not project cards: none of
 * these exist yet, and the section reads as a notebook rather than a showcase.
 */
const IdeasSection = () => (
  <section id="ideas" className="border-b border-line px-6 py-10 md:px-10 md:py-14">
    <div className="mx-auto w-full max-w-5xl">
      <header className="mb-6 md:mb-8">
        <p className="text-2xs font-medium uppercase tracking-wide text-ink-faint">Ideas</p>
        <h2 className="mt-1.5 text-xl font-semibold text-ink md:text-2xl">{ideasHeading}</h2>
        <p className="mt-2 max-w-prose text-base text-ink-muted">{ideasIntro}</p>
      </header>

      <ul className="grid items-start gap-4 lg:grid-cols-2">
        {ideas.map((idea) => (
          <li key={idea.id}>
            <article
              aria-labelledby={`idea-${idea.id}`}
              className="rounded-md border border-line bg-panel"
            >
              <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
                <h3 id={`idea-${idea.id}`} className="min-w-0 truncate text-sm font-medium text-ink">
                  {idea.name}
                </h3>
                <span className="shrink-0 rounded border border-line bg-elevated px-2 py-0.5 text-2xs font-medium uppercase tracking-wide text-ink-faint">
                  Parked
                </span>
              </header>

              <div className="space-y-4 px-4 py-4">
                <p className="text-base text-ink">{idea.oneLiner}</p>
                <dl className="space-y-3">
                  <div>
                    <dt className={ROW_LABEL}>The thinking</dt>
                    <dd className={ROW_VALUE}>{idea.thinking}</dd>
                  </div>
                  <div>
                    <dt className={ROW_LABEL}>Why it is parked</dt>
                    <dd className={ROW_VALUE}>{idea.whyParked}</dd>
                  </div>
                  <div className="border-l-2 border-line-strong pl-3">
                    <dt className={ROW_LABEL}>What would get it built</dt>
                    <dd className="mt-1 text-sm text-ink">{idea.test}</dd>
                  </div>
                </dl>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default IdeasSection;
