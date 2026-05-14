# OpenSprint — Design System

OpenSprint is a **free, open-source, self-hostable project management platform** — a focused Jira alternative for developers. Licensed under **GPLv3**. The success metric is on the box: `docker compose up -d` → running in under five minutes. For now the product scope is one thing only: a kanban board. No roadmaps, no epics, no OKRs.

This repository is the design system: visual foundations, typography, color, components, two UI kits (marketing site + the app itself), and writing/voice guidance. Use it to ship anything OpenSprint-branded that looks and feels right.

---

## Product surfaces

OpenSprint has two principal surfaces. Both are covered by this system.

1. **Marketing website** — a quiet, editorial single-page landing pitch with install instructions (`docker compose up -d`), a feature tour, and lightweight documentation. Inspired by [zed.dev](https://zed.dev/). **No pricing page** — the product is GPLv3, the company doesn't sell a hosted tier.
2. **The app** — a desktop-feeling project tracker with a left sidebar, a command palette (⌘K), a **single kanban board** (this is the only view we ship), and an inline issue inspector. Inspired by the **Zed IDE**: dense, keyboard-driven, warm.

Both surfaces share the same color, type, motion, and iconography rules — the app simply uses denser layouts and more keyboard affordances.

---

## Sources & inspirations

The user gave OpenSprint a short brief and the following references. No proprietary codebase or Figma was attached:

- **Stack:** [shadcn/ui](https://ui.shadcn.com/) + [Framer Motion](https://www.framer.com/motion/)
- **Visual reference 1:** [zed.dev](https://zed.dev/) — calm, editorial marketing site with a chunky serif headline, lots of paper-tone whitespace, and minimal chrome.
- **Visual reference 2:** the **Zed editor** itself — IDE chrome, command palette, syntax accents on warm cream backgrounds. The "One Light" theme is closest to our palette.
- **Brief:** *warm, easy-on-the-eyes color palette; very straight-forward, intuitive, minimal, personal, clean.*

If a future iteration imports a real codebase or Figma, that source becomes authoritative — overwrite the relevant sections here.

---

## Index — what's in this folder

| Path | What it is |
|---|---|
| `README.md` | This file — product, voice, visual foundations, iconography. |
| `colors_and_type.css` | All design tokens as CSS variables — colors, type scale, spacing, radii, shadows, motion. The canonical source of truth. |
| `SKILL.md` | Agent-skill entrypoint so this folder can be dropped into Claude Code. |
| `fonts/` | _(empty — fonts ship from Google Fonts CDN; see Visual Foundations § Type)._ |
| `assets/` | Logos, marks, brand textures, and the small set of stock images we use. |
| `preview/` | The HTML cards that populate this project's Design System tab. Not for app use. |
| `ui_kits/web/` | Marketing-site UI kit — hero, feature blocks, footer, install CTA. Run `ui_kits/web/index.html`. |
| `ui_kits/app/` | The app UI kit — sidebar, command palette, board, issue inspector. Run `ui_kits/app/index.html`. |

---

## Content fundamentals

OpenSprint's writing voice is **direct, calm, lowercase-leaning, and developer-peer**. We never sell — we describe. We never use enterprise euphemisms ("solutions", "empower", "synergy"). We never use exclamation marks in product UI.

### Voice rules

- **Person.** We use **"you"** for the user, **"we"** sparingly for the project, and **"OpenSprint"** by name when introducing it. Never "users" in user-facing copy.
- **Tone.** Confident but understated. Like a senior engineer explaining the tool to a peer over coffee. No hype, no dramatic claims.
- **Casing.** Sentence case for everything — buttons, menu items, headings. Reserve Title Case for the wordmark "OpenSprint" itself and for proper nouns (Markdown, GitHub, Linux).
- **Punctuation.** No exclamation marks. Em-dashes are welcome. Oxford commas, always.
- **Length.** Short. A button label is one or two words. A feature blurb is one sentence. A section intro is two sentences max.
- **Tech literacy assumed.** We say `git`, `cli`, `yaml`, `docker compose up`, `localhost:3000` without explaining them. We do not patronize.
- **Emoji.** Never in product UI. Rarely in marketing copy — maybe one ✦ as a section separator. Never as icons.
- **Acronyms.** Lowercase: `cli`, `api`, `pr`, `ci`. Uppercase only inside proper product names (GitHub).

### Microcopy examples

| Context | ✅ OpenSprint | ❌ Not OpenSprint |
|---|---|---|
| Empty state | `no issues yet. press c to create one.` | `Welcome! Let's get started by creating your first issue 🎉` |
| Button | `create issue` | `Create New Issue Now` |
| Error | `couldn't reach the server. retry?` | `Oops! Something went wrong on our end.` |
| Tooltip | `assign to yourself · ⇧A` | `Click here to assign this issue to yourself` |
| Marketing tagline | `project tracking for people who write code.` | `The all-in-one project management solution that empowers teams!` |
| Section heading | `built for the command line.` | `🚀 SUPERCHARGE YOUR WORKFLOW` |
| Feature blurb | `keyboard-first. every action has a shortcut, discoverable from the command palette.` | `Unlock unprecedented productivity with our intuitive keyboard shortcuts!` |

### Headlines

The serif-headline pattern is reserved for marketing and big in-app moments (empty workspace, "welcome to OpenSprint"). It's a sentence — usually with a period — set large in **Instrument Serif italic** or roman. Examples:

- *project tracking, finally calm.*
- *the jira alternative for people who like undo.*
- *your team's work, on your server.*

---

## Visual foundations

### Palette

OpenSprint is **warm paper + warm coal**. There is no pure white in the system and no pure black. Every neutral is biased toward the orange/cream side of the wheel; every accent leans warm even when it's "blue" or "green". The result feels like a printed notebook page, not a webapp.

- **Light surfaces**: cream `#FAF7F2`, panel `#F3EDE2`, sunken `#EDE5D6`, elevated `#FFFFFF` only for floating cards / popovers.
- **Dark surfaces**: warm coal `#16130F`, panel `#1C1814`, elevated `#221E19`.
- **Primary brand**: terracotta `#C2522D` — used sparingly, only for the wordmark, primary CTAs, focus rings, and the brand mark. Never as a background fill across large surfaces.
- **Semantics** lean earthy: sage success, amber warning, terracotta-leaning red for danger, steel blue for info. No saturated traffic-light colors.

### Type

- **Display (marketing & big moments)**: **Instrument Serif** — used at 44–96px, often italic. Substitute for Tiempos/Lyon-class chunky modern serifs.
- **UI sans**: **Inter** — 13–15px in app chrome, 14–16px in marketing body. Weights 400/500/600/700. Letter-spacing slightly tightened on display sizes (`-0.015em` to `-0.02em`).
- **Mono**: **JetBrains Mono** — for code, keyboard shortcuts, eyebrow labels, ticket IDs (`OS-1284`), and timestamps. Frequent appearance — about 1 in 4 visible labels in the app is mono.

> **Font substitution flag.** Zed's site uses a custom commissioned serif and Berkeley Mono. We've substituted Instrument Serif and JetBrains Mono — both excellent free analogs. If you want pixel-parity, swap in Berkeley Mono and a Tiempos license and update `colors_and_type.css`.

### Spacing

A strict **4px base scale** (`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`). Marketing pages breathe at 64–96px section padding; app chrome compresses to 8–12px. Vertical rhythm is set by paragraphs (1.5 line-height) and stack gaps of 12/16/24px.

### Backgrounds

- **No full-bleed photography.** No hero imagery. No gradients across large surfaces.
- **No textures or patterns**, with one exception: a barely-visible 1px dotted grid (`rgba(26,23,20,0.04)`) sometimes used behind the marketing hero, like graph paper.
- **Solid paper tones** dominate. When a section needs to feel different, change the surface to `--bg-panel` (slightly warmer cream), never a colored fill.
- **Code blocks and IDE-style cards** are the only "image-like" elements — they show syntax-highlighted snippets on a `--bg-sunken` background with a subtle border.

### Animation

Subtle and quick. We're not a toy.

- **Default duration** `180ms`, `ease-out` `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- **Hovers** transition `background` and `color` in 120ms, no scale.
- **Modal / popover entry**: 180ms opacity + 4px Y translation. Never spring-bounces.
- **Page transitions** (marketing site): cross-fades only, never slide-overs.
- **Framer Motion presets we use**: `transition={{ duration: 0.18, ease: [0.2, 0.7, 0.2, 1] }}`. For lists, stagger 30ms.
- **Loading**: a 2px terracotta progress bar on the top edge for global; for inline, a 12px spinning monoline ring.
- **No bounce, no overshoot, no parallax, no scroll-jacking.**

### Hover & press states

- **Hover** on interactive rows (sidebar items, menu items, table rows) → background fades to `--bg-hover` over 120ms. No color shift on the text.
- **Hover** on buttons → background darkens ~6% (light theme) / lightens ~5% (dark theme). No shadow change, no scale.
- **Press / active** → background goes to `--bg-active` (darker still) and content drops 0.5px (`transform: translateY(0.5px)`). No scale-down.
- **Focus** → 3px outer ring `rgba(194, 82, 45, 0.22)` via `box-shadow: var(--shadow-focus)`. Never an outline; never blue.

### Borders

1px borders on `--border` (`#E4DCCC` light, `#2C2620` dark). When a border needs to assert itself (a divider between major regions), use `--border-strong`. Buttons typically have a 1px border *and* a 1px-bottom-thicker "key" via `border-bottom-width: 2px` on `kbd` and certain CTAs to imply tactility. No double borders, no dashed.

### Shadows

Warm, low, layered. Shadows use `rgba(26, 23, 20, ...)` not black.

- `--shadow-1`: hairline 1px — for resting cards.
- `--shadow-2`: 1–2px soft — for elevated controls.
- `--shadow-3`: 4–12px medium — for popovers, dropdowns.
- `--shadow-4`: 12–32px large — for modals only.
- `--shadow-focus`: 3px terracotta ring at 22% opacity.

No glow shadows. No colored shadows except focus.

### Corner radii

Restrained. `3px` (tags), `5px` (inputs), `7px` (buttons — *the* signature radius), `10px` (cards), `14px` (large surfaces / modals), `999px` (avatars and pills only). The 7px button radius is what makes the system feel slightly editorial rather than playful.

### Cards

Cards are flat, paper-toned, hairline-bordered. They look like cut paper, not floating glass.

- Default card: `background: var(--bg-elevated)`, `border: 1px solid var(--border)`, `border-radius: 10px`, `shadow: var(--shadow-1)`.
- On hover, the border darkens to `--border-strong`. No lift, no shadow change.
- Inside-the-app cards (issue cards on a board) are denser: `bg-panel`, no shadow, just a border.

### Transparency & blur

Used sparingly and only on overlays:

- **Modal scrim**: `rgba(26, 23, 20, 0.40)` with no blur (light) or `rgba(0,0,0,0.6)` with 6px blur (dark).
- **Floating command palette**: `--bg-elevated` with `backdrop-filter: blur(20px)` and 92% opacity — to feel like it floats above the page.
- **Sticky headers** in marketing: 88% opacity + `backdrop-filter: blur(12px)`.

Never put blur behind body text or controls — it harms legibility.

---

## Iconography

OpenSprint uses **[Lucide](https://lucide.dev/)** for all UI icons. It's the same family shadcn/ui ships with, so this is a zero-friction fit. We render Lucide icons via the `lucide` CDN (`https://unpkg.com/lucide@latest`) or as React components in production code.

### Style rules

- **Stroke**: 1.5px (Lucide default is 2 — we override to 1.5 for a slightly more refined feel matching the type weight). Set `stroke-width="1.5"` on every `<svg>`.
- **Size**: 14px in app chrome (sidebar, status bar, buttons next to 13px text), 16px in app body and dense menus, 18px in marketing buttons, 20–24px for feature icons on the marketing site. Never above 32px — we don't do hero-sized iconography.
- **Color**: icons inherit `currentColor`. They sit at `--fg-muted` by default and shift to `--fg` on hover or selection. CTAs use `currentColor` so the icon follows the text color of the button.
- **Pairing**: icons sit `8px` from their adjacent label, vertically center-aligned. Never alone in a button unless the button is a 28×28 square (toolbar buttons).

### When NOT to use an icon

If a label is clear, we ship without an icon. Sidebar items and menu items are about **60% labelled-only, 40% icon+label** — we lean on labels. We never use icon-only navigation in the main shell.

### Emoji & unicode

- **Emoji**: never in product UI. Never in marketing UI. (User-generated content — issue descriptions, comments — renders any emoji the user types, of course.)
- **Unicode glyphs**: yes, sparingly. We use `→` (arrow), `·` (middle dot as a separator), `✦` (occasional section star in marketing), `⌘ ⇧ ⌥ ⌃ ⏎` for keyboard hints — these always go in `<kbd>` and are mono.

### Iconography substitution flag

Zed's editor has a custom Phosphor-derived icon set. We use Lucide instead — close in spirit (monoline, geometric, even stroke). If a future iteration wants pixel-parity with Zed, swap to [Phosphor Icons](https://phosphoricons.com/) (`regular` weight) and re-export the spritesheet. No other code needs to change.

### Logo & wordmark

- **`/assets/logo-mark.svg`** — the OpenSprint mark, a chunky abbreviation "**os**" with a small terracotta dot. Works on light and dark surfaces; the dot is always terracotta.
- **`/assets/logo-wordmark.svg`** — the full "OpenSprint" wordmark in Instrument Serif, optical-sized for navigation use at 24–28px tall.
- **Don't** recolor the mark. **Don't** put it on top of imagery. **Don't** rotate or stretch. There is exactly one logo at exactly one orientation.

---

## Component vocabulary

These live in `ui_kits/` as JSX. See `preview/` for visual specimens. The naming maps directly to shadcn's component names so production code can lift them.

- **Button**: `variant` ∈ `primary | secondary | ghost | danger | link`. Sizes `sm | md | lg`. Radius `7px`. Primary is terracotta-filled.
- **Input / Textarea**: `5px` radius, `1px` border, focus ring on focus. Mono variant for IDs and code-y fields.
- **Badge**: `3px` radius, mono font, used for issue IDs, status, and labels. Status colors map to semantic vars.
- **Card**: as defined above — paper-toned, hairline border, `10px` radius.
- **Menu / Dropdown**: floating, `--shadow-3`, 4px Y enter animation, `14px` row text with `13px` mono shortcut on the right.
- **Command palette (⌘K)**: full-width modal that floats 96px from the top, blurred backdrop, mono input. The signature OpenSprint interaction.
- **Sidebar item**: 28px row height, 13px label, optional 14px icon, `--bg-hover` on hover, terracotta left-edge accent (2px) when active.
- **Issue card** (board view): paper-panel surface, ticket ID in mono, title sentence-case, status pill in upper right.
- **Status bar**: 28px tall bottom strip, mono labels, separated by `·`.


### Layout rules

- **Marketing site**: 1200px max content width, centered. 64–96px section padding. Headlines can extend to 1400px in rare full-bleed moments.
- **App**: full-bleed, three-pane layout. Left sidebar 240px (collapsible to 56px). Right inspector 380px (collapsible). Main pane is everything in between with `min-width: 480px`. No max-width on the app shell.
- **Fixed elements**: top bar in marketing (sticky on scroll, see Transparency); sidebar in app (always pinned). Status bar at the bottom of the app (28px tall, mono labels). Nothing else is fixed.

### Imagery vibe

When we do use photography (rare — about staff/team page only), it is **warm-toned, lightly grainy, natural-light interior**. Never stock-photo glossy office, never people pointing at laptops. We bias for textures and objects (a desk, a terminal, a notebook) over faces. Black and white is acceptable as an alternative; cool/blue imagery is forbidden.

---

