/**
 * VOGT Bestattungen – Startseite (Homepage)
 * Design: "Lebendige Würde" — Navy + Gold + Warmweiß
 * SEO: "Bestatter Kirchheim Teck", "Bestattung Dettingen", "Bestatterin mit Herz"
 * CRO: Phone in hero, trust signals, Bestattungsarten grid, clear CTAs
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO, { localBusinessSchema, websiteSchema } from "../../components/SEO";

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

const bestattungsarten = [
  { slug: "erdbestattung",       icon: "🕊️", title: "Erdbestattung",       desc: "Klassische Beisetzung auf dem Friedhof — würdevoll und persönlich gestaltet." },
  { slug: "feuerbestattung",     icon: "🔥", title: "Feuerbestattung",     desc: "Urnenbeisetzung auf dem Friedhof, im FriedWald® oder auf See." },
  { slug: "baumbestattung",      icon: "🌲", title: "Baumbestattung",      desc: "Naturnahe Baumbestattung im FriedWald® — als offizieller Partner." },
  { slug: "seebestattung",       icon: "🌊", title: "Seebestattung",       desc: "Ein letzter Abschied auf dem Wasser — wir koordinieren alles." },
  { slug: "anonyme-bestattung",  icon: "🌿", title: "Anonyme Bestattung",  desc: "Würdevoll und diskret — ohne namentliche Kennzeichnung." },
  { slug: "einaescherung",       icon: "✨", title: "Einäscherung",        desc: "Kremation mit anschließender Urnenbeisetzung nach Ihren Wünschen." },
  { slug: "luftbestattung",      icon: "🕊️", title: "Luftbestattung",      desc: "Asche wird aus der Luft verstreut — ein Abschied in die Weite." },
  { slug: "diamantbestattung",    icon: "💎", title: "Diamantbestattung",    desc: "Aus der Asche wird ein echter Diamant — ein unvergängliches Andenken für die Ewigkeit." },
];

const trustItems = [
  { icon: "⏰", label: "24/7 erreichbar", desc: "Kein Anrufbeantworter — immer persönlich" },
  { icon: "💛", label: "Bestatterin mit Herz", desc: "Leonie Vogt — persönlich & einfühlsam" },
  { icon: "🌲", label: "FriedWald®-Partner", desc: "Naturnahe Bestattungen im Wald" },
  { icon: "🏅", label: "VuB-Mitglied", desc: "Verband unabhängiger Bestatter" },
  { icon: "🔒", label: "Bestattungstreuhand", desc: "Ihr Vorsorgekapital ist sicher" },
  { icon: "👧", label: "Trauerbegleitung Kinder", desc: "Zertifiziert — einzigartig in der Region" },
];

const regions = [
  { label: "Kirchheim/Teck", slug: "kirchheim-teck" },
  { label: "Dettingen",      slug: "dettingen" },
  { label: "Weilheim",       slug: "weilheim-teck" },
  { label: "Bissingen",      slug: "bissingen" },
  { label: "Lenningen",      slug: "lenningen" },
  { label: "Owen",           slug: "owen" },
  { label: "Holzmaden",      slug: "holzmaden" },
];

export default function Home() {
  return (
    <Layout>
      <SEO
        title="Bestatter Kirchheim Teck & Dettingen | VOGT Bestattungen"
        description="Ihr Bestattungsunternehmen in Kirchheim unter Teck & Dettingen. Leonie Vogt begleitet Sie persönlich, würdevoll und 24/7. Zertifizierte Trauerbegleitung für Kinder. Jetzt anrufen."
        canonical="/"
        jsonLd={[localBusinessSchema, websiteSchema]}
      />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: C.navy, minHeight: "92vh" }}
        aria-label="Hero"
      >
        {/* Background forest */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${ASSETS.imgFoggyForest})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.22,
          }}
          aria-hidden="true"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(105deg, rgba(13,27,42,0.95) 45%, rgba(13,27,42,0.4) 100%)` }}
          aria-hidden="true"
        />

        {/* Leonie portrait — right half — LCP image */}
        <div
          className="absolute right-0 top-0 bottom-0 hidden md:block"
          style={{ width: "48%", overflow: "hidden" }}
          aria-hidden="true"
        >
          <img
            src={ASSETS.leonieHQ}
            srcSet={`${ASSETS.leonieHQ} 960w, ${ASSETS.leonieHQ} 1920w`}
            sizes="(max-width: 768px) 0vw, 48vw"
            alt="Leonie Vogt — Bestatterin mit Herz, VOGT Bestattungen Dettingen unter Teck"
            className="h-full w-full object-cover object-top"
            fetchPriority="high"
            width={960}
            height={1200}
            style={{
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 30%)",
              maskImage: "linear-gradient(to right, transparent 0%, black 30%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center min-h-screen px-8 md:px-16 max-w-3xl py-24">
          <p className="section-label mb-4">Bestattungsunternehmen · Kirchheim/Teck & Umgebung</p>
          <h1
            className="leading-tight mb-6"
            style={{ color: C.white, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(3.2rem, 7vw, 5.5rem)", letterSpacing: "-0.02em", lineHeight: 1.04 }}
          >
            Ihre Bestatterin<br />
            <em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>mit Herz.</em>
          </h1>
          <p className="text-lg md:text-xl max-w-lg mb-10 leading-relaxed" style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
            Leonie Vogt begleitet Familien in Kirchheim unter Teck, Dettingen und der gesamten Teck-Region — persönlich, würdevoll und rund um die Uhr.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-sm transition-all hover:brightness-110 hover:-translate-y-0.5"
              style={{ background: C.gold, color: C.navy, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em", boxShadow: "0 4px 20px rgba(221,170,42,0.4)" }}
              aria-label="Jetzt VOGT Bestattungen anrufen"
            >
              📞 {COMPANY.phone}
            </a>
            <Link href="/im-trauerfall">
              <span
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-sm cursor-pointer transition-all hover:bg-white/10"
                style={{ border: "1px solid rgba(255,255,255,0.35)", color: C.white, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em" }}
              >
                Im Trauerfall →
              </span>
            </Link>
          </div>
          {/* Certifications */}
          <div className="flex flex-wrap gap-3 mt-10">
            {COMPANY.certifications.map(c => (
              <span key={c} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(221,170,42,0.12)", border: `1px solid rgba(221,170,42,0.3)`, color: C.gold }}>
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10" aria-hidden="true">
          <div className="w-px h-12 animate-pulse" style={{ background: `linear-gradient(to bottom, ${C.gold}, transparent)` }} />
        </div>
      </section>

      {/* ── EMERGENCY STRIP ──────────────────────────────────────────────── */}
      <div className="py-4 px-6 text-center text-sm font-semibold" style={{ background: C.gold, color: C.navy }}>
        📞 Im Trauerfall sofort erreichbar — 24 Stunden, 7 Tage:{" "}
        <a href={`tel:${COMPANY.phoneTel}`} className="underline">{COMPANY.phone}</a>
      </div>

      {/* ── BESTATTUNGSARTEN GRID ─────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-14">
            <p className="section-label mb-2">Bestattungsarten</p>
            <h2 className="display-heading mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Jeder Abschied ist einzigartig
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: C.stone }}>
              Von der klassischen Erdbestattung bis zur naturnahen Baumbestattung — wir begleiten Sie bei jeder Bestattungsform persönlich und würdevoll.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {bestattungsarten.map((art, i) => {
              const ref = useFadeIn(i * 60);
              return (
                <Link key={art.slug} href={`/bestattungsarten/${art.slug}`}>
                  <div
                    ref={ref}
                    className="luxury-card p-6 cursor-pointer group"
                  >
                    <div className="text-3xl mb-3">{art.icon}</div>
                    <h3 className="text-base mb-2 group-hover:text-amber-700 transition-colors" style={{ color: C.navy, fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1rem" }}>
                      {art.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: C.stone }}>{art.desc}</p>
                    <span className="mt-3 inline-block text-xs font-semibold" style={{ color: C.gold }}>Mehr erfahren →</span>
                  </div>
                </Link>
              );
            })}
            {/* Overview card */}
            <Link href="/bestattungsarten">
              <div
                className="p-6 rounded-xl cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg flex flex-col items-center justify-center text-center"
                style={{ background: C.navy, border: `1px solid rgba(221,170,42,0.5)`, minHeight: "160px", borderRadius: "1.25rem" }}
              >
                <div className="text-3xl mb-3">✦</div>
                <h3 className="text-base mb-2" style={{ color: C.white, fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1rem" }}>
                  Alle Bestattungsarten
                </h3>
                <span className="text-xs font-semibold" style={{ color: C.gold }}>Übersicht ansehen →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── LEONIE SECTION ───────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div ref={useFadeIn()}>
            <img
              src={ASSETS.imgLeoniePortrait}
              alt="Leonie Vogt — Inhaberin VOGT Bestattungen, Dettingen unter Teck"
              className="w-full rounded-2xl object-cover object-top"
              style={{ maxHeight: "520px", boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }}
              loading="lazy"
              width={600}
              height={520}
              decoding="async"
            />
          </div>
          <div ref={useFadeIn(150)}>
            <p className="section-label mb-3">Leonie Vogt — Inhaberin</p>
            <h2 className="display-heading mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Bestatterin aus<br /><em style={{ fontStyle: "italic", fontWeight: 300, color: C.gold }}>Berufung & Überzeugung</em>
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.anthracite }}>
              Ich glaube, dass jeder Mensch einen Abschied verdient, der seiner Einzigartigkeit gerecht wird. Als Bestatterin aus Dettingen unter Teck begleite ich Familien mit echtem Einfühlungsvermögen — nicht als Dienstleisterin, sondern als Mensch.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: C.stone }}>
              Als einzige zertifizierte Trauerbegleiterin für Kinder im Umkreis von Kirchheim unter Teck biete ich eine Begleitung an, die es so in der Region nicht gibt.
            </p>
            <div className="flex flex-col gap-3 mb-8">
              {COMPANY.certifications.map(cert => (
                <div key={cert} className="flex items-center gap-2 text-sm" style={{ color: C.anthracite }}>
                  <span style={{ color: C.gold }}>✦</span> {cert}
                </div>
              ))}
            </div>
            <Link href="/ueber-uns">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm cursor-pointer transition-all hover:brightness-110 hover:-translate-y-0.5" style={{ background: C.navy, color: C.white, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em", boxShadow: "0 4px 16px rgba(13,27,42,0.18)" }}>
                Mehr über uns →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── TRUST SIGNALS ────────────────────────────────────────────────── */}
      <section className="py-16 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-12">
            <h2 className="display-heading" style={{ color: C.white, fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)" }}>
              Warum Familien uns vertrauen
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trustItems.map((t, i) => {
              const ref = useFadeIn(i * 60);
              return (
                <div
                  key={t.label}
                  ref={ref}
                  className="flex items-start gap-4 p-5 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(221,170,42,0.15)" }}
                >
                  <span className="text-2xl" aria-hidden="true">{t.icon}</span>
                  <div>
                    <div className="text-sm font-bold mb-1" style={{ color: C.white }}>{t.label}</div>
                    <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{t.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── NATURE IMAGERY ───────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Unsere Bildsprache</p>
            <h2 className="text-2xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Würde in der Natur
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[ASSETS.imgLeafRock, ASSETS.imgPoppyField, ASSETS.imgDeer, ASSETS.imgLightForest].map((img, i) => {
              const ref = useFadeIn(i * 80);
              return (
                <div key={i} ref={ref} className="rounded-xl overflow-hidden aspect-square">
                  <img
                    src={img}
                    alt={["Blatt auf Stein", "Mohnblumenfeld", "Reh im Wald", "Lichtdurchfluteter Wald"][i]}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    width={400}
                    height={400}
                    decoding="async"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── GOOGLE REVIEWS ─────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Google Bewertungen</p>
            <h2 className="display-heading mb-3" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Was unsere Familien sagen
            </h2>
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-2xl font-bold" style={{ color: C.gold }}>5,0</span>
              <span className="text-xl" style={{ color: C.gold }}>★★★★★</span>
              <span className="text-sm" style={{ color: C.stone }}>· 24 Bewertungen auf Google</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              {
                name: "Ramona Fleischmann",
                initials: "RF",
                date: "vor 2 Monaten",
                text: "Zuallererst: Vielen herzlichen Dank für die fürsorgliche und herzliche Unterstützung in unserer Trauerzeit. Ich kann nur empfehlen, sich an Frau Vogt und ihr Team zu wenden. Wir wurden umfassend beraten, und Frau Vogt war stets erreichbar.",
                stars: 5,
              },
              {
                name: "Salih Külahci",
                initials: "SK",
                date: "vor 2 Monaten",
                text: "Leo ist sehr einfühlsam und authentisch. Ich selbst hatte eine Nahtoderfahrung und verlor in dieser schweren Zeit meine Söhne. Leo ist sehr verständnisvoll und professionell bei der Bestattungsplanung. Sehr empfehlenswert.",
                stars: 5,
              },
              {
                name: "Florian Stegmaier",
                initials: "FS",
                date: "vor 2 Monaten",
                text: "Leonies Ethos als Bestatterin hat mich beeindruckt. Nicht nur ein Dienst, sondern: einfühlsame Begleitung für den Verstorbenen, menschliche Unterstützung für die Hinterbliebenen und ein respektvoller Umgang mit dem Gedenken. In Zeiten der Trauer ein absoluter Segen!",
                stars: 5,
              },
            ].map((review, i) => {
              const ref = useFadeIn(i * 100);
              return (
                <div
                  key={review.name}
                  ref={ref}
                  className="luxury-card p-6 flex flex-col gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{ background: C.gold, color: C.navy }}
                    >
                      {review.initials}
                    </div>
                    <div>
                      <div className="font-medium text-sm" style={{ color: C.navy, fontFamily: "'DM Sans', sans-serif" }}>{review.name}</div>
                      <div className="text-xs" style={{ color: C.stone }}>{review.date}</div>
                    </div>
                    <div className="ml-auto">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    </div>
                  </div>
                  <div className="text-yellow-400 text-sm">{'★'.repeat(review.stars)}</div>
                  <p className="text-sm leading-relaxed" style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <a
              href="https://maps.app.goo.gl/dukyEBnEEe54GWbi9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all hover:brightness-110"
              style={{ background: C.gold, color: C.navy }}
            >
              Alle 24 Bewertungen auf Google lesen →
            </a>
          </div>
        </div>
      </section>

      {/* ── REGION STRIP ─────────────────────────────────────────────────── */}
      <section className="py-12 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-4xl mx-auto text-center">
          <div ref={useFadeIn()}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: C.gold }}>Unsere Region</p>
            <h2 className="display-heading mb-6" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
              Ihr Bestatter im 10km-Umkreis
            </h2>
            <div className="flex flex-wrap justify-center gap-2">
              {regions.map(r => (
                <Link key={r.slug} href={`/bestatter/${r.slug}`}>
                  <span
                    className="px-4 py-2 rounded-full text-sm font-semibold cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md"
                    style={{ background: C.white, border: `1px solid ${C.cream}`, color: C.navy, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
                  >
                    📍 {r.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section
        className="relative py-24 px-6 text-center overflow-hidden"
        style={{ background: C.navy }}
      >
        <div
          className="absolute inset-0"
          style={{ backgroundImage: `url(${ASSETS.imgHeartBalloon})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.1 }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div ref={useFadeIn()}>
            <img
              src={ASSETS.logoHeartPng}
              alt="VOGT Bestattungen Logo"
              className="w-20 h-20 mx-auto mb-6 object-contain"
              loading="lazy"
              width={80}
              height={80}
              decoding="async"
            />
            <h2 className="display-heading mb-4" style={{ color: C.white, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Wir sind für Sie da.<br /><em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>Jetzt und jederzeit.</em>
            </h2>
            <p className="text-base mb-8" style={{ color: "rgba(255,255,255,0.6)" }}>
              Rufen Sie uns an — rund um die Uhr, persönlich, ohne Wartezeit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${COMPANY.phoneTel}`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-sm transition-all hover:brightness-110 hover:-translate-y-0.5"
                style={{ background: C.gold, color: C.navy, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em", boxShadow: "0 4px 20px rgba(221,170,42,0.4)" }}
              >
                📞 {COMPANY.phone}
              </a>
              <Link href="/kontakt">
                <span
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-sm cursor-pointer transition-all hover:bg-white/10"
                  style={{ border: "1px solid rgba(255,255,255,0.35)", color: C.white, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em" }}
                >
                  Kontaktformular →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
