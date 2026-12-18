# OpenPing Website

The public pages of openping.in (home, features, developers, roadmap), prerendered to static HTML.

```sh
pnpm install
pnpm dev     # http://localhost:3005
pnpm build   # static site in dist/client
```

Deploy `dist/client` to any static host. The "Sign in" links go to `$VITE_APP_URL/login` (default `https://app.openping.in`); set `VITE_APP_URL` at build time if the app lives elsewhere.

Static hosts must serve `/features` from `features.html`, e.g. Caddy `try_files {path} {path}.html`.
