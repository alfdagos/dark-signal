import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { categories } from "./src/data/categories";
import { createMarkdownArticlesPlugin, getMarkdownArticleSlugs } from "./scripts/markdown-articles";

const articlesDirectory = resolve(process.cwd(), "content/articles");
const publicDirectory = resolve(process.cwd(), "public");

export default defineConfig({
  base: process.env["VITE_BASE_PATH"] ?? "/",
  resolve: {
    alias: { "@": resolve(process.cwd(), "src") },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
    ],
  },
  plugins: [
    tailwindcss(),
    tsconfigPaths({ projects: ["./tsconfig.json"] }),
    ...tanstackStart({
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
      prerender: { enabled: true, autoStaticPathsDiscovery: false },
      pages: [
        "/",
        "/about",
        "/editorial-policy",
        "/sources",
        "/archive",
        "/privacy",
        "/rss",
        ...categories.map(({ slug }) => `/category/${slug}`),
        ...getMarkdownArticleSlugs(articlesDirectory).map((slug) => `/articles/${slug}`),
      ].map((path) => ({ path })),
      server: { entry: "server" },
    }),
    nitro({ preset: "node-server" }),
    react(),
    createMarkdownArticlesPlugin(articlesDirectory, publicDirectory),
  ],
});
