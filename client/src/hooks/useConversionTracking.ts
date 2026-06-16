/**
 * Google Ads Conversion Tracking via GA4 Events
 *
 * Events (synced from GA4 to Google Ads):
 * - Ads_Phone_Call_Clicks: tel: link clicks
 * - Ads_WhatsApp_Clicks: wa.me link clicks
 * - Ads_Contact_Form_Submissions: contact/vorsorge form submissions
 *
 * These events are fired via gtag() which is loaded by useAnalyticsConsent.
 * Google Ads imports them as GA4-synced conversion actions.
 *
 * STRATEGY: Global delegated listener catches ALL tel:/wa.me clicks automatically.
 * Deduplication ensures each click only fires ONE event, even if an explicit
 * onClick handler also calls trackPhoneClick/trackWhatsAppClick.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Deduplication: track the last event timestamp to prevent double-firing */
let lastPhoneEventTime = 0;
let lastWhatsAppEventTime = 0;
const DEDUP_WINDOW_MS = 500; // Ignore duplicate events within 500ms

/**
 * Fire a GA4 event that is synced to Google Ads as a conversion action.
 * Falls back gracefully if gtag is not loaded (no consent, ad-blocker).
 */
export function trackConversion(
  eventName: "Ads_Phone_Call_Clicks" | "Ads_WhatsApp_Clicks" | "Ads_Contact_Form_Submissions",
  params?: Record<string, string>
): void {
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, {
        ...params,
        event_category: "conversion",
        send_to: "G-T91D7BRP4B",
      });
      if (import.meta.env.DEV) {
        console.log(`[GA4 Conversion] ✓ ${eventName}`, params);
      }
    } else if (import.meta.env.DEV) {
      console.warn(`[GA4 Conversion] gtag not loaded – "${eventName}" queued in dataLayer`);
      // Push to dataLayer as fallback – gtag will process when it loads
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...params,
        event_category: "conversion",
        send_to: "G-T91D7BRP4B",
      });
    }
  } catch {
    // Silently fail – tracking should never break UX
  }
}

/**
 * Track phone call click. Deduplicates within 500ms window.
 * Use as onClick handler on tel: links OR rely on global listener.
 */
export function trackPhoneClick(): void {
  const now = Date.now();
  if (now - lastPhoneEventTime < DEDUP_WINDOW_MS) return;
  lastPhoneEventTime = now;

  trackConversion("Ads_Phone_Call_Clicks", {
    event_label: "phone_call_click",
    link_url: "tel:+4915566866603",
  });
}

/**
 * Track WhatsApp click. Deduplicates within 500ms window.
 * Use as onClick handler on wa.me links OR rely on global listener.
 */
export function trackWhatsAppClick(): void {
  const now = Date.now();
  if (now - lastWhatsAppEventTime < DEDUP_WINDOW_MS) return;
  lastWhatsAppEventTime = now;

  trackConversion("Ads_WhatsApp_Clicks", {
    event_label: "whatsapp_click",
    link_url: "https://wa.me/4915566866603",
  });
}

/**
 * Track contact form submission.
 * Call after successful form submission.
 */
export function trackFormSubmission(formType: "contact" | "vorsorge" = "contact"): void {
  trackConversion("Ads_Contact_Form_Submissions", {
    event_label: `${formType}_form_submission`,
    form_type: formType,
  });
}

/**
 * Global delegated click listener that automatically tracks ALL tel: and wa.me links.
 * This ensures 100% coverage without needing onClick on every single link.
 * Deduplication prevents double-counting when explicit onClick is also present.
 * Call once on app mount (in App.tsx).
 */
let globalListenerAttached = false;

export function initGlobalConversionTracking(): void {
  if (globalListenerAttached) return;
  globalListenerAttached = true;

  document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    // Walk up the DOM to find the closest <a> tag
    const anchor = target.closest("a") as HTMLAnchorElement | null;
    if (!anchor) return;

    const href = anchor.getAttribute("href") || "";

    // Track tel: links
    if (href.startsWith("tel:")) {
      trackPhoneClick();
    }
    // Track WhatsApp links (wa.me or api.whatsapp.com)
    else if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) {
      trackWhatsAppClick();
    }
  });

  if (import.meta.env.DEV) {
    console.log("[GA4 Conversion] Global click listener attached – tracking tel: & wa.me links");
  }
}
