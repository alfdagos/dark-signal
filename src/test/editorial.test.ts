import { describe, expect, it } from "vitest";
import { articles, categories, searchArticles } from "@/data/articles";
describe("Publication search and archives", () => {
  it("finds the AI investigation from its title", () => {
    expect(searchArticles("prezzo invisibile").map((a) => a.slug)).toEqual([
      "il-prezzo-invisibile-dell-intelligenza-artificiale",
    ]);
  });
  it("searches case-insensitively and trims input", () => {
    expect(searchArticles("  SORVEGLIANZA  ").map((a) => a.slug)).toContain(
      "sorveglianza-in-abbonamento",
    );
  });
  it("filters the watched archive to its two articles", () => {
    expect(searchArticles("", "watched").map((a) => a.slug)).toEqual([
      "sorveglianza-in-abbonamento",
      "riconoscimento-facciale-permesso",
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
});
