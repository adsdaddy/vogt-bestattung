/*
 * VOGT Bestattungen - Informationen
 * 100% Text aus HTML-Template ubernommen
 * SEO: Interne Verlinkung zu Bestattungsarten-Unterseiten und Leistungen
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO from "../../components/SEO";
import CtaSection from "../../components/CtaSection";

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

export default function Informationen() {
  const r1 = useReveal(0);
  const r2 = useReveal(100);
  const r3 = useReveal(200);

  return (
    <Layout>
      <SEO
        title="Informationen & Bestattungsarten | VOGT Bestattungen"
        description="Wissenswertes rund um den Abschied. Umfassende Informationen zu Bestattungsarten, Formalitäten und Trauerbegleitung."
        canonical="/informationen"
      />

      {/* HERO */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(30vh, 40vh, 47vh)",
          backgroundImage: `url(${ASSETS.imgLightForest})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,27,42,0.88) 0%, rgba(13,27,42,0.60) 100%)" }} />
        <div ref={r1} style={{ position: "relative", zIndex: 10, maxWidth: "56rem", margin: "0 auto", padding: "clamp(3rem, 6rem, 6rem) 1.5rem clamp(2rem, 5rem, 5rem)", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "clamp(0.6rem, 0.6875rem, 0.75rem)", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1rem" }}>
            Vogt Bestattungen
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: C.white, lineHeight: 1.1, marginBottom: "1.25rem" }}>
            Informationen
          </h1>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 1.5rem)", color: "rgba(221,170,42,0.9)", fontStyle: "italic", lineHeight: 1.4 }}>
            Wissenswertes rund um den Abschied
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section style={{ padding: "4rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <div ref={r2}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.75rem", color: C.navy, marginBottom: "1.5rem", borderBottom: `2px solid ${C.gold}`, paddingBottom: "1rem" }}>
              Unsere Expertise für Ihren Frieden
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, marginBottom: "1.5rem" }}>
              Das Bestattungshaus Vogt steht Ihnen mit Erfahrung und tiefem fachlichem Wissen zur Seite. Wir verstehen uns als Ihr verlässlicher Anker, der alle organisatorischen Lasten übernimmt, damit Sie Raum für Ihre Trauer haben. Von der <Link href="/leistungen/ueberfuehrung"><span style={{ color: C.gold, textDecoration: "underline", textUnderlineOffset: "3px", cursor: "pointer" }}>Überführung</span></Link> bis zur finalen Beisetzung kümmern wir uns diskret und seriös um jedes Detail – ganz nach Ihren Wünschen, ohne Ihnen etwas aufzudrängen.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, marginBottom: "0" }}>
              Erfahren Sie mehr über unsere <Link href="/leistungen"><span style={{ color: C.gold, textDecoration: "underline", textUnderlineOffset: "3px", cursor: "pointer" }}>Leistungen im Überblick</span></Link> oder lesen Sie, was Sie <Link href="/im-trauerfall"><span style={{ color: C.gold, textDecoration: "underline", textUnderlineOffset: "3px", cursor: "pointer" }}>im Trauerfall</span></Link> als erstes tun sollten.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "4rem 1.5rem", background: C.white }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <div ref={r3}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.75rem", color: C.navy, marginBottom: "1rem", borderBottom: `2px solid ${C.gold}`, paddingBottom: "1rem" }}>
              Umfassende Unterstützung
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, marginBottom: "2rem" }}>
              Wir koordinieren alle notwendigen Schritte für eine würdevolle Verabschiedung:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem", marginBottom: "3rem" }}>
              {[
                {
                  title: "Behörden & Formalitäten",
                  items: [
                    "Abmeldungen (Standesamt, Krankenkasse, Versicherungen)",
                    "Besorgung der Sterbeurkunden",
                    "Unterstützung bei allen Dokumenten",
                  ],
                },
                {
                  title: "Versorgung des Verstorbenen",
                  items: [
                    "Abholung am Sterbeort",
                    "Hygienische Grundversorgung",
                    "Liebevolles Einkleiden",
                    "Einbetten in den gewünschten Sarg",
                  ],
                },
                {
                  title: "Organisation der Bestattung",
                  items: [
                    "Nationale & internationale Überführungen",
                    "Beratung bei Grabwahl & Steinmetzarbeiten",
                    "Terminkoordination mit Friedhof, Kirche & Rednern",
                    "Auswahl von Särgen, Urnen & Floristik",
                    "Unterstützung bei Auswahl der Floristik",
                    "Trauerdruck (Karten)",
                    "Anzeigenschaltung Zeitung",
                    "Foto für Trauerfeier",
                  ],
                },
                {
                  title: "Die Trauerfeier",
                  items: [
                    "Individuelle musikalische Gestaltung",
                    "Persönliche Begleitung",
                    "Verfassen & Halten persönlicher Reden",
                    "Kondolenzbücher",
                    "Abschiedsessen",
                  ],
                },
              ].map((service, i) => (
                <div
                  key={i}
                  style={{
                    background: C.white,
                    padding: "1.5rem",
                    border: `1px solid ${C.cream}`,
                    borderRadius: "0.5rem",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  }}
                >
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.125rem", color: C.navy, marginTop: 0, marginBottom: "1rem", borderBottom: `1px solid ${C.gold}`, paddingBottom: "0.5rem" }}>
                    {service.title}
                  </h3>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {service.items.map((item, j) => (
                      <li key={j} style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem", color: C.stone, lineHeight: 1.6, marginBottom: "0.5rem" }}>
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Internal links to related service pages */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
              <Link href="/leistungen/bestattung"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Bestattung</span></Link>
              <Link href="/leistungen/ueberfuehrung"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Überführung</span></Link>
              <Link href="/leistungen/trauerfeier"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Trauerfeier</span></Link>
              <Link href="/leistungen/trauerrede"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Trauerrede</span></Link>
              <Link href="/leistungen/vorsorge"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Vorsorge</span></Link>
              <Link href="/leistungen/trauerbegleitung"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Trauerbegleitung</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* BESTATTUNGSARTEN */}
      <section style={{ padding: "4rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.75rem", color: C.navy, marginBottom: "1rem", borderBottom: `2px solid ${C.gold}`, paddingBottom: "1rem" }}>
            Vielfalt der Bestattungsarten
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, marginBottom: "2rem" }}>
            Jeder Mensch ist einzigartig – das sollte sich auch in der Form der Bestattung widerspiegeln. Wir beraten Sie zu allen gesetzlichen Möglichkeiten im In- und Ausland. Einen vollständigen Überblick finden Sie auf unserer Seite <Link href="/bestattungsarten"><span style={{ color: C.gold, textDecoration: "underline", textUnderlineOffset: "3px", cursor: "pointer" }}>Alle Bestattungsarten</span></Link>.
          </p>

          {[
            {
              title: "Erdbestattung",
              text: "Die klassische Form: Die Beisetzung im Sarg direkt in der Erde. Diese traditionsreiche Bestattungsart ist oft tief in kulturellen oder religiösen Werten verwurzelt und symbolisiert die Rückkehr zur Natur. Die Ruhezeiten liegen je nach Friedhof meist zwischen 15 und 30 Jahren.",
              href: "/bestattungsarten/erdbestattung",
            },
            {
              title: "Feuerbestattung & Urnenbeisetzung",
              text: "Die Kremation bietet maximale Flexibilität. Zwischen dem Sterbetag und der Beisetzung liegen meist 10 bis 25 Tage – wertvolle Zeit, um den Abschied in Ruhe und ohne Zeitdruck vorzubereiten. Die Asche kann anschließend auf vielfältige Weise beigesetzt werden (Friedhof, Wald, See).",
              href: "/bestattungsarten/feuerbestattung",
            },
            {
              title: "Waldbestattung (FriedWald / RuheForst)",
              text: "Eine naturnahe Alternative zum klassischen Friedhof. Die Urne wird im Wurzelbereich eines Baumes beigesetzt. Die Natur übernimmt hier die Grabpflege. Eine kleine Namenstafel am Baum erinnert dezent an den Verstorbenen.",
              href: "/bestattungsarten/baumbestattung",
            },
            {
              title: "Besondere Formen: See, Luft & Weltraum",
              text: "Ob eine Zeremonie auf hoher See, das Verstreuen der Asche aus einem Heißluftballon oder Flugzeug, oder sogar der Weg in die Unendlichkeit des Alls – wir informieren Sie über die Voraussetzungen für diese außergewöhnlichen Abschiedswege.",
              href: "/bestattungsarten/seebestattung",
            },
            {
              title: "BaumFrieden & Naturbestattung",
              text: "Bei BaumFrieden wird die Asche in den Niederlanden einem Setzling beigegeben, den Sie später an einem Ort Ihrer Wahl einpflanzen können. Auch Naturbestattungen auf Schweizer Almwiesen oder in Bergbächen sind würdevolle Wege zurück in den Kreislauf des Lebens.",
              href: "/bestattungsarten/baumbestattung",
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                background: C.white,
                padding: "2rem",
                marginBottom: "1.5rem",
                borderRadius: "0.5rem",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              }}
            >
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.gold, marginTop: 0, marginBottom: "1rem" }}>
                {item.title}
              </h3>
              <div style={{ height: "2px", width: "40px", background: C.gold, marginBottom: "1rem" }} />
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, margin: 0, marginBottom: "0.75rem" }}>
                {item.text}
              </p>
              <Link href={item.href}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer" }}>
                  Mehr erfahren →
                </span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ERINNERUNGEN */}
      <section style={{ padding: "4rem 1.5rem", background: C.navy, color: C.white }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.75rem", color: C.gold, marginBottom: "1rem", borderBottom: `2px solid rgba(255,255,255,0.1)`, paddingBottom: "1rem" }}>
            Bleibende Erinnerungen schaffen
          </h2>

          <div style={{ height: "2px", width: "40px", background: C.gold, marginBottom: "2rem" }} />

          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.gold, marginTop: 0, marginBottom: "1rem" }}>
            Erinnerungsschmuck & Diamanten
          </h3>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.8, marginBottom: "1rem" }}>
            Lassen Sie einen Fingerabdruck in zeitlose Schmuckstücke einarbeiten oder aus Haaren einen zertifizierten Diamanten pressen. So tragen Sie Ihr geliebtes Familienmitglied immer ganz nah am Herzen.
          </p>
          <p style={{ marginBottom: "2rem" }}>
            <Link href="/bestattungsarten/diamantbestattung"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer" }}>Mehr zur Diamantbestattung →</span></Link>
          </p>

          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.gold, marginTop: "2rem", marginBottom: "1rem" }}>
            Digitales Gedenken (QR-Plakette)
          </h3>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.8, margin: 0 }}>
            Mit modernen QR-Plaketten am Grabstein können Besucher per Smartphone auf eine digitale Gedenkseite (Seelenspiegel) zugreifen. Dort hinterlegte Bilder oder Videos lassen die Erinnerung am Ort der Ruhe lebendig werden.
          </p>
        </div>
      </section>

      <CtaSection heading="Haben Sie weitere Fragen?" subtext="Wir beraten Sie gerne unverbindlich zu allen Sonderformen und Details." />

    </Layout>
  );
}
