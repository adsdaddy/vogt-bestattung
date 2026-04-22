/**
 * VOGT Bestattungen – Über uns
 * Design: "Lebendige Würde" — Navy + Gold + Warmweiß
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

const team = [
  {
    name: "Leonie Vogt",
    role: "Inhaberin & Bestatterin",
    img: ASSETS.leonieHQ,
    bio: "Leonie Vogt ist Bestatterin aus Berufung. Mit Einfühlungsvermögen, Würde und einem offenen Herzen begleitet sie Familien durch den schwersten Moment ihres Lebens. Als zertifizierte Trauerbegleiterin für Kinder ist sie die einzige Anbieterin dieser Spezialisierung im gesamten Umkreis.",
  },
  {
    name: "Vera Hecker",
    role: "Bestatterin & Trauerbegleiterin",
    img: ASSETS.veraHecker,
    bio: "Vera Hecker unterstützt das Team von Vogt Bestattungen mit großem Einfühlungsvermögen und Fachkompetenz. Ihre warmherzige Art gibt Angehörigen in schweren Stunden Halt und Orientierung.",
  },
  {
    name: "Andrea Tick-Waider",
    role: "Buchhaltung",
    img: "",
    bio: "Andrea Tick-Waider sorgt im Hintergrund dafür, dass alle kaufmännischen und buchhalterischen Abläufe reibungslos funktionieren — damit sich das Team voll auf die Begleitung der Familien konzentrieren kann.",
  },
  {
    name: "Valentin Steinmann",
    role: "Bestattungsbegleitung",
    img: "",
    bio: "Valentin Steinmann unterstützt das Team bei der Bestattungsbegleitung und ist mit Sorgfalt und Würde an der Seite der Angehörigen.",
  },
  {
    name: "Fluxy & Poppy",
    role: "Unsere Seelentröster",
    img: ASSETS.fluxyPoppy,
    bio: "Fluxy und Poppy sind die tierischen Seelentröster von Vogt Bestattungen. Ihre ruhige, liebevolle Präsenz schenkt Trauernden in besonderen Momenten Wärme und Trost.",
  },
];

const partners: { name: string; role: string; img: string; desc: string }[] = [
  { name: "Herzklänge", role: "Musik & Gesang", img: ASSETS.herzklange, desc: "Christian Melzer und seine Gesangspartnerin verleihen der Lebensabschiedsfeier mit gefühlvollen Liedern und abgestimmter Gitarrenbegleitung einen ganz besonderen Glanz." },
  { name: "Rüdiger Husemeyer", role: "Ausgebildeter Tenor", img: ASSETS.rudigerHusemeyer, desc: "Begleitet Trauerfeiern mit einfühlsamem Gesang — von traditionellen Kirchenliedern über klassische Arien bis hin zu modernen, persönlich ausgewählten Stücken." },
  { name: "Markus Kaufmann", role: "Freier Prediger & Redner", img: ASSETS.markusKaufmann, desc: "Markus, seine Stimme und sanfte Art schaffen es immer wieder, unseren Kunden einen Abschied mit den richtigen Worten zu begleiten. Sein Herz schlägt für die Region." },
  { name: "Mein Herzjuwel", role: "Trauerbegleitung & Schmuck", img: ASSETS.meinHerzjuwel, desc: "Anja von Mein Herzjuwel schafft einzigartige Erinnerungsstücke und begleitet Trauernde mit feinsinniger Beratung und persönlichen Andenken." },
  {
    name: "Regine Kübler-Probst",
    role: "Freie Trauerrednerin",
    img: ASSETS.regineKueblerProbst,
    desc: "Regine Kübler-Probst ist Mutter von drei erwachsenen Kindern und Trauerrednerin mit langjähriger Erfahrung. Sie begleitet Hinterbliebene auf ihrem Weg des Abschieds — einfühlsam, würdevoll und mit dem tiefen Anliegen, die Lebensgeschichte jedes Menschen sichtbar und hörbar zu machen.",
  },
];

export default function UeberUns() {
  return (
    <Layout>
      <SEO
        title="Über uns | VOGT Bestattungen Dettingen unter Teck"
        description="Leonie Vogt und ihr Team begleiten Familien in der Teck-Region mit Herz und Haltung. Zertifizierte Bestatterin, Trauerbegleiterin für Kinder, FriedWald®-Partnerin."
        canonical="/ueber-uns"
        jsonLd={breadcrumbSchema([
          { name: "Startseite", url: "/" },
          { name: "Über uns", url: "/ueber-uns" },
        ])}
      />
      {/* Hero */}
      <section className="relative py-24 px-6 md:px-10 overflow-hidden" style={{ background: C.navy, minHeight: "45vh" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.imgFoggyForest})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.15 }} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${C.navy} 0%, rgba(13,27,42,0.85) 100%)` }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>Über uns</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            Bestattungen mit<br /><span style={{ color: C.gold }}>Herz & Haltung</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.65)" }}>
            Wir sind ein kleines, engagiertes Team aus der Teck-Region — mit dem Anspruch, jeden Abschied so einzigartig zu gestalten wie das Leben, das er beendet.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div ref={useFadeIn()}>
            <img src={ASSETS.imgLeoniePortrait} alt="Leonie Vogt" className="w-full rounded-2xl object-cover object-top" style={{ maxHeight: "500px", boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }} />
          </div>
          <div ref={useFadeIn(150)}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>Meine Geschichte</p>
            <h2 className="text-3xl font-bold mb-6" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Warum ich Bestatterin wurde
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.anthracite }}>
              Der Tod gehört zum Leben — und doch werden wir selten darauf vorbereitet. Als ich das erste Mal erlebte, wie ein Abschied ohne die nötige Würde und Wärme verlief, wusste ich: Das kann und muss besser gehen.
            </p>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.stone }}>
              Heute begleite ich Familien in Kirchheim unter Teck, Dettingen und der gesamten Teck-Region — mit dem Versprechen, dass jeder Mensch einen Abschied verdient, der seiner Einzigartigkeit gerecht wird.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: C.stone }}>
              Als zertifizierte Trauerbegleiterin für Kinder bin ich die einzige spezialisierte Anbieterin im Umkreis — weil auch die Kleinsten Raum für ihre Trauer brauchen.
            </p>
            <div className="flex flex-col gap-2">
              {COMPANY.certifications.map(cert => (
                <div key={cert} className="flex items-center gap-2 text-sm" style={{ color: C.anthracite }}>
                  <span style={{ color: C.gold }}>✦</span> {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Das Team</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Menschen, die für Sie da sind
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((m, i) => {
              const ref = useFadeIn(i * 100);
              return (
                <div key={m.name} ref={ref} className="rounded-2xl overflow-hidden" style={{ background: C.white, boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
                  <div className="w-full flex items-center justify-center" style={{ aspectRatio: "3/4", overflow: "hidden", background: C.cream }}>
                    {m.img ? (
                      <img src={m.img} alt={m.name} className="w-full h-full object-contain object-top" loading="lazy" />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-3" style={{ color: C.stone }}>
                        <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold" style={{ background: C.navy, color: C.gold }}>
                          {m.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <span className="text-xs" style={{ color: C.stone }}>Foto folgt</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{m.name}</h3>
                    <p className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: C.gold }}>{m.role}</p>
                    <p className="text-sm leading-relaxed" style={{ color: C.stone }}>{m.bio}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Unsere Partner</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
              Gemeinsam für einen würdevollen Abschied
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((p, i) => {
              const ref = useFadeIn(i * 80);
              return (
                <div key={p.name} ref={ref} className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(221,170,42,0.2)" }}>
                  <div className="w-full flex items-center justify-center p-4" style={{ aspectRatio: "4/3", background: "rgba(255,255,255,0.03)", overflow: "hidden" }}>
                    {p.img ? (
                      <img src={p.img} alt={p.name} className="max-w-full max-h-full object-contain" loading="lazy" />
                    ) : (
                      <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold" style={{ background: "rgba(221,170,42,0.15)", color: C.gold }}>
                        {(p.name.match(/\b\w/g) || []).slice(0, 2).join('')}
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold mb-1" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>{p.name}</h3>
                    <p className="text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: C.gold }}>{p.role}</p>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center" style={{ background: C.warmWhite }}>
        <div ref={useFadeIn()} className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-4" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Sprechen Sie uns an</h2>
          <p className="text-base mb-6" style={{ color: C.stone }}>Wir sind für Sie da — persönlich, telefonisch oder per WhatsApp.</p>
          <Link href="/kontakt">
            <span className="inline-flex items-center gap-2 px-8 py-3 rounded font-semibold text-sm cursor-pointer transition-all hover:brightness-110" style={{ background: C.navy, color: C.white }}>
              Kontakt aufnehmen →
            </span>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
