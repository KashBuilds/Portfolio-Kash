# DESIGN.md — Native App Chrome

The binding design contract for this portfolio. Every agent restyling a component reads this
first and uses the literal class strings below. Do not invent new colours, radii, shadows or
type sizes. If something you need is missing here, use the nearest listed recipe.

**Direction:** a well-made desktop application. Window chrome, panes, sidebars, toolbars,
inspector rows, tight system typography, hairline borders, native cursors.
**Not** a terminal. **Not** a landing page. **Not** brutalist.

Owner: Kashif "Kash" Hussain. Stack: Vite + React 18 + TS + **Tailwind v3.4 (JS config)** +
framer-motion + lucide-react + matter-js + react-router-dom 6 + @emailjs/browser.

---

## 0. Non-negotiables

### Banned — violating any of these fails the job

- Multi-stop gradients as fill or as text. No `bg-gradient-to-*`, no `bg-clip-text` headings.
- purple / violet / fuchsia / pink / cyan as accent or brand, in any shade.
- Neon glows, coloured `box-shadow` halos, `drop-shadow` glows, `text-shadow` glows.
- Glassmorphism as a general card treatment (`backdrop-blur` + `bg-white/5` + `border-white/10`).
- Emoji as decoration. The **only** emoji allowed in the whole codebase are 🤖 ☕ 🚀 and only
  inside the secret easter-egg hunt, because the mechanic is literally "click these three emoji".
  Everywhere else: `lucide-react` icons.
- Big `rounded-full` gradient pills, `rounded-2xl` floaty cards, `hover:scale-105`,
  `hover:rotate-*`, `hover:-translate-y-2`.
- Randomly-positioned floating particles, `animate-bounce` / `animate-pulse` decoration.
- Filler copy: "Digital Experiments", "Build Fast. Learn Loud.", "Let's Connect",
  "cutting-edge", "bring your ideas to life", "something amazing". Write plain, specific English.
- A rainbow of section heading colours. **All** headings are `text-ink`. There are no coloured
  `<h2>`s anywhere.
- `cursor: none` and the custom mix-blend dot cursor. Both are removed. Use real CSS cursors.

### Enforced by the build

`tailwind.config.js` **replaces** (does not extend) `colors`, `fontSize`, `borderRadius`,
`boxShadow`, `keyframes` and `animation`. That means the banned language does not compile:

| You type | What happens |
| --- | --- |
| `text-purple-500`, `bg-cyan-400`, `border-gray-700` | class does not exist, no CSS emitted |
| `rounded-2xl`, `rounded-3xl` | class does not exist |
| `text-5xl` … `text-9xl` | class does not exist (32px is the ceiling) |
| `animate-bounce`, `animate-pulse`, `animate-ping` | class does not exist |
| `shadow-lg`, `shadow-xl`, `shadow-2xl`, `shadow-inner` | class does not exist |

Available colours are **only**: `transparent current inherit white black` plus the semantic
tokens in §2. Never hand-roll a hex value in a component.

---

## 1. Theme mechanics

- Themes are **light** and **dark**. Both are fully designed. Neither is an afterthought.
- Applied as `<html data-theme="light">` / `<html data-theme="dark">`.
- Default: OS preference via `matchMedia('(prefers-color-scheme: dark)')`.
- User choice persists to `localStorage` under **`kash-theme`** with the value `"light"` or
  `"dark"`. No stored value = keep following the OS (and keep following it live via the
  `matchMedia` change listener).
- `index.html` already runs a pre-paint bootstrap script that sets `data-theme` before React
  mounts, so there is no flash. **App.tsx must use the same attribute and the same key**, and
  must not fight it on mount.
- The existing `isDarkMode` state becomes real and is toggled from the window chrome
  (§7 title bar, right side, `Sun` / `Moon` lucide icon).
- Because every token is a CSS variable, **one class is correct in both themes**.
  You almost never need a `dark:` variant. `dark:` is wired to `[data-theme="dark"]` if you do.

---

## 2. Colour tokens

Declared in `src/index.css` as space-separated RGB channels, surfaced to Tailwind as
`rgb(var(--x) / <alpha-value>)`, so opacity modifiers work: `border-line/60`, `bg-accent/12`.

### Surfaces

