/**
 * VOGT Bestattungen – SEO Strategie & Competitor Analyse
 * Design: "Lebendige Würde" — Organisch-modernes Editorial
 * Palette: Warmweiß + Anthrazit + Gold + Navy
 * Typography: Playfair Display (headings) + Source Sans 3 (body)
 */

import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";

// -- Brand tokens --------------------------------------------------------------
const C = {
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
  green:      "#2D6A4F",
  greenLight: "#52B788",
  red:        "#C1121F",
};

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.style.opacity="1"; el.style.transform="translateY(0)"; obs.disconnect(); } }, { threshold: 0.1 });
    el.style.cssText = "opacity:0;transform:translateY(24px);transition:opacity 0.6s ease,transform 0.6s ease";
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return ref;
}

// -- Competitor data -----------------------------------------------------------
const competitors = [
  {
    name: "J. Homburg Bestattungen",
    location: "Kirchheim u. Teck + Dettingen",
    url: "homburg-bestattungen.de",
    score: 5,
    pages: ["Bestattungsarten", "Vorsorge", "Treuhand", "Thanatopraxie", "Trauer-/Abschiedsraum", "Nachlass", "Dekorationen", "Grabtechnik", "Abmeldungen", "Neues & Interessantes"],
    strengths: ["BreadcrumbList Schema", "Lokale Keywords in Title/H1", "20+ Jahre Erfahrung", "Bestattermeister-Zertifikat", "Bundesverband-Mitglied"],
    weaknesses: ["Kein FAQ", "Kaum Blog-Content", "Keine Kundenbewertungen sichtbar", "Keine Ortschafts-Landingpages"],
    keywords: ["Bestattungen Kirchheim unter Teck", "Bestatter Dettingen", "Thanatopraxie", "Bestattungsvorsorge"],
    threat: "high",
  },
  {
    name: "Holt Bestattungen GmbH",
    location: "Kirchheim u. Teck",
    url: "holt-bestattungen.de",
    score: 7,
    pages: ["Bestattungsarten", "Leistungen", "Dokumente", "Vorsorge", "Online-Services", "Geschichte"],
    strengths: ["Seit 1964 etabliert", "Online-Services vorhanden", "Familienunternehmen-USP", "Bundesverband-Mitglied"],
    weaknesses: ["Kein FAQ", "Kein Blog", "Keine Ortschafts-Landingpages", "Veraltetes WordPress-Design", "Keine Google-Reviews sichtbar"],
    keywords: ["Bestattungen Kirchheim unter Teck", "Bestattungsinstitut Kirchheim", "Beerdigung Kirchheim"],
    threat: "medium",
  },
  {
    name: "Männel & Renz Bestattungen",
    location: "Bissingen a.d. Teck",
    url: "renz-bestattungen.de",
    score: 6,
    pages: ["Bestattungen", "Bestattungsmöglichkeiten", "Grabarten", "Was muss ich im Trauerfall tun?", "Kontakt"],
    strengths: ["Modernes Design", "24/7 Erreichbarkeit betont", "Mehrere Standorte"],
    weaknesses: ["Kein Blog", "Kein FAQ", "Keine Bewertungen", "Sehr wenig Content", "Keine Ortschafts-Landingpages"],
    keywords: ["Bestattungen Bissingen", "Bestattungen Kirchheim", "Trauerbegleitung"],
    threat: "low",
  },
  {
    name: "Bestattungshaus Jäck",
    location: "Weilheim a.d. Teck",
    url: "jaeck-bestattungshaus.de",
    score: 7,
    pages: ["Im Sterbefall", "Bestattungsvorsorge", "Bestattungsarten", "Chronik & Team", "Kontakt"],
    strengths: ["5.0 Google-Bewertung (62 Reviews)", "24/7 Erreichbarkeit", "Modernes Design", "Zertifizierter Bestatter"],
    weaknesses: ["Kein Blog", "FAQ nur als PDF-Download (kein SEO-Wert)", "Keine Ortschafts-Landingpages", "Sehr wenige Seiten"],
    keywords: ["Bestatter Weilheim an der Teck", "Bestattungshaus Weilheim", "Feuerbestattung Weilheim"],
    threat: "medium",
  },
  {
    name: "Götz Bestattungen GmbH",
    location: "Rechberghausen / Neckartailfingen",
    url: "goetz-bestattungen.de",
    score: 6,
    pages: ["Soforthilfe", "Vorsorge", "Bestattungsarten", "Online-Services", "Gedenkportal", "Standorte", "Regio-Landingpages"],
    strengths: ["Regio-Landingpages (Dettingen, Kirchheim, Lenningen, Bissingen)", "Gedenkportal", "Online-Services", "2. Generation Familienunternehmen"],
    weaknesses: ["Generische Meta-Descriptions", "Kein Blog", "Keine Kundenbewertungen", "Kein Schema auf allen Seiten"],
    keywords: ["Bestatter Dettingen Teck", "Bestatter Kirchheim Teck", "Bestatter Lenningen", "Bestatter Bissingen"],
    threat: "high",
  },
  {
    name: "Hafner Bestattungen",
    location: "Uhingen / Göppingen",
    url: "hafner-bestattungen.de",
    score: 7,
    pages: ["Was tun im Todesfall", "Bestattungsvorsorge", "Über uns", "Aktuelles/Blog", "FAQ", "Gedenkportal", "Friedwald Wangen", "Tree of Life Baumbestattung"],
    strengths: ["FAQ-Seite vorhanden", "Blog/Aktuelles", "Gedenkportal", "Starke Verbandsmitgliedschaften", "Exklusiv-Angebot Baumbestattung"],
    weaknesses: ["Hauptfokus auf Göppingen/Uhingen (nicht Kirchheim)", "Keine Ortschafts-Landingpages für Teck-Region", "Keine sichtbaren Google-Reviews"],
    keywords: ["Bestatter Uhingen", "Bestatter Göppingen", "Friedwald Wangen", "Tree of Life Baumbestattung"],
    threat: "low",
  },
  {
    name: "Duhm Bestattungen",
    location: "Winnenden (Rems-Murr-Kreis)",
    url: "bestattungen-duhm.de",
    score: 7,
    pages: ["Vorsorge", "Trauerfall", "Und danach?", "Dokumente", "Über Uns", "Kontakt"],
    strengths: ["50+ Jahre Erfahrung", "Familienunternehmen", "Modernes Design"],
    weaknesses: ["Kein Blog", "Kein FAQ", "Keine Ortschafts-Landingpages", "Außerhalb des direkten Einzugsgebiets", "Keine Google-Reviews"],
    keywords: ["Bestattungen Winnenden", "Bestattung Rems-Murr-Kreis"],
    threat: "low",
  },
];

