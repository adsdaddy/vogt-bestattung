import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import SEO from "../../components/SEO";

export default function LeistungenTrauerfeier() {
  return (
    <Layout>
      <SEO
        title="Trauerfeier | VOGT Bestattungen"
        description="Gestaltung einer würdevollen Trauerfeier für einen gemeinsamen Abschied und das Gedenken."
        canonical="/leistungen/trauerfeier"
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
                Trauerfeier
              </h1>
            </div>
            <div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
                Ein würdevoller Rahmen für den gemeinsamen Abschied
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.white }}>
        <div className="max-w-3xl mx-auto">
          <p style={{ fontSize: "1.1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8, borderLeft: `4px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
            Eine Trauerfeier ist ein Moment der Würde, des Gedenkens und der Gemeinschaft. Wir helfen Ihnen, diesen besonderen Rahmen so zu gestalten, dass er das Leben des Verstorbenen würdigt und den Hinterbliebenen Trost spendet.
          </p>

          <div style={{ height: "3px", width: "80px", background: C.gold, margin: "2rem 0" }} />

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1rem" }}>
            Individuelle Gestaltung & Koordination
          </h2>
          <p style={{ fontSize: "1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8 }}>
            Unser Herzensanliegen ist die persönliche Gestaltung der Trauerfeier. Wir übernehmen die gesamte Organisation und Koordination, damit Sie sich ganz auf den Abschied konzentrieren können.
          </p>

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1.5rem" }}>
            Unsere Leistungen im Überblick
          </h2>

          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Individuelle Planung unter Berücksichtigung aller Wünsche.",
              "Koordination von Ort, Floristik und musikalischer Begleitung.",
              "Enge Abstimmung mit Pfarrern und Trauerrednern.",
              "Vollumfängliche Unterstützung und Betreuung am Tag der Trauerfeier.",
              "Schaffung eines Rahmens für einen friedlichen Abschied.",
            ].map((item, idx) => (
              <li key={idx} style={{ paddingLeft: "2.5rem", marginBottom: "1rem", position: "relative", color: C.stone, lineHeight: 1.8 }}>
                <span style={{ position: "absolute", left: 0, top: 0, color: C.gold, fontWeight: "bold" }}>♥</span>
                {item}
              </li>
            ))}
          </ul>

          <p style={{ fontSize: "1rem", color: C.stone, marginTop: "2rem", lineHeight: 1.8 }}>
            Von der Auswahl des Ortes über die Blumendekoration bis zur musikalischen Untermalung – wir kümmern uns um jedes Detail, damit die Trauerfeier zu einem würdevollen Abschied wird.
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
            Wir sind für Sie da, um Ihnen Last von den Schultern zu nehmen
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