| Token | Light | Dark | Classes | Use |
| --- | --- | --- | --- | --- |
| `app` | `#EFEFF2` | `#0E0E10` | `bg-app` | The window backdrop. Owned by the shell only. |
| `panel` | `#FFFFFF` | `#151517` | `bg-panel` | Panes, cards, sidebar, modals, popovers. |
| `elevated` | `#F7F7F9` | `#1C1C1F` | `bg-elevated` | Toolbars, badges, inputs-on-panel, code blocks. |
| `inset` | `#E8E8EC` | `#0A0A0B` | `bg-inset` | Recessed wells: media frames, scroll troughs, thumbnails. |
| `titlebar` | `#E4E4E8` | `#1A1A1D` | `bg-titlebar` | Title bar and status bar only. |
| `hover` | `#F0F0F3` | `#232327` | `hover:bg-hover` | The single hover fill for rows, nav items, ghost buttons. |

> `app` background is set once by the shell on the window root. **Sections never set a
> background.** `bg-panel` is what a "card" is.

### Lines

| Token | Light | Dark | Classes | Use |
| --- | --- | --- | --- | --- |
| `line` | `#D8D8DC` | `#2A2A2E` | `border-line` | Every hairline: panel borders, dividers, section rules. |
| `line-strong` | `#C0C0C6` | `#3A3A40` | `border-line-strong` | Emphasised separators, scrollbar thumb, resize handles. |
| `field` | `#828288` | `#6A6A70` | `border-field` | **Form control boundaries only** (input, textarea, select, checkbox). Meets 3:1 — `line` does not. |

### Text

| Token | Light | Dark | Classes | Use |
| --- | --- | --- | --- | --- |
| `ink` | `#1D1D1F` | `#E8E8EA` | `text-ink` | Headings, body, primary labels, values. |
| `ink-muted` | `#54545A` | `#9A9AA0` | `text-ink-muted` | Secondary prose, descriptions, meta, placeholders. |
| `ink-faint` | `#646469` | `#8A8A90` | `text-ink-faint` | 11px uppercase labels, eyebrows, inspector keys, status bar. |

### Accent — one accent, system blue

| Token | Light | Dark | Classes | Use |
| --- | --- | --- | --- | --- |
| `accent` | `#007AFF` | `#0A84FF` | `border-accent` `ring-accent` `text-accent` (icons) `bg-accent/12` | Focus rings, active borders, icons, dots, tint fills. |
| `accent-hover` | `#0066D6` | `#409CFF` | `hover:border-accent-hover` | Hover of the above. |
| `accent-solid` | `#0062CC` | `#0A6ADB` | `bg-accent-solid` | Fill behind **white** text. Primary buttons only. |
| `accent-solid-hover` | `#0052AD` | `#1571E2` | `hover:bg-accent-solid-hover` | Hover of the above. |
| `link` | `#0A5FC7` | `#409CFF` | `text-link` | Accent-coloured **text**: links, active nav labels. |
| `link-hover` | `#0B54B5` | `#5AAAFF` | `hover:text-link-hover` | Hover of the above. |

> Why three blues: `accent` at 13px text fails 4.5:1 in light, and white at 13px on `accent`
> fails 4.5:1 in dark. `link` is the readable-text blue; `accent-solid` is the safe-fill blue.
> **Rule: `bg-accent-solid` always pairs with `text-white`. Accent text is always `text-link`.**

### Status

| Token | Light | Dark | Classes | Meaning |
| --- | --- | --- | --- | --- |
| `ok` | `#1E7A34` | `#30D158` | `bg-ok` `text-ok` | Live / success / online |
| `warn` | `#B25000` | `#FF9F0A` | `bg-warn` `text-warn` | Ongoing / in progress / caution |
| `danger` | `#D70015` | `#FF453A` | `bg-danger` `text-danger` | Error / destructive |
| `neutral` | `#8E8E93` | `#8E8E93` | `bg-neutral` | Archived / inactive / idle |

Status colour lives in the **dot or the icon**. The adjacent **label is `text-ink`**, never the
status colour. Exceptions: inline form validation text may use `text-danger` on `bg-panel`;
`text-ok` / `text-warn` are legal on `bg-panel` / `bg-elevated`. `neutral` is **never text** —
use `text-ink-muted`.
Never put `text-danger` on a `bg-danger/12` tint (4.32:1, fails). Error banners use
`bg-panel border border-line border-l-2 border-l-danger` with `text-ink` body.

### Shadows (neutral only, no colour)

| Class | Use |
| --- | --- |
| `shadow-sm` | Raised toolbar edge, sticky header |
| `shadow-popover` | Dropdown, tooltip, menu |
| `shadow-window` | The app window shell |
| `shadow-modal` | Dialogs, lightbox, video modal |

Plus `.surface-hairline` (in `index.css`) for the 1px inner-top highlight native raised
surfaces use. Optional; good on the title bar and toolbars.

Scrims: `bg-black/40`.

### z-index scale

