import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation, useMatch } from 'react-router-dom';
import { Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import Navigation from './Navigation';
import { easterEgg, navSections, profile, siteMeta, THEME_STORAGE_KEY } from '../data/site';
import { getProject, projectLabel, projectList } from '../data/projects';
import type { SectionId, ThemeMode } from '../types';

/**
 * The persistent window chrome: title bar, sidebar pane, scrolling content
 * region and status bar.
 *
 * Ownership boundary — the shell owns the window background, the scroll
 * container, the theme and the mobile drawer. Routed pages own nothing but
 * their own sections, and must not re-declare a background, a max width or a
 * scroll container. Theme state deliberately does not leak: every colour token
 * is a CSS variable, so a single utility class is already correct in both
 * themes and no child needs to read the theme.
 */

export interface AppShellProps {
  /** How many of the three secret emoji have been found. */
  foundCount: number;
  children: ReactNode;
}

/**
 * index.html sets `data-theme` before first paint from the same localStorage
 * key. Read it back rather than recomputing, so React never fights the
 * bootstrap and there is no flash.
 */
function readInitialTheme(): ThemeMode {
  const applied = document.documentElement.getAttribute('data-theme');
  if (applied === 'light' || applied === 'dark') return applied;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredTheme(): ThemeMode | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    /* Storage can be unavailable (private mode, blocked cookies). */
    return null;
  }
}

