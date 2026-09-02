import { beforeEach, describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

vi.mock("./email", () => ({
  sendContactEmails: vi.fn().mockResolvedValue({ internalSent: true, confirmationSent: true }),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

const validInput = {
  name: "Max Mustermann",
  email: "max@example.com",
  phone: "0700 123456",
  subject: "Beratungsgespräch",
  message: "Ich würde gerne einen Termin vereinbaren.",
  attribution: { source: "google", medium: "cpc", gclid: "test-click-id" },
};

describe("contact.submit", () => {
  beforeEach(async () => {
    const { sendContactEmails } = await import("./email");
    vi.mocked(sendContactEmails).mockReset();
    vi.mocked(sendContactEmails).mockResolvedValue({ internalSent: true, confirmationSent: true });
  });

  it("returns confirmation status for a valid submission", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(caller.contact.submit(validInput)).resolves.toEqual({ success: true, confirmationSent: true });
  });

  it("validates name, email and message", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(caller.contact.submit({ ...validInput, name: "A" })).rejects.toThrow();
    await expect(caller.contact.submit({ ...validInput, email: "kein-email" })).rejects.toThrow();
    await expect(caller.contact.submit({ ...validInput, message: "Kurz" })).rejects.toThrow();
  });

  it("still succeeds when the secondary owner notification fails", async () => {
    const { notifyOwner } = await import("./_core/notification");
    vi.mocked(notifyOwner).mockResolvedValueOnce(false);
    const caller = appRouter.createCaller(createPublicContext());
    await expect(caller.contact.submit(validInput)).resolves.toEqual({ success: true, confirmationSent: true });
  });

  it("passes lead data and attribution to the Resend helper", async () => {
    const { sendContactEmails } = await import("./email");
    const caller = appRouter.createCaller(createPublicContext());
    await caller.contact.submit(validInput);
    expect(sendContactEmails).toHaveBeenCalledWith(validInput);
  });

  it("surfaces an error instead of a false success when VOGT delivery fails", async () => {
    const { sendContactEmails } = await import("./email");
    vi.mocked(sendContactEmails).mockResolvedValueOnce({ internalSent: false, confirmationSent: false });
    const caller = appRouter.createCaller(createPublicContext());
    await expect(caller.contact.submit(validInput)).rejects.toThrow("konnte gerade nicht versendet werden");
  });

  it("keeps the lead successful while reporting a customer-confirmation failure", async () => {
    const { sendContactEmails } = await import("./email");
    vi.mocked(sendContactEmails).mockResolvedValueOnce({ internalSent: true, confirmationSent: false });
    const caller = appRouter.createCaller(createPublicContext());
    await expect(caller.contact.submit(validInput)).resolves.toEqual({ success: true, confirmationSent: false });
  });
});