// -- Recommended sitemap -------------------------------------------------------
const sitemap = [
  {
    category: "Hauptseiten",
    color: C.gold,
    icon: "★",
    pages: [
      { path: "/", title: "Startseite", desc: "Hero, USPs, Leistungsübersicht, Leonie-Portrait, CTA, Bewertungen", priority: "P0", keyword: "Bestatter Dettingen unter Teck" },
      { path: "/ueber-mich", title: "Über uns / Leonie Vogt", desc: "Gründerin, Team, Werte, Zertifikate, Herzjuwel-Konzept", priority: "P0", keyword: "Bestatterin mit Herz Dettingen" },
      { path: "/kontakt", title: "Kontakt & Notfall", desc: "24/7 Telefon prominent, Karte, Formular, WhatsApp-Button", priority: "P0", keyword: "Bestatter Notfall 24/7 Kirchheim" },
    ],
  },
  {
    category: "Leistungsseiten",
    color: "#52B788",
    icon: "◆",
    pages: [
      { path: "/im-trauerfall", title: "Was tun im Trauerfall?", desc: "Schritt-für-Schritt-Guide, Checkliste, Dokumente", priority: "P0", keyword: "Was tun im Todesfall Kirchheim Teck" },
      { path: "/bestattungsarten", title: "Bestattungsarten", desc: "Übersichtsseite mit Links zu allen Unterseiten", priority: "P1", keyword: "Bestattungsarten Kirchheim unter Teck" },
      { path: "/bestattungsarten/erdbestattung", title: "Erdbestattung", desc: "Ablauf, Kosten, Friedhöfe in der Region", priority: "P1", keyword: "Erdbestattung Dettingen Kirchheim Teck" },
      { path: "/bestattungsarten/feuerbestattung", title: "Feuerbestattung", desc: "Ablauf, Urnenbeisetzung, Kosten", priority: "P1", keyword: "Feuerbestattung Kirchheim unter Teck" },
      { path: "/bestattungsarten/naturbestattung", title: "Naturbestattung / FriedWald", desc: "FriedWald-Partner, Baumbestattung, Seebestattung", priority: "P1", keyword: "FriedWald Bestattung Kirchheim Teck" },
      { path: "/bestattungsarten/seebestattung", title: "Seebestattung", desc: "Ablauf, Kosten, Anbieter", priority: "P2", keyword: "Seebestattung Kirchheim Teck" },
      { path: "/bestattungsarten/anonyme-bestattung", title: "Anonyme Bestattung", desc: "Ablauf, Kosten, Würde", priority: "P2", keyword: "Anonyme Bestattung Kirchheim Teck" },
      { path: "/vorsorge", title: "Bestattungsvorsorge", desc: "Vorsorgevertrag, Bestattungsverfügung, Treuhand", priority: "P0", keyword: "Bestattungsvorsorge Dettingen Kirchheim" },
      { path: "/trauerbegleitung", title: "Trauerbegleitung", desc: "Zertifizierte Trauerbegleitung für Erwachsene & Kinder", priority: "P0", keyword: "Trauerbegleitung Kinder Kirchheim Teck" },
      { path: "/dokumente", title: "Dokumente & Formalitäten", desc: "Sterbeurkunde, Abmeldungen, Behördengänge", priority: "P1", keyword: "Sterbeurkunde Dettingen Kirchheim Teck" },
    ],
  },
  {
    category: "Ortschafts-Landingpages (Local SEO)",
    color: "#E07A5F",
    icon: "◉",
    pages: [
      { path: "/bestatter-dettingen-unter-teck", title: "Bestatter Dettingen unter Teck", desc: "Lokale Seite mit Karte, Öffnungszeiten, lokalen Keywords", priority: "P0", keyword: "Bestatter Dettingen unter Teck" },
      { path: "/bestatter-kirchheim-teck", title: "Bestatter Kirchheim unter Teck", desc: "Lokale Seite für Kirchheim", priority: "P0", keyword: "Bestatter Kirchheim unter Teck" },
      { path: "/bestatter-weilheim-teck", title: "Bestatter Weilheim an der Teck", desc: "Lokale Seite für Weilheim", priority: "P1", keyword: "Bestatter Weilheim an der Teck" },
      { path: "/bestatter-owen-teck", title: "Bestatter Owen / Teck", desc: "Lokale Seite für Owen", priority: "P1", keyword: "Bestatter Owen Teck" },
      { path: "/bestatter-bissingen-teck", title: "Bestatter Bissingen an der Teck", desc: "Lokale Seite für Bissingen", priority: "P1", keyword: "Bestatter Bissingen Teck" },
      { path: "/bestatter-lenningen", title: "Bestatter Lenningen", desc: "Lokale Seite für Lenningen", priority: "P1", keyword: "Bestatter Lenningen" },
      { path: "/bestatter-holzmaden", title: "Bestatter Holzmaden", desc: "Lokale Seite für Holzmaden", priority: "P2", keyword: "Bestatter Holzmaden" },
    ],
  },
  {
    category: "Content & SEO",
    color: "#9B72CF",
    icon: "✦",
    pages: [
      { path: "/faq", title: "FAQ – Häufige Fragen", desc: "30+ Fragen zu Bestattung, Kosten, Ablauf, Vorsorge (Rich Snippets!)", priority: "P0", keyword: "Bestattung Kosten Kirchheim FAQ" },
      { path: "/ratgeber", title: "Ratgeber / Blog", desc: "Regelmäßige Artikel zu Trauer, Bestattung, Vorsorge", priority: "P1", keyword: "Trauerfall was tun Ratgeber" },
      { path: "/bewertungen", title: "Bewertungen & Referenzen", desc: "Google-Bewertungen eingebettet, Kundenstimmen", priority: "P1", keyword: "Vogt Bestattungen Bewertungen" },
      { path: "/presse", title: "Presse & Medien", desc: "Kirchheimerleben-Artikel, weitere Pressebeiträge", priority: "P2", keyword: "Vogt Bestattungen Kirchheimerleben" },
      { path: "/gedenkportal", title: "Gedenkportal", desc: "Online-Gedenkseiten für Verstorbene", priority: "P2", keyword: "Gedenkportal Kirchheim Teck" },
      { path: "/partner", title: "Partner & Netzwerk", desc: "Herzklänge, Rüdiger Husemeyer, Markus Kaufmann, Mein Herzjuwel", priority: "P2", keyword: "Bestattungspartner Kirchheim Teck" },
    ],
  },
];

