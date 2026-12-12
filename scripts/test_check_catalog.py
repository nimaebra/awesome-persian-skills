"""Offline regression checks for the catalog and its entry points."""

import re
import unittest
from pathlib import Path

from check_catalog import check_catalog, heading_id, markdown_lines


ROOT = Path(__file__).resolve().parents[1]
EXAMPLE = """# Skills

![2 skills](https://img.shields.io/badge/skills-2-blue)
![1 categories](https://img.shields.io/badge/categories-1-blue)

| Start | Skill |
| --- | --- |
| Write | [demo](https://github.com/alice/a/blob/main/SKILL.md) |

## Browse by category

- [Writing, editing](#writing-editing) (2)

## Full catalog

### Writing, editing

| Skill | What it does | Publisher |
| --- | --- | --- |
| [demo](https://github.com/alice/a/blob/main/SKILL.md) | Write. `v1.0` | [al<wbr>ice](https://github.com/alice/a) · Author |
| [demo](https://github.com/bob/b/blob/main/SKILL.md) | Edit. | [bob](https://github.com/bob/b) |

[Back](#browse-by-category)
"""


class CatalogTests(unittest.TestCase):
    def test_shortcuts_and_shared_names(self):
        self.assertEqual(check_catalog(EXAMPLE), (2, []))

    def test_invalid_changes(self):
        changes = [
            ("(2)", "(3)", "Update Writing"),
            ("skills-2-blue", "skills-3-blue", "2 skills"),
            ("1 categories", "2 categories", "1 categories"),
            ("#writing-editing", "#missing", "Unknown section"),
            ("#browse-by-category", "#gone", "Unknown section"),
            ("alice/a)", "alice/b)", "Link alice"),
            ("bob/b/blob", "alice/a/blob", "already listed"),
            ("[demo](https://github.com/bob", "[abc](https://github.com/bob", "Sort skills"),
            ("`v1.0`", "`v1.x`", "inline version"),
            ("`v1.0`", "v2.0.1", "inline version"),
        ]
        for old, new, expected in changes:
            with self.subTest(change=new):
                _, errors = check_catalog(EXAMPLE.replace(old, new))
                self.assertTrue(any(expected in message for _, message in errors), errors)

    def test_navigation(self):
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        categories = {heading_id(t) for t in re.findall(r"^### (.+)$", readme, re.M)}
        anchors = {heading_id(t) for t in re.findall(r"^#+ (.+)$", readme, re.M)}
        anchors.update(re.findall(r'<a name="([^"]+)"></a>', readme))
        legacy = {"contents", "writing-and-translation", "documents-and-markdown",
                  "rtl-interfaces-and-typography", "localization", "speech-subtitles-and-media",
                  "iranian-services", "popular-projects"}
        self.assertFalse(legacy - anchors)

        guide = ROOT / "README.fa.md"
        pages = list(ROOT.glob("categories/*/README.md"))
        self.assertEqual(len(pages), len(categories))
        landing_targets = []
        for page in [guide, *pages, ROOT / "CONTRIBUTING.md"]:
            text = "\n".join(markdown_lines(page.read_text(encoding="utf-8")))
            links = re.findall(r"\]\((?:\.\./\.\./)?README\.md#([^)]+)\)", text)
            self.assertFalse(set(links) - anchors, page)
            if page == guide:
                self.assertFalse(categories - set(links))
            elif page in pages:
                self.assertTrue(links, page)
                landing_targets.append(links[0])
        self.assertCountEqual(landing_targets, categories)
