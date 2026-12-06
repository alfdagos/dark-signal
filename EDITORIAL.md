# DARK SIGNAL — publication guide

## Adding an article

Create one file at `content/articles/<slug>.md`. The lowercase filename becomes the article slug and URL, so do not add a separate `slug` field. The build validates the front matter, adds the article to the shared collection, and prerenders `/articles/<slug>` automatically.

Required front matter:

```yaml
title: "Titolo dell’articolo"
subtitle: "Sottotitolo"
category: machine
date: "2026-12-06"
publishedAt: "2026-12-06T09:30:00Z"
excerpt: "Sintesi per homepage e archivio."
coverImage: assets/datacenter.jpg
imageAlt: "Descrizione dell’immagine"
sources:
  - title: "Titolo della fonte"
    url: "https://example.org/source"
    publisher: "Editore"
    date: "2026-12-06"
tags:
  - tecnologia
```

Use one of the six category slugs in `src/data/categories.ts`. `date` and each source date refer to the original source publication; `publishedAt` is the UTC editorial publication time and controls homepage/archive ordering. The first source date must match `date`. Cover images must already exist under `public/`; use a path such as `assets/datacenter.jpg`. Reading time is calculated from the Markdown body.

The initial edition uses date-only `publishedAt` values and an internal `editionOrder` to retain its existing sequence; new articles must use a full UTC timestamp and should omit `editionOrder`.

Write the article body below the closing `---` using standard Markdown. The front page features the newest `publishedAt`, shows the next three articles in the briefing and the following three in the latest list. Older articles remain in category archives and search; they are not removed from the collection.

All article content lives in `content/articles/`. `src/data/articles.ts` provides the shared model and search helpers; do not add article records there.

`src/data/information.ts` contains the publication information pages. Every article source includes its URL, publisher and original publication date. Images remain local assets under `public/assets/`.

## Components

- `Header` manages desktop/mobile navigation and an accessible, keyboard-dismissable search dialog. Search runs locally on bundled articles.
- `Footer` provides publication links and editorial disclosure.
- `FeaturedArticle` uses a full-image editorial composition with headline, summary and metadata.
- `ArticleList` supports front-page columns or archive rows.
- `ArticleMetadata` renders Italian dates and reading time.
- `CategoryLabel` and `CategoryNavigation` link to the six category archives.
- `EditorialManifesto` presents the editorial position.
- `ArticleBody` renders Markdown to semantic HTML.
- `SourceList` distinguishes contextual sources from the body.
- `ArticlePage` includes article disclosure, related articles and previous/next links.

## Static deployment

Vite explicitly prerenders the information pages and category archives, and discovers article detail paths from `content/articles/*.md` during each build. Adding an article file is sufficient to include its detail page in the static output. No account, database or external search service is needed.

GitHub Pages deploys the static build when changes reach `main`. The RSS page is deliberately a placeholder; no feed is claimed to exist.
