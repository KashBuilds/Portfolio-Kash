import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ChevronRight, Folder, Home, Layers, Mail, User, Lightbulb } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { navSections } from '../data/site';
import { projectLabel, projectList } from '../data/projects';
import type { ProjectId, SectionId } from '../types';

/**
 * The sidebar navigation tree. Rendered twice by AppShell: once as the
 * persistent desktop pane (`variant="sidebar"`) and once inside the sub-md
 * slide-over drawer (`variant="drawer"`, taller rows for 44px touch targets).
 *
 * It owns nothing but its own disclosure state. Active section/project are
 * passed in by the shell, which is the single place that tracks them.
 */

export interface NavigationProps {
  /** Currently visible section on `/`. `null` on a project route. */
  activeSection: SectionId | null;
  /** Project id when on `/project/:projectId`, else `null`. */
  activeProjectId: ProjectId | null;
  /** Called after a nav item successfully navigates. The drawer closes on this. */
  onNavigate?: () => void;
  variant?: 'sidebar' | 'drawer';
}

const SECTION_ICONS: Record<SectionId, LucideIcon> = {
  home: Home,
  projects: Folder,
  ideas: Lightbulb,
  about: User,
  tech: Layers,
  contact: Mail
};

const ROW_BASE =
  'group relative flex w-full items-center gap-2 rounded-md px-2.5 text-sm transition-colors duration-120';
const ROW_IDLE = 'text-ink-muted hover:bg-hover hover:text-ink';
const ROW_ACTIVE = 'bg-accent/12 font-medium text-link';

function ActiveRail() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-y-1 left-0 w-0.5 rounded-full bg-accent"
    />
  );
}

const Navigation = ({
  activeSection,
  activeProjectId,
  onNavigate,
  variant = 'sidebar'
}: NavigationProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [projectsOpen, setProjectsOpen] = useState(activeProjectId !== null);

  // Opening a project from anywhere reveals it in the tree, the way a file
  // browser reveals the selected file.
  useEffect(() => {
    if (activeProjectId !== null) setProjectsOpen(true);
  }, [activeProjectId]);

  const rowSize = variant === 'drawer' ? 'min-h-11 py-2.5' : 'py-1.5';
  const childRowSize = variant === 'drawer' ? 'min-h-11 py-2.5' : 'py-1.5';
  const chevronSize = variant === 'drawer' ? 'h-11 w-11' : 'h-7 w-7';

  /**
   * Preserved verbatim from the previous top nav: scroll if the target exists
   * on this route, otherwise route back to `/` carrying the anchor in
   * `location.state.scrollTo` so App.tsx can finish the scroll after mount.
   */
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });
      onNavigate?.();
    } else if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: href } });
      onNavigate?.();
    }
  };

  return (
    <nav aria-label="Sections" className="flex flex-col gap-0.5 px-2">
      {navSections.map((section) => {
        const Icon = SECTION_ICONS[section.id];
        const isActive = activeSection === section.id;

        if (section.id !== 'projects') {
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.href)}
              aria-current={isActive ? 'true' : undefined}
              className={`${ROW_BASE} ${rowSize} ${isActive ? ROW_ACTIVE : ROW_IDLE}`}
            >
              {isActive && <ActiveRail />}
              <Icon
                aria-hidden="true"
                strokeWidth={1.75}
                className={`h-4 w-4 shrink-0 ${isActive ? 'text-accent' : 'text-ink-faint'}`}
              />
              <span className="min-w-0 flex-1 truncate text-left">{section.label}</span>
            </button>
          );
        }

        return (
          <div key={section.id}>
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => setProjectsOpen((open) => !open)}
                aria-expanded={projectsOpen}
                aria-controls="sidebar-projects"
                aria-label={projectsOpen ? 'Collapse project list' : 'Expand project list'}
                className={`inline-flex shrink-0 items-center justify-center rounded-md text-ink-faint transition-colors duration-120 hover:bg-hover hover:text-ink ${chevronSize}`}
              >
                <ChevronRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className={`h-3.5 w-3.5 transition-transform duration-120 ${
                    projectsOpen ? 'rotate-90' : ''
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection(section.href)}
                aria-current={isActive ? 'true' : undefined}
                className={`${ROW_BASE} ${rowSize} ${isActive ? ROW_ACTIVE : ROW_IDLE}`}
              >
                {isActive && <ActiveRail />}
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-accent' : 'text-ink-faint'}`}
                />
                <span className="min-w-0 flex-1 truncate text-left">{section.label}</span>
              </button>
            </div>

            {projectsOpen && (
              <ul id="sidebar-projects" className="mt-0.5 flex flex-col gap-0.5">
                {projectList.map((project) => {
                  const isCurrent = activeProjectId === project.id;
                  return (
                    <li key={project.id}>
                      <Link
                        to={`/project/${project.id}`}
                        onClick={() => onNavigate?.()}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`${ROW_BASE} ${childRowSize} pl-7 ${
                          isCurrent ? ROW_ACTIVE : ROW_IDLE
                        }`}
                      >
                        {isCurrent && <ActiveRail />}
                        <span className="min-w-0 flex-1 truncate">{projectLabel(project)}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default Navigation;
