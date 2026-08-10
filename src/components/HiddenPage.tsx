import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';

import { hiddenPage } from '../data/site';

interface HiddenPageProps {
  onClose: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * The easter-egg reward, opened once all three hidden markers have been
 * clicked. A native modal sheet over a dimmed backdrop.
 *
 * Dialog contract: role="dialog" + aria-modal, labelled by its header bar,
 * Escape closes, backdrop click closes, focus moves to the close button on
 * mount, Tab is trapped inside the sheet, and focus returns to whatever opened
 * it on unmount.
 *
 * The three emoji below are the only emoji in the codebase; they are the
 * mechanic itself, not decoration, which is why they survive here.
 */
const HiddenPage: React.FC<HiddenPageProps> = ({ onClose }) => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  // Parent passes an inline arrow; the ref keeps the listener effect stable so
  // the keydown handler is bound once rather than on every render.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Move focus in on mount, hand it back to the trigger on unmount.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => previouslyFocused?.focus?.();
  }, []);

  // Escape to close, Tab cycled within the sheet.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;

      const sheet = sheetRef.current;
      if (!sheet) return;

      const focusable = Array.from(sheet.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const inside = sheet.contains(active);

      if (event.shiftKey && (!inside || active === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!inside || active === last)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const offset = reduceMotion ? 0 : 6;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hidden-panel-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      // Backdrop click closes. currentTarget guard means a click that merely
      // started inside the sheet never closes it.
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={sheetRef}
        className="flex max-h-[85dvh] w-full max-w-lg flex-col overflow-hidden rounded-lg border border-line bg-panel shadow-modal"
        initial={{ opacity: 0, y: offset }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduceMotion ? 0 : 4 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        <header className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-line bg-titlebar px-3 md:h-10">
          <h2 id="hidden-panel-title" className="truncate text-sm font-medium text-ink">
            Hidden panel
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close hidden panel"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink md:min-h-0 md:min-w-0 md:h-7 md:w-7"
          >
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
          <h3 className="text-lg font-semibold text-ink">{hiddenPage.heading}</h3>

          <div className="mt-2 space-y-3">
            {hiddenPage.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-prose text-base text-ink-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <figure className="mt-5 rounded-md border border-line bg-inset p-4">
            <figcaption className="text-2xs font-medium uppercase tracking-wide text-ink-faint">
              {hiddenPage.quoteHeading}
            </figcaption>
            <blockquote className="mt-2 text-base italic text-ink">
              {hiddenPage.quote}
            </blockquote>
            <p className="mt-2 text-xs text-ink-muted">— {hiddenPage.attribution}</p>
          </figure>

          <ul className="mt-5 grid gap-2 sm:grid-cols-3">
            {hiddenPage.badges.map((badge) => (
              <li
                key={badge.label}
                className="flex items-center gap-2.5 rounded-md border border-line bg-elevated p-2.5 sm:flex-col sm:gap-2 sm:py-3 sm:text-center"
              >
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-line bg-inset text-base"
                >
                  {badge.emoji}
                </span>
                <span className="text-sm text-ink">{badge.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <footer className="flex shrink-0 items-center justify-end gap-2 border-t border-line bg-elevated px-3 py-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-accent-solid px-3 text-sm font-medium text-white transition-colors duration-120 hover:bg-accent-solid-hover md:h-8"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            {hiddenPage.closeLabel}
          </button>
        </footer>
      </motion.div>
    </motion.div>
  );
};

export default HiddenPage;
