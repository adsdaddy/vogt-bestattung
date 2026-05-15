import CtaSection from "../../components/CtaSection";
/**
 * VOGT Bestattungen – Ortschafts-Landingpages
 * SEO: Lokale Keywords für 7 Ortschaften im 10km-Umkreis
 * Route: /bestatter/:ort
 */
import { useEffect, useRef } from "react";
import { Phone, Feather, Flame, TreePine, Waves, Heart, ClipboardList } from "lucide-react";
import { Link, useParams } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import { LazyImg } from "../../components/LazyImg";
import SEO, { breadcrumbSchema, localBusinessSchema } from "../../components/SEO";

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

const ortschaften: Record<string, {
  name: string;
  district: string;
  km: string;
  description: string;
  seoText: string;
  img: string;
  keywords: string[];
}> = {
  "kirchheim-teck": {
    name: "Kirchheim unter Teck",
    district: "Landkreis Esslingen",
    km: "4 km",
    description: "Als Bestatterin aus der Region sind wir für Familien aus Kirchheim unter Teck und Umgebung da, Wärme und persönlichem Engagement.",
    seoText: "Vogt Bestattungen ist Ihr Bestatter in Kirchheim unter Teck. Wir bieten alle Bestattungsarten an, Erdbestattung, Feuerbestattung, FriedWald® und Seebestattung, sowie zertifizierte Trauerbegleitung für Kinder und Erwachsene. Rufen Sie uns an: 24 Stunden, 7 Tage die Woche.",
    img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/region-kirchheim-unter-teck-bptspgpzQAjqbyJSPSWvnJ.webp",
    keywords: ["Bestatter Kirchheim Teck", "Bestattung Kirchheim", "Trauerbegleitung Kirchheim"],
  },
  "dettingen": {
    name: "Dettingen unter Teck",
    district: "Landkreis Esslingen",
    km: "0 km (Heimatort)",
    description: "Vogt Bestattungen hat seinen Sitz in Dettingen unter Teck, mitten in der Gemeinde, nah bei den Menschen.",
    seoText: "Vogt Bestattungen ist in Dettingen unter Teck zu Hause. Als lokales Bestattungsunternehmen kennen wir die Region, die Friedhöfe und die Menschen. Wir begleiten Familien aus Dettingen und der gesamten Teck-Region mit persönlichem Einsatz und 24/7-Erreichbarkeit.",
    img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/region-dettingen-unter-teck-miafoKpAfxp5XkZKc7aoLo.webp",
    keywords: ["Bestatter Dettingen", "Bestattung Dettingen Teck", "Bestattungsunternehmen Dettingen"],
  },
  "weilheim-teck": {
    name: "Weilheim an der Teck",
    district: "Landkreis Esslingen",
    km: "5 km",
    description: "Für Familien aus Weilheim an der Teck sind wir der persönliche Ansprechpartner in allen Fragen rund um Bestattung und Trauerbegleitung.",
    seoText: "Vogt Bestattungen begleitet Familien aus Weilheim an der Teck durch den Trauerfall, von der ersten Stunde bis zur letzten Verabschiedung. Wir sind 24 Stunden erreichbar und kommen direkt zu Ihnen.",
    img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/region-weilheim-an-der-teck-ePgv9EcRBmn7i7BtTchzGo.webp",
    keywords: ["Bestatter Weilheim Teck", "Bestattung Weilheim", "Trauerbegleitung Weilheim"],
  },
  "bissingen": {
    name: "Bissingen an der Teck",
    district: "Landkreis Esslingen",
    km: "7 km",
    description: "Auch Familien aus Bissingen an der Teck können sich auf die persönliche Begleitung von Vogt Bestattungen verlassen.",
    seoText: "Vogt Bestattungen ist Ihr Bestatter für Bissingen an der Teck und Umgebung. Wir übernehmen alle Formalitäten, gestalten die Trauerfeier nach Ihren Wünschen und begleiten Sie auch nach der Bestattung.",
    img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/region-bissingen-an-der-teck-5nYxDbqJWMvTt2NgXVUhok.webp",
    keywords: ["Bestatter Bissingen", "Bestattung Bissingen Teck"],
  },
  "lenningen": {
    name: "Lenningen",
    district: "Landkreis Esslingen",
    km: "8 km",
    description: "Vogt Bestattungen ist für Familien aus Lenningen und dem Lenninger Tal da, persönlich und ohne Umwegetreuung.",
    seoText: "Als Bestatter für Lenningen und das Lenninger Tal bieten wir alle Bestattungsarten an, von der klassischen Erdbestattung bis zur naturnahen FriedWald®-Bestattung. Wir sind rund um die Uhr für Sie da.",
    img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/region-lenningen-4nidAoya3pMWmvTKJZbymv.webp",
    keywords: ["Bestatter Lenningen", "Bestattung Lenningen", "Bestatter Lenninger Tal"],
  },
  "owen": {
    name: "Owen",
    district: "Landkreis Esslingen",
    km: "6 km",
    description: "Für Familien aus Owen sind wir der nahegelegene, persönliche Bestatter mit Herz.",
    seoText: "Vogt Bestattungen ist für Familien aus Owen (Teck) da, von der Überführung über die Trauerfeier bis zur Nachsorge. Persönlich, würdevoll und 24/7 erreichbar.",
    img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/region-owen-teck-kzPM94fPXM9b5GujLxBUBm.webp",
    keywords: ["Bestatter Owen", "Bestattung Owen Teck"],
  },
  "holzmaden": {
    name: "Holzmaden",
    district: "Landkreis Esslingen",
    km: "9 km",
    description: "Auch Familien aus Holzmaden können sich auf die persönliche Begleitung von Vogt Bestattungen verlassen.",
    seoText: "Vogt Bestattungen ist Ihr Bestatter für Holzmaden und Umgebung. Wir bieten alle Bestattungsarten an und begleiten Sie persönlich durch den Trauerfall, von der ersten Stunde bis zum letzten Abschied.",
    img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/region-holzmaden-d9Ezwyk76zcbiEAN8v7eeA.webp",
    keywords: ["Bestatter Holzmaden", "Bestattung Holzmaden"],
  },
};