// -- Gap analysis --------------------------------------------------------------
const gaps = [
  { label: "FAQ-Seite", vogt: false, homburg: false, holt: false, jaeck: false, hafner: true, desc: "Nur Hafner hat eine FAQ — riesige Chance für Rich Snippets" },
  { label: "Blog / Ratgeber", vogt: false, homburg: true, holt: false, jaeck: false, hafner: true, desc: "Nur 2 von 7 haben Blog-Content — hohe Ranking-Chance" },
  { label: "Ortschafts-Landingpages", vogt: true, homburg: false, holt: false, jaeck: false, hafner: false, desc: "Vogt hat bereits Ansätze — Götz macht es am besten, hier aufholen" },
  { label: "Gedenkportal", vogt: false, homburg: false, holt: false, jaeck: false, hafner: true, desc: "Differenzierungsmerkmal — Götz und Hafner haben es bereits" },
  { label: "Google-Bewertungen sichtbar", vogt: false, homburg: false, holt: false, jaeck: true, hafner: false, desc: "Jäck hat 5.0 / 62 Reviews — stärkster Trust-Signal der Region" },
  { label: "Trauerbegleitung Kinder", vogt: true, homburg: false, holt: false, jaeck: false, hafner: false, desc: "Vogt ist EINZIGER Anbieter — massiver SEO-Vorteil, ausbauen!" },
  { label: "FriedWald-Partner-Seite", vogt: false, homburg: false, holt: false, jaeck: false, hafner: true, desc: "Vogt ist FriedWald-Partner — eigene Seite fehlt noch" },
  { label: "24/7 Notfall prominent", vogt: false, homburg: false, holt: false, jaeck: true, hafner: false, desc: "Jäck betont 24/7 stark — Vogt sollte das auf jeder Seite zeigen" },
];

