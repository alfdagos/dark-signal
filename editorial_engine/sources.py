from __future__ import annotations

import html
import json
import re
from dataclasses import dataclass, replace
from datetime import datetime, timedelta, timezone
from difflib import SequenceMatcher
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from xml.etree import ElementTree


USER_AGENT = "DARK-SIGNAL-editorial-engine/0.1"
MAX_FEED_BYTES = 2_000_000
MAX_PAGE_BYTES = 2_000_000
MAX_SOURCE_CHARS = 12_000


@dataclass(frozen=True)
class Feed:
    name: str
    publisher: str
    domain: str
    url: str


@dataclass(frozen=True)
class Candidate:
    title: str
    url: str
    publisher: str
    source_date: str
    published_at: datetime
    summary: str
    source_text: str = ""


@dataclass(frozen=True)
class ExistingArticle:
    title: str
    source_urls: tuple[str, ...]


def load_feeds(path: Path, warnings: list[str]) -> list[Feed]:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        raise RuntimeError(f"Cannot read feed configuration at {path}: {error}") from error

    raw_feeds = data.get("feeds") if isinstance(data, dict) else None
    if not isinstance(raw_feeds, list) or not raw_feeds:
        raise RuntimeError(f"Feed configuration at {path} must contain a non-empty feeds list.")

    feeds: list[Feed] = []
    for index, raw_feed in enumerate(raw_feeds):
        try:
            if not isinstance(raw_feed, dict):
                raise RuntimeError(f"Feed entry {index + 1} must be an object.")
            values = (
                raw_feed.get("name"),
                raw_feed.get("publisher"),
                raw_feed.get("domain"),
                raw_feed.get("url"),
            )
            if not all(isinstance(value, str) and value.strip() for value in values):
                raise RuntimeError(f"Feed entry {index + 1} requires name, publisher, domain, and url.")
            feed = Feed(
                name=raw_feed["name"].strip(),
                publisher=raw_feed["publisher"].strip(),
                domain=raw_feed["domain"].strip().lower(),
                url=raw_feed["url"].strip(),
            )
            if not is_allowed_url(feed.url, feed.domain):
                raise RuntimeError(f"Feed URL must use HTTPS and belong to {feed.domain}: {feed.url}")
        except (RuntimeError, ValueError) as error:
            warnings.append(str(error))
            continue
        feeds.append(feed)
    if not feeds:
        raise RuntimeError(f"Feed configuration at {path} does not contain any valid feeds.")
    return feeds


def is_allowed_url(url: str, domain: str) -> bool:
    parsed = urlsplit(url)
    host = (parsed.hostname or "").lower()
    allowed_domain = domain.lower().lstrip(".")
    return (
        parsed.scheme == "https"
        and bool(host)
        and (host == allowed_domain or host.endswith(f".{allowed_domain}"))
        and parsed.username is None
        and parsed.password is None
    )


class _DomainRedirectHandler(HTTPRedirectHandler):
    def __init__(self, domain: str) -> None:
        super().__init__()
        self.domain = domain

    def redirect_request(self, request, response, code, message, headers, new_url):
        if not is_allowed_url(new_url, self.domain):
            raise HTTPError(new_url, code, "Redirect left the configured source domain", headers, response)
        return super().redirect_request(request, response, code, message, headers, new_url)


def fetch_url(url: str, domain: str, max_bytes: int, timeout: int = 20) -> tuple[bytes, str]:
    if not is_allowed_url(url, domain):
        raise RuntimeError(f"Refusing to fetch a URL outside the configured HTTPS domain {domain}: {url}")

    request = Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "application/rss+xml, application/atom+xml, text/html, application/xml;q=0.9, */*;q=0.5",
        },
    )
    opener = build_opener(_DomainRedirectHandler(domain))
    try:
        with opener.open(request, timeout=timeout) as response:
            if not is_allowed_url(response.geturl(), domain):
                raise RuntimeError(f"Source redirected outside the configured domain {domain}: {url}")
            body = response.read(max_bytes + 1)
            if len(body) > max_bytes:
                raise RuntimeError(f"Source response exceeded the {max_bytes}-byte limit: {url}")
            return body, response.headers.get_content_charset() or "utf-8"
    except HTTPError as error:
        raise RuntimeError(f"Source returned HTTP {error.code}: {url}") from error
    except URLError as error:
        raise RuntimeError(f"Could not fetch source {url}: {error.reason}") from error
    except TimeoutError as error:
        raise RuntimeError(f"Timed out while fetching source {url}") from error


