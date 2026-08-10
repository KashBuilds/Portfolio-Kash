import React, { useEffect, useRef, useState } from 'react';

import { boot, siteMeta } from '../data/site';

interface TerminalLoaderProps {
  onComplete: () => void;
}

/**
 * Application launch panel — the first paint of the site.
 *
 * Deliberately cheap: a splash that blocks first paint is a cost, not a
 * feature, so the whole thing is over in ~2s and completion is driven by a
 * single wall-clock deadline that cannot be starved. The progress bar is
 * determinate and honest about how long is left; it is not a fake spinner.
 *
 * Theming needs no JavaScript here. index.html sets <html data-theme> before
 * first paint and every colour below is a CSS-variable-backed token, so the
 * panel is already correct in both themes with no flash and no second read of
 * localStorage.
 */

/** Time the bar takes to fill. */
const BOOT_DURATION_MS = 1800;
/** Beat on "Ready" before handing over, so 100% is actually seen. */
const HOLD_MS = 200;
/** Repaint cadence for the bar. Cheap: one small state write per tick. */
const TICK_MS = 60;

/** Honest labels, keyed to the percentage they take over at. */
const STAGES: ReadonlyArray<{ from: number; label: string }> = [
  { from: 0, label: boot.status },
  { from: 40, label: 'Loading interface' },
  { from: 100, label: 'Ready' }
];

const stageLabel = (pct: number): string => {
  let label = STAGES[0].label;
  for (const stage of STAGES) {
    if (pct >= stage.from) label = stage.label;
  }
  return label;
};

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const TerminalLoader: React.FC<TerminalLoaderProps> = ({ onComplete }) => {
  const [pct, setPct] = useState(0);

  /**
   * App.tsx passes an inline arrow, so `onComplete` is a new function every
   * render. Holding it in a ref keeps the boot effect's dependency list empty —
   * otherwise the timers would be torn down and restarted on every re-render
   * and the loader could never finish.
   */
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    // Reduced motion: no animated fill, no artificial wait. Straight through.
    if (prefersReducedMotion()) {
      setPct(100);
      const immediate = window.setTimeout(() => onCompleteRef.current(), 0);
      return () => window.clearTimeout(immediate);
    }

    const start = performance.now();

    const tick = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const next = Math.min(100, Math.round((elapsed / BOOT_DURATION_MS) * 100));
      setPct(next);
      if (next >= 100) window.clearInterval(tick);
    }, TICK_MS);

    /**
     * The only path that completes the boot. It is a wall-clock deadline rather
     * than something the progress interval triggers, so a throttled background
     * tab (or any dropped tick) can delay the animation but can never leave the
     * app stuck on the splash.
     */
    const finish = window.setTimeout(
      () => onCompleteRef.current(),
      BOOT_DURATION_MS + HOLD_MS
    );

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(finish);
    };
  }, []);

  const label = stageLabel(pct);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-app p-4">
      <div className="w-full max-w-[360px] rounded-lg border border-line bg-panel p-5 shadow-window">
        <p className="text-sm font-medium text-ink">{siteMeta.windowTitle}</p>
        <p className="mt-1 font-mono text-xs text-ink-muted">{boot.command}</p>

        <div
          role="progressbar"
          aria-label="Loading portfolio"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          className="mt-4 h-0.5 w-full overflow-hidden rounded-full bg-inset"
        >
          <div
            className="h-full bg-accent transition-[width] duration-120 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>

        <p
          aria-live="polite"
          className="mt-2.5 text-2xs font-medium uppercase tracking-wide text-ink-faint"
        >
          {label}
        </p>
      </div>
    </div>
  );
};

export default TerminalLoader;