`z-10` sticky chrome · `z-20` mobile drawer · `z-30` scrim/backdrop · `z-40` modal/dialog ·
`z-50` tooltip/toast/lightbox. Never `z-[9999]`.

---

## 3. Contrast verification

Checked with the WCAG 2.1 relative-luminance formula against every surface a token can land on
(`app`, `panel`, `elevated`, `inset`, `titlebar`, `hover`). Hard floors: **4.5:1 text**,
**3:1 UI boundaries and state indicators**.

| Pairing | Light | Dark |
| --- | --- | --- |
| `ink` on any surface | 13.3 – 16.8 | 12.8 – 16.2 |
| `ink-muted` on any surface | 5.9 – 7.4 | 5.6 – 7.1 |
| `ink-faint` on any surface | 4.6 – 5.4 | 4.6 – 5.6 |
| `link` on `app`/`panel`/`elevated`/`hover` | 5.3 – 6.0 | 5.5 – 6.8 |
| `link` on `bg-accent/12` (active nav) | 4.6 – 5.2 | 5.7 – 6.1 |
| `white` on `accent-solid` | 5.8 | 5.1 |
| `white` on `accent-solid-hover` | 7.5 | 4.7 |
| `accent` focus ring vs surface | 3.2 – 4.0 | 4.7 – 5.3 |
| `field` border vs surface | 3.3 – 3.8 | 3.2 – 3.6 |
| status dots vs `elevated` | 3.1 – 5.1 | 4.7 – 8.4 |
| `text-danger` on `panel` | 5.4 | 5.4 |

### Deviations from the brief's literal values, and why

Five values in the brief failed the 4.5:1 / 3:1 floors. Adjusted, minimally, keeping the same
neutral character:

1. **`ink-faint` light `#96969B` → `#646469`.** Original scored 2.3–2.9:1. It is used for 11px
   eyebrow and inspector-key text, which is real text and must clear 4.5:1.
2. **`ink-muted` light `#6E6E73` → `#54545A`.** Original scored 4.0:1 on `titlebar` and 4.15:1
   on `inset`. Also needed to darken to keep a visible step below the new `ink-faint`.
3. **`ink-faint` dark `#6A6A70` → `#8A8A90`.** Original scored 3.2:1.
4. **`ok` light `#248A3D` → `#1E7A34`.** Original scored 4.40:1 on `panel`, 3.83:1 on `app`.
5. **`neutral` is dot-only, never text.** `#8E8E93` is 2.8–3.3:1 in light; it clears the 3:1
   non-text floor on `panel`/`elevated` (which is where dots live) but cannot be text.

Additions to the token list, all for accessibility, all documented above:
`field` (3:1 control boundaries — `line` at 1.3:1 cannot be the sole affordance of an input),
`link` / `link-hover` (readable accent text), `accent-solid` / `accent-solid-hover`
(fill that clears 4.5:1 under white 13px text), `hover` (one hover fill that works over
`panel` and `elevated` in both themes).

`line` and `line-strong` keep the brief's values. They are decorative separators between
surfaces that already differ, which WCAG 1.4.11 exempts. They are never the only indicator
of an interactive control — that is what `field`, the `hover` fill and the focus ring are for.

### Accepted deviation, non-colour

Body prose is **15px**, per the brief. The accessibility guidance prefers ≥16px body text on
mobile. Mitigated by: 24px line-height (1.6), a `max-w-prose` (68ch) measure, and the fact that
the viewport meta allows user zoom. Do **not** add `user-scalable=no`. Lead paragraphs may use
`text-lg` (17px).

---

## 4. Typography

System UI font. The Google Fonts `<link>` and the CSS `@import` are **deleted** — no
render-blocking font request, and native chrome should use the native face.

```
sans: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, ui-sans-serif, sans-serif
mono: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace
```

| Class | Size / line-height / tracking | Use |
| --- | --- | --- |
| `text-2xs` | 11 / 14 / +0.06em | Uppercase eyebrows, inspector keys, status bar, badges. Always pair with `uppercase` and `font-medium`. |
| `text-xs` | 12 / 16 | Dense metadata, tooltip body, footnotes. |
| `text-sm` | 13 / 18 / −0.003em | **The chrome default.** Buttons, nav, inputs, table cells, list rows. |
| `text-base` | 15 / 24 | Body prose. The default on `<body>`. |
| `text-lg` | 17 / 24 / −0.006em | Lead paragraph, card title, modal title. |
| `text-xl` | 20 / 26 / −0.011em | Section title (compact / mobile). |
| `text-2xl` | 24 / 30 / −0.014em | Section title (desktop). |
| `text-3xl` | 28 / 34 / −0.018em | Page title, project detail title. |
| `text-4xl` | 32 / 38 / −0.021em | Hero name. **The largest type on the site.** Nothing exceeds this. |

