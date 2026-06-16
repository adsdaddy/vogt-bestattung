/**
 * CtaSection – Reusable CTA block used above the footer on all pages.
 * Shows Leonie portrait, heading, subtext, call button, contact link and Google rating.
 */

import { Link } from "wouter";
import { Star } from "lucide-react";
import { ASSETS, COMPANY } from "../../../shared/company";
import { C } from "./Layout";
import { trackPhoneClick } from "@/hooks/useConversionTracking";

interface CtaSectionProps {
  heading?: string;
  subtext?: string;
}

export default function CtaSection({
  heading = "Fragen zur Bestattung?",
  subtext = "Leonie Vogt berät Sie persönlich, kostenlos, unverbindlich.",
}: CtaSectionProps) {
  return (
    <section style={{ padding: "5rem 1.5rem", background: C.warmWhite, textAlign: "center" }}>
      <div style={{ maxWidth: "36rem", margin: "0 auto" }}>
        <img
          src={ASSETS.leonieHQ}
          alt="Leonie Vogt"
          loading="lazy"
          style={{
            width: "4.5rem",
            height: "4.5rem",
            borderRadius: "9999px",
            objectFit: "cover",
            objectPosition: "top",
            border: `2px solid ${C.gold}`,
            margin: "0 auto 1.25rem",
            display: "block",
          }}
        />
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 400,
            fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
            color: C.navy,
            marginBottom: "0.75rem",
            lineHeight: 1.15,
          }}
        >
          {heading}
        </h2>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 300,
            fontSize: "0.9375rem",
            color: C.stone,
            lineHeight: 1.75,
            marginBottom: "2rem",
          }}
        >
          {subtext}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
          <a
            href={`tel:${COMPANY.phoneTel}`}
            onClick={trackPhoneClick}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: C.gold,
              color: C.navy,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: "0.9375rem",
              padding: "0.875rem 2rem",
              borderRadius: "9999px",
              textDecoration: "none",
            }}
          >
            Jetzt anrufen, 24/7
          </a>
          <Link href="/kontakt">
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "transparent",
                color: C.navy,
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.9375rem",
                padding: "0.875rem 2rem",
                borderRadius: "9999px",
                textDecoration: "none",
                border: `1.5px solid ${C.navy}`,
                cursor: "pointer",
              }}
            >
              Kontaktformular
            </span>
          </Link>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.375rem",
            marginTop: "2rem",
          }}
        >
          <Link href="/bewertungen">
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.375rem",
                fontSize: "0.875rem",
                color: C.stone,
                cursor: "pointer",
                textDecoration: "none",
              }}
            >
              <span style={{ display: "flex", gap: "0.125rem" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={C.gold} stroke={C.gold} />
                ))}
              </span>
              <span style={{ fontWeight: 600, color: C.navy }}>5,0</span>
              <span style={{ borderBottom: `1px solid transparent`, transition: "border-color 0.2s" }}>61 Google-Bewertungen</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
