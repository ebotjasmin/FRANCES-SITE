export const GA_ID = "G-NZ652VRYR6";
export const CONSENT_KEY = "drf_analytics_consent";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function trackEvent(
  event: "whatsapp_click" | "enrollment_request"
) {
  if (typeof window === "undefined") return;

  try {
    if (localStorage.getItem(CONSENT_KEY) !== "accepted") return;

    const w = window as AnalyticsWindow;

    w.gtag?.("event", event, {
      page_location: window.location.origin + window.location.pathname,
      page_referrer: "",
    });
  } catch {
    // Analytics must never interrupt navigation.
  }
}
