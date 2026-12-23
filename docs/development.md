# Developing locally

## Edit a catalog entry

Use Python 3 from the repository root. You can skip the JavaScript setup for an entry or a correction. Follow the [row and attribution rules](../CONTRIBUTING.md#add-or-edit-a-row), update the counts and preview the table on GitHub.

```sh
python3 scripts/check_catalog.py
python3 -B -m unittest discover -s scripts
```

Include the publisher's source and what you checked in the PR. CI builds the directory when either README changes.

## Run the website

Use Python 3, Node.js 24 and the pnpm version pinned in [package.json](../package.json). If Corepack is available, run `corepack enable pnpm` once. Run commands at the repository root.

```sh
pnpm --version
pnpm install --frozen-lockfile
pnpm dev
```

Append `/awesome-persian-skills/` to the server origin for Persian or `/awesome-persian-skills/en/` for English. A saved language choice can redirect the first route. Use a fresh browser profile when testing a first visit.

For example, to change the search placeholder, edit both languages in [SearchBox.astro](../website/src/components/SearchBox.astro). Check the field at mobile width, type a Persian query, open a result and press Back. Focus should return to that result.

## Check a website change

| Command | What it checks |
| --- | --- |
| `pnpm catalog` | Regenerates catalog data and reports translation mismatches |
| `pnpm check` | Regenerates the catalog and runs Astro diagnostics |
| `pnpm lint` and `pnpm format:check` | Check code and formatting without rewriting files |
| `pnpm test:unit` | Exercises search, filters and URL helpers |
| `pnpm test:tooling` | Checks change selection and branch policy |
| `pnpm build` then `pnpm test:e2e` | Builds the static site and tests it in Chrome with Playwright and axe |
| `pnpm preview` | Serves the last build for manual inspection |

Run `pnpm check` before the first lint pass to generate types. Use `pnpm lint:fix` or `pnpm format` for automatic fixes and review the diff. Prettier skips catalog Markdown, translation data and generated files.

## Troubleshooting

- **Stale results** — Restart `pnpm dev` after Markdown edits. For browser tests, rebuild first and stop any old preview on port 4367.
- **Missing browser** — The local Playwright configuration uses Google Chrome. On CI, install Chromium with `pnpm --filter ./website exec playwright install --with-deps chromium`.
- **Missing translation** — Follow the [translation workflow](../CONTRIBUTING.md#website-and-translations). Confirm that the English text still matches the Persian summary before updating its fingerprint.
- **Frozen install fails** — Check the package manager version and root lockfile. For an intentional dependency change, run `pnpm install` and commit the reviewed manifest and lockfile together.
- **Hook failure** — Run the reported command at the root, fix the problem and stage the change again. A new branch without a known base runs both the catalog and website checks.
