/**
 * VOGT Bestattungen – Brand Guide (v2 — Simplified & Elegant)
 *
 * Design: "Stille Eleganz"
 * - Viel Weißraum, klare Hierarchie, wenig Dekoration
 * - Navy (#0D1B2A) + Gold (#DDAA2A) + Warmweiß (#F8F6F2)
 * - Leonie Vogt prominent als Gesicht der Marke
 * - Playfair Display (serif) + Source Sans 3 (sans)
 * - Trustworthy: klare Linien, keine Spielereien
 */

import { useEffect, useRef, useState } from "react";
import { ASSETS, COMPANY } from "../../../shared/company";

// ─── CDN URLs ─────────────────────────────────────────────────────────────────
const LOGO = ASSETS.logoOfficial;          // Official SVG from vogtbestattung.de
const LEONIE = ASSETS.leonieHQ;            // High-quality portrait
const IMG_FOREST = ASSETS.imgLightForest;
const IMG_FOGGY = ASSETS.imgFoggyForest;
const IMG_LEAF = ASSETS.imgLeafRock;
const IMG_POPPY = ASSETS.imgPoppyField;
const IMG_SEAGULL = ASSETS.imgSeagull;
const IMG_DEER = ASSETS.imgDeer;
const IMG_URN = ASSETS.imgWoodenUrn;
const IMG_BLOSSOMS = ASSETS.imgWhiteBlossoms;
const IMG_BALLOON = ASSETS.imgHeartBalloon;

// Suppress unused import warning — leonieHQ is used via LEONIE constant
void ASSETS.imgLeoniePortrait;

// ─── Brand tokens ─────────────────────────────────────────────────────────────
const C = {
  navy:      "#0D1B2A",
  navyMid:   "#1A2E42",
  gold:      "#DDAA2A",
  goldLight: "#E8C55A",
  white:     "#FFFFFF",
  warmWhite: "#F8F6F2",
  cream:     "#EDE9E1",
  stone:     "#8C8680",
  darkStone: "#3D3A36",
};

// ─── Scroll-reveal ────────────────────────────────────────────────────────────
function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        }, delay);
        obs.unobserve(el);
      }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return (
    <div
      ref={ref}
      className={className}
      style={{ opacity: 0, transform: "translateY(20px)", transition: "opacity 0.8s ease, transform 0.8s ease" }}
    >
      {children}
    </div>
  );
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({ id, bg = C.warmWhite, children, className = "" }: {
  id?: string; bg?: string; children: React.ReactNode; className?: string;
}) {
  return (
    <section id={id} className={`py-28 ${className}`} style={{ backgroundColor: bg }}>
      <div className="max-w-6xl mx-auto px-8 lg:px-16">
        {children}
      </div>
    </section>
  );
}

// ─── Section eyebrow + heading ────────────────────────────────────────────────
function SectionHead({ eyebrow, title, light = false }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <FadeUp>
      <p className="text-xs tracking-[0.3em] uppercase mb-4 font-semibold" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>
        {eyebrow}
      </p>
      <h2 className="text-4xl md:text-5xl font-semibold leading-tight mb-8" style={{ color: light ? C.white : C.navy, fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}>
        {title}
      </h2>
      <div className="w-10 h-px mb-12" style={{ backgroundColor: C.gold }} />
    </FadeUp>
  );
}

