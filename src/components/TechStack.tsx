import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent
} from 'react';
import Matter from 'matter-js';
import { RotateCcw } from 'lucide-react';

import { techCategories, techHeading, techIntro, techStack } from '../data/site';
import type { TechCategory } from '../types';

/* ------------------------------------------------------------------ *
 * Static config — hoisted so nothing is rebuilt per render.
 * ------------------------------------------------------------------ */

/** Category is conveyed by a 6px square swatch + the legend, not by six colours. */
const CATEGORY_DOT: Record<TechCategory, string> = {
  language: 'bg-accent',
  frontend: 'bg-accent/45',
  backend: 'bg-ok',
  ai: 'bg-warn',
  design: 'bg-ink-muted',
  build: 'bg-neutral'
};

const CATEGORY_LABEL: Record<TechCategory, string> = techCategories.reduce(
  (acc, category) => {
    acc[category.id] = category.label;
    return acc;
  },
  {} as Record<TechCategory, string>
);

const TECH_COUNT = techStack.length;

/**
 * The pyramid the owner designed: rows of 5 / 4 / 3 / 2 / 1 over exactly 15
 * pills. Used verbatim whenever five pills fit across the container.
 */
const PYRAMID_ROWS: number[][] = [
  [0, 1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11],
  [12, 13],
  [14]
];

const IDEAL_PILL_W = 160;
const MIN_PILL_W = 116;

/* Section header copy is derived from site.ts — no copy is authored here. */
const INTRO_SPLIT = techIntro.indexOf('. ');
const TECH_TITLE = INTRO_SPLIT > 0 ? techIntro.slice(0, INTRO_SPLIT) : techHeading;
const TECH_DESCRIPTION = INTRO_SPLIT > 0 ? techIntro.slice(INTRO_SPLIT + 2) : techIntro;

interface Vec {
  x: number;
  y: number;
}

interface Layout {
  pillW: number;
  pillH: number;
  gap: number;
  rows: number[][];
  height: number;
}

const chunkRows = (count: number, cols: number): number[][] => {
  const rows: number[][] = [];
  for (let i = 0; i < count; i += cols) {
    const len = Math.min(cols, count - i);
    rows.push(Array.from({ length: len }, (_, k) => i + k));
  }
  return rows;
};

/**
 * Pill size and row count are resolved from the measured container width so the
 * bodies always start inside the boundaries. The 5/4/3/2/1 pyramid is kept
 * untouched wherever five pills fit; narrower viewports fall back to a uniform
 * grid rather than letting bodies escape the container.
 */
const getLayout = (width: number): Layout => {
  const safeWidth = Math.max(width, MIN_PILL_W * 2 + 24);
  const gap = safeWidth < 480 ? 10 : 16;
  const available = safeWidth - gap * 2;

  let cols = 5;
  while (cols > 2 && cols * MIN_PILL_W + (cols - 1) * gap > available) cols -= 1;

  const pillW = Math.max(
    MIN_PILL_W,
    Math.min(IDEAL_PILL_W, Math.floor((available - (cols - 1) * gap) / cols))
  );
  const pillH = safeWidth < 560 ? 44 : 36;
  const rows = cols === 5 && TECH_COUNT === 15 ? PYRAMID_ROWS : chunkRows(TECH_COUNT, cols);

  return { pillW, pillH, gap, rows, height: rows.length * (pillH + gap) + gap };
};

/** Unchanged algorithm: centre each row, step by pill + gap. */
const getInitialPositions = (containerWidth: number, layout: Layout): Vec[] => {
  const { rows, pillW, pillH, gap } = layout;
  const positions: Vec[] = Array.from({ length: TECH_COUNT }, () => ({ x: 0, y: 0 }));
  let y = gap;
  rows.forEach(row => {
    const totalW = row.length * pillW + (row.length - 1) * gap;
    let x = (containerWidth - totalW) / 2;
    row.forEach(idx => {
      positions[idx] = { x, y };
      x += pillW + gap;
    });
    y += pillH + gap;
  });
  return positions;
};

const transformFor = (pos: Vec) => `translate3d(${pos.x}px, ${pos.y}px, 0)`;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ *
 * Pill — memoised so a drag re-renders one chip, not fifteen.
 * ------------------------------------------------------------------ */

interface TechPillProps {
  index: number;
  name: string;
  category: TechCategory;
  badge?: 'learning';
  width: number;
  height: number;
  initialTransform: string;
  isDragged: boolean;
  onGrab: (index: number) => void;
  registerRef: (index: number, el: HTMLDivElement | null) => void;
}

