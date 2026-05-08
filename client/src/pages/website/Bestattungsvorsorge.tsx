/**
 * VOGT Bestattungen – Bestattungsvorsorge
 * Design: Editorial luxury — Navy + Gold + Warmweiß
 * SEO: "Bestattungsvorsorge Kirchheim Teck", "Vorsorge Bestattung"
 * CRO: Trust via Treuhand partner, cost transparency, personal CTA
 * Fix: No .reveal CSS class — own useReveal hook with inline styles
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import { LazyImg } from "../../components/LazyImg";
import SEO, { breadcrumbSchema } from "../../components/SEO";
import TestimonialSlider from "../../components/TestimonialSlider";

// -- Reveal hook (inline styles, no CSS class dependency) ---------------------
function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = `opacity 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

// -- Data ---------------------------------------------------------------------
const vorteile = [
  {
    icon: "🛡️",
    title: "Finanzielle Sicherheit",
    desc: "Ihre Familie wird vor unerwarteten Kosten geschützt. Die Vorsorge deckt alle Bestattungsleistungen ab — von der Beisetzung bis zur Grabpflege.",
  },
  {
    icon: "📋",
    title: "Selbstbestimmt entscheiden",
    desc: "Sie legen heute fest, wie Ihre Bestattung aussehen soll — nach Ihren persönlichen Wünschen, ohne Kompromisse.",
  },
  {
    icon: "💛",
    title: "Entlastung für Angehörige",
    desc: "In einer emotional schweren Zeit müssen Ihre Liebsten keine schwierigen Entscheidungen unter Zeitdruck treffen.",
  },
  {
    icon: "🔒",
    title: "Treuhänderisch gesichert",
    desc: "Ihr Vorsorgekapital wird treuhänderisch verwaltet — sicher, zweckgebunden und unabhängig von der wirtschaftlichen Lage des Bestattungsunternehmens.",
  },
];

const leistungen = [
  "Bestattungsart und -form nach Ihren Wünschen",
  "Sarg oder Urne in gewünschter Ausführung",
  "Trauerfeier und Zeremonie",
  "Grabgestaltung und Grabpflege",
  "Überführung und Formalitäten",
  "Abräumen der Grabstätte",
];

const faqItems = [
  {
    q: "Was ist Bestattungsvorsorge?",
    a: "Bestattungsvorsorge bedeutet, dass Sie zu Lebzeiten Ihre eigene Bestattung planen und finanziell absichern. Sie legen fest, wie Ihre Bestattung aussehen soll, und hinterlegen das nötige Kapital treuhänderisch — damit Ihre Familie im Ernstfall weder Entscheidungen unter Zeitdruck treffen noch finanzielle Belastungen tragen muss.",
  },
  {
    q: "Wie wird mein Vorsorgekapital gesichert?",
    a: "Das Kapital wird treuhänderisch von der WÜRTTEMBERGISCHEN FRIEDHOFSGÄRTNER EG oder der Bestattungs Treuhand verwaltet. Es ist zweckgebunden und geschützt — selbst wenn das Bestattungsunternehmen in wirtschaftliche Schwierigkeiten geraten sollte.",
  },
  {
    q: "Was ist eine Sterbegeldversicherung?",
    a: "Eine Sterbegeldversicherung ist eine weitere Möglichkeit der Vorsorge. Sie zahlen monatliche Beiträge, und im Todesfall wird die vereinbarte Summe ausgezahlt — z. B. über die BVaG. So entlasten Sie Ihre Angehörigen von Bestattungskosten.",
  },
  {
    q: "Kann ich auch Grabgestaltung und -pflege einschließen?",
    a: "Ja. Im Rahmen der Vorsorge können alle Leistungen abgedeckt werden — von der Bestattung über die Grabgestaltung und -pflege bis hin zum späteren Abräumen der Grabstätte.",
  },
  {
    q: "Was kostet eine Bestattung ungefähr?",
    a: "Der genaue Preis hängt von vielen Faktoren ab: Bestattungsart, Friedhof, Sarg oder Urne, Trauerredner, Blumenschmuck und mehr. In einem persönlichen Beratungsgespräch erhalten Sie eine transparente Kostenübersicht — ganz nach Ihren Wünschen und Ihrem Budget.",
  },
  {
    q: "Kann ich meine Vorsorge jederzeit ändern?",
    a: "Ja. Ihre Vorsorge kann jederzeit angepasst werden — wenn sich Ihre Wünsche ändern oder neue Möglichkeiten entstehen. Sprechen Sie uns einfach an.",
  },
];

// -- Component -----------------------------------------------------------------
export default function Bestattungsvorsorge() {
  const rHero    = useReveal(0);
  const rWhy     = useReveal(0);
  const rCards   = [useReveal(0), useReveal(80), useReveal(160), useReveal(240)];
  const rLeft    = useReveal(0);
  const rRight   = useReveal(120);
  const rKosten  = useReveal(0);
  const rFaqHead = useReveal(0);
  const rCta     = useReveal(0);

  return (
    <Layout>
      <SEO
        title="Bestattungsvorsorge Kirchheim Teck | VOGT Bestattungen"
        description="Jetzt Bestattung vorsorgen: treuhänderisch gesichert, selbstbestimmt und entlastend für Ihre Familie. Persönliche Beratung durch Leonie Vogt in Dettingen unter Teck."
        canonical="/bestattungsvorsorge"
        jsonLd={[
          breadcrumbSchema([
            { name: "Startseite", url: "/" },
            { name: "Bestattungsvorsorge", url: "/bestattungsvorsorge" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqItems.map(item => ({
              "@type": "Question",
              "name": item.q,
              "acceptedAnswer": { "@type": "Answer", "text": item.a },
            })),
          },
        ]}
      />

      {/* -- HERO ----------------------------------------------------------- */}
      <section style={{ position: "relative", padding: "8rem 1.5rem", overflow: "hidden", background: C.navy, minHeight: "52vh" }}>
        <div
          style={{ position: "absolute", inset: 0, backgroundImage: `url(${ASSETS.imgFoggyForest})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.1 }}
          aria-hidden="true"
        />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${C.navy} 0%, rgba(13,27,42,0.82) 100%)` }} />
        <div ref={rHero} style={{ position: "relative", zIndex: 10, maxWidth: "56rem", margin: "0 auto" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1rem" }}>
            Bestattungsvorsorge
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(3rem, 7vw, 5.5rem)", letterSpacing: "-0.03em", lineHeight: 1.05, color: "#F5F5F7", marginBottom: "1.5rem" }}>
            Gut vorbereitet sein<br />
            <em style={{ color: "#DDAA2A", fontStyle: "italic" }}>schafft Sicherheit.</em>
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "1.0625rem", color: "rgba(245,245,247,0.65)", maxWidth: "38rem", marginBottom: "2.5rem", lineHeight: 1.75 }}>
            Treffen Sie heute Ihre Entscheidungen in Ruhe — damit Ihre Familie morgen entlastet ist.
            Wir begleiten Sie persönlich bei der Planung Ihrer Bestattungsvorsorge.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            <a
              href={`tel:${COMPANY.phoneTel}`}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#DDAA2A", color: "#0D1B2A", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", padding: "0.875rem 2rem", borderRadius: "9999px", textDecoration: "none" }}
            >
              Jetzt kostenlos beraten lassen
            </a>
            <Link href="/kontakt">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "transparent", color: "rgba(245,245,247,0.8)", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.9375rem", padding: "0.875rem 2rem", borderRadius: "9999px", border: "1px solid rgba(245,245,247,0.2)", cursor: "pointer" }}>
                Rückruf anfragen →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* -- WARUM VORSORGE ------------------------------------------------- */}
      <section style={{ padding: "6rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <div ref={rWhy} style={{ textAlign: "center", marginBottom: "4rem" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
              Warum Vorsorge?
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 4vw, 3rem)", color: C.navy, marginBottom: "1rem", lineHeight: 1.1 }}>
              Ein Geschenk an Ihre Familie
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, maxWidth: "38rem", margin: "0 auto", lineHeight: 1.8 }}>
              Leider denken die meisten Menschen nicht über den Tod und ihre eigene Bestattung nach.
              Wenn der Tag gekommen ist, stehen die Angehörigen nicht nur vor riesigen Entscheidungen,
              sondern auch vor großen Kosten. Eine gute Vorbereitung kann Ihre Familie stark entlasten.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" }}>
            {vorteile.map((v, i) => (
              <div
                key={v.title}
                ref={rCards[i]}
                style={{ background: C.white, borderRadius: "1.25rem", padding: "2rem", border: `1px solid ${C.cream}`, boxShadow: "0 2px 16px rgba(13,27,42,0.05)" }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{v.icon}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.125rem", color: C.navy, marginBottom: "0.625rem" }}>{v.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: C.stone, lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- TREUHAND PARTNER ----------------------------------------------- */}
      <section style={{ padding: "6rem 1.5rem", background: C.cream }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr", gap: "4rem" }} className="md:grid-cols-2">
          <div ref={rLeft}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
              Unser Treuhand-Partner
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, marginBottom: "1.5rem", lineHeight: 1.15 }}>
              Ihr Kapital ist sicher —<br />treuhänderisch verwaltet
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.9375rem", color: C.anthracite, lineHeight: 1.8, marginBottom: "1rem" }}>
              Im Bereich Bestattungsvorsorge haben wir uns mit der Baden-Württembergischen Treuhandstelle
              <strong> WÜRTTEMBERGISCHE FRIEDHOFSGÄRTNER EG</strong> zusammengeschlossen. Sie bietet die
              treuhänderische Verwaltung von anvertrauten Geldern für die persönliche Vorsorge und
              Sicherstellung der im Treuhandvertrag vereinbarten Leistungen.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, marginBottom: "1rem" }}>
              Es können alle Leistungen von der Bestattung über die Grabgestaltung und -pflege bis hin
              zum Abräumen der Grabstätte abgeschlossen werden. Auch die <strong>Bestattungs Treuhand</strong> steht
              als Partner für die treuhänderische Verwaltung von Bestattungsvorsorge zur Verfügung.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8 }}>
              Alternativ sind <strong>Sterbegeldversicherungen</strong>, wie sie beispielsweise die BVaG anbietet,
              eine wirksame Vorsorge. Sie nehmen Kostendruck in einer emotional herausfordernden Zeit
              und schaffen damit Entlastung für die Angehörigen.
            </p>
          </div>
          <div ref={rRight} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Partner logos */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.5rem" }}>Unsere Vorsorge-Partner</p>
              {[
                { src: ASSETS.wfgLogoSmall, alt: "Württembergische Friedhofsgärtner EG", href: "https://www.wfg-eg.de" },
                { src: ASSETS.bestattungsTreuhandLogoSmall, alt: "Bestattungs-Treuhand", href: "https://www.bestattungs-treuhand.de" },
                { src: ASSETS.bvagLogoSmall, alt: "BVaG – Einfach alles geregelt", href: "https://www.bvag.de" },
              ].map(({ src, alt, href }) => (
                <a key={alt} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "block", background: C.white, borderRadius: "0.875rem", padding: "1.25rem 1.75rem", border: `1px solid ${C.cream}`, boxShadow: "0 2px 8px rgba(13,27,42,0.04)", textDecoration: "none", transition: "box-shadow 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 8px 24px rgba(13,27,42,0.1)")}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 2px 8px rgba(13,27,42,0.04)")}
                >
                  <LazyImg src={src} alt={alt} style={{ maxHeight: "56px", maxWidth: "100%", objectFit: "contain", display: "block" }} />
                </a>
              ))}
            </div>
            <div style={{ borderRadius: "1.25rem", padding: "2rem", background: C.navy, boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1.25rem" }}>
                Was ist alles absicherbar?
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {leistungen.map((l, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                    <span style={{ marginTop: "0.1rem", flexShrink: 0, width: "1.25rem", height: "1.25rem", borderRadius: "9999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.6875rem", fontWeight: 700, background: "#DDAA2A", color: "#0D1B2A" }}>✓</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: "rgba(245,245,247,0.82)", lineHeight: 1.6 }}>{l}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(221,170,42,0.2)" }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(245,245,247,0.4)" }}>
                  Alle Leistungen werden in einem persönlichen Beratungsgespräch individuell festgelegt.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- KOSTEN --------------------------------------------------------- */}
      <section style={{ padding: "6rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "48rem", margin: "0 auto" }}>
          <div ref={rKosten} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
              Kosten & Transparenz
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, lineHeight: 1.15 }}>
              Was kostet eine Bestattung?
            </h2>
          </div>
          <div style={{ background: C.white, borderRadius: "1.25rem", padding: "2.5rem", border: `1px solid ${C.cream}`, boxShadow: "0 2px 16px rgba(13,27,42,0.05)" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.9375rem", color: C.anthracite, lineHeight: 1.8, marginBottom: "1rem" }}>
              Der endgültige Preis ist schwer im Voraus zu kalkulieren, da eine Bestattung über die
              Bestattungsart hinaus von vielen Faktoren abhängt — Friedhofsverwalter, Ärzte,
              Pfarrämter / Trauerredner, Musiker und weitere Kosten für Dekoration, Grab, Sarg,
              Überführung usw.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, marginBottom: "2rem" }}>
              In einem <strong>individuellen Beratungsgespräch</strong> erfahren Sie genau, welche Kosten
              in welcher Höhe für die gewünschten Ausführungen auf Sie zukommen. Wir helfen Ihnen dabei,
              die Bestattung ganz nach Wunsch und Budget zu gestalten — ohne versteckte Kosten.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a
                href={`tel:${COMPANY.phoneTel}`}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#DDAA2A", color: "#0D1B2A", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", padding: "0.875rem 2rem", borderRadius: "9999px", textDecoration: "none" }}
              >
                {COMPANY.phone}
              </a>
              <Link href="/kontakt">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "transparent", color: C.navy, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.9375rem", padding: "0.875rem 2rem", borderRadius: "9999px", border: `1px solid rgba(13,27,42,0.2)`, cursor: "pointer" }}>
                  Kostenloses Beratungsgespräch →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>      {/* -- ERINNERUNGS-GALERIE ---------------------------------- */}
      <section style={{ padding: "4rem 1.5rem", background: C.cream }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <p style={{ textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "2.5rem" }}>
            Individuelle Erinnerungsstücke
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
            {[
              { src: ASSETS.erinnerungsglas, alt: "Erinnerungsglas — individuelles Andenken von VOGT Bestattungen" },
              { src: ASSETS.urnenKreativ, alt: "Kreativ gestaltete Urne — individuelle Bestattungsvorsorge" },
              { src: ASSETS.pilzUrne, alt: "Pilzurne — ökologische Bestattungsmöglichkeit" },
              { src: ASSETS.trosttiger, alt: "Trosttiger — Trauerbegleitung für Kinder bei VOGT Bestattungen" },
              { src: ASSETS.treffTrauermutige, alt: "HERZLICHT-Treff — Trauergruppe für Mutige bei VOGT Bestattungen" },
              { src: ASSETS.erinnerungen, alt: "Erinnerungen — persönliche Gegenstände als Abschiedsbegleitung" },
            ].map(({ src, alt }, i) => (
              <div key={i} style={{ borderRadius: "0.875rem", overflow: "hidden", aspectRatio: "1", border: "1px solid rgba(221,170,42,0.15)" }}>
                <LazyImg
                  src={src}
                  alt={alt}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.5s ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* -- FAQ -------------------------------------------- */}
      <section style={{ padding: "6rem 1.5rem", background: C.cream }}>
        <div style={{ maxWidth: "48rem", margin: "0 auto" }}>
          <div ref={rFaqHead} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
              Häufige Fragen
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, lineHeight: 1.15 }}>
              Ihre Fragen zur Vorsorge
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {faqItems.map((item) => (
              <FaqCard key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* -- TESTIMONIALS --------------------------------------------------- */}
      <TestimonialSlider />

      {/* -- FINAL CTA ------------------------------------------------------ */}
      <section style={{ padding: "7rem 1.5rem", textAlign: "center", background: C.navy }}>
        <div ref={rCta} style={{ maxWidth: "36rem", margin: "0 auto" }}>
          <LazyImg
            src={ASSETS.leonieHQ}
            alt="Leonie Vogt"
            style={{ width: "4.5rem", height: "4.5rem", borderRadius: "9999px", objectFit: "cover", objectPosition: "top", border: "2px solid #DDAA2A", margin: "0 auto 1.5rem", display: "block" }}
          />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "#F5F5F7", marginBottom: "1rem", lineHeight: 1.15 }}>
            Sprechen Sie uns an.<br />
            <em style={{ color: "#DDAA2A", fontStyle: "italic" }}>Wir beraten Sie gerne persönlich.</em>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "rgba(245,245,247,0.58)", lineHeight: 1.75, marginBottom: "2.5rem" }}>
            Gerne stehen wir Ihnen bei allen Fragen zur Verfügung und helfen Ihnen bei der Planung.
            Rufen Sie uns an oder senden Sie uns eine Nachricht.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            <a
              href={`tel:${COMPANY.phoneTel}`}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#DDAA2A", color: "#0D1B2A", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", padding: "0.875rem 2rem", borderRadius: "9999px", textDecoration: "none" }}
            >
              {COMPANY.phone}
            </a>
            <Link href="/kontakt">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "transparent", color: "rgba(245,245,247,0.8)", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.9375rem", padding: "0.875rem 2rem", borderRadius: "9999px", border: "1px solid rgba(245,245,247,0.2)", cursor: "pointer" }}>
                Kontakt aufnehmen →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

// -- FAQ Card sub-component with own reveal ------------------------------------
function FaqCard({ q, a }: { q: string; a: string }) {
  const ref = useReveal(0);
  return (
    <div
      ref={ref}
      style={{ background: "#FFFFFF", borderRadius: "1rem", padding: "1.5rem", border: "1px solid #F0EBE3", boxShadow: "0 2px 8px rgba(13,27,42,0.04)" }}
    >
      <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.125rem", color: "#0D1B2A", marginBottom: "0.625rem", lineHeight: 1.35 }}>{q}</h3>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9rem", color: "#8A8580", lineHeight: 1.75 }}>{a}</p>
    </div>
  );
}
