/**
 * VOGT Bestattungen – Vorsorge
 * SEO: "Bestattungsvorsorge Kirchheim Teck", "Bestattung vorsorgen", "Vorsorgevertrag Bestatter"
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

const benefits = [
  { icon: "💛", title: "Entlastung für Ihre Familie", desc: "Ihre Angehörigen müssen in der Trauer keine schwierigen Entscheidungen treffen — alles ist bereits geregelt." },
  { icon: "💰", title: "Preissicherheit", desc: "Mit einem Vorsorgevertrag sichern Sie sich die heutigen Preise — unabhängig von zukünftigen Kostensteigerungen." },
  { icon: "📋", title: "Ihre Wünsche zählen", desc: "Sie bestimmen selbst: Bestattungsart, Musik, Blumen, Ort — alles nach Ihren persönlichen Vorstellungen." },
  { icon: "🔒", title: "Rechtssicher & geschützt", desc: "Ihr Vorsorgekapital ist durch die Bestattungstreuhand gesichert — unabhängig vom Unternehmen." },
];

const types = [
  { title: "Erdbestattung", img: ASSETS.imgLeafRock, desc: "Die klassische Bestattungsform — auf einem Friedhof Ihrer Wahl, mit individuell gestaltbarem Grabstein." },
  { title: "Feuerbestattung", img: ASSETS.imgPoppyField, desc: "Urnenbeisetzung auf dem Friedhof, im FriedWald® oder auf See — flexibel und modern." },
  { title: "FriedWald®", img: ASSETS.imgFoggyForest, desc: "Naturnahe Baumbestattung im Wald — als FriedWald®-Partner begleiten wir Sie in diese besondere Ruhestätte." },
  { title: "Seebestattung", img: ASSETS.imgSeagull, desc: "Urnenbeisetzung auf Nord- oder Ostsee — ein letzter Abschied mit dem weiten Horizont." },
];

export default function Vorsorge() {
  return (
    <Layout>
      <SEO
        title="Bestattungsvorsorge Kirchheim Teck | VOGT Bestattungen"
        description="Bestattungsvorsorge in Kirchheim unter Teck: Entlasten Sie Ihre Familie und sichern Sie Ihre Wünsche ab. Vorsorgevertrag mit Bestattungstreuhand. Jetzt beraten lassen."
        canonical="/vorsorge"
        jsonLd={breadcrumbSchema([
          { name: "Startseite", url: "/" },
          { name: "Vorsorge", url: "/vorsorge" },
        ])}
      />
      {/* Hero */}
      <section className="relative py-24 px-6 md:px-10 overflow-hidden" style={{ background: C.navy, minHeight: "45vh" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.imgWoodenUrn})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.15 }} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${C.navy} 0%, rgba(13,27,42,0.9) 100%)` }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>Bestattungsvorsorge</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            Ein Geschenk<br /><span style={{ color: C.gold }}>an Ihre Familie.</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto mb-8" style={{ color: "rgba(255,255,255,0.65)" }}>
            Wer vorsorgt, entlastet seine Liebsten in der schwersten Stunde. Sprechen Sie jetzt mit uns — kostenlos und unverbindlich.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-8 py-4 rounded font-bold text-base transition-all hover:brightness-110" style={{ background: C.gold, color: C.navy }}>
              📞 Beratungsgespräch vereinbaren
            </a>
            <Link href="/kontakt">
              <span className="inline-flex items-center gap-2 px-8 py-4 rounded font-semibold text-base cursor-pointer transition-all hover:bg-white/10" style={{ border: `1px solid rgba(255,255,255,0.3)`, color: C.white }}>
                Kontaktformular →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Warum Vorsorge?</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Ihre Vorteile auf einen Blick
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => {
              const ref = useFadeIn(i * 80);
              return (
                <div key={b.title} ref={ref} className="p-6 rounded-xl text-center" style={{ background: C.white, border: `1px solid ${C.cream}`, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                  <div className="text-4xl mb-4">{b.icon}</div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{b.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: C.stone }}>{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bestattungsarten */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Bestattungsarten</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Welche Bestattung passt zu mir?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {types.map((t, i) => {
              const ref = useFadeIn(i * 80);
              return (
                <div key={t.title} ref={ref} className="rounded-xl overflow-hidden" style={{ background: C.white, boxShadow: "0 4px 16px rgba(0,0,0,0.07)" }}>
                  <div className="w-full aspect-square overflow-hidden">
                    <img src={t.img} alt={t.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold mb-2" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{t.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: C.stone }}>{t.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bestattungstreuhand */}
      <section className="py-16 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div ref={useFadeIn()}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>Ihr Kapital ist sicher</p>
            <h2 className="text-3xl font-bold mb-6" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
              Bestattungstreuhand — Ihr Schutz
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.65)" }}>
              Ihr Vorsorgekapital wird treuhänderisch verwaltet — unabhängig von Vogt Bestattungen. Es steht ausschließlich für Ihre Bestattung zur Verfügung.
            </p>
            <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
              Als Mitglied der Bestattungstreuhand garantieren wir Ihnen höchste Sicherheit und Transparenz.
            </p>
          </div>
          <div ref={useFadeIn(150)} className="flex flex-col gap-4">
            {["Kapital ist insolvenzgeschützt", "Unabhängige treuhänderische Verwaltung", "Volle Preissicherheit", "Jederzeit kündbar und übertragbar"].map((item) => (
              <div key={item} className="flex items-center gap-3 p-4 rounded-lg" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(221,170,42,0.2)" }}>
                <span style={{ color: C.gold }}>✦</span>
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center" style={{ background: C.warmWhite }}>
        <div ref={useFadeIn()} className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-3" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Jetzt kostenlos beraten lassen</h2>
          <p className="text-base mb-6" style={{ color: C.stone }}>Ein unverbindliches Gespräch — persönlich bei Ihnen zu Hause oder in unserem Büro in Dettingen.</p>
          <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-8 py-3 rounded font-semibold text-sm transition-all hover:brightness-110" style={{ background: C.gold, color: C.navy }}>
            📞 {COMPANY.phone}
          </a>
        </div>
      </section>
    </Layout>
  );
}
