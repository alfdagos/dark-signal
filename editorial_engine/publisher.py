from __future__ import annotations

import json
import re
import unicodedata
from dataclasses import dataclass
from datetime import date, datetime, timezone
from pathlib import Path

from .sources import Candidate


ARTICLE_ASSETS = {
    "breach": ("assets/hardware.jpg", "Immagine illustrativa di circuiti e componenti di un server"),
    "machine": ("assets/datacenter.jpg", "Immagine illustrativa di un centro di elaborazione dati"),
    "watched": ("assets/surveillance.jpg", "Immagine illustrativa di telecamere su una facciata"),
    "manipulated": ("assets/hardware.jpg", "Immagine illustrativa di circuiti e componenti di un server"),
    "infrastructure": ("assets/datacenter.jpg", "Immagine illustrativa di un centro di elaborazione dati"),
    "underground": ("assets/hardware.jpg", "Immagine illustrativa di circuiti e componenti di un server"),
}
ARTICLE_CATEGORIES = tuple(ARTICLE_ASSETS)
CATEGORY_ALIASES = {"vulnerabilità": "breach"}
_EXTERNAL_LINK_PATTERN = re.compile(r"\]\(https?://", re.IGNORECASE)


@dataclass(frozen=True)
class ArticleDraft:
    title: str
    subtitle: str
    category: str
    excerpt: str
    body_markdown: str
    tags: tuple[str, ...]


def validate_draft(payload: dict[str, object]) -> ArticleDraft:
    text_fields = ("title", "subtitle", "category", "excerpt", "bodyMarkdown")
    values = {name: payload.get(name) for name in text_fields}
    if not all(isinstance(value, str) and value.strip() for value in values.values()):
        raise RuntimeError("The generated article is missing a required text field.")

    title = values["title"].strip()
    subtitle = values["subtitle"].strip()
    category = values["category"].strip()
    category = CATEGORY_ALIASES.get(category.casefold(), category)
    excerpt = values["excerpt"].strip()
    body_markdown = values["bodyMarkdown"].strip()

    title = title[:225].rstrip()
    subtitle = subtitle[:260].rstrip()
    excerpt = excerpt[:300].rstrip()

    if len(title) > 225 or len(subtitle) > 260 or len(excerpt) > 300:
        raise RuntimeError(
            f"Title={len(title)}/225, Subtitle={len(subtitle)}/260, Excerpt={len(excerpt)}/300"
        )
    if category not in ARTICLE_CATEGORIES:
        raise RuntimeError(f"The generated category is not supported by the site: {category}")

    words = re.findall(r"[\wÀ-ÿ]+", body_markdown, re.UNICODE)
    if len(words) < 150 or len(words) > 700:
        raise RuntimeError(f"The article body must contain 150-700 words; received {len(words)}.")
    if len(re.findall(r"^##\s+\S", body_markdown, re.MULTILINE)) < 2:
        raise RuntimeError("The article body must contain at least two Markdown section headings.")
    if _EXTERNAL_LINK_PATTERN.search(body_markdown):
        raise RuntimeError("The article body must not add unverified external links.")

    raw_tags = payload.get("tags")
    if not isinstance(raw_tags, list) or not 2 <= len(raw_tags) <= 6:
        raise RuntimeError("The generated article must contain 2-6 tags.")
    tags: list[str] = []
    for tag in raw_tags:
        if not isinstance(tag, str) or not tag.strip() or len(tag.strip()) > 40:
            raise RuntimeError("Article tags must be non-empty strings of at most 40 characters.")
        tags.append(tag.strip())

    return ArticleDraft(
        title=title,
        subtitle=subtitle,
        category=category,
        excerpt=excerpt,
        body_markdown=body_markdown,
        tags=tuple(tags),
    )


def slugify(title: str) -> str:
    normalized = unicodedata.normalize("NFKD", title).encode("ascii", "ignore").decode("ascii")
    slug = re.sub(r"[^a-z0-9]+", "-", normalized.lower()).strip("-")
    if not slug:
        raise RuntimeError("The generated title cannot be converted into a valid article slug.")
    return slug


def choose_output_path(title: str, source_date: str, output_directory: Path) -> Path:
    base_slug = slugify(title)
    date_prefix = date.fromisoformat(source_date).strftime("%Y%m%d")

    candidate = output_directory / f"{date_prefix}_{base_slug}.md"
    if not candidate.exists():
        return candidate

    suffix = 2
    while candidate.exists():
        candidate = output_directory / f"{date_prefix}_{base_slug}-{suffix}.md"
        suffix += 1
    return candidate


def _yaml_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def render_article(
    draft: ArticleDraft,
    candidate: Candidate,
    published_at: datetime,
    cover: tuple[str, str] | None = None,
) -> str:
    if published_at.tzinfo is None or published_at.utcoffset() != timezone.utc.utcoffset(published_at):
        raise RuntimeError("The editorial publication timestamp must be timezone-aware UTC.")
    try:
        source_date = date.fromisoformat(candidate.source_date)
    except ValueError as error:
        raise RuntimeError(f"Invalid source publication date: {candidate.source_date}") from error
    if source_date.isoformat() != candidate.source_date:
        raise RuntimeError(f"Invalid source publication date: {candidate.source_date}")

    image, image_alt = cover or ARTICLE_ASSETS[draft.category]
    timestamp = published_at.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    front_matter = [
        "---",
        f"title: {_yaml_string(draft.title)}",
        f"subtitle: {_yaml_string(draft.subtitle)}",
        f"category: {_yaml_string(draft.category)}",
        f"date: {_yaml_string(candidate.source_date)}",
        f"publishedAt: {_yaml_string(timestamp)}",
        f"excerpt: {_yaml_string(draft.excerpt)}",
        f"coverImage: {_yaml_string(image)}",
        f"imageAlt: {_yaml_string(image_alt)}",
        "sources:",
        f"  - title: {_yaml_string(candidate.title)}",
        f"    url: {_yaml_string(candidate.url)}",
        f"    publisher: {_yaml_string(candidate.publisher)}",
        f"    date: {_yaml_string(candidate.source_date)}",
        "tags:",
        *(f"  - {_yaml_string(tag)}" for tag in draft.tags),
        "---",
        "",
    ]
    return "\n".join(front_matter) + f"{draft.body_markdown}\n"
