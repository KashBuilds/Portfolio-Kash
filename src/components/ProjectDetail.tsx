import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Github,
  Lock,
  Play,
  SearchX,
  X,
} from 'lucide-react';
import { getProject, projectLabel, projectStatusLabels } from '../data/projects';
import type { ProjectScreenshot, ProjectStatus } from '../types';

/* ------------------------------------------------------------------ *
 * Static, hoisted values — never re-created per render.
 * ------------------------------------------------------------------ */

/** Status colour lives in the dot only; the label next to it stays `text-ink`. */
const STATUS_DOT: Record<ProjectStatus, string> = {
  live: 'bg-ok',
  ongoing: 'bg-warn',
  completed: 'bg-accent',
  archived: 'bg-neutral',
};

const BTN_SECONDARY =
  'inline-flex h-8 min-h-11 items-center justify-center gap-1.5 rounded-md border border-line bg-elevated px-3 text-sm font-medium text-ink transition-colors duration-120 hover:border-line-strong hover:bg-hover md:min-h-0';

const BTN_GHOST =
  'inline-flex h-8 min-h-11 items-center justify-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink md:min-h-0 md:h-7';

const BTN_DIALOG_CLOSE =
  'inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink md:h-7 md:w-7 md:min-h-0 md:min-w-0';

const CHIP =
  'inline-flex items-center gap-1 rounded border border-line bg-elevated px-1.5 py-0.5 text-2xs font-medium uppercase tracking-wide text-ink-muted';

/** Hairline grid used by the typographic placeholder for projects with no artwork. */
const PLACEHOLDER_GRID: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(to right, rgb(var(--line) / 0.8) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--line) / 0.8) 1px, transparent 1px)',
  backgroundSize: '24px 24px',
};

