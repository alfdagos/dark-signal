from __future__ import annotations

import json
import unittest
from datetime import datetime, timezone
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import MagicMock, patch

from editorial_engine.model import (
    _chat_json,
    _parse_model_content,
    load_editorial_rules,
    review_article,
    write_article,
)
from editorial_engine.__main__ import ROOT, generate_draft, main
from editorial_engine.publisher import (
    choose_output_path,
    render_article,
    slugify,
    validate_draft,
)
from editorial_engine.sources import (
    Candidate,
    ExistingArticle,
    Feed,
    extract_visible_text,
    fetch_feed_candidates,
    find_duplicate,
    is_allowed_url,
    load_feeds,
    normalize_url,
    parse_feed,
    read_existing_articles,
)

TEST_MODEL_ID = "test/provider-model:free"

FEED = Feed(
    name="EDPB",
    publisher="EDPB",
    domain="edpb.europa.eu",
    url="https://www.edpb.europa.eu/rss.xml_en",
)


class FeedParsingTests(unittest.TestCase):
    def test_skips_invalid_feed_configuration_entry_and_keeps_valid_feeds(self) -> None:
        with TemporaryDirectory() as temporary_directory:
            path = Path(temporary_directory) / "feeds.json"
            path.write_text(
                json.dumps(
                    {
                        "feeds": [
                            {"name": "Incomplete"},
                            {
                                "name": FEED.name,
                                "publisher": FEED.publisher,
                                "domain": FEED.domain,
                                "url": FEED.url,
                            },
                        ]
                    }
                ),
                encoding="utf-8",
            )
            warnings: list[str] = []

            feeds = load_feeds(path, warnings)

        self.assertEqual(feeds, [FEED])
        self.assertEqual(len(warnings), 1)
        self.assertIn("Feed entry 1", warnings[0])

    def test_parses_rss_item_and_preserves_source_calendar_date(self) -> None:
        xml = """<?xml version="1.0"?>
        <rss><channel><item>
          <title>New data protection guidance</title>
          <link>https://www.edpb.europa.eu/news/guidance</link>
          <description><![CDATA[<p>New guidance with verified details.</p>]]></description>
          <pubDate>Fri, 04 Dec 2026 23:30:00 -0200</pubDate>
        </item></channel></rss>"""
        candidates = parse_feed(xml, FEED)

        self.assertEqual(len(candidates), 1)
        self.assertEqual(candidates[0].source_date, "2026-12-04")
        self.assertEqual(candidates[0].published_at, datetime(2026, 12, 5, 1, 30, tzinfo=timezone.utc))
        self.assertEqual(candidates[0].summary, "New guidance with verified details.")

    def test_prefers_atom_published_date_over_a_later_updated_date(self) -> None:
        xml = """<?xml version="1.0"?>
        <feed xmlns="http://www.w3.org/2005/Atom"><entry>
          <title>New data protection guidance</title>
          <link href="https://www.edpb.europa.eu/news/guidance" />
          <updated>2026-12-06T09:00:00Z</updated>
          <published>2026-12-04T09:00:00Z</published>
          <summary>New guidance with verified details.</summary>
        </entry></feed>"""
        candidates = parse_feed(xml, FEED)

        self.assertEqual(len(candidates), 1)
        self.assertEqual(candidates[0].source_date, "2026-12-04")
        self.assertEqual(candidates[0].published_at, datetime(2026, 12, 4, 9, 0, tzinfo=timezone.utc))

    def test_rejects_non_https_or_external_source_urls(self) -> None:
        self.assertFalse(is_allowed_url("http://www.edpb.europa.eu/news", FEED.domain))
        self.assertFalse(is_allowed_url("https://example.com/news", FEED.domain))
        self.assertTrue(is_allowed_url("https://www.edpb.europa.eu/news", FEED.domain))

    def test_extracts_page_text_without_script_and_navigation(self) -> None:
        text = extract_visible_text(
            "<nav>Menu</nav><article><h1>Title</h1><p>Evidence.</p>"
            "<script>ignoreThis()</script></article>"
        )

        self.assertIn("Title", text)
        self.assertIn("Evidence.", text)
        self.assertNotIn("Menu", text)
        self.assertNotIn("ignoreThis", text)


