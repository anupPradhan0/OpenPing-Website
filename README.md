# OpenPing Website

The public pages of openping.in (home, features, developers, roadmap) and the documentation at `/docs`, prerendered to static HTML.

```sh
pnpm install
pnpm dev     # http://localhost:3005
pnpm build   # static site in dist/client
```

Deploy `dist/client` to any static host. The "Sign in" links go to `$VITE_APP_URL/login` (default `https://app.openping.in`); set `VITE_APP_URL` at build time if the app lives elsewhere.

Static hosts must serve `/features` from `features.html`, e.g. Caddy `try_files {path} {path}.html`. `vercel.json` sets this up on Vercel.

PostHog analytics are off by default. To turn them on, set `VITE_POSTHOG_PROJECT_TOKEN` (and `VITE_POSTHOG_HOST` for EU Cloud: `https://eu.i.posthog.com`) at build time. The token is public: it ships in the browser bundle.

## Documentation pages

Each page is one file in `src/routes/docs/`. To add one, create the file and add its line to `src/lib/docs.ts`; the sidebar, the sitemap and the prerender list all read from there. Screenshots are 1600 × 1000 WebP files in `public/docs/`. Use made-up people and numbers in them.
