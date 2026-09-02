/**
 * Transactional contact-form delivery via Resend.
 *
 * Every valid submission creates two separate messages:
 * 1. The full lead notification for VOGT Bestattungen.
 * 2. A data-minimised receipt confirmation for the sender.
 */

import { Resend } from "resend";
import { COMPANY } from "../shared/company";
import { ENV } from "./_core/env";

export type ContactAttribution = {
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
  gclid?: string;
  landingPage?: string;
  referrer?: string;
};

export type ContactEmailInput = {
  name: string;
  phone?: string;
  email: string;
  subject: string;
  message: string;
  attribution?: ContactAttribution;
};

export type ContactEmailResult = {
  internalSent: boolean;
  confirmationSent: boolean;
  internalMessageId?: string;
  confirmationMessageId?: string;
};

type ResendSendResult = {
  data: { id: string } | null;
  error: { message?: string } | null;
};

const INTERNAL_RECIPIENT = COMPANY.email;

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function cleanHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function sender(): string {
  const name = cleanHeader(ENV.resendFromName || "VOGT Bestattungen Website");
  return `${name} <${ENV.resendFromEmail}>`;
}

function formatAttribution(attribution?: ContactAttribution): string {
  if (!attribution) return "Keine Kampagnenzuordnung verfügbar";
  const entries = [
    ["Quelle", attribution.source],
    ["Medium", attribution.medium],
    ["Kampagne", attribution.campaign],
    ["Suchbegriff", attribution.term],
    ["Anzeigeninhalt", attribution.content],
    ["Google Click ID", attribution.gclid],
    ["Einstiegsseite", attribution.landingPage],
    ["Referrer", attribution.referrer],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  return entries.length
    ? entries.map(([label, value]) => `${label}: ${value}`).join("\n")
    : "Keine Kampagnenzuordnung verfügbar";
}

function internalText(input: ContactEmailInput): string {
  return [
    "Neue Anfrage über vogtbestattung.de",
    "",
    `Name: ${input.name}`,
    `Telefon: ${input.phone || "–"}`,
    `E-Mail: ${input.email}`,
    `Betreff: ${input.subject}`,
    "",
    "Nachricht:",
    input.message,
    "",
    "Kampagnenzuordnung:",
    formatAttribution(input.attribution),
  ].join("\n");
}

function internalHtml(input: ContactEmailInput): string {
  const now = new Date().toLocaleString("de-DE", {
    timeZone: "Europe/Berlin",
    dateStyle: "full",
    timeStyle: "short",
  });
  const attributionRows = formatAttribution(input.attribution)
    .split("\n")
    .map(line => `<div style="margin:3px 0;">${esc(line)}</div>`)
    .join("");

  return `<!doctype html>
<html lang="de">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Neue Website-Anfrage</title></head>
<body style="margin:0;background:#F0EBE3;font-family:Arial,Helvetica,sans-serif;color:#0D1B2A;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px;background:#F0EBE3;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:12px;overflow:hidden;box-shadow:0 8px 32px rgba(13,27,42,.10);">
        <tr><td style="padding:28px 32px;background:#0D1B2A;color:#FFFFFF;">
          <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#DDAA2A;font-weight:700;">VOGT Bestattungen</div>
          <h1 style="margin:8px 0 0;font-size:24px;line-height:1.25;">Neue Website-Anfrage</h1>
          <div style="margin-top:8px;font-size:12px;color:#CBD5E1;">${esc(now)}</div>
        </td></tr>
        <tr><td style="padding:30px 32px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.65;">
            <tr><td style="width:120px;padding:6px 12px 6px 0;color:#64748B;font-weight:700;">Name</td><td style="padding:6px 0;">${esc(input.name)}</td></tr>
            <tr><td style="padding:6px 12px 6px 0;color:#64748B;font-weight:700;">Telefon</td><td style="padding:6px 0;">${esc(input.phone || "–")}</td></tr>
            <tr><td style="padding:6px 12px 6px 0;color:#64748B;font-weight:700;">E-Mail</td><td style="padding:6px 0;"><a href="mailto:${esc(input.email)}" style="color:#0D1B2A;">${esc(input.email)}</a></td></tr>
            <tr><td style="padding:6px 12px 6px 0;color:#64748B;font-weight:700;">Betreff</td><td style="padding:6px 0;">${esc(input.subject)}</td></tr>
          </table>
          <div style="margin-top:24px;padding:18px;background:#FAF8F5;border-left:4px solid #DDAA2A;border-radius:6px;white-space:pre-wrap;font-size:14px;line-height:1.7;">${esc(input.message)}</div>
          <div style="margin-top:24px;padding-top:18px;border-top:1px solid #E2E8F0;color:#64748B;font-size:12px;line-height:1.6;">
            <strong style="color:#0D1B2A;">Kampagnenzuordnung</strong>${attributionRows}
          </div>
          <a href="mailto:${esc(input.email)}?subject=${encodeURIComponent(`Re: ${input.subject}`)}" style="display:inline-block;margin-top:24px;padding:12px 22px;border-radius:6px;background:#DDAA2A;color:#0D1B2A;text-decoration:none;font-weight:700;">Anfrage beantworten</a>
        </td></tr>
        <tr><td style="padding:16px 32px;background:#0D1B2A;color:#CBD5E1;font-size:11px;">VOGT Bestattungen · ${esc(COMPANY.address)} · ${esc(COMPANY.postcode)} ${esc(COMPANY.city)}</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function confirmationText(input: ContactEmailInput): string {
  return [
    `Guten Tag ${input.name},`,
    "",
    "vielen Dank für Ihre Nachricht. Ihre Anfrage ist bei VOGT Bestattungen eingegangen.",
    `Betreff: ${input.subject}`,
    "",
    "Wir melden uns so schnell wie möglich persönlich bei Ihnen. In dringenden Fällen erreichen Sie uns jederzeit telefonisch.",
    "",
    `${COMPANY.name}`,
    `${COMPANY.address}, ${COMPANY.postcode} ${COMPANY.city}`,
    `Telefon: ${COMPANY.phone}`,
    `E-Mail: ${COMPANY.email}`,
    `Web: https://${COMPANY.website}`,
    "",
    "Diese E-Mail bestätigt ausschließlich den Eingang Ihrer Anfrage. Bitte antworten Sie direkt auf diese Nachricht, wenn Sie Angaben ergänzen möchten.",
  ].join("\n");
}

