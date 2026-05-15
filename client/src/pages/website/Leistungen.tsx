import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import SEO from "../../components/SEO";
import { ASSETS } from "../../../../shared/company";
import CtaSection from "../../components/CtaSection";

const services = [
  {
    title: "Bestattung",
    description: "Individuelle Erd-, Feuer- oder Seebestattungen, die das Leben des Verstorbenen ehren.",
    href: "/leistungen/bestattung",
    image: ASSETS.leistungenBestattung,
  },
  {
    title: "Vorsorge",
    description: "Sicherheit für die Angehörigen schaffen und eigene Wünsche rechtzeitig festlegen.",
    href: "/leistungen/vorsorge",
    image: ASSETS.leistungenVorsorge,
  },
  {
    title: "Überführung",
    description: "Pietätvolle Überführungen im In- und Ausland mit höchster Sorgfalt und Diskretion.",
    href: "/leistungen/ueberfuehrung",
    image: ASSETS.leistungenUeberfuehrung,
  },
  {
    title: "Trauerfeier",
    description: "Gestaltung eines würdevollen Rahmens für den gemeinsamen Abschied und das Gedenken.",
    href: "/leistungen/trauerfeier",
    image: ASSETS.leistungenTrauerfeier,
  },
  {
    title: "Trauerrede",
    description: "Persönliche Worte, die das Leben würdigen und den Hinterbliebenen Trost spenden.",
    href: "/leistungen/trauerrede",
    image: ASSETS.leistungenTrauerrede,
  },
  {
    title: "Trauerbegleitung",
    description: "Wir lassen Sie nicht allein und begleiten Sie einfühlsam durch die Zeit der Trauer.",
    href: "/leistungen/trauerbegleitung",
    image: ASSETS.leistungenTrauerbegleitung,
  },
];

export default function Leistungen() {
  return (
    <Layout>
      <SEO
        title="Leistungen | VOGT Bestattungen"
        description="Umfassende Bestattungsleistungen: Bestattung, Vorsorge, Überführung, Trauerfeier, Trauerrede und Trauerbegleitung."
        canonical="/leistungen"
      />

      {/* HERO */}
      <section
        className="relative py-32 px-6 md:px-10 overflow-hidden"
        style={{ background: C.navy, minHeight: "45vh", display: "flex", alignItems: "center" }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${ASSETS.imgFoggyForest})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.15,
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="mb-4" style={{ color: C.gold, fontSize: "0.875rem", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600 }}>
            Unsere Dienstleistungen
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "3.5rem", fontWeight: 700, color: C.white, marginBottom: "1.5rem", lineHeight: 1.1 }}>
            Begleitung mit Würde & Herz
          </h1>
          <p style={{ fontSize: "1.25rem", color: "rgba(255,255,255,0.85)", maxWidth: "600px", margin: "0 auto" }}>
            Wir vereinen Professionalität mit tiefer menschlicher Wärme, um Ihnen in schweren Zeiten zur Seite zu stehen.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link key={service.href} href={service.href}>
                <div
                  className="group cursor-pointer rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
                  style={{
                    background: C.white,
                    border: `1px solid rgba(221,170,42,0.1)`,
                    boxShadow: "0 4px 12px rgba(13,27,42,0.08)",
                  }}
                >
                  {/* Image */}
                  <div
                    className="h-48 overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${C.gold}20, ${C.navy}10)`,
                    }}
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 600, color: C.navy, marginBottom: "0.75rem" }}>
                      {service.title}
                    </h3>
                    <p style={{ fontSize: "0.95rem", color: C.stone, marginBottom: "1.5rem", lineHeight: 1.6 }}>
                      {service.description}
                    </p>
                    <div style={{ color: C.gold, fontSize: "0.875rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      Mehr erfahren
                      <span>→</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-4" style={{ color: C.gold, fontSize: "0.875rem", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600 }}>
            Kontakt
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", fontWeight: 700, color: C.white, marginBottom: "1rem" }}>
            Wir sind für Sie da
          </h2>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)", marginBottom: "2rem", maxWidth: "500px", margin: "0 auto 2rem" }}>
            Haben Sie Fragen zu unseren Leistungen? Kontaktieren Sie uns jederzeit – wir nehmen uns Zeit für Sie.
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
      <CtaSection />
    </Layout>
  );
}
