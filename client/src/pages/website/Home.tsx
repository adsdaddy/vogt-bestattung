/**
 * VOGT Bestattungen – Startseite (Homepage)
 * Design: "Lebendige Würde" — Navy + Gold + Warmweiß
 * SEO: "Bestatter Kirchheim Teck", "Bestattung Dettingen", "Bestatterin mit Herz"
 */
import { useEffect, useRef } from "react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";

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

const services = [
  { icon: "🕊️", title: "Erdbestattung", desc: "Klassische Beisetzung auf dem Friedhof Ihrer Wahl — würdevoll und persönlich gestaltet.", href: "/im-trauerfall" },
  { icon: "🔥", title: "Feuerbestattung", desc: "Urnenbeisetzung auf dem Friedhof, im FriedWald® oder auf See — modern und flexibel.", href: "/im-trauerfall" },
  { icon: "🌲", title: "FriedWald®", desc: "Naturnahe Baumbestattung im Wald — als offizieller FriedWald®-Partner begleiten wir Sie.", href: "/vorsorge" },
  { icon: "📋", title: "Bestattungsvorsorge", desc: "Entlasten Sie Ihre Familie — mit einem Vorsorgevertrag regeln Sie alles nach Ihren Wünschen.", href: "/vorsorge" },
  { icon: "💛", title: "Trauerbegleitung", desc: "Zertifizierte Trauerbegleitung für Kinder & Erwachsene — einzigartig in der Region.", href: "/trauerbegleitung" },
  { icon: "🌊", title: "Seebestattung", desc: "Ein letzter Abschied auf dem Wasser — wir koordinieren alles für Sie.", href: "/vorsorge" },
];

const trustItems = [
  { icon: "⏰", label: "24/7 erreichbar", desc: "Kein Anrufbeantworter — immer persönlich" },
  { icon: "💛", label: "Bestatterin mit Herz", desc: "Leonie Vogt — persönlich & einfühlsam" },
  { icon: "🌲", label: "FriedWald®-Partner", desc: "Naturnahe Bestattungen im Wald" },
  { icon: "🏅", label: "VuB-Mitglied", desc: "Verband unabhängiger Bestatter" },
  { icon: "🔒", label: "Bestattungstreuhand", desc: "Ihr Vorsorgekapital ist sicher" },
  { icon: "👧", label: "Trauerbegleitung Kinder", desc: "Zertifiziert — einzigartig in der Region" },
];

const regions = ["Kirchheim/Teck", "Dettingen", "Weilheim", "Bissingen", "Lenningen", "Owen", "Holzmaden"];

