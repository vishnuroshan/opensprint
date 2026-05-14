---
name: opensprint-design
description: Use this skill to generate well-branded interfaces and assets for OpenSprint, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Key facts at a glance

- **Brand**: OpenSprint — open-source, self-hosted, developer-first project management. Calm, minimal, peer-to-peer voice.
- **Tokens**: every color, font, spacing, radius, and shadow lives in `colors_and_type.css` as a CSS variable. Import that one file and you have the system.
- **Type**: Instrument Serif (display), Inter (UI), JetBrains Mono (code/keyboard) — all on Google Fonts.
- **Icons**: Lucide, 1.5px stroke. Never emoji in product UI.
- **Tone**: lowercase-leaning, sentence-case, no exclamation marks, no marketing-speak.
- **UI kits**: `ui_kits/web/` (marketing) and `ui_kits/app/` (the product). Each ships an `index.html` plus modular JSX components.
