/**
 * VOGT Bestattungen – FAQ
 * SEO: Rich snippets target, "Bestattung Kosten", "Trauerfall was tun", "Bestatter Kirchheim"
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Feather, Banknote, Leaf, ClipboardList, Heart, Phone } from "lucide-react";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO, { breadcrumbSchema, faqSchema } from "../../components/SEO";
import CtaSection from "../../components/CtaSection";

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

const categories = [
  {
    title: "Im Trauerfall",
    Icon: Feather,
    linkHref: "/im-trauerfall",
    linkLabel: "Mehr erfahren: Im Trauerfall →",
    faqs: [
      { q: "Was muss ich tun, wenn jemand gestorben ist?", a: "Rufen Sie zunächst einen Arzt oder Notarzt, der den Tod feststellt und den Totenschein ausstellt. Danach können Sie uns jederzeit anrufen, Wir übernehmen alle weiteren Schritte: Überführung, Behördengänge, Planung der Bestattung. Sie müssen sich um nichts kümmern." },
      { q: "Sind Sie wirklich 24 Stunden erreichbar?", a: `Ja, ${COMPANY.phone} ist rund um die Uhr besetzt. Kein Anrufbeantworter, kein Callcenter. Sie sprechen direkt mit uns.` },
      { q: "Wie schnell können Sie kommen?", a: "Wir sind in der Regel innerhalb weniger Stunden bei Ihnen, ob zu Hause, im Krankenhaus, im Pflegeheim oder an einem anderen Ort in der Region." },
      { q: "Was passiert mit dem Verstorbenen bis zur Bestattung?", a: "Wir überführen den Verstorbenen in unsere Räumlichkeiten und wenn Sie sich persönlich verabschieden möchten, ist das jederzeit möglich." },
      { q: "Kann ich den Verstorbenen zu Hause aufbahren?", a: "Ja, das ist in Deutschland möglich. Wir erklären Ihnen die rechtlichen Voraussetzungen und helfen Ihnen dabei." },
    ],
  },
  {
    title: "Kosten & Finanzen",
    Icon: Banknote,
    linkHref: "/bestattungsvorsorge",
    linkLabel: "Mehr erfahren: Bestattungsvorsorge →",
    faqs: [
      { q: "Was kostet eine Bestattung?", a: "Die Gesamtkosten richten sich ganz nach der gewählten Bestattungsart, den Gebühren des Friedhofs und Ihren persönlichen Wünschen. Uns ist es wichtig, dass Sie in dieser Situation vollkommene Klarheit haben: Deshalb erstellen wir für Sie ein maßgeschneidertes, schriftliches Angebot. Sie behalten von Anfang an den sicheren Überblick." },
      { q: "Übernimmt die Krankenkasse die Bestattungskosten?", a: "Nein, die gesetzliche Krankenversicherung übernimmt keine Bestattungskosten. Manche privaten Lebens- oder Sterbegeldversicherungen leisten jedoch einen Beitrag. Wir helfen Ihnen bei der Klärung." },
      { q: "Was ist Sterbegeld und wer bekommt es?", a: "Sterbegeld ist eine Leistung aus einer privaten Sterbegeldversicherung. Es gibt kein gesetzliches Sterbegeld mehr. Wenn der Verstorbene eine solche Versicherung hatte, helfen wir Ihnen bei der Abwicklung." },
      { q: "Kann ich Bestattungskosten steuerlich absetzen?", a: "Ja, Bestattungskosten können unter Umständen als außergewöhnliche Belastungen steuerlich geltend gemacht werden. Wir stellen Ihnen alle notwendigen Belege aus." },
    ],
  },
  {
    title: "Bestattungsarten",
    Icon: Leaf,
    linkHref: "/bestattungsarten",
    linkLabel: "Alle Bestattungsarten im Überblick →",
    faqs: [
      { q: "Was ist der Unterschied zwischen Erd- und Feuerbestattung?", a: "Bei der Erdbestattung wird der Sarg auf einem Friedhof beigesetzt. Bei der Feuerbestattung (Kremation) wird der Verstorbene eingeäschert, die Urne kann dann auf einem Friedhof, im FriedWald® oder auf See beigesetzt werden." },
      { q: "Was ist eine FriedWald®-Bestattung?", a: "FriedWald® ist eine naturnahe Bestattungsform im Wald. Die Urne wird an einem Baum beigesetzt, ohne Grabpflege, mitten in der Natur. Als FriedWald®-Partner begleiten wir Sie durch den gesamten Prozess." },
      { q: "Ist eine anonyme Bestattung möglich?", a: "Ja, anonyme Bestattungen sind möglich, auf einem Friedhof ohne Grabstein oder im FriedWald®. Wir beraten Sie zu allen Möglichkeiten." },
      { q: "Kann ich eine Bestattung im Ausland durchführen lassen?", a: "Ja, wir koordinieren auch internationale Überführungen und Bestattungen im Ausland. Sprechen Sie uns an." },
    ],
  },
  {
    title: "Vorsorge",
    Icon: ClipboardList,
    linkHref: "/leistungen/vorsorge",
    linkLabel: "Mehr erfahren: Vorsorge-Leistungen →",
    faqs: [
      { q: "Was ist eine Bestattungsvorsorge?", a: "Mit einer Bestattungsvorsorge legen Sie Ihre Wünsche für die eigene Bestattung schriftlich fest und sichern die Finanzierung. So entlasten Sie Ihre Familie und legen fest, wie alles ablaufen soll." },
      { q: "Ist mein Vorsorgekapital sicher?", a: "Ja, Wir arbeiten mit der Bestattungstreuhand zusammen. Ihr Kapital wird treuhänderisch und insolvenzgeschützt verwaltet. Es steht ausschließlich für Ihre Bestattung zur Verfügung." },
      { q: "Kann ich einen Vorsorgevertrag kündigen?", a: "Ja, Vorsorgeverträge sind in der Regel jederzeit kündbar. Das angesparte Kapital wird Ihnen zurückerstattet." },
      { q: "Ab welchem Alter sollte ich vorsorgen?", a: "Es gibt kein falsches Alter für die Vorsorge. Je früher Sie vorsorgen, desto mehr entlasten Sie Ihre Familie und desto günstiger sind die gesicherten Preise." },
    ],
  },
  {
    title: "Trauerbegleitung",
    Icon: ({ size, style }: { size?: number; style?: React.CSSProperties }) => <img src={ASSETS.herzGoldIcon} alt="" width={size || 32} height={size || 32} style={{ ...style, objectFit: "contain" }} />,
    linkHref: "/trauerbegleitung",
    linkLabel: "Mehr erfahren: Trauerbegleitung →",
    faqs: [
      { q: "Was ist Trauerbegleitung?", a: "Trauerbegleitung ist eine Begleitung für Menschen, die einen Verlust erlebt haben. Sie gibt Raum für die Trauer, ohne Zeitdruck und ohne Erwartungen." },
      { q: "Bieten Sie auch Trauerbegleitung für Kinder an?", a: "Ja, Leonie Vogt ist zertifizierte Trauerbegleiterin für Kinder und begleitet Kinder in jedem Alter." },
      { q: "Muss ich für Trauerbegleitung zahlen?", a: "Das erste Gespräch ist immer kostenlos. Die weiteren Kosten besprechen wir gemeinsam, je nach Umfang." },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-lg overflow-hidden transition-all"
      style={{ border: `1px solid ${open ? "rgba(221,170,42,0.3)" : "#e8e0d4"}`, background: open ? "rgba(221,170,42,0.04)" : "#fff" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 p-5 text-left"
        style={{ fontFamily: "'Source Sans 3', sans-serif" }}
      >
        <span className="text-base font-semibold leading-snug" style={{ color: "#0d1b2a" }}>{q}</span>
        <span className="flex-shrink-0 text-lg transition-transform" style={{ color: "#ddaa2a", transform: open ? "rotate(45deg)" : "rotate(0)" }}>+</span>
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm leading-relaxed" style={{ color: "#6b7280" }}>
          {a}
        </div>
      )}
    </div>
  );
}

// Flatten all FAQs from all categories for the FAQPage schema
const allFaqs = categories.flatMap(cat => cat.faqs);

export default function FAQ() {
  return (
    <Layout>
      <SEO
        title="FAQ Bestattung Kirchheim Teck | Häufige Fragen | VOGT Bestattungen"
        description="Antworten auf Ihre Fragen zur Bestattung: Kosten, Ablauf, Bestattungsarten, Vorsorge, Trauerbegleitung. VOGT Bestattungen Kirchheim/Teck, 24/7 erreichbar."
        canonical="/faq"
        jsonLd={[
          breadcrumbSchema([
            { name: "Startseite", url: "/" },
            { name: "FAQ", url: "/faq" },
          ]),
          faqSchema(allFaqs),
        ]}
      />
      {/* Hero */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(30vh, 40vh, 47vh)",
          backgroundImage: `url(${ASSETS.imgFoggyForest})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,27,42,0.85) 0%, rgba(13,27,42,0.65) 100%)" }} />
        <div style={{ position: "relative", zIndex: 10, maxWidth: "56rem", margin: "0 auto", padding: "clamp(3rem, 6rem, 6rem) 1.5rem clamp(2rem, 5rem, 5rem)", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "clamp(0.6rem, 0.6875rem, 0.75rem)", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1rem" }}>
            Häufige Fragen
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: C.white, lineHeight: 1.1, marginBottom: "1.25rem" }}>
            Antworten auf Ihre wichtigsten Fragen
          </h1>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 1.5rem)", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
            Ehrlich und verständlich erklärt.
          </p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-8 md:py-16 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-4xl mx-auto space-y-14">
          {categories.map((cat, ci) => {
            const ref = useFadeIn(ci * 60);
            return (
              <div key={cat.title} ref={ref}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl"><cat.Icon size={32} style={{ color: C.gold }} /></span>
                  <h2 className="text-2xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{cat.title}</h2>
                </div>
                <div className="space-y-3">
                  {cat.faqs.map(faq => <FAQItem key={faq.q} q={faq.q} a={faq.a} />)}
                </div>
                {cat.linkHref && (
                  <div className="mt-4">
                    <Link href={cat.linkHref}>
                      <span
                        className="inline-flex items-center text-sm font-medium cursor-pointer transition-colors"
                        style={{ color: C.gold, fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {cat.linkLabel}
                      </span>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
      <CtaSection />
    </Layout>
  );
}
