/**
 * VOGT Bestattungen – Oase der Ewigkeit
 * Partner-Seite: Naturnahe Bestattungen in der Schweiz
 * Design: Editorial Luxury, Cormorant Garamond + DM Sans
 * Palette: Warm White + Navy + Gold + Alpine Green
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { ASSETS, COMPANY } from "../../../../shared/company";
import SEO, { breadcrumbSchema } from "../../components/SEO";
import { LazyImg } from "../../components/LazyImg";
import CtaSection from "../../components/CtaSection";

/* -- Reveal hook ----------------------------------------------------------- */
function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.cssText = `opacity:0;transform:translateY(32px);transition:opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms,transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms`;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
        obs.disconnect();
      }
    }, { threshold: 0.06 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

export default function OaseDerEwigkeit() {
  return (
    <Layout>
      <SEO
        title="Oase der Ewigkeit – Naturnahe Bestattungen in der Schweiz | VOGT Bestattungen"
        description="Die Oase der Ewigkeit bietet naturnahe Bestattungen in den Schweizer Alpen, ein letzter Abschied inmitten atemberaubender Berglandschaft. VOGT Bestattungen begleitet Sie auf diesem besonderen Weg."
        canonical="/oase-der-ewigkeit"
        jsonLd={breadcrumbSchema([
          { name: "Startseite", url: "/" },
          { name: "Oase der Ewigkeit", url: "/oase-der-ewigkeit" },
        ])}
      />

      {/* ═══════════════════════════════════════════════════════════════════
          HERO, Full-bleed alpine image with overlay
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: "85vh", display: "flex", alignItems: "center" }}
      >
        {/* Background: alpine meadow */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${ASSETS.oaseBergwiese})`,
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
          }}
          aria-hidden="true"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(160deg, rgba(13,27,42,0.82) 0%, rgba(13,27,42,0.55) 50%, rgba(13,27,42,0.35) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 py-28">
          <div className="max-w-2xl">
            {/* Logo */}
            <div ref={useReveal()} className="mb-8">
              <img
                src={ASSETS.oaseLogo}
                alt="Oase der Ewigkeit Logo"
                style={{ height: "80px", width: "auto", objectFit: "contain" }}
                loading="eager"
                width={320}
                height={80}
              />
            </div>

            <div ref={useReveal(100)}>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(221,170,42,0.85)",
                  marginBottom: "1rem",
                }}
              >
                Naturnahe Bestattungen · Schweizer Alpen
              </p>
              <h1
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 400,
                  fontSize: "clamp(3rem, 7vw, 5.5rem)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  color: "#F5F5F7",
                  marginBottom: "1.5rem",
                }}
              >
                Oase der<br />
                <em style={{ fontStyle: "italic", color: "#DDAA2A" }}>Ewigkeit</em>
              </h1>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 300,
                  fontSize: "1.0625rem",
                  lineHeight: 1.75,
                  color: "rgba(245,245,247,0.72)",
                  maxWidth: "32rem",
                  marginBottom: "2.5rem",
                }}
              >
                Ein letzter Abschied inmitten der Schweizer Bergwelt, naturverbunden, würdevoll und unvergesslich. VOGT Bestattungen begleitet Sie auf diesem besonderen Weg.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${COMPANY.phoneTel}`}
                  className="btn-gold"
                  aria-label="Jetzt beraten lassen"
                >
                  Jetzt beraten lassen
                </a>
                <Link href="/kontakt">
                  <span className="btn-ghost-light cursor-pointer">Mehr erfahren</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          INTRO, Was ist die Oase der Ewigkeit?
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_480px] gap-16 items-center">
          <div ref={useReveal()}>
            <p className="section-label mb-4">Was ist die Oase der Ewigkeit?</p>
            <h2
              className="display-heading mb-6"
              style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)" }}
            >
              Ruhe finden ,<br />
              <em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>in der Natur.</em>
            </h2>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                fontSize: "0.9375rem",
                lineHeight: 1.8,
                color: C.anthracite,
                marginBottom: "1.25rem",
              }}
            >
              Die Oase der Ewigkeit ist ein einzigartiger Bestattungsort in den Schweizer Alpen, ein Ort, an dem die letzte Ruhestätte inmitten atemberaubender Natur liegt. Weit weg vom Alltag, nah an dem, was wirklich zählt.
            </p>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                fontSize: "0.9375rem",
                lineHeight: 1.8,
                color: C.stone,
                marginBottom: "1.25rem",
              }}
            >
              Für Menschen, die die Natur liebten und die auch im Tod in ihr aufgehen möchten. Ein Abschied, der so einzigartig ist wie das Leben selbst.
            </p>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                fontSize: "0.9375rem",
                lineHeight: 1.8,
                color: C.stone,
              }}
            >
              VOGT Bestattungen ist Ihr persönlicher Begleiter auf diesem Weg, von der ersten Beratung bis zur Beisetzung in den Alpen. Wir koordinieren alles, damit Sie sich ganz auf den Abschied konzentrieren können.
            </p>
          </div>

          <div ref={useReveal(150)}>
            <LazyImg
              src={ASSETS.oaseFrauAlpen}
              alt="Frau verstreut Asche in den Schweizer Alpen, Oase der Ewigkeit"
              className="w-full object-cover"
              style={{
                borderRadius: "1.5rem",
                maxHeight: "580px",
                objectPosition: "center",
                boxShadow: "0 24px 64px rgba(13,27,42,0.16)",
              }}
                            width={1200}
              height={800}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          GALLERY, All Oase images
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useReveal()} className="text-center mb-14">
            <p className="section-label mb-3">Die Landschaft</p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: C.navy,
              }}
            >
              Wo Himmel und Erde<br />
              <em style={{ fontStyle: "italic", color: C.gold }}>sich berühren</em>
            </h2>
          </div>

          {/* Main gallery grid */}
          <div
            className="gallery-oase"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gridTemplateRows: "auto",
              gap: "0.75rem",
            }}
          >
            {/* Large left bergwiese */}
            <div
              ref={useReveal(0)}
              style={{ gridColumn: "1", gridRow: "1 / 3", borderRadius: "0.75rem", overflow: "hidden", aspectRatio: "3/4" }}
            >
              <LazyImg
                src={ASSETS.oaseBergwiese}
                alt="Bergwiese mit Alpenblick, Oase der Ewigkeit Schweiz"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease, filter 0.55s cubic-bezier(0.16,1,0.3,1), opacity 0.55s cubic-bezier(0.16,1,0.3,1)" }}
                width={800}
                height={1067}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
            {/* Top center see-alpen */}
            <div
              ref={useReveal(80)}
              style={{ borderRadius: "0.75rem", overflow: "hidden", aspectRatio: "4/3" }}
            >
              <LazyImg
                src={ASSETS.oaseSeeAlpen}
                alt="Alpensee mit Bergpanorama, Oase der Ewigkeit"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease, filter 0.55s cubic-bezier(0.16,1,0.3,1), opacity 0.55s cubic-bezier(0.16,1,0.3,1)" }}
                width={800}
                height={600}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
            {/* Top right frau-alpen */}
            <div
              ref={useReveal(160)}
              style={{ borderRadius: "0.75rem", overflow: "hidden", aspectRatio: "4/3" }}
            >
              <LazyImg
                src={ASSETS.oaseFrauAlpen}
                alt="Frau in den Alpen, Abschied in der Natur, Oase der Ewigkeit"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block", transition: "transform 0.6s ease, filter 0.55s cubic-bezier(0.16,1,0.3,1), opacity 0.55s cubic-bezier(0.16,1,0.3,1)" }}
                width={800}
                height={600}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
            {/* Bottom center begraebniswald */}
            <div
              ref={useReveal(120)}
              style={{ borderRadius: "0.75rem", overflow: "hidden", aspectRatio: "4/3" }}
            >
              <LazyImg
                src={ASSETS.oaseBegraebniswald}
                alt="Begräbniswald, naturnahe Bestattung in der Oase der Ewigkeit"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease, filter 0.55s cubic-bezier(0.16,1,0.3,1), opacity 0.55s cubic-bezier(0.16,1,0.3,1)" }}
                width={800}
                height={600}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
            {/* Bottom right asche-wind */}
            <div
              ref={useReveal(200)}
              style={{ borderRadius: "0.75rem", overflow: "hidden", aspectRatio: "4/3" }}
            >
              <LazyImg
                src={ASSETS.oaseAscheWind}
                alt="Asche im Wind, Verstreuung in der Natur, Oase der Ewigkeit"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease, filter 0.55s cubic-bezier(0.16,1,0.3,1), opacity 0.55s cubic-bezier(0.16,1,0.3,1)" }}
                width={800}
                height={600}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          FEATURES, Was bietet die Oase der Ewigkeit?
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useReveal()} className="mb-14 max-w-xl">
            <p className="section-label mb-3" style={{ color: "rgba(221,170,42,0.7)" }}>Was die Oase der Ewigkeit bietet</p>
            <h2
              className="display-heading"
              style={{ color: "#F5F5F7", fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)" }}
            >
              Ein Abschied,<br />
              <em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>wie kein anderer.</em>
            </h2>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px"
            style={{ border: "1px solid rgba(221,170,42,0.08)", borderRadius: "1rem", overflow: "hidden" }}
          >
            {[
              {
                label: "Naturnahe Lage",
                desc: "Inmitten der Schweizer Alpen, fernab von Lärm und Alltag, nah an der Natur.",
              },
              {
                label: "Individuelle Gestaltung",
                desc: "Jede Bestattung wird persönlich gestaltet, nach den Wünschen des Verstorbenen und seiner Familie.",
              },
              {
                label: "Ascheverstreuung",
                desc: "Die Asche wird an einem besonderen Ort in der Bergwelt verstreut, ein letztes Aufgehen in die Natur.",
              },
              {
                label: "Begräbniswald",
                desc: "Baumbestattungen im Schweizer Wald, die letzte Ruhestätte wird Teil eines lebendigen Ökosystems.",
              },
              {
                label: "Persönliche Begleitung",
                desc: "VOGT Bestattungen begleitet Sie auf dem gesamten Weg, von der Beratung bis zur Beisetzung.",
              },
              {
                label: "Unvergessliche Erinnerung",
                desc: "Ein Ort, an den Angehörige zurückkehren können, um innezuhalten und zu erinnern.",
              },
            ].map((t, i) => {
              const ref = useReveal(i * 60);
              return (
                <div
                  key={t.label}
                  ref={ref}
                  className="p-8 group"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    borderRight: "1px solid rgba(221,170,42,0.07)",
                    borderBottom: "1px solid rgba(221,170,42,0.07)",
                    transition: "background 0.3s ease",
                  }}
                >
                  <div
                    style={{ width: "1.5rem", height: "1px", background: C.gold, marginBottom: "1.25rem", transition: "width 0.4s cubic-bezier(0.16,1,0.3,1)" }}
                    className="group-hover:w-12"
                  />
                  <div
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1875rem", color: "#F5F5F7", marginBottom: "0.625rem" }}
                  >
                    {t.label}
                  </div>
                  <div
                    style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem", color: "rgba(245,245,247,0.45)", lineHeight: 1.65 }}
                  >
                    {t.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SEE-ALPEN, Full-width image with quote
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden" style={{ minHeight: "50vh" }}>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${ASSETS.oaseSeeAlpen})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{ background: "rgba(13,27,42,0.65)" }}
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center justify-center min-h-[50vh] px-6 py-20">
          <div ref={useReveal()} className="text-center max-w-3xl">
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontStyle: "italic",
                fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)",
                lineHeight: 1.45,
                color: "#F5F5F7",
                letterSpacing: "-0.01em",
              }}
            >
              "Die Berge haben keine Erinnerungen, aber sie bewahren alles, was wir ihnen anvertrauen."
            </p>
            <div
              style={{ width: "3rem", height: "1px", background: C.gold, margin: "1.5rem auto 0" }}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          PARTNER, VOGT + Oase der Ewigkeit
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useReveal()} className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4">VOGT Bestattungen als Ihr Begleiter</p>
              <h2
                className="display-heading mb-6"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Wir begleiten Sie ,<br />
                <em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>bis in die Alpen.</em>
              </h2>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 300,
                  fontSize: "0.9375rem",
                  lineHeight: 1.8,
                  color: C.anthracite,
                  marginBottom: "1.25rem",
                }}
              >
                Als Ihr persönlicher Bestattungsbegleiter übernehmen wir alle organisatorischen Aufgaben, von der Überführung bis zur Koordination vor Ort in der Schweiz. Sie müssen sich um nichts kümmern.
              </p>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 300,
                  fontSize: "0.9375rem",
                  lineHeight: 1.8,
                  color: C.stone,
                  marginBottom: "2.5rem",
                }}
              >
                Leonie Vogt steht Ihnen von der ersten Beratung an persönlich zur Seite, einfühlsam, kompetent und rund um die Uhr erreichbar.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${COMPANY.phoneTel}`}
                  className="btn-gold"
                  aria-label="Jetzt kostenlos beraten lassen"
                >
                  Jetzt kostenlos beraten lassen
                </a>
                <Link href="/kontakt">
                  <span className="btn-ghost-dark cursor-pointer">Kontakt aufnehmen</span>
                </Link>
              </div>
            </div>

            {/* Oase Logo + info card */}
            <div ref={useReveal(150)}>
              <div
                className="luxury-card p-10 flex flex-col items-center text-center gap-6"
                style={{ background: C.cream }}
              >
                <LazyImg
                  src={ASSETS.oaseLogo}
                  alt="Oase der Ewigkeit, Partner von VOGT Bestattungen"
                  style={{ height: "100px", width: "auto", objectFit: "contain" }}
                  width={320}
                  height={100}
                />
                <div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 500,
                      fontSize: "1.375rem",
                      color: C.navy,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Oase der Ewigkeit
                  </h3>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 300,
                      fontSize: "0.875rem",
                      color: C.stone,
                      lineHeight: 1.7,
                    }}
                  >
                    Naturnahe Bestattungen in den Schweizer Alpen, ein Ort der Stille, der Schönheit und des ewigen Gedenkens.
                  </p>
                </div>
                <div
                  style={{
                    width: "100%",
                    padding: "1rem",
                    borderRadius: "0.5rem",
                    background: "rgba(221,170,42,0.08)",
                    border: "1px solid rgba(221,170,42,0.2)",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 300,
                    fontSize: "0.8125rem",
                    color: C.anthracite,
                    lineHeight: 1.65,
                  }}
                >
                  Für alle Informationen und zur persönlichen Beratung wenden Sie sich direkt an VOGT Bestattungen.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-28 px-6 overflow-hidden"
        style={{ background: C.navy }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${ASSETS.oaseBegraebniswald})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.1,
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div ref={useReveal()}>
            <p
              className="section-label mb-4"
              style={{ color: "rgba(221,170,42,0.7)" }}
            >
              Oase der Ewigkeit · VOGT Bestattungen
            </p>
            <h2
              className="display-heading mb-6"
              style={{ color: "#F5F5F7", fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              Ein Abschied,<br />
              <em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>der bleibt.</em>
            </h2>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                fontSize: "0.9375rem",
                color: "rgba(245,245,247,0.55)",
                lineHeight: 1.75,
                maxWidth: "32rem",
                margin: "0 auto 2.5rem",
              }}
            >
              Sprechen Sie mit uns über die Möglichkeiten einer naturnahen Bestattung in der Oase der Ewigkeit. Wir beraten Sie kostenlos und persönlich.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`tel:${COMPANY.phoneTel}`}
                className="btn-gold"
                aria-label="Jetzt kostenlos beraten lassen"
              >
                {COMPANY.phone}
              </a>
              <Link href="/kontakt">
                <span className="btn-ghost-light cursor-pointer">Kontaktformular</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <CtaSection />
    </Layout>
  );
}