/** Keeps dialogs clear of notches and home indicators on phones. */
const DIALOG_SAFE_AREA: React.CSSProperties = {
  paddingTop: 'max(1rem, env(safe-area-inset-top))',
  paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input, select, textarea, video[controls], iframe, [tabindex]:not([tabindex="-1"])';

/* ------------------------------------------------------------------ *
 * Helpers
 * ------------------------------------------------------------------ */

/**
 * The shell renders routes inside a scrollable content region, not the
 * document. Walk up to whichever element is actually doing the scrolling so
 * "scroll to top" and "lock scroll while a dialog is open" hit the right node.
 */
function getScrollParent(node: HTMLElement | null): HTMLElement | null {
  let el: HTMLElement | null = node?.parentElement ?? null;
  while (el) {
    const overflowY = window.getComputedStyle(el).overflowY;
    if (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') return el;
    el = el.parentElement;
  }
  return null;
}

function isDocumentPath(url: string): boolean {
  return /\.(pdf|docx?|md)$/i.test(url);
}

/** Clicks inside a dialog must not reach the backdrop's close handler. */
function stopPropagation(event: React.MouseEvent) {
  event.stopPropagation();
}

/**
 * Dialog chrome shared by the lightbox and the video modal:
 * Escape to close, focus moved into the dialog, focus trapped while open,
 * focus returned to the trigger on close.
 */
function useDialogChrome(open: boolean, onClose: () => void) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;

    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    panel.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || active === panel || !panel.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !panel.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return panelRef;
}

/* ------------------------------------------------------------------ *
 * Small presentational pieces
 * ------------------------------------------------------------------ */

function StatusPill({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-line bg-elevated px-2 py-0.5 text-2xs font-medium uppercase tracking-wide text-ink">
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${STATUS_DOT[status]}`} aria-hidden="true" />
      {projectStatusLabels[status]}
    </span>
  );
}

function MetaChip({ label, value }: { label: string; value: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded border border-line bg-elevated px-2 py-0.5">
      <span className="font-mono text-2xs uppercase tracking-wide text-ink-faint">{label}</span>
      <span className="text-2xs font-medium text-ink">{value}</span>
    </span>
  );
}

function SectionHeading({
  id,
  children,
  meta,
}: {
  id: string;
  children: React.ReactNode;
  meta?: string;
}) {
  return (
    <header className="mb-4 flex items-baseline justify-between gap-3 border-b border-line pb-2">
      <h2 id={id} className="scroll-mt-14 text-lg font-semibold text-ink">
        {children}
      </h2>
      {meta ? (
        <span className="shrink-0 font-mono text-2xs uppercase tracking-wide text-ink-faint">
          {meta}
        </span>
      ) : null}
    </header>
  );
}

function InspectorRow({
  label,
  children,
  className = '',
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mt-3 border-t border-line pt-3 first:mt-0 first:border-t-0 first:pt-0 ${className}`}
    >
      <dt className="font-mono text-2xs uppercase tracking-wide text-ink-faint">{label}</dt>
      <dd className="mt-1.5 text-sm text-ink">{children}</dd>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * ProjectDetail
 * ------------------------------------------------------------------ */

interface LightboxTarget {
  url: string;
  caption: string;
}

const ProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const [lightbox, setLightbox] = useState<LightboxTarget | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const paneRef = useRef<HTMLDivElement | null>(null);

  const project = getProject(projectId);
  const fromAbout = Boolean((location.state as { fromAbout?: boolean } | null)?.fromAbout);

  const enter = reduceMotion
    ? { duration: 0 }
    : { duration: 0.18, ease: 'easeOut' as const };
  const fade = reduceMotion ? { duration: 0 } : { duration: 0.12 };

  /* Route change: return the pane (and the window, for safety) to the top. */
  useEffect(() => {
    window.scrollTo(0, 0);
    const scroller = getScrollParent(paneRef.current);
    if (scroller) scroller.scrollTop = 0;
  }, [projectId]);

  /* Zoom is a property of an open lightbox, never of a closed one. */
  useEffect(() => {
    if (!lightbox) setIsZoomed(false);
  }, [lightbox]);

  /* Lock background scrolling while any dialog is open. */
  const isDialogOpen = lightbox !== null || showVideo;
  useEffect(() => {
    if (!isDialogOpen) return;
    const scroller = getScrollParent(paneRef.current);
    const previousBody = document.body.style.overflow;
    const previousScroller = scroller ? scroller.style.overflow : null;

    document.body.style.overflow = 'hidden';
    if (scroller) scroller.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousBody;
      if (scroller && previousScroller !== null) scroller.style.overflow = previousScroller;
    };
  }, [isDialogOpen]);

  const goBack = useCallback(() => {
    navigate('/', { state: { scrollTo: fromAbout ? '#about' : '#projects' } });
  }, [fromAbout, navigate]);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const openVideo = useCallback(() => setShowVideo(true), []);

  const closeVideo = useCallback(() => setShowVideo(false), []);

  const lightboxPanelRef = useDialogChrome(lightbox !== null, closeLightbox);
  const videoPanelRef = useDialogChrome(showVideo, closeVideo);

  const scrollToAnchor = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      event.preventDefault();
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    },
    [reduceMotion]
  );

  /* "On this page" is built from the sections this project actually has. */
  const outline = useMemo(() => {
    if (!project) return [];
    const items: Array<{ id: string; label: string }> = [
      { id: 'detail-overview', label: 'Overview' },
    ];
    if (project.challenges?.length) items.push({ id: 'detail-challenges', label: 'Challenges' });
    if (project.screenshots.length) items.push({ id: 'detail-gallery', label: 'Screenshots' });
    if (project.devLog) items.push({ id: 'detail-devlog', label: 'Dev log' });
    items.push({ id: 'detail-reflection', label: 'Reflection' });
    return items;
  }, [project]);

  if (!project) {
    return (
      <div className="flex min-h-full items-center justify-center px-6 py-14">
        <div className="w-full max-w-sm rounded-md border border-line bg-panel p-6 text-center">
          <SearchX className="mx-auto h-5 w-5 text-ink-faint" strokeWidth={1.75} aria-hidden="true" />
          <h1 className="mt-3 text-lg font-semibold text-ink">Project not found</h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            {projectId ? `No project is registered under "${projectId}".` : 'No project was requested.'}
          </p>
          <button type="button" onClick={goBack} className={`${BTN_SECONDARY} mt-4`}>
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            Back to projects
          </button>
        </div>
      </div>
    );
  }

  const codeIsDocument = project.codeUrl ? isDocumentPath(project.codeUrl) : false;
  const codeLabel = codeIsDocument ? 'Report' : 'Source';
  const CodeIcon = codeIsDocument ? FileText : Github;
  /** Local consts so narrowing survives into the click handlers below. */
  const { heroImage, heroVideo, embedVideo, title } = project;
  const hasVideo = Boolean(heroVideo || embedVideo);
  const hasHeroMedia = Boolean(heroImage || project.classified || hasVideo);

  return (
    <div ref={paneRef} className="flex min-h-full flex-col">
      {/* Breadcrumb toolbar */}
      <div className="sticky top-0 z-10 flex h-11 shrink-0 items-center gap-1 border-b border-line bg-elevated px-2 shadow-sm md:h-9">
        <button type="button" onClick={goBack} className={BTN_GHOST}>
          <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          {fromAbout ? 'About' : 'Projects'}
        </button>
        <ChevronRight
          className="h-3.5 w-3.5 shrink-0 text-ink-faint"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="min-w-0 truncate px-1 text-sm font-medium text-ink">
          {projectLabel(project)}
        </span>
      </div>

      <article className="px-6 pb-14 pt-8 md:px-10 md:pt-10">
        <div className="mx-auto w-full max-w-5xl">
          {/* Title block */}
          <motion.header
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter}
          >
            <p className="text-2xs font-medium uppercase tracking-wide text-ink-faint">Project</p>
            <h1 className="mt-1.5 text-2xl font-semibold text-ink md:text-3xl">{project.title}</h1>
            <p className="mt-2 max-w-prose text-lg text-ink-muted">{project.oneLiner}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <StatusPill status={project.status} />
              {project.date ? <MetaChip label="Date" value={project.date} /> : null}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={BTN_SECONDARY}
                >
                  <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  Open
                </a>
              ) : null}
              {project.codeUrl ? (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={BTN_SECONDARY}
                >
                  <CodeIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  {codeLabel}
                </a>
              ) : null}
            </div>
          </motion.header>

          {/* Hero media. Rendered only when there is something to show: real
              artwork, a video, or a deliberate "classified" redaction. A project
              that simply has no screenshots gets no panel at all — an empty
              16:9 box with the title in it is worse than starting on the copy. */}
          {hasHeroMedia ? (
          <div className="relative mt-6 overflow-hidden rounded-lg border border-line bg-inset">
            {heroImage ? (
              <button
                type="button"
                onClick={() => setLightbox({ url: heroImage, caption: title })}
                className="block w-full cursor-zoom-in"
                aria-label={`Enlarge the ${title} hero image`}
              >
                <img
                  src={heroImage}
                  alt={`${title} interface`}
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />
              </button>
            ) : project.classified ? (
              <div
                className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 px-6"
                style={PLACEHOLDER_GRID}
              >
                <p className="inline-flex items-center gap-2 rounded border border-line bg-panel px-2.5 py-1 font-mono text-2xs uppercase tracking-widest text-ink-muted">
                  <Lock className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                  Classified
                </p>
                {/* Redaction bars: the shape of an interface with the content struck out. */}
                <div
                  className="flex w-full max-w-sm flex-col items-center gap-2"
                  aria-hidden="true"
                >
                  {['w-full', 'w-4/5', 'w-2/3'].map((width) => (
                    <span key={width} className={`h-2.5 rounded-sm bg-ink-faint/35 ${width}`} />
                  ))}
                </div>
                <p className="max-w-xs text-center text-xs text-ink-faint">
                  Internal client system — screenshots withheld
                </p>
              </div>
            ) : null}

            {hasVideo ? (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
                <button
                  type="button"
                  onClick={openVideo}
                  className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-md border border-line bg-panel text-ink transition-colors duration-120 hover:bg-hover"
                  aria-label={`Play the ${project.title} video`}
                >
                  <Play className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
          ) : null}

          {/* Body: main column + inspector rail */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-10">
            {/* Inspector rail — first in the DOM so it reads as a summary on
                narrow screens, second column from lg up. */}
            <aside className="min-w-0 space-y-4 lg:order-2 lg:sticky lg:top-14 lg:self-start">
              <div className="rounded-md border border-line bg-panel">
                <div className="border-b border-line px-4 py-2.5">
                  <h2 className="text-sm font-medium text-ink">Details</h2>
                </div>
                <dl className="p-4">
                  <InspectorRow label="Status">
                    <StatusPill status={project.status} />
                  </InspectorRow>
                  {project.date ? (
                    <InspectorRow label="Date">
                      <span className="font-mono text-xs text-ink">{project.date}</span>
                    </InspectorRow>
                  ) : null}
                  <InspectorRow label="Stack">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span key={tech} className={CHIP}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </InspectorRow>
                  {/* Below lg the same two links already sit in the title block,
                      so this row only earns its place in the sticky rail. */}
                  {project.liveUrl || project.codeUrl ? (
                    <InspectorRow label="Links" className="hidden lg:block">
                      <div className="flex flex-col gap-2">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${BTN_SECONDARY} w-full`}
                          >
                            <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            Open
                          </a>
                        ) : null}
                        {project.codeUrl ? (
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${BTN_SECONDARY} w-full`}
                          >
                            <CodeIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            {codeLabel}
                          </a>
                        ) : null}
                      </div>
                    </InspectorRow>
                  ) : null}
                </dl>
              </div>

              <nav
                aria-label="On this page"
                className="hidden rounded-md border border-line bg-panel p-2 lg:block"
              >
                <p className="px-2.5 pb-1 pt-1 text-2xs font-medium uppercase tracking-wide text-ink-faint">
                  On this page
                </p>
                <ul className="space-y-0.5">
                  {outline.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => scrollToAnchor(event, item.id)}
                        className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-sm text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Main column */}
            <div className="min-w-0 space-y-10 lg:order-1">
              <section>
                <SectionHeading id="detail-overview">Overview</SectionHeading>
                <div className="max-w-prose space-y-4">
                  {project.description.map((paragraph, index) => (
                    <p key={index} className="text-base text-ink">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              {project.challenges?.length ? (
                <section>
                  <SectionHeading
                    id="detail-challenges"
                    meta={`${project.challenges.length} logged`}
                  >
                    Challenges
                  </SectionHeading>
                  <div className="divide-y divide-line rounded-md border border-line bg-panel">
                    {project.challenges.map((challenge, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-1 md:grid-cols-2 md:divide-x md:divide-line"
                      >
                        <div className="p-4">
                          <p className="font-mono text-2xs uppercase tracking-wide text-ink-faint">
                            Problem
                          </p>
                          <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                            {challenge.problem}
                          </p>
                        </div>
                        <div className="border-t border-line p-4 md:border-t-0">
                          <p className="font-mono text-2xs uppercase tracking-wide text-ok">
                            Solution
                          </p>
                          <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                            {challenge.solution}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              {project.screenshots.length ? (
                <section>
                  <SectionHeading
                    id="detail-gallery"
                    meta={`${project.screenshots.length} images`}
                  >
                    Screenshots
                  </SectionHeading>
                  <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {project.screenshots.map((screenshot: ProjectScreenshot) => (
                      <li key={screenshot.url}>
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({ url: screenshot.url, caption: screenshot.caption })
                          }
                          className="group block w-full text-left"
                          aria-label={`Enlarge screenshot: ${screenshot.caption}`}
                        >
                          <span className="relative block overflow-hidden rounded-md border border-line bg-inset transition-colors duration-120 group-hover:border-line-strong">
                            <img
                              src={screenshot.url}
                              alt={screenshot.caption}
                              loading="lazy"
                              decoding="async"
                              className="aspect-[16/10] w-full cursor-zoom-in object-cover"
                            />
                            {screenshot.isEasterEgg ? (
                              <span
                                className="absolute right-2 top-2 h-2 w-2 bg-warn"
                                aria-hidden="true"
                              />
                            ) : null}
                          </span>
                          <span className="mt-2 block text-xs text-ink-faint">
                            {screenshot.caption}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {project.devLog ? (
                <section>
                  {/* The mono label is the heading here — a native callout block,
                      not another ruled section. */}
                  <div className="rounded-md border border-line bg-inset p-4">
                    <h2
                      id="detail-devlog"
                      className="scroll-mt-14 font-mono text-2xs uppercase tracking-wide text-ink-faint"
                    >
                      Dev log
                    </h2>
                    <p className="mt-1.5 max-w-prose text-sm leading-6 text-ink-muted">
                      {project.devLog}
                    </p>
                  </div>
                </section>
              ) : null}

              <section>
                <SectionHeading id="detail-reflection">Reflection</SectionHeading>
                <p className="max-w-prose text-base text-ink">{project.reflection}</p>
              </section>
            </div>
          </div>
        </div>
      </article>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox ? (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4"
            style={DIALOG_SAFE_AREA}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fade}
            onClick={closeLightbox}
          >
            <motion.div
              ref={lightboxPanelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
              tabIndex={-1}
              onClick={stopPropagation}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={enter}
              className="flex max-h-[85dvh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-line bg-panel shadow-modal focus:outline-none"
            >
              <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-line bg-titlebar px-3 md:h-10">
                <h2 id="lightbox-title" className="truncate text-sm font-medium text-ink">
                  {lightbox.caption}
                </h2>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close image viewer"
                  className={BTN_DIALOG_CLOSE}
                >
                  <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </header>

              <div className="min-h-0 flex-1 overflow-auto bg-inset p-4">
                <button
                  type="button"
                  onClick={() => setIsZoomed((zoomed) => !zoomed)}
                  aria-pressed={isZoomed}
                  aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
                  className={
                    isZoomed
                      ? 'block cursor-zoom-out'
                      : 'flex h-full w-full cursor-zoom-in items-center justify-center'
                  }
                >
                  <img
                    src={lightbox.url}
                    alt={lightbox.caption}
                    decoding="async"
                    className={
                      isZoomed
                        ? 'h-auto w-auto max-w-none rounded object-none'
                        : 'max-h-full max-w-full rounded object-contain'
                    }
                  />
                </button>
              </div>

              <footer className="flex h-11 shrink-0 items-center justify-between gap-3 border-t border-line bg-elevated px-3">
                <span className="truncate text-2xs uppercase tracking-wide text-ink-faint">
                  {isZoomed ? 'Actual size' : 'Fit to window'}
                </span>
                <span className="hidden shrink-0 text-2xs uppercase tracking-wide text-ink-faint md:inline">
                  Click the image to zoom · Esc to close
                </span>
              </footer>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Video modal */}
      <AnimatePresence>
        {showVideo && hasVideo ? (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4"
            style={DIALOG_SAFE_AREA}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fade}
            onClick={closeVideo}
          >
            <motion.div
              ref={videoPanelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="video-title"
              tabIndex={-1}
              onClick={stopPropagation}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={enter}
              className="flex max-h-[85dvh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-line bg-panel shadow-modal focus:outline-none"
            >
              <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-line bg-titlebar px-3 md:h-10">
                <h2 id="video-title" className="truncate text-sm font-medium text-ink">
                  {title} — walkthrough
                </h2>
                <button
                  type="button"
                  onClick={closeVideo}
                  aria-label="Close video"
                  className={BTN_DIALOG_CLOSE}
                >
                  <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </header>

              <div className="min-h-0 flex-1 overflow-auto bg-inset p-4">
                {heroVideo ? (
                  <video
                    src={heroVideo}
                    controls
                    autoPlay
                    playsInline
                    className="aspect-video w-full rounded bg-black"
                    ref={(el) => {
                      if (el) el.volume = 0.2;
                    }}
                  />
                ) : embedVideo ? (
                  <iframe
                    src={embedVideo}
                    title={`${title} video`}
                    allowFullScreen
                    className="aspect-video w-full rounded border-0 bg-black"
                  />
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default ProjectDetail;
