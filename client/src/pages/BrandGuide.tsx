/**
 * VOGT Bestattungen – Brand Guide
 * Design Philosophy: "Stille Eleganz" – Organic-Modern Editorial
 * Colors: Navy #0D1B2A · Gold #C9A84C · Warm White #F8F4EF · Stone #8A8A8A
 * Typography: Playfair Display (headings) + Source Sans 3 (body)
 * Layout: Asymmetric, editorial, generous whitespace, trustworthy
 */
import { ASSETS, COMPANY } from "../../../shared/company";
import { useEffect, useRef, useState } from "react";

// ─── Brand tokens ─────────────────────────────────────────────────────────────
const C = {
  navy:      "#0D1B2A",
  gold:      "#C9A84C",
  goldLight: "#E8D08A",
  warmWhite: "#F8F4EF",
  cream:     "#EDE8E0",
  stone:     "#8A8A8A",
  darkStone: "#4A4A4A",
  white:     "#FFFFFF",
  midGray:   "#D0CCC4",
};

// ─── Nav sections ─────────────────────────────────────────────────────────────
const SECTIONS = [
  { id: "intro",      label: "Intro" },
  { id: "logo",       label: "Logo" },
  { id: "farben",     label: "Farben" },
  { id: "typografie", label: "Typografie" },
  { id: "fotografie", label: "Fotografie" },
  { id: "team",       label: "Team" },
  { id: "partner",    label: "Partner" },
  { id: "werte",      label: "Werte" },
  { id: "stimme",     label: "Stimme" },
  { id: "anwendung",  label: "Anwendung" },
];

// ─── Fade-up animation ────────────────────────────────────────────────────────
function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}>
      {children}
    </div>
  );
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({ id, children, bg = C.warmWhite, className = "" }: {
  id: string; children: React.ReactNode; bg?: string; className?: string;
}) {
  return (
    <section id={id} className={`py-24 md:py-32 ${className}`} style={{ backgroundColor: bg }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-16">
        {children}
      </div>
    </section>
  );
}

// ─── Section heading ──────────────────────────────────────────────────────────
function SectionHead({ eyebrow, title, onDark = false, subtitle }: {
  eyebrow: string; title: string; onDark?: boolean; subtitle?: string;
}) {
  return (
    <div className="mb-14">
      <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
        style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>{eyebrow}</p>
      <h2 className="text-4xl md:text-5xl font-bold mb-4"
        style={{ color: onDark ? C.white : C.navy, fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}>{title}</h2>
      {subtitle && (
        <p className="text-base max-w-2xl leading-relaxed"
          style={{ color: onDark ? "rgba(255,255,255,0.55)" : C.stone }}>{subtitle}</p>
      )}
    </div>
  );
}

// ─── Color swatch ─────────────────────────────────────────────────────────────
function Swatch({ hex, name, role }: { hex: string; name: string; role: string }) {
  const [copied, setCopied] = useState(false);
  const needsBorder = hex === C.warmWhite || hex === C.white || hex === C.cream;
  return (
    <div className="cursor-pointer group"
      onClick={() => { navigator.clipboard.writeText(hex); setCopied(true); setTimeout(() => setCopied(false), 1600); }}>
      <div className="h-20 rounded-xl mb-3 transition-transform duration-200 group-hover:scale-105 shadow-sm"
        style={{ backgroundColor: hex, border: needsBorder ? `1px solid ${C.cream}` : "none" }} />
      <p className="text-sm font-semibold mb-0.5" style={{ color: C.navy, fontFamily: "'Source Sans 3', sans-serif" }}>{name}</p>
      <p className="text-xs font-mono mb-0.5" style={{ color: copied ? "#16a34a" : C.stone }}>{copied ? "Kopiert ✓" : hex}</p>
      <p className="text-xs" style={{ color: C.stone }}>{role}</p>
    </div>
  );
}

// ─── Team card ────────────────────────────────────────────────────────────────
function TeamCard({ img, name, role, desc, wide = false, imgPosition = "top" }: {
  img: string; name: string; role: string; desc: string; wide?: boolean; imgPosition?: string;
}) {
  return (
    <FadeUp>
      <div className={`rounded-2xl overflow-hidden bg-white ${wide ? "md:col-span-2" : ""}`}
        style={{ border: `1px solid ${C.cream}` }}>
        <div className="relative overflow-hidden" style={{ height: wide ? "320px" : "260px" }}>
          <img src={img} alt={name}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            style={{ objectPosition: imgPosition }}
            loading="lazy" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,27,42,0.45) 0%, transparent 60%)" }} />
        </div>
        <div className="p-6">
          <p className="text-lg font-semibold mb-0.5" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{name}</p>
          <p className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>{role}</p>
          <p className="text-sm leading-relaxed" style={{ color: C.darkStone }}>{desc}</p>
        </div>
      </div>
    </FadeUp>
  );
}

