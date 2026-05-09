/**
 * VOGT Bestattungen – Bestattungsarten Unterseiten (dynamisch)
 * Routen: /bestattungsarten/:art
 * CRO-optimiert: Benefit-Bullets, Mid-Content-CTA, FAQ, Related Arts, Phone-CTA
 * Fix: Kein .reveal CSS-Klassen-System — eigener useReveal-Hook mit Inline-Styles
 */
import { useEffect, useRef } from "react";
import { Link, useParams } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO, { breadcrumbSchema, faqSchema } from "../../components/SEO";
import { LazyImg } from "../../components/LazyImg";

// -- Reveal hook (Inline-Styles, kein CSS-Klassen-System) ---------------------
function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = `opacity 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

// -- Data ---------------------------------------------------------------------
interface BestattungsartData {
  title: string;
  subtitle: string;
  heroImg: string;
  seoTitle: string;
  intro: string;
  description: string[];
  details: { label: string; value: string }[];
  benefits: string[];
  process?: { step: string; label: string; desc: string }[];
  faq: { q: string; a: string }[];
  relatedArts: string[];
  icon: string;
  color: string;
}

const arten: Record<string, BestattungsartData> = {
  "anonyme-bestattung": {
    title: "Anonyme Bestattung",
    subtitle: "Würdevoll und diskret — ohne namentliche Kennzeichnung",
    heroImg: ASSETS.bestattungAnonym,
    seoTitle: "Anonyme Bestattung Kirchheim Teck | Vogt Bestattungen",
    icon: "🌿",
    color: "#2D6A4F",
    intro: "Eine anonyme Bestattung bedeutet nicht, dass der Abschied würdelos ist. Im Gegenteil: Wir gestalten jeden Abschied mit der gleichen Sorgfalt und Herzlichkeit — auch wenn kein Grabstein den Namen trägt.",
    description: [
      "Bei einer anonymen Bestattung wird der Verstorbene auf einem Gemeinschaftsgrabfeld bestattet, ohne dass die genaue Grabstelle bekannt gegeben wird. Diese Form der Bestattung wird häufig gewählt, wenn keine Angehörigen vorhanden sind, die das Grab pflegen könnten, oder wenn es dem ausdrücklichen Wunsch des Verstorbenen entspricht.",
      "Vogt Bestattungen begleitet Sie auch bei dieser Bestattungsform mit voller Aufmerksamkeit. Wir koordinieren alle Formalitäten, die Überführung und die Beisetzung — diskret, würdevoll und im Einklang mit Ihren Wünschen.",
      "Auf Wunsch organisieren wir eine kleine Trauerfeier im Familienkreis, bevor die Beisetzung stattfindet. So können Angehörige trotzdem Abschied nehmen — auch ohne festen Grabort.",
    ],
    benefits: [
      "Würdevoller Abschied ohne Grabpflege-Verpflichtung",
      "Günstigste Bestattungsform",
      "Trauerfeier im Familienkreis auf Wunsch möglich",
      "Wir übernehmen alle Formalitäten diskret",
    ],
    process: [
      { step: "01", label: "Kostenloser Erstkontakt", desc: "Leonie Vogt berät Sie persönlich — telefonisch oder vor Ort." },
      { step: "02", label: "Formalitäten & Überführung", desc: "Wir übernehmen Sterbeurkunde, Überführung und alle Behördengänge." },
      { step: "03", label: "Trauerfeier (optional)", desc: "Auf Wunsch gestalten wir eine kleine Feier im Familienkreis." },
      { step: "04", label: "Beisetzung", desc: "Würdevolle Beisetzung auf dem Gemeinschaftsgrabfeld." },
    ],
    details: [
      { label: "Grabform", value: "Gemeinschaftsgrabfeld ohne Namensstein" },
      { label: "Bestattungsart", value: "Erd- oder Feuerbestattung möglich" },
      { label: "Grabpflege", value: "Durch die Gemeinde / Friedhofsverwaltung" },
      { label: "Trauerfeier", value: "Auf Wunsch möglich" },
      { label: "Kosten", value: "Günstigste Bestattungsform" },
      { label: "Region", value: "Kirchheim/Teck, Dettingen, Umgebung" },
    ],
    faq: [
      { q: "Ist eine anonyme Bestattung würdevoll?", a: "Ja. Die anonyme Bestattung ist eine vollwertige, würdevolle Bestattungsform. Der Verstorbene wird mit der gleichen Sorgfalt bestattet wie bei jeder anderen Bestattungsart." },
      { q: "Können Angehörige trotzdem Abschied nehmen?", a: "Ja. Auf Wunsch organisieren wir eine Trauerfeier vor der Beisetzung. Angehörige können sich verabschieden, auch wenn die genaue Grabstelle anonym bleibt." },
      { q: "Wer pflegt das Grab?", a: "Bei anonymen Bestattungen übernimmt die Friedhofsverwaltung die Grabpflege. Angehörige müssen sich darum nicht kümmern." },
      { q: "Kann ich eine anonyme Bestattung vorsorgen?", a: "Ja. Im Rahmen unserer Bestattungsvorsorge können Sie eine anonyme Bestattung nach Ihren Wünschen festlegen und finanziell absichern." },
    ],
    relatedArts: ["erdbestattung", "feuerbestattung", "baumbestattung"],
  },
  "baumbestattung": {
    title: "Baumbestattung",
    subtitle: "FriedWald, RuheForst, BaumFrieden & Naturfrieden",
    heroImg: ASSETS.bestattungBaum,
    seoTitle: "Baumbestattung FriedWald BaumFrieden Kirchheim Teck | Vogt Bestattungen",
    icon: "🌲",
    color: "#2D6A4F",
    intro: "Als Partner von FriedWald, RuheForst und BaumFrieden begleiten wir Sie bei der naturnahen Baumbestattung. Vier verschiedene Wege, einen persönlichen Erinnerungsort in der Natur zu schaffen.",
    description: [
      "Bei einer Baumbestattung wird die Urne mit der Asche des Verstorbenen an den Wurzeln eines Baumes beigesetzt. Der Baum wird zum persönlichen Gedenkort, der wächst, blüht und über Generationen besteht.",
      "Wir arbeiten mit verschiedenen Partnern zusammen: FriedWald und RuheForst bieten Baumbestattungen in geschützten Naturwäldern an. BaumFrieden und Naturfrieden ermöglichen eine besondere Form: Die Asche wird in den Niederlanden einem Baum Ihrer Wahl beigegeben. Nach einer Wachstumsphase von vier bis neun Monaten kann der Baum an einem von Ihnen gewünschten Ort in Deutschland eingepflanzt werden.",
      "Sprechen Sie uns an, um mehr über die verschiedenen Möglichkeiten zu erfahren. Wir beraten Sie persönlich und finden gemeinsam die passende Lösung.",
    ],
    benefits: [
      "Partner von FriedWald, RuheForst, BaumFrieden & Naturfrieden",
      "Keine Grabpflege bei FriedWald und RuheForst",
      "Wunschort: Baum kann in Deutschland eingepflanzt werden (BaumFrieden)",
      "Wahl zwischen zahlreichen Baumarten",
      "Trauerfeier im Rahmen der Aschebeigabe möglich",
      "Familienbäume für mehrere Generationen möglich",
    ],
    process: [
      { step: "01", label: "Beratung & Wahl", desc: "Wir erklären alle Optionen und begleiten Sie bei der Wahl des passenden Angebots." },
      { step: "02", label: "Einaescherung", desc: "Wir koordinieren die Kremation und alle Formalitäten." },
      { step: "03", label: "Trauerfeier", desc: "Auf Wunsch gestalten wir eine persönliche Abschiedsfeier." },
      { step: "04", label: "Beisetzung / Einpflanzung", desc: "Würdevolle Beisetzung oder spätere Einpflanzung des Baumes am Wunschort." },
    ],
    details: [
      { label: "Partner", value: "FriedWald, RuheForst, BaumFrieden, Naturfrieden" },
      { label: "Bestattungsform", value: "Urnenbeisetzung an Baumwurzeln" },
      { label: "Grabpflege", value: "Keine bei FriedWald / RuheForst" },
      { label: "Wunschort", value: "Möglich bei BaumFrieden / Naturfrieden" },
      { label: "Baumarten", value: "Große Auswahl, für Deutschland geeignet" },
      { label: "Kontakt", value: "Tel. 015 566 866 603" },
    ],
    faq: [
      { q: "Was ist der Unterschied zwischen FriedWald und BaumFrieden?", a: "Bei FriedWald und RuheForst wird die Urne an einem Baum in einem geschützten Naturwald beigesetzt. Bei BaumFrieden wird die Asche in den Niederlanden einem Baum beigegeben, der nach einer Wachstumsphase an einem Wunschort in Deutschland eingepflanzt werden kann." },
      { q: "Welche Baumarten stehen bei BaumFrieden zur Auswahl?", a: "Sie können zwischen zahlreichen Baumarten wählen, die für die Bedingungen in Deutschland geeignet sind. Wir beraten Sie gerne bei der Auswahl." },
      { q: "Kann ich einen Baum für die ganze Familie wählen?", a: "Ja. Bei FriedWald und RuheForst sind sogenannte Familienbäume möglich, bei denen mehrere Urnen an einem Baum beigesetzt werden können." },
      { q: "Wo erhalte ich weitere Informationen zu BaumFrieden und Naturfrieden?", a: "Nehmen Sie bitte Kontakt mit uns auf: Tel. 015 566 866 603. Weitere Informationen finden Sie auch auf den Internetseiten unserer Umsetzungspartner." },
    ],
    relatedArts: ["feuerbestattung", "seebestattung", "anonyme-bestattung"],
  },
  "einaescherung": {
    title: "Einäscherung",
    subtitle: "Feuerbestattung — modern, flexibel, würdevoll",
    heroImg: ASSETS.bestattungEinaescherung,
    seoTitle: "Einäscherung Kremation Kirchheim Teck | Vogt Bestattungen",
    icon: "🔥",
    color: "#B45309",
    intro: "Die Einäscherung ist heute die häufigste Bestattungsform in Deutschland. Sie bietet maximale Flexibilität bei der Wahl des Beisetzungsortes — und wir begleiten Sie durch jeden Schritt.",
    description: [
      "Bei einer Einäscherung (Kremation) wird der Verstorbene in einem Krematorium eingeäschert. Die Asche wird in einer Urne aufbewahrt und kann anschließend auf verschiedene Arten beigesetzt werden: auf dem Friedhof, im FriedWald®, auf See oder in einer Gedenkstätte.",
      "Vogt Bestattungen übernimmt alle Schritte der Einäscherung: von der Überführung zum Krematorium über die Auswahl der Urne bis zur Beisetzung. Wir koordinieren alles — Sie müssen sich um nichts kümmern.",
      "Vor der Einäscherung kann auf Wunsch eine Trauerfeier stattfinden — in einer Kapelle, einem Bestattungshaus oder an einem persönlichen Ort. Wir gestalten die Feier gemeinsam mit Ihnen.",
    ],
    benefits: [
      "Maximale Flexibilität beim Beisetzungsort",
      "Urne auf Friedhof, im FriedWald® oder auf See beisetzbar",
      "Trauerfeier vor oder nach der Einäscherung möglich",
      "Wir koordinieren alles — von A bis Z",
    ],
    process: [
      { step: "01", label: "Erster Anruf", desc: "Wir sind 24/7 erreichbar — kein Anrufbeantworter, kein Callcenter." },
      { step: "02", label: "Überführung", desc: "Wir holen den Verstorbenen ab und koordinieren alle Formalitäten." },
      { step: "03", label: "Trauerfeier (optional)", desc: "Persönliche Abschiedsfeier vor der Einäscherung." },
      { step: "04", label: "Einäscherung & Beisetzung", desc: "Einäscherung im Krematorium, anschließend Beisetzung nach Wunsch." },
    ],
    details: [
      { label: "Prozess", value: "Überführung → Krematorium → Urne → Beisetzung" },
      { label: "Urnenauswahl", value: "Große Auswahl, auch individuelle Urnen" },
      { label: "Beisetzungsoptionen", value: "Friedhof, FriedWald®, See, Gedenkstätte" },
      { label: "Trauerfeier", value: "Vor oder nach der Einäscherung möglich" },
      { label: "Dauer", value: "Ca. 3–7 Tage bis zur Urnenübergabe" },
      { label: "Region", value: "Kirchheim/Teck, Dettingen, Umgebung" },
    ],
    faq: [
      { q: "Muss ich bei der Einäscherung anwesend sein?", a: "Nein. Die Einäscherung findet im Krematorium statt. Angehörige können, müssen aber nicht anwesend sein. Wir koordinieren alles für Sie." },
      { q: "Was passiert mit der Urne?", a: "Die Urne kann auf dem Friedhof beigesetzt, im FriedWald® an einem Baum bestattet, auf See verstreut oder in einer Gedenkstätte aufbewahrt werden." },
      { q: "Kann ich die Urne zu Hause aufbewahren?", a: "In Deutschland ist die Aufbewahrung einer Urne zu Hause gesetzlich nicht erlaubt. Die Urne muss an einem genehmigten Ort beigesetzt werden. Wir beraten Sie zu allen Optionen." },
      { q: "Wie lange dauert die Einäscherung?", a: "Die Einäscherung selbst dauert ca. 1–2 Stunden. Bis zur Urnenübergabe vergehen in der Regel 3–7 Tage, je nach Krematorium." },
    ],
    relatedArts: ["feuerbestattung", "baumbestattung", "seebestattung"],
  },
  "erdbestattung": {
    title: "Erdbestattung",
    subtitle: "Die klassische Bestattung — traditionell und würdevoll",
    heroImg: ASSETS.bestattungErd,
    seoTitle: "Erdbestattung Kirchheim Teck | Vogt Bestattungen",
    icon: "🕊️",
    color: "#0D1B2A",
    intro: "Die Erdbestattung ist die älteste und traditionellste Form der Bestattung. Wir begleiten Sie mit persönlichem Einsatz durch jeden Schritt — von der Überführung bis zur Trauerfeier.",
    description: [
      "Bei einer Erdbestattung wird der Verstorbene in einem Sarg auf dem Friedhof beigesetzt. Das Grab ist ein fester Ort der Erinnerung, den Angehörige besuchen und pflegen können — für viele Menschen ein wichtiger Teil der Trauerbewältigung.",
      "Vogt Bestattungen übernimmt alle Formalitäten: Sterbeurkunde, Überführung, Auswahl des Sarges, Gestaltung der Trauerfeier und Koordination mit dem Friedhof. Wir sind von der ersten Stunde an für Sie da.",
      "Die Trauerfeier kann in einer Kapelle, einer Kirche oder an einem persönlichen Ort stattfinden. Gemeinsam mit Ihnen gestalten wir eine Feier, die dem Leben des Verstorbenen gerecht wird — persönlich, würdevoll und von Herzen.",
    ],
    benefits: [
      "Fester Gedenkort — das Grab als Ort der Erinnerung",
      "Trauerfeier in Kapelle, Kirche oder persönlichem Ort",
      "Alle Grabarten: Einzel-, Familien- und Reihengrab",
      "Wir übernehmen alle Formalitäten von Anfang an",
    ],
    process: [
      { step: "01", label: "Erster Anruf", desc: "Wir sind 24/7 erreichbar — Leonie Vogt persönlich, kein Callcenter." },
      { step: "02", label: "Überführung & Formalitäten", desc: "Sterbeurkunde, Überführung, Sargauswahl — wir kümmern uns um alles." },
      { step: "03", label: "Trauerfeier gestalten", desc: "Gemeinsam planen wir eine würdevolle Feier nach Ihren Wünschen." },
      { step: "04", label: "Beisetzung", desc: "Begleitung bis zur letzten Ruhestätte auf dem Friedhof." },
    ],
    details: [
      { label: "Beisetzung", value: "Sarg auf dem Friedhof" },
      { label: "Grabarten", value: "Einzelgrab, Familiengrab, Reihengrab" },
      { label: "Grabpflege", value: "Durch Angehörige oder Friedhofsgärtner" },
      { label: "Nutzungszeit", value: "In der Regel 20–25 Jahre" },
      { label: "Trauerfeier", value: "Kapelle, Kirche oder persönlicher Ort" },
      { label: "Region", value: "Alle Friedhöfe in Kirchheim/Teck & Umgebung" },
    ],
    faq: [
      { q: "Auf welchem Friedhof kann ich bestatten lassen?", a: "Wir begleiten Bestattungen auf allen Friedhöfen in Kirchheim unter Teck, Dettingen, Weilheim, Bissingen, Lenningen, Owen, Holzmaden und Umgebung." },
      { q: "Wie lange bleibt das Grab bestehen?", a: "Die Nutzungszeit eines Grabes beträgt in der Regel 20–25 Jahre. Danach kann sie gegen eine Gebühr verlängert werden." },
      { q: "Wer pflegt das Grab?", a: "Die Grabpflege liegt bei den Angehörigen. Wir können Ihnen lokale Friedhofsgärtner empfehlen, die die Pflege übernehmen." },
      { q: "Kann die Trauerfeier auch ohne Kirche stattfinden?", a: "Ja. Wir gestalten Trauerfeiern in Kapellen, Kirchen, Bestattungshäusern oder an persönlichen Orten — unabhängig von Konfession oder Religion." },
    ],
    relatedArts: ["feuerbestattung", "anonyme-bestattung", "baumbestattung"],
  },
  "feuerbestattung": {
    title: "Feuerbestattung",
    subtitle: "Modern, flexibel und zunehmend beliebt",
    heroImg: ASSETS.bestattungFeuer,
    seoTitle: "Feuerbestattung Kirchheim Teck | Vogt Bestattungen",
    icon: "🔥",
    color: "#B45309",
    intro: "Die Feuerbestattung ist heute die häufigste Bestattungsform in Deutschland. Sie bietet Flexibilität, ist kostengünstiger als die Erdbestattung und ermöglicht vielfältige Beisetzungsoptionen.",
    description: [
      "Bei einer Feuerbestattung wird der Verstorbene eingeäschert und die Asche in einer Urne beigesetzt. Die Urne kann auf dem Friedhof, im FriedWald®, auf See oder in einer Gedenkstätte bestattet werden — je nach Wunsch des Verstorbenen oder der Angehörigen.",
      "Vogt Bestattungen begleitet Sie durch alle Schritte der Feuerbestattung: von der Überführung über die Einäscherung bis zur Beisetzung. Wir koordinieren alle Formalitäten und gestalten gemeinsam mit Ihnen eine würdevolle Trauerfeier.",
      "Vor der Einäscherung kann eine Trauerfeier stattfinden — mit offenem oder geschlossenem Sarg, in einer Kapelle oder an einem persönlichen Ort. Auch nach der Einäscherung ist eine Gedenkfeier zur Urnenbeisetzung möglich.",
    ],
    benefits: [
      "Häufigste Bestattungsform in Deutschland",
      "Flexible Beisetzungsoptionen: Friedhof, Wald, See",
      "Oft günstiger als Erdbestattung",
      "Wir koordinieren alles — von A bis Z",
    ],
    process: [
      { step: "01", label: "Beratung", desc: "Kostenlose Erstberatung — wir erklären alle Optionen verständlich." },
      { step: "02", label: "Überführung & Formalitäten", desc: "Wir kümmern uns um alle Behördengänge und die Überführung." },
      { step: "03", label: "Trauerfeier", desc: "Persönliche Abschiedsfeier vor oder nach der Einäscherung." },
      { step: "04", label: "Einäscherung & Beisetzung", desc: "Kremation und Beisetzung der Urne nach Ihrem Wunsch." },
    ],
    details: [
      { label: "Prozess", value: "Einäscherung → Urne → Beisetzung" },
      { label: "Beisetzungsoptionen", value: "Friedhof, FriedWald®, See, Gedenkstätte" },
      { label: "Trauerfeier", value: "Vor und/oder nach der Einäscherung" },
      { label: "Urnenauswahl", value: "Klassisch, modern, individuell" },
      { label: "Kosten", value: "Günstiger als Erdbestattung" },
      { label: "Region", value: "Kirchheim/Teck, Dettingen, Umgebung" },
    ],
    faq: [
      { q: "Was ist der Unterschied zwischen Feuerbestattung und Einäscherung?", a: "Feuerbestattung und Einäscherung (Kremation) bezeichnen dasselbe: Der Verstorbene wird eingeäschert und die Asche in einer Urne beigesetzt. Der Begriff 'Feuerbestattung' umfasst den gesamten Prozess inklusive Beisetzung." },
      { q: "Kann ich eine Trauerfeier vor der Einäscherung halten?", a: "Ja. Viele Familien halten eine Trauerfeier mit dem Sarg, bevor die Einäscherung stattfindet. Das ermöglicht einen persönlichen Abschied." },
      { q: "Wo kann die Urne beigesetzt werden?", a: "Die Urne kann auf dem Friedhof, im FriedWald® an einem Baum, auf See oder in einer Gedenkstätte beigesetzt werden. Wir beraten Sie zu allen Optionen." },
      { q: "Ist eine Feuerbestattung günstiger?", a: "In der Regel ja. Die Feuerbestattung ist oft kostengünstiger als eine Erdbestattung, da keine laufenden Grabgebühren anfallen — je nach gewählter Beisetzungsform." },
    ],
    relatedArts: ["einaescherung", "baumbestattung", "seebestattung"],
  },
  "luftbestattung": {
    title: "Luftbestattung",
    subtitle: "Hoch hinaus — Asche dem Wind übergeben",
    heroImg: ASSETS.bestattungLuft,
    seoTitle: "Luftbestattung Kirchheim Teck | Vogt Bestattungen",
    icon: "🕊️",
    color: "#1E40AF",
    intro: "Die Luftbestattung ist eine besondere, symbolreiche Abschiedsform: Die Asche des Verstorbenen wird aus einem Flugzeug oder Heißluftballon über einer bestimmten Region verstreut.",
    description: [
      "Bei einer Luftbestattung wird die Asche des Verstorbenen aus einem Flugzeug oder Heißluftballon in die Luft verstreut. Diese Bestattungsform ist besonders für Menschen geeignet, die das Fliegen, die Weite des Himmels oder die Freiheit liebten.",
      "Vogt Bestattungen koordiniert die Luftbestattung mit zertifizierten Partnern. Wir kümmern uns um alle Formalitäten, die Überführung der Urne und die Koordination des Fluges. Angehörige können auf Wunsch an Bord sein.",
    ],
    benefits: [
      "Symbolreicher Abschied in die Weite des Himmels",
      "Angehörige können auf Wunsch an Bord sein",
      "Wir übernehmen alle Genehmigungen",
      "Besonders für Freiheitsliebende geeignet",
    ],
    process: [
      { step: "01", label: "Beratung & Wunschgebiet", desc: "Wir besprechen das gewünschte Gebiet und alle Optionen." },
      { step: "02", label: "Einäscherung", desc: "Koordination der Kremation und Urnenübergabe." },
      { step: "03", label: "Genehmigungen", desc: "Wir übernehmen alle Behördengänge und Formalitäten." },
      { step: "04", label: "Luftbestattung", desc: "Verstreuung der Asche mit zertifiziertem Partner — auf Wunsch mit Angehörigen." },
    ],
    details: [
      { label: "Durchführung", value: "Flugzeug oder Heißluftballon" },
      { label: "Angehörige", value: "Können auf Wunsch an Bord sein" },
      { label: "Genehmigung", value: "Wir übernehmen alle Formalitäten" },
      { label: "Region", value: "Über der Teck-Region oder Wunschgebiet" },
      { label: "Partner", value: "Zertifizierte Luftbestattungsanbieter" },
      { label: "Besonderheit", value: "Sehr persönlich und symbolreich" },
    ],
    faq: [
      { q: "Ist eine Luftbestattung in Deutschland erlaubt?", a: "Ja, unter bestimmten Bedingungen. Sie muss über zertifizierte Anbieter durchgeführt werden. Wir übernehmen alle Formalitäten." },
      { q: "Können Angehörige beim Verstreuen dabei sein?", a: "Ja. Auf Wunsch können Angehörige an Bord des Flugzeugs oder Heißluftballons sein und persönlich Abschied nehmen." },
      { q: "Über welchem Gebiet wird die Asche verstreut?", a: "Das Gebiet kann nach Wunsch gewählt werden — über der Heimatregion, einem Lieblingsort oder einem symbolträchtigen Ort. Wir koordinieren alles mit dem Anbieter." },
      { q: "Was kostet eine Luftbestattung?", a: "Die Kosten variieren je nach Anbieter und Wunschgebiet. Wir beraten Sie transparent zu allen Kosten und finden gemeinsam die passende Lösung." },
    ],
    relatedArts: ["seebestattung", "baumbestattung", "feuerbestattung"],
  },
  "seebestattung": {
    title: "Seebestattung",
    subtitle: "Ein letzter Abschied auf dem Wasser",
    heroImg: ASSETS.bestattungSee,
    seoTitle: "Seebestattung Kirchheim Teck | Vogt Bestattungen",
    icon: "🌊",
    color: "#1E40AF",
    intro: "Die Seebestattung ist eine der romantischsten und symbolreichsten Abschiedsformen. Die Asche wird auf See verstreut — ein letzter Abschied auf dem Wasser, das so viele Menschen ihr Leben lang liebten.",
    description: [
      "Bei einer Seebestattung wird die Asche des Verstorbenen in einer biologisch abbaubaren Urne auf See versenkt oder verstreut. Diese Bestattungsform ist besonders für Menschen geeignet, die das Meer, Seen oder das Wasser liebten.",
      "Vogt Bestattungen koordiniert Seebestattungen in der Nord- und Ostsee sowie auf ausgewählten Binnenseen. Wir arbeiten mit zertifizierten Reedereien zusammen und kümmern uns um alle Genehmigungen und Formalitäten.",
      "Angehörige können auf einem Begleitschiff dabei sein und persönlich Abschied nehmen. Alternativ kann die Seebestattung auch ohne Angehörige stattfinden — wir erhalten dann eine Bestätigung mit den genauen GPS-Koordinaten der Beisetzungsstelle.",
    ],
    benefits: [
      "Romantischer Abschied auf dem Wasser",
      "GPS-Koordinaten der Beisetzungsstelle inklusive",
      "Biologisch abbaubare Seeurne",
      "Wir koordinieren alles mit zertifizierten Reedereien",
    ],
    process: [
      { step: "01", label: "Beratung & Gewässerwahl", desc: "Nord-/Ostsee oder Binnensee — wir besprechen alle Optionen." },
      { step: "02", label: "Einäscherung & Urne", desc: "Koordination der Kremation und Auswahl der Seeurne." },
      { step: "03", label: "Genehmigungen", desc: "Wir übernehmen alle Formalitäten mit der Reederei." },
      { step: "04", label: "Seebestattung", desc: "Beisetzung auf See — mit oder ohne Angehörige, GPS-Koordinaten inklusive." },
    ],
    details: [
      { label: "Gewässer", value: "Nord-/Ostsee oder Binnenseen" },
      { label: "Urne", value: "Biologisch abbaubare Seeurne" },
      { label: "Angehörige", value: "Begleitschiff auf Wunsch" },
      { label: "Koordinaten", value: "GPS-Koordinaten der Beisetzungsstelle" },
      { label: "Genehmigung", value: "Wir übernehmen alle Formalitäten" },
      { label: "Partner", value: "Zertifizierte Reedereien" },
    ],
    faq: [
      { q: "Auf welchem Gewässer kann eine Seebestattung stattfinden?", a: "Seebestattungen sind in der Nord- und Ostsee sowie auf bestimmten Binnenseen möglich. Wir koordinieren die passende Lösung für Sie." },
      { q: "Können Angehörige dabei sein?", a: "Ja. Auf einem Begleitschiff können Angehörige persönlich Abschied nehmen. Alternativ kann die Bestattung auch ohne Angehörige stattfinden." },
      { q: "Was ist eine Seeurne?", a: "Eine Seeurne ist eine biologisch abbaubare Urne, die speziell für Seebestattungen entwickelt wurde. Sie löst sich nach der Beisetzung im Wasser auf." },
      { q: "Erhalten wir die genaue Beisetzungsstelle?", a: "Ja. Sie erhalten die GPS-Koordinaten der Beisetzungsstelle — so können Angehörige den Ort auf einer Karte markieren und sich gedanklich dorthin begeben." },
    ],
    relatedArts: ["feuerbestattung", "luftbestattung", "baumbestattung"],
  },
  "diamantbestattung": {
    title: "Diamantbestattung",
    subtitle: "Ein unvergängliches Andenken — für die Ewigkeit",
    heroImg: ASSETS.diamantbestattung,
    seoTitle: "Diamantbestattung Kirchheim Teck | Vogt Bestattungen",
    icon: "💎",
    color: "#1E3A5F",
    intro: "Bei der Diamantbestattung wird der verbliebene Kohlenstoff der Asche Ihrer Liebsten nach der Einäscherung zu einem echten Diamanten gepresst — ein unvergängliches, einzigartiges Andenken, das Sie immer bei sich tragen können.",
    description: [
      "Bei der Diamantbestattung wird der verbliebene Kohlenstoff der Asche nach der Einäscherung im Krematorium unter hohem Druck und hoher Temperatur zu einem Diamanten gepresst. Alternativ kann ein Diamant auch aus Haaren hergestellt werden — eine Feuerbestattung ist dafür nicht zwingend Voraussetzung.",
      "Den fertigen Diamanten können Sie anschließend in ein Amulett, einen Ring oder ein anderes Schmuckstück einarbeiten lassen. So können Sie das Erinnerungsstück immer bei sich tragen oder es an einem besonderen Ort aufbewahren — als stille, beständige Verbindung zu Ihrem geliebten Menschen.",
      "Unabhängig von der Diamantbestattung bieten wir auch weiteren Erinnerungsschmuck an: Fingerabdrücke Verstorbener lassen sich in zeitlose Schmuckstücke einarbeiten. Auch digitale Erinnerungen sind möglich — mit der QR-Plakette von MemoraTech und der App \"Seelenspiegel\" können Grabbesucher per Smartphone auf Fotos und Videos des Verstorbenen zugreifen.",
    ],
    benefits: [
      "Echter Diamant aus Asche oder Haaren",
      "Unvergängliches Andenken für Generationen",
      "Verschiedene Größen und Farben wählbar",
      "Persönliche Beratung durch Leonie Vogt",
    ],
    process: [
      { step: "01", label: "Beratung", desc: "Wir erklären alle Möglichkeiten — Diamant, Schmuck, digitale Erinnerung." },
      { step: "02", label: "Einäscherung oder Haarentnahme", desc: "Je nach Wunsch aus Asche oder Haaren — keine Einäscherung zwingend nötig." },
      { step: "03", label: "Herstellung", desc: "Spezialisierte Partner pressen den Diamanten in Wunschgröße und -farbe." },
      { step: "04", label: "Übergabe", desc: "Persönliche Übergabe des fertigen Diamanten oder Schmuckstücks." },
    ],
    details: [
      { label: "Grundlage", value: "Asche (nach Einäscherung) oder Haare" },
      { label: "Ergebnis", value: "Echter Diamant in Wunschfarbe & -größe" },
      { label: "Verwendung", value: "Amulett, Ring oder anderes Schmuckstück" },
      { label: "Erinnerungsschmuck", value: "Fingerabdruck, Haarsträhne, Asche" },
      { label: "Digitale Erinnerung", value: "QR-Plakette MemoraTech / Seelenspiegel" },
      { label: "Beratung", value: "Persönlich — wir finden Ihr Erinnerungsstück" },
    ],
    faq: [
      { q: "Wie entsteht ein Diamant aus Asche?", a: "Der verbliebene Kohlenstoff der Asche wird unter extremem Druck und hoher Temperatur zu einem echten Diamanten gepresst. Dieser Prozess dauert mehrere Wochen und wird von spezialisierten Unternehmen durchgeführt." },
      { q: "Muss eine Feuerbestattung stattgefunden haben?", a: "Nein. Ein Diamant kann auch aus Haaren hergestellt werden — eine Einäscherung ist dafür nicht notwendig." },
      { q: "Welche Größen und Farben sind möglich?", a: "Diamanten aus Asche sind in verschiedenen Größen (0,25 bis 1,0 Karat) und Farben erhältlich. Wir beraten Sie gerne zu den Möglichkeiten." },
      { q: "Was ist die QR-Plakette von MemoraTech?", a: "Die Erinnerungsplaketten von MemoraTech ermöglichen per QR-Code und der App \"Seelenspiegel\" Zugang zu Fotos und Videos, die auf einem persönlichen Erinnerungs-Serverplatz hinterlegt werden. Grabbesucher können so spontan per Smartphone auf die Erinnerungen zugreifen." },
    ],
    relatedArts: ["feuerbestattung", "einaescherung", "anonyme-bestattung"],
  },
};

const artLabels: Record<string, string> = {
  "anonyme-bestattung": "Anonyme Bestattung",
  "baumbestattung": "Baumbestattung",
  "einaescherung": "Einäscherung",
  "erdbestattung": "Erdbestattung",
  "feuerbestattung": "Feuerbestattung",
  "luftbestattung": "Luftbestattung",
  "seebestattung": "Seebestattung",
  "diamantbestattung": "Diamantbestattung",
};

// -- Component -----------------------------------------------------------------
export default function Bestattungsart() {
  const params = useParams<{ art: string }>();
  const art = arten[params.art || "erdbestattung"];

  const r0 = useReveal(0);
  const r1 = useReveal(100);
  const r2 = useReveal(0);
  const r3 = useReveal(0);
  const r4 = useReveal(0);
  const r5 = useReveal(0);

  if (!art) {
    return (
      <Layout>
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: C.warmWhite }}>
          <div style={{ textAlign: "center" }}>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.75rem", color: C.navy, marginBottom: "1rem" }}>Seite nicht gefunden</h1>
            <Link href="/bestattungsarten">
              <span style={{ cursor: "pointer", color: C.gold, fontSize: "0.875rem" }}>← Zu den Bestattungsarten</span>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO
        title={art.seoTitle}
        description={`${art.intro.slice(0, 155)}...`}
        canonical={`/bestattungsarten/${params.art}`}
        jsonLd={[
          breadcrumbSchema([
            { name: "Startseite", url: "/" },
            { name: "Bestattungsarten", url: "/bestattungsarten" },
            { name: art.title, url: `/bestattungsarten/${params.art}` },
          ]),
          faqSchema(art.faq),
        ]}
      />

      {/* -- HERO ----------------------------------------------------------- */}
      <section style={{ position: "relative", overflow: "hidden", background: C.navy, minHeight: "52vh" }}>
        {art.heroImg && (
          <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${art.heroImg})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.22 }} />
        )}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, rgba(13,27,42,0.92) 0%, rgba(13,27,42,0.72) 100%)` }} />
        <div style={{ position: "relative", zIndex: 10, maxWidth: "56rem", margin: "0 auto", padding: "6rem 1.5rem 5rem", textAlign: "center" }}>
          <Link href="/bestattungsarten">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1.5rem", cursor: "pointer" }}>
              ← Alle Bestattungsarten
            </span>
          </Link>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(3rem, 7vw, 5.5rem)", letterSpacing: "-0.03em", lineHeight: 1.05, color: "#F5F5F7", marginBottom: "1rem" }}>
            {art.title}
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "1.0625rem", color: "rgba(245,245,247,0.6)", maxWidth: "32rem", margin: "0 auto 2rem", lineHeight: 1.7 }}>
            {art.subtitle}
          </p>
          <a
            href={`tel:${COMPANY.phoneTel}`}
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#DDAA2A", color: "#0D1B2A", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", letterSpacing: "0.04em", padding: "0.875rem 2rem", borderRadius: "9999px", textDecoration: "none", transition: "filter 0.2s" }}
          >
            Jetzt kostenlos beraten lassen
          </a>
        </div>
      </section>

      {/* -- INTRO + DETAILS ------------------------------------------------ */}
      <section style={{ padding: "5rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "64rem", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr", gap: "3rem" }} className="md:grid-cols-5-3">
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr)", gap: "3rem" }} className="lg:grid-cols-[1fr_320px]">
            {/* Left: text */}
            <div ref={r0}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
                Vogt Bestattungen · {art.title}
              </p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, marginBottom: "1.5rem", lineHeight: 1.15 }}>
                Was Sie wissen sollten
              </h2>

              {/* Benefit bullets */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", marginBottom: "1.75rem", padding: "1.25rem 1.5rem", background: C.cream, borderRadius: "1rem", border: `1px solid rgba(221,170,42,0.18)` }}>
                {art.benefits.map((b, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                    <div style={{ width: "7px", height: "7px", borderRadius: "9999px", background: "#DDAA2A", marginTop: "0.45rem", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.9375rem", color: C.anthracite, lineHeight: 1.55 }}>{b}</span>
                  </div>
                ))}
              </div>

              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "1rem", color: C.anthracite, lineHeight: 1.75, marginBottom: "1.25rem" }}>
                {art.intro}
              </p>
              {art.description.map((para, i) => (
                <p key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.8, marginBottom: "1rem" }}>
                  {para}
                </p>
              ))}

              {/* Mid-content CTA */}
              <div style={{ marginTop: "2rem", padding: "1.5rem", background: C.navy, borderRadius: "1rem", border: `1px solid rgba(221,170,42,0.2)` }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                  <div style={{ flex: 1, minWidth: "180px" }}>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.875rem", color: "#F5F5F7", marginBottom: "0.25rem" }}>
                      Leonie Vogt berät Sie persönlich
                    </p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(245,245,247,0.5)" }}>
                      Kostenlos · Unverbindlich · 24/7 erreichbar
                    </p>
                  </div>
                  <a
                    href={`tel:${COMPANY.phoneTel}`}
                    style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#DDAA2A", color: "#0D1B2A", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", padding: "0.75rem 1.5rem", borderRadius: "9999px", textDecoration: "none", whiteSpace: "nowrap" }}
                  >
                    {COMPANY.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Right: details card */}
            <div ref={r1}>
              <div style={{ background: C.cream, borderRadius: "1.25rem", padding: "1.5rem", border: `1px solid rgba(221,170,42,0.15)`, position: "sticky", top: "6rem" }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1rem" }}>
                  Auf einen Blick
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {art.details.map(d => (
                    <div key={d.label} style={{ paddingBottom: "0.75rem", borderBottom: `1px solid rgba(0,0,0,0.06)` }}>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.6875rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#DDAA2A", marginBottom: "0.2rem" }}>{d.label}</div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: C.anthracite }}>{d.value}</div>
                    </div>
                  ))}
                </div>
                <a
                  href={`tel:${COMPANY.phoneTel}`}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginTop: "1.25rem", background: C.navy, color: "#F5F5F7", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", padding: "0.875rem 1.25rem", borderRadius: "0.75rem", textDecoration: "none" }}
                >
                  📞 {COMPANY.phone}
                </a>
                <Link href="/kontakt">
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", marginTop: "0.625rem", background: "transparent", color: C.navy, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.8125rem", padding: "0.75rem 1.25rem", borderRadius: "0.75rem", border: `1px solid rgba(13,27,42,0.15)`, cursor: "pointer", textDecoration: "none" }}>
                    Kontaktformular →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- PROCESS -------------------------------------------------------- */}
      {art.process && (
        <section style={{ padding: "4rem 1.5rem", background: C.cream }}>
          <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
            <div ref={r2} style={{ textAlign: "center", marginBottom: "3rem" }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
                So läuft es ab
              </p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, lineHeight: 1.15 }}>
                Ihr Weg mit uns — Schritt für Schritt
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
              {art.process.map((step, i) => (
                <div
                  key={i}
                  style={{ background: C.white, borderRadius: "1rem", padding: "1.5rem", border: `1px solid rgba(221,170,42,0.15)`, boxShadow: "0 2px 12px rgba(13,27,42,0.05)" }}
                >
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "2.25rem", color: "rgba(221,170,42,0.35)", lineHeight: 1, marginBottom: "0.75rem" }}>{step.step}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", color: C.navy, marginBottom: "0.5rem" }}>{step.label}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem", color: C.stone, lineHeight: 1.65 }}>{step.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* -- IMAGE STRIP ---------------------------------------------------- */}
      <section style={{ padding: "1rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem" }}>
          {[
            { src: art.heroImg, alt: art.title + " — VOGT Bestattungen Kirchheim Teck" },
            { src: ASSETS.imgHeartBalloon, alt: "Herzluftballon — Würdevoller Abschied mit VOGT Bestattungen" },
            { src: ASSETS.imgWhiteBlossoms, alt: "Weiße Blüten — Symbol der Würde und des Friedens" },
          ].map(({ src, alt }, i) => (
            <div key={i} style={{ borderRadius: "0.75rem", overflow: "hidden", aspectRatio: "16/9" }}>
              <LazyImg src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
          ))}
        </div>
      </section>

          {/* -- BAUMBESTATTUNG PARTNER LOGOS ------------------------------------- */}
      {params.art === "baumbestattung" && (
        <section style={{ padding: "3rem 1.5rem", background: C.cream }}>
          <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
            <p style={{ textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1.5rem" }}>Unsere Partner</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem" }}>
              {[
                { src: ASSETS.friedwaldLogoSmall, alt: "FriedWald", href: "https://www.friedwald.de" },
                { src: ASSETS.ruheforstLogoSmall, alt: "RuheForst", href: "https://www.ruheforst.de" },
                { src: ASSETS.baumfriedenLogoSmall, alt: "BaumFrieden", href: "https://www.baumfrieden.de" },
                { src: ASSETS.naturfriedenLogoSmall, alt: "Naturfrieden", href: "https://www.naturfrieden.de" },
              ].map(({ src, alt, href }) => (
                <a key={alt} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", background: C.white, borderRadius: "0.875rem", padding: "1.25rem", border: `1px solid ${C.cream}`, boxShadow: "0 2px 8px rgba(13,27,42,0.04)", textDecoration: "none", minHeight: "80px" }}
                >
                  <LazyImg src={src} alt={alt} style={{ maxHeight: "48px", maxWidth: "100%", objectFit: "contain", display: "block" }} />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* -- FAQ ---------------------------------------------------- */}
      <section style={{ padding: "5rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "48rem", margin: "0 auto" }}>
          <div ref={r3} style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "0.75rem" }}>
              Häufige Fragen
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, lineHeight: 1.15 }}>
              Ihre Fragen zur {art.title}
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {art.faq.map((item, i) => (
              <div
                key={i}
                style={{ background: C.white, borderRadius: "1rem", padding: "1.5rem", border: `1px solid ${C.cream}`, boxShadow: "0 2px 8px rgba(13,27,42,0.04)" }}
              >
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.125rem", color: C.navy, marginBottom: "0.625rem", lineHeight: 1.35 }}>{item.q}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9rem", color: C.stone, lineHeight: 1.75 }}>{item.a}</p>
              </div>
            ))}
          </div>

          {/* CTA after FAQ */}
          <div ref={r4} style={{ marginTop: "2.5rem", padding: "2rem", background: C.cream, borderRadius: "1.25rem", border: `1px solid rgba(221,170,42,0.2)`, textAlign: "center" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: C.stone, marginBottom: "1.25rem" }}>
              Noch Fragen? Leonie Vogt antwortet persönlich — kostenlos und unverbindlich.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
              <a
                href={`tel:${COMPANY.phoneTel}`}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#DDAA2A", color: "#0D1B2A", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", padding: "0.75rem 1.5rem", borderRadius: "9999px", textDecoration: "none" }}
              >
                📞 Jetzt anrufen
              </a>
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#25D366", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", padding: "0.75rem 1.5rem", borderRadius: "9999px", textDecoration: "none" }}
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* -- RELATED ARTS --------------------------------------------------- */}
      <section style={{ padding: "4rem 1.5rem", background: C.navy }}>
        <div style={{ maxWidth: "48rem", margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.7)", marginBottom: "0.75rem" }}>
            Weitere Bestattungsarten
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "#F5F5F7", marginBottom: "1.75rem", lineHeight: 1.2 }}>
            Entdecken Sie weitere Möglichkeiten
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem" }}>
            {art.relatedArts.map(slug => (
              <Link key={slug} href={`/bestattungsarten/${slug}`}>
                <span style={{ display: "inline-block", padding: "0.625rem 1.25rem", borderRadius: "9999px", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.875rem", cursor: "pointer", transition: "background 0.2s" }}>
                  {artLabels[slug]}
                </span>
              </Link>
            ))}
            <Link href="/bestattungsarten">
              <span style={{ display: "inline-block", padding: "0.625rem 1.25rem", borderRadius: "9999px", border: `1px solid #DDAA2A`, color: "#DDAA2A", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.875rem", cursor: "pointer" }}>
                Alle Bestattungsarten →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* -- FINAL CTA ------------------------------------------------------ */}
      <section style={{ padding: "5rem 1.5rem", background: C.warmWhite, textAlign: "center" }}>
        <div ref={r5} style={{ maxWidth: "36rem", margin: "0 auto" }}>
          <LazyImg
            src={ASSETS.leonieHQ}
            alt="Leonie Vogt"
            style={{ width: "4.5rem", height: "4.5rem", borderRadius: "9999px", objectFit: "cover", objectPosition: "top", border: `2px solid #DDAA2A`, margin: "0 auto 1.25rem", display: "block" }}
          />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy, marginBottom: "0.75rem", lineHeight: 1.15 }}>
            Fragen zur {art.title}?
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: C.stone, lineHeight: 1.75, marginBottom: "2rem" }}>
            Leonie Vogt berät Sie persönlich — kostenlos, unverbindlich und 24 Stunden erreichbar.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            <a
              href={`tel:${COMPANY.phoneTel}`}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#DDAA2A", color: "#0D1B2A", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", padding: "0.875rem 2rem", borderRadius: "9999px", textDecoration: "none" }}
            >
              Jetzt anrufen — 24/7
            </a>
            <Link href="/kontakt">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "transparent", color: C.navy, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.9375rem", padding: "0.875rem 2rem", borderRadius: "9999px", border: `1px solid rgba(13,27,42,0.2)`, cursor: "pointer" }}>
                Kontaktformular →
              </span>
            </Link>
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: C.stone, marginTop: "1.25rem" }}>
            Kostenlose Erstberatung · Kein Anrufbeantworter · Persönlich
          </p>
          {/* Trust badges */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem", marginTop: "1.5rem" }}>
            {[
              { icon: "🔒", label: "SSL-gesichert" },
              { icon: "🛡️", label: "DSGVO-konform" },
              { icon: "⭐", label: "5,0 / 24 Bewertungen" },
              { icon: "♥️", label: "24/7 persönlich erreichbar" },
            ].map(b => (
              <div key={b.label} style={{ display: "flex", alignItems: "center", gap: "0.375rem", padding: "0.375rem 0.875rem", borderRadius: "9999px", border: "1px solid rgba(13,27,42,0.12)", background: "rgba(13,27,42,0.03)" }}>
                <span style={{ fontSize: "0.8125rem" }}>{b.icon}</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.6875rem", letterSpacing: "0.05em", color: "#6B7280" }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
