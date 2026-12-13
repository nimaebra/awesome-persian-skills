# Design System — Awesome Persian Skills

## Aesthetic Direction: Isfahan Turquoise & Warm Stone

A bilingual (`fa` RTL / `en` LTR) full-page AI agent skills directory inspired by Iranian architectural stone and turquoise tilework (*firoozeh*), paired with developer-grade precision and zero visual bloat.

- **Light Mode (Default)**: Warm stone canvas (`#FAF8F5`) and crisp paper cards (`#FFFFFF`) with warm limestone borders (`#E5DFD5`) and deep Isfahan turquoise accents (`#0B6E68`).
- **Dark Mode**: Deep obsidian slate (`#111315`) and dark surface cards (`#181B1F`) with luminous turquoise accents (`#2DD4BF`) and warm amber MCP badges (`#F5B856`).
- **Architectural Motif**: Mathematical 8-fold Isfahan Girih hairline SVG lattice (`#girih` pattern) at subtle opacity behind the compact search-first hero, fading cleanly into the surface.

---

## Color Tokens

| Token | Light Mode | Dark Mode | Role |
|---|---|---|---|
| `--bg` | `#FAF8F5` | `#111315` | Page background & subtle surfaces |
| `--surface` | `#FFFFFF` | `#181B1F` | Cards, hero surface, drawer, buttons |
| `--surface-subtle` | `#F3EFE8` | `#202429` | Category pills, version badges, hover tints |
| `--surface-hover` | `#ECE6DB` | `#282D34` | Pill hover state |
| `--ink` | `#181B1E` | `#F2EFEA` | Primary headings and body copy |
| `--ink-secondary` | `#484F57` | `#C2BFB8` | Summaries, captions, secondary labels |
| `--ink-muted` | `#575E66` | `#9D9B94` | Metadata, icons, placeholders |
| `--border` | `#E5DFD5` | `#2A2E35` | 1px card, toolbar, and drawer borders |
| `--border-strong` | `#CFC7BA` | `#3D444E` | Input borders and hover dividers |
| `--accent` | `#0B6E68` | `#2DD4BF` | Primary CTA, active rings, brand accent |
| `--accent-hover` | `#085853` | `#5EEAD4` | Primary CTA hover |
| `--accent-soft` | `#E6F4F2` | `#102D2B` | Active filter pills, selected cards, CLI badge |
| `--accent-border` | `#A8DCD7` | `#1E5A56` | Active pill and card hover borders |
| `--accent-ink` | `#07524E` | `#5EEAD4` | High-contrast accent text |
| `--accent-on-solid` | `#FFFFFF` | `#062624` | Text on solid `--accent` buttons |
| `--warm-ink` | `#7F4509` | `#F5B856` | MCP badge text |
| `--warm-soft` | `#FDF2DF` | `#291F10` | MCP badge background |
| `--warm-border` | `#ECD4A8` | `#4D391A` | MCP badge border |
| `--code-bg` | `#15191C` | `#0C0E10` | CLI install terminal block |

### Category Group Indicators

Muted mineral dot indicators (`7px`) distinguish the 5 top-level groups:
- Language & literature (`--g-lang`): `#0B6E68` / `#2DD4BF`
- Documents & education (`--g-docs`): `#3D5A99` / `#7BA3F7`
- Development & localization (`--g-dev`): `#6B4FA1` / `#B494F8`
- Speech & media (`--g-media`): `#B04B5E` / `#F08CA0`
- Iranian ecosystem (`--g-iran`): `#B06422` / `#F0A45D`

---

## Typography

- **Font Stack**: `'Geist Variable', 'Vazirmatn Variable', sans-serif` (self-hosted via `@fontsource-variable/*`).
- **Base Scale**:
  - English (`lang="en"`): `14px`, `line-height: 1.55`, tight display tracking (`-0.02em` to `-0.03em`) on headings and brand.
  - Persian (`lang="fa"`): `15px`, `line-height: 1.75`, **zero negative letter-spacing** to preserve connected Persian letterforms.
- **Mixed-Script Isolation**: Skill slugs (`persian-writing`), GitHub owners, and versions are wrapped in `<bdi dir="ltr">` with `text-align: right` in RTL contexts where appropriate.
- **Tabular Numerals**: `font-variant-numeric: tabular-nums` on all skill, category, group, and attribute counts.

---

## Layout & Breakpoints

- **Container**: `max-width: 1260px` centered (`margin-inline: auto`), natural document scrolling.
- **Sticky Top Utility Bar (`60px` desktop / `56px` mobile)**: Brand mark, Suggest a skill, Light/Dark theme toggle, Language switch (`fa`/`en`), GitHub link.
- **Search-First Hero**: Title, subtitle, live catalog stats, `/` & `Cmd/Ctrl+K` search input, and 6 "Start by task" chips (horizontal scroll rail on mobile `< 768px`, auto-collapses when filtering/searching).
- **Sticky Filter Bar**: Group tabs + `CLI` / `MCP` attribute filters + `A–Z` / `Z–A` sort + Grid/List view switcher + wrapping subcategory pills on desktop (`≥ 768px`) or bottom sheet trigger on mobile (`< 768px`).
- **Skill Grid & List**:
  - `data-view="grid"`: 3 columns (`≥ 1120px`), 2 columns (`768px–1119px`), 1 column (`< 768px`).
  - `data-view="list"`: Single-column structured rows with category, title/summary, and publisher/quick-action columns.
- **Slide-Over Detail Drawer (`<dialog id="sheet">`)**: `min(500px, 100vw)` anchored at `inset-inline-end: 0` (left in RTL, right in LTR), housing category link, copy link, publisher filter, version/CLI/MCP badges, description, verified CLI install command (only when `skill.install === true`), `SKILL.md` + repository CTAs, collapsible 3-step "How do I use a skill?" guide, related skills, and stale-entry report link.

---

## Accessibility & Motion

- **Zero nested interactive elements**: Cards use `<article class="row">` with a stretched `.card-link::after` hit target and `z-index: 2` on `.owner-btn` and `.quick-btn`.
- **Keyboard Support**: `/` or `Cmd/Ctrl+K` focuses search, `Escape` closes active `<dialog>` or clears active search, `ArrowDown`/`ArrowUp`/`j`/`k` navigate between visible skill cards.
- **Focus & Reduced Motion**: `2px solid var(--accent)` focus-visible rings; `@media (prefers-reduced-motion: reduce)` disables all animations and transitions.
- **Verified Accessibility**: Zero `@axe-core/playwright` violations across both `fa` (RTL) and `en` (LTR) in both Light and Dark modes.
