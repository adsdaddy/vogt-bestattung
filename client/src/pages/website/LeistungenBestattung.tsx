/**
 * VOGT Bestattungen – Leistung: Bestattung
 * Design: Bestattungsart-Pattern mit Hero, Intro, Details, Process, FAQ, CTA
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO from "../../components/SEO";
import { LazyImg } from "../../components/LazyImg";
import { Phone, Lock, ShieldCheck } from "lucide-react";

// -- Reveal hook (Inline-Styles, kein CSS-Klassen-System) ---------------------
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

export default function LeistungenBestattung() {
  const r1 = useReveal(0);
  const r2 = useReveal(100);
  const r3 = useReveal(200);
  const r4 = useReveal(300);
  const r5 = useReveal(400);

  return (
    <Layout>
      <SEO
        title="Bestattung | VOGT Bestattungen"
        description="Individuelle Bestattungen mit würdevoller Gestaltung und persönlicher Begleitung durch Leonie Vogt."
        canonical="/leistungen/bestattung"
      />

      {/* -- HERO SECTION ---------------------------------------------------- */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(45vh, 60vh, 70vh)",
          backgroundImage: `url(${ASSETS.leistungenBestattung})`,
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
              Bestattung
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 1.5rem)", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
              Ein würdevoller Abschied ist der letzte Liebesdienst
            </p>
          </div>
        </div>
      </section>

      {/* -- INTRO ------------------------------------------------------------ */}
      <section style={{ padding: "4rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <div ref={r2}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "1.0625rem", color: C.stone, lineHeight: 1.8, marginBottom: "2rem", borderLeft: `4px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
              Ein würdevoller Abschied ist der letzte Liebesdienst, den wir einem geliebten Menschen erweisen können. Wir bei <strong>Vogt Bestattungen</strong> entlasten Sie in dieser schweren Zeit vollumfänglich und sorgen dafür, dass die Beisetzung exakt Ihren Vorstellungen und den Wünschen des Verstorbenen entspricht.
            </p>

            <div style={{ height: "2px", width: "60px", background: C.gold, margin: "2rem 0" }} />

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {[
                "Wir begleiten Sie von der ersten Beratung bis zur würdevollen Beisetzung.",
                "Jede Bestattung wird individuell nach Ihren Wünschen gestaltet.",
                "Unsere Expertise umfasst alle Bestattungsarten – von traditionell bis modern.",
              ].map((text, i) => (
                <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div style={{ width: "24px", height: "24px", background: C.gold, borderRadius: "50%", flexShrink: 0, marginTop: "0.25rem" }} />
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6 }}>
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -- DETAILS ----------------------------------------------------------- */}
      <section style={{ padding: "4rem 1.5rem", background: C.navy }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <div ref={r3}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.white, marginBottom: "2rem", textAlign: "center" }}>
              Was wir für Sie tun
            </h2>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem" }}>
              {[
                { title: "Beratung", desc: "Umfassende Beratung zu allen Bestattungsoptionen" },
                { title: "Planung", desc: "Detaillierte Planung nach Ihren Vorstellungen" },
                { title: "Durchführung", desc: "Professionelle Durchführung der Beisetzung" },
                { title: "Begleitung", desc: "Emotionale und praktische Unterstützung" },
              ].map((item, i) => (
                <div key={i} style={{ padding: "1.5rem", background: "rgba(255,255,255,0.05)", borderRadius: "0.75rem", border: "1px solid rgba(221,170,42,0.2)" }}>
                  <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", color: C.gold, marginBottom: "0.5rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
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
            Fragen zur Bestattung?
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
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: C.stone, marginTop: "1.25rem" }}>
            Kostenlose Erstberatung · Kein Anrufbeantworter · Persönlich
          </p>
          {/* Trust badges */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem", marginTop: "1.5rem" }}>
            {[
              { Icon: Lock, label: "SSL-gesichert" },
              { Icon: ShieldCheck, label: "DSGVO-konform" },
            ].map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.75rem", color: C.stone }}>
                <b.Icon size={14} style={{ color: C.gold }} />
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