Weights: `font-normal` body · `font-medium` UI labels, nav, buttons · `font-semibold` headings
and emphasis. Never `font-bold` above `text-lg`, never `font-black`.

`font-mono` is for **data**, not atmosphere: inspector keys, versions, dates, file paths,
short IDs, code. Not for headings, not for paragraphs.

---

## 5. Spacing, radius, borders

**Spacing** — 4px grid. Use `1 1.5 2 3 4 5 6 8 10 12 14` only. Standard rhythm:
icon↔label `gap-2`, controls in a row `gap-2`, list rows `gap-3`, panel padding `p-4`,
section inner block spacing `space-y-6`, sub-block `space-y-3`.

**Radius** — 4 / 6 / 8 px only. The window shell may use 10px.

| Class | px | Use |
| --- | --- | --- |
| `rounded-sm` / `rounded` | 4 | Badges, tags, inputs, small buttons, status pills, key rows |
| `rounded-md` | 6 | **Panels, cards, buttons, nav items.** The default. |
| `rounded-lg` | 8 | Modals, popovers, media frames, lightbox |
| `rounded-xl` | 10 | The window shell only |
| `rounded-full` | — | **Only** status dots and the traffic-light buttons |

**Borders** — always 1px, always `border-line`, except: form controls use `border-field`,
emphasised separators use `border-line-strong`, active/selected controls use `border-accent`.
No 2px borders except a deliberate `border-l-2` accent rail on an active item or a callout.

---

## 6. Motion

Restrained and native. framer-motion stays; the physics of the tech pills stay 100% intact.

- **Duration:** 120–220ms. `duration-120` (hover/colour), `duration-180` (default),
  `duration-220` (panel/modal enter). Nothing longer for UI.
- **Easing:** `ease-out`. In framer-motion: `ease: [0.16, 1, 0.3, 1]` or `'easeOut'`.
- **Allowed properties:** `opacity`, `transform: translate` (4–10px max), `background-color`,
  `border-color`, `color`, `outline`.
- **Forbidden:** spring/bounce (`type: 'spring'` with bounce), `rotate`, any `scale` above
  `1.0`, `hover:-translate-y-*` lifts, staggered cascades longer than 300ms total,
  infinite decorative loops.
- Enter recipe: `initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.18, ease: 'easeOut' }}`.
- Exit recipe: `exit={{ opacity: 0 }} transition={{ duration: 0.12 }}`.
- Hover recipe (CSS, not framer): `transition-colors duration-120`.
- `prefers-reduced-motion: reduce` is honoured globally in `index.css`. Anything driven by
  JS timing (typewriter, boot loader, scroll effects) must **also** check
  `window.matchMedia('(prefers-reduced-motion: reduce)').matches` and skip to the end state.
- `animate-spin` is the only keyframe animation in the build. Use it for the contact-form
  sending spinner. Skeletons are static `bg-elevated`, no shimmer.

---

## 7. Layout contract

This is the part six section agents and the shell agent must agree on exactly.

### The window

```
┌──────────────────────────────────────────────────────────┐
│ ● ● ●   Kashif Hussain — Portfolio           ☾  ♪        │  h-10  bg-titlebar
├────────────┬─────────────────────────────────────────────┤
│ ▸ Overview │                                             │
│ ▾ Projects │   scrollable content region                 │
│   Intent   │   (sections stack here)                     │  w-56 sidebar
│ ▸ About    │                                             │
├────────────┴─────────────────────────────────────────────┤
│ ● Live   ·   3 projects   ·   2/3 found                  │  h-6   bg-titlebar
└──────────────────────────────────────────────────────────┘
```

Shell skeleton (owned by the shell agent — sections must not re-declare any of it):

```tsx
<div className="flex h-[100dvh] flex-col overflow-hidden bg-app text-ink">
  {/* title bar */}
  <header className="z-10 flex h-10 shrink-0 items-center gap-3 border-b border-line bg-titlebar px-3">…</header>

  <div className="flex min-h-0 flex-1">
    {/* sidebar: desktop */}
    <aside className="hidden w-56 shrink-0 flex-col overflow-y-auto border-r border-line bg-panel py-2 md:flex">…</aside>

    {/* content region — the scroll container */}
    <main className="min-w-0 flex-1 overflow-y-auto scroll-smooth scroll-pt-4">…</main>
  </div>

  {/* status bar */}
  <footer className="z-10 flex h-6 shrink-0 items-center gap-3 border-t border-line bg-titlebar px-3 text-2xs text-ink-faint">…</footer>
</div>
```