export default function Ortschaft() {
  const params = useParams<{ ort: string }>();
  const ort = ortschaften[params.ort || "kirchheim-teck"];

  if (!ort) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center" style={{ background: C.warmWhite }}>
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4" style={{ color: C.navy }}>Seite nicht gefunden</h1>
            <Link href="/"><span className="text-sm cursor-pointer" style={{ color: C.gold }}>← Zur Startseite</span></Link>
          </div>
        </div>
        <CtaSection />
    </Layout>
    );
  }

  return (
    <Layout>
      <SEO
        title={`Bestatter ${ort.name} | VOGT Bestattungen`}
        description={`Ihr Bestatter in ${ort.name}: VOGT Bestattungen ist für Sie da, persönlich und in der Regiongleitung. 24/7 erreichbar. ${ort.km} von Dettingen.`}
        canonical={`/bestatter/${params.ort}`}
        jsonLd={[
          breadcrumbSchema([
            { name: "Startseite", url: "/" },
            { name: `Bestatter ${ort.name}`, url: `/bestatter/${params.ort}` },
          ]),
          {
            ...localBusinessSchema,
            "name": `VOGT Bestattungen – Bestatter in ${ort.name}`,
            "description": `Bestattungsunternehmen und zertifizierte Trauerbegleitung in ${ort.name} und Umgebung. Persönliche Begleitung durch Leonie Vogt, 24/7 erreichbar.`,
            "url": `https://www.vogtbestattung.de/bestatter/${params.ort}`,
            "areaServed": [
              { "@type": "City", "name": ort.name },
              { "@type": "AdministrativeArea", "name": ort.district },
              { "@type": "City", "name": "Dettingen unter Teck" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": `Bestattungsleistungen in ${ort.name}`,
            "description": ort.seoText,
            "url": `https://www.vogtbestattung.de/bestatter/${params.ort}`,
            "provider": {
              "@type": "FuneralHome",
              "name": "VOGT Bestattungen",
              "url": "https://www.vogtbestattung.de",
              "telephone": "+4915566866603",
            },
            "areaServed": {
              "@type": "City",
              "name": ort.name,
            },
            "serviceType": "Bestattungsdienstleistungen",
          },
        ]}
      />
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: "clamp(30vh, 40vh, 47vh)" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `url(${ort.img})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(13,27,42,0.55) 0%, rgba(13,27,42,0.75) 100%)" }} />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-10" style={{ minHeight: "clamp(30vh, 40vh, 47vh)" }}>
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>
            Bestatter in {ort.name} · {ort.km} Entfernung
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            Ihr Bestatter in<br /><span style={{ color: C.gold }}>{ort.name}</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto mb-6" style={{ color: "rgba(255,255,255,0.8)" }}>
            {ort.description}
          </p>
          <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-8 py-4 rounded font-bold text-base transition-all hover:brightness-110" style={{ background: C.gold, color: C.navy }}>
            <Phone size={16} className="inline-block mr-1.5" style={{ verticalAlign: "middle" }} />{COMPANY.phone}, 24/7
          </a>
        </div>
      </section>

      {/* Local SEO text */}
      <section className="py-16 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div ref={useFadeIn()}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>
              Vogt Bestattungen für {ort.name}
            </p>
            <h2 className="text-3xl font-bold mb-6" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Persönlich. Nah. Für Sie da.
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: C.anthracite }}>{ort.seoText}</p>
            <div className="flex flex-col gap-2">
              {["24/7 telefonisch erreichbar", "Überführung aus " + ort.name + " und Umgebung", "Alle Bestattungsarten", "Zertifizierte Trauerbegleitung für Kinder", "FriedWald®-Partner", "Mitglied VuB & Bestattungstreuhand"].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm" style={{ color: C.anthracite }}>
                  <span style={{ color: C.gold }}>✦</span> {item}
                </div>
              ))}
            </div>
          </div>
          <div ref={useFadeIn(150)}>
            <LazyImg src={ort.img} alt={`Bestatter ${ort.name}`} className="w-full rounded-2xl object-cover" style={{ maxHeight: "400px", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }} />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useFadeIn()} className="text-center mb-10">
            <h2 className="text-2xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Unsere Leistungen in {ort.name}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { Icon: Feather, title: "Erdbestattung", href: "/bestattungsarten/erdbestattung" },
              { Icon: Flame, title: "Feuerbestattung", href: "/bestattungsarten/feuerbestattung" },
              { Icon: TreePine, title: "Baumbestattung (FriedWald®)", href: "/bestattungsarten/baumbestattung" },
              { Icon: Waves, title: "Seebestattung", href: "/bestattungsarten/seebestattung" },
              { Icon: Heart, title: "Trauerbegleitung Kinder", href: "/trauerbegleitung" },
              { Icon: ClipboardList, title: "Bestattungsvorsorge", href: "/vorsorge" },
            ].map((s, i) => {
              const ref = useFadeIn(i * 60);
              return (
                <Link key={s.title} href={s.href}>
                  <div ref={ref} className="flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md" style={{ background: C.white, border: `1px solid ${C.cream}` }}>
                    <s.Icon size={20} style={{ color: C.gold, flexShrink: 0 }} />
                    <span className="text-sm font-semibold" style={{ color: C.navy }}>{s.title}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other locations */}
      <section className="py-14 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: C.gold }}>Auch in Ihrer Nähe</p>
          <h2 className="text-xl font-bold mb-6" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>Wir sind in der gesamten Teck-Region für Sie da</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {Object.entries(ortschaften).map(([slug, o]) => (
              <Link key={slug} href={`/bestatter/${slug}`}>
                <span className="px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all hover:bg-white/10" style={{ border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)" }}>
                  {o.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-6 text-center" style={{ background: C.warmWhite }}>
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-3" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Jetzt Kontakt aufnehmen</h2>
          <p className="text-base mb-6" style={{ color: C.stone }}>Wir sind 24 Stunden für Sie erreichbar, auch in {ort.name}.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm transition-all hover:brightness-110" style={{ background: C.gold, color: C.navy }}>
              <Phone size={16} className="inline-block mr-1.5" style={{ verticalAlign: "middle" }} /> Anrufen
            </a>
            <Link href="/kontakt">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm cursor-pointer" style={{ background: C.navy, color: C.white }}>
                Kontaktformular →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