// ─── Partner card ─────────────────────────────────────────────────────────────
function PartnerCard({ img, name, role, desc, isLogo = false, imgPosition = "center" }: {
  img: string; name: string; role: string; desc: string; isLogo?: boolean; imgPosition?: string;
}) {
  return (
    <FadeUp>
      <div className="rounded-2xl overflow-hidden bg-white" style={{ border: `1px solid ${C.cream}` }}>
        <div className="relative overflow-hidden flex items-center justify-center"
          style={{ minHeight: "260px", backgroundColor: isLogo ? C.warmWhite : undefined }}>
          <img src={img} alt={name}
            className={`transition-transform duration-700 hover:scale-105 ${isLogo ? "object-contain p-8 max-h-40" : "w-full object-contain"}`}
            style={!isLogo ? { objectPosition: imgPosition } : undefined}
            loading="lazy" />
          {!isLogo && (
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,27,42,0.4) 0%, transparent 60%)" }} />
          )}
        </div>
        <div className="p-6">
          <p className="text-lg font-semibold mb-0.5" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{name}</p>
          <p className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>{role}</p>
          <p className="text-sm leading-relaxed" style={{ color: C.darkStone }}>{desc}</p>
        </div>
      </div>
    </FadeUp>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("intro");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 60);
      for (const s of [...SECTIONS].reverse()) {
        const el = document.getElementById(s.id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(s.id); break; }
      }
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(13,27,42,0.97)" : "rgba(13,27,42,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled ? `1px solid rgba(201,168,76,0.2)` : "none",
      }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-16 flex items-center justify-between h-16">
        {/* Logo — heart icon only, small */}
        <button onClick={() => scrollTo("intro")} className="flex items-center gap-2.5 shrink-0">
          <img src={ASSETS.logoHeartPng} alt="VOGT Herz" className="h-8 w-auto object-contain" style={{ filter: "drop-shadow(0 0 6px rgba(201,168,76,0.3))" }} />
          <span className="text-sm font-semibold tracking-wide hidden sm:block"
            style={{ color: C.white, fontFamily: "'Source Sans 3', sans-serif", letterSpacing: "0.12em" }}>
            VOGT BESTATTUNGEN
          </span>
        </button>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-1">
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => scrollTo(s.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all duration-200"
              style={{
                color: active === s.id ? C.gold : "rgba(255,255,255,0.65)",
                backgroundColor: active === s.id ? "rgba(201,168,76,0.12)" : "transparent",
                fontFamily: "'Source Sans 3', sans-serif",
                letterSpacing: "0.06em",
              }}>
              {s.label}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button className="lg:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="block w-5 h-0.5 transition-all duration-200" style={{ backgroundColor: C.white, transform: menuOpen ? "rotate(45deg) translateY(8px)" : "" }} />
          <span className="block w-5 h-0.5 transition-all duration-200" style={{ backgroundColor: C.white, opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-5 h-0.5 transition-all duration-200" style={{ backgroundColor: C.white, transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden px-6 pb-4 grid grid-cols-3 gap-2" style={{ backgroundColor: "rgba(13,27,42,0.98)" }}>
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => scrollTo(s.id)}
              className="py-2 px-3 rounded-lg text-xs font-medium text-center transition-all"
              style={{
                color: active === s.id ? C.gold : "rgba(255,255,255,0.7)",
                backgroundColor: active === s.id ? "rgba(201,168,76,0.12)" : "rgba(255,255,255,0.04)",
                fontFamily: "'Source Sans 3', sans-serif",
              }}>
              {s.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── Main Brand Guide ─────────────────────────────────────────────────────────
export default function BrandGuide() {
  return (
    <div style={{ backgroundColor: C.warmWhite, fontFamily: "'Source Sans 3', sans-serif" }}>
      <Nav />

      {/* ── INTRO / HERO ──────────────────────────────────────────────────── */}
      <section id="intro" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img src={ASSETS.imgLightForest} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(110deg, rgba(13,27,42,0.88) 45%, rgba(13,27,42,0.3) 100%)" }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 lg:px-16 pt-24 pb-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <FadeUp>
                <p className="text-xs font-semibold tracking-[0.25em] uppercase mb-6"
                  style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>
                  Brand Guide · 2025
                </p>
                <h1 className="text-5xl md:text-7xl font-bold mb-2 leading-none"
                  style={{ color: C.white, fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}>
                  V<span style={{ color: C.gold }}>♡</span>GT
                </h1>
                <h2 className="text-2xl md:text-3xl font-light mb-6 tracking-[0.18em] uppercase"
                  style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>
                  Bestattungen
                </h2>
                <p className="text-xl md:text-2xl font-light mb-10 leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.75)", fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}>
                  Ihre Bestatterin mit Herz
                </p>
                <div className="flex flex-wrap gap-3">
                  {["Würde", "Wärme", "Vertrauen", "Herz"].map(v => (
                    <span key={v} className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase"
                      style={{ backgroundColor: "rgba(201,168,76,0.18)", color: C.gold, border: `1px solid rgba(201,168,76,0.35)`, fontFamily: "'Source Sans 3', sans-serif" }}>
                      {v}
                    </span>
                  ))}
                </div>
              </FadeUp>
            </div>

            {/* Right: Leonie portrait */}
            <div className="hidden lg:flex justify-end">
              <FadeUp delay={200}>
                <div className="relative">
                  <div className="w-80 h-[480px] rounded-2xl overflow-hidden"
                    style={{ border: `2px solid rgba(201,168,76,0.3)`, boxShadow: "0 32px 80px rgba(0,0,0,0.4)" }}>
                    <img src={ASSETS.leonieHQ} alt="Leonie Vogt"
                      className="w-full h-full object-cover object-top" />
                  </div>
                  {/* Name badge */}
                  <div className="absolute -bottom-5 -left-5 px-5 py-3 rounded-xl"
                    style={{ backgroundColor: C.navy, border: `1px solid rgba(201,168,76,0.3)`, boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}>
                    <p className="text-sm font-semibold" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>Leonie Vogt</p>
                    <p className="text-xs tracking-wider" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Gründerin & Geschäftsführerin</p>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* ── LOGO ──────────────────────────────────────────────────────────── */}
      <Section id="logo" bg={C.warmWhite}>
        <SectionHead eyebrow="01 — Logo" title="Markenzeichen"
          subtitle="Das goldene Herz steht im Mittelpunkt. Es symbolisiert Wärme, Menschlichkeit und die persönliche Handschrift von Leonie Vogt." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Primary: Heart on white */}
          <FadeUp>
            <div className="rounded-2xl p-12 flex flex-col items-center justify-center gap-6"
              style={{ backgroundColor: C.white, border: `1px solid ${C.cream}`, minHeight: "280px" }}>
              <img src={ASSETS.logoHeartPng} alt="VOGT Herz Logo" className="h-28 w-auto object-contain" />
              <p className="text-xs font-semibold tracking-[0.15em] uppercase text-center"
                style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}>
                Primär — Herz auf Weiß
              </p>
            </div>
          </FadeUp>

          {/* Primary: Heart on navy */}
          <FadeUp delay={80}>
            <div className="rounded-2xl p-12 flex flex-col items-center justify-center gap-6"
              style={{ backgroundColor: C.navy, minHeight: "280px" }}>
              <img src={ASSETS.logoHeartPng} alt="VOGT Herz Logo" className="h-28 w-auto object-contain" />
              <p className="text-xs font-semibold tracking-[0.15em] uppercase text-center"
                style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'Source Sans 3', sans-serif" }}>
                Primär — Herz auf Navy
              </p>
            </div>
          </FadeUp>

          {/* Wordmark on navy */}
          <FadeUp delay={120}>
            <div className="rounded-2xl p-10 flex flex-col items-center justify-center gap-6 md:col-span-2"
              style={{ backgroundColor: C.navy, minHeight: "220px" }}>
              <img src={ASSETS.logoWordmark} alt="VOGT Bestattungen Wortmarke"
                className="max-h-28 w-auto object-contain"
                style={{ maxWidth: "480px" }} />
              <p className="text-xs font-semibold tracking-[0.15em] uppercase text-center"
                style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'Source Sans 3', sans-serif" }}>
                Alternativ-Logo — Wortmarke auf Navy (für großflächige Anwendungen)
              </p>
            </div>
          </FadeUp>
        </div>

        {/* Logo rules */}
        <FadeUp delay={160}>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: "✓", label: "Mindestgröße", text: "32px Höhe digital · 10mm Print" },
              { icon: "✓", label: "Freiraum", text: "Mindestens 1× Herzhöhe ringsum" },
              { icon: "✗", label: "Nicht verzerren", text: "Proportionen immer beibehalten" },
            ].map(r => (
              <div key={r.label} className="flex items-start gap-3 p-4 rounded-xl"
                style={{ backgroundColor: r.icon === "✗" ? "rgba(220,38,38,0.05)" : "rgba(201,168,76,0.07)", border: `1px solid ${r.icon === "✗" ? "rgba(220,38,38,0.12)" : "rgba(201,168,76,0.15)"}` }}>
                <span className="text-base font-bold mt-0.5" style={{ color: r.icon === "✗" ? "#dc2626" : C.gold }}>{r.icon}</span>
                <div>
                  <p className="text-sm font-semibold mb-0.5" style={{ color: C.navy }}>{r.label}</p>
                  <p className="text-xs" style={{ color: C.stone }}>{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </Section>

      {/* ── FARBEN ────────────────────────────────────────────────────────── */}
      <section id="farben" className="py-24 md:py-32" style={{ backgroundColor: C.navy }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-16">
          <SectionHead onDark eyebrow="02 — Farben" title="Farbpalette"
            subtitle="Navy für Tiefe und Vertrauen. Gold für Wärme und das Herz-Motiv. Warmweiß als ruhige Basis. Klicken zum Kopieren." />
          <FadeUp>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-6">
              {[
                { hex: C.navy,      name: "Navy",       role: "Primär — Hintergrund, Headlines" },
                { hex: C.gold,      name: "Brand Gold", role: "Akzent — Logo, CTAs, Herz" },
                { hex: C.warmWhite, name: "Warmweiß",   role: "Basis — Seitenhintergrund" },
                { hex: C.white,     name: "Weiß",       role: "Karten, Kontrast auf Navy" },
              ].map(s => <Swatch key={s.hex} {...s} />)}
            </div>
          </FadeUp>
          <FadeUp delay={80}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { hex: C.cream,     name: "Creme",      role: "Borders, Trennlinien" },
                { hex: C.stone,     name: "Stone",      role: "Sekundärtext, Captions" },
                { hex: C.darkStone, name: "Dunkelstein",role: "Fließtext auf Weiß" },
                { hex: C.goldLight, name: "Gold Hell",  role: "Hover-Zustände, Highlights" },
              ].map(s => <Swatch key={s.hex} {...s} />)}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── TYPOGRAFIE ────────────────────────────────────────────────────── */}
      <Section id="typografie" bg={C.warmWhite}>
        <SectionHead eyebrow="03 — Typografie" title="Schriftsystem"
          subtitle="Playfair Display für Würde und Charakter. Source Sans 3 für Klarheit und Lesbarkeit." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Playfair Display */}
          <FadeUp>
            <div className="p-8 rounded-2xl" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Display</p>
              <p className="text-5xl font-bold mb-3 leading-tight" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Playfair Display</p>
              <p className="text-lg italic mb-6" style={{ color: C.stone, fontFamily: "'Playfair Display', serif" }}>Ihre Bestatterin mit Herz</p>
              <div className="space-y-2 pt-4" style={{ borderTop: `1px solid ${C.cream}` }}>
                {[
                  { weight: "700 Bold",   sample: "Abschied in Würde" },
                  { weight: "400 Regular", sample: "Erinnerungen bewahren" },
                  { weight: "400 Italic",  sample: "Mit Herz begleiten" },
                ].map(t => (
                  <div key={t.weight} className="flex justify-between items-baseline">
                    <span className="text-xs" style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}>{t.weight}</span>
                    <span className="text-base" style={{ color: C.navy, fontFamily: "'Playfair Display', serif", fontWeight: t.weight.startsWith("700") ? 700 : 400, fontStyle: t.weight.includes("Italic") ? "italic" : "normal" }}>{t.sample}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Source Sans 3 */}
          <FadeUp delay={80}>
            <div className="p-8 rounded-2xl" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Fließtext</p>
              <p className="text-5xl font-bold mb-3 leading-tight" style={{ color: C.navy, fontFamily: "'Source Sans 3', sans-serif" }}>Source Sans 3</p>
              <p className="text-base mb-6 leading-relaxed" style={{ color: C.darkStone, fontFamily: "'Source Sans 3', sans-serif" }}>
                Wir begleiten Sie einfühlsam durch eine der schwersten Zeiten des Lebens.
              </p>
              <div className="space-y-2 pt-4" style={{ borderTop: `1px solid ${C.cream}` }}>
                {[
                  { size: "18px / Semibold", label: "Subheadline" },
                  { size: "16px / Regular",  label: "Fließtext" },
                  { size: "12px / Medium",   label: "Caption / Label" },
                ].map(t => (
                  <div key={t.size} className="flex justify-between items-center">
                    <span className="text-xs" style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}>{t.label}</span>
                    <span className="text-xs font-mono" style={{ color: C.navy }}>{t.size}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Type scale */}
        <FadeUp delay={120}>
          <div className="mt-8 p-8 rounded-2xl" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-6" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Typografische Skala</p>
            <div className="space-y-4">
              {[
                { label: "H1 — 72px", text: "Würde", size: "4.5rem", font: "'Playfair Display', serif", weight: 700 },
                { label: "H2 — 48px", text: "Abschied in Würde", size: "3rem", font: "'Playfair Display', serif", weight: 700 },
                { label: "H3 — 28px", text: "Persönliche Begleitung", size: "1.75rem", font: "'Playfair Display', serif", weight: 700 },
                { label: "Body — 16px", text: "Wir sind für Sie da, rund um die Uhr, mit Herz und Erfahrung.", size: "1rem", font: "'Source Sans 3', sans-serif", weight: 400 },
                { label: "Caption — 12px", text: "VOGT BESTATTUNGEN · DETTINGEN UNTER TECK", size: "0.75rem", font: "'Source Sans 3', sans-serif", weight: 600 },
              ].map(t => (
                <div key={t.label} className="flex items-baseline gap-6 py-3" style={{ borderBottom: `1px solid ${C.cream}` }}>
                  <span className="text-xs w-32 shrink-0" style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}>{t.label}</span>
                  <span style={{ color: C.navy, fontSize: t.size, fontFamily: t.font, fontWeight: t.weight, lineHeight: 1.2 }}>{t.text}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* ── FOTOGRAFIE ────────────────────────────────────────────────────── */}
      <Section id="fotografie" bg={C.cream}>
        <SectionHead eyebrow="04 — Fotografie" title="Bildsprache"
          subtitle="Natur, Stille, Vergänglichkeit. Jedes Bild erzählt von Würde, Loslassen und der Schönheit des Abschieds." />

        {/* Leonie portraits — prominent */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <FadeUp>
            <div className="relative rounded-2xl overflow-hidden" style={{ height: "420px" }}>
              <img src={ASSETS.leonieHQ} alt="Leonie Vogt — Gründerin"
                className="w-full h-full object-cover object-top" loading="lazy" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,27,42,0.6) 0%, transparent 50%)" }} />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-white font-semibold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>Leonie Vogt</p>
                <p className="text-xs tracking-wider uppercase" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Portrait · Professionell</p>
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={80}>
            <div className="relative rounded-2xl overflow-hidden" style={{ height: "420px" }}>
              <img src={ASSETS.leoniePortrait2} alt="Leonie Vogt — Nahaufnahme"
                className="w-full h-full object-cover object-top" loading="lazy" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,27,42,0.6) 0%, transparent 50%)" }} />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-white font-semibold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>Leonie Vogt</p>
                <p className="text-xs tracking-wider uppercase" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Portrait · Nahaufnahme</p>
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Nature imagery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {[
            { src: ASSETS.imgLeafRock,      label: "Vergänglichkeit" },
            { src: ASSETS.imgFoggyForest,   label: "Stille" },
            { src: ASSETS.imgPoppyField,    label: "Hoffnung" },
            { src: ASSETS.imgDeer,          label: "Würde" },
            { src: ASSETS.imgSeagull,       label: "Freiheit" },
            { src: ASSETS.imgHeartBalloon,  label: "Abschied" },
          ].map((img, i) => (
            <FadeUp key={img.src} delay={i * 40}>
              <div className="relative rounded-xl overflow-hidden group" style={{ height: "180px" }}>
                <img src={img.src} alt={img.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3"
                  style={{ background: "linear-gradient(to top, rgba(13,27,42,0.7) 0%, transparent 60%)" }}>
                  <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>{img.label}</span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Photography rules */}
        <FadeUp delay={100}>
          <div className="p-6 rounded-2xl" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Bildregeln</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { do: true,  text: "Natürliche Lichtquellen bevorzugen" },
                { do: true,  text: "Ruhige, gedämpfte Farbpalette" },
                { do: true,  text: "Echte Emotionen, keine gestellten Posen" },
                { do: true,  text: "Natur als Symbol für Vergänglichkeit" },
                { do: false, text: "Keine grellen, gesättigten Farben" },
                { do: false, text: "Keine Stockfotos ohne persönlichen Bezug" },
              ].map(r => (
                <div key={r.text} className="flex items-center gap-3">
                  <span className="text-sm font-bold w-5 text-center" style={{ color: r.do ? "#16a34a" : "#dc2626" }}>{r.do ? "✓" : "✗"}</span>
                  <span className="text-sm" style={{ color: C.darkStone }}>{r.text}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* ── TEAM ──────────────────────────────────────────────────────────── */}
      <Section id="team" bg={C.warmWhite}>
        <SectionHead eyebrow="05 — Team" title="Das Team"
          subtitle="Wir wissen um die Belastung, der Sie im Trauerfall ausgesetzt sind. Deshalb haben wir ein zuverlässiges Team geschaffen, das Sie hält und sicher durch die schwere Zeit trägt." />

        {/* Leonie — Gründerin, prominent */}
        <div className="mb-8">
          <FadeUp>
            <div className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${C.cream}` }}>
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative overflow-hidden" style={{ minHeight: "400px" }}>
                  <img src={ASSETS.leonieCeremony} alt="Leonie Vogt bei einer Trauerfeier"
                    className="w-full h-full object-cover object-top" loading="lazy" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to right, transparent 60%, rgba(248,244,239,0.3) 100%)" }} />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center" style={{ backgroundColor: C.white }}>
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Gründerin & Geschäftsführerin</p>
                  <h3 className="text-3xl font-bold mb-4" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Leonie Vogt</h3>
                  <p className="text-base leading-relaxed mb-6" style={{ color: C.darkStone }}>
                    Auf Anfrage und wenn es die Zeit zulässt, ist Leonie auch als freie Rednerin für Sie da. Als Bestatterin ist es ihr besonders wichtig, den verstorbenen Menschen durch die Erzählungen der Angehörigen kennenzulernen. Schon als Kind liebte sie es zu schreiben und Geschichten lebendig wirken zu lassen.
                  </p>
                  <blockquote className="border-l-2 pl-4 italic text-base" style={{ borderColor: C.gold, color: C.stone, fontFamily: "'Playfair Display', serif" }}>
                    "Lassen Sie mich Ihnen helfen, Ihre Kinder TRAUERMUTIG für das Leben zu machen."
                  </blockquote>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Team members grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TeamCard
            img={ASSETS.veraHecker}
            name="Vera Hecker"
            role="Mitarbeiterin"
            desc="Erfahrener Rückhalt in allen organisatorischen Fragen und zugewandte Stütze für Trauernde beim Abschied nehmen sowie in unserem HerzLicht-Treff."
            imgPosition="center top"
          />
          <TeamCard
            img={ASSETS.fluxyPoppy}
            name="Fluxy & Poppy"
            role="Seelentröster-Hunde"
            desc="Unsere beiden Straßenkreuzer aus Italien haben eine ganz besondere Aufgabe. Poppy begleitet Sie gerne auf dem FriedWald als Trösterin. Fluxy bewacht Haus & Hof. Nur dabei, wenn Sie das möchten."
            imgPosition="center"
          />
        </div>
      </Section>

      {/* ── PARTNER ───────────────────────────────────────────────────────── */}
      <section id="partner" className="py-24 md:py-32" style={{ backgroundColor: C.navy }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-16">
          <SectionHead onDark eyebrow="06 — Partner" title="Einfühlsame Helfer"
            subtitle="Für die vollendete Gestaltung Ihrer Trauerveranstaltung arbeiten wir mit verschiedensten Künstlerinnen und Künstlern zusammen." />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PartnerCard
              img={ASSETS.herzklange}
              name="Herzklänge"
              role="Musik & Gesang"
              desc="Christian Melzer und seine Gesangspartnerin verleihen der Lebensabschiedsfeier mit gefühlvollen Liedern und abgestimmter Gitarrenbegleitung einen ganz besonderen Glanz."
            />
            <PartnerCard
              img={ASSETS.rudigerHusemeyer}
              name="Rüdiger Husemeyer"
              role="Ausgebildeter Tenor"
              desc="Begleitet Trauerfeiern mit einfühlsamem Gesang — von traditionellen Kirchenliedern über klassische Arien bis hin zu modernen, persönlich ausgewählten Stücken."
              imgPosition="center top"
            />
            <PartnerCard
              img={ASSETS.markusKaufmann}
              name="Markus Kaufmann"
              role="Freier Prediger & Redner"
              desc="Markus, seine Stimme und sanfte Art schaffen es immer wieder, unseren Kunden einen Abschied mit den richtigen Worten zu begleiten. Sein Herz schlägt für die Region."
            />
            <PartnerCard
              img={ASSETS.meinHerzjuwel}
              name="Mein Herzjuwel"
              role="Erinnerungsschmuck"
              desc="Anja fertigt seit 2017 mit großer Leidenschaft individuellen Schmuck in Verbindung mit Harz. Ob Trauerstrauß, Haarsträhne oder Fell — jedes Stück erzählt eine persönliche Geschichte."
              isLogo
            />
          </div>
        </div>
      </section>

      {/* ── WERTE ─────────────────────────────────────────────────────────── */}
      <Section id="werte" bg={C.warmWhite}>
        <SectionHead eyebrow="07 — Markenwerte" title="Werte & Persönlichkeit"
          subtitle="Diese vier Werte sind der Kern von VOGT Bestattungen — sie leiten jede Entscheidung, jede Kommunikation, jeden Abschied." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {[
            {
              icon: "♡",
              value: "Menschlichkeit",
              desc: "Jeder Mensch verdient einen würdevollen Abschied. Wir begegnen Trauernden mit echtem Mitgefühl und persönlicher Zuwendung — nicht als Dienstleister, sondern als Begleiter.",
            },
            {
              icon: "◈",
              value: "Vertrauen",
              desc: "In einer der verletzlichsten Zeiten des Lebens sind wir verlässlich da. 24/7 erreichbar, transparent in Preisen und Abläufen, diskret und respektvoll.",
            },
            {
              icon: "✦",
              value: "Regionalität",
              desc: "Verwurzelt in Dettingen unter Teck und der Region Kirchheim/Teck. Wir kennen die Menschen, die Orte und die Traditionen — das gibt Sicherheit.",
            },
            {
              icon: "◎",
              value: "Individualität",
              desc: "Kein Abschied ist wie der andere. Wir gestalten jede Trauerfeier nach den Wünschen der Familie — persönlich, kreativ und mit Herz.",
            },
          ].map((v, i) => (
            <FadeUp key={v.value} delay={i * 60}>
              <div className="p-8 rounded-2xl h-full" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-2xl" style={{ color: C.gold }}>{v.icon}</span>
                  <h3 className="text-xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{v.value}</h3>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: C.darkStone }}>{v.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Trust badges */}
        <FadeUp delay={120}>
          <div className="p-8 rounded-2xl" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-6" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Zertifizierungen & Mitgliedschaften</p>
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3 px-4 py-2 rounded-xl" style={{ backgroundColor: C.navy }}>
                <img src={ASSETS.trustDe} alt="Hergestellt in Deutschland" className="h-12 w-auto object-contain" />
                <span className="text-xs font-semibold tracking-wider" style={{ color: C.white, fontFamily: "'Source Sans 3', sans-serif" }}>Hergestellt<br/>in Deutschland</span>
              </div>
              {["VuB – Verband unabhängiger Bestatter", "FriedWald®-Partner", "Bestattungstreuhand", "Zertifizierte Trauerbegleitung für Kinder"].map(cert => (
                <div key={cert} className="flex items-center gap-2">
                  <span style={{ color: C.gold }}>✦</span>
                  <span className="text-sm" style={{ color: C.darkStone, fontFamily: "'Source Sans 3', sans-serif" }}>{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* ── STIMME & TON ──────────────────────────────────────────────────── */}
      <section id="stimme" className="py-24 md:py-32" style={{ backgroundColor: C.navy }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-16">
          <SectionHead onDark eyebrow="08 — Stimme & Ton" title="Sprache & Kommunikation"
            subtitle="Warm, klar, respektvoll. Wir sprechen mit Trauernden auf Augenhöhe — ohne Floskeln, ohne Distanz." />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {[
              {
                label: "Wir sagen",
                color: "rgba(201,168,76,0.12)",
                border: "rgba(201,168,76,0.25)",
                items: [
                  "Wir begleiten Sie durch diese schwere Zeit.",
                  "Ihre Bestatterin mit Herz — persönlich, nahbar, verlässlich.",
                  "Jeder Mensch verdient einen würdevollen Abschied.",
                  "Wir sind für Sie da — rund um die Uhr.",
                ],
              },
              {
                label: "Wir vermeiden",
                color: "rgba(220,38,38,0.06)",
                border: "rgba(220,38,38,0.15)",
                items: [
                  "Übertriebene Fachsprache oder Distanz",
                  "Floskeln ohne persönlichen Bezug",
                  "Übermäßig werbliche Sprache",
                  "Unpersönliche Massenansprachen",
                ],
              },
            ].map(col => (
              <FadeUp key={col.label}>
                <div className="p-6 rounded-2xl h-full" style={{ backgroundColor: col.color, border: `1px solid ${col.border}` }}>
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: col.label === "Wir sagen" ? C.gold : "#f87171", fontFamily: "'Source Sans 3', sans-serif" }}>{col.label}</p>
                  <ul className="space-y-3">
                    {col.items.map(item => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 text-xs" style={{ color: col.label === "Wir sagen" ? C.gold : "#f87171" }}>{col.label === "Wir sagen" ? "✓" : "✗"}</span>
                        <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'Source Sans 3', sans-serif" }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Key message */}
          <FadeUp delay={80}>
            <div className="p-8 rounded-2xl text-center" style={{ backgroundColor: "rgba(201,168,76,0.08)", border: `1px solid rgba(201,168,76,0.2)` }}>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Kernbotschaft</p>
              <p className="text-2xl md:text-3xl font-light leading-relaxed" style={{ color: C.white, fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}>
                "Ihre Bestatterin mit Herz — persönlich, nahbar, verlässlich."
              </p>
              <p className="mt-4 text-sm" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'Source Sans 3', sans-serif" }}>Leonie Vogt · Vogt Bestattungen · Dettingen unter Teck</p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── ANWENDUNG ─────────────────────────────────────────────────────── */}
      <Section id="anwendung" bg={C.warmWhite}>
        <SectionHead eyebrow="09 — Anwendung" title="Design-Anwendungen"
          subtitle="Konsistente Umsetzung der Markenidentität über alle Touchpoints hinweg." />

        {/* Buttons */}
        <FadeUp>
          <div className="p-8 rounded-2xl mb-6" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-6" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Buttons & CTAs</p>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: C.navy, color: C.white, fontFamily: "'Source Sans 3', sans-serif" }}>
                Jetzt anrufen
              </button>
              <button className="px-6 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-200 hover:opacity-90"
                style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`, color: C.navy, fontFamily: "'Source Sans 3', sans-serif" }}>
                Kontakt aufnehmen
              </button>
              <button className="px-6 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-200"
                style={{ backgroundColor: "transparent", color: C.navy, border: `1.5px solid ${C.navy}`, fontFamily: "'Source Sans 3', sans-serif" }}>
                Mehr erfahren
              </button>
              <button className="px-6 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-200"
                style={{ backgroundColor: "transparent", color: C.gold, border: `1.5px solid ${C.gold}`, fontFamily: "'Source Sans 3', sans-serif" }}>
                Vorsorge planen
              </button>
            </div>
          </div>
        </FadeUp>

        {/* Contact card */}
        <FadeUp delay={80}>
          <div className="p-8 rounded-2xl mb-6" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-6" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Kontakt-Karte</p>
            <div className="max-w-sm mx-auto rounded-2xl overflow-hidden" style={{ boxShadow: "0 8px 40px rgba(13,27,42,0.12)" }}>
              {/* Card header */}
              <div className="relative p-6 flex items-center gap-4" style={{ backgroundColor: C.navy }}>
                <img src={ASSETS.logoHeartPng} alt="VOGT Herz" className="h-10 w-auto object-contain" />
                <div>
                  <p className="font-bold text-base" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>Vogt Bestattungen</p>
                  <p className="text-xs" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Ihre Bestatterin mit Herz</p>
                </div>
                <div className="absolute right-0 top-0 h-full w-1/3 overflow-hidden">
                  <img src={ASSETS.leonieHQ} alt="" className="h-full w-full object-cover object-top opacity-40" />
                </div>
              </div>
              {/* Card body */}
              <div className="p-6" style={{ backgroundColor: C.white }}>
                <p className="text-lg font-semibold mb-0.5" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Leonie Vogt</p>
                <p className="text-xs mb-4" style={{ color: C.stone }}>Gründerin & Geschäftsführerin</p>
                <div className="space-y-2 mb-5">
                  {[
                    { icon: "✆", text: COMPANY.phone },
                    { icon: "✉", text: COMPANY.email },
                    { icon: "◎", text: `${COMPANY.address}, ${COMPANY.postcode} ${COMPANY.city}` },
                  ].map(c => (
                    <div key={c.text} className="flex items-center gap-2">
                      <span className="text-xs" style={{ color: C.gold }}>{c.icon}</span>
                      <span className="text-sm" style={{ color: C.darkStone, fontFamily: "'Source Sans 3', sans-serif" }}>{c.text}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full py-2.5 rounded-full text-sm font-semibold"
                  style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`, color: C.navy, fontFamily: "'Source Sans 3', sans-serif" }}>
                  Jetzt anrufen
                </button>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Design tokens table */}
        <FadeUp delay={120}>
          <div className="p-8 rounded-2xl" style={{ backgroundColor: C.white, border: `1px solid ${C.cream}` }}>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-6" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>Design Tokens</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: `2px solid ${C.cream}` }}>
                    {["Token", "Wert", "Verwendung"].map(h => (
                      <th key={h} className="text-left py-2 pr-6 text-xs font-semibold tracking-wider uppercase"
                        style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { token: "--color-navy",      value: "#0D1B2A",  use: "Primärfarbe, Hintergründe" },
                    { token: "--color-gold",      value: "#C9A84C",  use: "Akzent, Logo, CTAs" },
                    { token: "--color-warm-white",value: "#F8F4EF",  use: "Seitenhintergrund" },
                    { token: "--font-display",    value: "Playfair Display", use: "Headlines, Zitate" },
                    { token: "--font-body",       value: "Source Sans 3",    use: "Fließtext, Labels" },
                    { token: "--radius-card",     value: "1rem",     use: "Karten, Buttons" },
                    { token: "--shadow-card",     value: "0 8px 40px rgba(13,27,42,0.08)", use: "Karten-Schatten" },
                  ].map((row, i) => (
                    <tr key={row.token} style={{ borderBottom: `1px solid ${C.cream}`, backgroundColor: i % 2 === 0 ? "transparent" : "rgba(248,244,239,0.5)" }}>
                      <td className="py-2.5 pr-6 font-mono text-xs" style={{ color: C.navy }}>{row.token}</td>
                      <td className="py-2.5 pr-6 font-mono text-xs" style={{ color: C.gold }}>{row.value}</td>
                      <td className="py-2.5 text-xs" style={{ color: C.darkStone }}>{row.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeUp>
      </Section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="py-12" style={{ backgroundColor: C.navy, borderTop: `1px solid rgba(201,168,76,0.15)` }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={ASSETS.logoHeartPng} alt="VOGT" className="h-8 w-auto object-contain" />
            <div>
              <p className="text-sm font-semibold" style={{ color: C.white, fontFamily: "'Source Sans 3', sans-serif" }}>Vogt Bestattungen</p>
              <p className="text-xs" style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}>Ihre Bestatterin mit Herz</p>
            </div>
          </div>
          <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Source Sans 3', sans-serif" }}>
            Brand Guide {COMPANY.year} · {COMPANY.legalName} · {COMPANY.city}
          </p>
          <p className="text-xs" style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}>{COMPANY.phone}</p>
        </div>
      </footer>
    </div>
  );
}
