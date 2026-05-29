import { describe, it, expect } from "vitest";

describe("BLOG_API_KEY", () => {
  it("should be set and non-empty", () => {
    const apiKey = process.env.BLOG_API_KEY;
    expect(apiKey).toBeDefined();
    expect(apiKey).not.toBe("");
    expect(typeof apiKey).toBe("string");
    expect(apiKey!.length).toBeGreaterThan(10);
  });

  it("should match UUID format from babylovegrowth", () => {
    const apiKey = process.env.BLOG_API_KEY;
    // babylovegrowth uses UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    expect(apiKey).toMatch(uuidRegex);
  });
});
