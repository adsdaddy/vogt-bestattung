import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import SEO from "../../components/SEO";

export default function LeistungenTrauerbegleitung() {
  return (
    <Layout>
      <SEO
        title="Trauerbegleitung | VOGT Bestattungen"
        description="Einfühlsame Trauerbegleitung für Erwachsene und Kinder – Halt und Orientierung in schweren Zeiten."
        canonical="/leistungen/trauerbegleitung"
      />

      {/* HERO */}
      <section
        className="relative py-24 px-6 md:px-10"
        style={{
          background: `linear-gradient(to right, ${C.stone}40%, ${C.navy}60%)`,
          minHeight: "400px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "3rem", fontWeight: 700, color: C.navy, marginBottom: "1rem" }}>
                Trauerbegleitung
              </h1>
            </div>
            <div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
                Halt & Orientierung in schweren Zeiten
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.white }}>
        <div className="max-w-3xl mx-auto">
          <p style={{ fontSize: "1.1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8, borderLeft: `4px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
            Der Tod eines geliebten Menschen löst meistens einen emotionalen Tiefschlag aus und lässt einen schnell ins Bodenlose stürzen. Ich bin mir dieser persönlichen Notlage bewusst und stehe Ihnen hier gerne mit meiner eigenen Erfahrung bei.
          </p>

          <p style={{ fontSize: "1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8 }}>
            Als Ihre Bestatterin mit Herz bin ich in dieser schwierigen Zeit für Sie da. Mit Empathie und Offenheit nehme ich mich Ihrer besonderen Situation an. Ich helfe Ihnen einfühlsam, sich dem Unausweichlichen zu stellen und wieder Halt zu finden – einzeln oder in kraftgebenden Gruppen.
          </p>

          <div style={{ height: "3px", width: "80px", background: C.gold, margin: "2rem 0" }} />

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1rem" }}>
            Zertifizierte Trauerbegleitung für Kinder
          </h2>
          <p style={{ fontSize: "1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8 }}>
            Es ist kein Geheimnis: Kinder trauern anders. Doch haben Erwachsene allzu oft das Sensorium verloren, kindgerecht und angepasst an kindliche Vorstellungswelten vom Sterben auf betroffene Kinder zuzugehen.
          </p>

          <p style={{ fontSize: "1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8 }}>
            Was erzähle ich meinem Kind? Was sage ich vor und was nach einem Sterbefall? Gibt es Dinge, die ich vermeiden sollte? Wissen und Erfahrung schützen und helfen. Diese bringe ich in meine Arbeit für Sie und Ihre Familie ein. Mit altersgemäßer Zuwendung und sachbezogenen Materialien wie Kinderbüchern und Malvorlagen lassen sich viele Fragen selbstverständlich beantworten und der Tod wird natürlich begreifbar.
          </p>

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1rem" }}>
            Der HERZLICHT Treff
          </h2>
          <p style={{ fontSize: "1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8 }}>
            Der HERZLICHT Treff ist für alle Menschen da. Um Ihnen Trost & Halt zu geben, aber auch für Menschen, die neue Erfahrungen sammeln oder Trauernde empathisch begleiten und aufrichtig unterstützen wollen.
          </p>

          <div style={{ background: C.warmWhite, borderLeft: `6px solid ${C.gold}`, padding: "2rem", marginBottom: "2rem" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", color: C.navy, marginTop: 0 }}>
              Was erwartet Sie beim HERZLICHT Treff?
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                "Vorstellungsrunde",
                "Sitzen im Kreis",
                "Niemand muss etwas sagen",
                "Verschiedene Altersklassen & Geschlechter willkommen",
              ].map((item, idx) => (
                <li key={idx} style={{ paddingLeft: "2rem", marginBottom: "0.75rem", position: "relative", color: C.stone }}>
                  <span style={{ position: "absolute", left: 0, top: 0, color: C.gold, fontWeight: "bold" }}>•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1rem" }}>
            Unsere Leistungen
          </h2>

          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Einfühlsame Einzelbegleitung für Erwachsene",
              "Spezialisierte Trauerbegleitung für Kinder",
              "Regelmäßige Gruppentreffpunkte (HERZLICHT Treff)",
              "Professionelle Unterstützung bei der Trauerbewältigung",
              "Verbindung zu weiteren Ressourcen und Hilfsangeboten",
            ].map((item, idx) => (
              <li key={idx} style={{ paddingLeft: "2.5rem", marginBottom: "1rem", position: "relative", color: C.stone, lineHeight: 1.8 }}>
                <span style={{ position: "absolute", left: 0, top: 0, color: C.gold, fontWeight: "bold" }}>♥</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-2xl mx-auto text-center">
          <p style={{ color: C.gold, fontSize: "0.875rem", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, marginBottom: "1rem" }}>
            Kontakt
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: C.white, marginBottom: "1rem" }}>
            Wir sind für Sie da
          </h2>
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.8)", marginBottom: "2rem" }}>
            Schreiben Sie uns eine Nachricht für ein persönliches Gespräch.
          </p>
          <Link href="/kontakt">
            <button
              className="px-8 py-3 rounded-full font-semibold text-sm tracking-wider transition-all hover:shadow-lg"
              style={{
                background: C.gold,
                color: C.navy,
                textTransform: "uppercase",
                cursor: "pointer",
                border: "none",
              }}
            >
              Kontakt aufnehmen
            </button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