- Title bar `h-10` (40px). Status bar `h-6` (24px). Sidebar `w-56` (224px), `hidden md:flex`.
- The **content region is the scroll container**, not `window`. Smooth scroll-to-section must
  scroll that element (`element.scrollIntoView({ behavior: 'smooth', block: 'start' })` works
  and respects `scroll-pt-4`).
- Below `md` the sidebar becomes a slide-over drawer: a `z-30 bg-black/40` scrim plus a
  `z-20 w-72 max-w-[85vw] bg-panel border-r border-line` panel animating
  `x: -16 → 0` with `opacity`, 180ms ease-out. Opened by a `Menu` icon button in the title bar
  (min 44×44 touch target), closed by scrim click, `Escape`, and by picking a nav item.

### Sections — the exact wrapper, no variations

```tsx
<section id="home" className="border-b border-line px-6 py-10 md:px-10 md:py-14">
  <div className="mx-auto w-full max-w-5xl">
    …
  </div>
</section>
```

- Anchors preserved exactly: `#home` `#projects` `#about` `#tech` `#contact`.
- Sections **never** set a background, **never** set `min-h-screen`, **never** set their own
  max-width other than `max-w-5xl`. The shell owns the background and the scrolling.
- Prose inside a section is capped with `max-w-prose` (68ch).

### Section header — every section uses this, no exceptions

```tsx
<header className="mb-6 md:mb-8">
  <p className="text-2xs font-medium uppercase tracking-wide text-ink-faint">Projects</p>
  <h2 className="mt-1.5 text-xl font-semibold text-ink md:text-2xl">Selected work</h2>
  <p className="mt-2 max-w-prose text-base text-ink-muted">
    Three things I built and shipped, and what each one taught me.
  </p>
</header>
```

Eyebrow is `text-2xs uppercase text-ink-faint`. Title is `text-xl md:text-2xl font-semibold
text-ink`. Description is optional, `text-ink-muted`. **No coloured headings anywhere.**

### Routes and preserved behaviour

`/` and `/project/:projectId` stay. All of these keep working exactly as they do now — restyle
only, never rewire:

1. Cross-route scroll restore via `navigate('/', { state: { scrollTo: '#about' } })` and the
   `location.state` handling in `App.tsx` / `ProjectsSection.tsx`.
2. The inline **clarity** link in About → `/project/clarity` with `state: { fromAbout: true }`,
   and `ProjectDetail`'s back button honouring `fromAbout`.
3. The 🤖 ☕ 🚀 hunt → all three opens `HiddenPage`, with the N/3 progress indicator.
4. Background music `/portfolio-track.mp3`, muted by default, volume `0.04`, toggle button; and
   `ProjectDetail` muting it when the hero video opens and restoring it on close.
5. matter-js physics pills — draggable, colliding, contained. Physics untouched, pills restyled.
6. `ProjectDetail` image lightbox with click-to-zoom, video modal, screenshot gallery.
7. EmailJS contact form with idle / sending / success / error button states and the env vars
   `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
8. The boot loader on first paint.

---

## 8. Component recipes

Copy these strings. They are the components.

### Panel

```tsx
<div className="rounded-md border border-line bg-panel">
  <div className="border-b border-line px-4 py-2.5">
    <h3 className="text-sm font-medium text-ink">Panel title</h3>
  </div>
  <div className="p-4">…</div>
</div>
```

Bare panel: `rounded-md border border-line bg-panel p-4`.
Interactive panel (a card that is a link): add
`transition-colors duration-120 hover:border-line-strong hover:bg-hover cursor-pointer`.
Never a shadow on a section-level card. Never a hover lift.

### Toolbar

```tsx
<div className="flex h-9 items-center gap-1 border-b border-line bg-elevated px-2">
  <button className="…icon button…" aria-label="Previous"><ChevronLeft className="h-4 w-4" /></button>
  <span className="mx-1 h-4 w-px bg-line" aria-hidden="true" />
  <span className="text-2xs uppercase tracking-wide text-ink-faint">Gallery</span>
