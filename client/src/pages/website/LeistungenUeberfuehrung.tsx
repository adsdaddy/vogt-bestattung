import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import SEO from "../../components/SEO";

export default function LeistungenUeberfuehrung() {
  return (
    <Layout>
      <SEO
        title="Überführung | VOGT Bestattungen"
        description="Pietätvolle Überführungen im In- und Ausland mit höchster Sorgfalt und Diskretion."
        canonical="/leistungen/ueberfuehrung"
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
                Überführung
              </h1>
            </div>
            <div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
                Pietätvolle Begleitung in jeder Situation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.white }}>
        <div className="max-w-3xl mx-auto">
          <p style={{ fontSize: "1.1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8, borderLeft: `4px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
            Die Überführung eines geliebten Menschen ist eine sensible Aufgabe, die höchste Sorgfalt, Diskretion und Professionalität erfordert. Wir bei Vogt Bestattungen sind rund um die Uhr für Sie da.
          </p>

          <div style={{ height: "3px", width: "80px", background: C.gold, margin: "2rem 0" }} />

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1.5rem" }}>
            Unsere Leistungen
          </h2>

          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Rund um die Uhr für Abhol- und Überführungsdienste verfügbar.",
              "Komplette Abwicklung von Auslandsüberführungen weltweit.",
              "Durchführung durch geschultes Fachpersonal mit höchster Sorgfalt und Diskretion.",
              "Ein tief respektvoller Umgang mit dem Verstorbenen und den Angehörigen in jeder Situation.",
            ].map((item, idx) => (
              <li key={idx} style={{ paddingLeft: "2.5rem", marginBottom: "1rem", position: "relative", color: C.stone, lineHeight: 1.8 }}>
                <span style={{ position: "absolute", left: 0, top: 0, color: C.gold, fontWeight: "bold" }}>♥</span>
                {item}
              </li>
            ))}
          </ul>

          <p style={{ fontSize: "1rem", color: C.stone, marginTop: "2rem", lineHeight: 1.8 }}>
            Ob im In- oder Ausland – wir kümmern uns um alle erforderlichen Formalitäten und organisatorischen Abläufe. Sie können sich darauf verlassen, dass Ihr geliebter Mensch in den besten Händen ist.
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
            Wir sind im Sterbefall Tag und Nacht für Sie erreichbar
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
