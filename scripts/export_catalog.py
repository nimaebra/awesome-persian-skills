"""Generate the static site's data from the validated Markdown catalog."""

import hashlib
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

from check_catalog import INDEX_ENTRY, MARKDOWN_LINK, VERSION, markdown_lines, parse_catalog, table_cells

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "website"


def fingerprint(description):
    return hashlib.sha256(description.encode()).hexdigest()[:16]


def categories(readme, guide):
    labels = {}
    group = ""
    for line in markdown_lines(guide):
        if line.startswith("### "):
            group = line[4:]
        match = re.match(r"^- \[(.+?)\]\(README.md#([\w-]+)\) (.+)", line)
        if match:
            name, key, description = match.groups()
            labels[key] = (name, group, description)

    items = []
    section = readme.split("## Browse by category\n")[1].split("\n## ")[0]
    for line in section.splitlines():
        if line.startswith("**") and line.endswith("**"):
            group = line[2:-2]
        match = INDEX_ENTRY.fullmatch(line)
        if match:
            name, key, count = match.groups()
            fa, group_fa, hint = labels[key]
            description = readme.split(f"### {name}\n")[1].strip().splitlines()[0]
            items.append(dict(key=key, en=name, fa=fa, groupEn=group, groupFa=group_fa,
                              hintEn=description, hintFa=hint, count=int(count)))
    return items


def enrich(skill, translations, installs):
    raw = skill.pop("description")
    key = skill["id"]
    translation = translations.get(key, {})
    digest = fingerprint(raw)
    skill["fa"] = translation.get("text", "").strip() if translation.get("hash") == digest else ""
    if not skill["fa"]:
        print(f"::warning::Missing or outdated Persian summary for {key} ({digest})", file=sys.stderr)

    version = VERSION.search(raw)
    skill["version"] = version[0].strip("`") if version else ""
    skill["links"] = []
    skill["install"] = False

    def reference(match):
        label, href = match.groups()
        url = urlparse(href)
        if url.scheme != "https" or not url.netloc:
            raise ValueError(f"Invalid reference in {key}")
        skill["links"].append(dict(label=label, href=href))
        if label == "Installs":
            if url.netloc in ("skills.sh", "www.skills.sh") and url.path.strip("/").casefold() == key.casefold():
                skill["install"] = True
            return ""
        return label

    skill["en"] = MARKDOWN_LINK.sub(reference, VERSION.sub("", raw)).replace("`", "").strip()
    if key in installs:
        skill["install"] = True
    if skill["install"] and not re.fullmatch(r"[\w.-]+/[\w.-]+/[a-z0-9][a-z0-9-]*", key, re.ASCII):
        raise ValueError(f"Unsupported CLI identifier {key}")


def build(readme, guide, translations):
    skills, _, errors = parse_catalog(readme)
    if errors:
        raise ValueError("\n".join(f"README.md:{n}: {msg}" for n, msg in errors))
    by_source = {item["source"]: item["id"] for item in skills}
    if len(set(by_source.values())) != len(skills):
        raise ValueError("Skill identifiers must be unique within a repository")
    starters = []
    for line in readme.split("## Start here\n")[1].split("\n## ")[0].splitlines():
        cells = table_cells(line)
        if len(cells) == 2 and (link := MARKDOWN_LINK.fullmatch(cells[1])):
            starters.append(dict(id=by_source[link[2]], task=cells[0]))
    installs = {f"{repo}/{name}" for repo, name in re.findall(
        r"^npx skills add ([\w.-]+/[\w.-]+)\s+\\\s+--skill ([\w-]+)$",
        readme.split("## Quick start\n")[1].split("\n## ")[0], re.M)}
    for skill in skills:
        enrich(skill, translations, installs)
    return dict(categories=categories(readme, guide), starters=starters,
                skills=sorted(skills, key=lambda skill: skill["name"].casefold()))


if __name__ == "__main__":
    result = build((ROOT / "README.md").read_text(encoding="utf-8"),
                   (ROOT / "README.fa.md").read_text(encoding="utf-8"),
                   json.loads((SITE / "summaries.fa.json").read_text(encoding="utf-8")))
    (SITE / "src/catalog.json").write_text(json.dumps(result, ensure_ascii=False), encoding="utf-8")
    print(f"Exported {len(result['skills'])} skills in {len(result['categories'])} categories.")
