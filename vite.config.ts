import tailwindcss from "@tailwindcss/vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import { defineConfig } from "vite"

import { docPages } from "./src/lib/docs"
import { SITE_URL } from "./src/lib/seo"

const PAGES = ["/", "/features", "/developers", "/roadmap", "/docs", ...docPages().map((p) => `/docs/${p.slug}`)]

export default defineConfig({
  server: { port: 3005 },
  preview: { port: 4173 },
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      // Every page ships as full static HTML so search engines and link previews see the content.
      // features.html rather than features/index.html: static hosts would 301 /features to /features/, off the canonical URL.
      prerender: { enabled: true, crawlLinks: false, autoStaticPathsDiscovery: false, autoSubfolderIndex: false, failOnError: true },
      pages: PAGES.map((path) => ({ path, sitemap: { changefreq: "weekly", priority: path === "/" ? 1 : 0.8 } })),
      sitemap: { host: SITE_URL },
    }),
    // React's Vite plugin must come after Start's.
    viteReact(),
  ],
})