def _local_name(tag: str) -> str:
    return tag.rsplit("}", 1)[-1].lower()


def _child_text(element: ElementTree.Element, names: set[str]) -> str:
    for child in element:
        if _local_name(child.tag) in names:
            return "".join(child.itertext()).strip()
    return ""


def _publication_date_text(element: ElementTree.Element) -> str:
    for name in ("pubdate", "published", "date", "issued", "updated"):
        value = _child_text(element, {name})
        if value:
            return value
    return ""


def _entry_link(element: ElementTree.Element) -> str:
    links = [child for child in element if _local_name(child.tag) == "link"]
    for link in links:
        if link.attrib.get("rel", "alternate") == "alternate":
            href = link.attrib.get("href")
            if href:
                return href.strip()
            if link.text:
                return link.text.strip()
    if links:
        link = links[0]
        return (link.attrib.get("href") or link.text or "").strip()
    return ""


def _parse_publication_date(value: str) -> datetime | None:
    if not value:
        return None
    try:
        parsed = parsedate_to_datetime(value)
    except (TypeError, ValueError, OverflowError):
        try:
            parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        except ValueError:
            return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed


class _VisibleTextParser(HTMLParser):
    _blocked_tags = {"script", "style", "noscript", "svg", "header", "footer", "nav", "form"}
    _block_tags = {"article", "br", "div", "h1", "h2", "h3", "li", "p", "section"}

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: list[str] = []
        self.blocked_depth = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag in self._blocked_tags:
            self.blocked_depth += 1
        elif tag in self._block_tags and self.blocked_depth == 0:
            self.parts.append(" ")

    def handle_endtag(self, tag: str) -> None:
        if tag in self._blocked_tags and self.blocked_depth > 0:
            self.blocked_depth -= 1
        elif tag in self._block_tags and self.blocked_depth == 0:
            self.parts.append(" ")

    def handle_data(self, data: str) -> None:
        if self.blocked_depth == 0:
            self.parts.append(data)


def extract_visible_text(markup: str) -> str:
    parser = _VisibleTextParser()
    parser.feed(markup)
    parser.close()
    return re.sub(r"\s+", " ", html.unescape(" ".join(parser.parts))).strip()


def parse_feed(xml_text: str, feed: Feed, warnings: list[str] | None = None) -> list[Candidate]:
    notices = warnings if warnings is not None else []
    try:
        root = ElementTree.fromstring(xml_text)
    except ElementTree.ParseError as error:
        raise RuntimeError(f"Invalid XML in feed {feed.url}: {error}") from error

    entries = [element for element in root.iter() if _local_name(element.tag) in {"item", "entry"}]
    candidates: list[Candidate] = []
    for index, entry in enumerate(entries):
        title = _child_text(entry, {"title"})
        url = _entry_link(entry)
        summary_markup = _child_text(entry, {"description", "summary", "encoded", "content"})
        date_text = _publication_date_text(entry)
        published = _parse_publication_date(date_text)

        if not title or not url or published is None:
            notices.append(f"Skipped incomplete item {index + 1} in {feed.name}.")
            continue
        if not is_allowed_url(url, feed.domain):
            notices.append(f"Skipped item outside {feed.domain}: {url}")
            continue

        summary = extract_visible_text(summary_markup)[:2_000]
        candidates.append(
            Candidate(
                title=title,
                url=url,
                publisher=feed.publisher,
                source_date=published.date().isoformat(),
                published_at=published.astimezone(timezone.utc),
                summary=summary,
            )
        )
    return candidates


