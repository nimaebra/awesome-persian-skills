#!/usr/bin/env python3
"""Check the skill tables in the root README."""

import argparse
import re
import sys
from pathlib import Path


COLUMNS = ["Skill", "What it does", "Publisher"]
TOTAL = re.compile(r"\*\*(\d+) AI agent skills\*\*")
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


def check_catalog(readme):
    lines = list(markdown_lines(readme))
    errors = []
    skill_rows = set()
    sources = {}
    headers = [i for i, line in enumerate(lines) if table_cells(line) == COLUMNS]

    if not headers:
        errors.append((1, "Add a catalog table with the Skill, What it does, and Publisher columns."))

    for header in headers:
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

            skill = MARKDOWN_LINK.fullmatch(cells[0])
            source = SKILL_URL.fullmatch(skill[2]) if skill else None
            if source is None:
                errors.append((number, "Link the skill name directly to its GitHub SKILL.md file."))
                continue

            name = skill[1].strip()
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

            publisher = MARKDOWN_LINK.fullmatch(cells[2])
            publisher_repo = PUBLISHER_URL.fullmatch(publisher[2]) if publisher else None
            if (
                publisher_repo is None
                or publisher_repo[1].casefold() != owner.casefold()
                or publisher_repo[2].casefold() != repository.casefold()
                or publisher[1].strip().casefold() != owner.casefold()
            ):
                errors.append((number, f"Link {owner} to https://github.com/{owner}/{repository} in the Publisher column."))

    for number, line in enumerate(lines, start=1):
        if number not in skill_rows and line.lstrip().startswith("| [") and "/SKILL.md)" in line:
            errors.append((number, "Place this skill row inside a catalog table."))

    total = next(
        ((index, match) for index, line in enumerate(lines, start=1) if (match := TOTAL.search(line))),
        None,
    )
    if total is None:
        errors.append((1, f"Show the catalog total as **{len(skill_rows)} AI agent skills** near the top."))
    elif int(total[1][1]) != len(skill_rows):
        errors.append((total[0], f"Update the displayed total from {total[1][1]} to {len(skill_rows)}."))

    return len(skill_rows), sorted(errors)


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
