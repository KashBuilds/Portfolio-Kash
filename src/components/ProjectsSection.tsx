import { useCallback, useEffect, useMemo, useState } from 'react';
import type { MouseEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { LayoutGrid, List } from 'lucide-react';
import ProjectCard, { type ProjectView } from './ProjectCard';
import { projectList } from '../data/projects';

/* Hoisted statics, the project index is static data, so the tag facets are
   derived once at module scope rather than on every render. */

const TAG_COUNTS: Record<string, number> = projectList.reduce<Record<string, number>>(
  (counts, project) => {
    project.tags.forEach((tag) => {
      counts[tag] = (counts[tag] ?? 0) + 1;
    });
    return counts;
  },
  {}
);

/**
 * Facets, most-used first then alphabetical.
 *
 * Only tags shared by more than one project qualify. Of the 31 tags in the
 * index, 25 belong to a single project, as filters those are noise, since
 * picking one just isolates the row you were already looking at. Showing all of
 * them buried the list under four rows of chips.
 */
const TAGS: string[] = Object.keys(TAG_COUNTS)
  .filter((tag) => TAG_COUNTS[tag] > 1)
  .sort((a, b) => TAG_COUNTS[b] - TAG_COUNTS[a] || a.localeCompare(b));

const CHIP_BASE =
  'inline-flex h-8 shrink-0 items-center rounded border px-2 text-2xs font-medium uppercase tracking-wide transition-colors duration-120 md:h-7';
const CHIP_ON = 'border-accent/35 bg-accent/12 text-link';
const CHIP_OFF =
  'border-line bg-panel text-ink-muted hover:border-line-strong hover:bg-hover hover:text-ink';

const VIEW_BASE =
  'inline-flex h-11 w-11 items-center justify-center rounded-md border transition-colors duration-120 md:h-7 md:w-7';
const VIEW_ON = 'border-accent/35 bg-accent/12 text-link';
const VIEW_OFF = 'border-line bg-panel text-ink-muted hover:border-line-strong hover:bg-hover hover:text-ink';

const ProjectsSection = () => {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [view, setView] = useState<ProjectView>('list');

  const location = useLocation();

  /**
   * Cross-route scroll restore for anchors that land inside this section.
   * App.tsx runs the same handling for the page as a whole; this copy is kept
   * because it is the one that is guaranteed to run once the project list has
   * actually rendered. The timer is cleaned up so a fast navigate-away cannot
   * scroll a section that is no longer mounted.
   */
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (!state?.scrollTo) return;

    const target = document.querySelector(state.scrollTo);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
      window.history.replaceState(
        {},
        document.title,
        window.location.pathname + window.location.search
      );
    }, 100); // slight delay to ensure DOM is ready

    return () => window.clearTimeout(timer);
  }, [location.state]);

  const visible = useMemo(
    () => (activeTag === null ? projectList : projectList.filter((p) => p.tags.includes(activeTag))),
    [activeTag]
  );

  // One stable handler for every chip instead of a closure per chip.
  const handleTagClick = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    const { tag } = event.currentTarget.dataset;
    setActiveTag(tag ?? null);
  }, []);

  const handleClearTag = useCallback(() => setActiveTag(null), []);
  const showList = useCallback(() => setView('list'), []);
  const showGrid = useCallback(() => setView('grid'), []);

  return (
    <section id="projects" className="border-b border-line px-6 py-10 md:px-10 md:py-14">
      <div className="mx-auto w-full max-w-5xl">
        <header className="mb-6 md:mb-8">
          <p className="text-2xs font-medium uppercase tracking-wide text-ink-faint">Projects</p>
          <h2 className="mt-1.5 text-xl font-semibold text-ink md:text-2xl">Selected work</h2>
          <p className="mt-2 max-w-prose text-base text-ink-muted">
            {projectList.length} things I have built: internal business systems, client websites, side
            projects and one security assessment. Open any of them for the full write-up.
          </p>
        </header>

        <div className="space-y-3">
          {/* Toolbar */}
          <div className="overflow-hidden rounded-md border border-line bg-elevated">
            <div className="flex min-h-11 items-center justify-between gap-3 px-2 md:min-h-9">
              <p
                className="min-w-0 truncate text-2xs font-medium uppercase tracking-wide text-ink-faint"
                aria-live="polite"
              >
                {activeTag === null
                  ? `${projectList.length} projects`
                  : `${visible.length} of ${projectList.length} projects · ${activeTag}`}
              </p>

              <div className="flex shrink-0 items-center gap-1" role="group" aria-label="View mode">
                <button
                  type="button"
                  onClick={showList}
                  aria-pressed={view === 'list'}
                  aria-label="List view"
                  className={`${VIEW_BASE} ${view === 'list' ? VIEW_ON : VIEW_OFF}`}
                >
                  <List className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showGrid}
                  aria-pressed={view === 'grid'}
                  aria-label="Grid view"
                  className={`${VIEW_BASE} ${view === 'grid' ? VIEW_ON : VIEW_OFF}`}
                >
                  <LayoutGrid className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              role="group"
              aria-label="Filter projects by tag"
              className="flex flex-wrap gap-1.5 border-t border-line p-2"
            >
              <button
                type="button"
                onClick={handleClearTag}
                aria-pressed={activeTag === null}
                className={`${CHIP_BASE} ${activeTag === null ? CHIP_ON : CHIP_OFF}`}
              >
                All
              </button>
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  data-tag={tag}
                  onClick={handleTagClick}
                  aria-pressed={activeTag === tag}
                  className={`${CHIP_BASE} ${activeTag === tag ? CHIP_ON : CHIP_OFF}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Index */}
          {view === 'list' ? (
            <div className="overflow-hidden rounded-md border border-line bg-panel">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} view="list" />
              ))}
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} view="grid" />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
