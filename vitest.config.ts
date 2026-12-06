import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { createMarkdownArticlesPlugin } from "./scripts/markdown-articles";

const articlesDirectory = path.resolve(process.cwd(), "content/articles");
const publicDirectory = path.resolve(process.cwd(), "public");

export default defineConfig({
  plugins: [react(), createMarkdownArticlesPlugin(articlesDirectory, publicDirectory)],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
