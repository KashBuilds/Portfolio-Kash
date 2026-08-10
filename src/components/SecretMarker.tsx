import { memo } from 'react';
import type { SecretEmoji } from '../types';

/**
 * One of the three hidden markers in the emoji hunt.
 *
 * The mechanic is literally "find and click these three emoji", so these are
 * the only emoji permitted in the codebase — they are the interaction, not
 * decoration. One marker lives in each of Overview (🤖), About (☕) and
 * Contact (🚀); clicking all three opens the hidden panel.
 *
 * Rendered as a real button with an accessible name so it is reachable by
 * keyboard and announced, but visually it is just a small inline glyph that
 * only reveals itself on hover — findable, not advertised.
 */
export interface SecretMarkerProps {
  emoji: SecretEmoji;
  /** Omitted when the hunt is not wired up (e.g. a section rendered standalone). */
  onFind?: (emoji: SecretEmoji) => void;
  /** Dims the marker once it has been collected. */
  found?: boolean;
}

const SecretMarker = memo(function SecretMarker({ emoji, onFind, found = false }: SecretMarkerProps) {
  if (!onFind) return null;

  return (
    <button
      type="button"
      onClick={() => onFind(emoji)}
      aria-label={found ? 'Hidden marker, already found' : 'Hidden marker'}
      aria-pressed={found}
      /* Faint until hovered or focused. At full opacity it reads as a stray
         emoji dropped into the prose rather than something hidden on purpose,
         which is the opposite of the effect a hunt wants. */
      className={`ml-0.5 inline-flex h-5 w-5 items-center justify-center rounded-sm align-baseline text-xs leading-none transition-opacity duration-150 hover:bg-hover hover:opacity-100 focus-visible:opacity-100 ${
        found ? 'opacity-40' : 'opacity-20'
      }`}
    >
      <span aria-hidden="true">{emoji}</span>
    </button>
  );
});

export default SecretMarker;
