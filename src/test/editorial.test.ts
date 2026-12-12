import { describe, expect, it } from "vitest";
import {
  articles,
  categories,
  getArticle,
  orderArticlesByPublishedAt,
  searchArticles,
} from "@/data/articles";
import { categorySlugs } from "@/data/categories";
import { getMarkdownArticleSlugs, parseMarkdownArticle } from "../../scripts/markdown-articles";
import { resolve } from "node:path";

describe("Publication search and archives", () => {
  it("keeps every article in its own Markdown file", () => {
    const markdownSlugs = getMarkdownArticleSlugs(resolve(process.cwd(), "content/articles"));

    expect(markdownSlugs).toHaveLength(articles.length);
    expect(markdownSlugs).toEqual(articles.map((article) => article.slug).sort());
    expect(articles.every((article) => article.bodyMarkdown.length > 0)).toBe(true);
  });
  it("fails the build input on missing required Markdown metadata", () => {
    expect(() =>
      parseMarkdownArticle("---\ncategory: unknown\n---\nBody", "invalid-story", "public"),
    ).toThrow(/Invalid front matter/);
  });
  it("loads Markdown articles into the shared category archive and detail data", () => {
    const article = getArticle("iea-ai-data-center-elettricita-2030");

    expect(article?.bodyMarkdown).toContain("Una previsione, non un dato già osservato");
    expect(article).toBeDefined();
    expect(articles.map((item) => item.slug)).toContain(article?.slug);
    expect(searchArticles("", "machine").map((item) => item.slug)).toContain(article?.slug);
  });
  it("orders newly published articles ahead of the existing edition", () => {
    const existing = articles.find((article) => article.slug === "clearview-cnil-sanzione-2022");
    expect(existing).toBeDefined();
    if (!existing) return;

    const newest = {
      ...existing,
      slug: "newly-published-story",
      publishedAt: "2026-12-06T09:30:00Z",
    };
    expect(orderArticlesByPublishedAt([existing, newest]).map((article) => article.slug)).toEqual([
      "newly-published-story",
      existing.slug,
    ]);
  });
  it("finds the sourced IEA coverage", () => {
    expect(searchArticles("IEA").map((a) => a.slug)).toContain(
      "iea-ai-data-center-elettricita-2030",
    );
  });
  it("searches case-insensitively and trims input", () => {
    expect(searchArticles("  SORVEGLIANZA  ").map((a) => a.slug)).toContain(
      "edpb-riconoscimento-facciale-polizia-2023",
    );
  });
  it("filters the watched archive to watched articles only", () => {
    const watched = searchArticles("", "watched");

    expect(watched.every((a) => a.category === "watched")).toBe(true);
    expect(watched.map((a) => a.slug)).toEqual(
      expect.arrayContaining([
        "clearview-cnil-sanzione-2022",
        "edpb-riconoscimento-facciale-polizia-2023",
      ]),
    );
    expect(watched).toHaveLength(articles.filter((a) => a.category === "watched").length);
  });
  it("returns no matches for an unavailable topic", () => {
    expect(searchArticles("xyznoarticle123")).toHaveLength(0);
  });
  it("has content in all six editorial categories", () => {
    expect(categories).toHaveLength(6);
    expect(categories.map((category) => category.slug)).toEqual(categorySlugs);
    for (const category of categories) {
      expect(articles.some((a) => a.category === category.slug)).toBe(true);
    }
  });
  it("requires an identifiable primary online source for every news item", () => {
    const expectedPrimarySources = [
      "https://www.iea.org/news/ai-is-set-to-drive-surging-electricity-demand-from-data-centres-while-offering-the-potential-to-transform-how-the-energy-sector-works",
      "https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000046444859",
      "https://www.edpb.europa.eu/news/edpb-opinion-on-ai-models-gdpr-principles-support-responsible-ai_en",
      "https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/06/23andme-fined-for-failing-to-protect-uk-users-genetic-data",
      "https://assets.publishing.service.gov.uk/media/688b20e6ff8c05468cb7b120/summary_of_final_decision.pdf",
      "https://opensource.org/blog/the-open-source-initiative-announces-the-release-of-the-industrys-first-open-source-ai-definition",
      "https://www.edpb.europa.eu/documents/guideline/guidelines-052022-on-the-use-of-facial-recognition-technology-in-the-area-of_en",
      "https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors",
    ];
    for (const sourceUrl of expectedPrimarySources) {
      expect(articles.some((article) => article.sources[0]?.url === sourceUrl)).toBe(true);
    }
    for (const article of articles) {
      for (const source of article.sources) {
        expect(source.publisher.length).toBeGreaterThan(0);
        expect(new URL(source.url).protocol).toBe("https:");
      }
    }
  });
  it("uses original source publication dates rather than invented current dates", () => {
    const expectedSourceDates = new Map([
      [
        "https://www.iea.org/news/ai-is-set-to-drive-surging-electricity-demand-from-data-centres-while-offering-the-potential-to-transform-how-the-energy-sector-works",
        "2025-04-10",
      ],
      ["https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000046444859", "2022-10-20"],
      [
        "https://www.edpb.europa.eu/news/edpb-opinion-on-ai-models-gdpr-principles-support-responsible-ai_en",
        "2024-12-18",
      ],
      [
        "https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/06/23andme-fined-for-failing-to-protect-uk-users-genetic-data",
        "2025-06-17",
      ],
      [
        "https://assets.publishing.service.gov.uk/media/688b20e6ff8c05468cb7b120/summary_of_final_decision.pdf",
        "2025-07-31",
      ],
      [
        "https://opensource.org/blog/the-open-source-initiative-announces-the-release-of-the-industrys-first-open-source-ai-definition",
        "2024-10-28",
      ],
      [
        "https://www.edpb.europa.eu/documents/guideline/guidelines-052022-on-the-use-of-facial-recognition-technology-in-the-area-of_en",
        "2023-05-17",
      ],
      [
        "https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors",
        "2025-07-14",
      ],
    ]);
    for (const [sourceUrl, sourceDate] of expectedSourceDates) {
      expect(articles.find((article) => article.sources[0]?.url === sourceUrl)?.date).toBe(
        sourceDate,
      );
    }
    for (const article of articles) {
      expect(article.date).toBe(article.sources[0]?.date);
    }
  });
});
