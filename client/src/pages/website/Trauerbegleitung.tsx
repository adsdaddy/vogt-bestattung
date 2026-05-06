/**
 * VOGT Bestattungen – Trauerbegleitung (Kinder & Erwachsene)
 * SEO: "Trauerbegleitung Kinder Kirchheim Teck", "Trauerbegleitung Bestatter"
 * Design: editorial CSS system — scroll-fade-up, luxury-card, section-label, display-heading
 */
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO, { breadcrumbSchema } from "../../components/SEO";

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

      {/* ── Hero ─────────────────────────────────────────────────────── */}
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
            Als einzige zertifizierte Trauerbegleiterin für Kinder im Umkreis von Kirchheim unter Teck
            begleite ich Familien durch den Verlust — mit Einfühlungsvermögen und Fachkompetenz.
          </p>
          <a
            href={`tel:${COMPANY.phoneTel}`}
            className="btn-gold animate-hero-delay-3"
          >
            Jetzt Gespräch vereinbaren
          </a>
        </div>
      </section>

      {/* ── Kinder ───────────────────────────────────────────────────── */}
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
              Als zertifizierte Trauerbegleiterin für Kinder bin ich die einzige spezialisierte Fachkraft
              im Umkreis von Kirchheim unter Teck. Ich begleite Kinder ab dem Vorschulalter mit kreativen,
              spielerischen und einfühlsamen Methoden.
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
            <img
              src={ASSETS.trosttiger}
              alt="Trosttiger — individuelles Trauerbegleitungs-Angebot für Kinder von VOGT Bestattungen"
              className="w-full rounded-2xl object-cover hover-reveal"
              style={{ maxHeight: "480px", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}
              loading="lazy"
              width="600"
              height="480"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* ── Erwachsene ───────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="scroll-fade-left">
            <img
              src={ASSETS.treffTrauermutige}
              alt="Treffen für Trauermutige — offene Trauergruppe von VOGT Bestattungen in Dettingen unter Teck"
              className="w-full rounded-2xl object-cover hover-reveal"
              style={{ maxHeight: "420px", boxShadow: "0 20px 60px rgba(0,0,0,0.08)" }}
              loading="lazy"
              width="600"
              height="420"
              decoding="async"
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

      {/* ── HERZLICHT-Treff ──────────────────────────────────────────── */}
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

          <div className="flex justify-center mb-12">
            <div className="luxury-card p-8 max-w-sm w-full text-center scroll-scale-in hover-lift">
              <div className="section-label mb-4">Nächster Termin</div>
              <div
                className="mb-2"
                style={{ color: C.navy, fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.5rem" }}
              >
                Demnächst
              </div>
              <div className="text-sm mb-1" style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}>18:00 – 19:30 Uhr</div>
              <div className="text-sm mb-4" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>Dettingen unter Teck</div>
              <div
                className="text-xs px-3 py-1 rounded-full inline-block"
                style={{ background: "rgba(221,170,42,0.12)", border: "1px solid rgba(221,170,42,0.3)", color: C.gold, fontFamily: "'DM Sans', sans-serif" }}
              >
                Termin wird noch bekannt gegeben
              </div>
            </div>
          </div>

          <div className="rounded-2xl p-8 text-center scroll-fade-up" style={{ background: C.cream }}>
            <p className="text-base mb-2" style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}>
              <strong>Keine Anmeldung erforderlich.</strong> Der Treff findet monatlich am ersten Donnerstag statt.
            </p>
            <p className="text-sm mb-6" style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}>
              Bei Fragen zum genauen Ort oder für weitere Informationen rufen Sie uns gerne an.
            </p>
            <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold">
              Mehr Informationen
            </a>
          </div>
        </div>
      </section>

      {/* ── Editorial Quote ──────────────────────────────────────────── */}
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

      {/* ── CTA ──────────────────────────────────────────────────────── */}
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
