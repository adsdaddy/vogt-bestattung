/**
 * VOGT Bestattungen – Im Trauerfall
 * SEO: "Bestatter Kirchheim Teck", "Bestattung Dettingen", "Trauerfall was tun"
 * Content: Vollständig aus alter Website übernommen + erweitert
 */
import { useEffect, useRef } from "react";
import { Phone, Car, MessageCircle, ClipboardList, Feather, Heart } from "lucide-react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import { LazyImg } from "../../components/LazyImg";
import SEO, { breadcrumbSchema } from "../../components/SEO";
import CtaSection from "../../components/CtaSection";

function useFadeIn(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    // Set initial state only after mount to avoid SSR/hydration mismatch
    el.style.opacity = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; }, delay);
        obs.disconnect();
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    // If already in viewport on mount, reveal immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setTimeout(() => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; }, delay);
    } else {
      obs.observe(el);
    }
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const steps = [
  { num: "01", title: "Sofort anrufen", desc: "Rufen Sie uns an, Wir sind 24 Stunden am Tag, 7 Tage die Woche für Sie erreichbar. Kein Anrufbeantworter, kein Callcenter, nur wir persönlich.", Icon: Phone },
  { num: "02", title: "Wir kommen zu Ihnen", desc: "Wir übernehmen die Überführung des Verstorbenen, aus der Wohnung, dem Krankenhaus, dem Pflegeheim oder dem Ausland.", Icon: Car },
  { num: "03", title: "Gemeinsame Planung", desc: "In einem persönlichen Gespräch planen wir gemeinsam den Abschied, nach Ihren Wünschen, Ihrer Kultur und Ihrem Budget.", Icon: MessageCircle },
  { num: "04", title: "Behörden & Formalitäten", desc: "Wir kümmern uns um alle Formalitäten: Sterbeurkunde, Benachrichtigung von Behörden, Krankenversicherung und mehr.", Icon: ClipboardList },
  { num: "05", title: "Trauerfeier gestalten", desc: "Ob kirchlich, weltlich oder ganz persönlich, wir gestalten eine Feier, die zu dem Menschen passt, der gegangen ist.", Icon: Feather },
  { num: "06", title: "Nachsorge & Begleitung", desc: "Auch nach der Bestattung sind wir für Sie da, mit Trauerbegleitung, Beratung und einem offenen Ohr.", Icon: Heart },
];

const checklist = [
  "Arzt oder Notarzt benachrichtigen (Todesfeststellung)",
  "Bestattungsunternehmen anrufen, Wir übernehmen alles Weitere",
  "Angehörige und enge Freunde informieren",
  "Dokumente bereithalten: Personalausweis, Krankenversicherungskarte",
  "Keine Eile bei der Planung, Wir geben Ihnen Zeit",
];

const leistungen = [
  {
    heading: "Organisation & Formalitäten",
    items: [
      "Regelung der notwendigen Formalitäten",
      "Besprechung der wichtigen Abläufe und Entscheidungen",
      "Fachgerechte Versorgung des Verstorbenen",
      "Möglichkeit zur persönlichen Abschiednahme",
      "Transport und Überführung von Verstorbenen – auch ins Ausland",
      "Beratung hinsichtlich Bestattungsformen, Organisation und Umsetzung",
    ],
  },
  {
    heading: "Trauerfeier",
    items: [
      "Unterstützung bei der Organisation der Trauerfeier",
      "Klärung von Termin, Ort und Ablauf",
      "Kontakt zu Pfarrer:in oder Trauerredner:in",
      "Musikalische Umrahmung (live oder per Einspielung)",
      "Blumenschmuck und Dekoration (am Grab / in der Trauerhalle)",
      "Unterstützung bei der Bewirtung der Trauergäste",
    ],
  },
  {
    heading: "Trauerdruck & Kommunikation",
    items: [
      "Todesanzeige (Gestaltung und Veröffentlichung)",
      "Trauerkarten und Danksagungskarten nach Ihren Wünschen",
      "Information über zu erledigende Aufgaben: Verträge, Versicherungen, Renten, Mitgliedschaften, Digitaler Nachlass",
      "Informationen und Kontakte hinsichtlich Nachlassregelung und Haushaltsauflösung",
    ],
  },
];

