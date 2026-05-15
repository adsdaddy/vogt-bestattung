/*
 * VOGT Bestattungen – Leistung: Überführung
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

export default function LeistungenUeberfuehrung() {
  const r1 = useReveal(0);
  const r2 = useReveal(100);
  const r3 = useReveal(200);
  const r4 = useReveal(300);
  const r5 = useReveal(400);

  return (
    <Layout>
      <SEO
        title="Überführung | VOGT Bestattungen"
        description="Pietätvolle Überführungen im In- und Ausland mit höchster Sorgfalt und Diskretion."
        canonical="/leistungen/ueberfuehrung"
      />

      {/* -- HERO SECTION ---------------------------------------------------- */}
      <section
        style={{
          background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navyLight} 100%)`,
          padding: "6rem 1.5rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }}>
            <div ref={r1}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1rem" }}>
                Unsere Leistungen
              </p>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: C.white, lineHeight: 1.1, marginBottom: "1.25rem" }}>
                Überführung
              </h1>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "1.5rem", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
                Pietätvolle Begleitung in jeder Situation
              </p>
            </div>

            <div style={{ borderRadius: "1rem", overflow: "hidden", aspectRatio: "16/9" }}>
              <LazyImg
                src={ASSETS.leistungenUeberfuehrung}
                alt="Überführung - VOGT Bestattungen"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* -- INTRO ------------------------------------------------------------ */}
      <section style={{ padding: "4rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <div ref={r2}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "1.0625rem", color: C.stone, lineHeight: 1.8, marginBottom: "2rem", borderLeft: `4px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
              Die Überführung eines geliebten Menschen ist eine sensible Aufgabe, die höchste Sorgfalt, Diskretion und Professionalität erfordert. Wir bei Vogt Bestattungen sind rund um die Uhr für Sie da – ob im In- oder Ausland.
            </p>

            <div style={{ height: "2px", width: "60px", background: C.gold, margin: "2rem 0" }} />

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {[
                {
                  title: "Überführung im In- und Ausland",
                  desc: "Ob der Verstorbene in der Region bleiben soll oder ins Ausland überführt werden muss – wir kümmern uns um alle erforderlichen Formalitäten, Transporte und Koordinationen.",
                },
                {
                  title: "Diskretion und Würde",
                  desc: "Jede Überführung wird mit größter Sorgfalt und Diskretion durchgeführt. Wir respektieren die Würde des Verstorbenen und die Gefühle der Angehörigen in jeder Situation.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    background: C.white,
                    borderLeft: `6px solid ${i === 0 ? C.gold : C.navy}`,
                    padding: "1.5rem",
                    borderRadius: "0.5rem",
                    boxShadow: "0 2px 8px rgba(13,27,42,0.04)",
                  }}
                >
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.25rem", color: C.navy, marginBottom: "0.75rem", marginTop: 0 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.7 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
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
                  "Überführung innerhalb Deutschlands",
                  "Internationale Überführungen ins Ausland",
                  "Abwicklung aller erforderlichen Formalitäten",
                  "Koordination mit Behörden und Fluggesellschaften",
                  "Versicherung und Dokumentation",
                  "24/7 Erreichbarkeit und schnelle Reaktion",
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
                src={ASSETS.leistungenUeberfuehrung}
                alt="Überführungs-Leistungen - VOGT Bestattungen"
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
              { step: "01", label: "Anruf & Beratung", desc: "Wir nehmen den Anruf entgegen und besprechen alle Details der Überführung." },
              { step: "02", label: "Formalitäten", desc: "Wir kümmern uns um alle erforderlichen Dokumente und Genehmigungen." },
              { step: "03", label: "Transport", desc: "Der Verstorbene wird sicher und würdevoll transportiert." },
              { step: "04", label: "Ankunft", desc: "Wir koordinieren die Ankunft und übergabe am Zielort." },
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
              Ihre Fragen zur Überführung
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { q: "Wie lange dauert eine Überführung ins Ausland?", a: "Das hängt vom Zielland ab. Wir kümmern uns um alle Formalitäten und halten Sie über den Fortschritt informiert." },
              { q: "Welche Kosten entstehen bei einer Überführung?", a: "Die Kosten hängen von der Entfernung und den erforderlichen Formalitäten ab. Wir erstellen Ihnen gerne ein Angebot." },
              { q: "Kann der Verstorbene vor der Überführung noch gesehen werden?", a: "Ja, das ist möglich. Wir koordinieren einen Abschied in unserem Haus oder an einem anderen Ort." },
              { q: "Wer kümmert sich um die Versicherung?", a: "Wir kümmern uns um die Versicherung des Transports und alle erforderlichen Dokumentationen." },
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
            Fragen zur Überführung?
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
