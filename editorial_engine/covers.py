from __future__ import annotations

import json
import re
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Cover:
    file: str
    alt: str
    categories: tuple[str, ...]


_COVER_PATH = re.compile(r"^assets/[A-Za-z0-9._/-]+$")


def load_covers(manifest: Path, public_root: Path, warnings: list[str]) -> list[Cover]:
    """Read covers.json; skip entries that are malformed or whose image file is missing."""
    try:
        data = json.loads(manifest.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        warnings.append(f"Could not read cover manifest {manifest}: {error}")
        return []

    covers: list[Cover] = []
    for entry in data.get("covers", []) if isinstance(data, dict) else []:
        try:
            file, alt, categories = entry["file"], entry["alt"], entry["categories"]
        except (KeyError, TypeError):
            warnings.append(f"Skipping malformed cover entry: {entry!r}")
            continue
        if (
            not isinstance(file, str)
            or not _COVER_PATH.match(file)
            or not isinstance(alt, str)
            or not alt.strip()
            or not isinstance(categories, list)
            or not all(isinstance(item, str) for item in categories)
        ):
            warnings.append(f"Skipping invalid cover entry: {entry!r}")
            continue
        if not (public_root / file).is_file():
            warnings.append(f"Skipping cover {file}: file not found under {public_root}.")
            continue
        covers.append(Cover(file=file, alt=alt.strip(), categories=tuple(categories)))
    return covers


def recent_cover_usage(articles_directory: Path) -> list[str]:
    """Cover paths used by existing articles, most recently published first."""
    entries: list[tuple[str, str]] = []
    if not articles_directory.exists():
        return []
    for path in articles_directory.glob("*.md"):
        try:
            text = path.read_text(encoding="utf-8")
        except (OSError, UnicodeError):
            continue
        cover = re.search(r"^coverImage:\s*[\"']?([^\"'\s]+)", text, re.MULTILINE)
        published = re.search(r"^publishedAt:\s*[\"']?([^\"'\s]+)", text, re.MULTILINE)
        if cover:
            entries.append((published.group(1) if published else "", cover.group(1)))
    entries.sort(key=lambda item: item[0], reverse=True)
    return [cover for _, cover in entries]


def choose_cover(category: str, covers: list[Cover], usage: list[str]) -> Cover | None:
    """Pick the cover for the category that was used least recently (never used wins)."""
    pool = [cover for cover in covers if category in cover.categories]
    if not pool:
        return None

    def staleness(cover: Cover) -> int:
        # Never used -> larger than any index; otherwise older use -> larger index.
        return usage.index(cover.file) if cover.file in usage else len(usage) + 1

    # max() returns the first maximal item, so manifest order breaks ties.
    return max(pool, key=staleness)
