# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Everyday Persian-speaking users** (writers, translators, students, researchers, content creators) looking for ready-to-use AI agent skills for natural Persian prose, technical translation, Word/PDF documents, Jalali dates, and subtitles.
- **Developers and AI builders** using coding agents (Claude Code, Cursor, Codex, Hermes, etc.) who want to quickly search, compare, filter by capability (CLI-installable or MCP), filter by publisher, and install skills via `SKILL.md` or `npx skills add`.

## Product Purpose

A fast, curated, bilingual (`fa` RTL / `en` LTR) static directory for discovering, evaluating, and installing 176 AI agent skills for Persian, Afghan Dari, and Tajik across 11 categories (5 groups) from 102 publishers, backed by the validated CC0 1.0 repository catalog.

## Positioning

Persian-first, RTL-native, zero-bloat static catalog spanning Iran, Afghanistan (Dari), and Tajikistan (Tajik) across both everyday writing/document workflows and Iranian developer/MCP ecosystems.

## Operating Context

- Used in both daylight browsing and developer dark setups; supports instant theme switching (Light-first with Dark mode toggle, respecting system preference).
- Supports instant Persian-normalized search (`ي`/`ی`, `ك`/`ک`, ZWNJ, Arabic/Persian digits), keyboard workflows (`/` or `Cmd/Ctrl+K` to search, `Esc` to close, arrow/`j`/`k` card navigation), deep-link URL state (`?category`, `?group`, `?q`, `?owner`, `?attr`, `?sort`, `?skill`), and Grid/List density switching.

## Capabilities and Constraints

- Static Astro + lightweight vanilla TypeScript with zero heavy client runtime frameworks, deployed at `/awesome-persian-skills/` (`/` for Persian RTL, `/en/` for English LTR).
- Catalog data is generated strictly from `README.md`, `README.fa.md`, and `website/summaries.fa.json` via `scripts/export_catalog.py`.
- Never fabricate CLI install commands: only display `npx skills add <owner>/<repository> --skill <name>` when `skill.install === true` in `catalog.json`.
- Must pass `scripts/check_catalog.py`, Python unit tests, `npm run check`, `npm run build`, and Playwright + `@axe-core/playwright` accessibility checks.

## Brand Commitments

- Bilingual Persian (`fa`) and English (`en`) experience with `Vazirmatn Variable` and `Geist Variable`.
- Geometric open-book + three Persian dots mark (`website/public/mark.svg`) rendered in Isfahan turquoise.
- Clean CC0 1.0 open-source catalog attribution linking upstream publishers and `SKILL.md` sources directly.

## Evidence on Hand

- Validated catalog data: `website/src/catalog.json` (176 skills, 11 categories, 5 groups, 6 starter tasks, 102 unique publishers; 5 CLI-installable skills; 23 MCP-related skills).
- Source Markdown catalog: `README.md` and `README.fa.md`.
- Brand mark: `website/public/mark.svg`.

## Product Principles

1. **Dual-audience clarity**: Guide first-time Persian users with task-based starters and a plain 3-step explanation without slowing down developers scanning for CLI commands and `SKILL.md` sources.
2. **Persian-first typography and RTL parity**: Use logical CSS, proper mixed-script `<bdi dir="ltr">` isolation, and zero negative tracking on Persian script.
3. **Speed and zero bloat**: Keep instant client-side filtering, zero framework overhead, and full deep-link URL state.
4. **Honest metadata**: Surface verified repository, author, version, CLI installability, and MCP tags directly from the catalog without invented metrics.

## Accessibility & Inclusion

- Zero `axe-core` WCAG violations in both Light and Dark modes, full keyboard navigation, `prefers-reduced-motion` support, and responsive layouts with zero horizontal overflow from `375px` to `1800px+`.
