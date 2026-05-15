import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import SEO from "../../components/SEO";

export default function LeistungenTrauerrede() {
  return (
    <Layout>
      <SEO
        title="Trauerrede | VOGT Bestattungen"
        description="Persönliche Worte, die das Leben würdigen und den Hinterbliebenen Trost spenden."
        canonical="/leistungen/trauerrede"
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
                Trauerrede
              </h1>
            </div>
            <div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
                Die Liebe zum geschriebenen Wort
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.white }}>
        <div className="max-w-3xl mx-auto">
          <p style={{ fontSize: "1.1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8, borderLeft: `4px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
            Eine Trauerrede ist mehr als nur Worte – sie ist ein Tribut an ein gelebtes Leben. Sie würdigt die Persönlichkeit, die Leidenschaft und die Liebe des Verstorbenen und hilft den Hinterbliebenen, sich ihrer gemeinsamen Erinnerungen bewusst zu werden.
          </p>

          <div style={{ height: "3px", width: "80px", background: C.gold, margin: "2rem 0" }} />

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1rem" }}>
            Persönliche Worte für einen würdevollen Abschied
          </h2>
          <p style={{ fontSize: "1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8 }}>
            Wir arbeiten eng mit Ihnen zusammen, um eine Trauerrede zu verfassen, die das Leben des Verstorbenen authentisch widerspiegelt. Jede Rede ist ein Unikat – geprägt von den Geschichten, Träumen und Leidenschaften des Menschen, den wir verabschieden.
          </p>

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1rem" }}>
            Unsere Leistungen
          </h2>

          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Einfühlsame Beratung und Gesprächsführung zur Erfassung der Persönlichkeit des Verstorbenen.",
              "Verfassung einer individuellen, würdevollen Trauerrede.",
              "Professionelle Vortragsweise mit angemessener Tonalität und Pacing.",
              "Koordination mit anderen Rednern und Geistlichen.",
              "Emotionale Unterstützung für die Angehörigen.",
            ].map((item, idx) => (
              <li key={idx} style={{ paddingLeft: "2.5rem", marginBottom: "1rem", position: "relative", color: C.stone, lineHeight: 1.8 }}>
                <span style={{ position: "absolute", left: 0, top: 0, color: C.gold, fontWeight: "bold" }}>♥</span>
                {item}
              </li>
            ))}
          </ul>

          <div style={{ background: C.warmWhite, borderLeft: `6px solid ${C.gold}`, padding: "2rem", marginTop: "2rem", marginBottom: "2rem" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", color: C.navy, marginTop: 0 }}>
              Trauermut für unsere Kinder
            </h3>
            <p style={{ color: C.stone, lineHeight: 1.8, marginBottom: 0 }}>
              Kinder trauern anders. Wir bieten spezielle Unterstützung für junge Menschen, um ihnen zu helfen, Trauer zu verstehen und zu verarbeiten – altersgerecht und einfühlsam.
            </p>
          </div>

          <p style={{ fontSize: "1rem", color: C.stone, marginTop: "2rem", lineHeight: 1.8 }}>
            Eine gute Trauerrede schafft Raum für Trauer, würdigt das Vergangene und gibt Hoffnung für die Zukunft. Wir sind hier, um diese wichtige Aufgabe mit Ihnen zu teilen.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-2xl mx-auto text-center">
          <p style={{ color: C.gold, fontSize: "0.875rem", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, marginBottom: "1rem" }}>
            Kontakt
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: C.white, marginBottom: "1rem" }}>
            Anfrage Trauerrede
          </h2>
          <Link href="/kontakt">
            <button
              className="px-8 py-3 rounded-full font-semibold text-sm tracking-wider transition-all hover:shadow-lg"
              style={{
                background: C.gold,
                color: C.navy,
                textTransform: "uppercase",
                cursor: "pointer",
                border: "none",
                marginTop: "1rem",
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
