# Contributing

We welcome suggestions, corrections and pull requests in Persian or English.

[Suggest a skill](https://github.com/nimaebra/awesome-persian-skills/issues/new?template=suggest-skill.yml) · [Report a stale entry](https://github.com/nimaebra/awesome-persian-skills/issues/new?template=report-stale-entry.yml) · [راهنمای فارسی](README.fa.md)

For a catalog change, use Python 3 and follow the steps below. For website or tooling work, start with the [development guide](docs/development.md) and [architecture overview](docs/architecture.md).

## Choose a skill

- Open the original publisher’s public `SKILL.md`. Check the published name, the instructions and any scripts or references essential to the task.
- Identify a concrete use for Persian, Dari, Tajik or a specific Iranian service. A generic multilingual claim alone is insufficient.
- Search the [catalog](README.md#browse-by-category) for the name, repository and task. Follow upstream credits to catch mirrors and renamed copies. Update an existing row for a new version. Link useful adaptations in that row.
- Choose one category by the main task. For example, put looking up a train schedule under Iranian services and connecting a payment gateway under Iranian APIs. Distinguish unrelated skills that share a name by publisher and task.

## Add or edit a row

Edit the full catalog in [README.md](README.md). Keep rows alphabetical by published name, ignoring case. Category pages and the [Persian guide](README.fa.md) point to the same tables.

```markdown
| [skill-name](https://github.com/owner/repository/blob/main/path/to/SKILL.md) | Describe the task and any important requirement. `v1.2.3` | [owner](https://github.com/owner/repository) |
```

1. Link the skill name directly to its file on the correct branch. Link the publisher’s handle to the same repository. If the file credits a different author, add ` · Author name` after the publisher link. Use `<wbr>` inside long link labels to allow wrapping on mobile. Keep URLs intact.
2. Start the description with a verb. Mention important dependencies, locale, accounts or credentials. Identify project-specific workflows, drafts, experimental status and proprietary licenses.
3. Optionally end the description with the version declared in the skill file, formatted as inline code like `v1.0` or `v1.2.3`. Omit unknown versions. Link install figures only when the publisher, repository and skill all match.
4. Update the category count in **Browse by category** and both the label and image URL of the skills badge. For a move, adjust both affected counts. For a new category, also update the categories badge, Persian guide and category pages. Keep old heading anchors when renaming sections.

## Check the change

Run the offline checks from the repository root with Python 3.

```sh
python3 scripts/check_catalog.py
python3 -B -m unittest discover -s scripts
```

Preview the Markdown on narrow and wide screens. Describe the use case and how you verified it in the pull request. Never include API keys, tokens or private examples.

## Maintain the catalog

Review the monthly [Check links workflow](https://github.com/nimaebra/awesome-persian-skills/actions/workflows/check-links.yml). Retry transient failures and check the publisher’s repository for moves before removing unavailable sources. Update any affected shortcuts and version labels.

Review open submissions and search GitHub and [skills.sh](https://www.skills.sh/) for Persian, Farsi, Dari and Tajik skills. Try locale codes such as `fa-IR` and `fa-AF` in searches scoped to `SKILL.md`. Choose featured repositories to illustrate distinct tasks from the catalog. Star badges supply context for each project.

The original catalog text is available under [CC0 1.0](LICENSE). Upstream skills retain their own licenses.

## Website and translations

The website builds from the root catalog. Add skills and update descriptions in the English README as usual. The Persian guide supplies category names and group headings. The site takes its six starting suggestions from **Start here**. A copyable command requires a matching Skills.sh install link or a documented single-skill example in **Quick start**.

Run the following from the repository root with Python 3 and Node.js 24 and pnpm 11.29.1.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Restart the development server after editing Markdown. To check a production build, run `pnpm check`, `pnpm build` and `pnpm test:e2e` from the repository root. The local browser tests use Google Chrome. CI installs Chromium.

To translate an entry, run `pnpm catalog` at the repository root. Each translation warning includes a key and a fingerprint. Review the current English description and update the matching entry in [summaries.fa.json](website/summaries.fa.json) with the new Persian `text` and `hash`. Preserve dependencies, limitations and author credits. Leave version numbers and install figures to the exporter. Until a translation is ready, the site labels and shows the English description. The generated JSON is ignored by Git.

The PR workflow checks site changes. The Website workflow publishes successful builds from main to GitHub Pages. Fonts are served locally. [Geist](https://github.com/vercel/geist-font) and [Vazirmatn](https://github.com/rastikerdar/vazirmatn) use the SIL Open Font License. Icons come from [Lucide](https://lucide.dev/license).

## Open a pull request

Start a short-lived branch from current `main`. For branches in this repository, use a prefix that matches the work.

| Work | Example |
| --- | --- |
| Catalog or documentation | `catalog/add-skill`, `docs/setup` |
| Feature, fix or refactor | `feat/search`, `fix/rtl`, `refactor/filters` |
| Maintenance or CI | `chore/update-tools`, `ci/check-links` |
| Automated changes | `codex/review-skill`, `dependabot/npm_and_yarn/example` |

Fork branches can use any name. Give every PR a Conventional Commit title such as `docs(catalog): add a Persian writing skill` or `fix(website): restore search focus`. Use the title for the squash commit.

Installing the workspace activates Husky. It fixes supported staged files, checks commit messages and runs relevant checks before pushing. If you skip the workspace setup for catalog work, CI still validates your PR title and changes. Resolve review threads and wait for checks before merging.
