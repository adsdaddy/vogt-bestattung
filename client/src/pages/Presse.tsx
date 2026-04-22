/**
 * VOGT Bestattungen – Presse / Kirchheimerleben Article Page
 * Design: "Lebendige Würde" — Organisch-modernes Editorial
 * Palette: Warmweiß + Anthrazit + Gold + Navy
 * Typography: Playfair Display (headings) + Source Sans 3 (body)
 *
 * Recreates the Kirchheimerleben magazine interview digitally,
 * in full VOGT brand identity.
 */

import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { ASSETS, COMPANY } from "../../../shared/company";

// ── Brand tokens ──────────────────────────────────────────────────────────────
const C = {
  navy:    "#0D1B2A",
  gold:    "#DDAA2A",
  goldLight: "#E8C45A",
  white:   "#FFFFFF",
  warmWhite: "#FAF8F5",
  cream:   "#F0EBE3",
  anthracite: "#1C1917",
  stone:   "#8A8580",
  rose:    "#F5E8E8",
  roseDeep: "#E8C8C8",
};

// ── Fade-in animation hook ────────────────────────────────────────────────────
function useFadeIn(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.style.opacity = "1"; el.style.transform = "translateY(0)"; obs.disconnect(); } },
      { threshold }
    );
    el.style.opacity = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ── Q&A Block ─────────────────────────────────────────────────────────────────
function QA({ question, answer }: { question: string; answer: string }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="mb-10">
      <h3
        className="text-base font-semibold mb-3 leading-snug"
        style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif", letterSpacing: "0.01em" }}
      >
        {question}
      </h3>
      <p
        className="text-base leading-relaxed"
        style={{ color: C.anthracite, fontFamily: "'Source Sans 3', sans-serif", lineHeight: "1.8" }}
      >
        {answer}
      </p>
    </div>
  );
}

