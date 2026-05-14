# OpenSprint — Marketing Site UI Kit

The public-facing single-page site. Zed.dev-inspired: paper-toned, editorial, calm, no hero imagery. The site is one long scroll that pitches OpenSprint, shows what the app looks like, and points to install/docs.

## Sections (top to bottom)

1. **`SiteHeader`** — sticky header, wordmark left, nav (features · docs · changelog · github) center-right, install CTA right.
2. **`Hero`** — chunky Instrument Serif headline, one-line subhead positioning OpenSprint as the open-source Jira alternative, two CTAs, the `docker compose up -d` install line.
3. **`Pillars`** — three-up feature grid: *one board*, *self-hosted by default*, *keyboard-first*.
4. **`AppPreview`** — full-bleed-ish card showing the app's actual chrome (sidebar + kanban) as a static mockup.
5. **`GetStarted`** — terminal block with the three-command install + GPLv3 + GitHub stars badges. **No pricing tier.** This is GPLv3 software, not a SaaS upsell.
6. **`Footer`** — minimal: wordmark, three small link columns, copyright in mono.

## Files

| File | What |
|---|---|
| `index.html` | Mounts the site. Loads tokens, Lucide, React, then `site.jsx`. |
| `site.jsx` | Composes the sections in order. |
| `SiteHeader.jsx` | Sticky top bar with blurred backdrop. |
| `Hero.jsx` | The headline + CTA stack. |
| `Pillars.jsx` | Three feature cards. |
| `AppPreview.jsx` | A mini static replica of the app shell. |
| `GetStarted.jsx` | Terminal-style install block (replaces the old `Pricing.jsx`). |
| `Footer.jsx` | Footer. |
| `kit.css` | Marketing-only utilities on top of tokens. |