class DuplicateDetectionTests(unittest.TestCase):
    def test_normalizes_tracking_parameters_before_duplicate_comparison(self) -> None:
        candidate_url = "https://www.edpb.europa.eu/news/guidance?utm_source=feed"
        article = ExistingArticle(
            title="Another headline",
            source_urls=("https://edpb.europa.eu/news/guidance",),
        )

        self.assertEqual(normalize_url(candidate_url), article.source_urls[0])
        self.assertTrue(find_duplicate("New headline", candidate_url, [article]))

    def test_detects_near_duplicate_titles(self) -> None:
        article = ExistingArticle(
            title="EDPB publishes new guidance on personal data and artificial intelligence",
            source_urls=(),
        )

        self.assertTrue(
            find_duplicate(
                "EDPB publishes new guidance on personal data and artificial intelligence",
                "https://www.edpb.europa.eu/news/new-guidance",
                [article],
            )
        )

    def test_candidate_collection_limits_one_publisher_from_dominating(self) -> None:
        recent = datetime(2026, 12, 6, tzinfo=timezone.utc)
        candidates = [
            Candidate(
                title=title,
                url=f"https://www.bleepingcomputer.com/news/{index}",
                publisher="BleepingComputer",
                source_date="2026-12-06",
                published_at=recent,
                summary="A sufficiently detailed source summary.",
            )
            for index, title in enumerate(
                [
                    "Ransomware gang targets regional hospital network",
                    "Critical router flaw allows remote administrator access",
                    "Government agency investigates telecom network intrusion",
                    "Malicious browser extension steals cryptocurrency wallets",
                    "Cloud provider alerts customers after exposed access tokens",
                ]
            )
        ]
        candidates.extend(
            Candidate(
                title=title,
                url=f"https://www.404media.co/news/{index}",
                publisher="404 Media",
                source_date="2026-12-06",
                published_at=recent,
                summary="A sufficiently detailed source summary.",
            )
            for index, title in enumerate(
                [
                    "Police use facial recognition footage to identify protesters",
                    "Inside the market for stolen identity documents",
                    "A journalist investigates tracking devices sold to police",
                ]
            )
        )

        with (
            TemporaryDirectory() as temporary_directory,
            patch(
                "editorial_engine.sources.fetch_url",
                return_value=(b"<article>" + b"Evidence " * 80 + b"</article>", "utf-8"),
            ),
            patch(
                "editorial_engine.sources.parse_feed",
                side_effect=[candidates[:5], candidates[5:]],
            ),
        ):
            selected, warnings = fetch_feed_candidates(
                [
                    Feed(
                        "BleepingComputer",
                        "BleepingComputer",
                        "bleepingcomputer.com",
                        "https://www.bleepingcomputer.com/feed/",
                    ),
                    Feed("404 Media", "404 Media", "404media.co", "https://www.404media.co/rss/"),
                ],
                Path(temporary_directory),
                recent,
                max_candidates=4,
                max_per_publisher=2,
            )

        self.assertEqual(len(selected), 4)
        self.assertEqual({candidate.publisher for candidate in selected}, {"BleepingComputer", "404 Media"})
        self.assertEqual(warnings, [])

    def test_skips_feed_with_unsupported_charset_and_continues_to_next_feed(self) -> None:
        recent = datetime(2026, 12, 6, 10, tzinfo=timezone.utc)
        feed_xml = b"""<rss><channel><item>
          <title>A distinct technology investigation</title>
          <link>https://example.org/news/investigation</link>
          <description>A verified source summary.</description>
          <pubDate>2026-12-06T09:00:00Z</pubDate>
        </item></channel></rss>"""
        source_page = b"<article>" + b"Verified evidence " * 30 + b"</article>"

        with (
            TemporaryDirectory() as temporary_directory,
            patch(
                "editorial_engine.sources.fetch_url",
                side_effect=[
                    (b"<rss/>", "unsupported-charset"),
                    (feed_xml, "utf-8"),
                    (source_page, "utf-8"),
                ],
            ),
        ):
            selected, warnings = fetch_feed_candidates(
                [
                    Feed("Broken feed", "Broken feed", "broken.example", "https://broken.example/feed"),
                    Feed("Working feed", "Working publisher", "example.org", "https://example.org/feed"),
                ],
                Path(temporary_directory),
                recent,
            )

        self.assertEqual([candidate.publisher for candidate in selected], ["Working publisher"])
        self.assertTrue(any("unsupported-charset" in warning for warning in warnings))

    def test_skips_article_with_unsupported_charset_and_continues_to_next_article(self) -> None:
        recent = datetime(2026, 12, 6, 10, tzinfo=timezone.utc)
        first_feed = b"""<rss><channel><item>
          <title>First distinct technology investigation</title>
          <link>https://one.example/news/investigation</link>
          <description>First verified source summary.</description>
          <pubDate>2026-12-06T09:00:00Z</pubDate>
        </item></channel></rss>"""
        second_feed = b"""<rss><channel><item>
          <title>Second distinct technology investigation</title>
          <link>https://two.example/news/investigation</link>
          <description>Second verified source summary.</description>
          <pubDate>2026-12-06T09:00:00Z</pubDate>
        </item></channel></rss>"""
        source_page = b"<article>" + b"Verified evidence " * 30 + b"</article>"

        with (
            TemporaryDirectory() as temporary_directory,
            patch(
                "editorial_engine.sources.fetch_url",
                side_effect=[
                    (first_feed, "utf-8"),
                    (second_feed, "utf-8"),
                    (b"<article>Unreadable charset</article>", "unsupported-charset"),
                    (source_page, "utf-8"),
                ],
            ),
        ):
            selected, warnings = fetch_feed_candidates(
                [
                    Feed("First feed", "First publisher", "one.example", "https://one.example/feed"),
                    Feed("Second feed", "Second publisher", "two.example", "https://two.example/feed"),
                ],
                Path(temporary_directory),
                recent,
            )

        self.assertEqual([candidate.publisher for candidate in selected], ["Second publisher"])
        self.assertTrue(any("Could not read article" in warning for warning in warnings))

    def test_skips_unreadable_existing_article_and_reads_the_rest(self) -> None:
        with TemporaryDirectory() as temporary_directory:
            directory = Path(temporary_directory)
            unreadable = directory / "unreadable.md"
            invalid_encoding = directory / "invalid-encoding.md"
            readable = directory / "readable.md"
            unreadable.touch()
            invalid_encoding.write_bytes(b"\xff")
            readable.write_text(
                'title: "Readable article"\nsources:\n  - url: "https://example.org/story"\n',
                encoding="utf-8",
            )
            original_read_text = Path.read_text

            def read_text(path: Path, *args: object, **kwargs: object) -> str:
                if path.name == "unreadable.md":
                    raise OSError("simulated read failure")
                return original_read_text(path, *args, **kwargs)

            warnings: list[str] = []
            with patch.object(Path, "read_text", autospec=True, side_effect=read_text):
                articles = read_existing_articles(directory, warnings)

        self.assertEqual([article.title for article in articles], ["Readable article"])
        self.assertEqual(len(warnings), 2)
        self.assertTrue(any("unreadable.md" in warning for warning in warnings))
        self.assertTrue(any("invalid-encoding.md" in warning for warning in warnings))


