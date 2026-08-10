import { memo, useCallback, useId, useState } from 'react';
import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronRight, ExternalLink, FileText, Github, Info } from 'lucide-react';
import { projectStatusLabels } from '../data/projects';
import type { Project, ProjectStatus } from '../types';

/** Which presentation the card renders. Owned by the projects toolbar. */
export type ProjectView = 'list' | 'grid';

interface ProjectCardProps {
  project: Project;
  view: ProjectView;
}

/* Hoisted statics — never rebuilt per render. */

const STATUS_DOT: Record<ProjectStatus, string> = {
  live: 'bg-ok',
  ongoing: 'bg-warn',
  completed: 'bg-accent',
  archived: 'bg-neutral'
};

const TAG_CLASS =
  'inline-flex items-center rounded border border-line bg-elevated px-1.5 py-0.5 text-2xs font-medium uppercase tracking-wide text-ink-muted';

const ICON_ACTION_CLASS =
  'relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ink-faint transition-colors duration-120 hover:bg-hover hover:text-ink sm:h-7 sm:w-7';

const TEXT_ACTION_CLASS =
  'relative z-10 inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink md:h-8 md:px-2.5';

const NOTE_CLASS =
  'relative z-10 mt-2 flex items-start gap-2 rounded-sm border border-line bg-inset px-2.5 py-1.5';

/** Stops a nested link/button click from bubbling to the row. */
function stopPropagation(event: MouseEvent) {
  event.stopPropagation();
}

function StatusPill({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-line bg-elevated px-2 py-0.5 text-2xs font-medium uppercase tracking-wide text-ink">
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${STATUS_DOT[status]}`} aria-hidden="true" />
      {projectStatusLabels[status]}
    </span>
  );
}

function ProjectCard({ project, view }: ProjectCardProps) {
  const [noteOpen, setNoteOpen] = useState(false);
  const noteId = useId();
  const reduceMotion = useReducedMotion();

  const toggleNote = useCallback((event: MouseEvent) => {
    event.stopPropagation();
    setNoteOpen((open) => !open);
  }, []);

  const { easterEgg, codeUrl, liveUrl } = project;
  // `/cyber-report.pdf` is a document, not a repository — label and icon follow.
  const codeIsRepo = codeUrl !== undefined && codeUrl.includes('github.com');
  const codeLabel = codeIsRepo ? 'Source' : 'Report';
  const CodeIcon = codeIsRepo ? Github : FileText;

  const noteButton = easterEgg ? (
    <button
      type="button"
      onClick={toggleNote}
      aria-expanded={noteOpen}
      aria-controls={noteOpen ? noteId : undefined}
      aria-label={`${noteOpen ? 'Hide' : 'Show'} note about ${project.title}`}
      className={ICON_ACTION_CLASS}
    >
      <Info className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
    </button>
  ) : null;

  const note = easterEgg ? (
    <AnimatePresence initial={false}>
      {noteOpen ? (
        <motion.p
          key="note"
          id={noteId}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.12, ease: 'easeOut' }}
          className={NOTE_CLASS}
        >
          <span className="shrink-0 font-mono text-2xs uppercase tracking-wide text-ink-faint">note:</span>
          <span className="min-w-0 flex-1 text-xs text-ink-muted">{easterEgg}</span>
        </motion.p>
      ) : null}
    </AnimatePresence>
  ) : null;

  const liveLink = liveUrl ? (
    <a
      href={liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={stopPropagation}
      className={view === 'grid' ? TEXT_ACTION_CLASS : ICON_ACTION_CLASS}
      aria-label={view === 'grid' ? undefined : `Open ${project.title} (opens in a new tab)`}
    >
      <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      {view === 'grid' ? 'Open' : null}
    </a>
  ) : null;

  const codeLink = codeUrl ? (
    <a
      href={codeUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={stopPropagation}
      className={view === 'grid' ? TEXT_ACTION_CLASS : ICON_ACTION_CLASS}
      aria-label={
        view === 'grid' ? undefined : `${codeLabel} for ${project.title} (opens in a new tab)`
      }
    >
      <CodeIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      {view === 'grid' ? codeLabel : null}
    </a>
  ) : null;

  /* ---------------------------------------------------------------- *
   * Grid card
   * ---------------------------------------------------------------- */

  if (view === 'grid') {
    return (
      <div className="group relative flex h-full cursor-pointer flex-col rounded-md border border-line bg-panel p-4 transition-colors duration-120 hover:border-line-strong hover:bg-hover">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-sm font-medium text-ink">
            {/* Stretched link: the whole card is the target, keyboard and middle-click included. */}
            <Link to={`/project/${project.id}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          </h3>
          <StatusPill status={project.status} />
        </div>

        <p className="mt-1.5 text-xs text-ink-muted">{project.oneLiner}</p>

        <ul className="mt-3 flex flex-wrap gap-1">
          {project.tags.map((tag) => (
            <li key={tag} className={TAG_CLASS}>
              {tag}
            </li>
          ))}
        </ul>

        {note}

        {/* Spacer keeps footers aligned across a row without collapsing the gap. */}
        <div className="min-h-4 flex-1" aria-hidden="true" />

        <div className="flex items-center justify-between gap-2 border-t border-line pt-3">
          <span className="min-w-0 truncate font-mono text-2xs uppercase tracking-wide text-ink-faint">
            {project.date ?? ''}
          </span>
          <div className="-mr-1 flex shrink-0 items-center gap-1">
            {noteButton}
            {liveLink}
            {codeLink}
          </div>
        </div>
      </div>
    );
  }

  /* ---------------------------------------------------------------- *
   * List row
   * ---------------------------------------------------------------- */

  return (
    <div className="group relative cursor-pointer border-b border-line px-4 py-3 transition-colors duration-120 last:border-b-0 hover:bg-hover">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-medium text-ink">
            <Link to={`/project/${project.id}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          </h3>
          <p className="mt-0.5 truncate text-xs text-ink-muted">{project.oneLiner}</p>
        </div>

        <ul className="hidden shrink-0 items-center gap-1 md:flex">
          {project.tags.slice(0, 3).map((tag) => (
            <li key={tag} className={TAG_CLASS}>
              {tag}
            </li>
          ))}
        </ul>

        <StatusPill status={project.status} />

        <span className="hidden w-32 shrink-0 truncate text-right font-mono text-2xs uppercase tracking-wide text-ink-faint lg:block">
          {project.date ?? ''}
        </span>

        <span className="hidden shrink-0 items-center gap-1 sm:flex">
          {liveLink}
          {codeLink}
        </span>

        {noteButton}

        <ChevronRight className="h-4 w-4 shrink-0 text-ink-faint" strokeWidth={1.75} aria-hidden="true" />
      </div>

      {note}
    </div>
  );
}

export default memo(ProjectCard);
