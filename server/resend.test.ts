/**
 * Validates the Resend API key and the sending-domain configuration.
 * This test performs read-only API calls and does not send an email.
 */

import { describe, expect, it } from "vitest";

type ResendDomain = {
  name: string;
  status: string;
};

type ResendDomainsResponse = {
  data?: ResendDomain[];
  message?: string;
};

describe("Resend API configuration", () => {
  it("has all required Resend environment variables", () => {
    expect(process.env.RESEND_API_KEY).toBeTruthy();
    expect(process.env.RESEND_FROM_EMAIL).toBe("webseite@kontakt.vogtbestattung.de");
    expect(process.env.RESEND_FROM_NAME).toBeTruthy();
  });

  it("can access the verified vogtbestattung.de domain", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    expect(apiKey).toBeTruthy();

    const response = await fetch("https://api.resend.com/domains", {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
    });

    const payload = (await response.json()) as ResendDomainsResponse;
    expect(response.ok, payload.message ?? "Resend API request failed").toBe(true);

    const domain = payload.data?.find(item => item.name === "kontakt.vogtbestattung.de");
    expect(domain).toBeDefined();
    expect(domain?.status).toBe("verified");
  });
});
