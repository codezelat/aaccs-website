"use client";

export type SummitAnalyticsEvent =
  | "partner_enquiry_click"
  | "exhibitor_enquiry_click"
  | "speaker_enquiry_click"
  | "general_enquiry_click"
  | "prospectus_request_click"
  | "directions_click"
  | "faq_open"
  | "section_view"
  | "theme_view"
  | "calendar_download_click";

export interface AnalyticsPayload {
  section?: string;
  cta_label?: string;
  partner_type?: string;
  question_id?: string;
  section_id?: string;
  theme_id?: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
    __accsAnalyticsConsent?: boolean;
  }
}

function getDeviceCategory(): "mobile" | "tablet" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  const width = window.innerWidth;
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

/**
 * Consent-aware, privacy-safe event tracker matching 05_DEVELOPER/ANALYTICS_AND_SEO.md.
 * Never transmits personal data (names, email addresses, or message bodies).
 */
export function trackSummitEvent(
  event: SummitAnalyticsEvent,
  payload: AnalyticsPayload = {}
): void {
  if (typeof window === "undefined") return;

  const safeParams: Record<string, string> = {
    device_category: getDeviceCategory(),
  };

  for (const [key, value] of Object.entries(payload)) {
    if (typeof value === "string" && value.length > 0 && !value.includes("@")) {
      safeParams[key] = value;
    }
  }

  // Only forward to external GTM/GA4 if consent has been granted
  if (window.__accsAnalyticsConsent === true) {
    if (typeof window.gtag === "function") {
      window.gtag("event", event, safeParams);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event, ...safeParams });
    }
  }

  // Dispatch custom DOM event for QA verification / debug listeners
  window.dispatchEvent(
    new CustomEvent("accs:analytics", {
      detail: { event, params: safeParams, timestamp: Date.now() },
    })
  );
}