// ─── Clickable color swatch ───────────────────────────────────────────────────
function Swatch({ hex, name, role }: { hex: string; name: string; role: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div
      onClick={() => { navigator.clipboard.writeText(hex); setCopied(true); setTimeout(() => setCopied(false), 1600); }}
      className="cursor-pointer group"
    >
      <div
        className="h-20 rounded-lg mb-3 transition-transform duration-200 group-hover:scale-105 shadow-sm"
        style={{ backgroundColor: hex, border: hex === C.white ? `1px solid ${C.cream}` : "none" }}
      />
      <p className="text-sm font-semibold mb-0.5" style={{ color: C.navy, fontFamily: "'Source Sans 3', sans-serif" }}>{name}</p>
      <p className="text-xs font-mono mb-0.5" style={{ color: copied ? "#16a34a" : C.stone }}>{copied ? "Kopiert ✓" : hex}</p>
      <p className="text-xs" style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}>{role}</p>
    </div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
const SECTIONS = [
  { id: "intro",      label: "Intro" },
  { id: "logo",       label: "Logo" },
  { id: "farben",     label: "Farben" },
  { id: "typografie", label: "Typografie" },
  { id: "gesicht",    label: "Gesicht" },
  { id: "fotos",      label: "Fotografie" },
  { id: "werte",      label: "Werte" },
  { id: "stimme",     label: "Stimme" },
  { id: "system",     label: "System" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      for (const s of [...SECTIONS].reverse()) {
        const el = document.getElementById(s.id);
        if (el && window.scrollY >= el.offsetTop - 140) { setActive(s.id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{ backgroundColor: scrolled ? `${C.navy}F5` : "transparent", backdropFilter: scrolled ? "blur(12px)" : "none" }}
    >
      <div className="max-w-6xl mx-auto px-8 lg:px-16 flex items-center justify-between h-16">
        <img src={LOGO} alt="VOGT Bestattungen" className="h-9 w-auto" style={{ filter: "brightness(0) invert(1)" }} />
        <div className="hidden lg:flex items-center gap-1">
          {SECTIONS.map(s => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200"
              style={{
                fontFamily: "'Source Sans 3', sans-serif",
                color: active === s.id ? C.gold : "rgba(255,255,255,0.55)",
                backgroundColor: active === s.id ? "rgba(255,255,255,0.08)" : "transparent",
              }}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
export default function BrandGuide() {
  return (
    <div style={{ backgroundColor: C.warmWhite, fontFamily: "'Source Sans 3', sans-serif" }}>
      <Nav />

      {/* ── INTRO ─────────────────────────────────────────────────────────── */}
      <section
        id="intro"
        className="relative min-h-screen flex items-end overflow-hidden"
        style={{ backgroundColor: C.navy }}
      >
        {/* Background image — subtle, right side */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${IMG_FOREST})`,
            backgroundSize: "cover",
            backgroundPosition: "center 35%",
            opacity: 0.18,
          }}
        />

        {/* Leonie — large, right-aligned, prominent */}
        <div className="absolute right-0 bottom-0 h-full flex items-end pointer-events-none" style={{ width: "45%" }}>
          <img
            src={LEONIE}
            alt="Leonie Vogt"
            className="w-full h-full object-cover object-top"
            style={{ maskImage: "linear-gradient(to right, transparent 0%, black 25%, black 80%, transparent 100%), linear-gradient(to top, transparent 0%, black 8%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 25%, black 80%, transparent 100%)", maskComposite: "intersect", WebkitMaskComposite: "source-in" }}
          />
          {/* Gradient fade at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-40" style={{ background: `linear-gradient(to top, ${C.navy}, transparent)` }} />
        </div>

        {/* Left content */}
        <div className="relative z-10 max-w-6xl mx-auto px-8 lg:px-16 pb-24 pt-32 w-full">
          <div className="max-w-lg">
            <FadeUp>
              <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-8" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>
                Identitätshandbuch · {COMPANY.year}
              </p>
            </FadeUp>
            <FadeUp delay={100}>
              <h1
                className="text-7xl md:text-8xl font-semibold leading-none mb-6"
                style={{ color: C.white, fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
              >
                Brand<br />
                <span style={{ color: C.gold }}>Guide</span>
              </h1>
            </FadeUp>
            <FadeUp delay={200}>
              <p className="text-lg mb-10 leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                Die visuelle Identität von <strong style={{ color: C.white }}>Vogt Bestattungen</strong> — ein Leitfaden für würdevolle, moderne Kommunikation.
              </p>
            </FadeUp>
            <FadeUp delay={300}>
              <div className="flex flex-wrap gap-2">
                {["Würde", "Wärme", "Vertrauen", "Nähe"].map(v => (
                  <span
                    key={v}
                    className="px-4 py-1.5 text-sm rounded-full"
                    style={{ border: `1px solid rgba(221,170,42,0.4)`, color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {v}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <div className="w-px h-12" style={{ background: `linear-gradient(to bottom, ${C.gold}, transparent)` }} />
        </div>
      </section>

      {/* ── LOGO ──────────────────────────────────────────────────────────── */}
      <Section id="logo">
        <SectionHead eyebrow="01 — Logo" title="Markenzeichen" />

        {/* Primary logo on light */}
        <FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div>
              <div
                className="rounded-xl flex items-center justify-center p-12"
                style={{ backgroundColor: C.warmWhite, border: `1px solid ${C.cream}` }}
              >
                <img src={LOGO} alt="VOGT Logo" className="w-56 h-auto" />
              </div>
              <p className="text-xs text-center mt-3" style={{ color: C.stone }}>Primär — heller Hintergrund</p>
            </div>
            <div>
              <div
                className="rounded-xl flex items-center justify-center p-12"
                style={{ backgroundColor: C.navy }}
              >
                <img src={LOGO} alt="VOGT Logo" className="w-56 h-auto" style={{ filter: "brightness(0) invert(1)" }} />
              </div>
              <p className="text-xs text-center mt-3" style={{ color: C.stone }}>Sekundär — dunkler Hintergrund</p>
            </div>
            <div>
              <div
                className="rounded-xl flex items-center justify-center p-12"
                style={{ backgroundColor: C.cream }}
              >
                <img src={LOGO} alt="VOGT Logo" className="w-56 h-auto" />
              </div>
              <p className="text-xs text-center mt-3" style={{ color: C.stone }}>Tertiär — Creme-Hintergrund</p>
            </div>
            <div>
              <div
                className="rounded-xl flex items-center justify-center p-12"
                style={{ background: `linear-gradient(135deg, ${C.gold}, #9C6229)` }}
              >
                <img src={LOGO} alt="VOGT Logo" className="w-56 h-auto" style={{ filter: "brightness(0) invert(1)" }} />
              </div>
              <p className="text-xs text-center mt-3" style={{ color: C.stone }}>Quartär — Gold-Hintergrund</p>
            </div>
          </div>
        </FadeUp>

        {/* Logo rules — clean table */}
        <FadeUp delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            {[
              { ok: true,  text: "Immer ausreichend Freiraum (mind. halbe Logo-Höhe)" },
              { ok: false, text: "Nicht verzerren, strecken oder drehen" },
              { ok: true,  text: "Auf dunklen Flächen stets die weiße Version" },
              { ok: false, text: "Nicht kleiner als 120 px Breite verwenden" },
              { ok: true,  text: "Schutzzone: halbe Logo-Höhe auf allen Seiten" },
              { ok: false, text: "Keine Schatten, Effekte oder Farbveränderungen" },
            ].map((r, i) => (
              <div key={i} className="flex items-start gap-3 py-3 px-4 rounded-lg" style={{ backgroundColor: r.ok ? "rgba(221,170,42,0.06)" : "rgba(196,133,106,0.06)" }}>
                <span className="text-sm font-bold mt-0.5 shrink-0" style={{ color: r.ok ? C.gold : "#C4856A" }}>{r.ok ? "✓" : "✗"}</span>
                <p className="text-sm" style={{ color: C.darkStone }}>{r.text}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </Section>

      {/* ── FARBEN ────────────────────────────────────────────────────────── */}
      <section id="farben" className="py-28" style={{ backgroundColor: C.navy }}>
        <div className="max-w-6xl mx-auto px-8 lg:px-16">
          <SectionHead eyebrow="02 — Farben" title="Farbpalette" light />

          <FadeUp>
            <p className="text-base mb-12 leading-relaxed max-w-2xl" style={{ color: "rgba(255,255,255,0.6)" }}>
              Drei Kernfarben bilden die Identität: <strong style={{ color: C.white }}>Navy</strong> für Tiefe und Vertrauen, <strong style={{ color: C.gold }}>Gold</strong> für Wärme und Würde, <strong style={{ color: C.white }}>Warmweiß</strong> als ruhige Basis. Klicken zum Kopieren.
            </p>
          </FadeUp>

          {/* Primary palette */}
          <FadeUp>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
              {[
                { hex: C.navy,      name: "Navy",       role: "Primär — Hintergrund, Headlines" },
                { hex: C.gold,      name: "Brand Gold", role: "Akzent — CTAs, Herz-Motiv" },
                { hex: C.warmWhite, name: "Warmweiß",   role: "Basis — Seitenhintergrund" },
                { hex: C.white,     name: "Weiß",       role: "Karten, Kontrast auf Navy" },
              ].map(s => <Swatch key={s.hex} {...s} />)}
            </div>
          </FadeUp>

          {/* Secondary palette */}
          <FadeUp delay={100}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { hex: C.goldLight, name: "Gold Hell",   role: "Hover, Highlights" },
                { hex: "#9C6229",   name: "Kupfer",      role: "Gradient-Ende, Tiefe" },
                { hex: C.cream,     name: "Creme",       role: "Sekundärhintergrund" },
                { hex: C.stone,     name: "Stein",       role: "Fließtext, Captions" },
              ].map(s => <Swatch key={s.hex} {...s} />)}
            </div>
          </FadeUp>

          {/* Combination preview */}
          <FadeUp delay={150}>
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-6 rounded-xl" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                <p className="text-xs tracking-widest uppercase mb-4 font-semibold" style={{ color: C.gold }}>Primäre Kombination</p>
                <div className="flex gap-3 mb-3">
                  {[C.navy, C.gold, C.warmWhite].map(c => (
                    <div key={c} className="w-10 h-10 rounded-md" style={{ backgroundColor: c, border: c === C.warmWhite ? "1px solid rgba(255,255,255,0.2)" : "none" }} />
                  ))}
                </div>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>Navy + Gold + Warmweiß — für alle Hauptkommunikation</p>
              </div>
              <div className="p-6 rounded-xl" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                <p className="text-xs tracking-widest uppercase mb-4 font-semibold" style={{ color: C.gold }}>Sekundäre Kombination</p>
                <div className="flex gap-3 mb-3">
                  {[C.cream, "#9C6229", C.darkStone].map(c => (
                    <div key={c} className="w-10 h-10 rounded-md" style={{ backgroundColor: c }} />
                  ))}
                </div>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>Creme + Kupfer + Dunkelstein — für Sekundärelemente</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── TYPOGRAFIE ────────────────────────────────────────────────────── */}
      <Section id="typografie">
        <SectionHead eyebrow="03 — Typografie" title="Schriftsystem" />

        {/* Font showcase */}
        <FadeUp>
          <div className="rounded-2xl overflow-hidden mb-12" style={{ backgroundColor: C.navy }}>
            <div className="p-10 md:p-14">
              <p className="text-xs tracking-[0.3em] uppercase mb-6 font-semibold" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>
                Playfair Display — Display-Schrift
              </p>
              <p className="text-6xl md:text-8xl font-semibold leading-none mb-3" style={{ color: C.white, fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}>
                Würde.
              </p>
              <p className="text-3xl md:text-4xl leading-tight mb-3" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
                Ihre Bestatterin mit Herz
              </p>
              <p className="text-xl italic" style={{ color: C.gold, fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
                Wir sind immer für Sie da.
              </p>
            </div>
            <div className="px-10 md:px-14 py-5" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Source Sans 3', sans-serif" }}>
                AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz · ÄÖÜäöüß · 0123456789
              </p>
            </div>
          </div>
        </FadeUp>

        {/* Type scale */}
        <FadeUp delay={80}>
          <div className="space-y-8 border-l pl-8" style={{ borderColor: C.cream }}>
            {[
              { tag: "H1",     size: "3.5rem",  weight: 600, font: "Playfair Display", sample: "Bestattung mit Herz" },
              { tag: "H2",     size: "2.5rem",  weight: 600, font: "Playfair Display", sample: "Unsere Leistungen" },
              { tag: "H3",     size: "1.75rem", weight: 600, font: "Playfair Display", sample: "Trauerbegleitung" },
              { tag: "Body L", size: "1.125rem",weight: 400, font: "Source Sans 3",    sample: "Wir helfen Ihnen in schweren Stunden — mit Erfahrung, Empathie und Herz." },
              { tag: "Body",   size: "1rem",    weight: 400, font: "Source Sans 3",    sample: "Vogt Bestattungen steht Ihnen zu jeder Tages- und Nachtzeit zur Verfügung." },
              { tag: "Label",  size: "0.7rem",  weight: 600, font: "Source Sans 3",    sample: "TRAUERBEGLEITUNG · BESTATTUNGSVORSORGE · KONTAKT", upper: true },
            ].map((t, i) => (
              <div key={i} className="flex items-baseline gap-6">
                <span className="text-xs w-16 shrink-0 font-semibold" style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}>{t.tag}</span>
                <p
                  style={{
                    fontSize: t.size,
                    fontWeight: t.weight,
                    fontFamily: `'${t.font}', ${t.font === "Playfair Display" ? "serif" : "sans-serif"}`,
                    color: C.navy,
                    letterSpacing: t.upper ? "0.15em" : "-0.01em",
                    textTransform: t.upper ? "uppercase" : "none",
                    lineHeight: 1.3,
                  }}
                >
                  {t.sample}
                </p>
              </div>
            ))}
          </div>
        </FadeUp>
      </Section>

      {/* ── GESICHT DER MARKE ─────────────────────────────────────────────── */}
      <section id="gesicht" className="py-0 overflow-hidden" style={{ backgroundColor: C.cream }}>
        <div className="max-w-6xl mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch min-h-[600px]">

            {/* Portrait — left, full bleed */}
            <FadeUp className="relative">
              <div className="relative h-full min-h-[500px] md:min-h-[700px]">
                <img
                  src={LEONIE}
                  alt="Leonie Vogt – Gründerin & Geschäftsführerin"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                  loading="lazy"
                />
                {/* Subtle gradient overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: `linear-gradient(to top, ${C.cream}, transparent)` }} />
              </div>
            </FadeUp>

            {/* Text — right */}
            <FadeUp delay={150} className="flex flex-col justify-center py-20 md:pl-16">
              <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-6" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>
                04 — Das Gesicht der Marke
              </p>
              <h2 className="text-4xl md:text-5xl font-semibold mb-2 leading-tight" style={{ color: C.navy, fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}>
                Leonie Vogt
              </h2>
              <p className="text-base mb-8 font-semibold" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>
                Gründerin & Geschäftsführerin
              </p>
              <div className="w-10 h-px mb-8" style={{ backgroundColor: C.gold }} />
              <p className="text-base leading-relaxed mb-6" style={{ color: C.darkStone }}>
                Leonie Vogt ist das Herzstück der Marke. Ihr offenes, professionelles Auftreten bricht bewusst mit dem traditionellen Bild des Bestattungswesens — und steht für eine neue Generation der Trauerbegleitung.
              </p>
              <p className="text-base leading-relaxed mb-10" style={{ color: C.darkStone }}>
                Als einzige zertifizierte Bestatterin für Kindertrauerbegleitung in der Region verbindet sie Fachkompetenz mit echter menschlicher Wärme.
              </p>

              {/* Credentials */}
              <div className="space-y-3">
                {COMPANY.certifications.map(cert => (
                  <div key={cert} className="flex items-center gap-3">
                    <span style={{ color: C.gold, fontSize: "0.6rem" }}>◆</span>
                    <span className="text-sm" style={{ color: C.darkStone, fontFamily: "'Source Sans 3', sans-serif" }}>{cert}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3">
                  <span style={{ color: C.gold, fontSize: "0.6rem" }}>◆</span>
                  <span className="text-sm" style={{ color: C.darkStone }}>24/7 persönlich erreichbar — kein Callcenter</span>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="mt-10 pl-5 italic text-lg leading-relaxed" style={{ borderLeft: `2px solid ${C.gold}`, color: C.navy, fontFamily: "'Playfair Display', serif" }}>
                Wir sind immer für Sie da.
              </blockquote>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── FOTOGRAFIE ────────────────────────────────────────────────────── */}
      <Section id="fotos">
        <SectionHead eyebrow="05 — Fotografie" title="Bildsprache" />

        <FadeUp>
          <p className="text-base mb-12 leading-relaxed max-w-2xl" style={{ color: C.darkStone }}>
            Natur als Metapher für Übergänge, Vergänglichkeit und Würde. Jahreszeiten, Licht und Stille. Alle Bilder in WebP, min. 1200 px, lazy-loaded.
          </p>
        </FadeUp>

        {/* Photo grid — 3 cols, varied heights */}
        <div className="grid grid-cols-3 gap-3 mb-10">
          {[
            { src: IMG_FOREST,   span: "col-span-2 row-span-2", aspect: "aspect-[16/10]", caption: "Lichtdurchfluteter Herbstwald — Hoffnung" },
            { src: IMG_LEAF,     span: "col-span-1",            aspect: "aspect-square",  caption: "Herbstblatt — Vergänglichkeit" },
            { src: IMG_FOGGY,    span: "col-span-1",            aspect: "aspect-square",  caption: "Nebelwald — Stille" },
            { src: IMG_POPPY,    span: "col-span-1",            aspect: "aspect-[4/3]",   caption: "Mohnblume — Einzelnes Leben" },
            { src: IMG_SEAGULL,  span: "col-span-1",            aspect: "aspect-[4/3]",   caption: "Möwe — Loslassen" },
            { src: IMG_DEER,     span: "col-span-1",            aspect: "aspect-[4/3]",   caption: "Hirsch — Würde" },
            { src: IMG_URN,      span: "col-span-1",            aspect: "aspect-[4/3]",   caption: "Holzurne — Vorsorge" },
            { src: IMG_BLOSSOMS, span: "col-span-1",            aspect: "aspect-[4/3]",   caption: "Blüten — Neubeginn" },
            { src: IMG_BALLOON,  span: "col-span-1",            aspect: "aspect-[4/3]",   caption: "Herzballon — Abschied" },
          ].map(({ src, span, aspect, caption }, i) => (
            <FadeUp key={i} delay={i * 50} className={span}>
              <div className={`group overflow-hidden rounded-xl ${aspect} relative`}>
                <img
                  src={src}
                  alt={caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3" style={{ background: "linear-gradient(to top, rgba(13,27,42,0.75), transparent)" }}>
                  <p className="text-white text-xs" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>{caption}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Photo rules */}
        <FadeUp delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            <div className="p-6 rounded-xl" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
              <p className="text-sm font-semibold mb-4" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Bildregeln</p>
              {["WebP-Format, min. 1200 px Breite", "Emotionale Naturmotive: Jahreszeiten, Licht, Wasser", "Gedämpfte, warme Töne oder bewusste Graustufen", "Lazy Loading für Performance"].map(r => (
                <div key={r} className="flex items-start gap-2 mb-2">
                  <span className="text-xs mt-0.5 shrink-0" style={{ color: C.gold }}>✓</span>
                  <p className="text-sm" style={{ color: C.darkStone }}>{r}</p>
                </div>
              ))}
            </div>
            <div className="p-6 rounded-xl" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
              <p className="text-sm font-semibold mb-4" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Nicht verwenden</p>
              {["Generische Trauer-Stockfotos", "Übermäßig dunkle, bedrückende Bilder", "Grelle Farben oder harter Kontrast", "Bilder ohne emotionalen Naturbezug"].map(r => (
                <div key={r} className="flex items-start gap-2 mb-2">
                  <span className="text-xs mt-0.5 shrink-0" style={{ color: "#C4856A" }}>✗</span>
                  <p className="text-sm" style={{ color: C.darkStone }}>{r}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* ── WERTE ─────────────────────────────────────────────────────────── */}
      <section id="werte" className="py-28" style={{ backgroundColor: C.navy }}>
        <div className="max-w-6xl mx-auto px-8 lg:px-16">
          <SectionHead eyebrow="06 — Markenwerte" title="Werte & Persönlichkeit" light />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { symbol: "♡", value: "Herzlichkeit", desc: "Echte menschliche Wärme in jedem Kontakt. Leonie Vogt ist persönlich erreichbar — 24/7." },
              { symbol: "◈", value: "Würde",        desc: "Jeder Abschied verdient höchste Sorgfalt. Wir behandeln jeden Verstorbenen mit tiefstem Respekt." },
              { symbol: "◎", value: "Vertrauen",    desc: "Transparenz in Preisen und Prozessen. Keine versteckten Kosten." },
              { symbol: "◇", value: "Nähe",         desc: "Wir kommen zu Ihnen — nicht ortsgebunden. Begleitung weit über die Region Teck hinaus." },
            ].map((v, i) => (
              <FadeUp key={i} delay={i * 80}>
                <div className="p-7 rounded-xl h-full" style={{ border: "1px solid rgba(255,255,255,0.08)", backgroundColor: "rgba(255,255,255,0.03)" }}>
                  <span className="text-2xl mb-5 block" style={{ color: C.gold }}>{v.symbol}</span>
                  <h3 className="text-xl font-semibold mb-3" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>{v.value}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{v.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── STIMME ────────────────────────────────────────────────────────── */}
      <Section id="stimme">
        <SectionHead eyebrow="07 — Stimme & Ton" title="Sprache" />

        <FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {[
              { title: "Warm & Menschlich",    do: "Wir sind immer für Sie da — rufen Sie uns an, zu jeder Zeit.", dont: "Unser Unternehmen bietet umfassende Bestattungsdienstleistungen an." },
              { title: "Klar & Direkt",        do: "Wir helfen Ihnen. Immer. Sofort.", dont: "Wir stehen Ihnen in dieser schwierigen Zeit gerne zur Seite." },
              { title: "Ermutigend",           do: "Kommen Sie mit Ihren Fragen. Wir leiten Sie sicher auf Ihrem Weg.", dont: "Wir übernehmen alle Formalitäten für Sie." },
            ].map((item, i) => (
              <div key={i} className="rounded-xl overflow-hidden" style={{ border: `1px solid ${C.cream}` }}>
                <div className="p-5" style={{ backgroundColor: C.white }}>
                  <p className="text-sm font-semibold mb-4" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{item.title}</p>
                  <div className="p-4 rounded-lg mb-3" style={{ backgroundColor: "rgba(221,170,42,0.07)", border: `1px solid rgba(221,170,42,0.2)` }}>
                    <p className="text-xs font-semibold tracking-wide mb-1.5" style={{ color: C.gold }}>SO</p>
                    <p className="text-sm italic leading-relaxed" style={{ color: C.navy }}>{item.do}</p>
                  </div>
                  <div className="p-4 rounded-lg" style={{ backgroundColor: C.warmWhite }}>
                    <p className="text-xs font-semibold tracking-wide mb-1.5" style={{ color: C.stone }}>NICHT SO</p>
                    <p className="text-sm italic leading-relaxed" style={{ color: C.stone }}>{item.dont}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Key messages */}
        <FadeUp delay={100}>
          <div className="p-10 rounded-2xl" style={{ backgroundColor: C.navy }}>
            <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-8" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>
              Schlüsselbotschaften
            </p>
            <div className="space-y-4">
              {[
                "Wir sind immer für Sie da.",
                "Ihre Bestatterin mit Herz.",
                "Wir helfen Ihnen. Immer. Sofort.",
                "Wir sind dort, wo Sie uns brauchen.",
              ].map((msg, i) => (
                <p key={i} className="text-2xl md:text-3xl italic leading-tight" style={{ color: i === 0 ? C.white : `rgba(255,255,255,${0.7 - i * 0.12})`, fontFamily: "'Playfair Display', serif" }}>
                  {msg}
                </p>
              ))}
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* ── DESIGN SYSTEM ─────────────────────────────────────────────────── */}
      <section id="system" className="py-28" style={{ backgroundColor: C.cream }}>
        <div className="max-w-6xl mx-auto px-8 lg:px-16">
          <SectionHead eyebrow="08 — Design-System" title="Komponenten" />

          {/* Buttons */}
          <FadeUp>
            <p className="text-sm font-semibold mb-5" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Button-System</p>
            <div className="flex flex-wrap gap-4 p-8 rounded-xl mb-10" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
              {[
                { label: "Jetzt anrufen",       bg: `linear-gradient(135deg, ${C.gold}, #9C6229)`, color: C.navy,  border: "none" },
                { label: "Mehr erfahren",       bg: "transparent",                                 color: C.navy,  border: `2px solid ${C.gold}` },
                { label: "Kontakt aufnehmen",   bg: C.navy,                                        color: C.white, border: "none" },
                { label: "Bestattungsvorsorge", bg: "transparent",                                 color: C.stone, border: `1px solid ${C.cream}` },
              ].map(b => (
                <button
                  key={b.label}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:opacity-85 hover:-translate-y-0.5"
                  style={{ background: b.bg, color: b.color, border: b.border, fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </FadeUp>

          {/* Contact card mockup */}
          <FadeUp delay={80}>
            <p className="text-sm font-semibold mb-5" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Kontakt-Karte</p>
            <div className="max-w-sm">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                {/* Card header with portrait */}
                <div className="relative h-48 overflow-hidden" style={{ backgroundColor: C.navy }}>
                  <img src={LEONIE} alt="Leonie Vogt" className="absolute right-0 bottom-0 h-full w-auto object-cover object-top" style={{ opacity: 0.7 }} />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end" style={{ background: "linear-gradient(to right, rgba(13,27,42,0.9) 50%, transparent)" }}>
                    <img src={LOGO} alt="VOGT" className="h-8 w-auto mb-2" style={{ filter: "brightness(0) invert(1)" }} />
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Source Sans 3', sans-serif" }}>Ihre Bestatterin mit Herz</p>
                  </div>
                </div>
                {/* Card body */}
                <div className="p-6" style={{ backgroundColor: C.white }}>
                  <p className="font-semibold mb-1" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Leonie Vogt</p>
                  <p className="text-xs mb-5" style={{ color: C.stone }}>Gründerin & Geschäftsführerin</p>
                  <div className="space-y-2 mb-5">
                    <a href={`tel:${COMPANY.phoneTel}`} className="flex items-center gap-2 text-sm hover:opacity-70 transition-opacity" style={{ color: C.darkStone }}>
                      <span style={{ color: C.gold, fontSize: "0.7rem" }}>◆</span> {COMPANY.phone}
                    </a>
                    <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 text-sm hover:opacity-70 transition-opacity" style={{ color: C.darkStone }}>
                      <span style={{ color: C.gold, fontSize: "0.7rem" }}>◆</span> {COMPANY.email}
                    </a>
                  </div>
                  <button className="w-full py-2.5 rounded-full text-sm font-semibold" style={{ background: `linear-gradient(135deg, ${C.gold}, #9C6229)`, color: C.navy, fontFamily: "'Source Sans 3', sans-serif" }}>
                    Jetzt anrufen
                  </button>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Token table */}
          <FadeUp delay={120}>
            <p className="text-sm font-semibold mt-14 mb-5" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Design Tokens</p>
            <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${C.cream}` }}>
              <table className="w-full text-sm" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                <thead>
                  <tr style={{ backgroundColor: C.navy }}>
                    <th className="text-left p-4 font-semibold text-xs" style={{ color: C.gold }}>Token</th>
                    <th className="text-left p-4 font-semibold text-xs" style={{ color: C.gold }}>Wert</th>
                    <th className="text-left p-4 font-semibold text-xs" style={{ color: C.gold }}>Verwendung</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["--color-navy",        "#0D1B2A",                    "Primär — Headlines, Hintergrund"],
                    ["--color-gold",        "#DDAA2A",                    "Akzent — CTAs, Herz-Motiv"],
                    ["--color-warm-white",  "#F8F6F2",                    "Basis — Seitenhintergrund"],
                    ["--font-display",      "Playfair Display, serif",    "H1–H4, alle Überschriften"],
                    ["--font-body",         "Source Sans 3, sans-serif",  "Body, Labels, UI"],
                    ["--radius",            "0.75rem (12px)",             "Karten, Buttons"],
                  ].map(([t, v, u], i) => (
                    <tr key={i} style={{ backgroundColor: i % 2 === 0 ? C.white : C.warmWhite }}>
                      <td className="p-4 font-mono text-xs" style={{ color: "#C4856A" }}>{t}</td>
                      <td className="p-4 font-mono text-xs" style={{ color: C.darkStone }}>{v}</td>
                      <td className="p-4 text-xs" style={{ color: C.darkStone }}>{u}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="py-16" style={{ backgroundColor: C.navy }}>
        <div className="max-w-6xl mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <img src={LOGO} alt="VOGT Bestattungen" className="h-12 w-auto mb-4" style={{ filter: "brightness(0) invert(1)" }} />
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Source Sans 3', sans-serif" }}>
                {COMPANY.slogan}<br />Brand Guide {COMPANY.year}
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.25em] uppercase font-semibold mb-4" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Kontakt</p>
              <div className="space-y-1.5 text-sm" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'Source Sans 3', sans-serif" }}>
                <p>{COMPANY.ceo}</p>
                <p>{COMPANY.address}, {COMPANY.postcode} {COMPANY.city}</p>
                <a href={`tel:${COMPANY.phoneTel}`} className="block hover:text-white transition-colors">{COMPANY.phone}</a>
                <a href={`mailto:${COMPANY.email}`} className="block hover:text-white transition-colors">{COMPANY.email}</a>
              </div>
            </div>
            <div>
              <p className="text-xs tracking-[0.25em] uppercase font-semibold mb-4" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Sektionen</p>
              <div className="grid grid-cols-2 gap-1">
                {SECTIONS.map(s => (
                  <a key={s.id} href={`#${s.id}`} className="text-sm py-1 hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Source Sans 3', sans-serif" }}>
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'Source Sans 3', sans-serif" }}>
              © {COMPANY.year} {COMPANY.legalName} · Alle Rechte vorbehalten
            </p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'Source Sans 3', sans-serif" }}>
              Design: Stille Eleganz · Navy · Gold · Warmweiß
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
