import SEO from "@/components/SEO";
import Layout from "@/components/Layout";
import { COMPANY } from "@shared/company";
import { Link } from "wouter";

export default function Impressum() {
  return (
    <Layout>
      <SEO
        title="Impressum – VOGT Bestattungen"
        description="Impressum von VOGT Bestattungen – Leonie Vogt, Kelterstraße 69, 73265 Dettingen unter Teck."
        canonical="/impressum"
      />

      <main className="max-w-3xl mx-auto px-6 md:px-10 py-20">
        {/* Breadcrumb */}
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "#8A8A8A" }}>
            <li><Link href="/" className="hover:underline">Startseite</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" style={{ color: "#0D1B2A" }}>Impressum</li>
          </ol>
        </nav>

        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 5vw, 3rem)", color: "#0D1B2A", marginBottom: "2.5rem", letterSpacing: "-0.02em" }}>
          Impressum
        </h1>

        <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", lineHeight: 1.8, color: "#2C2C2C" }} className="space-y-8">

          {/* Angaben gemäß § 5 TMG */}
          <section>
            <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#DDAA2A", marginBottom: "0.75rem" }}>
              Angaben gemäß § 5 TMG
            </h2>
            <address style={{ fontStyle: "normal", lineHeight: 2 }}>
              <strong style={{ fontWeight: 600, color: "#0D1B2A" }}>Leonie Vogt</strong><br />
              VOGT Bestattungen<br />
              Kelterstraße 69<br />
              73265 Dettingen unter Teck<br />
              Deutschland
            </address>
          </section>

          {/* Kontakt */}
          <section>
            <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#DDAA2A", marginBottom: "0.75rem" }}>
              Kontakt
            </h2>
            <p>
              Telefon: <a href={`tel:${COMPANY.phoneTel}`} style={{ color: "#0D1B2A", textDecoration: "underline" }}>{COMPANY.phone}</a><br />
              E-Mail: <a href={`mailto:${COMPANY.email}`} style={{ color: "#0D1B2A", textDecoration: "underline" }}>{COMPANY.email}</a><br />
              Website: <a href={`https://${COMPANY.website}`} target="_blank" rel="noopener noreferrer" style={{ color: "#0D1B2A", textDecoration: "underline" }}>{COMPANY.website}</a>
            </p>
          </section>

          {/* Berufsbezeichnung */}
          <section>
            <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#DDAA2A", marginBottom: "0.75rem" }}>
              Berufsbezeichnung und berufsrechtliche Regelungen
            </h2>
            <p>
              Rechtsform: Einzelunternehmen<br />
              Kammer: Handwerkskammer Region Stuttgart<br />
              Betriebs-Nr.: 670151767<br />
              Berufsbezeichnung: Bestatterin<br />
              Berufsrechtliche Regelungen: Bestattungsgesetz Baden-Württemberg (BestattG BW)
            </p>
          </section>

          {/* Umsatzsteuer */}
          <section>
            <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#DDAA2A", marginBottom: "0.75rem" }}>
              Umsatzsteuer-ID
            </h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              DE366271051
            </p>
          </section>

          {/* Verantwortlich für den Inhalt */}
          <section>
            <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#DDAA2A", marginBottom: "0.75rem" }}>
              Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
            </h2>
            <address style={{ fontStyle: "normal" }}>
              Leonie Vogt<br />
              Kelterstraße 69<br />
              73265 Dettingen unter Teck
            </address>
          </section>

          {/* Haftungsausschluss */}
          <section>
            <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#DDAA2A", marginBottom: "0.75rem" }}>
              Haftungsausschluss
            </h2>
            <h3 style={{ fontWeight: 600, fontSize: "0.875rem", color: "#0D1B2A", marginBottom: "0.5rem" }}>Haftung für Inhalte</h3>
            <p style={{ marginBottom: "1rem" }}>
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
            </p>
            <h3 style={{ fontWeight: 600, fontSize: "0.875rem", color: "#0D1B2A", marginBottom: "0.5rem" }}>Haftung für Links</h3>
            <p style={{ marginBottom: "1rem" }}>
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
            </p>
            <h3 style={{ fontWeight: 600, fontSize: "0.875rem", color: "#0D1B2A", marginBottom: "0.5rem" }}>Urheberrecht</h3>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>

          {/* Gestaltung */}
          <section>
            <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#DDAA2A", marginBottom: "0.75rem" }}>
              Gestaltung und Umsetzung
            </h2>
            <p>
              Gestaltung und Umsetzung: <a href="https://www.bestatter-marketer.de" target="_blank" rel="noopener noreferrer" style={{ color: "#0D1B2A", textDecoration: "underline" }}>www.bestatter-marketer.de</a> – eine Marke der Ads and Ventures Gruppe: <a href="https://www.adsandventures.com" target="_blank" rel="noopener noreferrer" style={{ color: "#0D1B2A", textDecoration: "underline" }}>adsandventures.com</a>
            </p>
          </section>

          {/* Fotonachweise */}
          <section>
            <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#DDAA2A", marginBottom: "0.75rem" }}>
              Fotonachweise
            </h2>
            <p style={{ lineHeight: 2 }}>
              Hand mit Herz: © gerasimov174 – stock.adobe.com<br />
              Porträt Leonie Vogt: © Vogt<br />
              Holzherz: © Gisela – stock.adobe.com<br />
              Blatt am Fluss, Waldweg im Nebel, Feld mit Mohnblüte, Sonnenuntergang im Nebel, Hirsch, Wald im Nebel: © Fotografie Markus Kittel<br />
              Möwe am Strand, Diamant: © disegno<br />
              Bahnsteig mit Luftballonherz: © Aline – stock.adobe.com<br />
              Weiße Blüten, Rosa Blüten, Rosa Blüte am Boden: © Yuleima Wecht, Trauerpost
            </p>
          </section>

          {/* Streitschlichtung */}
          <section>
            <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#DDAA2A", marginBottom: "0.75rem" }}>
              Streitschlichtung
            </h2>
            <p style={{ marginBottom: "0.75rem" }}>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#0D1B2A", textDecoration: "underline" }}
              >
                https://ec.europa.eu/consumers/odr
              </a>
            </p>
            <p>
              Wir nehmen an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle nicht teil.
            </p>
          </section>

        </div>

        {/* Back link */}
        <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid rgba(221,170,42,0.15)" }}>
          <Link href="/" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.875rem", color: "#DDAA2A", textDecoration: "none" }}>
            ← Zurück zur Startseite
          </Link>
        </div>
      </main>
    </Layout>
  );
}
