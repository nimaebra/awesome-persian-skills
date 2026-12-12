#!/usr/bin/env python3
"""Check the skill tables in the root README."""

import argparse
import re
import sys
from pathlib import Path


COLUMNS = ["Skill", "What it does", "Publisher"]
INDEX_ENTRY = re.compile(r"^- .*?\[([^\]]+)\]\(#([\w-]+)\) \((\d+)\)$")
VERSION = re.compile(r"`v\d+\.\d+(?:\.\d+)?`$")
FENCE = re.compile(r"^ {0,3}(`{3,}|~{3,})(.*)$")
CELL_SEPARATOR = re.compile(r"(?<!\\)(?:\\\\)*\|")
MARKDOWN_LINK = re.compile(r"\[([^\[\]]+)\]\(([^()\s]+)\)")
GITHUB_REPOSITORY = r"https://github\.com/([a-zA-Z0-9._-]+)/([a-zA-Z0-9._-]+)"
SKILL_URL = re.compile(GITHUB_REPOSITORY + r"(/blob/[^\s?#]+/SKILL\.md)")
PUBLISHER_URL = re.compile(GITHUB_REPOSITORY + "/?")


def markdown_lines(text):
    """Mask fenced examples while retaining the README's line numbers."""
    fence = None
    for line in text.splitlines():
        marker = FENCE.match(line)
        if marker:
            if fence is None:
                fence = marker[1]
            elif marker[1].startswith(fence) and not marker[2].strip():
                fence = None
        yield "" if fence or marker else line


def table_cells(line):
    line = line.strip()
    if not line.startswith("|") or not line.endswith("|"):
        return []
    return [cell.strip() for cell in CELL_SEPARATOR.split(line[1:-1])]


def heading_id(title):
    """GitHub fragment for the catalog's plain English headings."""
    return re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-")


def check_navigation(lines, categories, total, errors):
    anchors = {heading_id(line.lstrip("# ")) for line in lines if line.startswith("#")}
    indexed = set()
    for line in lines:
        anchors.update(re.findall(r'<a name="([^"]+)"></a>', line))
    for number, line in enumerate(lines, 1):
        for target in re.findall(r"\]\(#([^)]+)\)", line):
            if target not in anchors:
                errors.append((number, f"Unknown section #{target}."))
        match = INDEX_ENTRY.fullmatch(line)
        if not match:
            continue
        title, target, count = match.groups()
        if target in indexed:
            errors.append((number, f"Repeated category #{target}."))
        indexed.add(target)
        if target not in categories or categories[target][0] != title:
            errors.append((number, f"Check the category name and target for {title}."))
        elif int(count) != categories[target][1]:
            errors.append((number, f"Update {title} to {categories[target][1]} skills."))
    for target in categories.keys() - indexed:
        errors.append((1, f"List #{target} with its count under Browse by category."))

    for label, count in (("skills", total), ("categories", len(categories))):
        badge = rf"!\[{count} {label}\]\(https://img\.shields\.io/badge/{label}-{count}-[^)]+\)"
        if not any(re.search(badge, line) for line in lines):
            errors.append((1, f"Show {count} {label} in the badge label and URL."))


def parse_catalog(readme):
    """Validate the catalog and collect the same rows for the website."""
    records = []
    lines = list(markdown_lines(readme))
    errors = []
    skill_rows = set()
    sources = {}
    categories = {}
    headers = {}
    title = ""
    for i, line in enumerate(lines):
        if line.startswith("## "):
            title = ""
        elif line.startswith("### "):
            title = line[4:].strip()
        elif table_cells(line) == COLUMNS:
            headers[i] = title

    if not headers:
        errors.append((1, "Add a catalog table with the Skill, What it does, and Publisher columns."))

    for header, title in headers.items():
        target = heading_id(title)
        if not title or target in categories:
            errors.append((header + 1, "Give each catalog table its own category heading."))
        start = len(skill_rows)
        separator = table_cells(lines[header + 1]) if header + 1 < len(lines) else []
        if len(separator) != len(COLUMNS) or any(
            not re.fullmatch(r":?-{3,}:?", cell) for cell in separator
        ):
            errors.append((header + 1, "Add a three-column separator below this table header."))
            continue

        previous_name = ""
        for index in range(header + 2, len(lines)):
            line = lines[index]
            if not line.strip() or line.lstrip().startswith("#"):
                break

            number = index + 1
            skill_rows.add(number)
            cells = table_cells(line)
            if len(cells) != len(COLUMNS) or not all(cells):
                errors.append((number, "Use three nonempty cells for the skill, description, and publisher."))
                continue

            versions = re.findall(r"(?<!\w)[vV]\d[\w.+-]*", cells[1])
            if versions and (len(versions) > 1 or not VERSION.search(cells[1])):
                errors.append((number, "End the description with an inline version like `v1.2.3`."))

            skill = MARKDOWN_LINK.fullmatch(cells[0])
            source = SKILL_URL.fullmatch(skill[2]) if skill else None
            if source is None:
                errors.append((number, "Link the skill name directly to its GitHub SKILL.md file."))
                continue

            name = skill[1].replace("<wbr>", "").strip()
            if not name:
                errors.append((number, "Use the published skill name as the link label."))
            elif name.casefold() < previous_name.casefold():
                errors.append((number, f"Sort skills alphabetically. Move {name} before {previous_name}."))
            previous_name = name

            owner, repository, path = source.groups()
            source_key = (owner.casefold(), repository.casefold(), path)
            if source_key in sources:
                errors.append((number, f"This skill URL is already listed on line {sources[source_key]}."))
            else:
                sources[source_key] = number

            handle = cells[2].split(" · ", 1)[0]
            publisher = MARKDOWN_LINK.fullmatch(handle)
            publisher_repo = PUBLISHER_URL.fullmatch(publisher[2]) if publisher else None
            if (
                publisher_repo is None
                or publisher_repo[1].casefold() != owner.casefold()
                or publisher_repo[2].casefold() != repository.casefold()
                or publisher[1].replace("<wbr>", "").strip().casefold() != owner.casefold()
            ):
                errors.append((number, f"Link {owner} to https://github.com/{owner}/{repository} in the Publisher column."))

            records.append({
                "id": f"{owner}/{repository}/{name}",
                "category": target,
                "name": name,
                "owner": owner,
                "repository": repository,
                "source": skill[2],
                "author": re.sub(r'</?span(?: dir="rtl")?>|<wbr>', "", cells[2].partition(" · ")[2]),
                "description": cells[1].replace("<wbr>", "").replace(r"\|", "|"),
            })

        categories[target] = (title, len(skill_rows) - start)
        if len(skill_rows) == start:
            errors.append((header + 1, "Add at least one skill to this category."))

    for number, line in enumerate(lines, start=1):
        if number not in skill_rows and line.lstrip().startswith("| [") and "/SKILL.md)" in line:
            errors.append((number, "Place this skill row inside a catalog table."))

    check_navigation(lines, categories, len(skill_rows), errors)
    return records, len(skill_rows), sorted(errors)


def check_catalog(readme):
    _, count, errors = parse_catalog(readme)
    return count, errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("readme", nargs="?", type=Path, default=Path("README.md"))
    path = parser.parse_args().readme
    try:
        count, errors = check_catalog(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError) as error:
        print(f"{path}:1: Could not read the catalog. {error}", file=sys.stderr)
        return 1

    for line, message in errors:
        print(f"{path}:{line}: {message}", file=sys.stderr)
    if errors:
        return 1

    print(f"Catalog check passed for {count} skills.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