</div>
```

### Sidebar nav item

```tsx
// default
className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-sm text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink"
// active
className="flex w-full items-center gap-2 rounded-md bg-accent/12 px-2.5 py-1.5 text-sm font-medium text-link"
```

- Icon `h-4 w-4 shrink-0`, `text-ink-faint` when default, `text-accent` when active.
- Group label above a set of items: `px-2.5 pb-1 pt-3 text-2xs font-medium uppercase tracking-wide text-ink-faint`.
- Nested child item (a project under "Projects"): add `pl-7`.
- Disclosure arrow: lucide `ChevronRight` `h-3.5 w-3.5`, rotated with
  `transition-transform duration-120` + `rotate-90` when open. (Rotating a disclosure triangle
  is native chrome, not decoration — this is the one permitted rotate.)
- Sidebar container padding: `px-2`. Item list: `space-y-0.5`.
- On mobile the drawer's items get `py-2.5` so the row clears 44px.

### Buttons

All buttons: `text-sm font-medium`, `h-8` desktop (`h-9` inside forms), `px-3`, `rounded-md`,
`inline-flex items-center justify-center gap-1.5`, `transition-colors duration-120`,
`disabled:opacity-50 disabled:cursor-not-allowed`, `focus-visible` ring is global.
Icon-only buttons are `h-8 w-8 p-0` **plus** `aria-label`. Any button that is a primary touch
target on mobile gets `min-h-11 min-w-11` (44px).

```tsx
// primary
className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md bg-accent-solid px-3 text-sm font-medium text-white transition-colors duration-120 hover:bg-accent-solid-hover disabled:opacity-50 disabled:cursor-not-allowed"

// secondary
className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-line bg-elevated px-3 text-sm font-medium text-ink transition-colors duration-120 hover:bg-hover hover:border-line-strong disabled:opacity-50 disabled:cursor-not-allowed"

// ghost
className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink disabled:opacity-50 disabled:cursor-not-allowed"

// danger
className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-danger/40 bg-panel px-3 text-sm font-medium text-danger transition-colors duration-120 hover:bg-danger hover:text-white hover:border-danger disabled:opacity-50 disabled:cursor-not-allowed"
```

Button icons: `h-4 w-4`. Loading: `<Loader2 className="h-4 w-4 animate-spin" />`, button
`disabled`, label swaps to "Sending…".

### Inline link

```tsx
className="text-link underline decoration-line-strong underline-offset-2 transition-colors duration-120 hover:text-link-hover hover:decoration-current"
```

This is what the **clarity** link in About uses. No glow, no animation.

### Input, textarea, label

```tsx
<label htmlFor="email" className="mb-1.5 block text-2xs font-medium uppercase tracking-wide text-ink-faint">
  Email
</label>
<input
  id="email"
  className="h-9 w-full rounded-md border border-field bg-panel px-3 text-sm text-ink placeholder:text-ink-muted transition-colors duration-120 hover:border-line-strong focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-0 disabled:opacity-50"
/>
<textarea
  className="min-h-28 w-full resize-y rounded-md border border-field bg-panel px-3 py-2 text-sm leading-6 text-ink placeholder:text-ink-muted transition-colors duration-120 hover:border-line-strong focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent"
/>
```

- Every input has a real `<label htmlFor>`. No placeholder-as-label.
- Field height `h-9` (36px) on desktop, `h-11` (44px) below `md`.
- Error state: `border-danger` + a message below,
  `mt-1.5 text-xs text-danger` with `role="alert"`, plus an icon so colour is not the only cue.
- Help text: `mt-1.5 text-xs text-ink-muted`.

### Badge / tag

Square-ish. Not a pill, not a gradient.

```tsx
<span className="inline-flex items-center gap-1 rounded border border-line bg-elevated px-1.5 py-0.5 text-2xs font-medium uppercase tracking-wide text-ink-muted">
  React
</span>
```

Accent variant (use sparingly, e.g. "Featured"):
`rounded border border-accent/35 bg-accent/12 px-1.5 py-0.5 text-2xs font-medium uppercase tracking-wide text-link`.

### Status pill with dot

```tsx
<span className="inline-flex items-center gap-1.5 rounded border border-line bg-elevated px-2 py-0.5 text-2xs font-medium uppercase tracking-wide text-ink">
  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ok" aria-hidden="true" />
  Live
</span>
```

| Status | Dot class |
| --- | --- |
| Live | `bg-ok` |
| Ongoing | `bg-warn` |
| Completed | `bg-accent` |
| Archived | `bg-neutral` |

The dot must sit on `bg-elevated` (that is what clears 3:1). The label stays `text-ink`.
Because colour alone must not carry meaning, the word is always present.

### Key/value inspector row

The signature component of this design. Label left, value right.

```tsx
<div className="flex items-start gap-4 border-b border-line py-2 last:border-b-0">
  <span className="w-24 shrink-0 font-mono text-2xs uppercase tracking-wide text-ink-faint">Stack</span>
  <span className="min-w-0 flex-1 text-sm text-ink">React, Supabase, Tailwind</span>
