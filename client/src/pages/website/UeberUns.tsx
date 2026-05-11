/**
 * VOGT Bestattungen – Über uns
 * Design: Editorial-Grid (designer-website-styler skill)
 * No JS useFadeIn — CSS scroll-driven animations only
 */
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import { LazyImg } from "../../components/LazyImg";
import SEO, { breadcrumbSchema } from "../../components/SEO";

const team = [
  {
    name: "Leonie Vogt",
    role: "Inhaberin & Bestatterin",
    img: ASSETS.leonieHQ,
    bio: "Leonie Vogt ist Bestatterin aus Berufung. Mit Einfühlungsvermögen, Würde und einem offenen Herzen begleitet sie Familien durch den schwersten Moment ihres Lebens. Als zertifizierte Trauerbegleiterin für Kinder begleitet sie auch die Kleinsten einfühlsam durch ihre Trauer.",
  },
  {
    name: "Vera Hecker",
    role: "Bestatterin & Trauerbegleiterin",
    img: ASSETS.veraPortrait,
    bio: "Vera Hecker unterstützt das Team von Vogt Bestattungen mit großem Einfühlungsvermögen und Fachkompetenz. Ihre warmherzige Art gibt Angehörigen in schweren Stunden Halt und Orientierung.",
  },
  {
    name: "Andrea Tick-Waider",
    role: "Buchhaltung",
    img: "",
    bio: "Andrea Tick-Waider sorgt im Hintergrund dafür, dass alle kaufmännischen und buchhalterischen Abläufe reibungslos funktionieren — damit sich das Team voll auf die Begleitung der Familien konzentrieren kann.",
  },
  {
    name: "Valentin Steinmann",
    role: "Bestattungsbegleitung",
    img: "",
    bio: "Valentin Steinmann unterstützt das Team bei der Bestattungsbegleitung und ist mit Sorgfalt und Würde an der Seite der Angehörigen.",
  },
  {
    name: "Ronald Vogt",
    role: "Mann für alle Fälle",
    img: "",
    bio: "Ronald Vogt steht uns in seinem Urlaub und am Feierabend tatkräftig zur Seite — ob als Sargträger, Fahrdienst, Ansprechpartner am Telefon oder als Seelenstütze bei Abschieden. Außerdem sorgt er beim HERZLICHT-Treff für kulinarische Überraschungen.",
  },
  {
    name: "Elif Demirkol",
    role: "Praktikantin",
    img: "",
    bio: "Elif Demirkol unterstützt das Team tatkräftig und bringt frische Energie mit. Wir freuen uns, sie bald bei ihrer Ausbildung im Unternehmen zu begleiten.",
  },
  {
    name: "Fluxy & Poppy",
    role: "Unsere Seelentröster",
    img: ASSETS.fluxyPoppy,
    bio: "Fluxy und Poppy sind die tierischen Seelentröster von Vogt Bestattungen. Ihre ruhige, liebevolle Präsenz schenkt Trauernden in besonderen Momenten Wärme und Trost.",
  },
];

