import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the notifyOwner helper so tests don't hit the real notification service
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("contact.submit", () => {
  it("returns success:true for valid input", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    const result = await caller.contact.submit({
      name: "Max Mustermann",
      email: "max@example.com",
      phone: "0700 123456",
      subject: "Beratungsgespräch",
      message: "Ich würde gerne einen Termin vereinbaren.",
    });

    expect(result).toEqual({ success: true });
  });

  it("throws a validation error when name is too short", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    await expect(
      caller.contact.submit({
        name: "A",
        email: "max@example.com",
        subject: "Test",
        message: "Ich würde gerne einen Termin vereinbaren.",
      })
    ).rejects.toThrow();
  });

  it("throws a validation error when email is invalid", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    await expect(
      caller.contact.submit({
        name: "Max Mustermann",
        email: "kein-email",
        subject: "Test",
        message: "Ich würde gerne einen Termin vereinbaren.",
      })
    ).rejects.toThrow();
  });

  it("throws a validation error when message is too short", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    await expect(
      caller.contact.submit({
        name: "Max Mustermann",
        email: "max@example.com",
        subject: "Test",
        message: "Kurz",
      })
    ).rejects.toThrow();
  });

  it("throws when notifyOwner returns false", async () => {
    const { notifyOwner } = await import("./_core/notification");
    vi.mocked(notifyOwner).mockResolvedValueOnce(false);

    const caller = appRouter.createCaller(createPublicContext());

    await expect(
      caller.contact.submit({
        name: "Max Mustermann",
        email: "max@example.com",
        subject: "Test",
        message: "Ich würde gerne einen Termin vereinbaren.",
      })
    ).rejects.toThrow("Nachricht konnte nicht gesendet werden");
  });
});