</div>
```

Wrap a set in `<dl>`-semantics where it is genuinely a description list (`dt` / `dd` with the
same classes). Label column `w-24` (`w-20` below `sm`). Values that are links use the inline
link recipe; values that are status use the status pill.

### Table / list row

```tsx
<div className="divide-y divide-line rounded-md border border-line bg-panel">
  <a className="flex items-center gap-3 px-4 py-2.5 text-sm text-ink transition-colors duration-120 hover:bg-hover">
    <Icon className="h-4 w-4 shrink-0 text-ink-faint" />
    <span className="min-w-0 flex-1 truncate">Row label</span>
    <span className="shrink-0 text-2xs uppercase tracking-wide text-ink-faint">Feb 2025</span>
  </a>
</div>
```

Rows below `md` use `py-3` to clear 44px. Table headers:
`px-4 py-2 text-2xs font-medium uppercase tracking-wide text-ink-faint`, on `bg-elevated`,
`border-b border-line`.

### Divider

Horizontal: `<hr className="border-0 border-t border-line" />` or `border-t border-line` on a
wrapper. Vertical (in toolbars): `<span className="h-4 w-px bg-line" aria-hidden="true" />`.
Emphasised: swap `line` → `line-strong`. Never a gradient rule.

### Tooltip

```tsx
<div role="tooltip" className="pointer-events-none z-50 rounded-md border border-line bg-panel px-2 py-1 text-xs text-ink shadow-popover">
  Toggle sound
</div>
```

Enter: `opacity 0→1`, `y 4→0`, 120ms. No arrow needed. Icon-only buttons still need
`aria-label` — the tooltip is not a substitute.

### Modal / dialog / lightbox — native sheet

```tsx
{/* scrim */}
<motion.div className="fixed inset-0 z-30 bg-black/40" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.12}} />

{/* dialog */}
<motion.div
  role="dialog" aria-modal="true" aria-labelledby="dlg-title"
  className="fixed inset-0 z-40 flex items-center justify-center p-4"
  initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, y:4}}
  transition={{duration:0.18, ease:'easeOut'}}
>
  <div className="flex max-h-[85dvh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-line bg-panel shadow-modal">
    <header className="flex h-10 shrink-0 items-center justify-between gap-3 border-b border-line bg-titlebar px-3">
      <h2 id="dlg-title" className="truncate text-sm font-medium text-ink">Screenshot 2 of 5</h2>
      <button aria-label="Close" className="inline-flex h-7 w-7 items-center justify-center rounded-md text-ink-muted transition-colors duration-120 hover:bg-hover hover:text-ink">
        <X className="h-4 w-4" />
      </button>
    </header>
    <div className="min-h-0 flex-1 overflow-auto bg-inset p-4">…</div>
    <footer className="flex h-11 shrink-0 items-center justify-end gap-2 border-t border-line bg-elevated px-3">…</footer>
  </div>
</motion.div>
```

Every dialog: a real header bar with a title and a close button, `Escape` closes, focus is
trapped and returned to the trigger, background scroll locked. The image lightbox uses
`cursor-zoom-in` / `cursor-zoom-out` on the image. The video modal mutes the music on open and
restores it on close (existing behaviour — keep).

### Traffic-light window buttons

```tsx
<div className="flex items-center gap-2 pl-1" aria-hidden="true">
  <span className="h-3 w-3 rounded-full bg-danger" />
  <span className="h-3 w-3 rounded-full bg-warn" />
  <span className="h-3 w-3 rounded-full bg-ok" />
</div>
```

Decorative only — `aria-hidden`, not focusable, no click handlers. `gap-2`, `h-3 w-3`, flush
left in the title bar with the window title centred or immediately after.

### Title bar contents

Left: traffic lights, then (below `md`) the drawer `Menu` button. Centre/left-of-centre:
`text-sm font-medium text-ink` window title — "Kashif Hussain — Portfolio", truncating.
Right: theme toggle (`Sun`/`Moon`, icon button, `aria-label="Switch to dark theme"`,
`aria-pressed`), then the music toggle (`Volume2`/`VolumeX`, `aria-label`, `aria-pressed`).
Both are `h-7 w-7 rounded-md text-ink-muted hover:bg-hover hover:text-ink` on desktop,
`min-h-11 min-w-11` below `md`.

### Status bar contents

`text-2xs text-ink-faint`, items separated by `<span className="text-line-strong">·</span>`.
Good content: a status dot + "Live", the project count, the current section, and the
easter-egg progress `N/3`. Keep it factual — it is a status bar, not a tagline.

### Tech pills (matter-js) — restyle only

The bodies, dimensions, collisions, drag constraint and container bounds are **not** to be
touched. Style the DOM node the physics engine positions:

```tsx
className="select-none rounded-md border border-line bg-elevated px-3 py-1.5 text-sm font-medium text-ink shadow-sm cursor-grab active:cursor-grabbing"
```

If the physics rely on a measured width, keep the padding values above so sizes stay stable;
if you must change padding, update the matter body dimensions to match. Container:
`relative overflow-hidden rounded-md border border-line bg-inset`, with a
`text-2xs uppercase tracking-wide text-ink-faint` hint like "Drag the pills" and a
`cursor-grab` affordance. Below `md` the drag still works — do not disable it.

### Boot loader — restyle, keep

A centred native launch panel, not a terminal:

```tsx
<div className="fixed inset-0 z-50 flex items-center justify-center bg-app">
  <div className="w-64 rounded-lg border border-line bg-panel p-5 shadow-window">
    <p className="text-sm font-medium text-ink">Kashif Hussain — Portfolio</p>
    <p className="mt-1 text-2xs uppercase tracking-wide text-ink-faint">Loading</p>
    <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-inset">
      <div className="h-full bg-accent transition-[width] duration-180 ease-out" style={{ width: `${pct}%` }} />
    </div>
  </div>