// -- Components ----------------------------------------------------------------
function SectionHead({ title, sub, light = false }: { title: string; sub: string; light?: boolean }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="mb-10">
      <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>{sub}</p>
      <h2 className="text-3xl md:text-4xl font-bold" style={{ color: light ? C.white : C.navy, fontFamily: "'Playfair Display', serif", lineHeight: 1.2 }}>{title}</h2>
      <div className="mt-4 h-px w-16" style={{ background: C.gold }} />
    </div>
  );
}

function ThreatBadge({ level }: { level: string }) {
  const map: Record<string, { label: string; bg: string; color: string }> = {
    high:   { label: "Hohes Risiko",    bg: "rgba(193,18,31,0.12)",  color: "#C1121F" },
    medium: { label: "Mittleres Risiko", bg: "rgba(221,170,42,0.15)", color: "#B8860B" },
    low:    { label: "Geringes Risiko",  bg: "rgba(82,183,136,0.15)", color: "#2D6A4F" },
  };
  const s = map[level];
  return <span className="text-xs font-semibold px-2 py-1 rounded" style={{ background: s.bg, color: s.color, fontFamily: "'Source Sans 3', sans-serif" }}>{s.label}</span>;
}

function PriorityBadge({ p }: { p: string }) {
  const map: Record<string, string> = { P0: "#C1121F", P1: C.gold, P2: C.stone };
  return <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: `${map[p]}22`, color: map[p], fontFamily: "'Source Sans 3', sans-serif", border: `1px solid ${map[p]}44` }}>{p}</span>;
}

function CheckIcon({ val }: { val: boolean }) {
  return <span style={{ color: val ? C.greenLight : "#E0D5CC", fontSize: "1.1rem" }}>{val ? "✓" : "✗"}</span>;
}