const ICON_BUTTON =
  'inline-flex shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink h-7 w-7 max-md:h-11 max-md:w-11';

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const AppShell = ({ foundCount, children }: AppShellProps) => {
  const location = useLocation();
  const projectRoute = useMatch('/project/:projectId');
  const reduceMotion = useReducedMotion();

  const mainRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [followSystem, setFollowSystem] = useState(() => readStoredTheme() === null);
  const [windowFocused, setWindowFocused] = useState(() => document.hasFocus());
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeProject = projectRoute
    ? (getProject(projectRoute.params.projectId) ?? null)
    : null;
  const onProjectRoute = projectRoute !== null;

  /* ---------------------------------------------------------------- theme */

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!followSystem) return;
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      setTheme(event.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, [followSystem]);

  const toggleTheme = useCallback(() => {
    setTheme((previous) => {
      const next: ThemeMode = previous === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        /* Preference simply does not persist. */
      }
      return next;
    });
    setFollowSystem(false);
  }, []);

  /* -------------------------------------------------------- window focus */

  useEffect(() => {
    const onFocus = () => setWindowFocused(true);
    const onBlur = () => setWindowFocused(false);
    window.addEventListener('focus', onFocus);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  /* ------------------------------------------------------ active section */

  useEffect(() => {
    const root = mainRef.current;
    if (onProjectRoute || !root) return;

    const ids = new Map<Element, SectionId>();
    for (const section of navSections) {
      const element = document.getElementById(section.id);
      if (element) ids.set(element, section.id);
    }
    if (ids.size === 0) return;

    // How much of the mid-viewport band each section covers. The band, not the
    // section, is the denominator — otherwise a long section always loses.
    const covered = new Map<SectionId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = ids.get(entry.target);
          if (!id) continue;
          covered.set(id, entry.isIntersecting ? entry.intersectionRect.height : 0);
        }
        let best: SectionId | null = null;
        let bestHeight = 0;
        for (const section of navSections) {
          const height = covered.get(section.id) ?? 0;
          if (height > bestHeight) {
            bestHeight = height;
            best = section.id;
          }
        }
        if (best !== null) setActiveSection(best);
      },
      { root, rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    for (const element of ids.keys()) observer.observe(element);
    return () => observer.disconnect();
  }, [onProjectRoute, location.pathname]);

  /* --------------------------------------------- scroll reset on navigate */

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) return; // App.tsx is about to scroll to an anchor.
    mainRef.current?.scrollTo({ top: 0 });
  }, [location.pathname, location.state]);

  /* --------------------------------------------------------- mobile drawer */

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    drawerRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer();
        return;
      }
      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && (current === first || current === drawerRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, closeDrawer]);

  // A drawer left open across a resize into the desktop layout would strand a
  // scrim over a sidebar that is already visible.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setDrawerOpen(false);
    };
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  /* ------------------------------------------------------------- rendering */

  const windowTitle = activeProject ? activeProject.title : siteMeta.windowTitle;
  const statusLabel = activeProject ? projectLabel(activeProject) : activeSection;
  const enterOffset = reduceMotion ? 0 : -16;

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-app text-ink">
      {/* ------------------------------------------------------ title bar */}
      <header className="surface-hairline z-10 flex h-10 shrink-0 items-center gap-2 border-b border-line bg-titlebar px-3">
        <div
          aria-hidden="true"
          className={`flex shrink-0 items-center gap-2 pl-1 transition-opacity duration-120 ${
            windowFocused ? 'opacity-100' : 'opacity-40'
          }`}
        >
          <span className="h-3 w-3 rounded-full bg-danger" />
          <span className="h-3 w-3 rounded-full bg-warn" />
          <span className="h-3 w-3 rounded-full bg-ok" />
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation"
          aria-expanded={drawerOpen}
          className={`${ICON_BUTTON} md:hidden`}
        >
          <Menu aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
        </button>

        <p className="min-w-0 flex-1 truncate text-center text-sm font-medium text-ink">
          {windowTitle}
        </p>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={theme === 'dark'}
            className={ICON_BUTTON}
          >
            {theme === 'dark' ? (
              <Moon aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
            ) : (
              <Sun aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
            )}
          </button>

          <span className="mx-1 hidden h-4 w-px bg-line sm:block" aria-hidden="true" />

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className={ICON_BUTTON}
          >
            <Github aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className={ICON_BUTTON}
          >
            <Linkedin aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
          </a>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* ------------------------------------------------ sidebar (md+) */}
        <aside className="hidden w-56 shrink-0 flex-col overflow-y-auto border-r border-line bg-panel py-2 md:flex">
          <Navigation
            activeSection={onProjectRoute ? null : activeSection}
            activeProjectId={activeProject?.id ?? null}
            variant="sidebar"
          />
        </aside>

        {/* ------------------------------------------ mobile drawer (<md) */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              <motion.div
                key="scrim"
                className="fixed inset-0 z-20 bg-black/40 md:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
                onClick={closeDrawer}
              />
              <motion.div
                key="drawer"
                ref={drawerRef}
                role="dialog"
                aria-modal="true"
                aria-label="Navigation"
                tabIndex={-1}
                className="fixed inset-y-0 left-0 z-30 flex w-72 max-w-[85vw] flex-col overflow-y-auto border-r border-line bg-panel pb-[env(safe-area-inset-bottom)] focus:outline-none md:hidden"
                initial={{ opacity: 0, x: enterOffset }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: enterOffset }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              >
                <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-line bg-titlebar px-3">
                  <span className="truncate text-2xs font-medium uppercase tracking-wide text-ink-faint">
                    {siteMeta.brand}
                  </span>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Close navigation"
                    className={ICON_BUTTON}
                  >
                    <X aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                  </button>
                </div>
                <div className="py-2">
                  <Navigation
                    activeSection={onProjectRoute ? null : activeSection}
                    activeProjectId={activeProject?.id ?? null}
                    onNavigate={closeDrawer}
                    variant="drawer"
                  />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* ----------------------------------------------- content region */}
        <main ref={mainRef} className="min-w-0 flex-1 overflow-y-auto scroll-smooth scroll-pt-4">
          {children}
        </main>
      </div>

      {/* ----------------------------------------------------- status bar */}
      <footer className="z-10 box-content flex h-6 shrink-0 items-center gap-3 border-t border-line bg-titlebar px-3 pb-[env(safe-area-inset-bottom)] text-2xs text-ink-faint">
        <span className="flex min-w-0 items-center gap-1.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span className="truncate">{statusLabel}</span>
        </span>

        <span className="ml-auto flex shrink-0 items-center gap-2">
          {foundCount > 0 && (
            <>
              <span className="hidden xs:inline">
                {easterEgg.progressLabel} {foundCount}/{easterEgg.total}
              </span>
              <span className="hidden text-line-strong xs:inline" aria-hidden="true">
                ·
              </span>
            </>
          )}
          <span>{projectList.length} projects</span>
          <span className="text-line-strong" aria-hidden="true">
            ·
          </span>
          <span className="hidden truncate sm:inline">{profile.location}</span>
        </span>
      </footer>
    </div>
  );
};

export default AppShell;
