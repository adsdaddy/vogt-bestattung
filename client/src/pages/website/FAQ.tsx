/**
 * VOGT Bestattungen – FAQ
 * SEO: Rich snippets target, "Bestattung Kosten", "Trauerfall was tun", "Bestatter Kirchheim"
 */
import { useEffect, useRef, useState } from "react";
import Layout, { C } from "../../components/Layout";
import { COMPANY } from "../../../../shared/company";
import SEO, { breadcrumbSchema, faqSchema } from "../../components/SEO";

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
    icon: "🕊️",
    faqs: [
      { q: "Was muss ich tun, wenn jemand gestorben ist?", a: "Rufen Sie zunächst einen Arzt oder Notarzt, der den Tod feststellt und den Totenschein ausstellt. Danach können Sie uns jederzeit anrufen — wir übernehmen alle weiteren Schritte: Überführung, Behördengänge, Planung der Bestattung. Sie müssen sich um nichts kümmern." },
      { q: "Sind Sie wirklich 24 Stunden erreichbar?", a: `Ja — ${COMPANY.phone} ist rund um die Uhr besetzt. Kein Anrufbeantworter, kein Callcenter. Sie sprechen direkt mit uns.` },
      { q: "Wie schnell können Sie kommen?", a: "Wir sind in der Regel innerhalb weniger Stunden bei Ihnen — ob zu Hause, im Krankenhaus, im Pflegeheim oder an einem anderen Ort in der Region." },
      { q: "Was passiert mit dem Verstorbenen bis zur Bestattung?", a: "Wir überführen den Verstorbenen in unsere Räumlichkeiten und sorgen für eine würdevolle Aufbahrung. Auf Wunsch ermöglichen wir Ihnen eine persönliche Verabschiedung." },
      { q: "Kann ich den Verstorbenen zu Hause aufbahren?", a: "Ja, das ist in Deutschland möglich. Wir beraten Sie gerne zu den rechtlichen Voraussetzungen und unterstützen Sie dabei." },
    ],
  },
  {
    title: "Kosten & Finanzen",
    icon: "💰",
    faqs: [
      { q: "Was kostet eine Bestattung?", a: "Die Kosten variieren je nach Bestattungsart, Friedhof und Ihren Wünschen. Eine einfache Feuerbestattung beginnt ab ca. 2.000 €, eine Erdbestattung ab ca. 3.500 €. Wir erstellen Ihnen immer ein transparentes, schriftliches Angebot — ohne versteckte Kosten." },
      { q: "Übernimmt die Krankenkasse die Bestattungskosten?", a: "Nein, die gesetzliche Krankenversicherung übernimmt keine Bestattungskosten. Manche privaten Lebens- oder Sterbegeldversicherungen leisten jedoch einen Beitrag. Wir helfen Ihnen bei der Klärung." },
      { q: "Was ist Sterbegeld und wer bekommt es?", a: "Sterbegeld ist eine Leistung aus einer privaten Sterbegeldversicherung. Es gibt kein gesetzliches Sterbegeld mehr. Wenn der Verstorbene eine solche Versicherung hatte, helfen wir Ihnen bei der Abwicklung." },
      { q: "Kann ich Bestattungskosten steuerlich absetzen?", a: "Ja, Bestattungskosten können unter Umständen als außergewöhnliche Belastungen steuerlich geltend gemacht werden. Wir stellen Ihnen alle notwendigen Belege aus." },
    ],
  },
  {
    title: "Bestattungsarten",
    icon: "🌿",
    faqs: [
      { q: "Was ist der Unterschied zwischen Erd- und Feuerbestattung?", a: "Bei der Erdbestattung wird der Sarg auf einem Friedhof beigesetzt. Bei der Feuerbestattung (Kremation) wird der Verstorbene eingeäschert, die Urne kann dann auf einem Friedhof, im FriedWald® oder auf See beigesetzt werden." },
      { q: "Was ist eine FriedWald®-Bestattung?", a: "FriedWald® ist eine naturnahe Bestattungsform im Wald. Die Urne wird an einem Baum beigesetzt — ohne Grabpflege, mitten in der Natur. Als FriedWald®-Partner begleiten wir Sie durch den gesamten Prozess." },
      { q: "Ist eine anonyme Bestattung möglich?", a: "Ja, anonyme Bestattungen sind möglich — auf einem Friedhof ohne Grabstein oder im FriedWald®. Wir beraten Sie zu allen Möglichkeiten." },
      { q: "Kann ich eine Bestattung im Ausland durchführen lassen?", a: "Ja, wir koordinieren auch internationale Überführungen und Bestattungen im Ausland. Sprechen Sie uns an." },
    ],
  },
  {
    title: "Vorsorge",
    icon: "📋",
    faqs: [
      { q: "Was ist eine Bestattungsvorsorge?", a: "Mit einer Bestattungsvorsorge legen Sie Ihre Wünsche für die eigene Bestattung schriftlich fest und sichern die Finanzierung. So entlasten Sie Ihre Familie und stellen sicher, dass alles nach Ihren Vorstellungen geschieht." },
      { q: "Ist mein Vorsorgekapital sicher?", a: "Ja — wir arbeiten mit der Bestattungstreuhand zusammen. Ihr Kapital wird treuhänderisch und insolvenzgeschützt verwaltet. Es steht ausschließlich für Ihre Bestattung zur Verfügung." },
      { q: "Kann ich einen Vorsorgevertrag kündigen?", a: "Ja, Vorsorgeverträge sind in der Regel jederzeit kündbar. Das angesparte Kapital wird Ihnen zurückerstattet." },
      { q: "Ab welchem Alter sollte ich vorsorgen?", a: "Es gibt kein falsches Alter für die Vorsorge. Je früher Sie vorsorgen, desto mehr entlasten Sie Ihre Familie und desto günstiger sind die gesicherten Preise." },
    ],
  },
  {
    title: "Trauerbegleitung",
    icon: "💛",
    faqs: [
      { q: "Was ist Trauerbegleitung?", a: "Trauerbegleitung ist eine professionelle Unterstützung für Menschen, die einen Verlust erlebt haben. Sie hilft dabei, die Trauer zu verarbeiten und einen Weg zurück ins Leben zu finden — ohne Zeitdruck." },
      { q: "Bieten Sie auch Trauerbegleitung für Kinder an?", a: "Ja — und das ist unser besonderes Alleinstellungsmerkmal: Leonie Vogt ist zertifizierte Trauerbegleiterin für Kinder und die einzige spezialisierte Fachkraft im Umkreis von Kirchheim unter Teck." },
      { q: "Muss ich für Trauerbegleitung zahlen?", a: "Das erste Gespräch ist immer kostenlos. Die weiteren Kosten besprechen wir individuell — je nach Umfang und Bedarf." },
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
        description="Antworten auf Ihre Fragen zur Bestattung: Kosten, Ablauf, Bestattungsarten, Vorsorge, Trauerbegleitung. VOGT Bestattungen Kirchheim/Teck — 24/7 erreichbar."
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
      <section className="relative py-20 px-6 md:px-10 text-center" style={{ background: C.navy }}>
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>Häufige Fragen</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            Antworten auf Ihre<br /><span style={{ color: C.gold }}>wichtigsten Fragen</span>
          </h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.6)" }}>
            Wir beantworten die häufigsten Fragen rund um Bestattung, Vorsorge, Kosten und Trauerbegleitung — ehrlich und verständlich.
          </p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-16 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-4xl mx-auto space-y-14">
          {categories.map((cat, ci) => {
            const ref = useFadeIn(ci * 60);
            return (
              <div key={cat.title} ref={ref}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{cat.icon}</span>
                  <h2 className="text-2xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>{cat.title}</h2>
                </div>
                <div className="space-y-3">
                  {cat.faqs.map(faq => <FAQItem key={faq.q} q={faq.q} a={faq.a} />)}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-6 text-center" style={{ background: C.navy }}>
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-3" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>Noch Fragen?</h2>
          <p className="text-base mb-6" style={{ color: "rgba(255,255,255,0.55)" }}>Rufen Sie uns einfach an — wir sind 24 Stunden für Sie da.</p>
          <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-8 py-4 rounded font-bold text-base transition-all hover:brightness-110" style={{ background: C.gold, color: C.navy }}>
            📞 {COMPANY.phone}
          </a>
        </div>
      </section>
    </Layout>
  );
}
