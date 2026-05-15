/*
 * VOGT Bestattungen - Leistung: Trauerbegleitung
 * 100% Text aus HTML-Template ubernommen
 */
import { useEffect, useRef } from "react";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO from "../../components/SEO";
import { LazyImg } from "../../components/LazyImg";
import { Lock, ShieldCheck } from "lucide-react";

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

export default function LeistungenTrauerbegleitung() {
  const r1 = useReveal(0);
  const r2 = useReveal(100);
  const r5 = useReveal(400);

  return (
    <Layout>
      <SEO
        title="Trauerbegleitung | VOGT Bestattungen"
        description="Einfühlsame Trauerbegleitung für Erwachsene und Kinder. Halt und Orientierung in schwierigen Zeiten."
        canonical="/leistungen/trauerbegleitung"
      />

      {/* HERO */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(45vh, 60vh, 70vh)",
          backgroundImage: `url(${ASSETS.leistungenTrauerbegleitung})`,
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
              Trauerbegleitung
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 1.5rem)", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
              Halt und Orientierung in schwierigen Zeiten
            </p>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={{ padding: "4rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <div ref={r2}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.navy, marginBottom: "1rem" }}>
              Halt & Orientierung
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "1.5rem" }}>
              Der Tod eines geliebten Menschen löst meistens einen emotionalen Tiefschlag aus und lässt einen schnell ins Bodenlose stürzen. Ich bin mir dieser persönlichen Notlage bewusst und stehe Ihnen hier gerne mit meiner eigenen Erfahrung bei.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "2rem" }}>
              Als Ihre Bestatterin mit Herz bin ich in dieser schwierigen Zeit für Sie da. Mit Empathie und Offenheit nehme ich mich Ihrer besonderen Situation an. Ich helfe Ihnen einfühlsam, sich dem Unausweichlichen zu stellen und wieder Halt zu finden - einzeln oder in kraftgebenden Gruppen.
            </p>

            <div style={{ height: "2px", width: "60px", background: C.gold, margin: "2rem 0" }} />

            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.navy, marginBottom: "1rem" }}>
              Zertifizierte Trauerbegleitung für Kinder
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "1.5rem" }}>
              Es ist kein Geheimnis: Kinder trauern anders. Doch haben Erwachsene allzu oft das Sensorium verloren, kindgerecht und angepasst an kindliche Vorstellungswelten vom Sterben auf betroffene Kinder zuzugehen.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "1.5rem" }}>
              Was erzähle ich meinem Kind? Was sage ich vor und was nach einem Sterbefall? Gibt es Dinge, die ich vermeiden sollte? Wissen und Erfahrung schützen und helfen.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "2rem" }}>
              Meine Kompetenz als zertifizierte Trauerbegleiterin für Kinder bringe ich in meine Arbeit für Sie und Ihre Familie ein. Mit altersgemäßer Zuwendung und sachbezogenen Materialien wie Kinderbüchern und Malvorlagen lassen sich viele Fragen selbstverständlich beantworten und der Tod wird natürlich begreifbar.
            </p>

            <div style={{ background: C.navy, color: C.white, padding: "1.875rem", marginBottom: "2rem", borderLeft: `6px solid ${C.gold}` }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.125rem", color: C.gold, marginTop: 0, marginBottom: "1rem" }}>
                Der HERZLICHT Treff
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.6, marginBottom: "1rem" }}>
                Der HERZLICHT Treff ist für alle Menschen da. Um Ihnen Trost & Halt zu geben, aber auch für Menschen, die neue Erfahrungen sammeln oder Trauernde empathisch begleiten und aufrichtig unterstützen wollen.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "0.9375rem" }}>
                <li style={{ marginBottom: "0.5rem" }}>KEINE Vorstellungsrunde</li>
                <li style={{ marginBottom: "0.5rem" }}>KEIN Sitzen im Kreis</li>
                <li style={{ marginBottom: "0.5rem" }}>NIEMAND muss etwas sagen</li>
                <li>Verschiedene Altersklassen & Geschlechter willkommen</li>
              </ul>
            </div>

            <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", color: C.navy, marginBottom: "0.75rem" }}>
              Nächster Termin
            </h3>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "1.5rem" }}>
              Derzeit steht noch kein Termin fest. Bitte schauen Sie gelegentlich wieder hier vorbei oder lesen Sie im Teckboten nach.
            </p>

            <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", color: C.navy, marginBottom: "0.75rem" }}>
              Haben Sie Fragen?
            </h3>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "2rem" }}>
              Rufen Sie mich gerne an: <strong>015 566 866 603</strong>
            </p>

            <div style={{ background: "#f5f5f5", padding: "1.5rem", borderRadius: "0.5rem", borderLeft: `4px solid ${C.gold}` }}>
              <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", color: C.navy, marginTop: 0, marginBottom: "0.75rem" }}>
                Weitere Unterstützung
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, margin: 0 }}>
                <strong>Hospizdienst Kirchheim</strong><br />
                Alleenstr. 74, 73230 Kirchheim<br />
                Tel. 07021 9209227<br />
                www.hospiz-kirchheim.de
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", background: C.navy, textAlign: "center" }}>
        <div ref={r5} style={{ maxWidth: "36rem", margin: "0 auto" }}>
          <LazyImg
            src={ASSETS.leonieHQ}
            alt="Leonie Vogt"
            style={{ width: "4.5rem", height: "4.5rem", borderRadius: "9999px", objectFit: "cover", objectPosition: "top", border: `2px solid #DDAA2A`, margin: "0 auto 1.25rem", display: "block" }}
          />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.white, marginBottom: "0.75rem", lineHeight: 1.15 }}>
            Wir sind für Sie da
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.75, marginBottom: "2rem" }}>
            Schreiben Sie uns eine Nachricht für ein persönliches Gespräch.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            <a
              href={`tel:${COMPANY.phoneTel}`}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#DDAA2A", color: "#0D1B2A", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", padding: "0.875rem 2rem", borderRadius: "9999px", textDecoration: "none" }}
            >
              Kontakt aufnehmen
            </a>
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(255,255,255,0.7)", marginTop: "1.25rem" }}>
            Kostenlose Erstberatung · Kein Anrufbeantworter · Persönlich
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem", marginTop: "1.5rem" }}>
            {[
              { Icon: Lock, label: "SSL-gesichert" },
              { Icon: ShieldCheck, label: "DSGVO-konform" },
            ].map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.75rem", color: "rgba(255,255,255,0.7)" }}>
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
