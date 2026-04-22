/**
 * VOGT Bestattungen – Bestattungsvorsorge
 * Design: Editorial luxury — Navy + Gold + Warmweiß
 * SEO: "Bestattungsvorsorge Kirchheim Teck", "Vorsorge Bestattung"
 * CRO: Trust via Treuhand partner, cost transparency, personal CTA
 */
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO, { breadcrumbSchema } from "../../components/SEO";

const vorteile = [
  {
    icon: "🛡️",
    title: "Finanzielle Sicherheit",
    desc: "Ihre Familie wird vor unerwarteten Kosten geschützt. Die Vorsorge deckt alle Bestattungsleistungen ab — von der Beisetzung bis zur Grabpflege.",
  },
  {
    icon: "📋",
    title: "Selbstbestimmt entscheiden",
    desc: "Sie legen heute fest, wie Ihre Bestattung aussehen soll — nach Ihren persönlichen Wünschen, ohne Kompromisse.",
  },
  {
    icon: "💛",
    title: "Entlastung für Angehörige",
    desc: "In einer emotional schweren Zeit müssen Ihre Liebsten keine schwierigen Entscheidungen unter Zeitdruck treffen.",
  },
  {
    icon: "🔒",
    title: "Treuhänderisch gesichert",
    desc: "Ihr Vorsorgekapital wird treuhänderisch verwaltet — sicher, zweckgebunden und unabhängig von der wirtschaftlichen Lage des Bestattungsunternehmens.",
  },
];

const leistungen = [
  "Bestattungsart und -form nach Ihren Wünschen",
  "Sarg oder Urne in gewünschter Ausführung",
  "Trauerfeier und Zeremonie",
  "Grabgestaltung und Grabpflege",
  "Überführung und Formalitäten",
  "Abräumen der Grabstätte",
];

const faqItems = [
  {
    q: "Was ist Bestattungsvorsorge?",
    a: "Bestattungsvorsorge bedeutet, dass Sie zu Lebzeiten Ihre eigene Bestattung planen und finanziell absichern. Sie legen fest, wie Ihre Bestattung aussehen soll, und hinterlegen das nötige Kapital treuhänderisch — damit Ihre Familie im Ernstfall weder Entscheidungen unter Zeitdruck treffen noch finanzielle Belastungen tragen muss.",
  },
  {
    q: "Wie wird mein Vorsorgekapital gesichert?",
    a: "Das Kapital wird treuhänderisch von der WÜRTTEMBERGISCHEN FRIEDHOFSGÄRTNER EG oder der Bestattungs Treuhand verwaltet. Es ist zweckgebunden und geschützt — selbst wenn das Bestattungsunternehmen in wirtschaftliche Schwierigkeiten geraten sollte.",
  },
  {
    q: "Was ist eine Sterbegeldversicherung?",
    a: "Eine Sterbegeldversicherung ist eine weitere Möglichkeit der Vorsorge. Sie zahlen monatliche Beiträge, und im Todesfall wird die vereinbarte Summe ausgezahlt — z. B. über die BVaG. So entlasten Sie Ihre Angehörigen von Bestattungskosten.",
  },
  {
    q: "Kann ich auch Grabgestaltung und -pflege einschließen?",
    a: "Ja. Im Rahmen der Vorsorge können alle Leistungen abgedeckt werden — von der Bestattung über die Grabgestaltung und -pflege bis hin zum späteren Abräumen der Grabstätte.",
  },
  {
    q: "Was kostet eine Bestattung ungefähr?",
    a: "Der genaue Preis hängt von vielen Faktoren ab: Bestattungsart, Friedhof, Sarg oder Urne, Trauerredner, Blumenschmuck und mehr. In einem persönlichen Beratungsgespräch erhalten Sie eine transparente Kostenübersicht — ganz nach Ihren Wünschen und Ihrem Budget.",
  },
  {
    q: "Kann ich meine Vorsorge jederzeit ändern?",
    a: "Ja. Ihre Vorsorge kann jederzeit angepasst werden — wenn sich Ihre Wünsche ändern oder neue Möglichkeiten entstehen. Sprechen Sie uns einfach an.",
  },
];

