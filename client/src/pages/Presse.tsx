/**
 * VOGT Bestattungen – Presse / Kirchheimerleben Article Page
 * Design: "Lebendige Würde" — Organisch-modernes Editorial
 * Palette: Warmweiß + Anthrazit + Gold + Navy
 * Typography: Cormorant Garamond (headings) + DM Sans (body)
 *
 * SEO: NewsArticle JSON-LD, BreadcrumbList, OG image override,
 *      descriptive alt texts, semantic HTML5 elements (article, section, time, figure, figcaption)
 */

import { useEffect, useRef } from "react";
import { ASSETS, COMPANY } from "../../../shared/company";
import Layout, { C } from "../components/Layout";
import SEO, { breadcrumbSchema, localBusinessSchema } from "../components/SEO";

// -- CDN base (reused for OG image) -------------------------------------------
const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev";
const SITE_URL = "https://www.vogtbestattung.de";

// -- JSON-LD: NewsArticle ------------------------------------------------------
const newsArticleSchema = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "headline": "Ihre Bestatterin mit Herz – Leonie Vogt im Interview",
  "alternativeHeadline": "Leonie Vogt über ihren Weg zur Bestatterin, individuelle Trauerfeiern und Bestattungsvorsorge",
  "description": "Leonie Vogt spricht im Kirchheimerleben Magazin über ihren ungewöhnlichen Weg zur Bestatterin, ihre Werte, individuelle Trauerfeiern und warum Abschied nehmen mehr ist als ein letzter Dienst.",
  "image": [
    `${CDN}/leonie-portrait-hq_c2dcb1d8.webp`,
    `${CDN}/kirchheim-article-full_5c51d590.webp`,
    `${CDN}/leonie-portrait-2_c3e1f43d.webp`,
  ],
  "datePublished": "2024-01-01",
  "dateModified": "2024-12-31",
  "author": {
    "@type": "Person",
    "name": "Kirchheimerleben Magazin",
    "url": "https://www.kirchheimerleben.de",
  },
  "publisher": {
    "@type": "Organization",
    "name": "Kirchheimerleben Magazin",
    "logo": {
      "@type": "ImageObject",
      "url": `${CDN}/logo-heart_5903959f.png`,
    },
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `${SITE_URL}/presse`,
  },
  "about": {
    "@type": "Person",
    "name": "Leonie Vogt",
    "jobTitle": "Bestatterin & zertifizierte Trauerbegleiterin",
    "worksFor": {
      "@type": "FuneralHome",
      "name": "VOGT Bestattungen",
      "url": SITE_URL,
    },
  },
  "keywords": "Bestatterin Kirchheim Teck, Leonie Vogt, Bestattungsunternehmen Dettingen, individuelle Trauerfeier, Bestattungsvorsorge, Kirchheimerleben Magazin",
  "articleSection": "Presse",
  "inLanguage": "de-DE",
  "isAccessibleForFree": true,
};

// -- Fade-in animation hook ----------------------------------------------------
function useFadeIn(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.disconnect();
        }
      },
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

// -- Q&A Block -----------------------------------------------------------------
function QA({ question, answer }: { question: string; answer: string }) {
  const ref = useFadeIn();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} style={{ marginBottom: "2.5rem" }}>
      <h3
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 600,
          fontSize: "0.9375rem",
          color: C.gold,
          letterSpacing: "0.01em",
          marginBottom: "0.75rem",
          lineHeight: 1.4,
        }}
      >
        {question}
      </h3>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 300,
          fontSize: "1rem",
          color: C.anthracite,
          lineHeight: 1.8,
        }}
      >
        {answer}
      </p>
    </div>
  );
}