export default function ImTrauerfall() {
  return (
    <Layout>
      <SEO
        title="Im Trauerfall, Was tun? | VOGT Bestattungen Kirchheim Teck"
        description="Was tun wenn jemand stirbt? VOGT Bestattungen begleitet Sie Schritt für Schritt. 24/7 erreichbar in Kirchheim unter Teck, Dettingen und der Teck-Region."
        canonical="/im-trauerfall"
        jsonLd={breadcrumbSchema([
          { name: "Startseite", url: "/" },
          { name: "Im Trauerfall", url: "/im-trauerfall" },
        ])}
      />

      {/* Hero */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(30vh, 40vh, 47vh)",
          backgroundImage: `url(${ASSETS.imgHeartBalloon})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,27,42,0.88) 0%, rgba(13,27,42,0.60) 100%)" }} />
        <div style={{ position: "relative", zIndex: 10, maxWidth: "56rem", margin: "0 auto", padding: "clamp(3rem, 6rem, 6rem) 1.5rem clamp(2rem, 5rem, 5rem)", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "clamp(0.6rem, 0.6875rem, 0.75rem)", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1rem" }}>
            Im Trauerfall
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: C.white, lineHeight: 1.1, marginBottom: "1.25rem" }}>
            Wir sind sofort für Sie da.
          </h1>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 1.5rem)", color: C.gold, fontStyle: "italic", lineHeight: 1.4, marginBottom: "2rem" }}>
            Ein Anruf genügt. Wir übernehmen alles.
          </p>
          <a
            href={`tel:${COMPANY.phoneTel}`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded font-bold text-lg transition-all hover:brightness-110"
            style={{ background: C.gold, color: C.navy, fontFamily: "'DM Sans', sans-serif" }}
          >
            <Phone size={16} className="inline-block mr-1.5" style={{ verticalAlign: "middle" }} />{COMPANY.phone}, 24/7
          </a>
        </div>
      </section>

      {/* Sterbefall – Was tun? (aus alter Website) */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-4xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Sterbefall – Was tun?</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Wenn ein Mensch verstirbt
            </h2>
            <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: C.stone }}>
              Wenn ein Mensch verstirbt, stellt Sie das vor eine schwierige und belastende Situation.
              In solch einem Moment sind Papiere und Prozeduren das letzte, das Ihnen in den Kopf kommt.
              Deshalb möchten wir Ihnen bereits im Vorfeld ein paar wichtige Hinweise mitgeben.
            </p>
          </div>

          <div ref={useFadeIn(100)} className="rounded-2xl p-8 mb-8" style={{ background: C.navy, color: C.white }}>
            <h3 className="text-xl font-bold mb-4" style={{ color: C.gold, fontFamily: "'Playfair Display', serif" }}>
              Rufen Sie zuerst über die 112 den Notarzt an.
            </h3>
            <p className="text-base leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.75)" }}>
              Nur der:die Notärzt:in kann und darf den Tod eines Menschen mit Sicherheit feststellen.
              Bitte denken Sie daran, dass der Notruf bestimmte Informationen enthalten sollte:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "Wer ist verstorben?",
                "Wo ist es passiert?",
                "Was genau ist passiert?",
                "Wer meldet den Fall?",
                "Warten auf Rückfragen",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "rgba(255,255,255,0.07)" }}>
                  <span style={{ color: C.gold, fontSize: "1rem" }}>✦</span>
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>{item}</span>
                </div>
              ))}
            </div>
            <p className="text-sm mt-6" style={{ color: "rgba(255,255,255,0.6)" }}>
              Nach Feststellung des Todes stellt Ihr Arzt eine Todesbescheinigung aus. Diese verbleibt beim Verstorbenen.
              Im Anschluss kontaktieren Sie uns, Wir sind zu jeder Tages- und Nachtzeit für Sie erreichbar.
            </p>
          </div>

          <div ref={useFadeIn(200)} className="rounded-2xl p-8" style={{ background: C.white, border: `1px solid ${C.cream}` }}>
            <h3 className="text-xl font-bold mb-4" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Gesetzliche Vorgaben in Baden-Württemberg
            </h3>
            <div className="space-y-3">
              {[
                "Verstorbene dürfen nach gesetzlicher Regelung in Baden-Württemberg bis zu 36 Stunden zu Hause bleiben.",
                "Danach müssen sie vom Bestatter in geeignete Räumlichkeiten beim Bestattungsinstitut oder auf dem Friedhof überführt werden.",
                "Die Bestattung darf frühestens nach 48 Stunden erfolgen.",
                "Die Bestattung soll spätestens 6 - 10 Werktage nach Todeseintritt erfolgt sein (Genehmigungen für Verlängerung möglich).",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span style={{ color: C.gold, marginTop: "2px", flexShrink: 0 }}>✦</span>
                  <p className="text-sm leading-relaxed" style={{ color: C.anthracite }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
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
                    <div className="flex items-center justify-center rounded-full flex-shrink-0" style={{ width: "2.5rem", height: "2.5rem", background: "rgba(221,170,42,0.1)" }}>
                      <s.Icon size={18} style={{ color: C.gold }} />
                    </div>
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

      {/* Unsere Leistungen (aus alter Website – vollständige Liste) */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-5xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Was wir für Sie tun</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Unsere Leistungen im Trauerfall
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: C.stone }}>
              Wir sind da, wenn Sie uns brauchen und kümmern uns um alles.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {leistungen.map((group, gi) => {
              const ref = useFadeIn(gi * 100);
              return (
                <div key={gi} ref={ref} className="rounded-2xl p-7" style={{ background: C.white, border: `1px solid rgba(221,170,42,0.15)`, boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                  <h3 className="text-base font-bold mb-5 pb-3" style={{ color: C.navy, fontFamily: "'Playfair Display', serif", borderBottom: `1px solid ${C.cream}` }}>
                    {group.heading}
                  </h3>
                  <ul className="space-y-3">
                    {group.items.map((item, ii) => (
                      <li key={ii} className="flex items-start gap-2">
                        <span style={{ color: C.gold, marginTop: "3px", flexShrink: 0, fontSize: "0.65rem" }}>✦</span>
                        <span className="text-sm leading-relaxed" style={{ color: C.anthracite }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <div ref={useFadeIn(300)} className="mt-10 text-center">
            <p className="text-sm mb-4" style={{ color: C.stone }}>
              Darüber hinaus bieten wir Ihnen Trauerbegleitung, speziell auch für Kinder.
            </p>
            <Link href="/trauerbegleitung">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm cursor-pointer transition-all hover:brightness-110" style={{ background: C.navy, color: C.white }}>
                Zur Trauerbegleitung →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="py-16 px-6 md:px-10" style={{ background: C.warmWhite }}>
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
              Leonie Vogt steht Ihnen persönlich zur Seite, von der ersten Sekunde bis zum letzten Abschied und darüber hinaus.
            </p>
            <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm transition-all hover:brightness-110" style={{ background: C.gold, color: C.navy }}>
              <Phone size={15} className="inline-block mr-1.5" style={{ verticalAlign: "middle" }} /> Jetzt anrufen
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
      <CtaSection />
    </Layout>
  );
}
