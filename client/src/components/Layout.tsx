/**
 * VOGT Bestattungen – Shared Layout
 * Design: "Lebendige Würde", Organisch-modernes Editorial
 * Navy (#0D1B2A) + Gold (#DDAA2A) + Warmweiß (#FAF8F5) + Anthrazit
 * Playfair Display (headings) + Source Sans 3 (body)
 * SEO: Skip-to-content, ARIA landmarks, dropdown nav for Bestattungsarten
 */

import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { COMPANY, ASSETS } from "../../../shared/company";
import StickyMobileCTA from "./StickyMobileCTA";
import SocialProofToast from "./SocialProofToast";
import WhatsAppFloat from "./WhatsAppFloat";
import { MapPin, Phone, Mail, Feather, Flame, TreePine, Sparkles, Waves, Leaf, Gem } from "lucide-react";
import { trackPhoneClick, trackWhatsAppClick } from "@/hooks/useConversionTracking";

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
  stone:      "#5C5752",   // was #8A8580, darkened for WCAG AA on cream bg
  stoneDark:  "#3D3A36",   // for small text on cream bg
  stoneLight: "#C8C3BC",
  green:      "#2D6A4F",
  greenLight: "#52B788",
};

const leistungenLinks = [
  { href: "/leistungen/bestattung",       label: "Bestattung",       Icon: Feather },
  { href: "/leistungen/vorsorge",         label: "Vorsorge",         Icon: Flame },
  { href: "/leistungen/ueberfuehrung",    label: "Überführung",      Icon: TreePine },
  { href: "/leistungen/trauerfeier",      label: "Trauerfeier",      Icon: Sparkles },
  { href: "/leistungen/trauerrede",       label: "Trauerrede",       Icon: Waves },
  { href: "/leistungen/trauerbegleitung", label: "Trauerbegleitung", Icon: Leaf },
  { href: "/leistungen/oase-der-ewigkeit", label: "Oase der Ewigkeit", Icon: TreePine },
];

const navLinks = [
  { href: "/leistungen",          label: "Leistungen", hasDropdown: true },
  { href: "/informationen",       label: "Informationen" },
  { href: "/ueber-mich",          label: "Über mich", hasDropdown: true },
  { href: "/kontakt",             label: "Kontakt" },
];

const ueberUnsLinks = [
  { href: "/ueber-mich",  label: "Über mich" },
  { href: "/presse",      label: "Presse" },
];

