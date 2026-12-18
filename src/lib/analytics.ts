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
        advanced_disable_feature_flags: true,
        // Set here, as in the app, so the PostHog project settings can't turn them on.
        disable_session_recording: true,
        capture_heatmaps: false,
        capture_dead_clicks: false,
        capture_exceptions: false,
        capture_performance: false,
      }),
    )
    // Ad blockers can block the SDK; the site must work without it.
    .catch(() => {})
}