def fetch_feed_candidates(
    feeds: list[Feed],
    article_directory: Path,
    now: datetime,
    lookback_days: int = 120,
    max_candidates: int = 12,
    max_per_publisher: int = 2,
) -> tuple[list[Candidate], list[str]]:
    warnings: list[str] = []
    existing = read_existing_articles(article_directory, warnings)
    cutoff = now.astimezone(timezone.utc) - timedelta(days=lookback_days)
    candidates: list[Candidate] = []

    for feed in feeds:
        try:
            body, charset = fetch_url(feed.url, feed.domain, MAX_FEED_BYTES)
            candidates.extend(parse_feed(body.decode(charset, errors="replace"), feed, warnings))
        except (RuntimeError, LookupError, OSError) as error:
            warnings.append(f"Could not read feed {feed.name}: {error}")

    unique_candidates: list[Candidate] = []
    publisher_counts: dict[str, int] = {}
    for candidate in sorted(candidates, key=lambda item: item.published_at, reverse=True):
        if candidate.published_at > now.astimezone(timezone.utc) or candidate.published_at < cutoff:
            continue
        if publisher_counts.get(candidate.publisher, 0) >= max_per_publisher:
            continue
        if find_duplicate(candidate.title, candidate.url, existing):
            continue
        if find_duplicate(candidate.title, candidate.url, unique_candidates):
            continue
        unique_candidates.append(candidate)
        publisher_counts[candidate.publisher] = publisher_counts.get(candidate.publisher, 0) + 1
        if len(unique_candidates) >= max_candidates:
            break

    with_source_text: list[Candidate] = []
    for candidate in unique_candidates:
        feed = next((item for item in feeds if is_allowed_url(candidate.url, item.domain)), None)
        if feed is None:
            warnings.append(f"Could not identify the configured publisher for {candidate.url}")
            continue
        try:
            body, charset = fetch_url(candidate.url, feed.domain, MAX_PAGE_BYTES)
            page_text = extract_visible_text(body.decode(charset, errors="replace"))[:MAX_SOURCE_CHARS]
        except (RuntimeError, LookupError, OSError) as error:
            warnings.append(f"Could not read article from {feed.name} ({candidate.url}): {error}")
            continue

        if len(page_text) < 250 and len(candidate.summary) < 250:
            warnings.append(f"Source page did not provide enough readable text: {candidate.url}")
            continue
        evidence = "\n\n".join(
            section for section in (candidate.summary, page_text) if section
        )[:MAX_SOURCE_CHARS]
        with_source_text.append(replace(candidate, source_text=evidence))
    return with_source_text, warnings


def read_existing_articles(
    directory: Path,
    warnings: list[str],
) -> list[ExistingArticle]:
    if not directory.exists():
        return []
    articles: list[ExistingArticle] = []
    title_pattern = re.compile(r'^title:\s*(?:"((?:\\.|[^"])*)"|\'(.*)\'|(.*))\s*$', re.MULTILINE)
    url_pattern = re.compile(r"^\s*url:\s*[\"']?(https://[^\"'\s]+)", re.MULTILINE)
    try:
        paths = directory.glob("*.md")
        for path in paths:
            try:
                text = path.read_text(encoding="utf-8")
                title_match = title_pattern.search(text)
                if not title_match:
                    continue
                double_quoted_title = title_match.group(1)
                if double_quoted_title is not None:
                    title_value = json.loads(f'"{double_quoted_title}"')
                else:
                    title_value = (title_match.group(2) or title_match.group(3) or "").strip()
            except (OSError, UnicodeError, json.JSONDecodeError) as error:
                warnings.append(f"Could not read existing article {path}: {error}")
                continue
            articles.append(
                ExistingArticle(
                    title=title_value,
                    source_urls=tuple(
                        normalize_url(match.group(1).rstrip(","))
                        for match in url_pattern.finditer(text)
                    ),
                )
            )
    except OSError as error:
        warnings.append(f"Could not list existing articles in {directory}: {error}")
        return articles
    return articles


def normalize_url(url: str) -> str:
    parsed = urlsplit(url.strip())
    host = (parsed.hostname or "").lower()
    if host.startswith("www."):
        host = host[4:]
    query = [
        (key, value)
        for key, value in parse_qsl(parsed.query, keep_blank_values=True)
        if not key.lower().startswith("utm_") and key.lower() not in {"fbclid", "gclid", "ref"}
    ]
    return urlunsplit((parsed.scheme.lower(), host, parsed.path.rstrip("/"), urlencode(query), ""))


def _normalized_title(title: str) -> str:
    import unicodedata

    ascii_title = unicodedata.normalize("NFKD", title).encode("ascii", "ignore").decode("ascii")
    return re.sub(r"[^a-z0-9]+", " ", ascii_title.lower()).strip()


def find_duplicate(title: str, url: str, existing: list[ExistingArticle] | list[Candidate]) -> bool:
    normalized_url = normalize_url(url)
    normalized_title = _normalized_title(title)
    for article in existing:
        if isinstance(article, ExistingArticle):
            article_urls = article.source_urls
            article_title = article.title
        else:
            article_urls = (article.url,)
            article_title = article.title
        if normalized_url and any(normalize_url(article_url) == normalized_url for article_url in article_urls):
            return True
        existing_title = _normalized_title(article_title)
        if normalized_title and existing_title and SequenceMatcher(None, normalized_title, existing_title).ratio() >= 0.9:
            return True
    return False
