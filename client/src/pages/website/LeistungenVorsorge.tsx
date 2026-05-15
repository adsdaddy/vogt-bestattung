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
import { Phone, Lock, ShieldCheck } from "lucide-react";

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
          minHeight: "clamp(45vh, 60vh, 70vh)",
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
                    <span style={{ color: C.gold, fontWeight: "bold", flexShrink: 0 }}>♥</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6 }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={`tel:${COMPANY.phoneTel}`}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginTop: "1.5rem", background: C.navy, color: "#F5F5F7", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", padding: "0.875rem 1.5rem", borderRadius: "0.75rem", textDecoration: "none" }}
              >
                <Phone size={15} />{COMPANY.phone}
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

      {/* -- FAQ ---------------------------------------------------- */}
      <section style={{ padding: "5rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "48rem", margin: "0 auto" }}>
          <div ref={r3} style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
              Häufige Fragen
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, lineHeight: 1.15 }}>
              Ihre Fragen zur Bestattungsvorsorge
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { q: "Ab wann kann ich eine Bestattungsvorsorge abschließen?", a: "Es gibt keine Altersgrenze. Viele Menschen schließen eine Vorsorge ab, wenn sie 50 oder 60 Jahre alt sind. Aber auch jüngere Menschen können vorsorgen." },
              { q: "Kann ich meine Vorsorge später noch ändern?", a: "Ja, absolut. Ihre Wünsche können sich ändern – wir passen Ihre Vorsorge jederzeit an." },
              { q: "Was kostet eine Bestattungsvorsorge?", a: "Die Kosten hängen von Ihren Wünschen ab. Wir bieten flexible Zahlungsoptionen und beraten Sie gerne zu den Kosten." },
              { q: "Wer verwaltet das Geld?", a: "Das Geld wird sicher verwaltet durch Treuhandstellen oder Versicherungspartner und ist zweckgebunden für Ihre Bestattung." },
            ].map((item, i) => (
              <div
                key={i}
                style={{ background: C.white, borderRadius: "1rem", padding: "1.5rem", border: `1px solid ${C.cream}`, boxShadow: "0 2px 8px rgba(13,27,42,0.04)" }}
              >
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.125rem", color: C.navy, marginBottom: "0.625rem", lineHeight: 1.35 }}>{item.q}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9rem", color: C.stone, lineHeight: 1.75 }}>{item.a}</p>
              </div>
            ))}
          </div>

          <div ref={r4} style={{ marginTop: "2.5rem", padding: "2rem", background: C.cream, borderRadius: "1.25rem", border: `1px solid rgba(221,170,42,0.2)`, textAlign: "center" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: C.stone, marginBottom: "1.25rem" }}>
              Noch Fragen? Leonie Vogt antwortet persönlich, kostenlos und unverbindlich.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
              <a
                href={`tel:${COMPANY.phoneTel}`}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#DDAA2A", color: "#0D1B2A", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", padding: "0.75rem 1.5rem", borderRadius: "9999px", textDecoration: "none" }}
              >
                <Phone size={15} /> Jetzt anrufen
              </a>
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#25D366", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", padding: "0.75rem 1.5rem", borderRadius: "9999px", textDecoration: "none" }}
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* -- FINAL CTA ------------------------------------------------------ */}
      <section style={{ padding: "5rem 1.5rem", background: C.warmWhite, textAlign: "center" }}>
        <div ref={r5} style={{ maxWidth: "36rem", margin: "0 auto" }}>
          <LazyImg
            src={ASSETS.leonieHQ}
            alt="Leonie Vogt"
            style={{ width: "4.5rem", height: "4.5rem", borderRadius: "9999px", objectFit: "cover", objectPosition: "top", border: `2px solid #DDAA2A`, margin: "0 auto 1.25rem", display: "block" }}
          />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, marginBottom: "0.75rem", lineHeight: 1.15 }}>
            Fragen zur Bestattungsvorsorge?
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.75, marginBottom: "2rem" }}>
            Leonie Vogt berät Sie persönlich, kostenlos, unverbindlich und 24 Stunden erreichbar.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            <a
              href={`tel:${COMPANY.phoneTel}`}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#DDAA2A", color: "#0D1B2A", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", padding: "0.875rem 2rem", borderRadius: "9999px", textDecoration: "none" }}
            >
              Jetzt anrufen, 24/7
            </a>
            <Link href="/kontakt">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "transparent", color: C.navy, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.9375rem", padding: "0.875rem 2rem", borderRadius: "9999px", border: `1px solid rgba(13,27,42,0.2)`, cursor: "pointer" }}>
                Kontaktformular →
              </span>
            </Link>
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: C.stone, marginTop: "1.25rem" }}>
            Kostenlose Erstberatung · Kein Anrufbeantworter · Persönlich
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem", marginTop: "1.5rem" }}>
            {[
              { Icon: Lock, label: "SSL-gesichert" },
              { Icon: ShieldCheck, label: "DSGVO-konform" },
            ].map(({ Icon, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.75rem", color: C.stone }}>
                <Icon size={12} />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