export default function Strategie() {
  const [activeTab, setActiveTab] = useState<"competitors" | "sitemap" | "gaps" | "actions">("competitors");

  return (
    <div style={{ background: C.warmWhite, minHeight: "100vh", fontFamily: "'Source Sans 3', sans-serif" }}>

      {/* -- NAV --------------------------------------------------------------- */}
      <nav className="sticky top-0 z-50 flex items-center gap-6 px-6 py-4" style={{ background: C.navy, borderBottom: `1px solid rgba(221,170,42,0.2)` }}>
        <Link href="/">
          <span className="flex items-center gap-2 cursor-pointer">
            <span className="text-lg font-bold" style={{ color: C.white, fontFamily: "'Playfair Display', serif", letterSpacing: "0.05em" }}>V♡GT</span>
            <span className="text-xs tracking-widest uppercase" style={{ color: C.gold }}>BESTATTUNGEN</span>
          </span>
        </Link>
        <div className="flex-1" />
        {(["competitors", "sitemap", "gaps", "actions"] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="text-xs font-semibold tracking-wider uppercase px-3 py-1.5 rounded transition-all"
            style={{
              fontFamily: "'Source Sans 3', sans-serif",
              color: activeTab === tab ? C.navy : C.stone,
              background: activeTab === tab ? C.gold : "transparent",
            }}
          >
            {tab === "competitors" ? "Konkurrenten" : tab === "sitemap" ? "Sitemap" : tab === "gaps" ? "Gap-Analyse" : "Aktionsplan"}
          </button>
        ))}
      </nav>

      {/* -- HERO -------------------------------------------------------------- */}
      <div className="py-16 px-6 md:px-12" style={{ background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navyLight} 100%)` }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>INTERNE STRATEGIE · APRIL 2026</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4" style={{ color: C.white, fontFamily: "'Playfair Display', serif", lineHeight: 1.15 }}>
            SEO Competitor<br /><span style={{ color: C.gold }}>Analyse</span>
          </h1>
          <p className="text-lg max-w-2xl mb-8" style={{ color: "rgba(255,255,255,0.7)" }}>
            7 Bestatter im 10km-Umkreis von Dettingen unter Teck analysiert. Klare Chancen identifiziert. Optimale Sitemap entwickelt, um alle Konkurrenten im Google-Ranking zu überholen.
          </p>
          <div className="flex flex-wrap gap-6">
            {[
              { label: "Analysierte Konkurrenten", value: "7" },
              { label: "Identifizierte SEO-Lücken", value: "8" },
              { label: "Empfohlene Seiten", value: "28" },
              { label: "Ø Opportunity Score", value: "6.4/10" },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold" style={{ color: C.gold, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div className="text-xs tracking-wider uppercase mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* -- CONTENT ----------------------------------------------------------- */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">

        {/* -- TAB: COMPETITORS ------------------------------------------------ */}
        {activeTab === "competitors" && (
          <div>
            <SectionHead title="Konkurrenten im Überblick" sub="Wettbewerbsanalyse" />
            <div className="grid gap-6">
              {competitors.map((c, i) => {
                const ref = useFadeIn();
                return (
                  <div key={i} ref={ref} className="rounded-xl overflow-hidden" style={{ border: `1px solid ${C.cream}`, background: C.white, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                    <div className="flex items-center justify-between px-6 py-4" style={{ background: C.navy }}>
                      <div>
                        <h3 className="text-lg font-bold" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>{c.name}</h3>
                        <p className="text-xs mt-0.5" style={{ color: C.gold }}>{c.location} · {c.url}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <ThreatBadge level={c.threat} />
                        <div className="text-center">
                          <div className="text-2xl font-bold" style={{ color: c.score >= 7 ? C.greenLight : c.score >= 5 ? C.gold : C.red, fontFamily: "'Playfair Display', serif" }}>{c.score}</div>
                          <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Chance</div>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 grid md:grid-cols-3 gap-6">
                      <div>
                        <p className="text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: C.stone }}>Seitenstruktur</p>
                        <div className="flex flex-wrap gap-1">
                          {c.pages.map(p => (
                            <span key={p} className="text-xs px-2 py-0.5 rounded" style={{ background: C.cream, color: C.anthracite }}>{p}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: C.greenLight }}>Stärken</p>
                        <ul className="space-y-1">
                          {c.strengths.map(s => <li key={s} className="text-sm flex items-start gap-1.5" style={{ color: C.anthracite }}><span style={{ color: C.greenLight }}>✓</span>{s}</li>)}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: C.red }}>Schwächen / Lücken</p>
                        <ul className="space-y-1">
                          {c.weaknesses.map(w => <li key={w} className="text-sm flex items-start gap-1.5" style={{ color: C.anthracite }}><span style={{ color: C.red }}>✗</span>{w}</li>)}
                        </ul>
                      </div>
                    </div>
                    <div className="px-6 pb-4">
                      <p className="text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: C.stone }}>Ziel-Keywords</p>
                      <div className="flex flex-wrap gap-1">
                        {c.keywords.map(k => <span key={k} className="text-xs px-2 py-0.5 rounded" style={{ background: C.goldFaint, color: "#8B6914", border: `1px solid rgba(221,170,42,0.3)` }}>{k}</span>)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* -- TAB: SITEMAP ---------------------------------------------------- */}
        {activeTab === "sitemap" && (
          <div>
            <SectionHead title="Empfohlene Sitemap" sub="SEO-optimierte Seitenstruktur" />
            <p className="text-base mb-10 max-w-3xl" style={{ color: C.stone }}>
              28 Seiten in 4 Kategorien. Priorität P0 = sofort umsetzen, P1 = innerhalb 3 Monate, P2 = langfristig. Die Ortschafts-Landingpages sind der schnellste Weg zu lokalen Google-Rankings.
            </p>
            <div className="space-y-10">
              {sitemap.map((cat, ci) => {
                const ref = useFadeIn();
                return (
                  <div key={ci} ref={ref}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xl" style={{ color: cat.color }}>{cat.icon}</span>
                      <h3 className="text-xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{cat.category}</h3>
                      <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${cat.color}44, transparent)` }} />
                    </div>
                    <div className="grid gap-3">
                      {cat.pages.map((page, pi) => (
                        <div key={pi} className="flex items-start gap-4 p-4 rounded-lg" style={{ background: C.white, border: `1px solid ${C.cream}` }}>
                          <div className="flex-shrink-0 mt-0.5"><PriorityBadge p={page.priority} /></div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 flex-wrap">
                              <span className="font-semibold text-sm" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{page.title}</span>
                              <code className="text-xs px-2 py-0.5 rounded" style={{ background: C.cream, color: C.stone }}>{page.path}</code>
                            </div>
                            <p className="text-sm mt-1" style={{ color: C.stone }}>{page.desc}</p>
                          </div>
                          <div className="flex-shrink-0 hidden md:block">
                            <span className="text-xs px-2 py-1 rounded" style={{ background: C.goldFaint, color: "#8B6914", fontFamily: "'Source Sans 3', sans-serif", whiteSpace: "nowrap" }}>
                              🔑 {page.keyword}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* -- TAB: GAPS ------------------------------------------------------- */}
        {activeTab === "gaps" && (
          <div>
            <SectionHead title="Gap-Analyse" sub="Was fehlt bei den Konkurrenten?" />
            <p className="text-base mb-10 max-w-3xl" style={{ color: C.stone }}>
              Grüne Häkchen = vorhanden, rote Kreuze = fehlt. Je mehr Kreuze bei den Konkurrenten, desto größer die SEO-Chance für VOGT.
            </p>
            <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${C.cream}`, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <div className="grid grid-cols-7 gap-0 text-xs font-semibold tracking-wider uppercase px-4 py-3" style={{ background: C.navy, color: C.gold }}>
                <div className="col-span-2">Feature</div>
                <div className="text-center">VOGT</div>
                <div className="text-center">Homburg</div>
                <div className="text-center">Holt</div>
                <div className="text-center">Jäck</div>
                <div className="text-center">Hafner</div>
              </div>
              {gaps.map((g, i) => (
                <div key={i} className="grid grid-cols-7 gap-0 px-4 py-4 items-center" style={{ background: i % 2 === 0 ? C.white : C.warmWhite, borderTop: `1px solid ${C.cream}` }}>
                  <div className="col-span-2">
                    <p className="text-sm font-semibold" style={{ color: C.navy }}>{g.label}</p>
                    <p className="text-xs mt-0.5" style={{ color: C.stone }}>{g.desc}</p>
                  </div>
                  <div className="text-center text-lg"><CheckIcon val={g.vogt} /></div>
                  <div className="text-center text-lg"><CheckIcon val={g.homburg} /></div>
                  <div className="text-center text-lg"><CheckIcon val={g.holt} /></div>
                  <div className="text-center text-lg"><CheckIcon val={g.jaeck} /></div>
                  <div className="text-center text-lg"><CheckIcon val={g.hafner} /></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* -- TAB: ACTIONS ---------------------------------------------------- */}
        {activeTab === "actions" && (
          <div>
            <SectionHead title="Aktionsplan" sub="Konkrete nächste Schritte" />
            <div className="space-y-6">
              {[
                {
                  phase: "Phase 1 — Sofort (Woche 1–2)",
                  color: C.red,
                  actions: [
                    "Google My Business Profil vollständig ausfüllen: alle Leistungen mit Keywords benennen, Fotos hochladen, Öffnungszeiten, 24/7-Hinweis",
                    "Bewertungen aktiv sammeln: jeden zufriedenen Kunden per WhatsApp um Google-Bewertung bitten — Ziel: 50+ Bewertungen",
                    "Neue Website aufbauen mit allen P0-Seiten: Startseite, Über uns, Kontakt, Im Trauerfall, Vorsorge, Trauerbegleitung Kinder",
                    "Ortschafts-Landingpages für Dettingen, Kirchheim, Weilheim, Bissingen, Lenningen anlegen",
                    "FAQ-Seite mit 30+ Fragen erstellen — einzige im Umkreis, sofortige Rich-Snippet-Chance",
                  ],
                },
                {
                  phase: "Phase 2 — Kurzfristig (Monat 1–3)",
                  color: C.gold,
                  actions: [
                    "Alle Bestattungsarten als eigene Unterseiten ausbauen: Erdbestattung, Feuerbestattung, FriedWald, Seebestattung, Anonyme Bestattung",
                    "FriedWald-Partner-Seite erstellen — Vogt ist Partner, aber hat keine eigene Seite dafür",
                    "Blog / Ratgeber starten: 2 Artikel pro Monat zu Trauer, Bestattung, Vorsorge, Kosten",
                    "Schema Markup auf allen Seiten implementieren: LocalBusiness, FAQPage, BreadcrumbList",
                    "Branchenverzeichnisse: Aeternitas, bestatter.de, gelbe Seiten, Das Örtliche, Google Maps vollständig pflegen",
                  ],
                },
                {
                  phase: "Phase 3 — Mittelfristig (Monat 3–6)",
                  color: C.greenLight,
                  actions: [
                    "Gedenkportal einrichten — differenzierendes Merkmal, das nur Götz und Hafner haben",
                    "Partner-Seiten ausbauen: Herzklänge, Rüdiger Husemeyer, Markus Kaufmann, Mein Herzjuwel — mit Backlinks",
                    "Presse-Seite ausbauen: Kirchheimerleben-Artikel + weitere Medienerwähnungen",
                    "Trauerbegleitung Kinder als eigenständige Seite ausbauen — VOGT ist EINZIGER Anbieter im Umkreis",
                    "Google Ads für wichtigste Keywords schalten: 'Bestatter Kirchheim unter Teck', 'Bestatter Dettingen'",
                  ],
                },
              ].map((phase, pi) => {
                const ref = useFadeIn();
                return (
                  <div key={pi} ref={ref} className="rounded-xl overflow-hidden" style={{ border: `1px solid ${C.cream}` }}>
                    <div className="px-6 py-4" style={{ background: phase.color, color: pi === 1 ? C.navy : C.white }}>
                      <h3 className="text-lg font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{phase.phase}</h3>
                    </div>
                    <div className="p-6" style={{ background: C.white }}>
                      <ul className="space-y-3">
                        {phase.actions.map((a, ai) => (
                          <li key={ai} className="flex items-start gap-3">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5" style={{ background: `${phase.color}22`, color: phase.color }}>{ai + 1}</span>
                            <p className="text-sm leading-relaxed" style={{ color: C.anthracite }}>{a}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Key insight box */}
            <div className="mt-10 p-6 rounded-xl" style={{ background: C.navy }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: C.gold, fontFamily: "'Playfair Display', serif" }}>
                🎯 Größte Einzelchance
              </h3>
              <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>
                <strong style={{ color: C.white }}>Trauerbegleitung für Kinder</strong> — VOGT ist der <strong style={{ color: C.gold }}>einzige zertifizierte Anbieter</strong> für Trauerbegleitung bei Kindern im gesamten 10km-Umkreis. Kein einziger Konkurrent bietet das an. Eine dedizierte Seite mit diesem Keyword kann innerhalb von 4–8 Wochen auf Platz 1 ranken und ist ein starkes Alleinstellungsmerkmal in der Kommunikation.
              </p>
            </div>
          </div>
        )}

      </div>

      {/* -- FOOTER ------------------------------------------------------------ */}
      <div className="py-8 px-6 text-center" style={{ background: C.navy, borderTop: `1px solid rgba(221,170,42,0.2)` }}>
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Source Sans 3', sans-serif" }}>
          VOGT Bestattungen · Interne SEO-Strategie · April 2026 · Vertraulich
        </p>
      </div>
    </div>
  );
}
