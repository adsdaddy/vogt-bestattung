/**
 * VOGT Bestattungen – Trauerbegleitung (Kinder & Erwachsene)
 * SEO: "Trauerbegleitung Kinder Kirchheim Teck", "Trauerbegleitung Bestatter"
 * Design: editorial CSS system — scroll-fade-up, luxury-card, section-label, display-heading
 */
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import { LazyImg } from "../../components/LazyImg";
import SEO, { breadcrumbSchema } from "../../components/SEO";

export default function Trauerbegleitung() {
  return (
    <Layout>
      <SEO
        title="Trauerbegleitung Kinder Kirchheim Teck | VOGT Bestattungen"
        description="Zertifizierte Trauerbegleitung für Kinder & Erwachsene in Dettingen unter Teck und der Teck-Region. Leonie Vogt begleitet Familien einfühlsam und fachkundig. Jetzt Termin anfragen."
        canonical="/trauerbegleitung"
        jsonLd={breadcrumbSchema([
          { name: "Startseite", url: "/" },
          { name: "Trauerbegleitung", url: "/trauerbegleitung" },
        ])}
      />

      {/* -- Hero ------------------------------------------------------- */}
      <section
        className="relative py-28 px-6 md:px-10 overflow-hidden"
        style={{ background: C.navy, minHeight: "52vh" }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${ASSETS.imgWhiteBlossoms})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.1,
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to bottom, ${C.navy} 0%, rgba(13,27,42,0.88) 100%)` }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center animate-hero">
          <p className="section-label mb-4" style={{ color: C.gold }}>Einzigartig in der Region</p>
          <h1 className="display-heading mb-6" style={{ color: C.white }}>
            Trauerbegleitung<br />
            <em style={{ color: C.gold }}>für Kinder & Familien</em>
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto mb-10 animate-hero-delay-2"
            style={{ color: "rgba(255,255,255,0.65)", fontFamily: "'DM Sans', sans-serif" }}
          >
Als zertifizierte Trauerbegleiterin für Kinder begleite ich Familien durch den Verlust — einfühlsam, fachkundig und mit offenem Herzen.
          </p>
          <a
            href={`tel:${COMPANY.phoneTel}`}
            className="btn-gold animate-hero-delay-3"
          >
            Jetzt Gespräch vereinbaren
          </a>
        </div>
      </section>

      {/* -- Kinder ----------------------------------------------------- */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="scroll-fade-left">
            <p className="section-label mb-3">Trauerbegleitung für Kinder</p>
            <h2 className="display-heading mb-6" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", color: C.navy }}>
              Auch Kinder trauern —<br />und brauchen Raum dafür
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}>
              Kinder erleben Trauer anders als Erwachsene — oft intensiver, manchmal stiller. Sie brauchen
              altersgerechte Begleitung, die ihnen hilft, den Verlust zu verstehen und zu verarbeiten.
            </p>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
              Als zertifizierte Trauerbegleiterin für Kinder begleite ich Kinder ab dem Vorschulalter mit kreativen, spielerischen und einfühlsamen Methoden. Erwachsene haben allzu oft das Sensorium verloren, kindgerecht und angepasst an kindliche Vorstellungswelten vom Sterben auf betroffene Kinder zuzugehen.
            </p>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
              Was erzähle ich meinem Kind? Was sage ich vor und was nach einem Sterbefall? Gibt es Dinge, die ich vermeiden sollte? Mit altersgerechter Zuwendung und sachbezogenen Materialien wie Kinderbüchern und Malvorlagen lassen sich viele Fragen selbstverständlich beantworten und der Tod wird natürlich begreifbar.
            </p>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
              Bitte lassen Sie auch Ihren Kindern die Möglichkeit des Abschieds. Kinder wollen die Welt entdecken — und da gehört die Welt der Toten nun mal dazu. Lassen Sie mich Ihnen helfen, Ihre Kinder <strong>TRAUERMUTIG</strong> für das Leben zu machen.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
              Gemeinsam mit den Eltern oder Bezugspersonen schaffe ich einen sicheren Raum, in dem Trauer
              sein darf — ohne Druck, ohne Zeitlimit.
            </p>
            <div className="flex flex-col gap-3">
              {[
                "Einzelbegleitung für Kinder ab 3 Jahren",
                "Familienbegleitung nach Verlust",
                "Schulische Trauerbegleitung auf Anfrage",
                "Zertifiziert nach anerkannten Standards",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm" style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}>
                  <span style={{ color: C.gold }}>✦</span> {item}
                </div>
              ))}
            </div>
          </div>
          <div className="scroll-fade-right">
            <LazyImg
              src={ASSETS.trosttiger}
              alt="Trosttiger — individuelles Trauerbegleitungs-Angebot für Kinder von VOGT Bestattungen"
              className="w-full rounded-2xl object-cover hover-reveal"
              style={{ maxHeight: "480px", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}
              width="600"
              height="480"
            />
          </div>
        </div>
      </section>

      {/* -- Erwachsene ------------------------------------------------- */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="scroll-fade-left">
            <LazyImg
              src={ASSETS.treffTrauermutige}
              alt="Treffen für Trauermutige — offene Trauergruppe von VOGT Bestattungen in Dettingen unter Teck"
              className="w-full rounded-2xl object-cover hover-reveal"
              style={{ maxHeight: "420px", boxShadow: "0 20px 60px rgba(0,0,0,0.08)" }}
              width="600"
              height="420"
            />
          </div>
          <div className="scroll-fade-right">
            <p className="section-label mb-3">Trauerbegleitung für Erwachsene</p>
            <h2 className="display-heading mb-6" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", color: C.navy }}>
              Trauer braucht Zeit —<br />und Begleitung
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}>
              Trauer ist keine Krankheit — aber sie kann überwältigen. Manchmal hilft es, jemanden an der
              Seite zu haben, der zuhört, ohne zu urteilen.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
              Ich begleite Sie in Einzelgesprächen, bei der Gestaltung von Ritualen oder einfach als
              Gesprächspartnerin — in Dettingen, Kirchheim oder bei Ihnen zu Hause.
            </p>
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="btn-ghost-dark"
            >
              Erstes Gespräch vereinbaren
            </a>
          </div>
        </div>
      </section>

      {/* -- HERZLICHT-Treff -------------------------------------------- */}
      <section id="herzlicht" className="py-24 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 scroll-fade-up">
            <p className="section-label mb-3">Offene Trauergruppe</p>
            <h2 className="display-heading mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: C.navy }}>
              HERZLICHT-Treff
            </h2>
            <p className="text-base max-w-2xl mx-auto" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
              Der HERZLICHT-Treff ist eine offene Trauergruppe für Menschen, die einen geliebten Menschen
              verloren haben. Keine Anmeldung nötig — einfach kommen.
            </p>
          </div>

          {/* Was HERZLICHT NICHT ist */}
          <div className="grid sm:grid-cols-3 gap-4 mb-12 scroll-fade-up">
            {[
              { label: "KEINE VORSTELLUNGSRUNDE", sub: "Du musst dich nicht vorstellen oder erklären." },
              { label: "KEIN SITZEN IM KREIS", sub: "Kein Stuhlkreis, keine Gruppentherapie." },
              { label: "NIEMAND MUSS REDEN", sub: "Du kannst einfach da sein — so wie du bist." },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl p-6 text-center"
                style={{ background: C.cream, border: `1px solid rgba(221,170,42,0.15)` }}
              >
                <p
                  className="text-xs font-bold tracking-widest mb-2"
                  style={{ color: C.gold, fontFamily: "'DM Sans', sans-serif" }}
                >
                  {item.label}
                </p>
                <p className="text-sm" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
                  {item.sub}
                </p>
              </div>
            ))}
          </div>

          {/* Termin + Ort */}
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div className="luxury-card p-8 text-center scroll-scale-in hover-lift">
              <div className="section-label mb-4">Wann</div>
              <p
                className="mb-1"
                style={{ color: C.navy, fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.4rem" }}
              >
                2. Freitag des Monats
              </p>
              <p className="text-sm mb-1" style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}>17:00 – 19:00 Uhr</p>
              <div
                className="text-xs px-3 py-1 rounded-full inline-block mt-2"
                style={{ background: "rgba(221,170,42,0.12)", border: "1px solid rgba(221,170,42,0.3)", color: C.gold, fontFamily: "'DM Sans', sans-serif" }}
              >
                Aktueller Termin auf Anfrage
              </div>
            </div>
            <div className="luxury-card p-8 text-center scroll-scale-in hover-lift">
              <div className="section-label mb-4">Wo</div>
              <p
                className="mb-1"
                style={{ color: C.navy, fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.4rem" }}
              >
                Studio farbtastisch
              </p>
              <p className="text-sm mb-1" style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}>Kirchheimer Straße 83</p>
              <p className="text-sm" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>73265 Dettingen unter Teck</p>
            </div>
          </div>

          <div className="rounded-2xl p-8 text-center scroll-fade-up" style={{ background: C.cream }}>
            <p className="text-base mb-2" style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}>
              <strong>Keine Anmeldung erforderlich.</strong> Einfach vorbeikommen — mit Getränken und guter Musik in einer einladenden Atmosphäre.
            </p>
            <p className="text-sm mb-6" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
              Bei Fragen zum nächsten Termin oder für weitere Informationen rufen Sie uns gerne an.
            </p>
            <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold">
              Mehr Informationen
            </a>
          </div>
        </div>
      </section>

       {/* -- Hospizdienst Kirchheim ------------------------------------- */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-5xl mx-auto">
          <div className="scroll-fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "3rem", alignItems: "center" }}>
            <div>
              <p className="section-label mb-3">Weitere Trauerbegleitung</p>
              <h2 className="display-heading mb-6" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", color: C.navy }}>
                Hospizdienst Kirchheim
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}>
                Der Hospizdienst Kirchheim bietet verschiedene Angebote für trauernde Menschen an. Qualifizierte Trauerbegleiter:innen unterstützen und stärken auf dem individuellen Weg durch die Trauer, in verschiedenen Gruppenangeboten sowie bei Bedarf auch in Trauereinzelgesprächen.
              </p>
              <p className="text-base leading-relaxed mb-4" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
                Alle Angebote sind kostenfrei, überkonfessionell und alle Mitarbeitenden unterliegen der Schweigepflicht.
              </p>
              <div className="flex flex-col gap-2 mt-6" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: C.anthracite }}>
                <div className="flex items-center gap-2"><span style={{ color: C.gold }}>✦</span> Alleenstr. 74, 73230 Kirchheim</div>
                <div className="flex items-center gap-2"><span style={{ color: C.gold }}>✦</span> Tel. 07021 9209227</div>
                <div className="flex items-center gap-2"><span style={{ color: C.gold }}>✦</span>
                  <a href="mailto:info@hospiz-kirchheim.de" style={{ color: C.navy, textDecoration: "underline" }}>info@hospiz-kirchheim.de</a>
                </div>
                <div className="flex items-center gap-2"><span style={{ color: C.gold }}>✦</span>
                  <a href="https://www.hospiz-kirchheim.de" target="_blank" rel="noopener noreferrer" style={{ color: C.navy, textDecoration: "underline" }}>www.hospiz-kirchheim.de</a>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <a href="https://www.hospiz-kirchheim.de" target="_blank" rel="noopener noreferrer"
                style={{ display: "block", background: C.white, borderRadius: "1.25rem", padding: "2.5rem 2rem", boxShadow: "0 8px 32px rgba(13,27,42,0.08)", border: `1px solid ${C.cream}`, textDecoration: "none", maxWidth: "320px", width: "100%" }}
              >
                <LazyImg
                  src={ASSETS.hospizdienstLogoSmall}
                  alt="Hospizdienst Kirchheim Teck"
                  style={{ width: "100%", maxWidth: "240px", display: "block", margin: "0 auto", objectFit: "contain" }}
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* -- Editorial Quote ------------------------------------------ */}
      <section className="py-20 px-6 text-center" style={{ background: C.navy }}>
        <div className="max-w-3xl mx-auto scroll-fade-up">
          <div className="divider-gold mb-10" />
          <blockquote className="editorial-quote mb-6" style={{ color: C.white }}>
            "Trauer ist Liebe, die keinen Ort mehr hat.<br />
            <em style={{ color: C.gold }}>Ich helfe ihr, einen zu finden.</em>"
          </blockquote>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
            — Leonie Vogt, Bestatterin & zertifizierte Trauerbegleiterin
          </p>
          <div className="divider-gold mt-10" />
        </div>
      </section>

      {/* -- CTA -------------------------------------------------------- */}
      <section className="py-20 px-6 text-center" style={{ background: C.warmWhite }}>
        <div className="max-w-xl mx-auto scroll-fade-up">
          <p className="section-label mb-3">Sprechen Sie mit uns</p>
          <h2 className="display-heading mb-4" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy }}>
            Das erste Gespräch ist kostenlos
          </h2>
          <p className="text-base mb-8" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
            Per Telefon, WhatsApp oder persönlich — unverbindlich und vertraulich.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold">
              Anrufen
            </a>
            <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