const TechPill = memo(function TechPill({
  index,
  name,
  category,
  badge,
  width,
  height,
  initialTransform,
  isDragged,
  onGrab,
  registerRef
}: TechPillProps) {
  const setRef = useCallback(
    (el: HTMLDivElement | null) => registerRef(index, el),
    [index, registerRef]
  );

  const handlePointerDown = useCallback(() => onGrab(index), [index, onGrab]);

  return (
    <div
      ref={setRef}
      role="listitem"
      title={`${name} — ${CATEGORY_LABEL[category]}`}
      onPointerDown={handlePointerDown}
      style={{ width, height, transform: initialTransform, willChange: 'transform' }}
      className={`absolute left-0 top-0 flex select-none touch-none items-center gap-1.5 overflow-hidden rounded-md border bg-elevated px-2 transition-colors duration-120 ${
        isDragged
          ? 'z-20 border-accent shadow-sm cursor-grabbing'
          : 'z-10 border-line cursor-grab'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 ${CATEGORY_DOT[category]}`}
        aria-hidden="true"
      />
      <span
        className={`min-w-0 flex-1 truncate font-medium text-ink ${
          width >= 150 ? 'text-sm' : 'text-xs'
        }`}
      >
        {name}
      </span>
      <span className="sr-only">{CATEGORY_LABEL[category]}</span>
      {badge ? (
        <>
          {/* Compact enough to fit the pill; the title carries the meaning for
              sighted users, since a bare "L" is otherwise unreadable. */}
          <span
            aria-hidden="true"
            title="Currently learning"
            className="flex h-4 w-4 shrink-0 cursor-help items-center justify-center rounded-sm border border-line bg-panel font-mono text-2xs leading-none tracking-normal text-ink-faint"
          >
            L
          </span>
          <span className="sr-only">{badge}</span>
        </>
      ) : null}
    </div>
  );
});

/* ------------------------------------------------------------------ *
 * Section
 * ------------------------------------------------------------------ */

