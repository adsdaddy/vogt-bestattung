import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import SEO from "../../components/SEO";

export default function LeistungenVorsorge() {
  return (
    <Layout>
      <SEO
        title="Vorsorge | VOGT Bestattungen"
        description="Bestattungsvorsorge mit finanzieller Absicherung und Treuhandverwaltung."
        canonical="/leistungen/vorsorge"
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
                Vorsorge
              </h1>
            </div>
            <div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
                Selbstbestimmung schenkt Sicherheit & Geborgenheit
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.white }}>
        <div className="max-w-3xl mx-auto">
          <p style={{ fontSize: "1.1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8, borderLeft: `4px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
            Vorsorge bedeutet Verantwortung zu übernehmen – für sich selbst und für die Menschen, die man liebt.
          </p>

          <p style={{ fontSize: "1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8 }}>
            Oft schieben wir Gedanken an die eigene Bestattung beiseite. Doch tritt der Ernstfall ein, stehen Angehörige neben der tiefen Trauer häufig vor schwierigen Entscheidungen und unerwarteten finanziellen Belastungen. Eine vorausschauende Planung entlastet Ihre Familie emotional sowie finanziell und schafft wertvollen Raum für den Abschied.
          </p>

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1rem" }}>
            Finanzielle Absicherung & Treuhand
          </h2>
          <p style={{ fontSize: "1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8 }}>
            Um Ihre persönlichen Wünsche rechtlich und finanziell abzusichern, arbeiten wir mit starken Partnern zusammen. Gemeinsam mit der <strong>Baden-Württembergischen Treuhandstelle (WÜRTTEMBERGISCHE FRIEDHOFSGÄRTNER EG)</strong> bieten wir Ihnen eine sichere treuhänderische Verwaltung Ihrer Vorsorgegelder.
          </p>

          {/* Box 1 */}
          <div style={{ background: C.warmWhite, borderLeft: `6px solid ${C.gold}`, padding: "2rem", marginBottom: "2rem" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", color: C.navy, marginTop: 0 }}>
              Umfassender Schutz durch Treuhandverträge
            </h3>
            <p style={{ color: C.stone, lineHeight: 1.8, marginBottom: 0 }}>
              Ein Treuhandvertrag garantiert die Durchführung aller vereinbarten Leistungen – von der Bestattungsart über die individuelle Grabgestaltung bis hin zur langfristigen Grabpflege. Auch die <strong>Bestattungs Treuhand</strong> steht uns als zuverlässiger Partner für die treuhänderische Verwaltung zur Seite.
            </p>
          </div>

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1rem" }}>
            Alternative Sterbegeldversicherung
          </h2>
          <p style={{ fontSize: "1rem", color: C.stone, marginBottom: "2rem", lineHeight: 1.8 }}>
            Als wirksame Alternative zur Treuhandeinlage bieten sich Sterbegeldversicherungen an, wie sie beispielsweise durch die <strong>BVaG</strong> bereitgestellt werden. Diese Versicherungen nehmen in einer emotional herausfordernden Zeit den unmittelbaren Kostendruck von den Hinterbliebenen und stellen sicher, dass die Beisetzung in dem von Ihnen gewünschten, würdevollen Rahmen stattfinden kann.
          </p>

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: C.navy, marginTop: "2.5rem", marginBottom: "1.5rem" }}>
            Ihre Vorteile der Bestattungsvorsorge
          </h2>

          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              { title: "Selbstbestimmung:", desc: "Ihre persönlichen Wünsche für die Beisetzung werden verbindlich festgehalten." },
              { title: "Finanzielle Entlastung:", desc: "Angehörige werden vor den anfallenden Bestattungskosten geschützt." },
              { title: "Rechtssicherheit:", desc: "Treuhänderische Verwaltung sichert das Kapital zweckgebunden ab." },
              { title: "Sorgenfreiheit:", desc: "Alle Details von der Zeremonie bis zur Grabpflege können vorab geregelt werden." },
            ].map((item, idx) => (
              <li key={idx} style={{ paddingLeft: "2.5rem", marginBottom: "1rem", position: "relative", color: C.stone, lineHeight: 1.8 }}>
                <span style={{ position: "absolute", left: 0, top: 0, color: C.gold, fontWeight: "bold" }}>♥</span>
                <strong>{item.title}</strong> {item.desc}
              </li>
            ))}
          </ul>

          <p style={{ fontSize: "1rem", color: C.stone, marginTop: "2rem", lineHeight: 1.8 }}>
            Gerne beraten wir Sie unverbindlich zu den verschiedenen Modellen der Vorsorge. In einem persönlichen Gespräch klären wir alle Fragen und unterstützen Sie dabei, eine Lösung zu finden, die genau zu Ihren Bedürfnissen passt.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-2xl mx-auto text-center">
          <p style={{ color: C.gold, fontSize: "0.875rem", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, marginBottom: "1rem" }}>
            Wir beraten Sie von Herzen
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: C.white, marginBottom: "1rem" }}>
            Gemeinsam planen für ein sicheres Gefühl
          </h2>
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.8)", marginBottom: "2rem" }}>
            Rufen Sie uns an oder senden Sie uns eine Rückrufanfrage – wir nehmen uns Zeit für Sie.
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
              Beratungstermin vereinbaren
            </button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
