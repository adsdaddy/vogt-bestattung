/**
 * GA4 Measurement Protocol – Server-side event tracking
 *
 * Sends events directly to GA4 from the server, bypassing ad-blockers.
 * Used as a complement to client-side gtag() tracking for reliable conversion data.
 *
 * Docs: https://developers.google.com/analytics/devguides/collection/protocol/ga4
 */
import { ENV } from "./_core/env";

const GA4_ENDPOINT = "https://www.google-analytics.com/mp/collect";

interface GA4Event {
  name: string;
  params?: Record<string, string | number | boolean>;
}

interface SendGA4EventOptions {
  /** Client ID – should be a unique identifier per user/session */
  clientId: string;
  /** Array of events to send */
  events: GA4Event[];
  /** Optional user properties */
  userProperties?: Record<string, { value: string | number }>;
}

/**
 * Send one or more events to GA4 via Measurement Protocol.
 * Fire-and-forget: does not throw on failure, logs errors.
 */
export async function sendGA4Event(options: SendGA4EventOptions): Promise<boolean> {
  const { ga4ApiSecret, ga4MeasurementId } = ENV;

  if (!ga4ApiSecret || !ga4MeasurementId) {
    console.warn("[GA4 MP] Missing GA4_API_SECRET or GA4_MEASUREMENT_ID – skipping server-side event");
    return false;
  }

  const url = `${GA4_ENDPOINT}?measurement_id=${ga4MeasurementId}&api_secret=${ga4ApiSecret}`;

  const body = {
    client_id: options.clientId,
    events: options.events,
    ...(options.userProperties ? { user_properties: options.userProperties } : {}),
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    // GA4 MP returns 204 on success, 2xx range is acceptable
    if (res.ok || res.status === 204) {
      console.log(`[GA4 MP] Event(s) sent: ${options.events.map(e => e.name).join(", ")}`);
      return true;
    }

    console.error(`[GA4 MP] Unexpected status ${res.status}: ${await res.text()}`);
    return false;
  } catch (err) {
    console.error("[GA4 MP] Network error:", err);
    return false;
  }
}

/**
 * Helper: Generate a pseudo-random client ID for server-side events
 * when no real client_id is available from the browser.
 */
export function generateClientId(): string {
  const timestamp = Math.floor(Date.now() / 1000);
  const random = Math.floor(Math.random() * 2147483647);
  return `${random}.${timestamp}`;
}

/**
 * Convenience: Track a contact form submission server-side
 */
export async function trackContactFormServer(options: {
  clientId?: string;
  formType: "contact" | "vorsorge";
  name?: string;
  subject?: string;
}): Promise<boolean> {
  return sendGA4Event({
    clientId: options.clientId || generateClientId(),
    events: [
      {
        name: "Ads_Contact_Form_Submissions",
        params: {
          form_type: options.formType,
          form_name: options.name || "anonymous",
          form_subject: options.subject || "general",
          engagement_time_msec: 100,
          session_id: String(Date.now()),
        },
      },
    ],
  });
}