export default function Home() {
  return (
    <Layout>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: C.navy, minHeight: "92vh" }}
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
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(105deg, rgba(13,27,42,0.95) 45%, rgba(13,27,42,0.4) 100%)` }}
        />

        {/* Leonie portrait — right half */}
        <div
          className="absolute right-0 top-0 bottom-0 hidden md:block"
          style={{ width: "48%", overflow: "hidden" }}
        >
          <img
            src={ASSETS.leonieHQ}
            alt="Leonie Vogt — Bestatterin mit Herz"
            className="h-full w-full object-cover object-top"
            style={{
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 30%)",
              maskImage: "linear-gradient(to right, transparent 0%, black 30%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center min-h-screen px-8 md:px-16 max-w-3xl py-24">
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: C.gold }}>
            Bestattungsunternehmen · Kirchheim/Teck & Umgebung
          </p>
          <h1
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
            style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}
          >
            Ihre Bestatterin<br />
            <span style={{ color: C.gold }}>mit Herz.</span>
          </h1>
          <p className="text-lg md:text-xl max-w-lg mb-10 leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
            Leonie Vogt begleitet Familien in Kirchheim unter Teck, Dettingen und der gesamten Teck-Region — persönlich, würdevoll und rund um die Uhr.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded font-bold text-base transition-all hover:brightness-110"
              style={{ background: C.gold, color: C.navy, fontFamily: "'Source Sans 3', sans-serif" }}
            >
              📞 {COMPANY.phone}
            </a>
            <Link href="/im-trauerfall">
              <span
                className="inline-flex items-center gap-2 px-8 py-4 rounded font-semibold text-base cursor-pointer transition-all hover:bg-white/10"
                style={{ border: "1px solid rgba(255,255,255,0.3)", color: C.white }}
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
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <div className="w-px h-12 animate-pulse" style={{ background: `linear-gradient(to bottom, ${C.gold}, transparent)` }} />
        </div>
      </section>

      {/* ── EMERGENCY STRIP ──────────────────────────────────────────────── */}
      <div className="py-4 px-6 text-center text-sm font-semibold" style={{ background: C.gold, color: C.navy }}>
        📞 Im Trauerfall sofort erreichbar — 24 Stunden, 7 Tage: <a href={`tel:${COMPANY.phoneTel}`} className="underline">{COMPANY.phone}</a>
      </div>

      {/* ── SERVICES ─────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Unsere Leistungen</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Alles aus einer Hand — mit Herz
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => {
              const ref = useFadeIn(i * 80);
              return (
                <Link key={s.title} href={s.href}>
                  <div
                    ref={ref}
                    className="p-6 rounded-xl cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg group"
                    style={{ background: C.white, border: `1px solid ${C.cream}`, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
                  >
                    <div className="text-3xl mb-4">{s.icon}</div>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-yellow-700 transition-colors" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: C.stone }}>{s.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── LEONIE SECTION ───────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div ref={useFadeIn()}>
            <img
              src={ASSETS.imgLeoniePortrait}
              alt="Leonie Vogt — Bestatterin mit Herz"
              className="w-full rounded-2xl object-cover object-top"
              style={{ maxHeight: "520px", boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }}
              loading="lazy"
            />
          </div>
          <div ref={useFadeIn(150)}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>
              Leonie Vogt — Inhaberin
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Bestatterin aus<br />Berufung & Überzeugung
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
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm cursor-pointer transition-all hover:brightness-110" style={{ background: C.navy, color: C.white }}>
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
            <h2 className="text-2xl font-bold" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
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
                  <span className="text-2xl">{t.icon}</span>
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
                  <img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── REGION STRIP ─────────────────────────────────────────────────── */}
      <section className="py-12 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-4xl mx-auto text-center">
          <div ref={useFadeIn()}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: C.gold }}>Unsere Region</p>
            <h2 className="text-xl font-bold mb-6" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Ihr Bestatter im 10km-Umkreis
            </h2>
            <div className="flex flex-wrap justify-center gap-2">
              {regions.map(r => {
                const slug = r.toLowerCase().replace(/[^a-z]/g, "-").replace(/-+/g, "-");
                return (
                  <Link key={r} href={`/bestatter/${slug}`}>
                    <span
                      className="px-4 py-2 rounded-full text-sm font-semibold cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md"
                      style={{ background: C.white, border: `1px solid ${C.cream}`, color: C.navy, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
                    >
                      📍 {r}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section
        className="relative py-24 px-6 text-center overflow-hidden"
        style={{ background: C.navy }}
      >
        <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.imgHeartBalloon})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.1 }} />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div ref={useFadeIn()}>
            <img src={ASSETS.logoHeartPng} alt="Vogt Bestattungen" className="w-20 h-20 mx-auto mb-6 object-contain" loading="lazy" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
              Wir sind für Sie da.<br /><span style={{ color: C.gold }}>Jetzt und jederzeit.</span>
            </h2>
            <p className="text-base mb-8" style={{ color: "rgba(255,255,255,0.6)" }}>
              Rufen Sie uns an — rund um die Uhr, persönlich, ohne Wartezeit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${COMPANY.phoneTel}`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded font-bold text-base transition-all hover:brightness-110"
                style={{ background: C.gold, color: C.navy }}
              >
                📞 {COMPANY.phone}
              </a>
              <Link href="/kontakt">
                <span
                  className="inline-flex items-center gap-2 px-8 py-4 rounded font-semibold text-base cursor-pointer transition-all hover:bg-white/10"
                  style={{ border: "1px solid rgba(255,255,255,0.3)", color: C.white }}
                >
                  Kontakt →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
