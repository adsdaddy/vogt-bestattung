/**
 * VOGT Bestattungen – Bestattungsarten Übersicht
 * Route: /bestattungsarten
 * SEO: Alle Bestattungsarten Kirchheim/Teck
 * Design: Bento-Grid layout (designer-website-styler skill)
 */
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO, { breadcrumbSchema } from "../../components/SEO";
import { useImgLoad } from "../../hooks/useImgLoad";

const arten = [
  {
    slug: "erdbestattung",
    title: "Erdbestattung",
    desc: "Die klassische, traditionelle Bestattungsform mit einem festen Grabort als Ort der Erinnerung.",
    img: ASSETS.bestattungErdSm,
    tag: "Klassisch",
    span: "span-2x1",
  },
  {
    slug: "feuerbestattung",
    title: "Feuerbestattung",
    desc: "Die häufigste Bestattungsform in Deutschland — modern, flexibel und mit vielfältigen Beisetzungsoptionen.",
    img: ASSETS.bestattungFeuerSm,
    tag: "Beliebt",
    span: "span-1x2",
  },
  {
    slug: "baumbestattung",
    title: "Baumbestattung",
    desc: "Als offizieller FriedWald®-Partner begleiten wir Sie bei der naturnahen Baumbestattung in der Region.",
    img: ASSETS.bestattungBaumSm,
    tag: "FriedWald® Partner",
    span: "",
  },
  {
    slug: "seebestattung",
    title: "Seebestattung",
    desc: "Ein letzter Abschied auf dem Wasser — in der Nord- oder Ostsee oder auf einem Binnensee.",
    img: ASSETS.bestattungSeeSm,
    tag: "Romantisch",
    span: "",
  },
  {
    slug: "luftbestattung",
    title: "Luftbestattung",
    desc: "Die Asche wird aus einem Flugzeug oder Heißluftballon verstreut — für Menschen, die die Freiheit liebten.",
    img: ASSETS.bestattungLuftSm,
    tag: "Besonders",
    span: "",
  },
  {
    slug: "anonyme-bestattung",
    title: "Anonyme Bestattung",
    desc: "Würdevoll und diskret — ohne namentliche Kennzeichnung. Für Menschen, die keinen festen Grabort wünschen.",
    img: ASSETS.bestattungAnonymSm,
    tag: "Diskret",
    span: "",
  },
  {
    slug: "einaescherung",
    title: "Einäscherung",
    desc: "Kremation mit maximaler Flexibilität bei der Wahl des Beisetzungsortes — Friedhof, Wald oder See.",
    img: ASSETS.bestattungEinaescherungSm,
    tag: "Flexibel",
    span: "",
  },
  {
    slug: "diamantbestattung",
    title: "Diamantbestattung",
    desc: "Aus der Asche oder Haaren Ihres Liebsten wird ein echter Diamant — ein unvergängliches Erinnerungsstück.",
    img: ASSETS.bestattungDiamantSm,
    tag: "Einzigartig",
    span: "span-2x1",
  },
];

/** Small helper: blur-to-sharp fade-in for bento card images */
function BentoImg({ src, alt }: { src: string; alt: string }) {
  const ref = useImgLoad();
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      className="img-load hover-reveal w-full h-full object-cover"
      loading="lazy"
      width={600}
      height={400}
    />
  );
}

export default function Bestattungsarten() {
  return (
    <Layout>
      <SEO
        title="Bestattungsarten Kirchheim Teck | VOGT Bestattungen"
        description="Alle Bestattungsarten im Überblick: Erdbestattung, Feuerbestattung, Baumbestattung, Seebestattung, anonyme Bestattung und mehr. Persönliche Beratung durch Leonie Vogt."
        canonical="/bestattungsarten"
        jsonLd={breadcrumbSchema([
          { name: "Startseite", url: "/" },
          { name: "Bestattungsarten", url: "/bestattungsarten" },
        ])}
      />

      {/* -- HERO ----------------------------------------------- */}
      <section
        className="relative overflow-hidden texture-noise"
        style={{ background: C.navy, minHeight: "44vh", display: "flex", alignItems: "center" }}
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
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(160deg, rgba(13,27,42,0.95) 0%, rgba(13,27,42,0.70) 100%)" }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 py-24 text-center">
          <span className="section-label mb-5 block">Vogt Bestattungen</span>
          <h1
            className="display-heading animate-hero"
            style={{ color: C.white, fontSize: "var(--text-hero)" }}
          >
            Bestattungsarten
          </h1>
          <p
            className="mt-5 text-lg max-w-2xl mx-auto animate-hero-delay-2"
            style={{ color: "rgba(255,255,255,0.65)", fontFamily: "'DM Sans', sans-serif" }}
          >
            Jeder Mensch ist einzigartig — und so sollte auch der Abschied sein.
            Wir begleiten Sie bei allen Bestattungsformen, persönlich und mit Herz.
          </p>
        </div>
      </section>

      {/* -- BENTO GRID ----------------------------------------- */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          <div className="bento-grid">
            {arten.map((art) => (
              <Link key={art.slug} href={`/bestattungsarten/${art.slug}`}>
                <div className={`bento-card scroll-fade-up group cursor-pointer h-full ${art.span}`}>
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-xl mb-5" style={{ height: "180px" }}>
                    <BentoImg src={art.img} alt={art.title} />
                    <div
                      className="absolute inset-0"
                      style={{ background: "linear-gradient(to top, rgba(13,27,42,0.55) 0%, transparent 55%)" }}
                    />
                    <span
                      className="absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        background: C.gold,
                        color: C.navy,
                        fontFamily: "'DM Sans', sans-serif",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {art.tag}
                    </span>
                  </div>

                  {/* Content */}
                  <h2
                    className="display-heading mb-3"
                    style={{ fontSize: "var(--text-xl)", color: C.navy }}
                  >
                    {art.title}
                  </h2>
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {art.desc}
                  </p>
                  <span
                    className="text-xs font-semibold tracking-widest uppercase"
                    style={{ color: C.gold, fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Mehr erfahren →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* -- CTA ------------------------------------------------ */}
      <section
        className="py-20 px-6 text-center texture-noise"
        style={{ background: C.navy }}
      >
        <div className="max-w-xl mx-auto">
          <span className="section-label mb-4 block" style={{ color: "rgba(221,170,42,0.7)" }}>
            Persönliche Beratung
          </span>
          <h2
            className="display-heading mb-4"
            style={{ color: C.white, fontSize: "var(--text-3xl)" }}
          >
            Unsicher, welche Form passt?
          </h2>
          <p
            className="text-base mb-8"
            style={{ color: "rgba(255,255,255,0.65)", fontFamily: "'DM Sans', sans-serif" }}
          >
            Leonie Vogt berät Sie persönlich — kostenlos, unverbindlich und 24 Stunden erreichbar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold">
              Jetzt anrufen
            </a>
            <Link href="/kontakt">
              <span className="btn-ghost-light cursor-pointer">Kontaktformular</span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
