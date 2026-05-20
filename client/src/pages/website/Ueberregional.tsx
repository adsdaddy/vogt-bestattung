/**
 * VOGT Bestattungen – Überregionaler Bestatter
 * SEO: "überregionaler Bestatter", "Bestatter überregional", "Bestatter kommt zu mir"
 * Route: /bestatter/ueberregional
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { Phone, MapPin, Car, Clock, CheckCircle, Globe, ClipboardList } from "lucide-react";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import { LazyImg } from "../../components/LazyImg";
import SEO, { breadcrumbSchema, localBusinessSchema } from "../../components/SEO";
import CtaSection from "../../components/CtaSection";

function useFadeIn(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; }, delay);
        obs.disconnect();
      }
    }, { threshold: 0.08 });
    el.style.cssText = `opacity:0;transform:translateY(28px);transition:opacity 0.7s ease,transform 0.7s ease`;
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const regionen = [
  "Dettingen unter Teck",
  "Kirchheim unter Teck",
  "Weilheim an der Teck",
  "Bissingen an der Teck",
  "Lenningen",
  "Owen / Teck",
  "Holzmaden",
  "Nürtingen",
  "Göppingen",
  "Esslingen",
  "und weitere Regionen auf Anfrage",
];

export default function Ueberregional() {
  return (
    <Layout>
      <SEO
        title="Überregionaler Bestatter | VOGT Bestattungen – Wir kommen zu Ihnen"
        description="VOGT Bestattungen ist Ihr überregionaler Bestatter. Wir sind nicht ortsgebunden und kommen zu Ihnen – in die Teck-Region, den Landkreis Esslingen und darüber hinaus. 24/7 erreichbar."
        canonical="/bestatter/ueberregional"
        jsonLd={[
          breadcrumbSchema([
            { name: "Startseite", url: "/" },
            { name: "Überregionaler Bestatter", url: "/bestatter/ueberregional" },
          ]),
          {
            ...localBusinessSchema,
            "name": "VOGT Bestattungen – Überregionaler Bestatter",
            "description": "Überregionaler Bestatter für die Teck-Region, den Landkreis Esslingen und darüber hinaus. Persönliche Begleitung durch Leonie Vogt, 24/7 erreichbar.",
            "url": "https://www.vogtbestattung.de/bestatter/ueberregional",
            "areaServed": [
              { "@type": "AdministrativeArea", "name": "Landkreis Esslingen" },
              { "@type": "AdministrativeArea", "name": "Landkreis Göppingen" },
              { "@type": "State", "name": "Baden-Württemberg" },
            ],
          },
        ]}
      />

      {/* Hero */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(30vh, 40vh, 47vh)",
          backgroundImage: `url(${ASSETS.imgLightForest})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,27,42,0.88) 0%, rgba(13,27,42,0.60) 100%)" }} />
        <div style={{ position: "relative", zIndex: 10, maxWidth: "56rem", margin: "0 auto", padding: "clamp(3rem, 6rem, 6rem) 1.5rem clamp(2rem, 5rem, 5rem)", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "clamp(0.6rem, 0.6875rem, 0.75rem)", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1rem" }}>
            Überregional tätig
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: "#FFFFFF", lineHeight: 1.1, marginBottom: "1.25rem" }}>
            Ihr überregionaler Bestatter
          </h1>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 1.5rem)", color: "rgba(221,170,42,0.9)", fontStyle: "italic", lineHeight: 1.4, marginBottom: "2rem" }}>
            Wir sind nicht ortsgebunden. Wir kommen zu Ihnen.
          </p>
          <a
            href={`tel:${COMPANY.phoneTel}`}
            className="btn-gold"
          >
            Jetzt anrufen, 24/7
          </a>
        </div>
      </section>

      {/* Intro */}
      <section style={{ padding: "clamp(3rem, 6vw, 6rem) 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <div ref={useFadeIn()} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
                Vogt Bestattungen
              </p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 4vw, 2.75rem)", color: C.navy, lineHeight: 1.15, marginBottom: "1.5rem" }}>
                „Bestatter in der Nähe" sind nicht zwangsläufig Bestatter, die Ihnen auch nahe sind.
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, marginBottom: "1.5rem" }}>
                Wir glauben, dass ein guter Bestatter nicht um die Ecke sein muss, sondern zu Ihnen passt. Leonie Vogt kommt persönlich zu Ihnen, egal ob Sie in Kirchheim, Nürtingen, Göppingen oder darüber hinaus wohnen.
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, marginBottom: "2rem" }}>
                Als überregionaler Bestatter übernehmen wir alle Formalitäten, organisieren die Überführung und gestalten die Trauerfeier ganz nach Ihren Wünschen, ohne Aufpreis für die Anfahrt.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {[
                  "Keine Aufpreise für überregionale Anfahrt",
                  "Persönliche Begleitung durch Leonie Vogt",
                  "24/7 erreichbar, auch nachts und am Wochenende",
                  "Überführung aus ganz Baden-Württemberg",
                  "Alle Bestattungsarten, überall möglich",
                ].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.625rem", fontSize: "0.9375rem", color: C.anthracite }}>
                    <CheckCircle size={16} style={{ color: C.gold, flexShrink: 0 }} /> {item}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <LazyImg
                src={ASSETS.leonieHQ}
                alt="Leonie Vogt – Überregionale Bestatterin"
                style={{ width: "100%", borderRadius: "1rem", objectFit: "cover", objectPosition: "center 15%", aspectRatio: "4/5", maxHeight: "560px", display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Einsatzgebiete */}
      <section style={{ padding: "clamp(3rem, 6vw, 6rem) 1.5rem", background: C.cream }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto", textAlign: "center" }}>
          <div ref={useFadeIn()}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
              Einsatzgebiet
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, lineHeight: 1.15, marginBottom: "1.5rem" }}>
              Wir sind für Sie da – in diesen Regionen und darüber hinaus
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center", marginTop: "2rem" }}>
              {regionen.map(r => (
                <span key={r} style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", background: C.warmWhite, border: `1px solid rgba(221,170,42,0.25)`, borderRadius: "9999px", padding: "0.5rem 1.25rem", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: C.navy }}>
                  <MapPin size={13} style={{ color: C.gold }} /> {r}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Wie es funktioniert */}
      <section style={{ padding: "clamp(3rem, 6vw, 6rem) 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
          <div ref={useFadeIn()} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
              So einfach geht es
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, lineHeight: 1.15 }}>
              Überregionale Bestattung – so funktioniert es
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem" }}>
            {[
              { icon: <Phone size={28} />, title: "1. Anruf", text: "Sie rufen uns an – zu jeder Uhrzeit. Leonie Vogt nimmt persönlich ab." },
              { icon: <Car size={28} />, title: "2. Wir kommen", text: "Wir kommen zu Ihnen, egal wo Sie sich befinden. Keine Aufpreise." },
              { icon: <ClipboardList size={28} />, title: "3. Wir übernehmen", text: "Alle Formalitäten, die Überführung und die Trauerfeier werden von uns organisiert." },
              { icon: <Globe size={28} />, title: "4. Überall möglich", text: "Alle Bestattungsarten sind überregional möglich: Erd-, Feuer-, Baum- und Seebestattung." },
            ].map(step => (
              <div key={step.title} ref={useFadeIn()} style={{ background: C.cream, borderRadius: "1rem", padding: "2rem", textAlign: "center" }}>
                <div style={{ color: C.gold, marginBottom: "1rem", display: "flex", justifyContent: "center" }}>{step.icon}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: "1.25rem", color: C.navy, marginBottom: "0.75rem" }}>{step.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.7 }}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notfall-Banner */}
      <section style={{ padding: "3rem 1.5rem", background: C.navy, textAlign: "center" }}>
        <div style={{ maxWidth: "40rem", margin: "0 auto" }}>
          <Clock size={32} style={{ color: C.gold, margin: "0 auto 1rem" }} />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.5rem, 3vw, 2rem)", color: C.white, marginBottom: "0.75rem" }}>
            Im Trauerfall: Wir sind sofort für Sie da.
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "rgba(255,255,255,0.65)", marginBottom: "2rem" }}>
            Kein Anrufbeantworter, kein Callcenter. Leonie Vogt persönlich, 24 Stunden, 7 Tage die Woche.
          </p>
          <a
            href={`tel:${COMPANY.phoneTel}`}
            className="btn-gold"
          >
            Jetzt anrufen, 24/7
          </a>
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
            <Link href="/bestattungsarten"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Bestattungsarten</span></Link>
            <Link href="/leistungen/ueberfuehrung"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Überführung</span></Link>
            <Link href="/leistungen"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Alle Leistungen</span></Link>
            <Link href="/kontakt"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Kontakt</span></Link>
          </div>
        </div>
      </section>
      <CtaSection heading="Überregionaler Bestatter gesucht?" subtext="Leonie Vogt kommt zu Ihnen – persönlich, kostenlos, unverbindlich." />
    </Layout>
  );
}
