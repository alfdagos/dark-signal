# DARK SIGNAL — publication guide

## Content and migration
`src/data/articles.ts` holds the article model, categories, source-backed Italian summaries and search helpers. Each article contains a slug, title, subtitle, category, date, reading time, excerpt, cover image, body blocks, source references and tags. Body blocks are paragraphs, H2/H3 headings, quotations or images. They can be exported to Markdown and Hugo front matter without changing the visual system.

`src/data/information.ts` contains the publication information pages. Articles are original Italian summaries assisted by AI of identifiable online documents and announcements, not invented examples or independently reported investigations. Every source includes its URL, publisher and original publication date. Article dates reflect the primary source publication; the separate edition date identifies the selection. These are curated historical stories, not an automatically updated news feed. Images remain AI-generated illustrations, not documentary evidence.

## Components
- `Header` manages desktop/mobile navigation and an accessible, keyboard-dismissable search dialog. Search runs locally on bundled articles.
- `Footer` provides publication links and editorial disclosure.
- `FeaturedArticle` uses a full-image editorial composition with headline, summary and metadata.
- `ArticleList` supports front-page columns or archive rows.
- `ArticleMetadata` renders Italian dates and reading time.
- `CategoryLabel` and `CategoryNavigation` link to the six category archives.
- `EditorialManifesto` presents the editorial position.
- `ArticleBody` maps portable content blocks to semantic HTML.
- `SourceList` distinguishes contextual sources from the body.
- `ArticlePage` includes article disclosure, related articles and previous/next links.

## Static deployment
The Vite configuration explicitly prerenders all 21 concrete publication URLs. Add a new concrete article path to its `pages` list whenever adding an article. No account, database or external search service is needed. The default Lovable output can still include a hosting wrapper; the page experience uses static content and client-side interactions.

For a future GitHub Pages/Hugo migration, copy the portable CSS tokens, export content to Markdown, replace TanStack links with template links and copy/self-host images and fonts. Asset pointers currently use Lovable’s `/__l5e/assets-v1/` hosting path and must be downloaded/replaced for external hosting. The RSS page is deliberately a placeholder; no feed is claimed to exist.
