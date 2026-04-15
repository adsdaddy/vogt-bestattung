/**
 * VOGT Bestattungen – Shared Layout
 * Design: "Lebendige Würde" — Organisch-modernes Editorial
 * Navy (#0D1B2A) + Gold (#DDAA2A) + Warmweiß (#FAF8F5) + Anthrazit
 * Playfair Display (headings) + Source Sans 3 (body)
 */

import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { COMPANY, ASSETS } from "../../../shared/company";

export const C = {
  navy:       "#0D1B2A",
  navyLight:  "#162435",
  gold:       "#DDAA2A",
  goldLight:  "#E8C45A",
  goldFaint:  "rgba(221,170,42,0.12)",
  white:      "#FFFFFF",
  warmWhite:  "#FAF8F5",
  cream:      "#F0EBE3",
  anthracite: "#1C1917",
  stone:      "#8A8580",
  stoneLight: "#C8C3BC",
  green:      "#2D6A4F",
  greenLight: "#52B788",
};

const navLinks = [
  { href: "/",                    label: "Startseite" },
  { href: "/im-trauerfall",       label: "Im Trauerfall" },
  { href: "/bestattungsarten",    label: "Leistungen" },
  { href: "/vorsorge",            label: "Vorsorge" },
  { href: "/trauerbegleitung",    label: "Trauerbegleitung" },
  { href: "/ueber-uns",           label: "Über uns" },
  { href: "/kontakt",             label: "Kontakt" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <div style={{ background: C.warmWhite, minHeight: "100vh", fontFamily: "'Source Sans 3', sans-serif" }}>
      {/* ── TOP BAR ─────────────────────────────────────────────────────── */}
      <div className="hidden md:flex items-center justify-between px-8 py-2 text-xs" style={{ background: C.navy, color: "rgba(255,255,255,0.5)" }}>
        <span>📍 {COMPANY.address}, {COMPANY.postcode} {COMPANY.city}</span>
        <div className="flex items-center gap-6">
          <a href={`tel:${COMPANY.phoneTel}`} className="hover:text-white transition-colors" style={{ color: C.gold }}>
            📞 {COMPANY.phone}
          </a>
          <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">
            ✉ {COMPANY.email}
          </a>
          <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" style={{ color: C.greenLight }}>
            WhatsApp
          </a>
        </div>
      </div>

      {/* ── MAIN NAV ────────────────────────────────────────────────────── */}
      <nav
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? `rgba(13,27,42,0.97)` : C.navy,
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: `1px solid rgba(221,170,42,0.2)`,
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.3)" : "none",
        }}
      >
        <div className="flex items-center justify-between px-6 md:px-10 py-3">
          {/* Logo */}
          <Link href="/">
            <span className="flex items-center gap-3 cursor-pointer group">
              <img src={ASSETS.logoHeartPng} alt="VOGT Logo" className="w-10 h-10 object-contain" />
              <div>
                <div className="text-base font-bold leading-tight group-hover:text-yellow-300 transition-colors" style={{ color: C.white, fontFamily: "'Playfair Display', serif", letterSpacing: "0.08em" }}>
                  VOGT
                </div>
                <div className="text-xs tracking-widest uppercase leading-tight" style={{ color: C.gold }}>BESTATTUNGEN</div>
              </div>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href}>
                <span
                  className="px-3 py-2 text-sm font-medium rounded transition-all cursor-pointer"
                  style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    color: location === l.href ? C.gold : "rgba(255,255,255,0.75)",
                    background: location === l.href ? C.goldFaint : "transparent",
                    borderBottom: location === l.href ? `2px solid ${C.gold}` : "2px solid transparent",
                  }}
                >
                  {l.label}
                </span>
              </Link>
            ))}
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded text-sm font-semibold transition-all hover:brightness-110"
              style={{ background: C.gold, color: C.navy, fontFamily: "'Source Sans 3', sans-serif" }}
            >
              <span>📞</span> Jetzt anrufen
            </a>
            <button
              className="lg:hidden p-2 rounded"
              style={{ color: C.white }}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Menü"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden px-6 pb-4 flex flex-col gap-1" style={{ borderTop: `1px solid rgba(221,170,42,0.15)` }}>
            {navLinks.map(l => (
              <Link key={l.href} href={l.href}>
                <span
                  className="block px-4 py-3 rounded text-sm font-medium cursor-pointer"
                  style={{
                    color: location === l.href ? C.gold : "rgba(255,255,255,0.8)",
                    background: location === l.href ? C.goldFaint : "transparent",
                    fontFamily: "'Source Sans 3', sans-serif",
                  }}
                >
                  {l.label}
                </span>
              </Link>
            ))}
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded text-sm font-semibold"
              style={{ background: C.gold, color: C.navy }}
            >
              📞 {COMPANY.phone}
            </a>
          </div>
        )}
      </nav>

      {/* ── PAGE CONTENT ────────────────────────────────────────────────── */}
      <main>{children}</main>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer style={{ background: C.navy }}>
        {/* Emergency bar */}
        <div className="py-4 px-6 text-center" style={{ background: "#0A1520", borderBottom: `1px solid rgba(221,170,42,0.2)` }}>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
            <span style={{ color: C.gold }}>24/7 Notfall-Erreichbarkeit:</span>{" "}
            <a href={`tel:${COMPANY.phoneTel}`} className="font-bold hover:text-white transition-colors" style={{ color: C.white }}>
              {COMPANY.phone}
            </a>
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={ASSETS.logoHeartPng} alt="VOGT Logo" className="w-8 h-8 object-contain" />
              <span className="font-bold" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>VOGT BESTATTUNGEN</span>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
              {COMPANY.slogan}
            </p>
            <div className="flex flex-col gap-1 text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              {COMPANY.certifications.map(c => (
                <span key={c} className="flex items-center gap-1.5">
                  <span style={{ color: C.gold }}>✦</span> {c}
                </span>
              ))}
            </div>
          </div>

          {/* Leistungen */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: C.gold }}>Leistungen</h4>
            <ul className="space-y-2">
              {[
                ["Im Trauerfall", "/im-trauerfall"],
                ["Bestattungsarten", "/bestattungsarten"],
                ["Vorsorge", "/vorsorge"],
                ["Trauerbegleitung", "/trauerbegleitung"],
                ["FAQ", "/faq"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="text-sm hover:text-white transition-colors cursor-pointer" style={{ color: "rgba(255,255,255,0.55)" }}>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Regionen */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: C.gold }}>Regionen</h4>
            <ul className="space-y-2">
              {[
                ["Dettingen unter Teck", "/bestatter-dettingen-unter-teck"],
                ["Kirchheim unter Teck", "/bestatter-kirchheim-teck"],
                ["Weilheim an der Teck", "/bestatter-weilheim-teck"],
                ["Bissingen an der Teck", "/bestatter-bissingen-teck"],
                ["Lenningen", "/bestatter-lenningen"],
                ["Owen / Teck", "/bestatter-owen-teck"],
                ["Holzmaden", "/bestatter-holzmaden"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="text-sm hover:text-white transition-colors cursor-pointer" style={{ color: "rgba(255,255,255,0.55)" }}>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: C.gold }}>Kontakt</h4>
            <div className="space-y-3 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
              <p>{COMPANY.address}<br />{COMPANY.postcode} {COMPANY.city}</p>
              <p><a href={`tel:${COMPANY.phoneTel}`} className="hover:text-white transition-colors" style={{ color: C.gold }}>{COMPANY.phone}</a></p>
              <p><a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">{COMPANY.email}</a></p>
              <p className="text-xs pt-2" style={{ color: "rgba(255,255,255,0.3)" }}>
                Mo 10–11:30 Uhr · Do 16–17:30 Uhr<br />
                Termine nach Vereinbarung
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs" style={{ borderTop: `1px solid rgba(255,255,255,0.08)`, color: "rgba(255,255,255,0.3)" }}>
          <span>© {COMPANY.year} {COMPANY.legalName} · Alle Rechte vorbehalten</span>
          <div className="flex gap-4">
            <Link href="/impressum"><span className="hover:text-white transition-colors cursor-pointer">Impressum</span></Link>
            <Link href="/datenschutz"><span className="hover:text-white transition-colors cursor-pointer">Datenschutz</span></Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
