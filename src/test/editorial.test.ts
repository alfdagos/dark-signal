import { describe, expect, it } from "vitest";
import { articles, categories, searchArticles } from "@/data/articles";
describe("Publication search and archives", () => {
  it("finds the sourced IEA coverage", () => {
    expect(searchArticles("IEA").map((a) => a.slug)).toEqual([
      "iea-ai-data-center-elettricita-2030",
    ]);
  });
  it("searches case-insensitively and trims input", () => {
    expect(searchArticles("  SORVEGLIANZA  ").map((a) => a.slug)).toContain(
      "edpb-riconoscimento-facciale-polizia-2023",
    );
  });
  it("filters the watched archive to its two articles", () => {
    expect(searchArticles("", "watched").map((a) => a.slug)).toEqual([
      "clearview-cnil-sanzione-2022",
      "edpb-riconoscimento-facciale-polizia-2023",
    ]);
  });
  it("returns no matches for an unavailable topic", () => {
    expect(searchArticles("xyznoarticle123")).toHaveLength(0);
  });
  it("has content in all six editorial categories", () => {
    expect(categories).toHaveLength(6);
    for (const category of categories) {
      expect(articles.some((a) => a.category === category.slug)).toBe(true);
    }
  });
  it("requires an identifiable primary online source for every news item", () => {
    expect(articles).toHaveLength(8);
    expect(articles.map((article) => article.sources[0]?.url)).toEqual([
      "https://www.iea.org/news/ai-is-set-to-drive-surging-electricity-demand-from-data-centres-while-offering-the-potential-to-transform-how-the-energy-sector-works",
      "https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000046444859",
      "https://www.edpb.europa.eu/news/edpb-opinion-on-ai-models-gdpr-principles-support-responsible-ai_en",
      "https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/06/23andme-fined-for-failing-to-protect-uk-users-genetic-data",
      "https://assets.publishing.service.gov.uk/media/688b20e6ff8c05468cb7b120/summary_of_final_decision.pdf",
      "https://opensource.org/blog/the-open-source-initiative-announces-the-release-of-the-industrys-first-open-source-ai-definition",
      "https://www.edpb.europa.eu/documents/guideline/guidelines-052022-on-the-use-of-facial-recognition-technology-in-the-area-of_en",
      "https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors",
    ]);
    for (const article of articles) {
      for (const source of article.sources) {
        expect(source.publisher.length).toBeGreaterThan(0);
        expect(new URL(source.url).protocol).toBe("https:");
      }
    }
  });
  it("uses original source publication dates rather than invented current dates", () => {
    expect(articles.map((article) => article.date)).toEqual([
      "2025-04-10", "2022-10-20", "2024-12-18", "2025-06-17",
      "2025-07-31", "2024-10-28", "2023-05-17", "2025-07-14",
    ]);
    for (const article of articles) {
      expect(article.date).toBe(article.sources[0]?.date);
    }
  });
});
