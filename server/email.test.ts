import { beforeEach, describe, expect, it, vi } from "vitest";

const { sendMock } = vi.hoisted(() => ({ sendMock: vi.fn() }));

vi.mock("resend", () => ({
  Resend: vi.fn(() => ({
    emails: { send: sendMock },
  })),
}));

import { sendContactEmails } from "./email";

const contact = {
  name: "Erika Musterfrau",
  phone: "07021 123456",
  email: "erika@example.com",
  subject: "Beratungsgespräch",
  message: "Ich wünsche einen Rückruf für ein persönliches Gespräch.",
  attribution: { source: "google", medium: "cpc", campaign: "vogt-search" },
};

describe("sendContactEmails", () => {
  beforeEach(() => {
    sendMock.mockReset();
  });

  it("sends the complete lead to VOGT and a separate confirmation to the customer", async () => {
    sendMock
      .mockResolvedValueOnce({ data: { id: "internal-1" }, error: null })
      .mockResolvedValueOnce({ data: { id: "confirmation-1" }, error: null });

    const result = await sendContactEmails(contact);

    expect(result).toEqual({
      internalSent: true,
      confirmationSent: true,
      internalMessageId: "internal-1",
      confirmationMessageId: "confirmation-1",
    });
    expect(sendMock).toHaveBeenCalledTimes(2);
    expect(sendMock).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        to: ["info@vogtbestattung.de"],
        replyTo: "erika@example.com",
        subject: expect.stringContaining("Erika Musterfrau"),
        text: expect.stringContaining("Quelle: google"),
      }),
    );
    expect(sendMock).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        to: ["erika@example.com"],
        replyTo: "info@vogtbestattung.de",
        subject: "Ihre Anfrage bei VOGT Bestattungen ist eingegangen",
      }),
    );
    const confirmationPayload = sendMock.mock.calls[1][0];
    expect(confirmationPayload.text).not.toContain(contact.message);
  });

  it("does not send a confirmation when the internal lead delivery fails", async () => {
    sendMock.mockResolvedValueOnce({ data: null, error: { message: "blocked" } });

    const result = await sendContactEmails(contact);

    expect(result).toEqual({ internalSent: false, confirmationSent: false });
    expect(sendMock).toHaveBeenCalledTimes(1);
  });

  it("reports a confirmation failure without losing the successful internal lead", async () => {
    sendMock
      .mockResolvedValueOnce({ data: { id: "internal-2" }, error: null })
      .mockResolvedValueOnce({ data: null, error: { message: "customer mailbox rejected" } });

    const result = await sendContactEmails(contact);

    expect(result).toEqual({
      internalSent: true,
      confirmationSent: false,
      internalMessageId: "internal-2",
      confirmationMessageId: undefined,
    });
  });
});
