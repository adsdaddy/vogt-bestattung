/**
 * VOGT Bestattungen – Im Trauerfall
 * SEO: "Bestatter Kirchheim Teck", "Bestattung Dettingen", "Trauerfall was tun"
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import { LazyImg } from "../../components/LazyImg";
import SEO, { breadcrumbSchema } from "../../components/SEO";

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

const steps = [
  { num: "01", title: "Sofort anrufen", desc: "Rufen Sie uns an — wir sind 24 Stunden am Tag, 7 Tage die Woche für Sie erreichbar. Kein Anrufbeantworter, kein Callcenter — nur wir persönlich.", icon: "📞" },
  { num: "02", title: "Wir kommen zu Ihnen", desc: "Wir übernehmen die Überführung des Verstorbenen — aus der Wohnung, dem Krankenhaus, dem Pflegeheim oder dem Ausland.", icon: "🚗" },
  { num: "03", title: "Gemeinsame Planung", desc: "In einem persönlichen Gespräch planen wir gemeinsam den Abschied — nach Ihren Wünschen, Ihrer Kultur und Ihrem Budget.", icon: "💬" },
  { num: "04", title: "Behörden & Formalitäten", desc: "Wir kümmern uns um alle Formalitäten: Sterbeurkunde, Benachrichtigung von Behörden, Krankenversicherung und mehr.", icon: "📋" },
  { num: "05", title: "Trauerfeier gestalten", desc: "Ob kirchlich, weltlich oder individuell — wir gestalten eine Trauerfeier, die dem Leben des Verstorbenen gerecht wird.", icon: "🕊️" },
  { num: "06", title: "Nachsorge & Begleitung", desc: "Auch nach der Bestattung sind wir für Sie da — mit Trauerbegleitung, Beratung und einem offenen Ohr.", icon: "💛" },
];

const checklist = [
  "Arzt oder Notarzt benachrichtigen (Todesfeststellung)",
  "Bestattungsunternehmen anrufen — wir übernehmen alles Weitere",
  "Angehörige und enge Freunde informieren",
  "Dokumente bereithalten: Personalausweis, Krankenversicherungskarte",
  "Keine Eile bei der Planung — wir geben Ihnen Zeit",
];

export default function ImTrauerfall() {
  return (
    <Layout>
      <SEO
        title="Im Trauerfall — Was tun? | VOGT Bestattungen Kirchheim Teck"
        description="Was tun wenn jemand stirbt? VOGT Bestattungen begleitet Sie Schritt für Schritt. 24/7 erreichbar in Kirchheim unter Teck, Dettingen und der Teck-Region."
        canonical="/im-trauerfall"
        jsonLd={breadcrumbSchema([
          { name: "Startseite", url: "/" },
          { name: "Im Trauerfall", url: "/im-trauerfall" },
        ])}
      />
      {/* Hero */}
      <section className="relative py-24 px-6 md:px-10 overflow-hidden" style={{ background: C.navy, minHeight: "45vh" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.imgHeartBalloon})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.12 }} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${C.navy} 0%, rgba(13,27,42,0.9) 100%)` }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>Im Trauerfall</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            Wir sind sofort<br /><span style={{ color: C.gold }}>für Sie da.</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto mb-8" style={{ color: "rgba(255,255,255,0.65)" }}>
            Ein Todesfall ist ein Schock. Sie müssen sich um nichts kümmern — rufen Sie uns an, wir übernehmen alles.
          </p>
          <a
            href={`tel:${COMPANY.phoneTel}`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded font-bold text-lg transition-all hover:brightness-110"
            style={{ background: C.gold, color: C.navy, fontFamily: "'Source Sans 3', sans-serif" }}
          >
            📞 {COMPANY.phone} — 24/7
          </a>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Unser Ablauf</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Was passiert nach dem Anruf?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s, i) => {
              const ref = useFadeIn(i * 80);
              return (
                <div key={s.num} ref={ref} className="p-6 rounded-xl" style={{ background: C.white, border: `1px solid ${C.cream}`, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{s.icon}</div>
                    <div>
                      <div className="text-xs font-bold tracking-widest mb-1" style={{ color: C.gold }}>SCHRITT {s.num}</div>
                      <h3 className="text-lg font-bold mb-2" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{s.title}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: C.stone }}>{s.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="py-16 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-3xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Erste Schritte</p>
            <h2 className="text-2xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Was Sie sofort tun können
            </h2>
          </div>
          <div className="space-y-3">
            {checklist.map((item, i) => {
              const ref = useFadeIn(i * 80);
              return (
                <div key={i} ref={ref} className="flex items-start gap-3 p-4 rounded-lg" style={{ background: C.white, border: `1px solid ${C.cream}` }}>
                  <span className="text-lg mt-0.5" style={{ color: C.gold }}>✦</span>
                  <p className="text-sm leading-relaxed" style={{ color: C.anthracite }}>{item}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Image + quote */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div ref={useFadeIn()}>
            <LazyImg src={ASSETS.imgLeafRock} alt="Natur und Stille" className="w-full rounded-2xl object-cover" style={{ maxHeight: "380px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }} />
          </div>
          <div ref={useFadeIn(150)}>
            <blockquote className="text-2xl font-bold italic mb-6" style={{ color: C.white, fontFamily: "'Playfair Display', serif", borderLeft: `3px solid ${C.gold}`, paddingLeft: "1.5rem" }}>
              "Kein Mensch sollte allein durch einen Trauerfall gehen müssen."
            </blockquote>
            <p className="text-base leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
              Leonie Vogt steht Ihnen persönlich zur Seite — von der ersten Sekunde bis zum letzten Abschied und darüber hinaus.
            </p>
            <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm transition-all hover:brightness-110" style={{ background: C.gold, color: C.navy }}>
              📞 Jetzt anrufen
            </a>
          </div>
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="py-14 px-6 text-center" style={{ background: C.warmWhite }}>
        <div ref={useFadeIn()} className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-3" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Häufige Fragen</h2>
          <p className="text-base mb-6" style={{ color: C.stone }}>Antworten auf die wichtigsten Fragen rund um Bestattung und Trauerfall.</p>
          <Link href="/faq">
            <span className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm cursor-pointer transition-all hover:brightness-110" style={{ background: C.navy, color: C.white }}>
              Zu den FAQ →
            </span>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
