import { PostHog } from "posthog-node"

let posthogServer: PostHog | null = null
let hasWarnedMissingToken = false

export function getPostHogServer(): PostHog | null {
  // Leave missing tokens unset and return null rather than constructing a client with a placeholder key.
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()
  if (!token) {
    if (!hasWarnedMissingToken && process.env.NODE_ENV !== "production") {
      hasWarnedMissingToken = true
      console.warn(
        "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured"
      )
    }
    return null
  }

  posthogServer ??= new PostHog(token, {
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || "https://us.i.posthog.com",
    // Server requests are short-lived, so send each event right away and never wait long on PostHog.
    flushAt: 1,
    flushInterval: 0,
    requestTimeout: 2000,
    fetchRetryCount: 0,
    // Uncaught exceptions and unhandled promise rejections, on the Node.js runtime only:
    // the edge runtime cannot register process listeners.
    enableExceptionAutocapture: process.env.NEXT_RUNTIME === "nodejs",
  })

  return posthogServer
}
