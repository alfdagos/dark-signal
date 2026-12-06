import markdownArticles from "virtual:dark-signal-markdown-articles";
import type { CategorySlug } from "./categories";

export { categories } from "./categories";
export type { CategorySlug } from "./categories";

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  category: CategorySlug;
  /** Publication date of the primary source, not the date of this selection. */
  date: string;
  publishedAt: string;
  editionOrder?: number;
  readingTime: number;
  excerpt: string;
  coverImage: string;
  imageAlt: string;
  bodyMarkdown: string;
  sources: { title: string; url: string; publisher: string; date: string }[];
  tags: string[];
}

export const editionDate = "2026-12-05";

export function orderArticlesByPublishedAt(items: Article[]) {
  return [...items].sort((a, b) => {
    const publicationDifference = Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
    if (publicationDifference !== 0) return publicationDifference;
    if (a.editionOrder === undefined) return b.editionOrder === undefined ? 0 : 1;
    if (b.editionOrder === undefined) return -1;
    return a.editionOrder - b.editionOrder;
  });
}

const allArticles: Article[] = markdownArticles.map((article) => ({
  ...article,
  coverImage: assetUrl(article.coverImage),
}));
const uniqueSlugs = new Set<string>();
for (const article of allArticles) {
  if (uniqueSlugs.has(article.slug)) {
    throw new Error(`Duplicate article slug "${article.slug}".`);
  }
  uniqueSlugs.add(article.slug);
}

export const articles = orderArticlesByPublishedAt(allArticles);

export function searchArticles(query: string, category?: string) {
  const normalized = query.trim().toLocaleLowerCase("it");
  return articles.filter(
    (article) =>
      (!category || category === "all" || article.category === category) &&
      `${article.title} ${article.subtitle} ${article.excerpt} ${article.tags.join(" ")}`
        .toLocaleLowerCase("it")
        .includes(normalized),
  );
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("it-IT", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function editorialHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — DARK SIGNAL` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — DARK SIGNAL` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
