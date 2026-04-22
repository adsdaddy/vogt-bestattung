/**
 * VOGT Bestattungen – Shared Layout
 * Design: "Lebendige Würde" — Organisch-modernes Editorial
 * Navy (#0D1B2A) + Gold (#DDAA2A) + Warmweiß (#FAF8F5) + Anthrazit
 * Playfair Display (headings) + Source Sans 3 (body)
 * SEO: Skip-to-content, ARIA landmarks, dropdown nav for Bestattungsarten
 */

import { useState, useEffect, useRef } from "react";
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

const bestattungsartenLinks = [
  { href: "/bestattungsarten/erdbestattung",      label: "Erdbestattung",       icon: "🕊️" },
  { href: "/bestattungsarten/feuerbestattung",    label: "Feuerbestattung",     icon: "🔥" },
  { href: "/bestattungsarten/baumbestattung",     label: "Baumbestattung",      icon: "🌲" },
  { href: "/bestattungsarten/einaescherung",      label: "Einäscherung",        icon: "✨" },
  { href: "/bestattungsarten/seebestattung",      label: "Seebestattung",       icon: "🌊" },
  { href: "/bestattungsarten/anonyme-bestattung", label: "Anonyme Bestattung",  icon: "🌿" },
  { href: "/bestattungsarten/luftbestattung",     label: "Luftbestattung",      icon: "🕊️" },
  { href: "/bestattungsarten/diamantbestattung",   label: "Diamantbestattung",    icon: "💎" },
];

