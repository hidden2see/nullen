import type { Instrumentation } from "next"
import { getPostHogServer } from "./lib/posthog-server"

export function register() {
  // Create the server client at startup so its uncaught exception handlers exist before the first request.
  if (process.env.NEXT_RUNTIME === "nodejs") {
    getPostHogServer()
  }
}

// Next.js calls this when a Server Component, Route Handler, Server Action or proxy throws.
export const onRequestError: Instrumentation.onRequestError = async (error, request, context) => {
  try {
    const posthog = getPostHogServer()
    if (!posthog) return

    // Link the error to the browser's PostHog person through its cookie when it is present.
    const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()
    const cookieHeader = request.headers.cookie
    const cookies = Array.isArray(cookieHeader) ? cookieHeader.join("; ") : cookieHeader
    let distinctId: string | undefined
    if (token && cookies) {
      const match = cookies.match(new RegExp(`ph_${token}_posthog=([^;]+)`))
      if (match) {
        distinctId = JSON.parse(decodeURIComponent(match[1])).distinct_id
      }
    }

    await posthog.captureExceptionImmediate(error, distinctId, {
      path: request.path,
      method: request.method,
      route_path: context.routePath,
      route_type: context.routeType,
      router_kind: context.routerKind,
    })
  } catch {
    // Reporting an error must never break the request that failed.
  }
}
