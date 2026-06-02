import CtaSection from "../../components/CtaSection";
/*
 * VOGT Bestattungen – Leistung: Vorsorge
 * Design: Bestattungsart-Pattern mit Hero, Intro, Details, Process, FAQ, CTA
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO from "../../components/SEO";
import { LazyImg } from "../../components/LazyImg";
import { Phone, Star } from "lucide-react";

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = `opacity 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

export default function LeistungenVorsorge() {
  const r1 = useReveal(0);
  const r2 = useReveal(100);
  const r3 = useReveal(200);
  const r4 = useReveal(300);
  const r5 = useReveal(400);

  return (
    <Layout>
      <SEO
        title="Bestattungsvorsorge | VOGT Bestattungen"
        description="Finanzielle Sicherheit und Planungssicherheit für Ihre Bestattung. Jetzt vorsorgen mit VOGT Bestattungen."
        canonical="/leistungen/vorsorge"
      />

      {/* -- HERO SECTION ---------------------------------------------------- */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(30vh, 40vh, 47vh)",
          backgroundImage: `url(${ASSETS.leistungenVorsorge})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: typeof window !== 'undefined' && window.innerWidth > 768 ? "fixed" : "scroll",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,27,42,0.85) 0%, rgba(13,27,42,0.65) 100%)" }} />
        <div style={{ position: "relative", zIndex: 10, maxWidth: "56rem", margin: "0 auto", padding: "clamp(3rem, 6rem, 6rem) 1.5rem clamp(2rem, 5rem, 5rem)", textAlign: "center" }}>
          <div ref={r1}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "clamp(0.6rem, 0.6875rem, 0.75rem)", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1rem" }}>
              Unsere Leistungen
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: C.white, lineHeight: 1.1, marginBottom: "1.25rem" }}>
              Bestattungsvorsorge
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 1.5rem)", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
              Selbstbestimmung schenkt Sicherheit & Geborgenheit
            </p>
          </div>
        </div>
      </section>

      {/* -- INTRO ------------------------------------------------------------ */}
      <section style={{ padding: "4rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <div ref={r2}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "1.0625rem", color: C.stone, lineHeight: 1.8, marginBottom: "2rem", borderLeft: `4px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
              Vorsorge bedeutet Verantwortung zu übernehmen – für sich selbst und für die Menschen, die man liebt.
            </p>

            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, marginBottom: "2rem" }}>
              Oft schieben wir Gedanken an die eigene Bestattung beiseite. Doch tritt der Ernstfall ein, stehen Angehörige neben der tiefen Trauer häufig vor schwierigen Entscheidungen und unerwarteten finanziellen Belastungen. Eine vorausschauende Planung entlastet Ihre Familie emotional sowie finanziell und schafft wertvollen Raum für den Abschied.
            </p>

            <div style={{ height: "2px", width: "60px", background: C.gold, margin: "2rem 0" }} />

            <div style={{ background: C.white, borderLeft: `6px solid ${C.gold}`, padding: "1.875rem", marginBottom: "1.5rem", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.navy, marginTop: 0, marginBottom: "0.75rem" }}>
                Finanzielle Absicherung & Treuhand
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, margin: 0 }}>
                Um Ihre persönlichen Wünsche rechtlich und finanziell abzusichern, arbeiten wir mit starken Partnern zusammen. Gemeinsam mit der <strong>Baden-Württembergischen Treuhandstelle (WÜRTTEMBERGISCHE FRIEDHOFSGÄRTNER EG)</strong> bieten wir Ihnen eine sichere treuhänderische Verwaltung Ihrer Vorsorgegelder.
              </p>
            </div>

            <div style={{ background: "#fafafa", borderLeft: `6px solid ${C.navy}`, padding: "1.875rem", marginBottom: "1.5rem", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.125rem", color: C.navy, marginTop: 0, marginBottom: "0.75rem" }}>
                Umfassender Schutz durch Treuhandverträge
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, margin: 0 }}>
                Ein Treuhandvertrag garantiert die Durchführung aller vereinbarten Leistungen – von der Bestattungsart über die individuelle Grabgestaltung bis hin zur langfristigen Grabpflege. Auch die <strong>Bestattungs Treuhand</strong> steht uns als zuverlässiger Partner für die treuhänderische Verwaltung zur Seite.
              </p>
            </div>

            <div style={{ background: C.white, borderLeft: `6px solid ${C.gold}`, padding: "1.875rem", marginBottom: "2rem", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.navy, marginTop: 0, marginBottom: "0.75rem" }}>
                Alternative Sterbegeldversicherung
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, margin: 0 }}>
                Als wirksame Alternative zur Treuhandeinlage bieten sich Sterbegeldversicherungen an, wie sie beispielsweise durch die <strong>BVaG</strong> bereitgestellt werden. Diese Versicherungen nehmen in einer emotional herausfordernden Zeit den unmittelbaren Kostendruck von den Hinterbliebenen und stellen sicher, dass die Beisetzung in dem von Ihnen gewünschten, würdevollen Rahmen stattfinden kann.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* -- DETAILS ---------------------------------------------------------- */}
      <section style={{ padding: "4rem 1.5rem", background: C.white }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }}>
            <div ref={r3}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1rem" }}>
                Leistungen im Überblick
              </p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, lineHeight: 1.15, marginBottom: "2rem" }}>
                Was wir für Sie tun
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  "Persönliche Beratung zu allen Bestattungsarten",
                  "Dokumentation Ihrer persönlichen Wünsche",
                  "Finanzielle Absicherung der Bestattungskosten",
                  "Flexible Zahlungsoptionen",
                  "Treuhandverwaltung durch sichere Partner",
                  "Sterbegeldversicherung als Alternative",
                ].map((item, i) => (
                  <div key={i} style={{ paddingBottom: "0.75rem", borderBottom: `1px solid rgba(0,0,0,0.06)`, display: "flex", gap: "0.75rem" }}>
                    <img src={ASSETS.herzGoldIcon} alt="" width={14} height={14} style={{ flexShrink: 0, marginTop: "3px", width: "14px", height: "14px", objectFit: "contain" }} aria-hidden="true" />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6 }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={`tel:${COMPANY.phoneTel}`}
                className="btn-gold"
              >
                Jetzt anrufen, 24/7
              </a>
              <Link href="/kontakt">
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", marginTop: "0.625rem", background: "transparent", color: C.navy, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.8125rem", padding: "0.75rem 1.5rem", borderRadius: "0.75rem", border: `1px solid rgba(13,27,42,0.15)`, cursor: "pointer", textDecoration: "none" }}>
                  Kontaktformular →
                </span>
              </Link>
            </div>

            <div style={{ borderRadius: "1rem", overflow: "hidden", aspectRatio: "16/9" }}>
              <LazyImg
                    src={ASSETS.leistungenVorsorge}
                alt="Bestattungsleistungen - VOGT Bestattungen"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* -- PROCESS -------------------------------------------------------- */}
      <section style={{ padding: "4rem 1.5rem", background: C.cream }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <div ref={r2} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
              So läuft es ab
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, lineHeight: 1.15 }}>
              Ihr Weg mit uns, Schritt für Schritt
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
            {[
              { step: "01", label: "Beratungsgespräch", desc: "Leonie Vogt berät Sie persönlich zu allen Optionen und Möglichkeiten." },
              { step: "02", label: "Wünsche dokumentieren", desc: "Wir halten Ihre persönlichen Wünsche schriftlich fest – für später." },
              { step: "03", label: "Finanzierung", desc: "Gemeinsam finden wir die beste Finanzierungslösung für Sie." },
              { step: "04", label: "Absicherung", desc: "Ihre Bestattung ist finanziert und Ihre Wünsche sind dokumentiert." },
            ].map((item, i) => (
              <div
                key={i}
                style={{ background: C.white, borderRadius: "1rem", padding: "1.5rem", border: `1px solid rgba(221,170,42,0.15)`, boxShadow: "0 2px 12px rgba(13,27,42,0.05)" }}
              >
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1.5rem, 3vw, 2.25rem)", color: "rgba(180,120,0,0.55)", lineHeight: 1, marginBottom: "0.75rem" }}>{item.step}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", color: C.navy, marginBottom: "0.5rem" }}>{item.label}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.8125rem", color: C.stoneDark, lineHeight: 1.65 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verwandte Seiten */}
      <section style={{ padding: "3rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: C.stone, marginBottom: "1rem" }}>
            Weitere Informationen:
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            <Link href="/bestattungsvorsorge"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Bestattungsvorsorge</span></Link>
            <Link href="/faq"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Häufige Fragen</span></Link>
            <Link href="/leistungen/bestattung"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Bestattung</span></Link>
            <Link href="/bestattungsarten"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Bestattungsarten</span></Link>
            <Link href="/kontakt"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Kontakt</span></Link>
          </div>
        </div>
      </section>
      <CtaSection />
    </Layout>
  );
}
