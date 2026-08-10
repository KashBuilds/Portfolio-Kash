/** @type {import('tailwindcss').Config} */

/**
 * Native-app-chrome design system.
 *
 * Colour is driven entirely by CSS custom properties declared in src/index.css
 * on :root (light) and [data-theme="dark"]. Every token is stored as three
 * space-separated RGB channels so Tailwind's <alpha-value> works, which means a
 * single class (e.g. `bg-panel`, `border-line/60`) is correct in BOTH themes.
 *
 * theme.colors, theme.fontSize, theme.borderRadius, theme.boxShadow and
 * theme.animation are REPLACED, not extended. That is deliberate: it makes the
 * banned visual language fail to compile. There is no purple-500, no cyan-400,
 * no gray-700, no rounded-2xl, no animate-bounce in this build.
 *
 * See DESIGN.md at the repo root for the binding usage contract.
 */

const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      white: '#FFFFFF',
      black: '#000000',

      /* Surfaces */
      app: token('app'),
      panel: token('panel'),
      elevated: token('elevated'),
      inset: token('inset'),
      titlebar: token('titlebar'),
      hover: token('hover'),

      /* Hairlines and control boundaries */
      line: token('line'),
      'line-strong': token('line-strong'),
      field: token('field'),

      /* Text */
      ink: token('ink'),
      'ink-muted': token('ink-muted'),
      'ink-faint': token('ink-faint'),

      /* Accent (single accent — system blue) */
      accent: token('accent'),
      'accent-hover': token('accent-hover'),
      'accent-solid': token('accent-solid'),
      'accent-solid-hover': token('accent-solid-hover'),
      link: token('link'),
      'link-hover': token('link-hover'),

      /* Status */
      ok: token('ok'),
      warn: token('warn'),
      danger: token('danger'),
      neutral: token('neutral'),
    },

    fontFamily: {
      sans: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"SF Pro Text"',
        '"Segoe UI"',
        'Roboto',
        'ui-sans-serif',
        'sans-serif',
      ],
      mono: [
        'ui-monospace',
        '"SF Mono"',
        'SFMono-Regular',
        'Menlo',
        'Consolas',
        'monospace',
      ],
    },

    /* 11 / 12 / 13 / 15 / 17 / 20 / 24 / 28 / 32 — nothing larger exists. */
    fontSize: {
      '2xs': ['0.6875rem', { lineHeight: '0.875rem', letterSpacing: '0.06em' }],
      xs: ['0.75rem', { lineHeight: '1rem' }],
      sm: ['0.8125rem', { lineHeight: '1.125rem', letterSpacing: '-0.003em' }],
      base: ['0.9375rem', { lineHeight: '1.5rem' }],
      lg: ['1.0625rem', { lineHeight: '1.5rem', letterSpacing: '-0.006em' }],
      xl: ['1.25rem', { lineHeight: '1.625rem', letterSpacing: '-0.011em' }],
      '2xl': ['1.5rem', { lineHeight: '1.875rem', letterSpacing: '-0.014em' }],
      '3xl': ['1.75rem', { lineHeight: '2.125rem', letterSpacing: '-0.018em' }],
      '4xl': ['2rem', { lineHeight: '2.375rem', letterSpacing: '-0.021em' }],
    },

    /* 4 / 6 / 8 / 10 only. rounded-2xl and rounded-3xl do not exist. */
    borderRadius: {
      none: '0px',
      sm: '4px',
      DEFAULT: '4px',
      md: '6px',
      lg: '8px',
      xl: '10px',
      full: '9999px',
    },

    /* Neutral depth only. No coloured halos. */
    boxShadow: {
      none: 'none',
      sm: '0 1px 2px 0 var(--shadow-1)',
      popover: '0 6px 16px -6px var(--shadow-2)',
      window: '0 12px 40px -14px var(--shadow-3)',
      modal: '0 20px 56px -20px var(--shadow-3)',
    },

    keyframes: {
      spin: {
        from: { transform: 'rotate(0deg)' },
        to: { transform: 'rotate(360deg)' },
      },
    },
    animation: {
      none: 'none',
      spin: 'spin 1s linear infinite',
    },

    extend: {
      screens: {
        xs: '475px',
      },
      spacing: {
        18: '4.5rem',
        88: '22rem',
        128: '32rem',
        titlebar: '2.5rem',
        statusbar: '1.5rem',
      },
      transitionDuration: {
        120: '120ms',
        180: '180ms',
        220: '220ms',
      },
      ringColor: {
        DEFAULT: 'rgb(var(--accent) / 1)',
      },
      ringOffsetColor: {
        DEFAULT: 'rgb(var(--app) / 1)',
      },
      maxWidth: {
        prose: '68ch',
      },
      cursor: {
        'col-resize': 'col-resize',
      },
    },
  },
  plugins: [],
};