const navLinks = [
  { href: "/",                    label: "Startseite" },
  { href: "/im-trauerfall",       label: "Im Trauerfall" },
  { href: "/bestattungsarten",    label: "Leistungen", hasDropdown: true },
  { href: "/vorsorge",            label: "Vorsorge" },
  { href: "/bestattungsvorsorge",  label: "Bestattungsvorsorge" },
  { href: "/trauerbegleitung",    label: "Trauerbegleitung" },
  { href: "/ueber-uns",           label: "Über uns" },
  { href: "/kontakt",             label: "Kontakt" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => { setMenuOpen(false); setDropdownOpen(false); }, [location]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isLeistungenActive = location.startsWith("/bestattungsarten");

  return (
    <div style={{ background: C.warmWhite, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif" }}>
      {/* ── SKIP TO CONTENT (Accessibility + SEO) ───────────────────────── */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:rounded focus:text-sm focus:font-semibold"
        style={{ background: C.gold, color: C.navy }}
      >
        Zum Inhalt springen
      </a>

      {/* ── TOP BAR ─────────────────────────────────────────────────────── */}
      <div className="hidden md:flex items-center justify-between px-8 py-2 text-xs" style={{ background: C.navy, color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.02em" }}>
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
        role="navigation"
        aria-label="Hauptnavigation"
        className="sticky top-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(250,248,245,0.92)" : C.warmWhite,
          backdropFilter: scrolled ? "blur(24px) saturate(160%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px) saturate(160%)" : "none",
          borderBottom: `1px solid rgba(221,170,42,${scrolled ? "0.2" : "0.12"})`,
          boxShadow: scrolled ? "0 2px 24px rgba(13,27,42,0.08)" : "none",
        }}
      >
        <div className="flex items-center justify-between px-6 md:px-10 py-3">
          {/* Logo */}
          <Link href="/">
            <span className="flex items-center gap-3 cursor-pointer group" aria-label="VOGT Bestattungen – Startseite">
              <img src={ASSETS.logoHeartPng} alt="VOGT Bestattungen Logo" className="w-10 h-10 object-contain" width={40} height={40} />
              <div>
                <div className="text-base font-bold leading-tight transition-colors" style={{ color: C.navy, fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, letterSpacing: "0.06em" }}>
                  VOGT
                </div>
                <div className="text-xs tracking-widest uppercase leading-tight" style={{ color: C.gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, letterSpacing: "0.2em" }}>BESTATTUNGEN</div>
              </div>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(l => {
              if (l.hasDropdown) {
                return (
                  <div key={l.href} className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setDropdownOpen(v => !v)}
                      onMouseEnter={() => setDropdownOpen(true)}
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded transition-all cursor-pointer"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontWeight: 400,
                        fontSize: "0.8125rem",
                        letterSpacing: "0.01em",
                        color: isLeistungenActive ? C.gold : C.navy,
                        background: isLeistungenActive ? "rgba(221,170,42,0.08)" : "transparent",
                        borderBottom: isLeistungenActive ? `2px solid ${C.gold}` : "2px solid transparent",
                        border: "none",
                      }}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                    >
                      {l.label}
                      <span className="text-xs" style={{ opacity: 0.7 }}>{dropdownOpen ? "▲" : "▼"}</span>
                    </button>
                    {dropdownOpen && (
                      <div
                        className="absolute top-full left-0 mt-1 rounded-xl overflow-hidden shadow-2xl"
                        style={{
                          background: C.warmWhite,
                          border: `1px solid rgba(221,170,42,0.2)`,
                          boxShadow: "0 8px 32px rgba(13,27,42,0.12)",
                          minWidth: "220px",
                          zIndex: 100,
                        }}
                        onMouseLeave={() => setDropdownOpen(false)}
                      >
                        <Link href="/bestattungsarten">
                          <span className="flex items-center gap-2 px-4 py-3 text-xs font-semibold tracking-widest uppercase cursor-pointer transition-colors" style={{ color: C.gold, borderBottom: `1px solid rgba(221,170,42,0.15)`, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.18em" }}>
                            Alle Bestattungsarten →
                          </span>
                        </Link>
                        {bestattungsartenLinks.map(b => (
                          <Link key={b.href} href={b.href}>
                            <span
                              className="flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer hover:bg-amber-50 transition-colors"
                              style={{ color: location === b.href ? C.gold : C.navy, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
                            >
                              <span>{b.icon}</span> {b.label}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link key={l.href} href={l.href}>
                  <span
                    className="px-3 py-2 text-sm rounded transition-all cursor-pointer"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 400,
                      fontSize: "0.8125rem",
                      letterSpacing: "0.01em",
                      color: location === l.href ? C.gold : C.navy,
                      background: location === l.href ? "rgba(221,170,42,0.08)" : "transparent",
                      borderBottom: location === l.href ? `2px solid ${C.gold}` : "2px solid transparent",
                    }}
                  >
                    {l.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all hover:brightness-110 hover:-translate-y-0.5"
              style={{ background: C.gold, color: C.navy, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.8125rem", letterSpacing: "0.04em", boxShadow: "0 2px 12px rgba(221,170,42,0.35)" }}
              aria-label="Jetzt VOGT Bestattungen anrufen"
            >
              <span aria-hidden="true">📞</span> Jetzt anrufen
            </a>
            <button
              className="lg:hidden p-2 rounded"
              style={{ color: C.white }}
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden px-6 pb-4 flex flex-col gap-1" style={{ borderTop: `1px solid rgba(221,170,42,0.15)`, background: C.warmWhite }}>
            {navLinks.map(l => (
              <div key={l.href}>
                <Link href={l.href}>
                  <span
                    className="block px-4 py-3 rounded text-sm cursor-pointer"
                    style={{
                      color: location.startsWith(l.href) && l.href !== "/" ? C.gold : location === l.href ? C.gold : C.navy,
                      background: (location.startsWith(l.href) && l.href !== "/") || location === l.href ? "rgba(221,170,42,0.08)" : "transparent",
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 400,
                    }}
                  >
                    {l.label}
                  </span>
                </Link>
                {/* Mobile sub-items for Bestattungsarten */}
                {l.hasDropdown && (
                  <div className="ml-4 flex flex-col gap-0.5 mb-1">
                    {bestattungsartenLinks.map(b => (
                      <Link key={b.href} href={b.href}>
                        <span
                          className="flex items-center gap-2 px-4 py-2 rounded text-xs cursor-pointer"
                          style={{ color: "rgba(13,27,42,0.55)", fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {b.icon} {b.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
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
      <main id="main-content" role="main">{children}</main>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer role="contentinfo" style={{ background: C.navy }}>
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
              <img src={ASSETS.logoHeartPng} alt="VOGT Bestattungen" className="w-8 h-8 object-contain" width={32} height={32} loading="lazy" />
              <span className="font-bold" style={{ color: C.white, fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.06em", fontWeight: 600 }}>VOGT BESTATTUNGEN</span>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
              {COMPANY.slogan}
            </p>
            <div className="flex flex-col gap-1 text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              {COMPANY.certifications.map(c => (
                <span key={c} className="flex items-center gap-1.5">
                  <span style={{ color: C.gold }} aria-hidden="true">✦</span> {c}
                </span>
              ))}
            </div>
          </div>

          {/* Leistungen */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: C.gold }}>Leistungen</h3>
            <ul className="space-y-2">
              {[
                ["Im Trauerfall", "/im-trauerfall"],
                ["Bestattungsarten", "/bestattungsarten"],
                ["Erdbestattung", "/bestattungsarten/erdbestattung"],
                ["Feuerbestattung", "/bestattungsarten/feuerbestattung"],
                ["Baumbestattung", "/bestattungsarten/baumbestattung"],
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
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: C.gold }}>Regionen</h3>
            <ul className="space-y-2">
              {[
                ["Dettingen unter Teck", "/bestatter/dettingen"],
                ["Kirchheim unter Teck", "/bestatter/kirchheim-teck"],
                ["Weilheim an der Teck", "/bestatter/weilheim-teck"],
                ["Bissingen an der Teck", "/bestatter/bissingen"],
                ["Lenningen", "/bestatter/lenningen"],
                ["Owen / Teck", "/bestatter/owen"],
                ["Holzmaden", "/bestatter/holzmaden"],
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
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: C.gold }}>Kontakt</h3>
            <address className="not-italic space-y-3 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
              <p>{COMPANY.address}<br />{COMPANY.postcode} {COMPANY.city}</p>
              <p><a href={`tel:${COMPANY.phoneTel}`} className="hover:text-white transition-colors" style={{ color: C.gold }}>{COMPANY.phone}</a></p>
              <p><a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">{COMPANY.email}</a></p>
              <p className="text-xs pt-2" style={{ color: "rgba(255,255,255,0.3)" }}>
                Mo 10–11:30 Uhr · Do 16–17:30 Uhr<br />
                Termine nach Vereinbarung
              </p>
            </address>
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
