/**
 * email.test.ts — Validates Postmark API token is valid and reachable
 *
 * This test calls the Postmark API to verify the token is valid.
 * It does NOT send a real email — it only checks the server info endpoint.
 */

import { describe, it, expect } from "vitest";
import * as postmark from "postmark";

describe("Postmark API Token", () => {
  it("should have POSTMARK_API_TOKEN set", () => {
    expect(process.env.POSTMARK_API_TOKEN).toBeTruthy();
  });

  it("should be able to connect to Postmark API and verify token", async () => {
    const token = process.env.POSTMARK_API_TOKEN;
    if (!token) {
      throw new Error("POSTMARK_API_TOKEN is not set");
    }

    const client = new postmark.ServerClient(token);

    // Get server info — lightweight call that validates the token
    const server = await client.getServer();
    expect(server).toBeDefined();
    expect(server.Name).toBeTruthy();
    console.log(`[Postmark] Connected to server: "${server.Name}"`);
  }, 15_000); // 15s timeout for network call
});
