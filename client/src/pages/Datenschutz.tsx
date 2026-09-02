import SEO from "@/components/SEO";
import Layout from "@/components/Layout";
import { Link } from "wouter";

const sectionStyle = {
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 600,
  fontSize: "0.75rem",
  letterSpacing: "0.14em",
  textTransform: "uppercase" as const,
  color: "#DDAA2A",
  marginBottom: "0.75rem",
};

const h3Style = {
  fontWeight: 600,
  fontSize: "0.9375rem",
  color: "#0D1B2A",
  marginBottom: "0.5rem",
  marginTop: "1.25rem",
};

export default function Datenschutz() {
  return (
    <Layout>
      <SEO
        title="Datenschutzerklärung – VOGT Bestattungen"
        description="Datenschutzerklärung von VOGT Bestattungen – Leonie Vogt, Dettingen unter Teck. Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO."
        canonical="/datenschutz"
      />

      <main className="max-w-3xl mx-auto px-6 md:px-10 py-20">
        {/* Breadcrumb */}
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "#8A8A8A" }}>
            <li><Link href="/" className="hover:underline">Startseite</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" style={{ color: "#0D1B2A" }}>Datenschutz</li>
          </ol>
        </nav>

        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 5vw, 3rem)", color: "#0D1B2A", marginBottom: "2.5rem", letterSpacing: "-0.02em" }}>
          Datenschutzerklärung
        </h1>

        <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", lineHeight: 1.8, color: "#2C2C2C" }} className="space-y-8">

          {/* 1 */}
          <section>
            <h2 style={sectionStyle}>1) Einleitung und Kontaktdaten des Verantwortlichen</h2>
            <p style={{ marginBottom: "1rem" }}>
              1.1 Wir freuen uns, dass Sie unsere Website besuchen und bedanken uns für Ihr Interesse. Im Folgenden informieren wir Sie über den Umgang mit Ihren personenbezogenen Daten bei der Nutzung unserer Website. Personenbezogene Daten sind hierbei alle Daten, mit denen Sie persönlich identifiziert werden können.
            </p>
            <p>
              1.2 Verantwortlicher für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist Leonie Vogt - Vogt Bestattungen - Ihre Bestatterin mit Herz, Kelterstraße 69, 73265 Dettingen unter Teck, Tel.: 015 566 866 603, <a href="mailto:info@vogtbestattung.de" style={{ color: "#0D1B2A", textDecoration: "underline" }}>info@vogtbestattung.de</a>. Der für die Verarbeitung von personenbezogenen Daten Verantwortliche ist diejenige natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten entscheidet.
            </p>
          </section>

          {/* 2 */}
          <section>
            <h2 style={sectionStyle}>2) Datenerfassung beim Besuch unserer Website</h2>
            <p style={{ marginBottom: "1rem" }}>
              2.1 Bei der bloß informatorischen Nutzung unserer Website, also wenn Sie sich nicht registrieren oder uns anderweitig Informationen übermitteln, erheben wir nur solche Daten, die Ihr Browser an den Seitenserver übermittelt (sog. „Server-Logfiles"). Wenn Sie unsere Website aufrufen, erheben wir die folgenden Daten, die für uns technisch erforderlich sind, um Ihnen die Website anzuzeigen:
            </p>
            <ul style={{ listStyleType: "disc", paddingLeft: "1.5rem", marginBottom: "1rem" }}>
              <li>Unsere besuchte Website</li>
              <li>Datum und Uhrzeit zum Zeitpunkt des Zugriffes</li>
              <li>Menge der gesendeten Daten in Byte</li>
              <li>Quelle/Verweis, von welchem Sie auf die Seite gelangten</li>
              <li>Verwendeter Browser</li>
              <li>Verwendetes Betriebssystem</li>
              <li>Verwendete IP-Adresse (ggf.: in anonymisierter Form)</li>
            </ul>
            <p style={{ marginBottom: "1rem" }}>
              Die Verarbeitung erfolgt gemäß Art. 6 Abs. 1 lit. f DSGVO auf Basis unseres berechtigten Interesses an der Verbesserung der Stabilität und Funktionalität unserer Website. Eine Weitergabe oder anderweitige Verwendung der Daten findet nicht statt. Wir behalten uns allerdings vor, die Server-Logfiles nachträglich zu überprüfen, sollten konkrete Anhaltspunkte auf eine rechtswidrige Nutzung hinweisen.
            </p>
            <p>
              2.2 Diese Website nutzt aus Sicherheitsgründen und zum Schutz der Übertragung personenbezogener Daten und anderer vertraulicher Inhalte (z.B. Bestellungen oder Anfragen an den Verantwortlichen) eine SSL- bzw. TLS-Verschlüsselung. Sie können eine verschlüsselte Verbindung an der Zeichenfolge „https://" und dem Schloss-Symbol in Ihrer Browserzeile erkennen.
            </p>
          </section>

          {/* 3 */}
          <section>
            <h2 style={sectionStyle}>3) Cookies und Einwilligungsmanagement</h2>
            <p style={{ marginBottom: "1rem" }}>
              Wir verwenden auf dieser Website ausschließlich technisch notwendige Speichermechanismen (localStorage) zur Speicherung Ihrer Cookie-Einwilligung. Darüber hinaus werden Cookies und ähnliche Technologien nur nach Ihrer ausdrücklichen Einwilligung eingesetzt.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Beim ersten Besuch unserer Website wird Ihnen ein Cookie-Banner angezeigt, über das Sie Ihre Einwilligung für optionale Kategorien erteilen oder verweigern können. Ihre Auswahl wird lokal in Ihrem Browser gespeichert (localStorage, kein Cookie). Sie können Ihre Einwilligung jederzeit widerrufen, indem Sie die{" "}
              <button
                onClick={() => { localStorage.removeItem("vogt_cookie_consent"); window.location.reload(); }}
                style={{ color: "#DDAA2A", textDecoration: "underline", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", padding: 0 }}
              >
                Cookie-Einstellungen öffnen
              </button>.
            </p>

            <h3 style={h3Style}>Eingesetzte Cookies und Speichermechanismen</h3>
            <div style={{ overflowX: "auto", marginBottom: "1rem" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8125rem", fontFamily: "'DM Sans', sans-serif" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid rgba(221,170,42,0.3)" }}>
                    <th style={{ textAlign: "left", padding: "0.5rem 0.75rem", color: "#0D1B2A", fontWeight: 600 }}>Name</th>
                    <th style={{ textAlign: "left", padding: "0.5rem 0.75rem", color: "#0D1B2A", fontWeight: 600 }}>Anbieter</th>
                    <th style={{ textAlign: "left", padding: "0.5rem 0.75rem", color: "#0D1B2A", fontWeight: 600 }}>Zweck</th>
                    <th style={{ textAlign: "left", padding: "0.5rem 0.75rem", color: "#0D1B2A", fontWeight: 600 }}>Kategorie</th>
                    <th style={{ textAlign: "left", padding: "0.5rem 0.75rem", color: "#0D1B2A", fontWeight: 600 }}>Speicherdauer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>vogt_cookie_consent</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>VOGT Bestattungen</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Speichert Ihre Cookie-Einwilligung (localStorage)</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Essenziell</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Bis zur manuellen Löschung</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>_umami</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Umami (selbst gehostet)</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Anonyme Websitestatistiken (keine Weitergabe an Dritte)</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Analyse (opt-in)</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Session / 1 Jahr</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>_ga, _ga_*, _gid</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Google Ireland Limited</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Websitestatistiken (Google Analytics 4, anonymisiert)</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Analyse (opt-in)</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Session / bis zu 2 Jahre</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Google Maps Cookies</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Google Ireland Limited</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Kartenanzeige auf der Kontaktseite</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Externe Medien (opt-in)</td>
                    <td style={{ padding: "0.5rem 0.75rem", color: "#2C2C2C" }}>Bis zu 2 Jahre</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 4 */}
          <section>
            <h2 style={sectionStyle}>4) Kontaktaufnahme</h2>
            <p style={{ marginBottom: "1rem" }}>
              Im Rahmen der Kontaktaufnahme mit uns (z.B. per Kontaktformular oder E-Mail) werden personenbezogene Daten erhoben. Welche Daten im Falle der Nutzung eines Kontaktformulars erhoben werden, ist aus dem jeweiligen Kontaktformular ersichtlich. Diese Daten werden ausschließlich zum Zweck der Beantwortung Ihres Anliegens bzw. für die Kontaktaufnahme und die damit verbundene technische Administration gespeichert und verwendet.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Rechtsgrundlage für die Verarbeitung dieser Daten ist unser berechtigtes Interesse an der Beantwortung Ihres Anliegens gemäß Art. 6 Abs. 1 lit. f DSGVO. Zielt Ihre Kontaktierung auf den Abschluss eines Vertrages ab, so ist zusätzliche Rechtsgrundlage für die Verarbeitung Art. 6 Abs. 1 lit. b DSGVO. Ihre Daten werden nach abschließender Bearbeitung Ihrer Anfrage gelöscht. Dies ist der Fall, wenn sich aus den Umständen entnehmen lässt, dass der betroffene Sachverhalt abschließend geklärt ist und sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
            </p>

            <h3 style={h3Style}>E-Mail-Versand über Resend</h3>
            <p style={{ marginBottom: "1rem" }}>
              Für den technischen Versand Ihrer Kontaktanfrage und der Eingangsbestätigung nutzen wir den E-Mail-Dienst <strong>Resend</strong> der Plus Five Five, Inc. (USA). Hierbei werden die von Ihnen im Kontaktformular angegebenen Daten – insbesondere Name, E-Mail-Adresse, optionale Telefonnummer, Betreff und Nachricht – sowie technisch erforderliche Versand- und Zustelldaten an Resend übermittelt. Die Verarbeitung dient ausschließlich der Übermittlung und Zustellung Ihrer Anfrage und erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage der Vertragsanbahnung dient, sowie im Übrigen auf Grundlage unseres berechtigten Interesses an einer zuverlässigen Kommunikation gemäß Art. 6 Abs. 1 lit. f DSGVO.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Die Versandregion ist auf die EU-Region <code>eu-west-1</code> eingestellt. Nach Angaben des Anbieters werden Nachrichteninhalte, Zustellprotokolle und Kontodaten dennoch in den USA gespeichert. Für Übermittlungen in die USA stützt sich Resend auf die EU-Standardvertragsklauseln und die Teilnahme am EU-US Data Privacy Framework. Mit Resend besteht ein Auftragsverarbeitungsvertrag gemäß Art. 28 DSGVO. Auf den regulären Tarifen werden E-Mail- und Protokolldaten nach Anbieterangaben grundsätzlich 30 Tage gespeichert; Backups bestehen bis zu sieben Tage.
            </p>
            <p>
              Weitere Informationen finden Sie in der{" "}
              <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: "#DDAA2A" }}>Datenschutzerklärung von Resend</a>, im{" "}
              <a href="https://resend.com/legal/dpa" target="_blank" rel="noopener noreferrer" style={{ color: "#DDAA2A" }}>Data Processing Addendum</a>{" "}
              und in den{" "}
              <a href="https://resend.com/security/gdpr" target="_blank" rel="noopener noreferrer" style={{ color: "#DDAA2A" }}>DSGVO-Informationen des Anbieters</a>.
            </p>
          </section>

          {/* 5 */}
          <section>
            <h2 style={sectionStyle}>5) Seitenfunktionalitäten</h2>

            <h3 style={h3Style}>Umami Analytics (Webanalyse)</h3>
            <p style={{ marginBottom: "1rem" }}>
              Wir setzen auf unserer Website das datenschutzfreundliche Analysetool <strong>Umami</strong> ein. Umami wird von uns selbst betrieben (Self-Hosting) und gibt keine Daten an Dritte weiter. Es werden keine Cookies gesetzt, keine persönlichen Daten erhoben und keine IP-Adressen gespeichert.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Umami Analytics wird nur nach Ihrer ausdrücklichen Einwilligung geladen (Kategorie: Analyse). Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO. Sie können Ihre Einwilligung jederzeit über die{" "}
              <button
                onClick={() => { localStorage.removeItem("vogt_cookie_consent"); window.location.reload(); }}
                style={{ color: "#DDAA2A", textDecoration: "underline", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", padding: 0 }}
              >
                Cookie-Einstellungen
              </button>{" "}widerrufen.
            </p>

            <h3 style={h3Style}>Google Analytics 4 (Webanalyse)</h3>
            <p style={{ marginBottom: "1rem" }}>
              Wir nutzen auf unserer Website <strong>Google Analytics 4</strong>, einen Webanalysedienst der Google Ireland Limited, Gordon House, 4 Barrow St, Dublin, D04 E5W5, Irland („Google“). Google Analytics 4 verwendet Cookies und ähnliche Technologien, um Informationen über die Nutzung unserer Website zu sammeln und auszuwerten.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Wir haben die IP-Anonymisierung aktiviert (<code>anonymize_ip: true</code>). Ihre IP-Adresse wird daher innerhalb der EU gekürzt, bevor sie an Google übertragen wird. Nur in Ausnahmefällen wird die volle IP-Adresse an einen Server von Google in den USA übertragen und dort gekürzt. Die im Rahmen von Google Analytics 4 erhobenen Daten werden nicht mit anderen Google-Daten zusammengeführt.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Google Analytics 4 wird nur nach Ihrer ausdrücklichen Einwilligung geladen (Kategorie: Analyse). Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO. Sie können Ihre Einwilligung jederzeit über die{" "}
              <button
                onClick={() => { localStorage.removeItem("vogt_cookie_consent"); window.location.reload(); }}
                style={{ color: "#DDAA2A", textDecoration: "underline", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", padding: 0 }}
              >
                Cookie-Einstellungen
              </button>{" "}widerrufen.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Für Datenübermittlungen in die USA hat sich Google dem EU-US-Datenschutzrahmen (EU-US Data Privacy Framework) angeschlossen, das auf Basis eines Angemessenheitsbeschlusses der Europäischen Kommission die Einhaltung des europäischen Datenschutzniveaus sicherstellt. Weitere Informationen finden Sie in der{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: "#DDAA2A" }}>Datenschutzerklärung von Google</a>.
            </p>
            <p style={{ marginBottom: "2rem" }}>
              Sie können die Erfassung durch Google Analytics 4 zusätzlich durch das{" "}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" style={{ color: "#DDAA2A" }}>Google Analytics Opt-out Browser-Add-on</a>{" "}
              verhindern.
            </p>

            <h3 style={h3Style}>Google Maps</h3>
            <p style={{ marginBottom: "1rem" }}>
              Diese Webseite nutzt auf der Kontaktseite den Online-Kartendienst Google Maps von Google Ireland Limited, Gordon House, 4 Barrow St, Dublin, D04 E5W5, Irland („Google“).
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Google Maps wird nur nach Ihrer ausdrücklichen Einwilligung geladen (Kategorie: Externe Medien). Erst nach Erteilung der Einwilligung werden Informationen über Ihre Nutzung (wie z.B. Ihre IP-Adresse) an Server von Google übertragen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, indem Sie die{" "}
              <button
                onClick={() => { localStorage.removeItem("vogt_cookie_consent"); window.location.reload(); }}
                style={{ color: "#DDAA2A", textDecoration: "underline", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", padding: 0 }}
              >
                Cookie-Einstellungen öffnen
              </button>{" "}und die Kategorie „Externe Medien“ deaktivieren.
            </p>
            <p>
              Für Datenübermittlungen in die USA hat sich Google dem EU-US-Datenschutzrahmen (EU-US Data Privacy Framework) angeschlossen, das auf Basis eines Angemessenheitsbeschlusses der Europäischen Kommission die Einhaltung des europäischen Datenschutzniveaus sicherstellt.
            </p>
          </section>

          {/* 6 */}
          <section>
            <h2 style={sectionStyle}>6) Rechte des Betroffenen</h2>
            <p style={{ marginBottom: "1rem" }}>
              6.1 Das geltende Datenschutzrecht gewährt Ihnen gegenüber dem Verantwortlichen hinsichtlich der Verarbeitung Ihrer personenbezogenen Daten die nachstehenden Betroffenenrechte (Auskunfts- und Interventionsrechte), wobei für die jeweiligen Ausübungsvoraussetzungen auf die angeführte Rechtsgrundlage verwiesen wird:
            </p>
            <ul style={{ listStyleType: "disc", paddingLeft: "1.5rem", marginBottom: "1rem" }}>
              <li>Auskunftsrecht gemäß Art. 15 DSGVO</li>
              <li>Recht auf Berichtigung gemäß Art. 16 DSGVO</li>
              <li>Recht auf Löschung gemäß Art. 17 DSGVO</li>
              <li>Recht auf Einschränkung der Verarbeitung gemäß Art. 18 DSGVO</li>
              <li>Recht auf Unterrichtung gemäß Art. 19 DSGVO</li>
              <li>Recht auf Datenübertragbarkeit gemäß Art. 20 DSGVO</li>
              <li>Recht auf Widerruf erteilter Einwilligungen gemäß Art. 7 Abs. 3 DSGVO</li>
              <li>Recht auf Beschwerde gemäß Art. 77 DSGVO</li>
            </ul>
            <h3 style={{ ...h3Style, textTransform: "uppercase" as const, fontSize: "0.875rem" }}>6.2 Widerspruchsrecht</h3>
            <p style={{ marginBottom: "1rem" }}>
              Wenn wir im Rahmen einer Interessenabwägung Ihre personenbezogenen Daten aufgrund unseres überwiegenden berechtigten Interesses verarbeiten, haben Sie das jederzeitige Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, gegen diese Verarbeitung Widerspruch mit Wirkung für die Zukunft einzulegen.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Machen Sie von Ihrem Widerspruchsrecht Gebrauch, beenden wir die Verarbeitung der betroffenen Daten. Eine Weiterverarbeitung bleibt aber vorbehalten, wenn wir zwingende schutzwürdige Gründe für die Verarbeitung nachweisen können, die Ihre Interessen, Grundrechte und Grundfreiheiten überwiegen, oder wenn die Verarbeitung der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen dient.
            </p>
            <p>
              Werden Ihre personenbezogenen Daten von uns verarbeitet, um Direktwerbung zu betreiben, haben Sie das Recht, jederzeit Widerspruch gegen die Verarbeitung Sie betreffender personenbezogener Daten zum Zwecke derartiger Werbung einzulegen. Sie können den Widerspruch wie oben beschrieben ausüben. Machen Sie von Ihrem Widerspruchsrecht Gebrauch, beenden wir die Verarbeitung der betroffenen Daten zu Direktwerbezwecken.
            </p>
          </section>

          {/* 7 */}
          <section>
            <h2 style={sectionStyle}>7) Dauer der Speicherung personenbezogener Daten</h2>
            <p style={{ marginBottom: "1rem" }}>
              Die Dauer der Speicherung von personenbezogenen Daten bemisst sich anhand der jeweiligen Rechtsgrundlage, am Verarbeitungszweck und – sofern einschlägig – zusätzlich anhand der jeweiligen gesetzlichen Aufbewahrungsfrist (z.B. handels- und steuerrechtliche Aufbewahrungsfristen).
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Bei der Verarbeitung von personenbezogenen Daten auf Grundlage einer ausdrücklichen Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO werden die betroffenen Daten so lange gespeichert, bis Sie Ihre Einwilligung widerrufen.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Existieren gesetzliche Aufbewahrungsfristen für Daten, die im Rahmen rechtsgeschäftlicher bzw. rechtsgeschäftsähnlicher Verpflichtungen auf der Grundlage von Art. 6 Abs. 1 lit. b DSGVO verarbeitet werden, werden diese Daten nach Ablauf der Aufbewahrungsfristen routinemäßig gelöscht, sofern sie nicht mehr zur Vertragserfüllung oder Vertragsanbahnung erforderlich sind und/oder unsererseits kein berechtigtes Interesse an der Weiterspeicherung fortbesteht.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Bei der Verarbeitung von personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO werden diese Daten so lange gespeichert, bis Sie Ihr Widerspruchsrecht nach Art. 21 Abs. 1 DSGVO ausüben, es sei denn, wir können zwingende schutzwürdige Gründe für die Verarbeitung nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
            </p>
            <p>
              Bei der Verarbeitung von personenbezogenen Daten zum Zwecke der Direktwerbung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO werden diese Daten so lange gespeichert, bis Sie Ihr Widerspruchsrecht nach Art. 21 Abs. 2 DSGVO ausüben.
            </p>
            <p style={{ marginTop: "1rem" }}>
              Sofern sich aus den sonstigen Informationen dieser Erklärung über spezifische Verarbeitungssituationen nichts anderes ergibt, werden gespeicherte personenbezogene Daten im Übrigen dann gelöscht, wenn sie für die Zwecke, für die sie erhoben oder auf sonstige Weise verarbeitet wurden, nicht mehr notwendig sind.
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