// -- Pull Quote ----------------------------------------------------------------
function PullQuote({ text }: { text: string }) {
  const ref = useFadeIn();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      role="blockquote"
      style={{
        margin: "3rem 0",
        padding: "2rem 2rem 2rem 2.5rem",
        borderLeft: `4px solid ${C.gold}`,
        background: C.cream,
        borderRadius: "0 0.5rem 0.5rem 0",
        position: "relative",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-1rem",
          left: "1.25rem",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "5rem",
          lineHeight: 1,
          color: C.gold,
          opacity: 0.3,
          userSelect: "none",
        }}
      >
        "
      </span>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 400,
          fontStyle: "italic",
          fontSize: "clamp(1.125rem, 2vw, 1.375rem)",
          color: C.anthracite,
          lineHeight: 1.65,
        }}
      >
        {text}
      </p>
    </div>
  );
}

// -- Press Article Card --------------------------------------------------------
function PressArticle({ title, source, date, description, pdfUrl }: {
  title: string;
  source: string;
  date: string;
  description: string;
  pdfUrl: string;
}) {
  const ref = useFadeIn();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      style={{
        marginBottom: "3rem",
        padding: "2rem",
        borderRadius: "0.75rem",
        border: `1px solid ${C.cream}`,
        background: C.warmWhite,
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
      }}
    >
      {/* Source + Date */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem", flexWrap: "wrap" }}>
        <span
          style={{
            padding: "0.2rem 0.6rem",
            fontSize: "0.625rem",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            borderRadius: "2px",
            background: "rgba(221,170,42,0.1)",
            color: C.gold,
            border: "1px solid rgba(221,170,42,0.25)",
          }}
        >
          {source}
        </span>
        <span style={{ fontSize: "0.75rem", color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
          {date}
        </span>
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 400,
          fontSize: "clamp(1.375rem, 2.5vw, 1.75rem)",
          color: C.anthracite,
          lineHeight: 1.3,
          marginBottom: "1rem",
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 300,
          fontSize: "0.9375rem",
          color: C.stone,
          lineHeight: 1.75,
          marginBottom: "1.5rem",
        }}
      >
        {description}
      </p>

      {/* Download button */}
      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        download
        aria-label={`${title} als PDF herunterladen`}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.625rem 1.5rem",
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 600,
          fontSize: "0.6875rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: C.gold,
          border: "1px solid rgba(221,170,42,0.4)",
          borderRadius: "2px",
          textDecoration: "none",
          transition: "background 0.2s, border-color 0.2s",
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLAnchorElement).style.background = "rgba(221,170,42,0.08)";
          (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(221,170,42,0.7)";
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
          (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(221,170,42,0.4)";
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        PDF herunterladen
      </a>
    </div>
  );
}

// -- Main Page -----------------------------------------------------------------
export default function Presse() {
  return (
    <Layout>
      <SEO
        title="Presse: Leonie Vogt – Ihre Bestatterin mit Herz | VOGT Bestattungen Kirchheim Teck"
        description="Leonie Vogt im Interview mit dem Kirchheimerleben Magazin 2024: Über ihren Weg zur Bestatterin, individuelle Trauerfeiern, Bestattungsvorsorge und den Herzlicht-Treff in Kirchheim unter Teck."
        canonical="/presse"
        ogType="article"
        ogImage={`${CDN}/kirchheim-article-full_5c51d590.webp`}
        jsonLd={[
          newsArticleSchema,
          breadcrumbSchema([
            { name: "Startseite", url: "/" },
            { name: "Presse", url: "/presse" },
          ]),
          localBusinessSchema,
        ]}
      />

      {/* -- HERO -------------------------------------------------------------- */}
      <header
        aria-label="Presse-Artikel: Ihre Bestatterin mit Herz"
        style={{
          background: C.navy,
          minHeight: "520px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background forest overlay */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${ASSETS.imgLightForest})`,
            backgroundSize: "cover",
            backgroundPosition: "center 30%",
            opacity: 0.12,
          }}
        />
        {/* Leonie portrait right — decorative, hidden on mobile */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            height: "100%",
            width: "38%",
            pointerEvents: "none",
            display: "none",
          }}
          className="md:flex items-end"
        >
          <img
            src={ASSETS.leonieHQ}
            alt=""
            role="presentation"
            aria-hidden="true"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)",
              maskImage: "linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "8rem",
              background: `linear-gradient(to top, ${C.navy}, transparent)`,
            }}
          />
        </div>

        {/* Left text content */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            maxWidth: "64rem",
            margin: "0 auto",
            padding: "5rem 2rem 4rem",
          }}
        >
          {/* Source badge + date */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "2rem" }}>
            <span
              style={{
                padding: "0.25rem 0.75rem",
                fontSize: "0.6875rem",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                borderRadius: "2px",
                background: "rgba(221,170,42,0.15)",
                color: C.gold,
                border: "1px solid rgba(221,170,42,0.3)",
              }}
            >
              Presse
            </span>
            <time
              dateTime="2024"
              style={{
                fontSize: "0.75rem",
                color: "rgba(255,255,255,0.4)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Kirchheimerleben Magazin · 2024
            </time>
          </div>

          {/* Title */}
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              fontSize: "0.6875rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: C.gold,
              marginBottom: "0.5rem",
            }}
          >
            Ihre
          </p>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              fontSize: "clamp(3.5rem, 8vw, 6rem)",
              lineHeight: 1,
              color: C.white,
              letterSpacing: "-0.02em",
              marginBottom: "0.5rem",
            }}
          >
            Bestatterin
          </h1>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              fontStyle: "italic",
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              color: C.gold,
              marginBottom: "2rem",
            }}
          >
            mit Herz
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
              fontSize: "1rem",
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.7,
              maxWidth: "28rem",
            }}
          >
            Seit 2024 führt Leonie Vogt ihr eigenes Bestattungsunternehmen in Dettingen unter Teck. Eine Berufung, die sie schon ihr halbes Leben begleitet. Wir haben sie zum Gespräch getroffen.
          </p>
          {/* Decorative line */}
          <div
            aria-hidden="true"
            style={{
              marginTop: "2.5rem",
              width: "4rem",
              height: "1px",
              background: `linear-gradient(to right, ${C.gold}, transparent)`,
            }}
          />
        </div>
      </header>

      {/* -- ARTICLE BODY ------------------------------------------------------ */}
      <main id="main-content">
        <article
          itemScope
          itemType="https://schema.org/NewsArticle"
          style={{
            maxWidth: "64rem",
            margin: "0 auto",
            padding: "4rem 1.5rem 6rem",
          }}
        >
          {/* Hidden machine-readable metadata */}
          <meta itemProp="headline" content="Ihre Bestatterin mit Herz – Leonie Vogt im Interview" />
          <meta itemProp="datePublished" content="2024-01-01" />
          <meta itemProp="dateModified" content="2024-12-31" />
          <meta itemProp="inLanguage" content="de-DE" />
          <link itemProp="mainEntityOfPage" href={`${SITE_URL}/presse`} />

          {/* Breadcrumb navigation */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: "2rem" }}>
            <ol
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                listStyle: "none",
                padding: 0,
                margin: 0,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.75rem",
                color: C.stone,
              }}
            >
              <li>
                <a href="/" style={{ color: C.stone, textDecoration: "none" }}>
                  Startseite
                </a>
              </li>
              <li aria-hidden="true" style={{ color: C.stoneLight }}>›</li>
              <li aria-current="page" style={{ color: C.gold, fontWeight: 500 }}>
                Presse
              </li>
            </ol>
          </nav>

          {/* Intro paragraph */}
          <div
            style={{
              marginBottom: "3rem",
              paddingBottom: "3rem",
              borderBottom: `1px solid ${C.cream}`,
            }}
          >
            <p
              itemProp="description"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                fontSize: "1.25rem",
                color: C.stone,
                lineHeight: 1.7,
              }}
            >
              Ein Interview aus dem Kirchheimerleben Magazin — Leonie Vogt spricht über ihren ungewöhnlichen Weg, ihre Werte und warum Abschied nehmen mehr ist als ein letzter Dienst.
            </p>
          </div>

          {/* Two-column layout: Q&A left, images right */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "3rem",
            }}
            className="lg:grid-cols-3"
          >
            {/* Left: Q&A */}
            <section aria-label="Interview-Fragen und Antworten" className="lg:col-span-2">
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
                question="Wie individuell ist eine Trauerfeier bei VOGT Bestattungen?"
                answer="So individuell wie jeder von uns, ob als Verstorbene oder Hinterbliebene. Ich erinnere mich gerne an einen Abschied, als wir die Urne des Verstorbenen mit seiner alten Kreidler bis an sein Grab geschoben haben. Oder an das Portrait eines Verstorbenen am Grab, wie er den Stinkefinger zeigend in die Kamera lächelt. Abschied bedeutet, keine Rücksicht darauf zu nehmen, was andere von einem denken."
              />
              <QA
                question="Sie haben auch eine Erinnerungsbox entwickelt ..."
                answer="Ich biete eine personalisierte, mit Moos ausgelegte Kondolenzbox an, die später als Erinnerungsbox dient. Da wir immer eine Stunde vorher da sind, um die Gäste zu empfangen, weisen wir darauf hin, dass wir die Kondolenzkarten hier sammeln. Meine Idee ist übrigens so gut, dass sie schon von manchen Kolleg/innen geklaut wurde ;-)"
              />
              <QA
                question="Welche Rolle spielt Nachhaltigkeit bei VOGT Bestattungen?"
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
            </section>

            {/* Right: Images & sidebar */}
            <aside aria-label="Bilder und Quellenangabe" className="lg:col-span-1" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              {/* Product images */}
              <figure
                style={{
                  borderRadius: "0.75rem",
                  overflow: "hidden",
                  border: `1px solid ${C.cream}`,
                  boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                  margin: 0,
                }}
              >
                <img
                  src={ASSETS.kirchheimProducts}
                  alt="Personalisierte Kondolenz- und Erinnerungsboxen von VOGT Bestattungen – mit Moos ausgelegte Holzboxen für individuelle Abschiede in Kirchheim unter Teck"
                  style={{ width: "100%", height: "auto", display: "block" }}
                  loading="lazy"
                  width={600}
                  height={400}
                  itemProp="image"
                />
                <figcaption style={{ padding: "1rem", background: C.cream }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: C.gold, marginBottom: "0.25rem" }}>
                    Erinnerungsboxen
                  </p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: C.stone, lineHeight: 1.6 }}>
                    Personalisierte, mit Moos ausgelegte Kondolenzboxen — ein Unikat für jeden Abschied.
                  </p>
                </figcaption>
              </figure>

              {/* Leonie portrait */}
              <figure
                style={{
                  borderRadius: "0.75rem",
                  overflow: "hidden",
                  border: `1px solid ${C.cream}`,
                  boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                  margin: 0,
                }}
              >
                <img
                  src={ASSETS.leoniePortrait2}
                  alt="Leonie Vogt, Bestatterin und Inhaberin von VOGT Bestattungen in Dettingen unter Teck – zertifizierte Trauerbegleiterin für die Region Kirchheim/Teck"
                  style={{ width: "100%", height: "auto", display: "block" }}
                  loading="lazy"
                  width={600}
                  height={750}
                  itemProp="image"
                />
                <figcaption style={{ padding: "1rem", background: C.cream }}>
                  <p
                    style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: C.gold, marginBottom: "0.25rem" }}
                    itemProp="author"
                  >
                    Leonie Vogt
                  </p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: C.stone }}>
                    Gründerin & Inhaberin · Vogt Bestattungen
                  </p>
                </figcaption>
              </figure>

              {/* Source info box */}
              <aside
                aria-label="Quellenangabe: Kirchheimerleben Magazin"
                style={{
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  background: C.navy,
                  border: "1px solid rgba(221,170,42,0.2)",
                }}
              >
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: C.gold, marginBottom: "0.75rem" }}>
                  Erschienen in
                </p>
                <p
                  itemProp="publisher"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.125rem", color: C.white, marginBottom: "0.25rem" }}
                >
                  Kirchheimerleben Magazin
                </p>
                <time
                  dateTime="2024"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "1rem" }}
                >
                  Ausgabe 2024 · Seite 36
                </time>
                <div style={{ height: "1px", background: "rgba(221,170,42,0.2)", marginBottom: "1rem" }} />
                <address style={{ fontStyle: "normal" }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(255,255,255,0.7)", marginBottom: "0.25rem" }}>
                    Vogt Bestattungen
                  </p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", marginBottom: "0.25rem" }}>
                    {COMPANY.address}
                  </p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", marginBottom: "0.5rem" }}>
                    {COMPANY.postcode} {COMPANY.city}
                  </p>
                  <a
                    href={`tel:${COMPANY.phoneTel}`}
                    style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.75rem", color: C.gold }}
                    aria-label={`Vogt Bestattungen anrufen: ${COMPANY.phone}`}
                  >
                    {COMPANY.phone}
                  </a>
                </address>
              </aside>
            </aside>
          </div>

          {/* -- MOPED PHOTO --------------------------------------------------- */}
          <figure
            style={{
              marginTop: "4rem",
              borderRadius: "0.75rem",
              overflow: "hidden",
              boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
              position: "relative",
              margin: "4rem 0 0",
            }}
          >
            <img
              src={ASSETS.kirchheimMoped}
              alt="Besondere Trauerfeier: Urne des Verstorbenen wird auf einer alten Kreidler-Moped zum Grab begleitet – ein Beispiel für individuelle Bestattungen von VOGT Bestattungen in Kirchheim unter Teck"
              style={{ width: "100%", height: "auto", maxHeight: "480px", objectFit: "cover", objectPosition: "center 40%", display: "block" }}
              loading="lazy"
              width={1200}
              height={480}
            />
            <figcaption
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "1.5rem",
                background: "linear-gradient(to top, rgba(13,27,42,0.9) 0%, transparent 100%)",
              }}
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "1rem",
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                „Wir haben die Urne des Verstorbenen mit seiner alten Kreidler bis an sein Grab geschoben."
              </p>
            </figcaption>
          </figure>

          {/* -- ORIGINAL ARTICLE PREVIEW -------------------------------------- */}
          <section aria-label="Original-Artikel aus dem Kirchheimerleben Magazin" style={{ marginTop: "4rem" }}>
            {/* Section header */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
              <div aria-hidden="true" style={{ height: "1px", flex: 1, background: `linear-gradient(to right, ${C.gold}, transparent)` }} />
              <h2
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: C.gold,
                  whiteSpace: "nowrap",
                }}
              >
                Original Artikel
              </h2>
              <div aria-hidden="true" style={{ height: "1px", flex: 1, background: `linear-gradient(to left, ${C.gold}, transparent)` }} />
            </div>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                fontSize: "0.875rem",
                color: C.stone,
                textAlign: "center",
                marginBottom: "1.5rem",
              }}
            >
              Kirchheimerleben Magazin · Ausgabe 2024 · Seite 36
            </p>

            {/* Article image preview — replaces unreliable PDF iframe */}
            <figure style={{ margin: 0 }}>
              <img
                src={ASSETS.kirchheimFull}
                alt="Vollständiger Artikel-Scan: Leonie Vogt – Ihre Bestatterin mit Herz, erschienen im Kirchheimerleben Magazin Ausgabe 2024, Seite 36 – Interview über VOGT Bestattungen in Kirchheim unter Teck"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: "0.75rem",
                  border: `1px solid ${C.cream}`,
                  boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
                }}
                loading="lazy"
                width={1200}
                height={1600}
                itemProp="image"
              />
              <figcaption
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 300,
                  fontSize: "0.75rem",
                  color: C.stone,
                  textAlign: "center",
                  marginTop: "0.75rem",
                }}
              >
                Kirchheimerleben Magazin, Ausgabe 2024, Seite 36 — Interview mit Leonie Vogt, Bestatterin und Inhaberin von VOGT Bestattungen
              </figcaption>
            </figure>

            {/* Download button */}
            <div style={{ display: "flex", justifyContent: "center", marginTop: "1.5rem" }}>
              <a
                href={ASSETS.kirchheimPdf}
                target="_blank"
                rel="noopener noreferrer"
                download
                aria-label="Kirchheimerleben Magazin Artikel als PDF herunterladen – Interview mit Leonie Vogt, VOGT Bestattungen"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.75rem 2rem",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: C.gold,
                  border: "1px solid rgba(221,170,42,0.4)",
                  borderRadius: "2px",
                  textDecoration: "none",
                  transition: "background 0.2s, border-color 0.2s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "rgba(221,170,42,0.08)";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(221,170,42,0.7)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(221,170,42,0.4)";
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                PDF herunterladen
              </a>
            </div>
          </section>

          {/* ═══════════════════════════════════════════════════════════════════
              WEITERE PRESSEARTIKEL
          ═══════════════════════════════════════════════════════════════════ */}
          <section aria-label="Weitere Presseartikel" style={{ marginTop: "5rem" }}>
            {/* Section header */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
              <div aria-hidden="true" style={{ height: "1px", flex: 1, background: `linear-gradient(to right, ${C.gold}, transparent)` }} />
              <h2
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: C.gold,
                  whiteSpace: "nowrap",
                }}
              >
                Weitere Presseartikel
              </h2>
              <div aria-hidden="true" style={{ height: "1px", flex: 1, background: `linear-gradient(to left, ${C.gold}, transparent)` }} />
            </div>

            {/* -- Article 1: Trott-war / Aus der Tabuzone -- */}
            <PressArticle
              title="Aus der Tabuzone in die Sichtbarkeit"
              source="Trott-war Magazin"
              date="2026"
              description="Ein ausführliches Portrait über Leonie Vogt und ihren Weg als selbstständige Bestatterin. Das Trott-war Magazin begleitet sie bei ihrer täglichen Arbeit und spricht über individuelle Bestattungsformen, kreative Trauerfeiern, den Herzlicht-Treff und warum es ihr wichtig ist, Tod und Trauer aus der gesellschaftlichen Tabuzone zu holen."
              pdfUrl="/manus-storage/Trott-warVogt_260310_203735_29428cef.pdf"
            />

            {/* -- Article 2: Meet the Artist -- */}
            <PressArticle
              title="Meet the Artist – Finissage mit Leonie Vogt"
              source="Ortsbücherei Dettingen"
              date="September 2023"
              description="Neben ihrer Arbeit als Bestatterin ist Leonie Vogt auch leidenschaftliche Künstlerin. Unter dem Pseudonym ‚complice_artledoux' verarbeitet sie ihre Emotionen auf Leinwand. Die Ortsbücherei Dettingen widmete ihr eine eigene Ausstellung mit Finissage – ein Einblick in die kreative Seite einer Frau, die Gefühle in Farben übersetzt."
              pdfUrl="/manus-storage/Pressetext_MeettheArtist_ae0d5c70.pdf"
            />

            {/* -- Article 3: Gemeindebrief Konfirmanden -- */}
            <PressArticle
              title="Konfirmanden entdecken den Friedhof"
              source="Gemeindebrief Winter 2023"
              date="Winter 2023"
              description="Im Rahmen der Konfi-Mittwoche besuchten Konfirmanden gemeinsam mit Leonie Vogt den örtlichen Friedhof. Dabei lernten die Jugendlichen auf einfühlsame Weise, was nach dem Tod passiert, welche Bestattungsformen es gibt und warum der offene Umgang mit dem Thema Sterben wichtig ist."
              pdfUrl="/manus-storage/Gdebrief_Winter2023_Web_c14dd328.pdf"
            />

            {/* -- Article 4: Hospiz FSJ -- */}
            <PressArticle
              title="Keine Berührungsängste mit dem Tod"
              source="Bietigheimer Zeitung"
              date="ca. 2010"
              description="Schon mit 17 Jahren wusste Leonie Vogt (damals Schubert), dass sie Bestatterin werden möchte. Während ihres Freiwilligen Sozialen Jahres im Hospiz Bietigheim-Bissingen begleitete sie Sterbende, zündete für jeden Verstorbenen eine Kerze an und nahm an Trauerfeiern teil – der Grundstein für ihre heutige Berufung."
              pdfUrl="/manus-storage/HospizZeitungsartikel_e48e0f8d.pdf"
            />
          </section>
        </article>
      </main>
    </Layout>
  );
}
