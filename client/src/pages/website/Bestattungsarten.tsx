/**
 * VOGT Bestattungen – Bestattungsarten Übersicht
 * Route: /bestattungsarten
 * SEO: Alle Bestattungsarten Kirchheim/Teck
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

const arten = [
  {
    slug: "anonyme-bestattung",
    title: "Anonyme Bestattung",
    icon: "🌿",
    desc: "Würdevoll und diskret — ohne namentliche Kennzeichnung. Für Menschen, die keinen festen Grabort wünschen.",
    img: ASSETS.bestattungAnonym,
    tag: "Diskret",
  },
  {
    slug: "baumbestattung",
    title: "Baumbestattung",
    icon: "🌲",
    desc: "Als offizieller FriedWald®-Partner begleiten wir Sie bei der naturnahen Baumbestattung in der Region.",
    img: ASSETS.bestattungBaum,
    tag: "FriedWald® Partner",
  },
  {
    slug: "einaescherung",
    title: "Einäscherung",
    icon: "🔥",
    desc: "Kremation mit maximaler Flexibilität bei der Wahl des Beisetzungsortes — Friedhof, Wald oder See.",
    img: ASSETS.bestattungEinaescherung,
    tag: "Flexibel",
  },
  {
    slug: "erdbestattung",
    title: "Erdbestattung",
    icon: "🕊️",
    desc: "Die klassische, traditionelle Bestattungsform mit einem festen Grabort als Ort der Erinnerung.",
    img: ASSETS.bestattungErd,
    tag: "Klassisch",
  },
  {
    slug: "feuerbestattung",
    title: "Feuerbestattung",
    icon: "🔥",
    desc: "Die häufigste Bestattungsform in Deutschland — modern, flexibel und mit vielfältigen Beisetzungsoptionen.",
    img: ASSETS.bestattungFeuer,
    tag: "Beliebt",
  },
  {
    slug: "luftbestattung",
    title: "Luftbestattung",
    icon: "🕊️",
    desc: "Die Asche wird aus einem Flugzeug oder Heißluftballon verstreut — für Menschen, die die Freiheit liebten.",
    img: ASSETS.bestattungLuft,
    tag: "Besonders",
  },
  {
    slug: "seebestattung",
    title: "Seebestattung",
    icon: "🌊",
    desc: "Ein letzter Abschied auf dem Wasser — in der Nord- oder Ostsee oder auf einem Binnensee.",
    img: ASSETS.bestattungSee,
    tag: "Romantisch",
  },
  {
    slug: "diamantbestattung",
    title: "Diamantbestattung",
    icon: "💎",
    desc: "Aus der Asche oder Haaren Ihres Liebsten wird ein echter Diamant — ein unververgängliches Erinnerungsstück für die Ewigkeit.",
    img: ASSETS.bestattungDiamant,
    tag: "Einzigartig",
  },
];

export default function Bestattungsarten() {
  return (
    <Layout>
      <SEO
        title="Bestattungsarten Kirchheim Teck | VOGT Bestattungen"
        description="Alle Bestattungsarten im Überblick: Erdbestattung, Feuerbestattung, Baumbestattung, Seebestattung, anonyme Bestattung und mehr. Persönliche Beratung durch Leonie Vogt."
        canonical="/bestattungsarten"
        jsonLd={breadcrumbSchema([
          { name: "Startseite", url: "/" },
          { name: "Bestattungsarten", url: "/bestattungsarten" },
        ])}
      />
      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: C.navy, minHeight: "40vh" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.imgFoggyForest})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.18 }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(13,27,42,0.92), rgba(13,27,42,0.75))" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 py-24 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: C.gold }}>Vogt Bestattungen</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            Bestattungsarten
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.65)" }}>
            Jeder Mensch ist einzigartig — und so sollte auch der Abschied sein. Wir begleiten Sie bei allen Bestattungsformen, persönlich und mit Herz.
          </p>
        </div>
      </section>

      {/* GRID */}
      <section className="py-16 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {arten.map((art, i) => {
              const ref = useFadeIn(i * 80);
              return (
                <div key={art.slug} ref={ref}>
                  <Link href={`/bestattungsarten/${art.slug}`}>
                    <div className="group rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-xl hover:-translate-y-1" style={{ background: C.white, border: "1px solid rgba(0,0,0,0.06)" }}>
                      <div className="relative overflow-hidden" style={{ height: "200px" }}>
                        <img src={art.img} alt={art.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,27,42,0.6) 0%, transparent 60%)" }} />
                        <span className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full" style={{ background: C.gold, color: C.navy }}>
                          {art.tag}
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xl">{art.icon}</span>
                          <h2 className="text-lg font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{art.title}</h2>
                        </div>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: C.stone }}>{art.desc}</p>
                        <span className="text-xs font-semibold" style={{ color: C.gold }}>Mehr erfahren →</span>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center" style={{ background: C.navy }}>
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-3" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            Unsicher, welche Form passt?
          </h2>
          <p className="text-base mb-6" style={{ color: "rgba(255,255,255,0.65)" }}>
            Leonie Vogt berät Sie persönlich — kostenlos, unverbindlich und 24 Stunden erreichbar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm transition-all hover:brightness-110" style={{ background: C.gold, color: C.navy }}>
              📞 Jetzt anrufen
            </a>
            <Link href="/kontakt">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm cursor-pointer" style={{ background: "rgba(255,255,255,0.1)", color: C.white, border: "1px solid rgba(255,255,255,0.2)" }}>
                Kontaktformular →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
