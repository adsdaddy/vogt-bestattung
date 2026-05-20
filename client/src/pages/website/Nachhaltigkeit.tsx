/**
 * VOGT Bestattungen – Nachhaltigkeit
 * Click-A-Tree partnership, sustainability commitment
 * Design: Editorial Luxury, Cormorant Garamond + DM Sans
 * Palette: Warm White + Navy + Gold + Forest Green
 */
import { useEffect, useRef } from "react";
import { Sprout, Globe, HeartHandshake } from "lucide-react";
import { Link } from "wouter";
import Layout from "../../components/Layout";
import { ASSETS } from "../../../../shared/company";
import { LazyImg } from "../../components/LazyImg";
import SEO, { breadcrumbSchema } from "../../components/SEO";
import CtaSection from "../../components/CtaSection";

/* -- Reveal hook ----------------------------------------------------------- */
function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.cssText = `opacity:0;transform:translateY(32px);transition:opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms,transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms`;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
        obs.disconnect();
      }
    }, { threshold: 0.06 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

export default function Nachhaltigkeit() {
  const heroRef = useReveal(0);
  const imgRef = useReveal(100);
  const textRef = useReveal(0);
  const statsRef = useReveal(150);
  const img2Ref = useReveal(0);
  const ctaRef = useReveal(0);

  return (
    <Layout>
      <SEO
        title="Nachhaltigkeit – VOGT Bestattungen"
        description="VOGT Bestattungen setzt auf Nachhaltigkeit: Mit Click-A-Tree pflanzen wir für jede Bestattung Bäume und kompensieren CO₂. Umweltbewusste Bestattung in Dettingen unter Teck."
        canonical="/nachhaltigkeit"
        jsonLd={[
          breadcrumbSchema([
            { name: "Startseite", url: "/" },
            { name: "Nachhaltigkeit", url: "/nachhaltigkeit" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Nachhaltigkeit – VOGT Bestattungen",
            "description": "VOGT Bestattungen setzt auf Nachhaltigkeit: Mit Click-A-Tree pflanzen wir für jede Bestattung Bäume und kompensieren CO₂. Umweltbewusste Bestattung in Dettingen unter Teck.",
            "url": "https://www.vogtbestattung.de/nachhaltigkeit",
            "isPartOf": {
              "@type": "WebSite",
              "name": "VOGT Bestattungen",
              "url": "https://www.vogtbestattung.de",
            },
            "about": {
              "@type": "Thing",
              "name": "Nachhaltige Bestattung",
              "description": "Umweltbewusste Bestattungsdienstleistungen mit CO₂-Kompensation durch Baumpflanzung via Click-A-Tree",
            },
            "publisher": {
              "@type": "FuneralHome",
              "name": "VOGT Bestattungen",
              "url": "https://www.vogtbestattung.de",
            },
          },
        ]}
      />

      {/* -- Hero ----------------------------------------------------------- */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(30vh, 40vh, 47vh)",
          backgroundImage: `url(${ASSETS.nachhaltigkeitGroup})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,27,42,0.88) 0%, rgba(13,27,42,0.60) 100%)" }} />
        <div style={{ position: "relative", zIndex: 10, maxWidth: "56rem", margin: "0 auto", padding: "clamp(3rem, 6rem, 6rem) 1.5rem clamp(2rem, 5rem, 5rem)", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "clamp(0.6rem, 0.6875rem, 0.75rem)", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1rem" }}>
            Unser Engagement
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: "#FFFFFF", lineHeight: 1.1, marginBottom: "1.25rem" }}>
            Bestattung mit Verantwortung für die Natur
          </h1>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 1.5rem)", color: "rgba(221,170,42,0.9)", fontStyle: "italic", lineHeight: 1.4 }}>
            Abschied und Verantwortung für unsere Erde.
          </p>
        </div>
      </section>

      {/* -- Group photo ---------------------------------------------------- */}
      <section style={{ background: "#FAF8F5" }}>
        <div ref={imgRef}>
          <LazyImg
            src={ASSETS.nachhaltigkeitGroup}
            alt="VOGT Bestattungen – Engagement für Nachhaltigkeit"
            style={{ width: "100%", maxHeight: "520px", objectFit: "cover", display: "block" }}
           />
        </div>
      </section>

      {/* -- Click-A-Tree --------------------------------------------------- */}
      <section style={{ background: "#FAF8F5", padding: "clamp(3rem, 8vw, 6rem) 0" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "3rem", alignItems: "center" }}>
            {/* Text */}
            <div ref={textRef}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5A7A4A", marginBottom: "1rem" }}>
                Unser Partner
              </p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#0D1B2A", lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: "1.5rem" }}>
                Gemeinsam mit Click-A-Tree
              </h2>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", lineHeight: 1.8, color: "#2C2C2C" }}>
                <p style={{ marginBottom: "1rem" }}>
                  Wir sind der Überzeugung, dass eine bewusste Verbindung von Abschied und positivem Neubeginn Zukunft gestaltet und ihr eine sinnstiftende Wendung geben kann. Deshalb geben wir in Kooperation mit der weltweit operierenden Organisation <strong style={{ fontWeight: 600 }}>Click-A-Tree</strong> unseren Trauernden die Möglichkeit, im Namen des Verstorbenen Baumpflanzungen in <strong style={{ fontWeight: 600 }}>Ghana</strong> zu unterstützen.
                </p>
                <p style={{ marginBottom: "1rem" }}>
                  Sprechen Sie uns einfach auf die Baumpflanzung an, ob einzelner Baum oder ein ganzer <strong style={{ fontWeight: 600 }}>Hain</strong>. Schon ein geringer Einsatz schafft großen Ertrag. Sie erhalten als Zeichen für Ihr Engagement ein <strong style={{ fontWeight: 600 }}>Zertifikat auf den Namen des Verstorbenen</strong>, auf dem die Pflanzung vermerkt ist.
                </p>
                <p style={{ marginBottom: "1rem" }}>
                  Sie unterstützen damit aktiv Klimaschutz und bedrohte <strong style={{ fontWeight: 600 }}>Tierarten</strong> und schaffen Arbeitsplätze für lokale Kommunen.
                </p>
                <p>
                  Noch ist unser Engagement jung – aber mit Ihrer Hilfe und im Gedenken an Ihre liebgewonnenen Menschen wird hier bald ein großer Wald stehen.
                </p>
              </div>
              <div style={{ marginTop: "2rem" }}>
                <LazyImg
                  src={ASSETS.clickatreeLogoSmall}
                  alt="Click-A-Tree – zertifizierter Aufforstungspartner"
                  style={{ height: "60px", objectFit: "contain" }}
                 />
              </div>
            </div>

            {/* Stats card */}
            <div ref={statsRef}>
              <div style={{ background: "linear-gradient(135deg, #0D1B2A 0%, #1a2f45 100%)", borderRadius: "1.5rem", padding: "2.5rem" }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#DDAA2A", marginBottom: "1.5rem" }}>
                  Unser Beitrag bisher
                </p>
                {[
                  { value: "10", unit: "Bäume", label: "gepflanzt durch unsere Partnerschaft" },
                  { value: "4,80 t", unit: "CO₂", label: "kompensiert durch Aufforstung" },
                  { value: "100 %", unit: "", label: "zertifizierte Aufforstungsprojekte" },
                ].map((stat, i) => (
                  <div key={i} style={{ borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none", paddingBottom: i < 2 ? "1.25rem" : "0", marginBottom: i < 2 ? "1.25rem" : "0" }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", marginBottom: "0.25rem" }}>
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "#DDAA2A", lineHeight: 1 }}>
                        {stat.value}
                      </span>
                      {stat.unit && (
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "1rem", color: "#DDAA2A" }}>
                          {stat.unit}
                        </span>
                      )}
                    </div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- 3-Bilder ------------------------------------------------------- */}
      <section style={{ background: "#F0EBE3", padding: "clamp(3rem, 8vw, 5rem) 0" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div ref={img2Ref}>
            <LazyImg
              src={ASSETS.nachhaltigkeit3Bilder}
              alt="Nachhaltigkeit bei VOGT Bestattungen – Natur, Aufforstung, Verantwortung"
              style={{ width: "100%", borderRadius: "1rem", objectFit: "cover", display: "block" }}
             />
          </div>
        </div>
      </section>

      {/* -- Why it matters ------------------------------------------------- */}
      <section style={{ background: "#FAF8F5", padding: "clamp(3rem, 8vw, 6rem) 0" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem" }}>
            {[
              {
                Icon: Sprout,
                title: "Neues Leben",
                text: "Jeder Baum, den wir pflanzen, ist ein Symbol für den Kreislauf des Lebens – ein neuer Anfang aus jedem Abschied.",
              },
              {
                Icon: Globe,
                title: "Globale Wirkung",
                text: "Durch Click-A-Tree entstehen Wälder in Regionen, wo Aufforstung am dringendsten gebraucht wird.",
              },
              {
                Icon: HeartHandshake,
                title: "Bewusste Entscheidung",
                text: "Nachhaltigkeit ist für uns kein Trend, sondern eine Haltung – gegenüber der Natur und gegenüber den Menschen, die wir begleiten.",
              },
            ].map((item, i) => (
              <div key={i} style={{ textAlign: "center", padding: "1.5rem" }}>
                <div style={{ marginBottom: "1rem" }}><item.Icon size={28} style={{ color: "#DDAA2A" }} /></div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.5rem", color: "#0D1B2A", marginBottom: "0.75rem" }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "#4A4A4A", lineHeight: 1.7 }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verwandte Seiten */}
      <section style={{ padding: "3rem 1.5rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: "#6b7280", marginBottom: "1rem" }}>
            Weitere Informationen:
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            <Link href="/bestattungsarten/baumbestattung"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: "#ddaa2a", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Baumbestattung</span></Link>
            <Link href="/bestattungsarten/oase-der-ewigkeit"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: "#ddaa2a", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Oase der Ewigkeit</span></Link>
            <Link href="/bestattungsarten"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: "#ddaa2a", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Alle Bestattungsarten</span></Link>
            <Link href="/ueber-mich"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: "#ddaa2a", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Über uns</span></Link>
          </div>
        </div>
      </section>

      {/* -- CTA ------------------------------------------------------------ */}
      <CtaSection />
    </Layout>
  );
}