const moreLinks = [
  { href: "/bestattungsarten/erdbestattung", label: "Erdbestattung" },
  { href: "/bestattungsarten/feuerbestattung", label: "Feuerbestattung" },
  { href: "/bestattungsarten/baumbestattung", label: "Baumbestattung" },
  { href: "/bestattungsarten/einaescherung", label: "Einäscherung" },
  { href: "/bestattungsarten/seebestattung", label: "Seebestattung" },
  { href: "/bestattungsarten/anonyme-bestattung", label: "Anonyme Bestattung" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [ueberUnsDropdownOpen, setUeberUnsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const moreDropdownRef = useRef<HTMLDivElement>(null);
  const ueberUnsDropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ueberUnsTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = () => { if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current); setDropdownOpen(true); };
  const closeDropdown = () => { dropdownTimeout.current = setTimeout(() => setDropdownOpen(false), 150); };
  const openUeberUns = () => { if (ueberUnsTimeout.current) clearTimeout(ueberUnsTimeout.current); setUeberUnsDropdownOpen(true); };
  const closeUeberUns = () => { ueberUnsTimeout.current = setTimeout(() => setUeberUnsDropdownOpen(false), 150); };

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => { setMenuOpen(false); setDropdownOpen(false); setMoreDropdownOpen(false); setUeberUnsDropdownOpen(false); }, [location]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
      if (moreDropdownRef.current && !moreDropdownRef.current.contains(e.target as Node)) {
        setMoreDropdownOpen(false);
      }
      if (ueberUnsDropdownRef.current && !ueberUnsDropdownRef.current.contains(e.target as Node)) {
        setUeberUnsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isLeistungenActive = location.startsWith("/leistungen");
  const isUeberUnsActive = ueberUnsLinks.some(l => location === l.href);

  return (
    <div style={{ background: C.warmWhite, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif" }}>
      {/* -- SKIP TO CONTENT (Accessibility + SEO) ------------------------- */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:rounded focus:text-sm focus:font-semibold"
        style={{ background: C.gold, color: C.navy }}
      >
        Zum Inhalt springen
      </a>

      {/* -- TOP BAR ------------------------------------------------------- */}


      {/* -- MAIN NAV ------------------------------------------------------------------------ */}
      <nav
        role="navigation"
        aria-label="Hauptnavigation"
        data-react-header="true"
        className="sticky top-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(250,248,245,0.96)" : C.warmWhite,
          backdropFilter: scrolled ? "blur(24px) saturate(160%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px) saturate(160%)" : "none",
          borderBottom: `1px solid rgba(221,170,42,${scrolled ? "0.18" : "0.1"})`,
          boxShadow: scrolled ? "0 2px 32px rgba(13,27,42,0.07)" : "none",
        }}
      >
        <div className="flex items-center justify-between px-6 md:px-10" style={{ height: "4rem" }}>
          {/* Editorial brand mark */}
          <Link href="/">
            <span className="flex items-center gap-3 cursor-pointer" aria-label="VOGT Bestattungen – Startseite">
              <img src={ASSETS.logoHeartSmall} alt="VOGT Bestattungen Logo" className="h-9 w-auto object-contain" width={36} height={36} loading="eager" decoding="async" />
              <div style={{ lineHeight: 1 }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.0625rem", letterSpacing: "0.12em", color: C.navy }}>VOGT</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.6875rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4A3800", marginTop: "1px" }}>Bestattungen</div>
              </div>
            </span>
          </Link>

          {/* Desktop pill nav */}
          <div className="hidden lg:flex items-center gap-0.5 px-3 py-1.5 pill-nav">
            {navLinks.filter(l => l.href !== "/").map(l => {
              if (l.href === "/leistungen") {
                return (
                  <div key={l.href} className="relative" ref={dropdownRef} onMouseEnter={openDropdown} onMouseLeave={closeDropdown}>
                    <Link href="/leistungen">
                      <span
                        className={`nav-link flex items-center gap-1 cursor-pointer ${isLeistungenActive ? "active" : ""}`}
                        aria-haspopup="true"
                      >
                        {l.label}
                        <svg width="8" height="5" viewBox="0 0 8 5" fill="none" style={{ opacity: 0.5, transition: "transform 0.2s", transform: dropdownOpen ? "rotate(180deg)" : "none" }}>
                          <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    </Link>
                    {dropdownOpen && (
                      <>
                      <div className="absolute top-full left-1/2 h-4 w-full" style={{ transform: "translateX(-50%)", zIndex: 99 }} />
                      <div
                        className="absolute top-full left-1/2 mt-3 rounded-2xl overflow-hidden"
                        style={{
                          transform: "translateX(-50%)",
                          background: C.warmWhite,
                          border: `1px solid rgba(221,170,42,0.18)`,
                          boxShadow: "0 16px 48px rgba(13,27,42,0.14), 0 1px 0 rgba(255,255,255,0.9) inset",
                          minWidth: "240px",
                          zIndex: 100,
                        }}
                      >
                        <Link href="/leistungen">
                          <span className="flex items-center justify-between px-5 py-3.5 cursor-pointer hover:bg-amber-50 transition-colors" style={{ borderBottom: `1px solid rgba(221,170,42,0.12)` }}>
                            <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.625rem", letterSpacing: "0.2em", textTransform: "uppercase", color: C.gold }}>Alle Leistungen</span>
                            <span style={{ color: C.gold, fontSize: "0.75rem" }}>&#8594;</span>
                          </span>
                        </Link>
                        <div className="py-2">
                          {leistungenLinks.map(b => (
                            <Link key={b.href} href={b.href}>
                              <span
                                className="flex items-center px-5 py-2.5 cursor-pointer hover:bg-amber-50 transition-colors"
                                style={{ color: location === b.href ? C.gold : "rgba(13,27,42,0.75)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem" }}
                              >
                                {b.label}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                      </>
                    )}
                  </div>
                );
              } else if (l.href === "/ueber-mich" && l.hasDropdown) {
                return (
                  <div key={l.href} className="relative" ref={ueberUnsDropdownRef} onMouseEnter={openUeberUns} onMouseLeave={closeUeberUns}>
                    <Link href="/ueber-mich">
                      <span
                        className={`nav-link flex items-center gap-1 cursor-pointer ${isUeberUnsActive ? "active" : ""}`}
                        aria-haspopup="true"
                      >
                        {l.label}
                        <svg width="8" height="5" viewBox="0 0 8 5" fill="none" style={{ opacity: 0.5, transition: "transform 0.2s", transform: ueberUnsDropdownOpen ? "rotate(180deg)" : "none" }}>
                          <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    </Link>
                    {ueberUnsDropdownOpen && (
                      <>
                      <div className="absolute top-full right-0 h-4 w-full" style={{ zIndex: 99 }} />
                      <div
                        className="absolute top-full right-0 mt-3 rounded-2xl overflow-hidden"
                        style={{
                          background: C.warmWhite,
                          border: `1px solid rgba(221,170,42,0.18)`,
                          boxShadow: "0 16px 48px rgba(13,27,42,0.14), 0 1px 0 rgba(255,255,255,0.9) inset",
                          minWidth: "200px",
                          zIndex: 100,
                        }}
                      >
                        <div className="py-2">
                          {ueberUnsLinks.map(m => (
                            <Link key={m.href} href={m.href}>
                              <span
                                className="flex items-center px-5 py-2.5 cursor-pointer hover:bg-amber-50 transition-colors"
                                style={{ color: location === m.href ? C.gold : "rgba(13,27,42,0.75)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem" }}
                              >
                                {m.label}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                      </>
                    )}
                  </div>
                );
              }
              return (
                <Link key={l.href} href={l.href}>
                  <span className={`nav-link ${location === l.href ? "active" : ""}`}>
                    {l.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="btn-gold hidden md:inline-flex"
              style={{ padding: "0.625rem 1.5rem", fontSize: "0.875rem", fontWeight: 600, letterSpacing: "0.02em" }}
              aria-label="Jetzt VOGT Bestattungen anrufen"
              onClick={trackPhoneClick}
            >
              {COMPANY.phone}
            </a>
            <a
              href={COMPANY.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full font-semibold transition-colors"
              style={{ padding: "0.625rem 1.25rem", fontSize: "0.625rem", background: C.greenLight, color: C.white, letterSpacing: "0.08em", textTransform: "uppercase" }}
              aria-label="WhatsApp"
              onClick={trackWhatsAppClick}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </a>
            <button
              className="lg:hidden p-2"
              style={{ color: C.navy }}
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
              aria-expanded={menuOpen}
            >
              {menuOpen
                ? <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                : <svg width="20" height="14" viewBox="0 0 20 14" fill="none"><path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              }
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="lg:hidden px-6 pb-6 pt-2 flex flex-col gap-0.5" style={{ borderTop: `1px solid rgba(221,170,42,0.12)`, background: C.warmWhite }}>
            {navLinks.map(l => (
              <div key={l.href}>
                <Link href={l.href}>
                  <span
                    className="block px-4 py-3 rounded-lg text-sm cursor-pointer transition-colors"
                    style={{
                      color: (location.startsWith(l.href) && l.href !== "/") || location === l.href ? C.gold : "rgba(13,27,42,0.7)",
                      background: (location.startsWith(l.href) && l.href !== "/") || location === l.href ? "rgba(221,170,42,0.07)" : "transparent",
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 400,
                      fontSize: "0.8125rem",
                      letterSpacing: "0.03em",
                    }}
                  >
                    {l.label}
                  </span>
                </Link>
                {l.hasDropdown && (
                  <div className="ml-4 flex flex-col gap-0.5 mb-1">
                    {(l.href === "/ueber-mich" ? ueberUnsLinks : leistungenLinks).map(b => (
                      <Link key={b.href} href={b.href}>
                        <span
                          className="block px-4 py-2 rounded text-xs cursor-pointer transition-colors"
                          style={{ color: "rgba(13,27,42,0.45)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
                        >
                          {b.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {/* Weitere Bestattungsarten in mobile drawer */}
            <div style={{ borderTop: `1px solid rgba(221,170,42,0.08)`, paddingTop: "0.25rem", marginTop: "0.25rem" }}>
              <span className="block px-4 py-1.5 text-xs uppercase tracking-widest" style={{ color: C.gold, fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>Weitere Bestattungsarten</span>
              {moreLinks.map(m => (
                <Link key={m.href} href={m.href}>
                  <span
                    className="block px-4 py-3 rounded-lg text-sm cursor-pointer transition-colors"
                    style={{
                      color: location === m.href ? C.gold : "rgba(13,27,42,0.7)",
                      background: location === m.href ? "rgba(221,170,42,0.07)" : "transparent",
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 400,
                      fontSize: "0.8125rem",
                      letterSpacing: "0.03em",
                    }}
                  >
                    {m.label}
                  </span>
                </Link>
              ))}
            </div>
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="btn-gold mt-3 justify-center"
              style={{ fontSize: "0.6875rem" }}
              onClick={trackPhoneClick}
            >
              {COMPANY.phone}
            </a>
          </div>
        )}
      </nav>

      {/* -- PAGE CONTENT -------------------------------------------------- */}
      <main id="main-content" role="main">{children}</main>

      {/* -- FOOTER -------------------------------------------------------- */}
      <footer role="contentinfo" style={{ background: C.navy }}>
        {/* Emergency bar */}
        <div className="py-4 px-6 text-center" style={{ background: "#0A1520", borderBottom: `1px solid rgba(221,170,42,0.2)` }}>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
            <span style={{ color: C.gold }}>24/7 Notfall-Erreichbarkeit:</span>{" "}
            <a href={`tel:${COMPANY.phoneTel}`} className="font-bold hover:text-white transition-colors" style={{ color: C.white }} onClick={trackPhoneClick}>
              {COMPANY.phone}
            </a>
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={ASSETS.logoHeartSmall} alt="VOGT Bestattungen" className="h-12 w-auto object-contain" width={48} height={48} loading="lazy" />
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.7)" }}>
              {COMPANY.slogan}
            </p>
            <div className="flex flex-col gap-1 text-xs" style={{ color: "rgba(255,255,255,0.78)" }}>
              {COMPANY.certifications.map(c => (
                <span key={c} className="flex items-center gap-1.5">
                  <img src={ASSETS.herzGoldIcon} alt="" width={12} height={12} className="w-3 h-3 object-contain flex-shrink-0" aria-hidden="true" /> {c}
                </span>
              ))}
            </div>
          </div>

          {/* Unternehmen */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: C.gold }}>Unternehmen</h3>
            <ul className="space-y-2">
              {[
                ["Über mich", "/ueber-mich"],
                ["Bewertungen", "/bewertungen"],
                ["Kontakt", "/kontakt"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="text-sm hover:text-white transition-colors cursor-pointer" style={{ color: "rgba(255,255,255,0.72)" }}>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Leistungen */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: C.gold }}>Leistungen</h3>
            <ul className="space-y-2">
              {[
                ["Im Trauerfall", "/im-trauerfall"],
                ["Informationen", "/informationen"],
                ["Trauerbegleitung", "/trauerbegleitung"],
                ["FAQ", "/faq"],
                ["Bestattung", "/leistungen/bestattung"],
                ["Vorsorge", "/leistungen/vorsorge"],
                ["Überführung", "/leistungen/ueberfuehrung"],
                ["Trauerfeier", "/leistungen/trauerfeier"],
                ["Trauerrede", "/leistungen/trauerrede"],
                ["Blog & Ratgeber", "/blog"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="text-sm hover:text-white transition-colors cursor-pointer" style={{ color: "rgba(255,255,255,0.72)" }}>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Bestattungsarten */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: C.gold }}>Bestattungsarten</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/bestattungsarten">
                  <span className="text-sm font-semibold hover:text-white transition-colors cursor-pointer" style={{ color: "rgba(255,255,255,0.9)" }}>Alle Bestattungsarten →</span>
                </Link>
              </li>
              {[
                ["Erdbestattung", "/bestattungsarten/erdbestattung"],
                ["Feuerbestattung", "/bestattungsarten/feuerbestattung"],
                ["Baumbestattung", "/bestattungsarten/baumbestattung"],
                ["Einäscherung", "/bestattungsarten/einaescherung"],
                ["Seebestattung", "/bestattungsarten/seebestattung"],
                ["Anonyme Bestattung", "/bestattungsarten/anonyme-bestattung"],
                ["Oase der Ewigkeit", "/oase-der-ewigkeit"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="text-sm hover:text-white transition-colors cursor-pointer" style={{ color: "rgba(255,255,255,0.72)" }}>{label}</span>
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
                ["Überregional tätig", "/bestatter/ueberregional"],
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
                    <span className="text-sm hover:text-white transition-colors cursor-pointer" style={{ color: "rgba(255,255,255,0.72)" }}>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4" style={{ color: C.gold }}>Kontakt</h3>
            <address className="not-italic space-y-3 text-sm" style={{ color: "rgba(255,255,255,0.72)" }}>
              <p>{COMPANY.address}<br />{COMPANY.postcode} {COMPANY.city}</p>
              <p><a href={`tel:${COMPANY.phoneTel}`} className="hover:text-white transition-colors" style={{ color: C.gold }} onClick={trackPhoneClick}>{COMPANY.phone}</a></p>
              <p><a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">{COMPANY.email}</a></p>
              <p className="text-xs pt-2" style={{ color: "rgba(255,255,255,0.72)" }}>
                24/7 Erreichbar<br />
                Termine nach Absprache
              </p>
              <div className="flex gap-4 pt-3 text-sm">
                <Link href="/impressum" className="hover:text-white transition-colors" style={{ color: C.goldLight }}>Impressum</Link>
                <Link href="/datenschutz" className="hover:text-white transition-colors" style={{ color: C.goldLight }}>Datenschutz</Link>
              </div>
            </address>
          </div>
        </div>

        {/* Trust badge strip */}
        <div className="px-6 py-3 flex flex-wrap items-center justify-center gap-4 text-xs" style={{ borderTop: `1px solid rgba(255,255,255,0.06)`, color: "rgba(255,255,255,0.78)" }}>
          <span className="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#52B788' }}><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            SSL-verschlüsselt
          </span>
          <span className="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#52B788' }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            DSGVO-konform
          </span>
          <span className="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#DDAA2A' }}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            Handwerkskammer-zertifiziert
          </span>
          <span className="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#DDAA2A' }}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            24/7 erreichbar
          </span>
        </div>

        <div className="px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs" style={{ borderTop: `1px solid rgba(255,255,255,0.08)`, color: "rgba(255,255,255,0.72)" }}>
          <span>© {COMPANY.year} {COMPANY.legalName} · Alle Rechte vorbehalten</span>
          <div className="flex gap-4">
            <button
              onClick={() => { localStorage.removeItem("vogt_cookie_consent"); window.location.reload(); }}
              className="hover:text-white transition-colors cursor-pointer"
              style={{ background: "none", border: "none", color: "rgba(255,255,255,0.55)", fontSize: "inherit", fontFamily: "inherit", padding: 0 }}
            >
              Cookie-Einstellungen
            </button>
          </div>
        </div>
      </footer>
      <StickyMobileCTA />
      <SocialProofToast />
      <WhatsAppFloat />
    </div>
  );
}