</div>
```

Under `prefers-reduced-motion: reduce`, skip straight to 100% and dismiss.

### Easter-egg emoji

The three trigger emoji 🤖 ☕ 🚀 stay as text characters, unstyled beyond size and a
`cursor-pointer`. They must remain findable but not advertised — placed inline in copy, given
`aria-hidden="true"` on the glyph with an accessible `<button>` wrapper carrying a neutral
`aria-label`. Found state: `opacity-40`. Progress lives in the status bar as `2/3`.
No emoji anywhere else, ever.

---

## 9. Icons, cursors, focus

- Icons: `lucide-react` only, `h-4 w-4` in chrome, `h-5 w-5` for a section-level accent,
  `strokeWidth={1.75}`. Colour `text-ink-faint` at rest, `text-ink` when active, `text-accent`
  only for a genuinely accented control. Import individually
  (`import { X } from 'lucide-react'`) — never a barrel re-export of your own.
- Decorative icons get `aria-hidden="true"`. Icon-only buttons get `aria-label`.
- Cursors: `cursor-pointer` on links/buttons/rows, `cursor-grab` / `active:cursor-grabbing` on
  the physics pills, `cursor-col-resize` on any pane divider, `cursor-zoom-in` /
  `cursor-zoom-out` in the lightbox, `cursor-not-allowed` on disabled. Nothing sets
  `cursor: none`.
- Focus is global in `index.css`: `:focus-visible` → 2px `accent` outline, 2px offset.
  Do not add `outline-none` without an equivalent replacement, and do not style bare `:focus`
  (it fires on mouse click).

---

## 10. Responsive

| Breakpoint | Behaviour |
| --- | --- |
| `< md` (768) | Sidebar → drawer. Section padding `px-6 py-10`. Inspector label column `w-20`. Rows `py-3`. Buttons/inputs `h-11`. Title-bar controls `min-h-11 min-w-11`. |
| `≥ md` | Sidebar visible `w-56`. Section padding `px-10 py-14`. Controls `h-8` / `h-9`. |
| `≥ lg` | Project/detail grids may go 2-up: `grid gap-4 md:grid-cols-2`. |

Test 375 / 768 / 1024 / 1440. No horizontal scroll on the page body — wide content
(code blocks, tables, galleries) scrolls inside its own `overflow-x-auto` container.
Touch targets ≥44×44 with ≥8px between adjacent ones.

---

## 11. Pre-hand-off checklist

- [ ] No `bg-gradient-*`, no `bg-clip-text`, no purple/violet/fuchsia/pink/cyan anywhere.
- [ ] No glow shadows, no `backdrop-blur` card treatment.
- [ ] No emoji outside the 🤖 ☕ 🚀 hunt.
- [ ] No `hover:scale-*`, `hover:rotate-*`, `hover:-translate-y-*` (disclosure chevron excepted).
- [ ] Every colour comes from a token class; zero hex literals in components.
- [ ] Every heading is `text-ink`; every section uses the §7 wrapper and header recipe.
- [ ] Both themes checked. Borders visible in both. Text ≥4.5:1 in both.
- [ ] Icon-only buttons have `aria-label`; inputs have `<label htmlFor>`.
- [ ] Focus visible on every interactive element via keyboard.
- [ ] Motion 120–220ms, ease-out, ≤10px offsets; `prefers-reduced-motion` honoured.
- [ ] Mobile: drawer works, 44px targets, no horizontal scroll.
- [ ] TypeScript strict-clean, no unused imports, no new `any`.
- [ ] All ten preserved behaviours in §7 still work.
