# Working in Awesome Persian Skills

- Start with [CONTRIBUTING.md](CONTRIBUTING.md). Use the [development guide](docs/development.md) for commands and the [architecture guide](docs/architecture.md) to trace data.
- Edit catalog rows in README.md. Preserve table syntax, direct SKILL.md links, publisher and author credit, badge counts and heading anchors. Verify sources before claiming versions, capabilities or installation support.
- Keep Persian text natural. Preserve half-spaces, RTL direction, mixed-script isolation and readable Latin identifiers. Check Persian and English at narrow and wide viewport widths.
- Edit translation text and fingerprints in website/summaries.fa.json after reviewing the source. Regenerate website/src/catalog.json with `pnpm catalog`. Keep generated data and builds out of Git.
- For catalog edits run `python3 scripts/check_catalog.py` and `python3 -B -m unittest discover -s scripts`. These work without Node.
- For site work use root pnpm scripts. Run `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm test:unit`, `pnpm build` and `pnpm test:e2e`. Run `pnpm test:tooling` for workflow changes.
- Keep user-facing `npx skills add` commands intact. Preserve the Pages base path and test keyboard focus, both themes and reduced motion when changing interactions.
