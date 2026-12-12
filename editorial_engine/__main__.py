from __future__ import annotations

import argparse
import os
import sys
from datetime import datetime, timezone
from pathlib import Path

from .covers import choose_cover, load_covers, recent_cover_usage
from .model import review_article, select_candidate, write_article
from .publisher import choose_output_path, render_article, validate_draft
from .sources import (
    fetch_feed_candidates,
    find_duplicate,
    load_feeds,
    read_existing_articles,
)


ROOT = Path(__file__).resolve().parents[1]


def _write_github_output(output_path: Path) -> None:
    github_output = os.environ.get("GITHUB_OUTPUT")
    if not github_output:
        return
    try:
        relative_path = output_path.resolve().relative_to(ROOT).as_posix()
    except ValueError as error:
        raise RuntimeError("The workflow draft must be created inside the repository.") from error
    with Path(github_output).open("a", encoding="utf-8", newline="\n") as output:
        output.write(f"article_path={relative_path}\n")


def generate_draft(output_directory: Path, model: str) -> Path:
    api_key = os.environ.get("OPENROUTER_API_KEY", "")
    if not api_key.strip():
        raise RuntimeError("Set the OPENROUTER_API_KEY environment variable before generating a draft.")

    feed_warnings: list[str] = []
    feeds = load_feeds(ROOT / "editorial_engine" / "feeds.json", feed_warnings)
    now = datetime.now(timezone.utc)
    candidates, warnings = fetch_feed_candidates(
        feeds,
        ROOT / "content" / "articles",
        now,
    )
    for warning in (*feed_warnings, *warnings):
        print(f"Warning: {warning}", file=sys.stderr)
    if not candidates:
        raise RuntimeError("No accessible, recent, non-duplicate stories were found in the configured feeds.")

    selected_index = select_candidate(candidates, api_key, model)
    warning_count = len(warnings)
    existing_articles = read_existing_articles(output_directory, warnings)
    for warning in warnings[warning_count:]:
        print(f"Warning: {warning}", file=sys.stderr)

    candidate_indices = [selected_index, *(index for index in range(len(candidates)) if index != selected_index)]
    draft = None
    candidate = candidates[selected_index]
    candidate_failures: list[str] = []
    for candidate_index in candidate_indices:
        candidate = candidates[candidate_index]
        draft = None
        try:
            article_fields = write_article(candidate, api_key, model)
            reviewed_fields = review_article(candidate, article_fields, api_key, model)
            draft = validate_draft(reviewed_fields)
            if find_duplicate(draft.title, candidate.url, existing_articles):
                raise RuntimeError("The generated article duplicates an existing article.")
        except RuntimeError as error:
            candidate_failures.append(f"{candidate.publisher}: {error}")
            print(
                f"Warning: Skipping article from {candidate.publisher} ({candidate.url}): {error}",
                file=sys.stderr,
            )
            continue
        break

    if draft is None:
        details = "; ".join(candidate_failures)
        raise RuntimeError(f"Could not generate an acceptable draft from any eligible source story: {details}")

    output_directory.mkdir(parents=True, exist_ok=True)
    output_path = choose_output_path(draft.title, candidate.source_date, output_directory)
    cover_warnings: list[str] = []
    covers = load_covers(ROOT / "editorial_engine" / "covers.json", ROOT / "public", cover_warnings)
    for warning in cover_warnings:
        print(f"Warning: {warning}", file=sys.stderr)
    chosen = choose_cover(draft.category, covers, recent_cover_usage(output_directory))
    markdown = render_article(
        draft,
        candidate,
        datetime.now(timezone.utc),
        (chosen.file, chosen.alt) if chosen else None,
    )
    with output_path.open("x", encoding="utf-8", newline="\n") as output:
        output.write(markdown)
    _write_github_output(output_path)
    print(f"Draft created: {output_path}")
    print(f"Source: {candidate.url}")
    return output_path


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate one manually reviewed DARK SIGNAL article draft.")
    parser.add_argument(
        "--output-dir",
        default="content/articles",
        help="Directory for the generated Markdown draft (default: content/articles).",
    )
    parser.add_argument(
        "--model",
        default=os.environ.get("OPENROUTER_MODEL"),
        help="OpenRouter model identifier (defaults to OPENROUTER_MODEL).",
    )
    args = parser.parse_args()
    if not args.model:
        parser.error("Set OPENROUTER_MODEL or pass --model; the GitHub Action supplies this value.")

    output_directory = Path(args.output_dir)
    if not output_directory.is_absolute():
        output_directory = ROOT / output_directory

    try:
        generate_draft(output_directory, args.model)
    except (OSError, RuntimeError, ValueError) as error:
        print(f"Editorial draft generation failed: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
