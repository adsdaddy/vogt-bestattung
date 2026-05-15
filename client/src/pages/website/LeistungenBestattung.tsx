import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import SEO from "../../components/SEO";
import { ASSETS } from "../../../../shared/company";

export default function LeistungenBestattung() {
  return (
    <Layout>
      <SEO
        title="Bestattung | VOGT Bestattungen"
        description="Individuelle Bestattungen mit würdevoller Gestaltung und persönlicher Begleitung."
        canonical="/leistungen/bestattung"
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
                Bestattung
              </h1>
            </div>
            <div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
                Vogt Bestattungen – Ihre Bestatterin mit Herz
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.white }}>
        <div className="max-w-3xl mx-auto">
          <p style={{ fontSize: "1.1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8, borderLeft: `4px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
            Ein würdevoller Abschied ist der letzte Liebesdienst, den wir einem geliebten Menschen erweisen können. Wir bei <strong>Vogt Bestattungen</strong> entlasten Sie in dieser schweren Zeit vollumfänglich und sorgen dafür, dass die Beisetzung exakt Ihren Vorstellungen und den Wünschen des Verstorbenen entspricht.
          </p>

          <div style={{ height: "3px", width: "80px", background: C.gold, margin: "2rem 0" }} />

          {/* Box 1 */}
          <div style={{ background: C.warmWhite, borderLeft: `6px solid ${C.gold}`, padding: "2rem", marginBottom: "2rem" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: 0 }}>
              Individuelle Abschiednahme
            </h2>
            <p style={{ color: C.stone, lineHeight: 1.8 }}>
              Unser Herzensanliegen ist die persönliche Gestaltung der Trauerfeier. Wir übernehmen die gesamte Organisation: Von der feinfühligen Abstimmung mit Rednern und Geistlichen über den stimmungsvollen Blumenschmuck bis hin zur musikalischen Untermalung.
            </p>
          </div>

          {/* Box 2 */}
          <div style={{ background: C.warmWhite, borderLeft: `6px solid ${C.navy}`, padding: "2rem", marginBottom: "2rem" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: 0 }}>
              Unser Versprechen
            </h2>
            <p style={{ color: C.stone, lineHeight: 1.8 }}>
              Während des gesamten Prozesses stehen wir Ihnen als einfühlsame Partner zur Seite. Wir glauben daran, dass eine bedachte Planung Trost spenden kann, indem sie eine bleibende, würdevolle Erinnerung an das gelebte Leben schafft.
            </p>
          </div>

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1.5rem" }}>
            Unsere Leistungen im Überblick
          </h2>

          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Umfassende Beratung zu verschiedenen Bestattungsformen.",
              "Komplette Organisation und Durchführung der Trauerzeremonie.",
              "Koordination mit Pfarrern, Trauerrednern, Floristen, Friedhofsverwaltungen, Steinmetzen sowie Unterstützung bei der Grabauswahl und Grabgestaltung.",
              "Pietätvolle Überführung zum gewünschten Beisetzungsort.",
              "Persönliche Begleitung für eine würdevolle Verabschiedung.",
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
            Wir sind jederzeit für Sie erreichbar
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
