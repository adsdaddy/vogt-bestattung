/**
 * GA4 Measurement Protocol – Validation Test
 *
 * Validates that:
 * 1. GA4_API_SECRET and GA4_MEASUREMENT_ID env vars are set
 * 2. The Measurement Protocol endpoint accepts our payload (using debug endpoint)
 */
import { describe, it, expect } from "vitest";

describe("GA4 Measurement Protocol", () => {
  const apiSecret = process.env.GA4_API_SECRET;
  const measurementId = process.env.GA4_MEASUREMENT_ID;

  it("should have GA4_API_SECRET env var set", () => {
    expect(apiSecret).toBeDefined();
    expect(apiSecret!.length).toBeGreaterThan(5);
  });

  it("should have GA4_MEASUREMENT_ID env var set", () => {
    expect(measurementId).toBeDefined();
    expect(measurementId).toMatch(/^G-[A-Z0-9]+$/);
  });

  it("should successfully send a test event to GA4 debug endpoint", async () => {
    // Use the debug endpoint which validates the payload without recording it
    const debugUrl = `https://www.google-analytics.com/debug/mp/collect?measurement_id=${measurementId}&api_secret=${apiSecret}`;

    const body = {
      client_id: "test_vitest_client.1234567890",
      events: [
        {
          name: "test_event_vitest",
          params: {
            engagement_time_msec: 100,
            session_id: "test_session",
          },
        },
      ],
    };

    const res = await fetch(debugUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    expect(res.ok).toBe(true);

    const data = await res.json();
    // Debug endpoint returns validation messages
    // If credentials are valid, validationMessages should be empty or events should be present
    expect(data).toBeDefined();
    expect(data.validationMessages).toBeDefined();

    // No validation errors means the API secret and measurement ID are correct
    const hasErrors = data.validationMessages.some(
      (msg: { validationCode: string }) =>
        msg.validationCode === "value_invalid" ||
        msg.validationCode === "value_required"
    );
    expect(hasErrors).toBe(false);
  });
});
