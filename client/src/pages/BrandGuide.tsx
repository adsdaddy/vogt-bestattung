/**
 * VOGT Bestattungen – Brand Guide
 * Design: "Lebendige Würde" — Organisch-modernes Editorial
 * Palette: Warmweiß (#FAF8F5) · Anthrazit (#1C1917) · Gold (#DDAA2A) · Terrakotta (#C4856A)
 * Fonts: Playfair Display (display) · Source Sans 3 (body)
 * Layout: Magazin-Editorial, Ellipsen-Bildrahmen, asymmetrische Sektionen
 */

import { useEffect, useRef, useState } from "react";
import { ASSETS, COMPANY } from "../../../shared/company";

// ─── Inline SVG Logo (gold gradient, for light backgrounds) ──────────────────
function VogtLogo({ className = "" }: { className?: string }) {
  return (
    <img
      src={ASSETS.logoSvg}
      alt="VOGT Bestattungen Logo"
      className={className}
      loading="eager"
    />
  );
}

// ─── Inline SVG Logo White (for dark backgrounds) ────────────────────────────
function VogtLogoWhite({ className = "" }: { className?: string }) {
  return (
    <img
      src={ASSETS.logoSvg}
      alt="VOGT Bestattungen Logo"
      className={className}
      style={{ filter: "brightness(0) invert(1)" }}
      loading="eager"
    />
  );
}

// ─── Scroll-reveal hook ───────────────────────────────────────────────────────
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ─── Section label ────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C4856A] mb-4" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
      {children}
    </p>
  );
}

// ─── Gold divider ─────────────────────────────────────────────────────────────
function GoldDivider() {
  return (
    <div className="w-12 h-0.5 my-6" style={{ background: "linear-gradient(90deg, #DDAA2A, #9C6229)" }} />
  );
}

