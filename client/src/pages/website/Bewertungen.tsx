/**
 * VOGT Bestattungen – Bewertungen
 * Dedicated reviews page with all Google reviews, star ratings, and a link to leave a review
 */

import { C } from "../../components/Layout";
import { COMPANY } from "../../../../shared/company";
import SEO, { breadcrumbSchema } from "../../components/SEO";
import Layout from "../../components/Layout";

const GOOGLE_REVIEW_URL = "https://g.page/r/CdFqhKhVogtBestattungen/review";
const GOOGLE_MAPS_URL = "https://maps.google.com/?q=Vogt+Bestattungen+Dettingen+unter+Teck";

const reviews = [
  {
    name: "Timo Katolla",
    initials: "TK",
    date: "vor einem Monat",
    stars: 5,
    text: "Wir haben uns als Trauernde bei Vogt Bestattungen vom ersten Moment an sehr gut aufgehoben gefühlt. In einer so schweren Zeit ist es nicht selbstverständlich, auf so viel Empathie, Ruhe und echtes Verständnis zu treffen. Das gesamte Team hat uns mit großem Respekt und Feingefühl begleitet und war jederzeit ansprechbar. Die Organisation verlief absolut professionell und zuverlässig, gleichzeitig wurde stets auf unsere individuellen Wünsche eingegangen. Besonders beeindruckt hat uns die menschliche Wärme, die in jedem Gespräch spürbar war. Wir sind sehr dankbar für diese würdevolle Unterstützung und können Vogt Bestattungen von Herzen weiterempfehlen.",
  },
  {
    name: "Ramona Fleischmann",
    initials: "RF",
    date: "vor 2 Monaten",
    stars: 5,
    text: "Als erstes: Vielen lieben Dank für die fürsorgliche und herzliche Betreuung während unseres Trauerfalls. Ich kann nur jedem empfehlen sich an Frau Vogt und ihr Team zu wenden. Wir wurden umfassend beraten und Frau Vogt war jederzeit bei Fragen zu erreichen. Durch ihre professionelle Arbeit konnten wir uns als Trauerfamilie voll und ganz auf sie verlassen. Die Trauerfeier und die Rede waren genau so, wie wir es uns vorgestellt haben. Herzlichen Dank nochmals!",
  },
  {
    name: "Salih Külahci",
    initials: "SK",
    date: "vor 2 Monaten",
    stars: 5,
    text: "Die Leo ist sehr emphatisch und authentisch. Ich hatte selbst eine NahTod Erfahrung und habe meine Söhne in der schweren Zeit verloren. Leo ist sehr verständnisvoll und professionell in den Themen Bestattungen. Sehr empfehlenswert.",
  },
  {
    name: "Florian Stegmaier",
    initials: "FS",
    date: "vor 2 Monaten",
    stars: 5,
    text: "Leonies Ethos als Bestatterin hat mich beeindruckt. Nicht einfach Dienstleistung, sondern: empathischer Dienst für die Verstorbenen, menschliche Begleitung der Hinterbliebenen und kultivierte Pflege des Gedenkens. Im Trauerfall der absolute Glücksfall!",
  },
  {
    name: "Melanie Izyk",
    initials: "MI",
    date: "vor 8 Monaten",
    stars: 5,
    text: "Ich bin dankbar dafür, dass ich bisher den Service von Vogt Bestattungen noch nicht nutzen musste. Wenn es soweit ist, weiß ich aber an wen ich mich wenden kann und werde. Das Leben und auch der Tod kündigt sich nicht immer lange im Voraus an und es ist einfach gut zu wissen an wen wir uns wenden können. Die Räumlichkeiten sind sehr schön und dort stehen auch viele Kinderbücher zum Thema Trauer und Tod bereit. An Kinder wird von Anfang an gedacht, denn auch sie brauchen einen Platz zum Trauern. Danke dafür.",
  },
  {
    name: "Juergen Zaiser",
    initials: "JZ",
    date: "vor 9 Monaten",
    stars: 5,
    text: "Wir haben uns gut aufgehoben gefühlt bei Leonie Vogt und Team. Die relevanten Themen wurden sehr unaufgeregt in einer freundlichen, einfühlsamen und hellen Atmosphäre besprochen. Alle nachfolgenden notwendigen Schritte wurden professionell ausgeführt. Sie war uns eine große Hilfe in den ersten schweren Tagen nach dem Todesfall. Wir können das Bestattungsinstitut Vogt uneingeschränkt empfehlen.",
  },
  {
    name: "Ute S.",
    initials: "US",
    date: "vor einem Jahr",
    stars: 5,
    text: "Ich durfte heute Frau Vogt auf der Trauerfeier unserer Freundin erleben, und bin sehr dankbar wie schön, persönlich und einfühlsam sie es gestaltet hat. Mit ihrer Trauerrede wurde sie dem Menschen der gestorben ist, aber auch der Trauerfamilie, mehr als gerecht. Vielen Dank dafür!",
  },
  {
    name: "Dagmar D.",
    initials: "DD",
    date: "vor einem Jahr",
    stars: 5,
    text: "Herzlichen Glückwunsch zu den neuen Geschäftsräumen! Ist alles wunderschön geworden, freundlich und hell. Passt perfekt! Ich kann jedem, der die Dienste eines Bestatters benötigt, Vogt Bestattungen nur wärmstens empfehlen. Der Namenszusatz 'Ihre Bestatterin mit Herz' ist Programm, Frau Vogt ist mit vollem Herzen dabei und schafft es, mit ihrer ganz persönlichen, absolut authentischen Art, einem so traurigen Anlass die erdrückende Schwere zu nehmen. Sie denkt an alles, kümmert sich und findet Lösungen, die zu einem selbst und dem oder der Verstorbenen passen. Wir sind so froh und dankbar, sie gefunden zu haben. Vielen Dank nochmals für alles!",
  },
  {
    name: "Gaetano M.",
    initials: "GM",
    date: "vor einem Jahr",
    stars: 5,
    text: "Ich möchte mich bei Frau Vogt für ihre professionelle und einfühlsame Begleitung bedanken. Sie hat uns in jeder Hinsicht unterstützt und uns durch die schwierigen Tage getragen. Ihre lebensbejahende Art hat uns sehr geholfen, den Verlust zu verarbeiten. Ich kann sie jedem wärmstens empfehlen.",
  },
  {
    name: "Rainer Lang",
    initials: "RL",
    date: "vor 9 Monaten",
    stars: 5,
    text: "Vielen lieben Dank an die wahrscheinlich beste Bestatterin der Welt. Frau Vogt hat uns bei der Bestattung unserer Mutter begleitet und macht das anders als andere. Aber, und das ist das Wichtigste, viel besser.",
  },
  {
    name: "Silvia S.",
    initials: "SS",
    date: "vor 10 Monaten",
    stars: 5,
    text: "Es ist schon einige Monate her, seit wir mit Leonie zusammen die Beerdigung unserer Mutter organisiert haben. Aber wir denken immer noch gerne an die Termine zurück. Sie hat uns genau da abgeholt wo wir standen, die für uns richtige Menge an Ernsthaftigkeit aber auch Humor gezeigt, und Humor haben wir in dieser Zeit dringend gebraucht. Für uns wurde durch etwas Augenzwinkern das dunkle Thema 'Tod' weniger angsteinflößend und bedrohlich, und die ganze Beerdigungszeremonie leichter. Sie hat sich so toll auf uns eingestellt! Sehr emphatisch, während der Beerdigung sehr dezent und zurückhaltend aber immer bereit und alles im Blick. Danke nochmal, und sehr gerne wieder.",
  },
  {
    name: "Andrea",
    initials: "A",
    date: "vor einem Jahr",
    stars: 5,
    text: "Die liebe Leonie hat die Lebensabschiedsfeier meiner Omi organisiert und so schön gestaltet, wie sie es mehr als verdient hat. Man merkt, dass sie eine offene und alles andere als altmodische Art hat ihren Beruf, der für sie mehr eine Berufung ist, aus voller Leidenschaft ausübt. Besonders möchte ich mich bedanken, dass sie unseren Sohn so schön mit einbezogen hat, für den der Verlust seiner Uromi auch nicht einfach war. Der Anlass war keiner schöner, aber es war schön, dass wir dadurch Leonie kennenlernen durften.",
  },
  {
    name: "CosiMama.",
    initials: "CM",
    date: "vor 2 Jahren",
    stars: 5,
    text: "Moderne Vollblut-Bestatterin mit Leib, Seele und definitiv mit einem total großem Herzen. Ich wünsche mir, dass Leonie Vogt, wenn es so weit ist, die Trauer meiner Familie begleitet und sich um meine Beerdigung kümmert.",
  },
  {
    name: "Susanne Schultheiß",
    initials: "SS",
    date: "vor einem Jahr",
    stars: 5,
    text: "Vielen lieben Dank für die liebevolle und trotzdem professionelle Unterstützung in unserer schweren Zeit. Wir haben Frau Vogt als Bestatterin gehabt und als Trauerrednerin und wir waren hoch zufrieden.",
  },
  {
    name: "Aly Albi",
    initials: "AA",
    date: "vor einem Jahr",
    stars: 5,
    text: "Wir haben uns bei Leonie sehr aufgehoben gefühlt. Sie ist wirklich eine tolle Bestatterin. Es hat alles super funktioniert.",
  },
  {
    name: "Angela Klein",
    initials: "AK",
    date: "vor 2 Jahren",
    stars: 5,
    text: "Sie hat uns sehr gefühlvoll und taktvoll bei diesem schwierigen Ereignis begleitet. Sehr organisiert, strukturiert! Wir können sie nur empfehlen!",
  },
  {
    name: "Emina Pelak",
    initials: "EP",
    date: "vor 2 Jahren",
    stars: 5,
    text: "Empathisch und verständnisvoll. Eine sehr organisierte und zuvorkommende Dame mit einem großen Herz und offenem Ohr.",
  },
  {
    name: "Margarete Carbone",
    initials: "MC",
    date: "vor einem Jahr",
    stars: 5,
    text: "Ich finde die Arbeit die du machst mega gut, so herzlich, einfach toll! Bist ein toller Mensch.",
  },
  {
    name: "Sebastian Conchi",
    initials: "SC",
    date: "vor 9 Monaten",
    stars: 5,
    text: "",
  },
  {
    name: "John Doé",
    initials: "JD",
    date: "vor einem Jahr",
    stars: 5,
    text: "",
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
    name: "Sarah Schumacher",
    initials: "SS",
    date: "vor 2 Jahren",
    stars: 5,
    text: "",
  },
  {
    name: "M Ki",
    initials: "MK",
    date: "vor 2 Jahren",
    stars: 5,
    text: "",
  },
  {
    name: "Martha Schaefer",
    initials: "MS",
    date: "vor wenigen Stunden",
    stars: 5,
    text: "Wir danken Leonie Vogt von ganzem Herzen für ihr Engagement und ihre sofortige Zusage, am nächsten Tag, als noch alle Kinder da waren, zu meiner Mutter nach Blaustein bei Ulm zu kommen, um alle Formalitäten und organisatorischen Erfordernisse nach dem Tod meines Vaters mit uns als Familie zu besprechen.",
  },
  {
    name: "Carmen Allgaier",
    initials: "CA",
    date: "vor wenigen Stunden",
    stars: 5,
    text: "Frau Vogt hat uns sehr einfühlsam und herzlich bei der Gestaltung der Beisetzung unserer Mutter unterstützt. Bei Fragen konnten wir Frau Vogt immer gut erreichen. Sie hat sich um all die Formalitäten gekümmert. Der Blumenschmuck, die geschmückte Kirche mit Kerzen, Foto und die musikalische Begleitung waren wunderschön.",
  },
  {
    name: "Niki Wojnar",
    initials: "NW",
    date: "vor wenigen Stunden",
    stars: 5,
    text: "Wir haben mit Frau Vogt einen Vorsorgetermin gehabt und sind begeistert mit welch großer Empathie sie meiner Mutter begegnet ist. Dieses Thema hat meine Mutter (und uns) im Vorfeld sehr belastet und am Ende waren wir alle hochzufrieden mit dem Verlauf des Gesprächs und dem Ideenreichtum, dass alles so persönlich gestaltet werden kann.",
  },
  {
    name: "Christian M.",
    initials: "CM",
    date: "vor wenigen Stunden",
    stars: 5,
    text: "Wenn man eine Bestatterin in Anspruch nehmen muss, dann ist damit leider kein freudiges Ereignis verbunden. Umso wichtiger ist es, dass man in einer solchen Situation auf Menschen wie Frau Vogt trifft, die einem einfühlsam, empathisch, verständnisvoll und fürsorglich in der schweren Zeit zur Seite stehen.",
  },
  {
    name: "Rayanna T.",
    initials: "RT",
    date: "vor einem Tag",
    stars: 5,
    text: "Ich schätze es sehr, dass Frau Vogt ihren Job aus Leidenschaft macht und ein Herz für die Menschen hat. Mit ihr kann man den Abschied und die Trauerzeit individuell und persönlich gestalten.",
  },
  {
    name: "Manjana Holder",
    initials: "MH",
    date: "vor einem Tag",
    stars: 5,
    text: "Bei Leonie sollte man viel mehr Sterne haben, sie ist ein absoluter Herzensmensch. Bestatterin mit Leib und Seele – ich habe 2 Trauerfeiern von ihr live miterleben können und war begeistert. Und auch aus dem Freundeskreis höre ich nur Gutes.",
  },
  {
    name: "Peter Dori",
    initials: "PD",
    date: "vor wenigen Stunden",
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
        description={`${totalReviews} Google-Bewertungen mit ${avgRating} von 5 Sternen. Echte Erfahrungen von Familien, die Vogt Bestattungen in ihrer schwersten Zeit begleitet hat.`}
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
          className="py-20 md:py-28 text-center"
          style={{ background: `linear-gradient(180deg, ${C.navy} 0%, #162435 100%)` }}
        >
          <div className="max-w-3xl mx-auto px-6">
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.625rem", letterSpacing: "0.28em", textTransform: "uppercase", color: C.gold, marginBottom: "1rem" }}>
              Kundenstimmen
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.25rem, 5vw, 3.5rem)", lineHeight: 1.15, color: C.white, marginBottom: "1.25rem" }}>
              Was Familien<br /><em style={{ fontStyle: "italic", color: C.gold }}>wirklich sagen.</em>
            </h1>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "1.0625rem", lineHeight: 1.7, color: "rgba(255,255,255,0.7)", marginBottom: "2.5rem" }}>
              Echte Erfahrungen von Familien, die wir in ihrer schwersten Zeit begleiten durften.
            </p>

            {/* Rating summary */}
            <div
              className="inline-flex items-center gap-5 px-8 py-5 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(221,170,42,0.2)" }}
            >
              <div className="text-center">
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1, color: C.gold }}>{avgRating}</div>
                <Stars count={5} />
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", marginTop: "0.375rem" }}>
                  {totalReviews} Bewertungen
                </div>
              </div>
              <div style={{ width: "1px", height: "60px", background: "rgba(221,170,42,0.2)" }} />
              <div className="text-left">
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.8125rem", color: "rgba(255,255,255,0.9)", marginBottom: "0.25rem" }}>
                  Google Bewertungen
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.5)" }}>
                  Vogt Bestattungen · Dettingen
                </div>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-2 text-xs hover:underline"
                  style={{ color: C.gold, fontFamily: "'DM Sans', sans-serif" }}
                >
                  Auf Google ansehen &#8594;
                </a>
              </div>
            </div>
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
              Öffnet Google Maps in einem neuen Tab
            </p>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-14 md:py-16" style={{ background: C.warmWhite }}>
          <div className="max-w-2xl mx-auto px-6 text-center">
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "1rem", color: "rgba(13,27,42,0.65)", marginBottom: "1.5rem" }}>
              Sie haben Fragen oder möchten eine kostenlose Erstberatung?
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`tel:${COMPANY.phoneTel}`}
                className="btn-gold inline-flex items-center justify-center gap-2"
                style={{ padding: "0.875rem 2rem", fontSize: "0.8125rem" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .84h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                {COMPANY.phone}
              </a>
              <a
                href="/kontakt"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-medium tracking-widest uppercase transition-colors"
                style={{ border: `1px solid rgba(13,27,42,0.2)`, color: C.navy, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.12em" }}
              >
                Kontakt aufnehmen
              </a>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