function confirmationHtml(input: ContactEmailInput): string {
  return `<!doctype html>
<html lang="de">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ihre Anfrage bei VOGT Bestattungen</title></head>
<body style="margin:0;background:#F0EBE3;font-family:Arial,Helvetica,sans-serif;color:#0D1B2A;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px;background:#F0EBE3;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:12px;overflow:hidden;box-shadow:0 8px 32px rgba(13,27,42,.10);">
        <tr><td style="padding:30px 32px;background:#0D1B2A;text-align:center;">
          <div style="font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:#DDAA2A;font-weight:700;">VOGT Bestattungen</div>
          <h1 style="margin:10px 0 0;font-family:Georgia,serif;font-weight:400;font-size:28px;line-height:1.25;color:#FFFFFF;">Vielen Dank für Ihre Nachricht</h1>
        </td></tr>
        <tr><td style="padding:34px 32px;font-size:15px;line-height:1.75;">
          <p style="margin:0 0 18px;">Guten Tag ${esc(input.name)},</p>
          <p style="margin:0 0 18px;">Ihre Anfrage ist sicher bei uns eingegangen. Wir melden uns so schnell wie möglich persönlich bei Ihnen.</p>
          <div style="margin:22px 0;padding:16px 18px;background:#FAF8F5;border-left:4px solid #DDAA2A;border-radius:6px;"><strong>Ihr Betreff:</strong><br>${esc(input.subject)}</div>
          <p style="margin:0 0 22px;">In dringenden Fällen sind wir jederzeit telefonisch für Sie erreichbar.</p>
          <a href="tel:${esc(COMPANY.phoneTel)}" style="display:inline-block;padding:12px 22px;border-radius:6px;background:#DDAA2A;color:#0D1B2A;text-decoration:none;font-weight:700;">${esc(COMPANY.phone)} anrufen</a>
        </td></tr>
        <tr><td style="padding:22px 32px;background:#FAF8F5;border-top:1px solid #E8E1D8;font-size:13px;line-height:1.7;color:#475569;">
          <strong style="color:#0D1B2A;">${esc(COMPANY.name)}</strong><br>
          ${esc(COMPANY.address)} · ${esc(COMPANY.postcode)} ${esc(COMPANY.city)}<br>
          <a href="mailto:${esc(COMPANY.email)}" style="color:#0D1B2A;">${esc(COMPANY.email)}</a> · <a href="https://${esc(COMPANY.website)}" style="color:#0D1B2A;">${esc(COMPANY.website)}</a>
        </td></tr>
        <tr><td style="padding:14px 32px;background:#0D1B2A;color:#94A3B8;font-size:10px;line-height:1.5;text-align:center;">Diese E-Mail bestätigt ausschließlich den Eingang Ihrer Anfrage. Antworten auf diese Nachricht erreichen VOGT Bestattungen direkt.</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

async function deliver(
  resend: Resend,
  payload: Parameters<Resend["emails"]["send"]>[0],
  label: "internal" | "confirmation",
): Promise<{ ok: boolean; id?: string }> {
  try {
    const result = (await resend.emails.send(payload)) as ResendSendResult;
    if (result.error || !result.data?.id) {
      console.error(`[Email/Resend] ${label} failed:`, result.error?.message || "No message ID returned");
      return { ok: false };
    }
    console.log(`[Email/Resend] ${label} sent (${result.data.id})`);
    return { ok: true, id: result.data.id };
  } catch (error) {
    console.error(`[Email/Resend] ${label} failed:`, error);
    return { ok: false };
  }
}

export async function sendContactEmails(input: ContactEmailInput): Promise<ContactEmailResult> {
  if (!ENV.resendApiKey || !ENV.resendFromEmail) {
    console.error("[Email/Resend] RESEND_API_KEY or RESEND_FROM_EMAIL is not configured");
    return { internalSent: false, confirmationSent: false };
  }

  const resend = new Resend(ENV.resendApiKey);
  const safeSubject = cleanHeader(input.subject).slice(0, 180);
  const safeName = cleanHeader(input.name).slice(0, 180);

  const internal = await deliver(
    resend,
    {
      from: sender(),
      to: [INTERNAL_RECIPIENT],
      replyTo: input.email,
      subject: `Neue Anfrage: ${safeSubject} – ${safeName}`,
      text: internalText(input),
      html: internalHtml(input),
      tags: [
        { name: "form", value: "contact" },
        { name: "recipient_type", value: "internal" },
      ],
    },
    "internal",
  );

  if (!internal.ok) {
    return { internalSent: false, confirmationSent: false };
  }

  const confirmation = await deliver(
    resend,
    {
      from: sender(),
      to: [input.email],
      replyTo: INTERNAL_RECIPIENT,
      subject: "Ihre Anfrage bei VOGT Bestattungen ist eingegangen",
      text: confirmationText(input),
      html: confirmationHtml(input),
      tags: [
        { name: "form", value: "contact" },
        { name: "recipient_type", value: "confirmation" },
      ],
    },
    "confirmation",
  );

  return {
    internalSent: true,
    confirmationSent: confirmation.ok,
    internalMessageId: internal.id,
    confirmationMessageId: confirmation.id,
  };
}
