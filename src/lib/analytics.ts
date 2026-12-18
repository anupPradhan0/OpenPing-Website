const DEFAULT_HOST = "https://us.i.posthog.com"

// Loaded on demand, so builds without a token never download the SDK.
export function startAnalytics() {
  const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN
  if (!token) return
  import("posthog-js")
    .then(({ default: posthog }) =>
      posthog.init(token, {
        api_host: import.meta.env.VITE_POSTHOG_HOST || DEFAULT_HOST,
        defaults: "2026-08-30",
      }),
    )
    // Ad blockers can block the SDK; the site must work without it.
    .catch(() => {})
}