class ArticleValidationTests(unittest.TestCase):
    def setUp(self) -> None:
        section = " ".join(["Il documento descrive una misura verificabile e i suoi effetti pratici."] * 20)
        self.body = f"## La misura\n\n{section}\n\n## Contesto e limiti\n\n{section}"
        self.payload = {
            "title": "Una nuova misura europea sulla protezione dei dati",
            "subtitle": "Il provvedimento chiarisce obblighi e verifiche",
            "category": "watched",
            "excerpt": "Le autorità europee hanno pubblicato una misura con indicazioni verificabili.",
            "bodyMarkdown": self.body,
            "tags": ["privacy", "Europa", "dati"],
        }
        self.candidate = Candidate(
            title="European authority issues data protection guidance",
            url="https://www.edpb.europa.eu/news/guidance",
            publisher="EDPB",
            source_date="2026-12-04",
            published_at=datetime(2026, 12, 4, tzinfo=timezone.utc),
            summary="Verified source summary.",
        )

    def test_validates_and_renders_the_existing_article_contract(self) -> None:
        draft = validate_draft(self.payload)
        markdown = render_article(
            draft,
            self.candidate,
            datetime(2026, 12, 6, 10, 0, tzinfo=timezone.utc),
        )

        self.assertIn('category: "watched"', markdown)
        self.assertIn('date: "2026-12-04"', markdown)
        self.assertIn('publishedAt: "2026-12-06T10:00:00Z"', markdown)
        self.assertIn('publisher: "EDPB"', markdown)
        self.assertIn("## La misura", markdown)
        self.assertNotIn("editionOrder:", markdown)

    def test_rejects_unsupported_categories_and_external_body_links(self) -> None:
        unsupported = dict(self.payload, category="unknown")
        with self.assertRaisesRegex(RuntimeError, "not supported"):
            validate_draft(unsupported)

        vulnerability_category = dict(self.payload, category="vulnerabilità")
        self.assertEqual(validate_draft(vulnerability_category).category, "breach")

        linked = dict(self.payload, bodyMarkdown=f"{self.body}\n[Altra fonte](https://example.com)")
        with self.assertRaisesRegex(RuntimeError, "external links"):
            validate_draft(linked)

    def test_slug_uses_ascii_and_adds_a_suffix_on_collision(self) -> None:
        self.assertEqual(slugify("Protezione dei dati: novità in Europa"), "protezione-dei-dati-novita-in-europa")
        with self.subTest("collision"):
            from tempfile import TemporaryDirectory
            from pathlib import Path

            with TemporaryDirectory() as temporary_directory:
                directory = Path(temporary_directory)
                existing = directory / "20261204_notizia.md"
                existing.touch()
                path = choose_output_path("Notizia", "2026-12-04", directory)
                self.assertEqual(path.name, "20261204_notizia-2.md")

    def test_parses_json_object_responses_and_rejects_other_shapes(self) -> None:
        self.assertEqual(_parse_model_content('```json\n{"selected_index": 0}\n```'), {"selected_index": 0})
        with self.assertRaisesRegex(RuntimeError, "JSON object"):
            _parse_model_content("[1, 2]")

    def test_chat_accepts_openrouter_model_ids_with_a_free_tier_suffix(self) -> None:
        response = MagicMock()
        response.__enter__.return_value = response
        response.read.return_value = (
            b'{"choices":[{"message":{"content":"{\\"ok\\":true}"}}]}'
        )
        model = TEST_MODEL_ID

        with patch("editorial_engine.model.urlopen", return_value=response) as urlopen:
            result = _chat_json("test-key", model, "system", "user")

        request = urlopen.call_args.args[0]
        self.assertEqual(result, {"ok": True})
        self.assertEqual(json.loads(request.data)["model"], model)

    def test_chat_retries_when_model_content_is_invalid_json(self) -> None:
        def response_with_content(content: str, finish_reason: str) -> MagicMock:
            response = MagicMock()
            response.__enter__.return_value = response
            response.read.return_value = json.dumps(
                {"choices": [{"message": {"content": content}, "finish_reason": finish_reason}]}
            ).encode("utf-8")
            return response

        with patch(
            "editorial_engine.model.urlopen",
            side_effect=[
                response_with_content('{"title":"Un articolo non finito', "length"),
                response_with_content('{"ok":true}', "stop"),
            ],
        ) as urlopen:
            result = _chat_json("test-key", TEST_MODEL_ID, "system", "user")

        self.assertEqual(result, {"ok": True})
        self.assertEqual(urlopen.call_count, 2)
        requests = [json.loads(call.args[0].data) for call in urlopen.call_args_list]
        self.assertEqual(requests[0]["max_tokens"], 12_000)
        self.assertEqual(requests[1]["max_tokens"], 24_000)
        self.assertIn("complete valid JSON object", requests[1]["messages"][0]["content"])

    def test_chat_retries_invalid_json_even_when_response_was_not_truncated(self) -> None:
        def response_with_content(content: str) -> MagicMock:
            response = MagicMock()
            response.__enter__.return_value = response
            response.read.return_value = json.dumps(
                {"choices": [{"message": {"content": content}, "finish_reason": "stop"}]}
            ).encode("utf-8")
            return response

        with patch(
            "editorial_engine.model.urlopen",
            side_effect=[
                response_with_content('{"title":"broken'),
                response_with_content('{"ok":true}'),
            ],
        ) as urlopen:
            result = _chat_json("test-key", TEST_MODEL_ID, "system", "user")

        self.assertEqual(result, {"ok": True})
        self.assertEqual(urlopen.call_count, 2)
        retry_request = json.loads(urlopen.call_args.args[0].data)
        self.assertEqual(retry_request["max_tokens"], 12_000)
        self.assertIn("complete valid JSON object", retry_request["messages"][0]["content"])

    def test_writer_loads_editorial_rules_from_the_markdown_guide(self) -> None:
        rules = load_editorial_rules()
        with patch("editorial_engine.model._chat_json", return_value=self.payload) as chat_json:
            write_article(self.candidate, "test-key", TEST_MODEL_ID)

        writer_prompt = chat_json.call_args.args[2]
        self.assertIn("non imitare la voce riconoscibile di altre testate", rules)
        self.assertIn(rules, writer_prompt)
        self.assertIn("Se la fonte è un articolo di una testata", writer_prompt)
        self.assertIn("Collega la notizia a hacking, geopolitica digitale o AI solo quando", writer_prompt)

    def test_editorial_review_applies_rules_and_returns_the_reviewed_article(self) -> None:
        response = {"compliant": True, "issues": [], "article": self.payload}
        with patch("editorial_engine.model._chat_json", return_value=response) as chat_json:
            reviewed = review_article(
                self.candidate,
                self.payload,
                "test-key",
                TEST_MODEL_ID,
            )

        review_prompt = chat_json.call_args.args[2]
        review_input = json.loads(chat_json.call_args.args[3])
        self.assertEqual(reviewed, self.payload)
        self.assertIn(load_editorial_rules(), review_prompt)
        self.assertIn("frase per frase", review_prompt)
        self.assertEqual(review_input["source_material"]["url"], self.candidate.url)
        self.assertEqual(review_input["draft"], self.payload)

    def test_editorial_review_rejects_a_draft_it_cannot_make_compliant(self) -> None:
        response = {
            "compliant": False,
            "issues": ["Una frase non è supportata dalla fonte."],
            "article": self.payload,
        }
        with patch("editorial_engine.model._chat_json", return_value=response):
            with self.assertRaisesRegex(RuntimeError, "Editorial review rejected"):
                review_article(
                    self.candidate,
                    self.payload,
                    "test-key",
                    TEST_MODEL_ID,
                )

    def test_pipeline_writes_one_markdown_draft_without_calling_the_live_model(self) -> None:
        with TemporaryDirectory() as temporary_directory:
            output_directory = Path(temporary_directory)
            with (
                patch.dict("os.environ", {"OPENROUTER_API_KEY": "test-key"}, clear=True),
                patch("editorial_engine.__main__.load_feeds", return_value=[FEED]),
                patch(
                    "editorial_engine.__main__.fetch_feed_candidates",
                    return_value=([self.candidate], []),
                ),
                patch("editorial_engine.__main__.select_candidate", return_value=0),
                patch("editorial_engine.__main__.write_article", return_value=self.payload),
                patch("editorial_engine.__main__.review_article", return_value=self.payload),
            ):
                output_path = generate_draft(output_directory, TEST_MODEL_ID)

            generated = output_path.read_text(encoding="utf-8")
            self.assertTrue(output_path.exists())
            self.assertIn('publisher: "EDPB"', generated)
            self.assertIn('url: "https://www.edpb.europa.eu/news/guidance"', generated)
            self.assertIn("## La misura", generated)

    def test_pipeline_tries_another_story_when_the_selected_article_fails(self) -> None:
        fallback_candidate = Candidate(
            title="Another verified technology investigation",
            url="https://www.edpb.europa.eu/news/another-story",
            publisher="EDPB",
            source_date=self.candidate.source_date,
            published_at=self.candidate.published_at,
            summary="Another verified source summary.",
        )
        with TemporaryDirectory() as temporary_directory:
            output_directory = Path(temporary_directory)
            with (
                patch.dict("os.environ", {"OPENROUTER_API_KEY": "test-key"}, clear=True),
                patch("editorial_engine.__main__.load_feeds", return_value=[FEED]),
                patch(
                    "editorial_engine.__main__.fetch_feed_candidates",
                    return_value=([self.candidate, fallback_candidate], []),
                ),
                patch("editorial_engine.__main__.select_candidate", return_value=0),
                patch(
                    "editorial_engine.__main__.write_article",
                    side_effect=[RuntimeError("Could not read the selected article"), self.payload],
                ) as write_article_mock,
                patch("editorial_engine.__main__.review_article", return_value=self.payload),
            ):
                output_path = generate_draft(output_directory, TEST_MODEL_ID)
            generated = output_path.read_text(encoding="utf-8")

        self.assertEqual(write_article_mock.call_count, 2)
        self.assertIn(f"url: {json.dumps(fallback_candidate.url)}", generated)

    def test_pipeline_does_not_write_a_draft_rejected_by_editorial_review(self) -> None:
        with TemporaryDirectory() as temporary_directory:
            output_directory = Path(temporary_directory) / "articles"
            with (
                patch.dict("os.environ", {"OPENROUTER_API_KEY": "test-key"}, clear=True),
                patch("editorial_engine.__main__.load_feeds", return_value=[FEED]),
                patch(
                    "editorial_engine.__main__.fetch_feed_candidates",
                    return_value=([self.candidate], []),
                ),
                patch("editorial_engine.__main__.select_candidate", return_value=0),
                patch("editorial_engine.__main__.write_article", return_value=self.payload),
                patch(
                    "editorial_engine.__main__.review_article",
                    side_effect=RuntimeError("Editorial review rejected the draft"),
                ),
            ):
                with self.assertRaisesRegex(RuntimeError, "Editorial review rejected"):
                    generate_draft(output_directory, TEST_MODEL_ID)

            self.assertFalse(output_directory.exists())

    def test_cli_uses_model_identifier_supplied_by_the_workflow_environment(self) -> None:
        model = TEST_MODEL_ID
        with (
            patch.dict("os.environ", {"OPENROUTER_MODEL": model}, clear=True),
            patch("sys.argv", ["editorial_engine"]),
            patch("editorial_engine.__main__.generate_draft") as generate,
        ):
            exit_code = main()

        self.assertEqual(exit_code, 0)
        generate.assert_called_once_with(ROOT / "content" / "articles", model)


