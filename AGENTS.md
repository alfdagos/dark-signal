## Publication architecture

- Keep articles and editorial information in browser-safe structured data modules, separate from reusable presentation components, to support a future static/Hugo migration.
- Use TanStack file routes for article details, category archives and each information page; shared publication navigation and search live around the root Outlet.
- Search and archive filtering operate on the bundled article collection without persistent storage or server APIs, keeping the publication independent of a backend.
- Define portable editorial styling and semantic color tokens in src/styles.css; use editorial/tool Button variants for controls to preserve the design system.
- Information and category URLs are defined in vite.config.ts; article URLs are discovered from content/articles/*.md during builds so every article is emitted as static HTML.
- Store a publisher and original publication date with every source; distinguish the source date from the curated edition date so historical news is not presented as breaking news.
