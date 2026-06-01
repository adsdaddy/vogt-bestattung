/**
 * VOGT Bestattungen – Bewertungen
 * Dedicated reviews page with all Google reviews, star ratings, and a link to leave a review
 */

import { Link } from "wouter";
import { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO, { breadcrumbSchema } from "../../components/SEO";
import Layout from "../../components/Layout";
import CtaSection from "../../components/CtaSection";

const GOOGLE_REVIEW_URL = "https://maps.app.goo.gl/wxsaXpLSxqmMvzZ68";
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/wxsaXpLSxqmMvzZ68";


// Reviews sorted chronologically: newest first (scraped June 1, 2026)
const reviews = [
  {
    name: "Wolfgang Junker",
    initials: "WJ",
    date: "vor 2 Stunden",
    stars: 5,
    text: "Ich habe Frau Vogt als Bestatterin bisher noch nicht in Anspruch nehmen müssen (Gott sei Dank), aber ich arbeite regelmäßig mit ihr zusammen und habe sie als eine sehr besondere Frau kennengelernt, die mit Leidenschaft und großem Herzen ihrem Beruf, der für sie Berufung ist, nachgeht. Es ist ihr ein",
  },
  {
    name: "Eberhard Kunzmann",
    initials: "EK",
    date: "vor einem Tag",
    stars: 5,
    text: "Ich habe Leonie Vogt bei der Trauerfeier und Beisetzung meiner Mutter kennengelernt und war sofort begeistert von ihrer Empathie. Sie versieht ihren Beruf, ja ich möchte behaupten ihre Berufung, zeitgemäß mit modernen Impulsen. Bei ihr ist die Beerdigung nicht antiquiert sondern bunt und auf den Ver",
  },
  {
    name: "Marion Horvath",
    initials: "MH",
    date: "vor 2 Tagen",
    stars: 5,
    text: "",
  },
  {
    name: "Eli MitBaby",
    initials: "EM",
    date: "vor 2 Tagen",
    stars: 5,
    text: "Eine Bestatterin mit ganz viel Herz. Immer liebevoll, offen für alle Ideen und zu jeder Zeit erreichbar. Bei Fragen bleibt sie sehr freundlich und man fühlt sich jederzeit bestens ausgehoben. Man spürt bei ihr, dass sie ihre Berufung lebt.",
  },
  {
    name: "B.S. Beyer",
    initials: "BB",
    date: "vor 3 Tagen",
    stars: 5,
    text: "Eine sehr empathische Betreuung mit tollem Einsatz, um die Wünsche der Hinterbliebenen umzusetzen.",
  },
  {
    name: "Anja Meyer (Anja Fire Artist)",
    initials: "AM",
    date: "vor 3 Tagen",
    stars: 5,
    text: "Auch wenn ich den Service bisher glücklicherweise noch nicht persönlich in Anspruch nehmen musste, war mein Eindruck durchweg positiv. Sehr vertrauenswürdig, respektvoll und menschlich. Leonie ist eine moderne Vollblut-Bestatterin mit Leib, Seele und definitiv mit einem total großem Herzen. Sollte i",
  },
  {
    name: "Mareike Schilling",
    initials: "MS",
    date: "vor 3 Tagen",
    stars: 5,
    text: "Leonie Vogt hat alles perfekt organisiert . Neben der tiefen Empathie und Professionelität war auch das Preis -Leistungs-Verhältnis absolut fair und transparent.Sehr zu empfehlen! Vielen Dank Leonie",
  },
  {
    name: "Fabi an",
    initials: "FA",
    date: "vor 3 Tagen",
    stars: 5,
    text: "Leonie ist sehr empathisch, hört zu und ist immer für einen da. Vielen Dank für alles.",
  },
  {
    name: "Frank Attinger",
    initials: "FA",
    date: "vor 4 Tagen",
    stars: 5,
    text: "",
  },
  {
    name: "Annette Essig",
    initials: "AE",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Ich habe mich in der ganzen Zeit -vom Tod meiner Tante, bis nach der Beerdigung- gut aufgehoben gefühlt und die Trauerfeier sowie die Urnenbeisetzung am Grab waren sehr liebevoll gestaltet. So traurig es war, denke ich doch mit einem schönen Gefühl an die Beerdigung zurück. Eine wunderbare Erinnerun",
  },
  {
    name: "Klaus Tränkner",
    initials: "KT",
    date: "vor 4 Tagen",
    stars: 5,
    text: "",
  },
  {
    name: "Verena Oberhollenzer",
    initials: "VO",
    date: "vor 4 Tagen",
    stars: 5,
    text: "",
  },
  {
    name: "Doris Conchi",
    initials: "DC",
    date: "vor 4 Tagen",
    stars: 5,
    text: "",
  },
  {
    name: "Regine Kübler-Probst",
    initials: "RK",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Die Zusammenarbeit mit Vogt Bestattungen ist für mich als Trauerrednerin immer sehr angenehm und vertrauensvoll. Der Umgang ist herzlich, respektvoll und stets zuvorkommend. Die Absprachen funktionieren zuverlässig und unkompliziert, sodass eine würdevolle Gestaltung der Trauerfeiern jederzeit mögli",
  },
  {
    name: "Marion Schuster",
    initials: "MS",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Unglaublich toll. Besser kann man es nicht machen. Verständnisvoll, fürsorglich,herzlich, erklärt alles, zuverlässig. Dazu ihre tolle ruhige Art. Sie hat uns durch alle Prozesse wunderbar geleitet. Danke für alles ❤️💯 …",
  },
  {
    name: "Iris",
    initials: "I",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Ich kann Frau Vogt sehr empfehlen, man wird sehr gut und einfühlsam beraten bis hin zur Durchführung der Bestattung .",
  },
  {
    name: "Susanne Essig",
    initials: "SE",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Superfreundliche, gefühlvolle und liebevolle Bestatterin mit dem Herz an der richtigen Stelle ❤️ Sehr empfehlenswert ❤️",
  },
  {
    name: "Voll Ich",
    initials: "VI",
    date: "vor 4 Tagen",
    stars: 5,
    text: "",
  },
  {
    name: "Carola",
    initials: "C",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Wir sind so Dankbar, das wir Frau Leonie Vogt gefunden haben. Sie hat es geschaft jeden von uns in seiner Trauer meines Vaters dort abzuholen wo jeder von uns sich befand. Sie hat es geschaft  uns unseren eigenen Weg der Trauerfeier zu gehen, uns ermutig und dabei unterstützt, auch unsere eigenen Id",
  },
  {
    name: "Gaetano M",
    initials: "GM",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Ich möchte mich bei Frau Vogt für ihre professionelle und einfühlsame Begleitung bedanken. Sie hat uns in jeder Hinsicht unterstützt und uns durch die schwierigen Tage getragen. Ihre lebensbejahende Art hat uns sehr geholfen, den Verlust zu verarbeiten. Ich kann sie jedem wärmsten empfehlen.",
  },
  {
    name: "kartentimm",
    initials: "K",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Liebe Leonie, liebes Team von Vogt Bestattungen, es ist für uns etwas ganz Besonderes, mit euch zusammenarbeiten zu dürfen. Mit unglaublich viel Herz, Feingefühl und Menschlichkeit begleitet ihr Familien und Angehörige in den schwersten Momenten ihres Lebens. Bei euch spürt man sofort, dass hier nicht einfach ein Beruf ausgeübt wird, sondern echte Berufung dahintersteht. Eure persönliche und würdevolle Begleitung ist einzigartig.",
  },
  {
    name: "Monika Mai",
    initials: "MM",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Leonie ist eine wirklich liebe und sympathische Bestatterin, die ihre Arbeit mit viel Herz macht.😊 Auch im persönlichen Umgang ist sie warmherzig, zuverlässig und immer hilfsbereit. Man merkt sofort, dass ihr Menschen und ein würdevoller Umgang sehr wichtig sind. Du liebst was du tust ✨",
  },
  {
    name: "Kerstin Haag",
    initials: "KH",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Sehr engagiert,empathisch und mit ganz viel Herz",
  },
  {
    name: "Hanne Zanker",
    initials: "HZ",
    date: "vor 4 Tagen",
    stars: 5,
    text: "",
  },
  {
    name: "Imola Lukács",
    initials: "IL",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Ich kenne die Bestatterin persönlich und muss sagen, sie ist eine Person mit großem Herz, viel Mitgefühl und sehr gewissenhaft.",
  },
  {
    name: "Christiane Imhof",
    initials: "CI",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Habe bei Frau Vogt eine Urne für die Beisetzung meiner Mutter besorgt und wurde von ihr bestens beraten. Kann sie im Trauerfall nur empfehlen! Sehr empathisch und sympathisch! Einfach eine Bestatterin mit Herz!",
  },
  {
    name: "Andi Tiwai",
    initials: "AT",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Kompetent, sachlich und informativ. Hier findet man sich gleich zurecht.",
  },
  {
    name: "Sonia Gruber",
    initials: "SG",
    date: "vor 4 Tagen",
    stars: 5,
    text: "Fast ein Jahr ist die Beerdigung meines Vaters schon her. Ich denke oft an diesen Tag, der sehr bezaubernd war. Leonie du hast es geschafft unsere Wünsche zu erfüllen und mit viel Achtsamkeit und Herz diesen Tag sehr besonders und unvergesslich zu machen. Vielen lieben Dank dafür!!",
  },
  {
    name: "Sebastian Conchi",
    initials: "SC",
    date: "vor 5 Tagen",
    stars: 5,
    text: "Wir haben nach einem Todesfall in der Familie die Unterstützung von Vogt Bestattungen in Dettingen unter Teck in Anspruch genommen und sind zutiefst dankbar für die Begleitung. Die Inhaberin und Bestatterin, Frau Leonie Vogt, hat uns in dieser schweren Zeit hervorragend beraten. Mit ihrer einfühlsam",
  },
  {
    name: "Jörg",
    initials: "J",
    date: "vor einer Woche",
    stars: 5,
    text: "Frau Vogt erleichtert auf ganz tolle Art und Weise solch einen schweren Moment. Unendlich großen Dank von mir dafür!",
  },
  {
    name: "Susanne Springer",
    initials: "SS",
    date: "vor 2 Wochen",
    stars: 5,
    text: "",
  },
  {
    name: "Mr.D",
    initials: "M",
    date: "vor 2 Wochen",
    stars: 5,
    text: "Liebe Frau Vogt,  wir haben uns sehr gut bei Ihnen aufgehoben Gefühlt. Die Bestattung und auch alles andere wurde nach unseren Vorstellungen liebevoll und mit ganz viel Herz gestaltet. Sie hatten immer ein offenes Ohr und dafür sind wir sehr dankbar.",
  },
  {
    name: "Martha Schaefer",
    initials: "MS",
    date: "vor 2 Wochen",
    stars: 5,
    text: "Wir danken Leonie Vogt von ganzem Herzen für ihr Engagement und ihre sofortige Zusage, am nächsten Tag, als noch alle Kinder da waren zu meiner Mutter nach Blaustein bei Ulm zu kommen, um alle Formalitäten und organisatorischen Erfordernisse nach dem Tod meines Vaters mit uns als Familie zu besprech",
  },
  {
    name: "Peter Dori",
    initials: "PD",
    date: "vor 2 Wochen",
    stars: 5,
    text: "",
  },
  {
    name: "Carmen Allgaier",
    initials: "CA",
    date: "vor 2 Wochen",
    stars: 5,
    text: "Frau Vogt hat uns sehr einfühlsam und herzlich bei der Gestaltung der Beisetzung unserer  Mutter unterstützt. Bei Fragen konnten wir Frau Vogt immer gut erreichen. Sie hat sich um all die Formalitäten gekümmert. Der Blumenschmuck, die geschmückte Kirche mit Kerzen, Foto, etc. sowie die musikalische",
  },
  {
    name: "Niki Wojnar",
    initials: "NW",
    date: "vor 2 Wochen",
    stars: 5,
    text: "Wir haben mit Frau Vogt einen Vorsorgetermin gehabt und sind begeistert mit welch großer Empathie sie meiner Mutter begegnet ist. Dieses Thema hat meine Mutter (und uns) im Vorfeld sehr belastet und am Ende waren wir alle hochzufrieden mit dem Verlauf des Gesprächs und dem Ideenreichtum, dass alles",
  },
  {
    name: "Christian M.",
    initials: "CM",
    date: "vor 2 Wochen",
    stars: 5,
    text: "Wenn man eine Bestatterin in Anspruch nehmen muss, dann ist damit leider kein freudiges Ereignis verbunden. Umso wichtiger ist es, dass man in einer solchen Situation auf Menschen wie Frau Vogt trifft, die einem einfühlsam, empathisch, verständnisvoll und fürsorglich in der schweren Zeit zur Seite s",
  },
  {
    name: "Rayanna T",
    initials: "RT",
    date: "vor 2 Wochen",
    stars: 5,
    text: "Ich schätze es sehr das Frau Vogt ihre job aus Leidenschaft macht und eine Herz für die Menschen. Mit sie kann man das Abschied und Trauerzeit individuell und persönlich gestalten.",
  },
  {
    name: "Manjana Holder",
    initials: "MH",
    date: "vor 2 Wochen",
    stars: 5,
    text: "Bei Leonie sollte man viel mehr Sterne haben,sie ist ein absoluter ❤️-mensch. Bestatterin mit Leib und Seele ich habe 2 Trauerfeiern von ihr Live mit erleben können und war begeistert.Und auch aus Freundeskreis höre ich nur gutes.",
  },
  {
    name: "Timo Katolla",
    initials: "TK",
    date: "vor 2 Monaten",
    stars: 5,
    text: "Wir haben uns als Trauernde bei Vogt Bestattungen vom ersten Moment an sehr gut aufgehoben gefühlt. In einer so schweren Zeit ist es nicht selbstverständlich, auf so viel Empathie, Ruhe und echtes Verständnis zu treffen. Das gesamte Team hat uns mit großem Respekt und Feingefühl begleitet und war je",
  },
  {
    name: "Ramona Fleischmann",
    initials: "RF",
    date: "vor 3 Monaten",
    stars: 5,
    text: "Als erstes: Vielen lieben Dank für die fürsorgliche und herzliche Betreuung während unseres Trauerfalls. Ich kann nur jedem empfehlen sich an Frau Vogt und ihr Team zu wenden. Wir wurden umfassend beraten und Frau Vogt war jederzeit bei Fragen zu erreichen. Durch Ihre professionelle Arbeit konnten w",
  },
  {
    name: "Florian Stegmaier",
    initials: "FS",
    date: "vor 3 Monaten",
    stars: 5,
    text: "Leonies Ethos als Bestatterin hat mich beeindruckt. Nicht einfach Dienstleistung, sondern: empathischer Dienst für die Verstorbenen, menschliche Begleitung der Hinterbliebenen und kultivierte Pflege des Gedenkens. Im Trauerfall der absolute Glücksfall!",
  },
  {
    name: "Salih Külahci",
    initials: "SK",
    date: "vor 3 Monaten",
    stars: 5,
    text: "Die Leo ist sehr emphatisch und authentisch. Ich hatte selbst eine NahTod Erfahrung und habe meine Söhne in der schweren Zeit verloren. Leo ist sehr verständnisvoll und professionell in den Themen Bestattungen. Sehr empfehlenswert.",
  },
  {
    name: "Melanie Izyk",
    initials: "MI",
    date: "vor 9 Monaten",
    stars: 5,
    text: "Ich bin dankbar dafür, dass ich bisher den Service von Vogt Bestattungen noch nicht nutzen musste. Wenn es soweit ist, weiß ich aber an wen ich mich wenden kann und werde. Das Leben und auch der Tod kündigt sich nicht immer lange im Voraus an und es ist einfach gut zu wissen an wen wir uns wenden kö",
  },
  {
    name: "Juergen Zaiser",
    initials: "JZ",
    date: "vor 9 Monaten",
    stars: 5,
    text: "Wir haben uns gut aufgehoben gefühlt bei Leonie Vogt und Team. Die relevanten Themen  wurden sehr unaufgeregt in einer freundlichen, einfühlsamen und hellen Atmosphäre besprochen. Alle nachfolgenden notwendigen Schritte wurden professionell ausgeführt. Sie war uns eine große Hilfe in den ersten schw",
  },
  {
    name: "Rainer Lang",
    initials: "RL",
    date: "vor 10 Monaten",
    stars: 5,
    text: "Vielen lieben Dank an die wahrscheinlich beste Bestatterin der Welt. Frau Vogt hat uns bei der Bestattung unserer Mutter begleitet und macht das anders als andere. Aber, und das ist das Wichtigste, viel besser.",
  },
  {
    name: "Silvia S",
    initials: "SS",
    date: "vor 11 Monaten",
    stars: 5,
    text: "Es ist schon einige Monate her, seit wir mit Leonie zusammen die Beerdigung unserer Mutter organisiert haben. Aber wir denken immer noch gerne an die Termine zurück. Sie hat uns genau da abgeholt wo wir standen, die für uns richtige Menge an Ernsthaftigkeit aber auch Humor gezeigt, und Humor haben w",
  },
  {
    name: "Dagmar D.",
    initials: "DD",
    date: "vor einem Jahr",
    stars: 5,
    text: "Herzlichen Glückwunsch zu den neuen Geschäftsräumen! Ist alles wunderschön geworden, freundlich und hell. Passt perfekt! Ich kann jedem, der die Dienste eines Bestatters benötigt, Vogt Bestattungen nur wärmstens empfehlen. Der Namenszusatz 'Ihre Bestatterin mit Herz'ist Programm, Fr. Vogt ist mit vo",
  },
  {
    name: "Ute S.",
    initials: "US",
    date: "vor einem Jahr",
    stars: 5,
    text: "Ich durfte heute Frau Vogt auf der Trauerfeier unserer Freundin erleben, und bin sehr dankbar wie schön, persönlich und einfühlsam sie es gestaltet hat. Mit ihrer Trauerrede wurde sie dem Menschen der gestorben ist - aber auch der Trauerfamilie- mehr als gerecht. Vielen Dank dafür!",
  },
  {
    name: "John Doé",
    initials: "JD",
    date: "vor einem Jahr",
    stars: 5,
    text: "",
  },
  {
    name: "Aly Albi",
    initials: "AA",
    date: "vor einem Jahr",
    stars: 5,
    text: "Wir haben uns bei Leonie sehr aufgehoben gefühlt. Sie ist wirklich eine tolle Bestatterin. Es hat alles super funktioniert.",
  },
  {
    name: "Andrea",
    initials: "A",
    date: "vor einem Jahr",
    stars: 5,
    text: "Die liebe Leonie hat die Lebensabschiedsfeier meiner Omi organisiert und so schön gestaltet, wie sie es mehr als verdient hat. Man merkt, dass sie eine offene und alles andere als altmodische Art hat ihren Beruf, der für sie mehr eine Berufung ist, aus voller Leidenschaft ausübt. Besonders möchte ic",
  },
  {
    name: "Margarete Carbone",
    initials: "MC",
    date: "vor einem Jahr",
    stars: 5,
    text: "Ich finde die Arbeit wo du machst mega gut so herzlich einfach toll !Bist ein toller Mensch",
  },
  {
    name: "Emine Kulaoglu",
    initials: "EK",
    date: "vor einem Jahr",
    stars: 5,
    text: "",
  },
  {
    name: "Amelie Steinhorst",
    initials: "AS",
    date: "vor einem Jahr",
    stars: 5,
    text: "",
  },
  {
    name: "Susanne Schultheiß",
    initials: "SS",
    date: "vor einem Jahr",
    stars: 5,
    text: "Vielen lieben Dank für die liebevolle und trotzdem professionelle Unterstützung in unserer schweren Zeit.  Wir haben Frau Vogt als Bestatterin gehabt und als Trauerrednerin und wir waren hoch zufrieden.",
  },
  {
    name: "Sarah Schumacher",
    initials: "SS",
    date: "vor 2 Jahren",
    stars: 5,
    text: "",
  },
  {
    name: "Angela Klein",
    initials: "AK",
    date: "vor 2 Jahren",
    stars: 5,
    text: "Sie hat uns sehr gefühlvoll und taktvoll  bei diesem schwierigen Ereignis begleitet. Sehr organisiert, strukturiert! Wir können sie nur empfehlen!",
  },
  {
    name: "CosiMama.",
    initials: "C",
    date: "vor 2 Jahren",
    stars: 5,
    text: "Moderne Vollblut-Bestatterin mit Leib, Seele und definitiv mit einem total großem Herzen. Ich wünsche mir, dass Leonie Vogt, wenn es so weit ist, die Trauer meiner Familie begleitet und sich um meine Beerdigung kümmert.",
  },
  {
    name: "Emina Pelak",
    initials: "EP",
    date: "vor 2 Jahren",
    stars: 5,
    text: "Empathisch und verständnisvoll. Eine sehr organisierte und zuvorkommende Dame mit einem großen Herz und offenem Ohr.",
  },
  {
    name: "M Ki",
    initials: "MK",
    date: "vor 2 Jahren",
    stars: 5,
    text: "",
  },
];

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} von 5 Sternen`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < count ? C.gold : "#E0D8CC"}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ r }: { r: typeof reviews[0] }) {
  return (
    <article
      className="rounded-2xl p-7 flex flex-col gap-4"
      style={{
        background: C.white,
        border: `1px solid rgba(221,170,42,0.12)`,
        boxShadow: "0 2px 20px rgba(13,27,42,0.05)",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
            style={{ background: `rgba(221,170,42,0.12)`, color: C.gold, fontFamily: "'DM Sans', sans-serif" }}
          >
            {r.initials}
          </div>
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", color: C.navy }}>{r.name}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: C.stone }}>{r.date}</div>
          </div>
        </div>
        <Stars count={r.stars} />
      </div>
      {r.text && (
        <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "0.9375rem", lineHeight: 1.7, color: "rgba(13,27,42,0.75)" }}>
          &ldquo;{r.text}&rdquo;
        </p>
      )}
      {/* Google logo attribution */}
      <div className="flex items-center gap-1.5 mt-auto pt-2" style={{ borderTop: `1px solid rgba(221,170,42,0.08)` }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.6875rem", color: C.stone, letterSpacing: "0.04em" }}>Google Bewertung</span>
      </div>
    </article>
  );
}

export default function Bewertungen() {
  const avgRating = (reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(1);
  const totalReviews = reviews.length;

  // JSON-LD: AggregateRating + individual Review items for rich snippets
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "FuneralHome",
    "name": "Vogt Bestattungen – Ihre Bestatterin mit Herz",
    "url": "https://www.vogtbestattung.de",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": avgRating,
      "reviewCount": totalReviews,
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": reviews.filter(r => r.text).map(r => ({
      "@type": "Review",
      "author": { "@type": "Person", "name": r.name },
      "reviewRating": { "@type": "Rating", "ratingValue": r.stars, "bestRating": "5" },
      "reviewBody": r.text,
      "publisher": { "@type": "Organization", "name": "Google" }
    }))
  };

  return (
    <Layout>
      <SEO
        title="Bewertungen | Vogt Bestattungen Dettingen"
        description={`${totalReviews} Google-Bewertungen mit ${avgRating} von 5 Sternen. Erfahrungen von Familien, die Vogt Bestattungen in ihrer schwersten Zeit begleitet hat.`}
        canonical="/bewertungen"
        jsonLd={[
          breadcrumbSchema([
            { name: "Startseite", url: "/" },
            { name: "Bewertungen", url: "/bewertungen" },
          ]),
          reviewSchema,
        ]}
      />

      <main id="main-content">
        {/* Hero */}
        <section
          style={{
            position: "relative",
            overflow: "hidden",
            minHeight: "clamp(30vh, 40vh, 47vh)",
            backgroundImage: `url(${ASSETS.leistungenBestattung})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,27,42,0.85) 0%, rgba(13,27,42,0.65) 100%)" }} />
          <div style={{ position: "relative", zIndex: 10, maxWidth: "56rem", margin: "0 auto", padding: "clamp(3rem, 6rem, 6rem) 1.5rem clamp(2rem, 5rem, 5rem)", textAlign: "center" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "clamp(0.6rem, 0.6875rem, 0.75rem)", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.8)", marginBottom: "1rem" }}>
              Kundenstimmen
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: C.white, lineHeight: 1.1, marginBottom: "1.25rem" }}>
              Was Familien sagen.
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1rem, 2.5vw, 1.5rem)", color: C.gold, fontStyle: "italic", lineHeight: 1.4 }}>
              Erfahrungen von Familien, die wir begleiten durften.
            </p>
          </div>
        </section>

        {/* Reviews grid */}
        <section className="py-16 md:py-24" style={{ background: C.warmWhite }}>
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((r, i) => (
                <ReviewCard key={i} r={r} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA: Leave a review */}
        <section className="py-16 md:py-20" style={{ background: C.navy }}>
          <div className="max-w-2xl mx-auto px-6 text-center">
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.625rem", letterSpacing: "0.28em", textTransform: "uppercase", color: C.gold, marginBottom: "1rem" }}>
              Ihre Erfahrung zählt
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", lineHeight: 1.2, color: C.white, marginBottom: "1rem" }}>
              Haben wir Sie begleitet?
            </h2>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "rgba(255,255,255,0.65)", marginBottom: "2rem" }}>
              Ihre Bewertung hilft anderen Familien, in ihrer schwersten Zeit den richtigen Bestatter zu finden. Wir sind dankbar für jedes ehrliche Wort.
            </p>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2"
              style={{ padding: "0.875rem 2.25rem", fontSize: "0.8125rem" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="currentColor"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="currentColor"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="currentColor"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="currentColor"/>
              </svg>
              Jetzt bei Google bewerten
            </a>
            <p className="mt-4 text-xs" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans', sans-serif" }}>
              Öffnet Google in einem neuen Tab
            </p>
          </div>
        </section>


      </main>
      {/* Verwandte Seiten */}
      <section style={{ padding: "3rem 1.5rem", background: C.warmWhite }}>
        <div style={{ maxWidth: "56rem", margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: C.stone, marginBottom: "1rem" }}>
            Weitere Informationen:
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            <Link href="/leistungen"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Unsere Leistungen</span></Link>
            <Link href="/ueber-mich"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Über Leonie Vogt</span></Link>
            <Link href="/trauerbegleitung"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Trauerbegleitung</span></Link>
            <Link href="/kontakt"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Kontakt</span></Link>
            <Link href="/bestattungsvorsorge"><span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 500, color: C.gold, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: "3px" }}>Bestattungsvorsorge</span></Link>
          </div>
        </div>
      </section>
      <CtaSection />
    </Layout>
  );
}
