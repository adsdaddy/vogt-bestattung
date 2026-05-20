import CtaSection from "../../components/CtaSection";
/*
 * VOGT Bestattungen - Leistung: Überführung
 * 100% Text aus HTML-Template ubernommen
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO from "../../components/SEO";
import { LazyImg } from "../../components/LazyImg";
import { Star } from "lucide-react";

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

export default function LeistungenUeberfuehrung() {
  const r1 = useReveal(0);
  const r2 = useReveal(100);
  const r3 = useReveal(200);
  const r5 = useReveal(400);

  return (
    <Layout>
      <SEO
        title="Überführung | VOGT Bestattungen"
        description="Pietätvolle Überführungen im In- und Ausland mit höchster Sorgfalt und Diskretion."
        canonical="/leistungen/uberfuehrung"
      />

      {/* HERO */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(30vh, 40vh, 47vh)",
          backgroundImage: `url(${ASSETS.leistungenUeberfuehrung})`,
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
              Überführung
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 1.5rem)", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
              Ein würdevoller Weg in achtsamen Händen
            </p>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={{ padding: "4rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <div ref={r2}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "1.0625rem", color: C.stone, lineHeight: 1.8, marginBottom: "2rem", borderLeft: `4px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
              Vertrauen von der ersten Sekunde an. Wir sind immer dort für Sie da, wo Sie uns brauchen - rund um die Uhr.
            </p>

            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, marginBottom: "2rem" }}>
              Die würdevolle Abholung eines Verstorbenen markiert den Beginn eines Weges, den wir mit größter Empathie und Professionalität gemeinsam mit Ihnen gehen. Unser erfahrenes Team garantiert einen respektvollen Umgang und achtsame Schritte in dieser sensiblen Phase der ersten Abschiednahme.
            </p>

            <div style={{ height: "2px", width: "60px", background: C.gold, margin: "2rem 0" }} />

            <div style={{ background: C.white, borderLeft: `6px solid ${C.gold}`, padding: "1.875rem", marginBottom: "2rem", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.navy, marginTop: 0, marginBottom: "0.75rem" }}>
                Weltweite Verbundenheit: Auslandsüberführungen
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, margin: 0 }}>
                Heimat ist oft ein Ort über Grenzen hinweg. Wir organisieren und führen <strong>Überführungen ins Ausland</strong> komplett für Sie durch - inklusive aller bürokratischen Formalitäten, damit Ihr geliebter Mensch sicher an seinen Bestimmungsort zurückkehrt.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DETAILS */}
      <section style={{ padding: "4rem 1.5rem", background: C.navy }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <div ref={r3}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.white, marginBottom: "2rem", textAlign: "center" }}>
              Unsere Leistungen
            </h2>

            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                { title: "24/7 Bereitschaft", desc: "Rund um die Uhr für Abhol- und Überführungsdienste verfügbar." },
                { title: "Globale Logistik", desc: "Komplette Abwicklung von Auslandsüberführungen weltweit." },
                { title: "Professionelle Abholung", desc: "Durchführung durch geschultes Fachpersonal mit höchster Sorgfalt und Diskretion." },
                { title: "Achtsamkeit", desc: "Ein tief respektvoller Umgang mit dem Verstorbenen und den Angehörigen in jeder Situation." },
              ].map((item, i) => (
                <li key={i} style={{ padding: "1rem 0", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                  <div style={{ width: "24px", height: "20px", background: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22%23c7a046%22%3E%3Cpath d=%22M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z%22/%3E%3C/svg%3E')", backgroundRepeat: "no-repeat", backgroundSize: "contain", flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", color: C.gold, display: "block", marginBottom: "0.25rem" }}>
                      {item.title}
                    </strong>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.6 }}>
                      {item.desc}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", background: C.warmWhite, textAlign: "center" }}>
        <div ref={r5} style={{ maxWidth: "36rem", margin: "0 auto" }}>
          <LazyImg
            src={ASSETS.leonieHQ}
            alt="Leonie Vogt"
            style={{ width: "4.5rem", height: "4.5rem", borderRadius: "9999px", objectFit: "cover", objectPosition: "top", border: `2px solid #DDAA2A`, margin: "0 auto 1.25rem", display: "block" }}
          />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, marginBottom: "0.75rem", lineHeight: 1.15 }}>
            Wir sind im Sterbefall Tag und Nacht für Sie erreichbar.
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.75, marginBottom: "2rem" }}>
            Kontaktieren Sie uns jederzeit für eine schnelle und pietätvolle Überführung.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="btn-gold"
            >
              Jetzt anrufen, 24/7
            </a>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.375rem", marginTop: "2rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.875rem", color: C.stone }}>
              <div style={{ display: "flex", gap: "0.125rem" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={C.gold} stroke={C.gold} />
                ))}
              </div>
              <span style={{ fontWeight: 600, color: C.navy }}>5.0</span>
              <span>Google Bewertung</span>
            </div>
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
            <Link href="/im-trauerfall"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Im Trauerfall</span></Link>
            <Link href="/leistungen/bestattung"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Bestattung</span></Link>
            <Link href="/leistungen/trauerfeier"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Trauerfeier</span></Link>
            <Link href="/kontakt"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Kontakt</span></Link>
            <Link href="/bestatter/ueberregional"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Überregionaler Bestatter</span></Link>
          </div>
        </div>
      </section>
      <CtaSection />
    </Layout>
  );
}