const TechStack = () => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(prefersReducedMotion);
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const bodiesRef = useRef<Matter.Body[]>([]);
  const rafRef = useRef<number | null>(null);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [containerSize, setContainerSize] = useState(() => ({
    width: 800,
    height: getLayout(800).height
  }));

  const layout = useMemo(() => getLayout(containerSize.width), [containerSize.width]);
  const initialPositions = useMemo(
    () => getInitialPositions(containerSize.width, layout),
    [containerSize.width, layout]
  );

  const registerRef = useCallback((index: number, el: HTMLDivElement | null) => {
    pillRefs.current[index] = el;
  }, []);

  /* Positions are written straight to the DOM — the 60fps loop never touches
     React state, so it cannot cascade a re-render into the rest of the page. */
  const applyPositions = useCallback((positions: Vec[]) => {
    for (let i = 0; i < positions.length; i += 1) {
      const el = pillRefs.current[i];
      if (el) el.style.transform = transformFor(positions[i]);
    }
  }, []);

  /* Track the OS motion preference live. */
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduceMotion(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // Setup physics
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const { width } = containerSize;
    const height = layout.height;
    const { pillW, pillH } = layout;

    const Engine = Matter.Engine;
    const World = Matter.World;
    const Bodies = Matter.Bodies;
    const engine = Engine.create();
    engine.world.gravity.y = 0; // Disable vertical gravity
    engine.world.gravity.x = 0; // Disable horizontal gravity
    engineRef.current = engine;
    // Create boundaries
    const boundaries = [
      Bodies.rectangle(width / 2, -20, width, 40, { isStatic: true }), // top
      Bodies.rectangle(width / 2, height + 20, width, 40, { isStatic: true }), // bottom
      Bodies.rectangle(-20, height / 2, 40, height, { isStatic: true }), // left
      Bodies.rectangle(width + 20, height / 2, 40, height, { isStatic: true }) // right
    ];
    World.add(engine.world, boundaries);
    // Create pills
    const initial = getInitialPositions(width, layout);
    const bodies = techStack.map((_, i) =>
      Bodies.rectangle(initial[i].x + pillW / 2, initial[i].y + pillH / 2, pillW, pillH, {
        restitution: 0.7,
        friction: 0.1,
        frictionAir: 0.08,
        label: String(i)
      })
    );
    bodiesRef.current = bodies;
    World.add(engine.world, bodies);
    applyPositions(initial);

    // Animation loop
    let running = false;
    const update = () => {
      Engine.update(engine, 1000 / 60);
      for (let i = 0; i < bodies.length; i += 1) {
        const el = pillRefs.current[i];
        if (!el) continue;
        const body = bodies[i];
        el.style.transform = transformFor({
          x: body.position.x - pillW / 2,
          y: body.position.y - pillH / 2
        });
      }
      rafRef.current = requestAnimationFrame(update);
    };
    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      rafRef.current = requestAnimationFrame(update);
    };
    const stop = () => {
      running = false;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };

    // Only simulate while the section is on screen.
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) start();
        else stop();
      },
      { rootMargin: '128px' }
    );
    observer.observe(container);

    return () => {
      observer.disconnect();
      stop();
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
    // `applyPositions` is a stable useCallback with no deps; listing it would
    // only add noise. Everything else the effect reads is already declared.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerSize.width, layout, reduceMotion]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        setContainerSize({ width, height: getLayout(width).height });
      }
    };

    handleResize(); // Initial size
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Drag logic
  const handlePointerDown = useCallback((i: number) => {
    setDraggedIndex(i);
  }, []);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (draggedIndex !== null && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const { pillW, pillH, height } = layout;
      // Clamp to the boundary bodies so a pill cannot be flung out of the well
      // (matters when the simulation is paused for prefers-reduced-motion).
      const x = Math.min(Math.max(e.clientX - rect.left, pillW / 2), rect.width - pillW / 2);
      const y = Math.min(Math.max(e.clientY - rect.top, pillH / 2), height - pillH / 2);
      const body = bodiesRef.current[draggedIndex];
      if (!body) return;
      Matter.Body.setPosition(body, { x, y });
      Matter.Body.setVelocity(body, { x: 0, y: 0 });
      const el = pillRefs.current[draggedIndex];
      if (el) el.style.transform = transformFor({ x: x - pillW / 2, y: y - pillH / 2 });
    }
  };

  const handlePointerUp = () => {
    setDraggedIndex(null);
  };

  const handleReset = useCallback(() => {
    const positions = getInitialPositions(containerSize.width, layout);
    bodiesRef.current.forEach((body, i) => {
      Matter.Body.setPosition(body, {
        x: positions[i].x + layout.pillW / 2,
        y: positions[i].y + layout.pillH / 2
      });
      Matter.Body.setVelocity(body, { x: 0, y: 0 });
      Matter.Body.setAngle(body, 0);
      Matter.Body.setAngularVelocity(body, 0);
    });
    applyPositions(positions);
  }, [applyPositions, containerSize.width, layout]);

  return (
    <section id="tech" className="border-b border-line px-6 py-10 md:px-10 md:py-14">
      <div className="mx-auto w-full max-w-5xl">
        <header className="mb-6 md:mb-8">
          <p className="text-2xs font-medium uppercase tracking-wide text-ink-faint">
            {techHeading}
          </p>
          <h2 className="mt-1.5 text-xl font-semibold text-ink md:text-2xl">{TECH_TITLE}</h2>
          <p className="mt-2 max-w-prose text-base text-ink-muted">{TECH_DESCRIPTION}</p>
        </header>

        <div className="overflow-hidden rounded-md border border-line bg-inset">
          {/* toolbar */}
          <div className="flex min-h-12 items-center justify-between gap-3 border-b border-line bg-elevated px-2 md:h-9 md:min-h-0">
            <span className="text-2xs normal-case tracking-normal text-ink-faint">
              Drag to rearrange
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink md:h-7"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              Reset layout
            </button>
          </div>

          {/* physics well — no touch-action here, so the page still scrolls
              from the empty areas of the canvas on mobile. */}
          <div
            ref={containerRef}
            role="list"
            aria-label="Technologies I use"
            className="relative w-full overflow-hidden"
            style={{ height: layout.height }}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            {techStack.map((tech, i) => (
              <TechPill
                key={tech.name}
                index={i}
                name={tech.name}
                category={tech.category}
                badge={tech.badge}
                width={layout.pillW}
                height={layout.pillH}
                initialTransform={transformFor(initialPositions[i])}
                isDragged={draggedIndex === i}
                onGrab={handlePointerDown}
                registerRef={registerRef}
              />
            ))}
          </div>
        </div>

        {/* Category legend */}
        <ul className="mt-4 flex flex-wrap gap-2">
          {techCategories.map(category => (
            <li
              key={category.id}
              className="inline-flex items-center gap-1.5 rounded border border-line bg-elevated px-2 py-0.5 text-2xs font-medium uppercase tracking-wide text-ink"
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 ${CATEGORY_DOT[category.id]}`}
                aria-hidden="true"
              />
              {category.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TechStack;
