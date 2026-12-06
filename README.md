# DARK SIGNAL

Independent Italian technology publication, built with TanStack Start, React, TypeScript, and Vite.

## Development

Install dependencies and start the local development server:

```sh
npm install
npm run dev
```

Run the test suite and build the static site:

```sh
npm test
npm run build
```

## Articles

Add articles as Markdown files in `content/articles/`. The filename becomes the article slug. See [EDITORIAL.md](EDITORIAL.md) for the front matter contract and source requirements.

GitHub Actions deploys the static site to GitHub Pages when changes are pushed to `main`.

The manual AI article-draft workflow and its OpenRouter secret setup are documented in [EDITORIAL.md](EDITORIAL.md).
