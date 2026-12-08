import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import matter from "gray-matter";
import type { Plugin, ViteDevServer } from "vite";
import { z } from "zod";
import { categorySlugs } from "../src/data/categories";
import type { Article } from "../src/data/articles";

const virtualModuleId = "virtual:dark-signal-markdown-articles";
const resolvedVirtualModuleId = `\0${virtualModuleId}`;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const articleFilePattern =
  /^(?:\d{8}(?:_\d{4})?_)?([a-z0-9]+(?:-[a-z0-9]+)*)$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const dateTimePattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/;

function isIsoDate(value: string) {
  if (!datePattern.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

const isoDateSchema = z.string().refine(isIsoDate, "Use a valid YYYY-MM-DD date.");
const isoDateTimeSchema = z
  .string()
  .refine(
    (value) =>
      dateTimePattern.test(value) &&
      isIsoDate(value.slice(0, 10)) &&
      Number.isFinite(Date.parse(value)),
    "Use a valid UTC timestamp such as 2026-12-06T09:30:00Z.",
  );
const publishedAtSchema = z
  .string()
  .refine(
    (value) => isIsoDate(value) || isoDateTimeSchema.safeParse(value).success,
    "Use a valid date or UTC timestamp.",
  );

const sourceSchema = z.object({
  title: z.string().trim().min(1),
  url: z
    .string()
    .url()
    .refine((value) => new URL(value).protocol === "https:", "Source URLs must use HTTPS."),
  publisher: z.string().trim().min(1),
  date: isoDateSchema,
});

const articleMetadataSchema = z
  .object({
    title: z.string().trim().min(1),
    subtitle: z.string().trim().min(1),
    category: z.enum(categorySlugs),
    date: isoDateSchema,
    publishedAt: publishedAtSchema,
    editionOrder: z.number().int().nonnegative().optional(),
    excerpt: z.string().trim().min(1),
    coverImage: z.string().regex(/^assets\/[A-Za-z0-9._/-]+$/),
    imageAlt: z.string().trim().min(1),
    sources: z.array(sourceSchema).min(1),
    tags: z.array(z.string().trim().min(1)).default([]),
  })
  .strict()
  .superRefine((article, context) => {
    if (article.sources[0]?.date !== article.date) {
      context.addIssue({
        code: "custom",
        path: ["date"],
        message: "The article date must match the primary source date.",
      });
    }
    if (
      article.editionOrder === undefined &&
      !isoDateTimeSchema.safeParse(article.publishedAt).success
    ) {
      context.addIssue({
        code: "custom",
        path: ["publishedAt"],
        message: "New articles require a UTC timestamp, not a date-only value.",
      });
    }
  });

function getArticleFilenameMap(directory: string) {
  const files = new Map<string, string>();

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".md")) continue;

    const filename = entry.name.slice(0, -3);
    const match = articleFilePattern.exec(filename);

    if (!match) {
      throw new Error(
        `Invalid Markdown article filename "${filename}.md". Expected slug.md or YYYYMMDD_slug.md.`,
      );
    }

    files.set(match[1], entry.name);
  }

  return files;
}

export function getMarkdownArticleSlugs(directory: string) {
  if (!existsSync(directory)) return [];

  const slugs = [...getArticleFilenameMap(directory).keys()].sort();
  const seen = new Set<string>();

  for (const slug of slugs) {
    if (!slugPattern.test(slug)) {
      throw new Error(`Invalid Markdown article slug "${slug}".`);
    }
    if (seen.has(slug.toLowerCase())) {
      throw new Error(`Duplicate Markdown article slug "${slug}".`);
    }
    seen.add(slug.toLowerCase());
  }

  return slugs;
}

export function parseMarkdownArticle(
  source: string,
  slug: string,
  publicDirectory: string,
): Article {
  if (!slugPattern.test(slug)) {
    throw new Error(`Invalid Markdown article slug "${slug}".`);
  }

  const parsed = matter(source);
  const metadata = articleMetadataSchema.safeParse(parsed.data);
  if (!metadata.success) {
    throw new Error(`Invalid front matter for "${slug}.md": ${metadata.error.message}`);
  }

  const bodyMarkdown = parsed.content.trim();
  if (!bodyMarkdown) {
    throw new Error(`Markdown article "${slug}.md" has no body.`);
  }

  const publicRoot = resolve(publicDirectory);
  const coverPath = resolve(publicRoot, metadata.data.coverImage);
  const coverRelativePath = relative(publicRoot, coverPath);
  if (
    coverRelativePath === ".." ||
    coverRelativePath.startsWith(`..${sep}`) ||
    isAbsolute(coverRelativePath) ||
    !existsSync(coverPath)
  ) {
    throw new Error(
      `Cover image "${metadata.data.coverImage}" for "${slug}.md" must exist under public/.`,
    );
  }

  const wordCount = bodyMarkdown.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  const { editionOrder, ...articleMetadata } = metadata.data;
  return {
    ...articleMetadata,
    ...(editionOrder === undefined ? {} : { editionOrder }),
    slug,
    readingTime: Math.max(1, Math.ceil(wordCount / 220)),
    bodyMarkdown,
  };
}

function reloadMarkdownArticles(server: ViteDevServer, directory: string, file: string) {
  const resolvedDirectory = resolve(directory);
  const resolvedFile = resolve(file);
  if (dirname(resolvedFile) !== resolvedDirectory || extname(resolvedFile) !== ".md") return;

  const module = server.moduleGraph.getModuleById(resolvedVirtualModuleId);
  if (module) server.moduleGraph.invalidateModule(module);
  server.ws.send({ type: "full-reload" });
}

export function createMarkdownArticlesPlugin(
  articlesDirectory: string,
  publicDirectory: string,
): Plugin {
  return {
    name: "dark-signal-markdown-articles",
    resolveId(id) {
      return id === virtualModuleId ? resolvedVirtualModuleId : null;
    },
    load(id) {
      if (id !== resolvedVirtualModuleId) return null;

      const articleFiles = getArticleFilenameMap(articlesDirectory);

      const articles = getMarkdownArticleSlugs(articlesDirectory).map((slug) => {
        const articleFile = articleFiles.get(slug);

        if (!articleFile) {
          throw new Error(`Unable to locate Markdown file for article slug "${slug}".`);
        }

        const file = join(articlesDirectory, articleFile);
        this.addWatchFile(file);
        return parseMarkdownArticle(readFileSync(file, "utf8"), slug, publicDirectory);
      });

      return `export default ${JSON.stringify(articles)};`;
    },
    configureServer(server) {
      server.watcher.add(articlesDirectory);
      const onArticleChange = (_event: string, file: string) =>
        reloadMarkdownArticles(server, articlesDirectory, file);
      server.watcher.on("add", onArticleChange);
      server.watcher.on("change", onArticleChange);
      server.watcher.on("unlink", onArticleChange);
      return () => {
        server.watcher.off("add", onArticleChange);
        server.watcher.off("change", onArticleChange);
        server.watcher.off("unlink", onArticleChange);
      };
    },
  };
}