// ─── Color Swatch ─────────────────────────────────────────────────────────────
function ColorSwatch({ hex, name, oklch, usage }: { hex: string; name: string; oklch: string; usage: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div
      onClick={copy}
      className="group cursor-pointer rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
      title="Klicken zum Kopieren"
    >
      <div className="h-28 w-full transition-transform duration-300 group-hover:scale-105" style={{ backgroundColor: hex }} />
      <div className="bg-white p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="font-semibold text-[#1C1917] text-sm" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>{name}</span>
          {copied ? (
            <span className="text-xs text-green-600 font-medium">✓ Kopiert</span>
          ) : (
            <span className="text-xs text-[#8A8580] font-mono">{hex}</span>
          )}
        </div>
        <p className="text-xs text-[#8A8580] font-mono mb-1">{oklch}</p>
        <p className="text-xs text-[#4A4540]" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>{usage}</p>
      </div>
    </div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "hero", label: "Intro" },
  { id: "logo", label: "Logo" },
  { id: "farben", label: "Farben" },
  { id: "typografie", label: "Typografie" },
  { id: "fotos", label: "Fotos" },
  { id: "markenwerte", label: "Werte" },
  { id: "stimme", label: "Stimme" },
  { id: "anwendung", label: "Anwendung" },
];

function Nav() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(item.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#1C1917]/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16">
        <VogtLogoWhite className="h-8 w-auto" />
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all duration-200 rounded-full ${
                active === item.id
                  ? "text-[#DDAA2A] bg-white/10"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              {item.label}
            </a>
          ))}
        </div>
        <span className="text-white/50 text-xs tracking-widest hidden md:block" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
          BRAND GUIDE {COMPANY.year}
        </span>
      </div>
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN BRAND GUIDE PAGE
// ═══════════════════════════════════════════════════════════════════════════════
export default function BrandGuide() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
      <Nav />

      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          backgroundImage: `url(${ASSETS.imgLightForest})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        {/* Gradient overlay: dark left, lighter right */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to right, rgba(28,25,23,0.88) 45%, rgba(28,25,23,0.45) 100%)" }}
        />

        {/* Content */}
        <div className="relative z-10 container pt-24 pb-20">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#DDAA2A] mb-6" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Identitätshandbuch · {COMPANY.year}
            </p>
            <h1
              className="text-6xl md:text-8xl font-semibold text-white leading-none mb-6 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Brand
              <br />
              <span className="text-gold-gradient">Guide</span>
            </h1>
            <p className="text-lg text-white/80 mb-8 leading-relaxed max-w-md" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Die visuelle Identität von <strong className="text-white">Vogt Bestattungen</strong> — ein Leitfaden für würdevolle, moderne Kommunikation.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Würde", "Wärme", "Vertrauen", "Nähe"].map((v) => (
                <span
                  key={v}
                  className="px-4 py-1.5 border border-[#DDAA2A]/50 text-[#DDAA2A] text-sm rounded-full tracking-wide"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Logo bottom-right — never overlapping text */}
        <div className="absolute bottom-8 right-8 z-10">
          <VogtLogoWhite className="h-16 w-auto opacity-80" />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="text-white/40 text-xs tracking-widest" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>SCROLL</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* ── 2. LOGO ─────────────────────────────────────────────────────────── */}
      <section id="logo" className="py-32 bg-[#FAF8F5]">
        <div className="container">
          <FadeSection>
            <SectionLabel>02 — Logo</SectionLabel>
            <h2 className="text-5xl font-semibold text-[#1C1917] mb-4 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Markenzeichen
            </h2>
            <GoldDivider />
            <p className="text-[#4A4540] max-w-2xl mb-16 text-lg leading-relaxed">
              Das VOGT-Logo vereint Eleganz und Herzlichkeit: Der klassische Schriftzug mit dem goldenen Herz als "O" ist das Herzstück der Markenidentität. Es steht für Würde, Wärme und persönliche Zuwendung.
            </p>
          </FadeSection>

          {/* 4 Logo Variants */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {/* Light background */}
            <FadeSection delay={0}>
              <div className="rounded-2xl overflow-hidden border border-[#E8E0D5] bg-[#FAF8F5] p-10 flex items-center justify-center min-h-[200px]">
                <div className="max-w-[280px] w-full">
                  <VogtLogo className="w-full h-auto" />
                </div>
              </div>
              <p className="text-sm text-[#8A8580] mt-3 text-center" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Primär — heller Hintergrund</p>
            </FadeSection>

            {/* Dark background */}
            <FadeSection delay={100}>
              <div className="rounded-2xl overflow-hidden bg-[#1C1917] p-10 flex items-center justify-center min-h-[200px]">
                <div className="max-w-[280px] w-full">
                  <VogtLogoWhite className="w-full h-auto" />
                </div>
              </div>
              <p className="text-sm text-[#8A8580] mt-3 text-center" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Sekundär — dunkler Hintergrund</p>
            </FadeSection>

            {/* Cream background */}
            <FadeSection delay={200}>
              <div className="rounded-2xl overflow-hidden bg-[#F0EBE3] p-10 flex items-center justify-center min-h-[200px]">
                <div className="max-w-[280px] w-full">
                  <VogtLogo className="w-full h-auto" />
                </div>
              </div>
              <p className="text-sm text-[#8A8580] mt-3 text-center" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Tertiär — Creme-Hintergrund</p>
            </FadeSection>

            {/* Gold background */}
            <FadeSection delay={300}>
              <div className="rounded-2xl overflow-hidden p-10 flex items-center justify-center min-h-[200px]" style={{ background: "linear-gradient(135deg, #DDAA2A, #9C6229)" }}>
                <div className="max-w-[280px] w-full">
                  <VogtLogoWhite className="w-full h-auto" />
                </div>
              </div>
              <p className="text-sm text-[#8A8580] mt-3 text-center" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Quartär — Gold-Hintergrund</p>
            </FadeSection>
          </div>

          {/* Logo Don'ts */}
          <FadeSection>
            <h3 className="text-2xl font-semibold text-[#1C1917] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Logo-Regeln
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: "✗", rule: "Nicht verzerren oder strecken", color: "#C4856A" },
                { icon: "✗", rule: "Kein farbiger Hintergrund ohne Kontrast-Check", color: "#C4856A" },
                { icon: "✗", rule: "Nicht kleiner als 120px Breite verwenden", color: "#C4856A" },
                { icon: "✓", rule: "Immer ausreichend Freiraum um das Logo lassen", color: "#DDAA2A" },
                { icon: "✓", rule: "Auf dunklen Flächen stets die weiße Version nutzen", color: "#DDAA2A" },
                { icon: "✓", rule: "Mindest-Schutzzone: halbe Logo-Höhe rundherum", color: "#DDAA2A" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#E8E0D5]">
                  <span className="text-lg font-bold mt-0.5" style={{ color: item.color }}>{item.icon}</span>
                  <p className="text-sm text-[#4A4540] leading-relaxed">{item.rule}</p>
                </div>
              ))}
            </div>
          </FadeSection>

          {/* Certifications */}
          <FadeSection>
            <h3 className="text-2xl font-semibold text-[#1C1917] mt-16 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Zertifizierungen & Mitgliedschaften
            </h3>
            <div className="flex flex-wrap gap-4">
              {COMPANY.certifications.map((cert) => (
                <div key={cert} className="flex items-center gap-2 px-5 py-3 rounded-full border border-[#DDAA2A]/40 bg-white">
                  <span className="text-[#DDAA2A] text-sm">◆</span>
                  <span className="text-sm text-[#1C1917] font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── 3. FARBEN ───────────────────────────────────────────────────────── */}
      <section id="farben" className="py-32 bg-[#1C1917]">
        <div className="container">
          <FadeSection>
            <SectionLabel>03 — Farben</SectionLabel>
            <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Farbpalette
            </h2>
            <div className="w-12 h-0.5 my-6" style={{ background: "linear-gradient(90deg, #DDAA2A, #9C6229)" }} />
            <p className="text-white/70 max-w-2xl mb-16 text-lg leading-relaxed">
              Die Palette spricht von Erde, Stille und Würde. Warmweiß als dominante Fläche, Anthrazit für Tiefe, Gold als Licht und Hoffnung — Terrakotta für menschliche Wärme. Klicke auf eine Farbe, um den HEX-Code zu kopieren.
            </p>
          </FadeSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { hex: "#DDAA2A", name: "Brand Gold", oklch: "oklch(0.72 0.12 72)", usage: "Primärakzent, CTA, Herz-Motiv" },
              { hex: "#E3BD52", name: "Gold Hell", oklch: "oklch(0.84 0.09 72)", usage: "Hover-Zustände, Highlights" },
              { hex: "#9C6229", name: "Kupfer", oklch: "oklch(0.52 0.10 52)", usage: "Gradient-Ende, Tiefe" },
              { hex: "#1C1917", name: "Anthrazit", oklch: "oklch(0.16 0.008 30)", usage: "Headlines, dunkle Flächen" },
              { hex: "#FAF8F5", name: "Warmweiß", oklch: "oklch(0.98 0.006 85)", usage: "Haupthintergrund" },
              { hex: "#F0EBE3", name: "Creme", oklch: "oklch(0.95 0.012 80)", usage: "Sekundärhintergrund, Karten" },
              { hex: "#C4856A", name: "Terrakotta", oklch: "oklch(0.64 0.10 42)", usage: "Labels, Akzente, Wärme" },
              { hex: "#8A8580", name: "Stein", oklch: "oklch(0.55 0.008 60)", usage: "Fließtext, Captions" },
              { hex: "#4A4540", name: "Dunkelstein", oklch: "oklch(0.35 0.008 60)", usage: "Subheadings, Metainfo" },
              { hex: "#FFFFFF", name: "Weiß", oklch: "oklch(1 0 0)", usage: "Karten, Kontrast auf Dunkel" },
            ].map((c) => (
              <ColorSwatch key={c.hex} {...c} />
            ))}
          </div>

          {/* Color usage rules */}
          <FadeSection>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-white font-semibold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Primäre Kombination</h4>
                <div className="flex gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: "#FAF8F5" }} />
                  <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: "#1C1917" }} />
                  <div className="w-10 h-10 rounded-lg" style={{ background: "linear-gradient(135deg, #DDAA2A, #9C6229)" }} />
                </div>
                <p className="text-white/60 text-sm">Warmweiß + Anthrazit + Gold — die Kernkombination für alle Hauptkommunikation.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-white font-semibold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Akzent-Kombination</h4>
                <div className="flex gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: "#F0EBE3" }} />
                  <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: "#C4856A" }} />
                  <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: "#4A4540" }} />
                </div>
                <p className="text-white/60 text-sm">Creme + Terrakotta + Dunkelstein — für Sekundärelemente und emotionale Akzente.</p>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── 4. TYPOGRAFIE ───────────────────────────────────────────────────── */}
      <section id="typografie" className="py-32 bg-[#FAF8F5]">
        <div className="container">
          <FadeSection>
            <SectionLabel>04 — Typografie</SectionLabel>
            <h2 className="text-5xl font-semibold text-[#1C1917] mb-4 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Schriftsystem
            </h2>
            <GoldDivider />
            <p className="text-[#4A4540] max-w-2xl mb-16 text-lg leading-relaxed">
              Zwei Schriften, ein Charakter: <strong>Playfair Display</strong> bringt Eleganz und Zeitlosigkeit für Headlines, <strong>Source Sans 3</strong> sorgt für klare Lesbarkeit im Fließtext. Maximales Heading-Gewicht: SemiBold (600).
            </p>
          </FadeSection>

          {/* Display font showcase */}
          <FadeSection>
            <div className="mb-16 p-10 rounded-2xl bg-[#1C1917] overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #DDAA2A, transparent)" }} />
              <p className="text-xs tracking-[0.25em] uppercase text-[#DDAA2A] mb-4" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Display — Playfair Display</p>
              <div className="space-y-2">
                <p className="text-7xl text-white leading-none tracking-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>Würde.</p>
                <p className="text-5xl text-white/80 leading-none tracking-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}>Wärme & Herz.</p>
                <p className="text-3xl text-white/60 leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>Ihre Bestatterin mit Herz</p>
                <p className="text-2xl text-white/50 leading-tight italic" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>„Wir sind immer für Sie da."</p>
              </div>
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-white/40 text-sm" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz · ÄÖÜäöüß · 0123456789
                </p>
              </div>
            </div>
          </FadeSection>

          {/* Type scale */}
          <FadeSection>
            <h3 className="text-2xl font-semibold text-[#1C1917] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Typografische Skala</h3>
            <div className="space-y-6 border-l-2 border-[#E8E0D5] pl-8">
              {[
                { label: "H1 — Display", size: "text-6xl", weight: "font-semibold", font: "'Playfair Display', serif", sample: "Bestattung mit Herz" },
                { label: "H2 — Heading", size: "text-4xl", weight: "font-semibold", font: "'Playfair Display', serif", sample: "Unsere Leistungen" },
                { label: "H3 — Subheading", size: "text-2xl", weight: "font-semibold", font: "'Playfair Display', serif", sample: "Trauerbegleitung" },
                { label: "H4 — Section", size: "text-xl", weight: "font-semibold", font: "'Playfair Display', serif", sample: "Vorsorge & Beratung" },
                { label: "Body Large", size: "text-lg", weight: "font-normal", font: "'Source Sans 3', sans-serif", sample: "Wir helfen Ihnen in schweren Stunden — mit Erfahrung, Empathie und Herz." },
                { label: "Body", size: "text-base", weight: "font-normal", font: "'Source Sans 3', sans-serif", sample: "Vogt Bestattungen steht Ihnen zu jeder Tages- und Nachtzeit zur Verfügung." },
                { label: "Caption", size: "text-sm", weight: "font-normal", font: "'Source Sans 3', sans-serif", sample: "Kelterstraße 69 · 73265 Dettingen unter Teck · Tel: 015 566 866 603" },
                { label: "Label", size: "text-xs", weight: "font-semibold", font: "'Source Sans 3', sans-serif", sample: "TRAUERBEGLEITUNG · BESTATTUNGSVORSORGE · KONTAKT" },
              ].map((item, i) => (
                <div key={i} className="flex items-baseline gap-6">
                  <span className="text-xs text-[#8A8580] w-36 shrink-0 tracking-wide" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>{item.label}</span>
                  <p
                    className={`${item.size} ${item.weight} text-[#1C1917] leading-tight`}
                    style={{ fontFamily: item.font, letterSpacing: item.label === "Label" ? "0.15em" : "-0.01em" }}
                  >
                    {item.sample}
                  </p>
                </div>
              ))}
            </div>
          </FadeSection>

          {/* Font weights */}
          <FadeSection>
            <h3 className="text-2xl font-semibold text-[#1C1917] mt-16 mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Schriftschnitte</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-xs tracking-widest uppercase text-[#C4856A] mb-4" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Playfair Display</p>
                {[
                  { w: 400, label: "Regular" },
                  { w: 500, label: "Medium" },
                  { w: 600, label: "SemiBold (max.)" },
                ].map(({ w, label }) => (
                  <p key={w} className="text-3xl text-[#1C1917] mb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: w }}>
                    {label} — {w}
                  </p>
                ))}
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-[#C4856A] mb-4" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Source Sans 3</p>
                {[
                  { w: 300, label: "Light" },
                  { w: 400, label: "Regular" },
                  { w: 600, label: "SemiBold" },
                ].map(({ w, label }) => (
                  <p key={w} className="text-3xl text-[#1C1917] mb-2" style={{ fontFamily: "'Source Sans 3', sans-serif", fontWeight: w }}>
                    {label} — {w}
                  </p>
                ))}
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── 5. FOTOS ────────────────────────────────────────────────────────── */}
      <section id="fotos" className="py-32 bg-[#F0EBE3]">
        <div className="container">
          <FadeSection>
            <SectionLabel>05 — Fotografie</SectionLabel>
            <h2 className="text-5xl font-semibold text-[#1C1917] mb-4 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Bildsprache
            </h2>
            <GoldDivider />
            <p className="text-[#4A4540] max-w-2xl mb-16 text-lg leading-relaxed">
              Die Fotografie von VOGT Bestattungen erzählt von Übergängen, Vergänglichkeit und Würde. Natur als Metapher: Jahreszeiten, Licht und Stille. Alle Bilder in High Quality — WebP-Format, optimiert für schnelle Ladezeiten.
            </p>
          </FadeSection>

          {/* Portrait — featured */}
          <FadeSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 items-center">
              <div>
                <img
                  src={ASSETS.imgLeoniePortrait}
                  alt="Leonie Vogt – Ihre Bestatterin mit Herz"
                  className="w-full rounded-2xl object-cover shadow-lg"
                  style={{ aspectRatio: "4/3", objectPosition: "center top" }}
                  loading="lazy"
                />
                <p className="text-sm text-[#8A8580] mt-3 text-center" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Portrait — Leonie Vogt, Bestatterin</p>
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-semibold text-[#1C1917]" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Das Gesicht der Marke
                </h3>
                <p className="text-[#4A4540] leading-relaxed">
                  Leonie Vogt ist das Herzstück der Marke. Ihr Portrait steht für persönliche Nähe, Professionalität und echte Empathie. Die helle, offene Bildsprache des neuen Portraits bricht bewusst mit dem traditionellen Bestattungsbild.
                </p>
                <div className="space-y-2">
                  {["Heller, neutraler Hintergrund", "Direkter, offener Blickkontakt", "Warme, natürliche Ausleuchtung", "Professionell, aber zugänglich"].map((r) => (
                    <div key={r} className="flex items-center gap-2">
                      <span className="text-[#DDAA2A] text-sm">◆</span>
                      <span className="text-sm text-[#4A4540]">{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeSection>

          {/* Photo grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
            {[
              { src: ASSETS.imgLightForest, caption: "Lichtdurchfluteter Herbstwald — Hoffnung & Transzendenz" },
              { src: ASSETS.imgFoggyForest, caption: "Nebelwald — Der letzte Weg, Stille & Mystik" },
              { src: ASSETS.imgLeafRock, caption: "Herbstblatt auf Stein — Vergänglichkeit & Stille" },
              { src: ASSETS.imgPoppyField, caption: "Mohnblume im Graufeld — Einzelnes Leben, Hoffnung" },
              { src: ASSETS.imgSeagull, caption: "Möwe im Flug — Loslassen & Freiheit" },
              { src: ASSETS.imgDeer, caption: "Hirsch im Wald — Würde & Naturverbundenheit" },
              { src: ASSETS.imgWhiteBlossoms, caption: "Weiße Blüten — Reinheit & Neubeginn" },
              { src: ASSETS.imgHeartBalloon, caption: "Herzballon — Abschied & Liebe" },
              { src: ASSETS.imgWoodenUrn, caption: "Holzurne — Handwerk & Bestattungsvorsorge" },
            ].map(({ src, caption }, i) => (
              <FadeSection key={i} delay={i * 60}>
                <div className="group overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
                  <img
                    src={src}
                    alt={caption}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ aspectRatio: "4/3" }}
                    loading="lazy"
                  />
                  <div className="bg-white p-3">
                    <p className="text-xs text-[#8A8580] leading-relaxed">{caption}</p>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>

          {/* Photo rules */}
          <FadeSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-[#E8E0D5]">
                <h4 className="font-semibold text-[#1C1917] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Bildregeln ✓</h4>
                {["Immer WebP-Format, min. 1200px Breite", "Emotionale Naturmotive: Jahreszeiten, Licht, Wasser", "Gedämpfte, warme Farbtöne oder bewusste Graustufen", "Hohe Schärfe, professionelle Qualität", "Lazy Loading für Performance"].map((r) => (
                  <div key={r} className="flex items-start gap-2 mb-2">
                    <span className="text-[#DDAA2A] mt-0.5">✓</span>
                    <span className="text-sm text-[#4A4540]">{r}</span>
                  </div>
                ))}
              </div>
              <div className="p-6 rounded-2xl bg-white border border-[#E8E0D5]">
                <h4 className="font-semibold text-[#1C1917] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Bildregeln ✗</h4>
                {["Keine Stockfotos mit generischen Trauermotiven", "Keine übermäßig dunklen oder bedrückenden Bilder", "Keine Bilder ohne emotionalen Bezug zur Natur/Vergänglichkeit", "Kein harter Kontrast oder grelle Farben", "Keine Bilder unter 72dpi / unter 800px"].map((r) => (
                  <div key={r} className="flex items-start gap-2 mb-2">
                    <span className="text-[#C4856A] mt-0.5">✗</span>
                    <span className="text-sm text-[#4A4540]">{r}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── 6. MARKENWERTE ──────────────────────────────────────────────────── */}
      <section id="markenwerte" className="py-32 bg-[#FAF8F5]">
        <div className="container">
          <FadeSection>
            <SectionLabel>06 — Markenwerte</SectionLabel>
            <h2 className="text-5xl font-semibold text-[#1C1917] mb-4 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Werte & Persönlichkeit
            </h2>
            <GoldDivider />
            <p className="text-[#4A4540] max-w-2xl mb-16 text-lg leading-relaxed">
              Die Marke VOGT Bestattungen steht für eine neue Art der Bestattungskultur — menschlich, modern, würdevoll. Diese Werte leiten alle Kommunikationsentscheidungen.
            </p>
          </FadeSection>

          {/* Core values */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              {
                icon: "♡",
                value: "Herzlichkeit",
                desc: "Echte menschliche Wärme in jedem Kontakt. Leonie Vogt ist persönlich erreichbar — 24/7.",
                color: "#C4856A",
              },
              {
                icon: "◈",
                value: "Würde",
                desc: "Jeder Abschied verdient höchste Sorgfalt. Wir behandeln jeden Verstorbenen mit tiefstem Respekt.",
                color: "#DDAA2A",
              },
              {
                icon: "◎",
                value: "Vertrauen",
                desc: "Transparenz in Preisen und Prozessen. Keine versteckten Kosten, keine Bindung an Ortsansässige.",
                color: "#4A4540",
              },
              {
                icon: "◇",
                value: "Nähe",
                desc: "Wir kommen zu Ihnen — nicht ortsgebunden. Begleitung weit über die Region Teck hinaus.",
                color: "#8A8580",
              },
            ].map((item, i) => (
              <FadeSection key={i} delay={i * 80}>
                <div className="p-8 rounded-2xl bg-white border border-[#E8E0D5] hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full">
                  <span className="text-3xl mb-4 block" style={{ color: item.color }}>{item.icon}</span>
                  <h3 className="text-xl font-semibold text-[#1C1917] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{item.value}</h3>
                  <p className="text-sm text-[#4A4540] leading-relaxed">{item.desc}</p>
                </div>
              </FadeSection>
            ))}
          </div>

          {/* USPs */}
          <FadeSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-semibold text-[#1C1917] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Alleinstellungsmerkmale
                </h3>
                <div className="space-y-4">
                  {[
                    { title: "Zertifizierte Trauerbegleitung für Kinder", desc: "Als eine der wenigen Bestatterinnen mit spezieller Kindertrauerbegleitung." },
                    { title: "24/7 Erreichbarkeit", desc: "Persönlich, nicht über ein Callcenter — Leonie Vogt ist immer für Sie da." },
                    { title: "Keine Ortsbindung", desc: "Wir kommen zu Ihnen — überall in der Region und darüber hinaus." },
                    { title: "FriedWald®-Partnerin", desc: "Naturbestattungen im Wald als würdige Alternative." },
                  ].map((usp, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-xl bg-[#F0EBE3]">
                      <span className="text-[#DDAA2A] text-xl mt-0.5 shrink-0">◆</span>
                      <div>
                        <p className="font-semibold text-[#1C1917] mb-1">{usp.title}</p>
                        <p className="text-sm text-[#4A4540]">{usp.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <img
                  src={ASSETS.imgWhiteBlossoms}
                  alt="Weiße Blüten — Symbol für Neubeginn"
                  className="w-full rounded-2xl object-cover shadow-lg"
                  style={{ aspectRatio: "4/3" }}
                  loading="lazy"
                />
                <div className="absolute inset-0 rounded-2xl" style={{ background: "linear-gradient(to top, rgba(28,25,23,0.4) 0%, transparent 60%)" }} />
                <p className="absolute bottom-4 left-4 text-white text-sm italic" style={{ fontFamily: "'Playfair Display', serif" }}>
                  „Wir sind dort, wo Sie uns brauchen."
                </p>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── 7. STIMME ───────────────────────────────────────────────────────── */}
      <section id="stimme" className="py-32 bg-[#1C1917]">
        <div className="container">
          <FadeSection>
            <SectionLabel>07 — Stimme & Ton</SectionLabel>
            <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Sprache & Kommunikation
            </h2>
            <div className="w-12 h-0.5 my-6" style={{ background: "linear-gradient(90deg, #DDAA2A, #9C6229)" }} />
            <p className="text-white/70 max-w-2xl mb-16 text-lg leading-relaxed">
              Die Sprache von VOGT Bestattungen ist warm, klar und direkt. Kein Fachjargon, keine Distanz — sondern echte menschliche Kommunikation auf Augenhöhe.
            </p>
          </FadeSection>

          {/* Voice attributes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                title: "Warm & Menschlich",
                desc: "Wir sprechen Menschen an, nicht Kunden. Persönliche Ansprache, echte Empathie.",
                example: "Wir sind immer für Sie da — rufen Sie uns an, zu jeder Zeit.",
                not: "Unser Unternehmen bietet umfassende Bestattungsdienstleistungen an.",
              },
              {
                title: "Klar & Direkt",
                desc: "Keine Umschreibungen, keine Euphemismen. Klare Aussagen mit Herz.",
                example: "Wir helfen Ihnen. Immer. Sofort.",
                not: "Wir stehen Ihnen in dieser schwierigen Zeit gerne zur Seite.",
              },
              {
                title: "Ermutigend & Haltgebend",
                desc: "Trauer ist normal. Wir zeigen Wege — ohne zu drängen, ohne zu urteilen.",
                example: "Kommen Sie mit Ihren Fragen. Wir leiten Sie sicher auf Ihrem eigenen Weg.",
                not: "Wir übernehmen alle Formalitäten für Sie.",
              },
            ].map((item, i) => (
              <FadeSection key={i} delay={i * 100}>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 h-full">
                  <h4 className="text-white font-semibold text-lg mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{item.title}</h4>
                  <p className="text-white/60 text-sm mb-4 leading-relaxed">{item.desc}</p>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-[#DDAA2A]/10 border border-[#DDAA2A]/20">
                      <p className="text-xs text-[#DDAA2A] mb-1 font-semibold tracking-wide">✓ SO</p>
                      <p className="text-white/80 text-sm italic">{item.example}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <p className="text-xs text-[#C4856A] mb-1 font-semibold tracking-wide">✗ NICHT SO</p>
                      <p className="text-white/40 text-sm italic">{item.not}</p>
                    </div>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>

          {/* Writing rules */}
          <FadeSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Schreibregeln</h3>
                <div className="space-y-3">
                  {[
                    "Kurze Sätze bevorzugen — max. 20 Wörter",
                    "Gendern mit Doppelpunkt: Bestatter:in, Arzt:in",
                    "Direkte Ansprache: Sie (großgeschrieben)",
                    "Keine Fremdwörter ohne Erklärung",
                    "Aktive Verben statt Passiv",
                    "Konkrete Handlungsaufforderungen: Rufen Sie an.",
                  ].map((rule, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                      <span className="text-[#DDAA2A] text-sm mt-0.5 shrink-0">◆</span>
                      <p className="text-white/70 text-sm">{rule}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Schlüsselbotschaften</h3>
                <div className="space-y-4">
                  {[
                    "Wir sind immer für Sie da.",
                    "Ihre Bestatterin mit Herz.",
                    "Wir helfen Ihnen. Immer. Sofort.",
                    "Wir sind dort, wo Sie uns brauchen.",
                    "Bestatter in der Nähe — und Bestatter, die Ihnen nahe sind.",
                  ].map((msg, i) => (
                    <p key={i} className="text-2xl text-white/80 italic leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                      „{msg}"
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── 8. ANWENDUNG ────────────────────────────────────────────────────── */}
      <section id="anwendung" className="py-32 bg-[#FAF8F5]">
        <div className="container">
          <FadeSection>
            <SectionLabel>08 — Anwendung</SectionLabel>
            <h2 className="text-5xl font-semibold text-[#1C1917] mb-4 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Design-System
            </h2>
            <GoldDivider />
            <p className="text-[#4A4540] max-w-2xl mb-16 text-lg leading-relaxed">
              Buttons, Karten, Formulare und Designtokens — alle Elemente folgen dem "Lebendige Würde"-Prinzip: warm, klar, modern.
            </p>
          </FadeSection>

          {/* Button system */}
          <FadeSection>
            <h3 className="text-2xl font-semibold text-[#1C1917] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Button-System</h3>
            <div className="flex flex-wrap gap-4 mb-12 p-8 bg-white rounded-2xl border border-[#E8E0D5]">
              <button className="px-6 py-3 rounded-full text-sm font-semibold text-[#1C1917] transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #DDAA2A, #9C6229)", fontFamily: "'Source Sans 3', sans-serif" }}>
                Primär — Jetzt anrufen
              </button>
              <button className="px-6 py-3 rounded-full text-sm font-semibold text-[#1C1917] border-2 border-[#DDAA2A] bg-transparent transition-all duration-200 hover:bg-[#DDAA2A]/10" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Sekundär — Mehr erfahren
              </button>
              <button className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#1C1917] transition-all duration-200 hover:bg-[#4A4540]" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Dunkel — Kontakt aufnehmen
              </button>
              <button className="px-6 py-3 rounded-full text-sm font-semibold text-[#DDAA2A] bg-[#1C1917] border border-[#DDAA2A]/30 transition-all duration-200 hover:border-[#DDAA2A]" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Ghost Gold — Vorsorge
              </button>
              <button className="px-6 py-3 text-sm font-semibold text-[#C4856A] underline underline-offset-4 transition-all duration-200 hover:text-[#DDAA2A]" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Text-Link — Weiterlesen →
              </button>
            </div>
          </FadeSection>

          {/* Card mockup */}
          <FadeSection>
            <h3 className="text-2xl font-semibold text-[#1C1917] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Karten-Mockup</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {[
                {
                  img: ASSETS.imgLeafRock,
                  title: "Bestattungsformen",
                  desc: "Der letzte Weg — individuell gestaltet nach Ihren Wünschen und Werten.",
                  tag: "Leistungen",
                },
                {
                  img: ASSETS.imgFoggyForest,
                  title: "Trauerbegleitung",
                  desc: "Für Trauernde und speziell auch für Kinder — zertifiziert und einfühlsam.",
                  tag: "Begleitung",
                },
                {
                  img: ASSETS.imgWoodenUrn,
                  title: "Bestattungsvorsorge",
                  desc: "Selbstbestimmt, beruhigt und sicher dem Lebensende begegnen.",
                  tag: "Vorsorge",
                },
              ].map((card, i) => (
                <div key={i} className="group rounded-2xl overflow-hidden bg-white border border-[#E8E0D5] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="overflow-hidden h-48">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold tracking-widest uppercase text-[#C4856A] mb-2 block" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>{card.tag}</span>
                    <h4 className="text-xl font-semibold text-[#1C1917] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{card.title}</h4>
                    <p className="text-sm text-[#4A4540] leading-relaxed mb-4">{card.desc}</p>
                    <span className="text-sm font-semibold text-[#DDAA2A]">Mehr erfahren →</span>
                  </div>
                </div>
              ))}
            </div>
          </FadeSection>

          {/* Dark card mockup */}
          <FadeSection>
            <h3 className="text-2xl font-semibold text-[#1C1917] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Dunkle Karte — Kontakt</h3>
            <div className="max-w-md">
              <div className="rounded-2xl overflow-hidden bg-[#1C1917] p-8">
                <VogtLogoWhite className="h-10 w-auto mb-6" />
                <h4 className="text-2xl font-semibold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Wir sind für Sie da</h4>
                <p className="text-white/60 text-sm mb-6">Zu jeder Tages- und Nachtzeit — rufen Sie uns an.</p>
                <div className="space-y-3 mb-6">
                  <a href={`tel:${COMPANY.phoneTel}`} className="flex items-center gap-3 text-white/80 hover:text-[#DDAA2A] transition-colors text-sm">
                    <span className="text-[#DDAA2A]">☎</span> {COMPANY.phone}
                  </a>
                  <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 text-white/80 hover:text-[#DDAA2A] transition-colors text-sm">
                    <span className="text-[#DDAA2A]">✉</span> {COMPANY.email}
                  </a>
                  <p className="flex items-center gap-3 text-white/60 text-sm">
                    <span className="text-[#DDAA2A]">◎</span> {COMPANY.address}, {COMPANY.postcode} {COMPANY.city}
                  </p>
                </div>
                <button className="w-full py-3 rounded-full text-sm font-semibold text-[#1C1917] transition-all duration-200 hover:shadow-lg" style={{ background: "linear-gradient(135deg, #DDAA2A, #9C6229)", fontFamily: "'Source Sans 3', sans-serif" }}>
                  Jetzt anrufen
                </button>
              </div>
            </div>
          </FadeSection>

          {/* Design tokens */}
          <FadeSection>
            <h3 className="text-2xl font-semibold text-[#1C1917] mt-16 mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Design Tokens</h3>
            <div className="overflow-x-auto rounded-2xl border border-[#E8E0D5]">
              <table className="w-full text-sm" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                <thead>
                  <tr className="bg-[#1C1917] text-white">
                    <th className="text-left p-4 font-semibold">Token</th>
                    <th className="text-left p-4 font-semibold">Wert</th>
                    <th className="text-left p-4 font-semibold">Verwendung</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["--color-brand-gold", "#DDAA2A / oklch(0.72 0.12 72)", "Primärakzent, CTAs, Herz-Motiv"],
                    ["--color-brand-anthracite", "#1C1917 / oklch(0.16 0.008 30)", "Haupthintergrund dunkel, Headlines"],
                    ["--color-brand-warm-white", "#FAF8F5 / oklch(0.98 0.006 85)", "Haupthintergrund hell"],
                    ["--color-brand-terracotta", "#C4856A / oklch(0.64 0.10 42)", "Labels, Akzente, Wärme"],
                    ["--font-family-display", "Playfair Display, Georgia, serif", "H1–H4, alle Überschriften"],
                    ["--font-family-sans", "Source Sans 3, system-ui, sans-serif", "Body, Labels, UI-Elemente"],
                    ["--radius", "0.5rem (8px)", "Karten, Buttons, Inputs"],
                    ["--shadow-card", "0 1px 3px rgba(0,0,0,0.08)", "Karten, Hover-Zustände"],
                  ].map(([token, value, usage], i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#FAF8F5]"}>
                      <td className="p-4 font-mono text-[#C4856A] text-xs">{token}</td>
                      <td className="p-4 font-mono text-[#4A4540] text-xs">{value}</td>
                      <td className="p-4 text-[#4A4540]">{usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer className="bg-[#1C1917] py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <VogtLogoWhite className="h-12 w-auto mb-4" />
              <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                {COMPANY.slogan}<br />
                Brand Guide {COMPANY.year}
              </p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-[#C4856A] mb-4" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Kontakt</p>
              <div className="space-y-2 text-white/60 text-sm" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                <p>{COMPANY.ceo}</p>
                <p>{COMPANY.address}</p>
                <p>{COMPANY.postcode} {COMPANY.city}</p>
                <a href={`tel:${COMPANY.phoneTel}`} className="block hover:text-[#DDAA2A] transition-colors">{COMPANY.phone}</a>
                <a href={`mailto:${COMPANY.email}`} className="block hover:text-[#DDAA2A] transition-colors">{COMPANY.email}</a>
              </div>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-[#C4856A] mb-4" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Sektionen</p>
              <div className="grid grid-cols-2 gap-1">
                {NAV_ITEMS.map((item) => (
                  <a key={item.id} href={`#${item.id}`} className="text-white/50 text-sm hover:text-[#DDAA2A] transition-colors py-1" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              © {COMPANY.year} {COMPANY.legalName} · Brand Guide · Alle Rechte vorbehalten
            </p>
            <p className="text-white/30 text-xs" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              Design: "Lebendige Würde" · Organisch-modernes Editorial
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Fade-in wrapper component ────────────────────────────────────────────────
function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), delay);
          obs.unobserve(el);
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className="fade-in-up">
      {children}
    </div>
  );
}