const partners: { name: string; role: string; img: string; desc: string }[] = [
  // Redner
  { name: "Markus Kaufmann", role: "Freier Prediger & Redner", img: ASSETS.markusKaufmann, desc: "Markus, seine Stimme und sanfte Art schaffen es immer wieder, unseren Kunden einen Abschied mit den richtigen Worten zu begleiten. Sein Herz schlägt für die Region." },
  {
    name: "Regine Kübler-Probst",
    role: "Freie Trauerrednerin",
    img: ASSETS.regineKueblerProbst,
    desc: "Regine Kübler-Probst ist Mutter von drei erwachsenen Kindern und Trauerrednerin mit langjähriger Erfahrung. Sie begleitet Hinterbliebene auf ihrem Weg des Abschieds — einfühlsam, würdevoll und mit dem tiefen Anliegen, die Lebensgeschichte jedes Menschen sichtbar und hörbar zu machen.",
  },
  // Musiker
  { name: "Herzklänge", role: "Musik & Gesang", img: ASSETS.herzklange, desc: "Christian Melzer und seine Gesangspartnerin verleihen der Lebensabschiedsfeier mit gefühlvollen Liedern und abgestimmter Gitarrenbegleitung einen ganz besonderen Glanz." },
  { name: "Rüdiger Husemeyer", role: "Ausgebildeter Tenor", img: ASSETS.rudigerHusemeyer, desc: "Begleitet Trauerfeiern mit einfühlsamem Gesang — von traditionellen Kirchenliedern über klassische Arien bis hin zu modernen, persönlich ausgewählten Stücken." },
  // Musiker (alt)
  { name: "Daniela Haug", role: "Trauersängerin & Rednerin", img: "", desc: "Daniela Haug ist als Trauersängerin — mit Gitarrenbegleitung oder ohne — und als ideenreiche Trauerrednerin mit Esprit in Vortrag und Auftritt tätig. Mehr Infos: gesang-danielahaug.de" },
  // Schmuck & Trauerbegleitung
  { name: "Mein Herzjuwel", role: "Trauerbegleitung & Schmuck", img: ASSETS.meinHerzjuwel, desc: "Anja von Mein Herzjuwel schafft einzigartige Erinnerungsstücke und begleitet Trauernde mit feinsinniger Beratung und persönlichen Andenken." },
  // Räumlichkeiten & Dienstleistungen
  { name: "farbtastisch Studio", role: "Räumlichkeiten & HERZLICHT-Treff", img: "", desc: "Grazia Piepers farbtastisch Studio stellt uns ihre Räumlichkeiten für den HERZLICHT-Treff zur Verfügung — mit leckeren Getränken und guter Musik in einer tollen Location. studio-farbtastisch.de" },
  { name: "TDO Services", role: "Haushaltsauflösungen & Sanierung", img: "", desc: "TDO bietet Haushaltsauflösungen, Tatortreinigung und direkte Sanierung — ein verlässlicher Partner für alle Aufgaben rund um den Nachlass. tdo-services.de" },
];

