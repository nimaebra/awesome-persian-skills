# Contributing

Open a pull request when you have a row to add or edit. Choose **Suggest a skill** to share a lead or **Report a stale entry** to flag a broken link or an outdated description. Submissions are welcome in Persian or English. [GitHub issue chooser](https://github.com/nimaebra/awesome-persian-skills/issues/new/choose)

## Add a skill

1. Open the publisher's public `SKILL.md`. Check the published name and confirm what the skill does for Persian, Dari, Tajik, or a specific Iranian service.
2. Search the catalog for the name and source. If an entry already exists, update it. Use the original publisher's link when you find a copy.
3. Add a row to the category that best matches its primary use in [README.md](README.md). Keep rows alphabetized by skill name and write one sentence that explains the task. Mention a locale, required tool, or credentials when they matter.
4. Link the publisher's handle to the upstream repository. Update the total near the top of the README when adding or removing entries, and describe the use case in your pull request. Link to marketplace install figures only when the listing matches the same publisher, repository, and skill.

```markdown
| [skill-name](https://github.com/owner/repository/blob/main/path/to/SKILL.md) | Describe the task the skill helps someone do. | [owner](https://github.com/owner/repository) |
```

Original catalog text is available under [CC0 1.0](LICENSE).

Run `python3 scripts/check_catalog.py` before opening a pull request. The check verifies the table rows, publisher links, alphabetical order, and displayed total.

## Maintain the catalog

Review the [Check links workflow](https://github.com/nimaebra/awesome-persian-skills/actions/workflows/check-links.yml) each month. Open reported failures to confirm the issue, then update moved links or remove entries whose source is no longer public. Retry temporary failures before changing an entry.

During the same review, go through open submissions and search GitHub and skills.sh for Persian, Farsi, Dari, and Tajik skills. Try locale codes such as `fa-IR` and `fa-AF` in GitHub code search scoped to `SKILL.md` files. Verify the publisher's file for each candidate and refresh the six featured repositories using current GitHub star counts.
