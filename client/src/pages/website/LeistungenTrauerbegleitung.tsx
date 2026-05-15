import CtaSection from "../../components/CtaSection";
/*
 * VOGT Bestattungen - Leistung: Trauerbegleitung
 * 100% Text aus HTML-Template ubernommen
 */
import { useEffect, useRef } from "react";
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
          minHeight: "clamp(30vh, 40vh, 47vh)",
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
      <CtaSection />
    </Layout>
  );
}
