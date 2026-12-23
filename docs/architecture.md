# How the directory works

## From a Markdown row to a search result

1. [README.md](../README.md) supplies the canonical rows, category links and starter examples. [README.fa.md](../README.fa.md) supplies Persian category names and headings. Run [the catalog checker](../scripts/check_catalog.py) before changing the exporter.
2. [The exporter](../scripts/export_catalog.py) combines the catalog with [Persian summaries](../website/summaries.fa.json). A fingerprint ties a translation to the reviewed description. A stale translation falls back to English with a notice.
3. The exporter writes the ignored `website/src/catalog.json` before development, checks and builds. Both Astro and the browser consume this file. Update the sources and regenerate it.
4. [Library.astro](../website/src/Library.astro) renders the Persian and English routes. [CatalogResults](../website/src/components/CatalogResults.astro) renders the first cards. [app.ts](../website/src/app.ts) uses those cards to construct the full list and connects search, filters, history and the detail panel.

## Where to make changes

| Concern | Files and behavior |
| --- | --- |
| Search and filters | [search.ts](../website/src/search.ts) normalizes Arabic and Persian characters, digits and separators. All query terms must match. |
| Navigation | [navigation.ts](../website/src/navigation.ts) builds links without mutating filter state. The browser entry owns history, scroll and focus restoration. |
| Language | [locale.ts](../website/src/locale.ts) provides bilingual labels and category abbreviations. Keep the two page entry points and test both directions. |
| Interface | [SearchBox](../website/src/components/SearchBox.astro) and [SkillPanel](../website/src/components/SkillPanel.astro) supply the elements the browser selects by ID. Update selectors and tests together. |
| Styles | [style.css](../website/src/style.css) preserves the cascade from base tokens through responsive overrides. See the [design guide](../DESIGN.md). |

The public `npx skills add` examples describe how visitors install skills. The exporter uses those examples to determine which commands it can show. Keep them separate from pnpm commands for developing this site.

## Checks and deployment

[PR quality](../.github/workflows/pr.yml) combines policy and change-specific checks with offline links. The [website action](../.github/actions/website/action.yml) runs the same build and browser tests for PRs and Pages. The [Pages workflow](../.github/workflows/website.yml) publishes `website/dist` from successful main builds. The [link workflow](../.github/workflows/check-links.yml) checks remote links monthly and on manual runs.
