/**
 * VOGT Bestattungen – Bestattungsarten Unterseiten (dynamisch)
 * Routen: /bestattungsarten/:art
 * SEO: Lokale Keywords für jede Bestattungsart + Kirchheim/Teck
 * Design: "Lebendige Würde" — Navy + Gold + Warmweiß
 */
import { Link, useParams } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO, { breadcrumbSchema, faqSchema } from "../../components/SEO";

interface BestattungsartData {
  title: string;
  subtitle: string;
  heroImg: string;
  seoTitle: string;
  intro: string;
  description: string[];
  details: { label: string; value: string }[];
  benefits: string[];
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
    benefits: [
      "Würdevoller Abschied ohne Grabpflege",
      "Günstigste Bestattungsform",
      "Trauerfeier auf Wunsch möglich",
      "Wir übernehmen alle Formalitäten",
    ],
    relatedArts: ["erdbestattung", "feuerbestattung", "baumbestattung"],
  },
  "baumbestattung": {
    title: "Baumbestattung",
    subtitle: "FriedWald® — Zurück zur Natur, für immer",
    heroImg: ASSETS.bestattungBaum,
    seoTitle: "Baumbestattung FriedWald Kirchheim Teck | Vogt Bestattungen",
    icon: "🌲",
    color: "#2D6A4F",
    intro: "Als offizieller FriedWald®-Partner begleiten wir Sie bei der naturnahen Baumbestattung — einer der berührendsten und nachhaltigsten Abschiedsformen, die es gibt.",
    description: [
      "Bei einer Baumbestattung wird die Urne mit der Asche des Verstorbenen an den Wurzeln eines Baumes im Wald beigesetzt. Der Baum wird zum persönlichen Gedenkort — er wächst, blüht und besteht über Generationen.",
      "Als zertifizierter FriedWald®-Partner vermitteln wir Ihnen Baumbestattungen in den FriedWäldern der Region. Sie wählen gemeinsam mit uns einen Baum aus — allein oder als Familienbaum für mehrere Generationen.",
      "Der FriedWald® ist ein geschütztes Naturschutzgebiet. Keine Grabpflege, keine Grabgebühren nach Ablauf — der Wald selbst ist der ewige Gedenkort. Besuche sind jederzeit möglich, zu jeder Jahreszeit.",
    ],
    details: [
      { label: "Partner", value: "Offizieller FriedWald®-Partner" },
      { label: "Bestattungsform", value: "Urnenbeisetzung an Baumwurzeln" },
      { label: "Grabpflege", value: "Keine — der Wald pflegt sich selbst" },
      { label: "Familienbäume", value: "Möglich für mehrere Personen" },
      { label: "Besuch", value: "Jederzeit, zu jeder Jahreszeit" },
      { label: "Region", value: "FriedWälder in der Teck-Region" },
    ],
    faq: [
      { q: "Was ist ein FriedWald®?", a: "Ein FriedWald® ist ein geschützter Naturwald, in dem Urnen an Baumwurzeln beigesetzt werden. Der Baum wird zum persönlichen Gedenkort — ohne Grabpflege und ohne zeitliche Begrenzung." },
      { q: "Welche Bäume stehen zur Auswahl?", a: "In einem FriedWald® können Sie aus verschiedenen Baumarten wählen — von der Eiche über die Buche bis zur Birke. Wir begleiten Sie bei der Auswahl des passenden Baumes." },
      { q: "Kann ich einen Baum für die ganze Familie wählen?", a: "Ja. Sogenannte Familienbäume ermöglichen es, mehrere Urnen an einem Baum beizusetzen — ideal für Paare oder ganze Familien." },
      { q: "Gibt es eine Grabpflege?", a: "Nein — und das ist das Besondere. Der Wald pflegt sich selbst. Es gibt keine Grabgebühren nach Ablauf und keine Pflichtverpflichtungen für Angehörige." },
    ],
    benefits: [
      "Offizieller FriedWald®-Partner",
      "Keine Grabpflege — der Wald pflegt sich selbst",
      "Familienbäume für mehrere Generationen",
      "Ewiger Gedenkort in der Natur",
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
    benefits: [
      "Maximale Flexibilität beim Beisetzungsort",
      "Urne auf Friedhof, im Wald oder auf See",
      "Trauerfeier vor oder nach der Einäscherung",
      "Wir koordinieren alles — von A bis Z",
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
    benefits: [
      "Klassische Bestattung auf dem Friedhof",
      "Fester Gedenkort für Angehörige",
      "Trauerfeier in Kapelle, Kirche oder persönlichem Ort",
      "Wir übernehmen alle Formalitäten",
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
    benefits: [
      "Häufigste Bestattungsform in Deutschland",
      "Flexible Beisetzungsoptionen: Friedhof, Wald, See",
      "Günstiger als Erdbestattung",
      "Wir koordinieren alles — von A bis Z",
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
      "Vogt Bestattungen koordiniert die Luftbestattung mit zertifizierten Partnern. Wir kümmern uns um alle Genehmigungen, die Überführung der Urne und die Koordination des Fluges. Angehörige können auf Wunsch an Bord sein.",
      "Die Luftbestattung ist in Deutschland genehmigungspflichtig und nur über zertifizierte Anbieter möglich. Wir haben langjährige Erfahrung mit dieser besonderen Bestattungsform und begleiten Sie persönlich durch den gesamten Prozess.",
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
      { q: "Ist eine Luftbestattung in Deutschland erlaubt?", a: "Ja, unter bestimmten Bedingungen. Die Luftbestattung ist genehmigungspflichtig und muss über zertifizierte Anbieter durchgeführt werden. Wir übernehmen alle Formalitäten." },
      { q: "Können Angehörige beim Verstreuen dabei sein?", a: "Ja. Auf Wunsch können Angehörige an Bord des Flugzeugs oder Heißluftballons sein und persönlich Abschied nehmen." },
      { q: "Über welchem Gebiet wird die Asche verstreut?", a: "Das Gebiet kann nach Wunsch gewählt werden — über der Heimatregion, einem Lieblingsort oder einem symbolträchtigen Ort. Wir koordinieren alles mit dem Anbieter." },
      { q: "Was kostet eine Luftbestattung?", a: "Die Kosten variieren je nach Anbieter und Wunschgebiet. Wir beraten Sie transparent zu allen Kosten und finden gemeinsam die passende Lösung." },
    ],
    benefits: [
      "Symbolreicher Abschied in die Weite",
      "Angehörige können an Bord sein",
      "Wir übernehmen alle Genehmigungen",
      "Besonders für Freiheitsliebende geeignet",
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
    benefits: [
      "Abschied auf dem Wasser — romantisch und symbolreich",
      "GPS-Koordinaten der Beisetzungsstelle",
      "Biologisch abbaubare Seeurne",
      "Wir koordinieren alles mit zertifizierten Reedereien",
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
      { q: "Wie erfahre ich mehr über Erinnerungsschmuck?", a: "Sprechen Sie uns an. Wir informieren Sie persönlich über alle Möglichkeiten — von Diamanten über Fingerabdruckschmuck bis zur digitalen Erinnerungsplakette." },
    ],
    benefits: [
      "Echter Diamant aus Asche oder Haaren",
      "Unvergängliches Andenken für Generationen",
      "Verschiedene Größen und Farben wählbar",
      "Persönliche Beratung durch Leonie Vogt",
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

export default function Bestattungsart() {
  const params = useParams<{ art: string }>();
  const art = arten[params.art || "erdbestattung"];

  if (!art) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center" style={{ background: C.warmWhite }}>
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4" style={{ color: C.navy }}>Seite nicht gefunden</h1>
            <Link href="/bestattungsarten"><span className="text-sm cursor-pointer" style={{ color: C.gold }}>← Zu den Bestattungsarten</span></Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO
        title={`${art.seoTitle}`}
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
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: C.navy, minHeight: "50vh" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `url(${art.heroImg})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.2 }} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, rgba(13,27,42,0.92) 0%, rgba(13,27,42,0.75) 100%)` }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 py-24 text-center">
          <Link href="/bestattungsarten">
            <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-widest uppercase mb-4 cursor-pointer hover:opacity-80" style={{ color: C.gold }}>
              ← Alle Bestattungsarten
            </span>
          </Link>
          <h1 className="display-heading mb-4" style={{ color: C.white }}>
            {art.title}
          </h1>
          <p className="text-lg max-w-2xl mx-auto mb-8" style={{ color: "rgba(255,255,255,0.65)", lineHeight: "1.75" }}>
            {art.subtitle}
          </p>
          <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold">
            Jetzt beraten lassen — 24/7
          </a>
        </div>
      </section>

      {/* ── INTRO ────────────────────────────────────────────────────────── */}
      <section className="py-16 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-4xl mx-auto grid md:grid-cols-5 gap-12 items-start">
          <div className="md:col-span-3 reveal">
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>
              Vogt Bestattungen · {art.title}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: C.navy, fontFamily: "'Cormorant Garamond', serif" }}>
              Was Sie wissen sollten
            </h2>

            {/* Benefit bullets — above fold, high conversion */}
            {art.benefits && (
              <div className="mb-6 flex flex-col gap-2">
                {art.benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div style={{ width: "6px", height: "6px", borderRadius: "9999px", background: C.gold, marginTop: "0.45rem", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.9rem", color: C.anthracite, lineHeight: 1.5 }}>{b}</span>
                  </div>
                ))}
              </div>
            )}

            <p className="text-base leading-relaxed mb-6 font-medium" style={{ color: C.anthracite }}>
              {art.intro}
            </p>
            {art.description.map((para, i) => (
              <p key={i} className="text-base leading-relaxed mb-4" style={{ color: C.stone }}>
                {para}
              </p>
            ))}

            {/* Mid-content CTA */}
            <div className="mt-8 p-6 rounded-2xl" style={{ background: C.cream, border: `1px solid rgba(221,170,42,0.2)` }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.875rem", color: C.anthracite, marginBottom: "1rem" }}>
                Leonie Vogt berät Sie persönlich — kostenlos, unverbindlich und rund um die Uhr.
              </p>
              <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold" style={{ display: "inline-block" }}>
                Jetzt kostenlos beraten lassen
              </a>
            </div>
          </div>
          {/* Details card */}
          <div className="md:col-span-2 reveal" style={{ animationDelay: '150ms' }}>
            <div className="rounded-2xl p-6 sticky top-24" style={{ background: C.cream, border: `1px solid ${C.cream}` }}>
              <h3 className="text-sm font-bold mb-4 tracking-wide uppercase" style={{ color: C.navy }}>Auf einen Blick</h3>
              <div className="flex flex-col gap-3">
                {art.details.map(d => (
                  <div key={d.label} className="flex flex-col gap-0.5 pb-3" style={{ borderBottom: `1px solid rgba(0,0,0,0.06)` }}>
                    <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.gold }}>{d.label}</span>
                    <span className="text-sm" style={{ color: C.anthracite }}>{d.value}</span>
                  </div>
                ))}
              </div>
              <a href={`tel:${COMPANY.phoneTel}`} className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-3 rounded font-semibold text-sm transition-all hover:brightness-110" style={{ background: C.navy, color: C.white }}>
                📞 {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── IMAGE STRIP ──────────────────────────────────────────────────── */}
      <section className="py-4 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-3">
          {[art.heroImg, ASSETS.imgHeartBalloon, ASSETS.imgWhiteBlossoms].map((img, i) => (
            <div key={i} className="rounded-xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
              <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="py-16 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 reveal">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>Häufige Fragen</p>
            <h2 className="text-2xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>
              Ihre Fragen zur {art.title}
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {art.faq.map((item, i) => (
              <div key={i} className="luxury-card reveal" style={{ animationDelay: `${i * 80}ms` }}>
                <h3 className="text-base font-semibold mb-2" style={{ color: C.navy, fontFamily: "'Cormorant Garamond', 'Playfair Display', serif" }}>{item.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.stone, lineHeight: "1.7" }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELATED ARTS ─────────────────────────────────────────────────── */}
      <section className="py-14 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: C.gold }}>Weitere Bestattungsarten</p>
          <h2 className="text-xl font-bold mb-6" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            Entdecken Sie weitere Möglichkeiten
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {art.relatedArts.map(slug => (
              <Link key={slug} href={`/bestattungsarten/${slug}`}>
                <span className="px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-all hover:bg-white/10" style={{ border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.8)" }}>
                  {artLabels[slug]}
                </span>
              </Link>
            ))}
            <Link href="/bestattungsarten">
              <span className="px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-all hover:bg-white/10" style={{ border: `1px solid ${C.gold}`, color: C.gold }}>
                Alle Bestattungsarten →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-16 px-6 text-center" style={{ background: C.warmWhite }}>
        <div className="max-w-xl mx-auto">
          <div className="reveal">
            <h2 className="editorial-heading mb-3" style={{ color: C.navy }}>
              Fragen zur {art.title}?
            </h2>
            <p className="text-base mb-8" style={{ color: C.stone, lineHeight: "1.75" }}>
              Leonie Vogt berät Sie persönlich — kostenlos, unverbindlich und 24 Stunden erreichbar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold">
                Jetzt anrufen
              </a>
              <Link href="/kontakt">
                <span className="btn-ghost-dark cursor-pointer">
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