// ── Pull Quote ────────────────────────────────────────────────────────────────
function PullQuote({ text }: { text: string }) {
  const ref = useFadeIn();
  return (
    <div
      ref={ref}
      className="my-12 py-8 px-8 relative"
      style={{ borderLeft: `4px solid ${C.gold}`, background: C.cream }}
    >
      <span
        className="absolute -top-4 left-6 text-6xl leading-none select-none"
        style={{ color: C.gold, fontFamily: "'Playfair Display', serif", opacity: 0.4 }}
      >
        "
      </span>
      <p
        className="text-xl md:text-2xl font-medium leading-relaxed italic"
        style={{ color: C.anthracite, fontFamily: "'Playfair Display', serif" }}
      >
        {text}
      </p>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function Presse() {
  return (
    <div style={{ background: C.warmWhite, minHeight: "100vh" }}>

      {/* ── NAV ─────────────────────────────────────────────────────────────── */}
      <nav
        className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 py-4"
        style={{ background: C.navy, borderBottom: `1px solid rgba(221,170,42,0.15)` }}
      >
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer">
            <img src={ASSETS.logoHeartPng} alt="VOGT" className="h-9 w-auto" />
            <span
              className="text-sm font-semibold tracking-widest uppercase hidden sm:block"
              style={{ color: "rgba(255,255,255,0.85)", fontFamily: "'Source Sans 3', sans-serif" }}
            >
              VOGT BESTATTUNGEN
            </span>
          </div>
        </Link>
        <Link href="/">
          <span
            className="text-xs tracking-widest uppercase cursor-pointer transition-colors hover:opacity-80"
            style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}
          >
            ← Zurück zur Website
          </span>
        </Link>
      </nav>

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <header
        className="relative overflow-hidden"
        style={{ background: C.navy, minHeight: "520px" }}
      >
        {/* Background forest overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${ASSETS.imgLightForest})`,
            backgroundSize: "cover",
            backgroundPosition: "center 30%",
            opacity: 0.12,
          }}
        />
        {/* Leonie portrait right */}
        <div
          className="absolute right-0 bottom-0 h-full pointer-events-none hidden md:flex items-end"
          style={{ width: "38%" }}
        >
          <img
            src={ASSETS.leonieHQ}
            alt="Leonie Vogt"
            className="w-full h-full object-cover object-top"
            style={{
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)",
              maskImage: "linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-32"
            style={{ background: `linear-gradient(to top, ${C.navy}, transparent)` }}
          />
        </div>

        {/* Left text content */}
        <div className="relative z-10 max-w-5xl mx-auto px-8 md:px-16 pt-20 pb-16">
          {/* Source badge */}
          <div className="flex items-center gap-3 mb-8">
            <span
              className="px-3 py-1 text-xs font-semibold tracking-widest uppercase rounded-sm"
              style={{ background: `rgba(221,170,42,0.15)`, color: C.gold, border: `1px solid rgba(221,170,42,0.3)`, fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Presse
            </span>
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Source Sans 3', sans-serif" }}>
              Kirchheimerleben Magazin · 2024
            </span>
          </div>

          {/* Title */}
          <p
            className="text-sm tracking-widest uppercase mb-2"
            style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Ihre
          </p>
          <h1
            className="text-6xl md:text-8xl font-semibold leading-none mb-4"
            style={{ color: C.white, fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
          >
            Bestatterin
          </h1>
          <h2
            className="text-3xl md:text-4xl font-medium mb-8"
            style={{ color: C.gold, fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
          >
            mit Herz
          </h2>
          <p
            className="text-base max-w-md leading-relaxed"
            style={{ color: "rgba(255,255,255,0.65)", fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Seit 2024 führt Leonie Vogt ihr eigenes Bestattungsunternehmen. Eine Berufung, die sie schon ihr halbes Leben begleitet. Wir haben sie zum Gespräch getroffen.
          </p>
          {/* Decorative line */}
          <div className="mt-10 w-16 h-px" style={{ background: `linear-gradient(to right, ${C.gold}, transparent)` }} />
        </div>
      </header>

      {/* ── ARTICLE BODY ────────────────────────────────────────────────────── */}
      <main className="max-w-5xl mx-auto px-6 md:px-16 py-16">

        {/* Intro paragraph */}
        <div
          className="mb-12 pb-12"
          style={{ borderBottom: `1px solid ${C.cream}` }}
        >
          <p
            className="text-lg leading-relaxed"
            style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif", fontStyle: "italic" }}
          >
            Ein Interview aus dem Kirchheimerleben Magazin — Leonie Vogt spricht über ihren ungewöhnlichen Weg, ihre Werte und warum Abschied nehmen mehr ist als ein letzter Dienst.
          </p>
        </div>

        {/* Two-column layout: Q&A left, images right */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

          {/* Left: Q&A */}
          <div className="lg:col-span-2">

            <QA
              question="Frau Vogt, wie kommt man dazu, Bestatterin zu werden?"
              answer="Die ganze Geschichte sprengt den Rahmen. Die Kurzversion: Mit 15 habe ich mein erstes Praktikum bei einem Bestatter absolviert, mit 17 folgte mein FSJ in der Hospizarbeit. Beides hat mich nicht abgeschreckt, sondern bestärkt."
            />

            <QA
              question="Warum der Schritt in die Selbständigkeit?"
              answer="Ich wollte meinen eigenen Weg gehen, mit meinen Werten, meiner Handschrift. Nach vielen Jahren in Bestattungsunternehmen wusste ich genau, was mich störte und was ich anders machen möchte. In unserer Branche fängt kaum eine Frau von null an und wagt den großen, mutigen Schritt."
            />

            <PullQuote text="Abschied bedeutet, keine Rücksicht darauf zu nehmen, was andere von einem denken." />

            <QA
              question="Was macht eine gute Bestatterin aus?"
              answer="Die Fähigkeit, über den Tellerrand hinauszuschauen. Ich bin eine Stimme für diejenigen, die ihre Wünsche nicht mehr laut aussprechen können und gleichzeitig für Menschen, die in tiefer Trauer zu mir kommen."
            />

            <QA
              question="Wie individuell ist eine Trauerfeier?"
              answer="So individuell wie jeder von uns, ob als Verstorbene oder Hinterbliebene. Ich erinnere mich gerne an einen Abschied, als wir die Urne des Verstorbenen mit seiner alten Kreidler bis an sein Grab geschoben haben. Oder an das Portrait eines Verstorbenen am Grab, wie er den Stinkefinger zeigend in die Kamera lächelt. Abschied bedeutet, keine Rücksicht darauf zu nehmen, was andere von einem denken."
            />

            <QA
              question="Sie haben auch eine Erinnerungsbox entwickelt ..."
              answer="Ich biete eine personalisierte, mit Moos ausgelegte Kondolenzbox an, die später als Erinnerungsbox dient. Da wir immer eine Stunde vorher da sind, um die Gäste zu empfangen, weisen wir darauf hin, dass wir die Kondolenzkarten hier sammeln. Meine Idee ist übrigens so gut, dass sie schon von manchen Kolleg/innen geklaut wurde ;-)"
            />

            <QA
              question="Welche Rolle spielt bei Ihnen das Thema Nachhaltigkeit?"
              answer="Eine große! Wir arbeiten hauptsächlich mit Kohle-, Papier-, Sand- und Pilzurnen und haben keine große Auswahl an Särgen, um das Thema Prestige in den Hintergrund zu rücken. Es geht um den Menschen an sich und das hängt nicht davon ab, wer den prunkvollsten teuren Sarg hat."
            />

            <QA
              question="Begleitung endet nicht mit der Beisetzung ..."
              answer="Das ist uns wichtig. Speziell bieten wir den Herzlicht-Treff an — ein Kreis für Menschen, die Gemeinschaft suchen. Bei unseren Treffen geht es nicht nur um das Thema Trauer. Wir sprechen über Dinge, die uns beschäftigen, sind kreativ, spielen zusammen oder genießen Kaffee und Kuchen."
            />

            <QA
              question="Haben Sie Angst vor dem Tod?"
              answer="Vor dem Tod selbst habe ich keine Angst. Ich habe Angst davor, leiden zu müssen. Und ich bin wütend darüber, wie oft der Tod ein schlimmes Schicksal mit sich bringt. Auf das, was nach dem Tod kommt, bin ich gespannt. Und wenn es so weit ist, bin ich bereit, zu gehen. Ich lebe jeden Tag bewusst und habe die Welt sehen dürfen. Und ich lebe meinen Traum, für den ich hart gekämpft habe."
            />
          </div>

          {/* Right: Images & sidebar */}
          <div className="lg:col-span-1 space-y-8">

            {/* Product images from article */}
            <div
              className="rounded-lg overflow-hidden shadow-md"
              style={{ border: `1px solid ${C.cream}` }}
            >
              <img
                src={ASSETS.kirchheimProducts}
                alt="Erinnerungsboxen und Kondolenzboxen von Vogt Bestattungen"
                className="w-full h-auto"
                loading="lazy"
              />
              <div className="p-4" style={{ background: C.cream }}>
                <p className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>
                  Erinnerungsboxen
                </p>
                <p className="text-sm leading-relaxed" style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}>
                  Personalisierte, mit Moos ausgelegte Kondolenzboxen — ein Unikat für jeden Abschied.
                </p>
              </div>
            </div>

            {/* Leonie portrait 2 */}
            <div
              className="rounded-lg overflow-hidden shadow-md"
              style={{ border: `1px solid ${C.cream}` }}
            >
              <img
                src={ASSETS.leoniePortrait2}
                alt="Leonie Vogt – Bestatterin mit Herz"
                className="w-full h-auto"
                loading="lazy"
              />
              <div className="p-4" style={{ background: C.cream }}>
                <p className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>
                  Leonie Vogt
                </p>
                <p className="text-sm leading-relaxed" style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}>
                  Gründerin & Inhaberin · Vogt Bestattungen
                </p>
              </div>
            </div>

            {/* Source info box */}
            <div
              className="p-5 rounded-lg"
              style={{ background: C.navy, border: `1px solid rgba(221,170,42,0.2)` }}
            >
              <p className="text-xs tracking-widest uppercase mb-3" style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}>
                Erschienen in
              </p>
              <p className="text-sm font-semibold mb-1" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
                Kirchheimerleben Magazin
              </p>
              <p className="text-xs mb-4" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Source Sans 3', sans-serif" }}>
                Ausgabe 2024 · Seite 36
              </p>
              <div className="h-px mb-4" style={{ background: "rgba(221,170,42,0.2)" }} />
              <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Source Sans 3', sans-serif" }}>
                Vogt Bestattungen
              </p>
              <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Source Sans 3', sans-serif" }}>
                {COMPANY.address}
              </p>
              <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Source Sans 3', sans-serif" }}>
                {COMPANY.postcode} {COMPANY.city}
              </p>
              <a
                href={`tel:${COMPANY.phoneTel}`}
                className="text-xs transition-opacity hover:opacity-80"
                style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}
              >
                {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>

        {/* ── MOPED PHOTO ─────────────────────────────────────────────────── */}
        <div className="mt-16 rounded-xl overflow-hidden shadow-lg relative">
          <img
            src={ASSETS.kirchheimMoped}
            alt="Abschied mit der alten Kreidler — eine besondere Trauerfeier"
            className="w-full h-auto"
            loading="lazy"
            style={{ maxHeight: "480px", objectFit: "cover", objectPosition: "center 40%" }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 p-6"
            style={{ background: "linear-gradient(to top, rgba(13,27,42,0.9) 0%, transparent 100%)" }}
          >
            <p
              className="text-sm italic"
              style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'Playfair Display', serif" }}
            >
              „Wir haben die Urne des Verstorbenen mit seiner alten Kreidler bis an sein Grab geschoben."
            </p>
          </div>
        </div>

        {/* ── PDF VIEWER ──────────────────────────────────────────────────── */}
        <div className="mt-16">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${C.gold}, transparent)` }} />
            <h3
              className="text-sm font-semibold tracking-widest uppercase"
              style={{ color: C.gold, fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Original Artikel
            </h3>
            <div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${C.gold}, transparent)` }} />
          </div>
          <p
            className="text-sm text-center mb-6"
            style={{ color: C.stone, fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Kirchheimerleben Magazin · Ausgabe 2024 · Seite 36
          </p>
          {/* PDF iframe viewer */}
          <div
            className="rounded-xl overflow-hidden shadow-xl"
            style={{ border: `1px solid ${C.cream}`, background: C.anthracite }}
          >
            <iframe
              src={`${ASSETS.kirchheimPdf}#toolbar=1&navpanes=0&scrollbar=1&view=FitH`}
              title="Kirchheimerleben – Vogt Bestattungen"
              className="w-full"
              style={{ height: "85vh", minHeight: "600px", border: "none" }}
            />
          </div>
          {/* Download link */}
          <div className="flex justify-center mt-4">
            <a
              href={ASSETS.kirchheimPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2 text-xs font-semibold tracking-widest uppercase transition-opacity hover:opacity-80"
              style={{
                border: `1px solid rgba(221,170,42,0.4)`,
                color: C.gold,
                fontFamily: "'Source Sans 3', sans-serif",
                borderRadius: "2px",
              }}
            >
              PDF herunterladen
            </a>
          </div>
        </div>

        {/* ── CLOSING CTA ─────────────────────────────────────────────────── */}
        <div
          className="mt-16 p-10 rounded-xl text-center"
          style={{ background: C.navy }}
        >
          <img
            src={ASSETS.logoHeartPng}
            alt="VOGT"
            className="h-14 w-auto mx-auto mb-6"
          />
          <h3
            className="text-2xl md:text-3xl font-semibold mb-4"
            style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}
          >
            Wir sind für Sie da
          </h3>
          <p
            className="text-base mb-8 max-w-md mx-auto leading-relaxed"
            style={{ color: "rgba(255,255,255,0.65)", fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Würdevoll, persönlich, mit Herz — rund um die Uhr erreichbar für Sie und Ihre Familie.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="px-8 py-3 text-sm font-semibold tracking-widest uppercase transition-opacity hover:opacity-80"
              style={{
                background: C.gold,
                color: C.anthracite,
                fontFamily: "'Source Sans 3', sans-serif",
                borderRadius: "2px",
              }}
            >
              {COMPANY.phone}
            </a>
            <a
              href={COMPANY.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 text-sm font-semibold tracking-widest uppercase transition-opacity hover:opacity-80"
              style={{
                border: `1px solid rgba(221,170,42,0.4)`,
                color: C.gold,
                fontFamily: "'Source Sans 3', sans-serif",
                borderRadius: "2px",
              }}
            >
              WhatsApp
            </a>
          </div>
        </div>
      </main>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer
        className="mt-16 py-10 px-8 text-center"
        style={{ background: C.anthracite, borderTop: `1px solid rgba(221,170,42,0.1)` }}
      >
        <p className="text-xs tracking-widest" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Source Sans 3', sans-serif" }}>
          © {COMPANY.year} {COMPANY.legalName} · {COMPANY.address}, {COMPANY.postcode} {COMPANY.city}
        </p>
      </footer>

    </div>
  );
}
