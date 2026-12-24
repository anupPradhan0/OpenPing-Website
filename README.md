# OpenPing Website

The public pages of openping.in (home, features, developers, roadmap), prerendered to static HTML.

```sh
pnpm install
pnpm dev     # http://localhost:3005
pnpm build   # static site in dist/client
```

Deploy `dist/client` to any static host. The "Sign in" links go to `$VITE_APP_URL/login` (default `https://app.openping.in`); set `VITE_APP_URL` at build time if the app lives elsewhere.

Static hosts must serve `/features` from `features.html`, e.g. Caddy `try_files {path} {path}.html`. `vercel.json` sets this up on Vercel.

PostHog analytics are off by default. To turn them on, set `VITE_POSTHOG_PROJECT_TOKEN` (and `VITE_POSTHOG_HOST` for EU Cloud: `https://eu.i.posthog.com`) at build time. The token is public: it ships in the browser bundle.

## Documentation

The guides are a separate Mintlify site: [OpenPing--Documentation](https://github.com/openping-in/OpenPing--Documentation), live at `docs.openping.in`. `vercel.json` redirects old `/docs/...` links there. The app and the SDKs still use those links, so keep the redirect.
