// Head tags for the public pages. Site-wide defaults (image, site name, card type) live in __root.tsx.

export const SITE_URL = "https://openping.in"
// The documentation is its own Mintlify site: https://github.com/openping-in/OpenPing--Documentation
export const DOCS_URL = "https://docs.openping.in"
export const REPO_URL = "https://github.com/openping-in/OpenPing"
// The app is deployed separately; set VITE_APP_URL at build time. `?.`: vite.config.ts imports this file too.
export const LOGIN_URL = `${import.meta.env?.VITE_APP_URL ?? "https://app.openping.in"}/login`

export function seo({ path, title, description }: { path: string; title: string; description: string }) {
  const url = SITE_URL + path
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  }
}