export default function Bestattungsvorsorge() {
  return (
    <Layout>
      <SEO
        title="Bestattungsvorsorge Kirchheim Teck | VOGT Bestattungen"
        description="Jetzt Bestattung vorsorgen: treuhänderisch gesichert, selbstbestimmt und entlastend für Ihre Familie. Persönliche Beratung durch Leonie Vogt in Dettingen unter Teck."
        canonical="/bestattungsvorsorge"
        jsonLd={[
          breadcrumbSchema([
            { name: "Startseite", url: "/" },
            { name: "Bestattungsvorsorge", url: "/bestattungsvorsorge" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqItems.map(item => ({
              "@type": "Question",
              "name": item.q,
              "acceptedAnswer": { "@type": "Answer", "text": item.a },
            })),
          },
        ]}
      />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative py-32 px-6 md:px-10 overflow-hidden" style={{ background: C.navy, minHeight: "52vh" }}>
        <div
          className="absolute inset-0"
          style={{ backgroundImage: `url(${ASSETS.imgFoggyForest})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.1 }}
          aria-hidden="true"
        />
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${C.navy} 0%, rgba(13,27,42,0.82) 100%)` }} />
        <div className="relative z-10 max-w-4xl mx-auto reveal">
          <p className="section-label mb-4" style={{ color: C.gold }}>Bestattungsvorsorge</p>
          <h1 className="display-heading mb-6" style={{ color: C.white }}>
            Gut vorbereitet sein<br />
            <em style={{ color: C.gold, fontStyle: "italic" }}>schafft Sicherheit.</em>
          </h1>
          <p className="text-lg max-w-2xl mb-10" style={{ color: "rgba(255,255,255,0.68)", lineHeight: "1.75" }}>
            Treffen Sie heute Ihre Entscheidungen in Ruhe — damit Ihre Familie morgen entlastet ist.
            Wir begleiten Sie persönlich bei der Planung Ihrer Bestattungsvorsorge.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold">
              Jetzt beraten lassen
            </a>
            <Link href="/kontakt">
              <span className="btn-ghost-light cursor-pointer">
                Rückruf anfragen →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── WARUM VORSORGE ───────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 reveal">
            <p className="section-label mb-3" style={{ color: C.gold }}>Warum Vorsorge?</p>
            <h2 className="editorial-heading mb-4" style={{ color: C.navy }}>
              Ein Geschenk an Ihre Familie
            </h2>
            <p className="text-base max-w-2xl mx-auto" style={{ color: C.stone, lineHeight: "1.8" }}>
              Leider denken die meisten Menschen nicht über den Tod und ihre eigene Bestattung nach.
              Wenn der Tag gekommen ist, stehen die Angehörigen nicht nur vor riesigen Entscheidungen,
              sondern auch vor großen Kosten. Eine gute Vorbereitung kann Ihre Familie stark entlasten.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vorteile.map((v, i) => (
              <div
                key={v.title}
                className="luxury-card reveal"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="font-semibold mb-2 text-base" style={{ color: C.navy, fontFamily: "'Cormorant Garamond', 'Playfair Display', serif" }}>{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.stone }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TREUHAND PARTNER ─────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <p className="section-label mb-3" style={{ color: C.gold }}>Unser Treuhand-Partner</p>
            <h2 className="editorial-heading mb-6" style={{ color: C.navy }}>
              Ihr Kapital ist sicher —<br />treuhänderisch verwaltet
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.anthracite, lineHeight: "1.8" }}>
              Im Bereich Bestattungsvorsorge haben wir uns mit der Baden-Württembergischen Treuhandstelle
              <strong> WÜRTTEMBERGISCHE FRIEDHOFSGÄRTNER EG</strong> zusammengeschlossen. Sie bietet die
              treuhänderische Verwaltung von anvertrauten Geldern für die persönliche Vorsorge und
              Sicherstellung der im Treuhandvertrag vereinbarten Leistungen.
            </p>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.stone, lineHeight: "1.8" }}>
              Es können alle Leistungen von der Bestattung über die Grabgestaltung und -pflege bis hin
              zum Abräumen der Grabstätte abgeschlossen werden. Auch die <strong>Bestattungs Treuhand</strong> steht
              als Partner für die treuhänderische Verwaltung von Bestattungsvorsorge zur Verfügung.
            </p>
            <p className="text-base leading-relaxed" style={{ color: C.stone, lineHeight: "1.8" }}>
              Alternativ sind <strong>Sterbegeldversicherungen</strong>, wie sie beispielsweise die BVaG anbietet,
              eine wirksame Vorsorge. Sie nehmen Kostendruck in einer emotional herausfordernden Zeit
              und schaffen damit Entlastung für die Angehörigen.
            </p>
          </div>
          <div className="reveal" style={{ animationDelay: "150ms" }}>
            <div className="rounded-2xl p-8" style={{ background: C.navy, boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
              <p className="section-label mb-5" style={{ color: C.gold }}>Was ist alles absicherbar?</p>
              <ul className="space-y-3">
                {leistungen.map((l, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: C.gold, color: C.navy }}>✓</span>
                    <span className="text-sm" style={{ color: "rgba(255,255,255,0.82)", lineHeight: "1.6" }}>{l}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6" style={{ borderTop: "1px solid rgba(221,170,42,0.2)" }}>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Alle Leistungen werden in einem persönlichen Beratungsgespräch individuell festgelegt.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── KOSTEN ───────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 reveal">
            <p className="section-label mb-3" style={{ color: C.gold }}>Kosten & Transparenz</p>
            <h2 className="editorial-heading" style={{ color: C.navy }}>
              Was kostet eine Bestattung?
            </h2>
          </div>
          <div className="luxury-card reveal" style={{ animationDelay: "100ms" }}>
            <p className="text-base leading-relaxed mb-4" style={{ color: C.anthracite, lineHeight: "1.8" }}>
              Der endgültige Preis ist schwer im Voraus zu kalkulieren, da eine Bestattung über die
              Bestattungsart hinaus von vielen Faktoren abhängt — Friedhofsverwalter, Ärzte,
              Pfarrämter / Trauerredner, Musiker und weitere Kosten für Dekoration, Grab, Sarg,
              Überführung usw.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: C.stone, lineHeight: "1.8" }}>
              In einem <strong>individuellen Beratungsgespräch</strong> erfahren Sie genau, welche Kosten
              in welcher Höhe für die gewünschten Ausführungen auf Sie zukommen. Wir helfen Ihnen dabei,
              die Bestattung ganz nach Wunsch und Budget zu gestalten — ohne versteckte Kosten.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold">
                {COMPANY.phone}
              </a>
              <Link href="/kontakt">
                <span className="btn-ghost-dark cursor-pointer">
                  Kostenloses Beratungsgespräch →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 reveal">
            <p className="section-label mb-3" style={{ color: C.gold }}>Häufige Fragen</p>
            <h2 className="editorial-heading" style={{ color: C.navy }}>
              Ihre Fragen zur Vorsorge
            </h2>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div
                key={item.q}
                className="luxury-card reveal"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <h3 className="font-semibold mb-2 text-base" style={{ color: C.navy, fontFamily: "'Cormorant Garamond', 'Playfair Display', serif" }}>
                  {item.q}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: C.stone, lineHeight: "1.7" }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="py-28 px-6 text-center" style={{ background: C.navy }}>
        <div className="max-w-2xl mx-auto reveal">
          <img
            src={ASSETS.logoHeartPng}
            alt="VOGT Bestattungen"
            className="w-16 h-16 mx-auto mb-6 object-contain"
            loading="lazy"
            width={64}
            height={64}
          />
          <h2 className="editorial-heading mb-4" style={{ color: C.white }}>
            Sprechen Sie uns an.<br />
            <em style={{ color: C.gold, fontStyle: "italic" }}>Wir beraten Sie gerne persönlich.</em>
          </h2>
          <p className="text-base mb-10" style={{ color: "rgba(255,255,255,0.58)", lineHeight: "1.75" }}>
            Gerne stehen wir Ihnen bei allen Fragen zur Verfügung und helfen Ihnen bei der Planung.
            Rufen Sie uns an oder senden Sie uns eine Nachricht.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold">
              {COMPANY.phone}
            </a>
            <Link href="/kontakt">
              <span className="btn-ghost-light cursor-pointer">
                Kontakt aufnehmen →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
