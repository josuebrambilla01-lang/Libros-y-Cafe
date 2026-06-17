"use client";

// GA4
export function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  (window as Record<string, unknown>).dataLayer =
    (window as Record<string, unknown>).dataLayer ?? [];
  ((window as Record<string, unknown>).dataLayer as unknown[]).push(args);
}

export function trackEvent(name: string, params?: Record<string, unknown>) {
  gtag("event", name, params);
  // PostHog
  if (typeof window !== "undefined" && (window as Record<string, unknown>).posthog) {
    ((window as Record<string, unknown>).posthog as { capture: (n: string, p?: unknown) => void }).capture(name, params);
  }
}
