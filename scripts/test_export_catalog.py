"""Integration checks for the website's build-time data."""

import contextlib
import io
import json
import unittest

from export_catalog import ROOT, SITE, build, enrich


class ExportTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.readme = (ROOT / "README.md").read_text(encoding="utf-8")
        cls.guide = (ROOT / "README.fa.md").read_text(encoding="utf-8")
        cls.translations = json.loads((SITE / "summaries.fa.json").read_text(encoding="utf-8"))
        cls.catalog = build(cls.readme, cls.guide, cls.translations)

    def test_category_mapping(self):
        skills = self.catalog["skills"]
        self.assertEqual(len(skills), len({skill["id"] for skill in skills}))
        self.assertEqual(len(skills), sum(c["count"] for c in self.catalog["categories"]))
        for category in self.catalog["categories"]:
            self.assertTrue(category["fa"] and category["groupFa"])
            self.assertEqual(category["count"], sum(s["category"] == category["key"] for s in skills))
        self.assertTrue(all(s["id"] in {row["id"] for row in skills} for s in self.catalog["starters"]))

    def test_identity_and_metadata(self):
        skills = self.catalog["skills"]
        self.assertEqual(len({s["id"] for s in skills if s["name"] == "quera"}), 2)
        rtl = next(s for s in skills if s["name"] == "rtl-design")
        self.assertEqual(rtl["author"], "abolfazl-baghlani")
        self.assertTrue(rtl["version"] and rtl["install"] and rtl["links"])
        self.assertTrue(all("<wbr>" not in str(s) for s in skills))

    def test_edited_readme_is_exported_without_stale_translation(self):
        original = next(s for s in self.catalog["skills"] if s["name"] == "persian-writing")
        changed = self.readme.replace(original["en"], "New description for testing.")
        with contextlib.redirect_stderr(io.StringIO()) as log:
            site = build(changed, self.guide, self.translations)
        edited = next(s for s in site["skills"] if s["id"] == original["id"])
        self.assertEqual(edited["en"], "New description for testing.")
        self.assertFalse(edited["fa"])
        self.assertIn(edited["id"], log.getvalue())

    def test_unrelated_installs_link_does_not_enable_command(self):
        row = dict(id="one/repo/demo", description="Demo. [Installs](https://www.skills.sh/other/repo/demo)")
        with contextlib.redirect_stderr(io.StringIO()):
            enrich(row, {}, set())
        self.assertFalse(row["install"])
        self.assertFalse(row["fa"])