export default function UeberUns() {
  return (
    <Layout>
      <SEO
        title="Über uns | VOGT Bestattungen Dettingen unter Teck"
        description="Leonie Vogt und ihr Team begleiten Familien in der Teck-Region mit Herz und Haltung. Zertifizierte Bestatterin, Trauerbegleiterin für Kinder, FriedWald®-Partnerin."
        canonical="/ueber-uns"
        jsonLd={breadcrumbSchema([
          { name: "Startseite", url: "/" },
          { name: "Über uns", url: "/ueber-uns" },
        ])}
      />

      {/* -- HERO ----------------------------------------------- */}
      <section
        className="relative py-28 px-6 md:px-10 overflow-hidden texture-noise"
        style={{ background: C.navy, minHeight: "45vh", display: "flex", alignItems: "center" }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${ASSETS.imgFoggyForest})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.14,
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(160deg, ${C.navy} 0%, rgba(13,27,42,0.80) 100%)` }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="section-label mb-4 block" style={{ color: "rgba(221,170,42,0.7)" }}>
            Über uns
          </span>
          <h1
            className="display-heading animate-hero"
            style={{ color: C.white, fontSize: "var(--text-hero)" }}
          >
            Bestattungen mit<br />
            <em style={{ color: C.gold, fontStyle: "italic" }}>Herz & Haltung</em>
          </h1>
          <p
            className="mt-6 text-lg max-w-2xl mx-auto animate-hero-delay-2"
            style={{ color: "rgba(255,255,255,0.65)", fontFamily: "'DM Sans', sans-serif" }}
          >
            Wir sind ein kleines, engagiertes Team aus der Teck-Region — mit dem Anspruch,
            jeden Abschied so einzigartig zu gestalten wie das Leben, das er beendet.
          </p>
        </div>
      </section>

      {/* -- STORY — Editorial Grid (2fr / 1fr) ----------------- */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto editorial-grid">
          {/* Main content */}
          <div className="scroll-fade-left">
            <span className="section-label mb-4 block">Meine Geschichte</span>
            <h2
              className="display-heading mb-8"
              style={{ fontSize: "var(--text-3xl)", color: C.navy }}
            >
              Warum ich Bestatterin wurde
            </h2>
            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}
            >
              „Ihre Bestatterin mit Herz“ ist mein Herzensprojekt. Ich verfolge es, seit ich mit 15 Jahren das erste Mal ein Praktikum in einem Bestattungsunternehmen machte. Damals merkte ich, wie viel das Leben eigentlich wert ist und, dass mit dem Tod nicht einfach alles vorbei ist.
            </p>
            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}
            >
              Der richtige Abschied ist wichtig – denn bereits bei der Abholung des Verstorbenen bis hin zur Trauerfeier beginnen wir mit dem Prozess der Trauerverarbeitung. Auch in meinem freiwilligen sozialen Jahr (FSJ) war der Kreislauf von Leben und Sterben bereits mein Thema: Als erste FSJ-Mitarbeiterin durfte ich meinen sozialen Dienst im Hospiz in Bietigheim-Bissingen leisten.
            </p>
            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}
            >
              Meinen Wunsch, Bestatterin und Trauerbegleiterin zu werden, habe ich auch neben meiner Ausbildung zur Zahnmedizinischen Fachangestellten weiterverfolgt. In der Arbeit bei verschiedenen Bestattungsunternehmen habe ich schließlich die Grundlagen geschaffen, meine Berufung auch als eingetragene Bestatterin bei der Handwerkskammer zum Beruf zu machen.
            </p>
            <p
              className="text-base leading-relaxed mb-10"
              style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}
            >
              Gerne möchte ich auch Sie begleiten und mit meinem Anspruch an Trauerarbeit und Bestattungskultur überzeugen: Mit einem Verhältnis der Nähe. Mit Verständnis und der Zeit füreinander, die man dann braucht. Mit dem großen Vertrauen, das die Weitergabe eines geliebten Menschen für den letzten Weg erst möglich macht. Mit dem Herz am rechten Fleck.
            </p>
            <div className="flex flex-col gap-3">
              {COMPANY.certifications.map(cert => (
                <div
                  key={cert}
                  className="flex items-center gap-3 text-sm"
                  style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span style={{ color: C.gold, fontSize: "0.75rem" }}>✦</span>
                  {cert}
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar — sticky portrait */}
          <div className="sidebar scroll-fade-right">
            <div className="luxury-card overflow-hidden p-0">
              <LazyImg
                src={ASSETS.imgLeoniePortrait}
                alt="Leonie Vogt"
                className="w-full object-cover object-top"
                style={{ maxHeight: "520px" }}
              />
              <div className="p-6">
                <p
                  className="text-sm font-semibold"
                  style={{ color: C.navy, fontFamily: "'DM Sans', sans-serif" }}
                >
                  Leonie Vogt
                </p>
                <p className="section-label mt-1">Inhaberin & Bestatterin</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- TEAM ----------------------------------------------- */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 scroll-fade-up">
            <span className="section-label mb-3 block">Das Team</span>
            <h2
              className="display-heading"
              style={{ fontSize: "var(--text-3xl)", color: C.navy }}
            >
              Menschen, die für Sie da sind
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((m) => (
              <div key={m.name} className="bento-card scroll-fade-up overflow-hidden p-0">
                <div
                  className="w-full flex items-center justify-center"
                  style={{ aspectRatio: "3/4", overflow: "hidden", background: C.cream }}
                >
                  {m.img ? (
                    <LazyImg
                      src={m.img}
                      alt={m.name}
                      className="hover-reveal w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div
                        className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold"
                        style={{ background: C.navy, color: C.gold, fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {m.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <span
                        className="text-xs"
                        style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}
                      >
                        Foto folgt
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3
                    className="display-heading mb-1"
                    style={{ fontSize: "var(--text-xl)", color: C.navy }}
                  >
                    {m.name}
                  </h3>
                  <span className="section-label mb-4 block">{m.role}</span>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {m.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- EINBLICKE GALLERY -------------------------------------- */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 scroll-fade-up">
            <span className="section-label mb-3 block">Einblicke</span>
            <h2
              className="display-heading"
              style={{ fontSize: "var(--text-3xl)", color: C.navy }}
            >
              Unsere Arbeit —
              <em style={{ fontStyle: "italic", color: C.gold }}> in Bildern</em>
            </h2>
          </div>

          {/* 5-column photo strip */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 scroll-fade-up">
            {[
              { src: ASSETS.arbeit, alt: "Leonie Vogt bei der Arbeit — Vorbereitung einer Trauerfeier" },
              { src: ASSETS.vogtOffice, alt: "VOGT Bestattungen Büro in Dettingen unter Teck" },
              { src: ASSETS.dsc03902, alt: "Trauerfeier — Blumenschmuck und Kerzen" },
              { src: ASSETS.dsc04303, alt: "Abschiedsfeier — persönliche Gestaltung" },
              { src: ASSETS.dsc04308, alt: "Trauerbegleitung — stille Momente" },
            ].map(({ src, alt }, i) => (
              <div
                key={i}
                style={{
                  borderRadius: "0.75rem",
                  overflow: "hidden",
                  aspectRatio: "3/4",
                  border: `1px solid rgba(221,170,42,0.12)`,
                }}
              >
                <LazyImg
                  src={src}
                  alt={alt}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease" }}
                                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>
            ))}
          </div>

          {/* Second row — wider landscape */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3 scroll-fade-up">
            {[
              { src: ASSETS.lebensabschied11, alt: "Lebensabschiedsfeier zu Hause — persönlicher Abschied im vertrauten Umfeld", ratio: "16/9" },
              { src: ASSETS.abschiedKrematorium24, alt: "Abschied am Krematorium — stille Zeremonie", ratio: "16/9" },
              { src: ASSETS.friedhofBegegnung, alt: "Friedhof als Ort der Begegnung und Stille", ratio: "16/9" },
            ].map(({ src, alt, ratio }, i) => (
              <div
                key={i}
                style={{
                  borderRadius: "0.75rem",
                  overflow: "hidden",
                  aspectRatio: ratio,
                  border: `1px solid rgba(221,170,42,0.12)`,
                }}
              >
                <LazyImg
                  src={src}
                  alt={alt}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- PARTNERS ------------------------------------------------- */}
      <section
        className="py-24 px-6 md:px-10 texture-noise"
        style={{ background: C.navy }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 scroll-fade-up">
            <span className="section-label mb-3 block" style={{ color: "rgba(221,170,42,0.7)" }}>
              Unsere Partner
            </span>
            <h2
              className="display-heading"
              style={{ fontSize: "var(--text-3xl)", color: C.white }}
            >
              Gemeinsam für einen würdevollen Abschied
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((p) => (
              <div
                key={p.name}
                className="scroll-fade-up rounded-xl overflow-hidden hover-lift"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(221,170,42,0.2)",
                }}
              >
                <div
                  className="w-full flex items-center justify-center p-4"
                  style={{ aspectRatio: "4/3", background: "rgba(255,255,255,0.03)", overflow: "hidden" }}
                >
                  {p.img ? (
                    <LazyImg
                      src={p.img}
                      alt={p.name}
                      className="hover-reveal max-w-full max-h-full object-contain"
                    />
                  ) : (
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold"
                      style={{ background: "rgba(221,170,42,0.15)", color: C.gold }}
                    >
                      {(p.name.match(/\b\w/g) || []).slice(0, 2).join('')}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3
                    className="display-heading mb-1"
                    style={{ fontSize: "var(--text-lg)", color: C.white }}
                  >
                    {p.name}
                  </h3>
                  <span className="section-label mb-3 block" style={{ color: "rgba(221,170,42,0.7)" }}>
                    {p.role}
                  </span>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- JONA / Johanniter ------------------------------------------- */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-5xl mx-auto">
          <div className="scroll-fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "3rem", alignItems: "center" }}>
            {/* Text */}
            <div>
              <span className="section-label mb-4 block">Ausbildung & Zertifizierung</span>
              <h2
                className="display-heading mb-6"
                style={{ fontSize: "var(--text-3xl)", color: C.navy }}
              >
                JONA – Johanniter Akademie
              </h2>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}
              >
                Leonie Vogt hat ihre Ausbildung zur Bestatterin an der renommierten <strong>JONA – Johanniter Akademie</strong> absolviert. Die Johanniter Akademie ist eine der führenden Ausbildungseinrichtungen im Bestattungswesen und steht für höchste fachliche Standards und menschliche Kompetenz.
              </p>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}
              >
                Diese fundierte Ausbildung bildet das Fundament für die professionelle und einfühlsame Arbeit von VOGT Bestattungen – verbunden mit dem persönlichen Anspruch, jeden Abschied würdevoll und individuell zu gestalten.
              </p>
              <div className="flex flex-col gap-3 mt-6">
                {[
                  "Staatlich anerkannte Ausbildung zur Bestatterin",
                  "Zertifizierte Trauerbegleiterin für Kinder",
                  "Eingetragene Bestatterin bei der Handwerkskammer Region Stuttgart",
                ].map(cert => (
                  <div key={cert} className="flex items-center gap-3 text-sm" style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}>
                    <span style={{ color: C.gold, fontSize: "0.75rem" }}>✦</span>
                    {cert}
                  </div>
                ))}
              </div>
            </div>
            {/* JONA book image */}
            <div className="flex justify-center">
              <div
                style={{
                  borderRadius: "1.25rem",
                  overflow: "hidden",
                  boxShadow: "0 24px 64px rgba(13,27,42,0.12)",
                  maxWidth: "380px",
                  width: "100%",
                  border: `1px solid rgba(221,170,42,0.15)`,
                }}
              >
                <LazyImg
                  src={ASSETS.jonaBuch}
                  alt="JONA – Johanniter Akademie Ausbildungsbuch"
                  style={{ width: "100%", display: "block", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- Leonie als Rednerin ------------------------------------ */}
      <section className="py-24 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-5xl mx-auto">
          <div className="scroll-fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "3rem", alignItems: "center" }}>
            <div>
              <span className="section-label mb-4 block">Leonie als Rednerin</span>
              <h2
                className="display-heading mb-6"
                style={{ fontSize: "var(--text-3xl)", color: C.navy }}
              >
                Worte, die bleiben
              </h2>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ color: C.anthracite, fontFamily: "'DM Sans', sans-serif" }}
              >
                Leonie Vogt ist nicht nur Bestatterin, sondern auch ausgebildete Trauerrednerin. Sie schreibt jede Rede individuell — auf Basis eines ausführlichen Gesprächs mit den Angehörigen. Kein Baukasten, keine Standardfloskeln.
              </p>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}
              >
                Sie darf niesen, husten oder weinen. Sie darf lachen, wenn es passt. Sie setzt Special Effects ein, wenn es gewünscht wird. Und sie begleitet auch Kinder — mit dem Programm TRAUERMUTIG, das Kinder in ihrer Trauer stärkt und ihnen zeigt: Trauer ist okay.
              </p>
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}
              >
                Danke für das Vertrauen, das Sie ihr schenken, wenn Sie ihr einen geliebten Menschen für den letzten Weg anvertrauen. Dieses Vertrauen trägt sie mit größter Sorgfalt.
              </p>
              <a
                href={`tel:${COMPANY.phoneTel}`}
                className="btn-gold inline-block"
              >
                Rednerin anfragen
              </a>
            </div>
            <div className="luxury-card overflow-hidden p-0">
              <LazyImg
                src={ASSETS.imgLeoniePortrait}
                alt="Leonie Vogt als Trauerrednerin"
                className="w-full object-cover object-top"
                style={{ maxHeight: "420px" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* -- CTA ------------------------------------------------ */}
      <section className="py-20 px-6 text-center" style={{ background: C.warmWhite }}>
        <div className="max-w-xl mx-auto scroll-fade-up">
          <span className="section-label mb-4 block">Kontakt</span>
          <h2
            className="display-heading mb-5"
            style={{ fontSize: "var(--text-3xl)", color: C.navy }}
          >
            Sprechen Sie uns an
          </h2>
          <p
            className="text-base mb-8"
            style={{ color: C.stone, fontFamily: "'DM Sans', sans-serif" }}
          >
            Wir sind für Sie da — persönlich, telefonisch oder per WhatsApp.
          </p>
          <Link href="/kontakt">
            <span className="btn-gold cursor-pointer">Kontakt aufnehmen</span>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
