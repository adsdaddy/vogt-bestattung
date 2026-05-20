import CtaSection from "../../components/CtaSection";
/*
 * VOGT Bestattungen - Leistung: Trauerrede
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

export default function LeistungenTrauerrede() {
  const r1 = useReveal(0);
  const r2 = useReveal(100);
  const r3 = useReveal(200);
  const r5 = useReveal(400);

  return (
    <Layout>
      <SEO
        title="Trauerrede | VOGT Bestattungen"
        description="Persönliche Worte, die das Leben würdigen und den Hinterbliebenen Trost spenden."
        canonical="/leistungen/trauerrede"
      />

      {/* HERO */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(30vh, 40vh, 47vh)",
          backgroundImage: `url(${ASSETS.leistungenTrauerrede})`,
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
              Trauerrede
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 1.5rem)", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
              Worte, die das Wesen eines Menschen widerspiegeln
            </p>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={{ padding: "4rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
          <div ref={r2}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "1.0625rem", color: C.stone, lineHeight: 1.8, marginBottom: "2rem", borderLeft: `4px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
              Es ist mir eine Herzensangelegenheit, Sie nicht nur als Bestatterin zu begleiten. Unter meinem Projekt Seelenklang_Worte bin ich jederzeit bereit, als Ihre freie Rednerin die passenden Worte für einen würdevollen Abschied zu finden.
            </p>

            <div style={{ height: "2px", width: "60px", background: C.gold, margin: "2rem 0" }} />

            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.navy, marginBottom: "1rem" }}>
              Meine Arbeit ist eine Berufung
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "2rem" }}>
              Für mich ist meine Arbeit eine Berufung. Es ist jedes Mal ein besonderer Moment, wenn ich durch Ihre Erzählungen den verstorbenen Menschen ein Stück weit kennenlernen darf. Da jeder Mensch, den ich begleiten darf, auch für mich einen persönlichen Abschied bedeutet, hilft mir dieses Wissen sehr: Zu wissen, wer der Mensch war, um den ich mich kümmere, macht meine Arbeit erst vollständig.
            </p>

            <div style={{ background: C.navy, color: C.white, padding: "1.875rem", marginBottom: "2rem", borderLeft: `6px solid ${C.gold}` }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.125rem", color: C.gold, marginTop: 0, marginBottom: "0.75rem" }}>
                Bestatterunabhängige Begleitung
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.6, margin: 0 }}>
                Ganz gleich, für welches Bestattungshaus Sie sich entscheiden: Sie können mich jederzeit und unabhängig als freie Rednerin für Ihre Abschiedsfeier buchen. Fragen Sie Ihren Bestatter einfach nach einer Begleitung durch Seelenklang_Worte.
              </p>
            </div>

            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.navy, marginBottom: "1rem" }}>
              Die Liebe zum geschriebenen Wort
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "2rem" }}>
              Schon als Kind liebte ich es zu schreiben und Geschichten lebendig wirken zu lassen. In der Schule konnte ich bereits den ersten Platz mit einer eigenen Geschichte und deren Vortrag gewinnen. Wenn ich heute eine Rede halte und die Abschiedszeremonie leite, ist es mir wichtig, dass Raum für echte Menschlichkeit bleibt.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "2rem" }}>
              Bei mir gibt es einen "Special Effekt": Man darf niesen, man darf husten. Ein Abschied darf echt sein, mit allem, was dazugehört.
            </p>

            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.navy, marginBottom: "1rem" }}>
              Trauermut für unsere Kinder
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "2rem" }}>
              Ein Thema liegt mir besonders am Herzen: Lassen Sie Ihren Kindern die Möglichkeit des Abschieds. Ich beziehe Kinder sowohl im Vorfeld als auch während der Abschiedsfeier aktiv mit ein. Kinder wollen die Welt entdecken - und die Welt der Toten gehört von Beginn an dazu.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, marginBottom: "2rem" }}>
              Lassen Sie mich Ihnen helfen, Ihre Kinder TRAUERMUTIG für das Leben zu machen. Denn Trauer bedeutet weit mehr als nur den Abschied durch den Tod.
            </p>

            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.6, fontStyle: "italic" }}>
              Danke für Ihr Vertrauen in meine Worte und meine Begleitung.
            </p>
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
            Fragen zur Trauerrede?
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.75, marginBottom: "2rem" }}>
            Worte, die das Wesen eines Menschen widerspiegeln und den Abschied lebendig werden lassen.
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
            <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.875rem" }}>
              <div style={{ display: "flex", gap: "0.125rem" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={C.gold} stroke={C.gold} />
                ))}
              </div>
              <span style={{ fontWeight: 600, color: C.white }}>5.0</span>
              <span style={{ color: "rgba(255,255,255,0.7)" }}>Google Bewertung</span>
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
            <Link href="/leistungen/trauerfeier"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Trauerfeier</span></Link>
            <Link href="/trauerbegleitung"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Trauerbegleitung</span></Link>
            <Link href="/ueber-mich"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Über Leonie Vogt</span></Link>
            <Link href="/leistungen/bestattung"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Bestattung</span></Link>
            <Link href="/bewertungen"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Bewertungen</span></Link>
          </div>
        </div>
      </section>
      <CtaSection />
    </Layout>
  );
}
