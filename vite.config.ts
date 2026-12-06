// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    base: process.env["VITE_BASE_PATH"] ?? "/",
  },
  tanstackStart: {
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
    pages: [
      "/",
      "/about",
      "/editorial-policy",
      "/sources",
      "/archive",
      "/privacy",
      "/rss",
      ...["breach", "machine", "watched", "manipulated", "infrastructure", "underground"].map(
        (category) => `/category/${category}`,
      ),
      ...[
        "iea-ai-data-center-elettricita-2030",
        "clearview-cnil-sanzione-2022",
        "edpb-modelli-ai-dati-personali",
        "23andme-ico-multa-dati-2025",
        "cma-cloud-concorrenza-2025",
        "osi-definizione-open-source-ai-2024",
        "edpb-riconoscimento-facciale-polizia-2023",
        "commissione-ue-minori-piattaforme-2025",
      ].map((slug) => `/articles/${slug}`),
    ].map((path) => ({ path })),
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