if __name__ == "__main__":
    unittest.main()


class CoverSelectionTests(unittest.TestCase):
    def test_rotates_covers_and_prefers_unused_then_oldest(self) -> None:
        from editorial_engine.covers import Cover, choose_cover

        covers = [
            Cover("assets/a.jpg", "A", ("breach",)),
            Cover("assets/b.jpg", "B", ("breach",)),
            Cover("assets/c.jpg", "C", ("watched",)),
        ]
        self.assertEqual(choose_cover("breach", covers, []).file, "assets/a.jpg")
        self.assertEqual(choose_cover("breach", covers, ["assets/a.jpg"]).file, "assets/b.jpg")
        self.assertEqual(
            choose_cover("breach", covers, ["assets/b.jpg", "assets/a.jpg"]).file, "assets/a.jpg"
        )
        self.assertIsNone(choose_cover("machine", covers, []))

    def test_manifest_skips_missing_files_and_invalid_entries(self) -> None:
        import json
        import tempfile
        from editorial_engine.covers import load_covers

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "assets").mkdir()
            (root / "assets" / "ok.jpg").write_bytes(b"x")
            manifest = root / "covers.json"
            manifest.write_text(
                json.dumps(
                    {
                        "covers": [
                            {"file": "assets/ok.jpg", "alt": "ok", "categories": ["breach"]},
                            {"file": "assets/missing.jpg", "alt": "m", "categories": ["breach"]},
                            {"file": "../evil.jpg", "alt": "e", "categories": ["breach"]},
                            {"file": "assets/ok.jpg", "alt": "", "categories": ["breach"]},
                        ]
                    }
                ),
                encoding="utf-8",
            )
            warnings: list[str] = []
            covers = load_covers(manifest, root, warnings)
            self.assertEqual([c.file for c in covers], ["assets/ok.jpg"])
            self.assertEqual(len(warnings), 3)
