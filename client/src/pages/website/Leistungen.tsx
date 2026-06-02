import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import SEO from "../../components/SEO";
import { ASSETS } from "../../../../shared/company";
import CtaSection from "../../components/CtaSection";
import PageHero from "../../components/PageHero";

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
  {
    title: "Oase der Ewigkeit",
    description: "Naturbestattung in den Schweizer Bergen. Ein letzter Ruheplatz inmitten unberührter Alpenlandschaft.",
    href: "/leistungen/oase-der-ewigkeit",
    image: "/manus-storage/oase-der-ewigkeit-alpen_f658a65f.jpg",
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

      <PageHero
        image={ASSETS.imgFoggyForest}
        label="Unsere Leistungen"
        title="Begleitung mit Würde & Herz"
        subtitle="Professionell, persönlich und mit Herz – für Sie da."
      />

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
      <CtaSection />
    </Layout>
  );
}
