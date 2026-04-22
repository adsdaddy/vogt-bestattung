/**
 * VOGT Bestattungen – Trauerbegleitung (Kinder & Erwachsene)
 * SEO: "Trauerbegleitung Kinder Kirchheim Teck", "Trauerbegleitung Bestatter"
 * UNIQUE SELLING POINT: Einziger Anbieter zertifizierter Kindertrauerbegleitung im Umkreis
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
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

export default function Trauerbegleitung() {
  return (
    <Layout>
      <SEO
        title="Trauerbegleitung Kinder Kirchheim Teck | VOGT Bestattungen"
        description="Zertifizierte Trauerbegleitung für Kinder & Erwachsene in Kirchheim unter Teck — einzigartig in der Region. Leonie Vogt begleitet Familien mit Herz. Jetzt Termin anfragen."
        canonical="/trauerbegleitung"
        jsonLd={breadcrumbSchema([
          { name: "Startseite", url: "/" },
          { name: "Trauerbegleitung", url: "/trauerbegleitung" },
        ])}
      />
      {/* Hero */}
      <section className="relative py-24 px-6 md:px-10 overflow-hidden" style={{ background: C.navy, minHeight: "50vh" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.imgWhiteBlossoms})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.12 }} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${C.navy} 0%, rgba(13,27,42,0.9) 100%)` }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4" style={{ background: "rgba(221,170,42,0.15)", border: `1px solid ${C.gold}`, color: C.gold }}>
            ★ Einzigartig in der Region
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            Trauerbegleitung<br /><span style={{ color: C.gold }}>für Kinder & Familien</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto mb-8" style={{ color: "rgba(255,255,255,0.65)" }}>
            Als einzige zertifizierte Trauerbegleiterin für Kinder im Umkreis von Kirchheim unter Teck begleite ich Familien durch den Verlust — mit Einfühlungsvermögen und Fachkompetenz.
          </p>
          <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-8 py-4 rounded font-bold text-base transition-all hover:brightness-110" style={{ background: C.gold, color: C.navy }}>
            📞 Jetzt Gespräch vereinbaren
          </a>
        </div>
      </section>

      {/* Kinder section */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div ref={useFadeIn()}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>Trauerbegleitung für Kinder</p>
            <h2 className="text-3xl font-bold mb-6" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Auch Kinder trauern — und brauchen Raum dafür
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.anthracite }}>
              Kinder erleben Trauer anders als Erwachsene — oft intensiver, manchmal stiller. Sie brauchen altersgerechte Begleitung, die ihnen hilft, den Verlust zu verstehen und zu verarbeiten.
            </p>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.stone }}>
              Als zertifizierte Trauerbegleiterin für Kinder bin ich die einzige spezialisierte Fachkraft im Umkreis von Kirchheim unter Teck. Ich begleite Kinder ab dem Vorschulalter mit kreativen, spielerischen und einfühlsamen Methoden.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: C.stone }}>
              Gemeinsam mit den Eltern oder Bezugspersonen schaffe ich einen sicheren Raum, in dem Trauer sein darf — ohne Druck, ohne Zeitlimit.
            </p>
            <div className="flex flex-col gap-2">
              {["Einzelbegleitung für Kinder ab 3 Jahren", "Familienbegleitung nach Verlust", "Schulische Trauerbegleitung auf Anfrage", "Zertifiziert nach anerkannten Standards"].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm" style={{ color: C.anthracite }}>
                  <span style={{ color: C.gold }}>✦</span> {item}
                </div>
              ))}
            </div>
          </div>
          <div ref={useFadeIn(150)}>
            <img src={ASSETS.imgWhiteBlossoms} alt="Trauerbegleitung für Kinder" className="w-full rounded-2xl object-cover" style={{ maxHeight: "480px", boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }} loading="lazy" />
          </div>
        </div>
      </section>

      {/* Erwachsene */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div ref={useFadeIn()}>
            <img src={ASSETS.imgPoppyField} alt="Trauerbegleitung Erwachsene" className="w-full rounded-2xl object-cover" style={{ maxHeight: "420px", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }} loading="lazy" />
          </div>
          <div ref={useFadeIn(150)}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>Trauerbegleitung für Erwachsene</p>
            <h2 className="text-3xl font-bold mb-6" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Trauer braucht Zeit — und Begleitung
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.anthracite }}>
              Trauer ist keine Krankheit — aber sie kann überwältigen. Manchmal hilft es, jemanden an der Seite zu haben, der zuhört, ohne zu urteilen.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: C.stone }}>
              Ich begleite Sie in Einzelgesprächen, bei der Gestaltung von Ritualen oder einfach als Gesprächspartnerin — in Dettingen, Kirchheim oder bei Ihnen zu Hause.
            </p>
            <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm transition-all hover:brightness-110" style={{ background: C.navy, color: C.white }}>
              📞 Erstes Gespräch vereinbaren
            </a>
          </div>
        </div>
      </section>

      {/* HERZLICHT-Treff */}
      <section id="herzlicht" className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-5xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-14">
            <p className="section-label mb-2">Offene Trauergruppe</p>
            <h2 className="display-heading mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              HERZLICHT-Treff
            </h2>
            <p className="text-base max-w-2xl mx-auto" style={{ color: C.stone }}>
              Der HERZLICHT-Treff ist eine offene Trauergruppe für Menschen, die einen geliebten Menschen verloren haben. Kein Anmeldung nötig — einfach kommen.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {[
              { date: "Do, 08. Mai 2025",    time: "18:00 – 19:30 Uhr", location: "Dettingen unter Teck" },
              { date: "Do, 05. Juni 2025",   time: "18:00 – 19:30 Uhr", location: "Dettingen unter Teck" },
              { date: "Do, 03. Juli 2025",   time: "18:00 – 19:30 Uhr", location: "Dettingen unter Teck" },
              { date: "Do, 07. Aug. 2025",   time: "18:00 – 19:30 Uhr", location: "Dettingen unter Teck" },
              { date: "Do, 04. Sept. 2025",  time: "18:00 – 19:30 Uhr", location: "Dettingen unter Teck" },
              { date: "Do, 02. Okt. 2025",   time: "18:00 – 19:30 Uhr", location: "Dettingen unter Teck" },
            ].map((t, i) => {
              const ref = useFadeIn(i * 70);
              return (
                <div
                  key={t.date}
                  ref={ref}
                  className="luxury-card p-6"
                >
                  <div className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>Nächster Termin</div>
                  <div className="text-lg mb-1" style={{ color: C.navy, fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.25rem" }}>{t.date}</div>
                  <div className="text-sm mb-2" style={{ color: C.anthracite }}>🕕 {t.time}</div>
                  <div className="text-sm" style={{ color: C.stone }}>📍 {t.location}</div>
                </div>
              );
            })}
          </div>

          <div ref={useFadeIn()} className="rounded-2xl p-8 text-center" style={{ background: C.cream, border: `1px solid ${C.cream}` }}>
            <p className="text-base mb-2" style={{ color: C.anthracite }}>
              <strong>Keine Anmeldung erforderlich.</strong> Der Treff findet monatlich am ersten Donnerstag statt.
            </p>
            <p className="text-sm mb-6" style={{ color: C.stone }}>Bei Fragen zum genauen Ort oder für weitere Informationen rufen Sie uns gerne an.</p>
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all hover:brightness-110 hover:-translate-y-0.5"
              style={{ background: C.gold, color: C.navy, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em", boxShadow: "0 4px 16px rgba(221,170,42,0.35)" }}
            >
              📞 Mehr Informationen
            </a>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 px-6 text-center" style={{ background: C.navy }}>
        <div ref={useFadeIn()} className="max-w-2xl mx-auto">
          <blockquote className="text-2xl font-bold italic mb-6" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            "Trauer ist Liebe, die keinen Ort mehr hat. Ich helfe ihr, einen zu finden."
          </blockquote>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>— Leonie Vogt, Bestatterin & zertifizierte Trauerbegleiterin</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center" style={{ background: C.warmWhite }}>
        <div ref={useFadeIn()} className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-3" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Sprechen Sie mit uns</h2>
          <p className="text-base mb-6" style={{ color: C.stone }}>Das erste Gespräch ist kostenlos und unverbindlich — per Telefon, WhatsApp oder persönlich.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm transition-all hover:brightness-110" style={{ background: C.gold, color: C.navy }}>
              📞 Anrufen
            </a>
            <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm transition-all hover:bg-navy/10" style={{ border: `1px solid ${C.navy}`, color: C.navy }}>
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
