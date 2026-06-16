/**
 * Sticky Mobile CTA -- CRO skill (lead-gen-website-optimizer)
 * Appears after scrolling past the hero. Dismissible for 24h via localStorage.
 * Desktop: hidden. Mobile only.
 * Upgraded: dual CTA (phone + contact), urgency signal, pulsing dot
 */
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { COMPANY } from "../../../shared/company";
import { trackPhoneClick } from "@/hooks/useConversionTracking";

const DISMISS_KEY = "vogt_sticky_cta_dismissed";
const DISMISS_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const dismissedAt = localStorage.getItem(DISMISS_KEY);
    if (dismissedAt && Date.now() - parseInt(dismissedAt) < DISMISS_DURATION_MS) {
      setDismissed(true);
      return;
    }

    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDismiss = () => {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setDismissed(true);
  };

  if (dismissed) return null;

  return (
    <div
      className={`sticky-mobile-cta md:hidden ${visible ? "visible" : ""}`}
      role="complementary"
      aria-label="Schnellkontakt"
    >
      {/* Urgency strip */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.5rem",
        padding: "0.375rem 1rem",
        background: "rgba(221,170,42,0.12)",
        borderBottom: "1px solid rgba(221,170,42,0.2)",
        fontSize: "0.6875rem",
        color: "rgba(221,170,42,0.9)",
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 400,
        letterSpacing: "0.05em",
      }}>
        <span style={{
          width: "6px", height: "6px", borderRadius: "9999px",
          background: "#52B788",
          display: "inline-block",
          animation: "pulse-dot 2s ease-in-out infinite",
        }} />
        Jetzt erreichbar · 24/7 persönlich
      </div>

      {/* Dual CTA row */}
      <div style={{ display: "flex", gap: "0.5rem", padding: "0.625rem 0.75rem" }}>
        {/* Phone button -- primary */}
        <a
          href={`tel:${COMPANY.phoneTel}`}
          onClick={trackPhoneClick}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.4rem",
            padding: "0.75rem 0.5rem",
            borderRadius: "0.75rem",
            background: "#DDAA2A",
            color: "#0D1B2A",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: "0.875rem",
            textDecoration: "none",
            letterSpacing: "-0.01em",
          }}
          aria-label="VOGT Bestattungen anrufen"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
          </svg>
          Jetzt anrufen
        </a>

        {/* Contact link -- secondary */}
        <Link
          href="/kontakt"
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.4rem",
            padding: "0.75rem 0.5rem",
            borderRadius: "0.75rem",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(221,170,42,0.3)",
            color: "#FAF8F5",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500,
            fontSize: "0.875rem",
            textDecoration: "none",
            letterSpacing: "-0.01em",
          }}
          aria-label="Kontaktformular öffnen"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
          </svg>
          Nachricht
        </Link>

        {/* Dismiss */}
        <button
          className="sticky-mobile-cta-close"
          onClick={handleDismiss}
          aria-label="Schliessen"
          style={{ flexShrink: 0 }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
