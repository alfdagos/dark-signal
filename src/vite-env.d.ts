/// <reference types="vite/client" />

declare module "virtual:dark-signal-markdown-articles" {
  import type { Article } from "./data/articles";

  const articles: Article[];
  export default articles;
}
