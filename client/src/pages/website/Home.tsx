/**
 * VOGT Bestattungen – Startseite
 * Design: Editorial Luxury, Cormorant Garamond display, DM Sans body
 * Palette: Warm White (#FAF8F5) + Navy (#0D1B2A) + Gold (#DDAA2A) + Cream (#F0EBE3)
 * Layout: Asymmetric hero, stats bar, marquee testimonials, NO centered AI-slop
 * SEO: LocalBusiness + WebSite JSON-LD, LCP fetchPriority, canonical
 */
import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "wouter";
import Layout, { C } from "../../components/Layout";
// MapView removed from homepage for performance - only used on Kontakt page
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO, { localBusinessSchema, websiteSchema } from "../../components/SEO";
import { Lightbox } from "../../components/Lightbox";
import { useImgLoad } from "../../hooks/useImgLoad";
import { hasExternalMediaConsent } from "../../components/CookieBanner";
import { LazyImg } from "../../components/LazyImg";

/* -- Reveal hook ----------------------------------------------------------- */
function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.cssText = `opacity:0;transform:translateY(32px);transition:opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms,transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms`;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = "1"; el.style.transform = "translateY(0)"; obs.disconnect(); }
    }, { threshold: 0.06 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

/* -- useCountUp hook ------------------------------------------------------- */
function useCountUp(target: number, duration = 1.8, decimals = 0) {
  const ref = useRef<HTMLSpanElement>(null);
  // Start with target value so SSR/initial render shows correct number (no 0 flash)
  const [display, setDisplay] = useState(target.toFixed(decimals));
  const animated = useRef(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || animated.current) return;
      animated.current = true;
      obs.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / (duration * 1000), 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay((eased * target).toFixed(decimals));
        if (p < 1) requestAnimationFrame(tick);
      };
      // Brief delay so user sees the number before animation starts
      setTimeout(() => {
        setDisplay("0");
        requestAnimationFrame(tick);
      }, 200);
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration, decimals]);
  return { ref, display };
}

/* -- Pipeline Spine -------------------------------------------------------- */
function PipelineSpine({ steps }: { steps: { step: string; title: string; desc: string }[] }) {
  const spineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [fillPx, setFillPx] = useState(0);
  const [activeNode, setActiveNode] = useState(-1);

  useEffect(() => {
    const handleScroll = () => {
      if (!spineRef.current || nodeRefs.current.length === 0) return;
      const spineAbsTop = spineRef.current.getBoundingClientRect().top + window.scrollY;
      const lastNode = nodeRefs.current[nodeRefs.current.length - 1];
      if (!lastNode) return;
      const lastNodeCentre = lastNode.getBoundingClientRect().top + window.scrollY + lastNode.offsetHeight / 2;
      const maxFill = lastNodeCentre - spineAbsTop;
      const rawFill = (window.scrollY + window.innerHeight * 0.65) - spineAbsTop;
      const fill = Math.max(0, Math.min(rawFill, maxFill));
      setFillPx(fill);

      // Determine active node
      let active = -1;
      nodeRefs.current.forEach((node, i) => {
        if (!node) return;
        const nodeTop = node.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY + window.innerHeight * 0.65 >= nodeTop) active = i;
      });
      setActiveNode(active);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative hidden lg:block">
      {/* Spine track */}
      <div
        ref={spineRef}
        className="absolute left-1/2 top-0 bottom-0"
        style={{ width: "2px", transform: "translateX(-50%)", background: "rgba(221,170,42,0.12)", overflow: "hidden" }}
      >
        <div style={{ height: `${fillPx}px`, background: `linear-gradient(to bottom, ${C.gold}, rgba(221,170,42,0.4))`, transition: "height 0.1s linear" }} />
      </div>

      <div className="grid grid-cols-4 gap-8">
        {steps.map((s, i) => {
          const isActive = i <= activeNode;
          return (
            <div
              key={s.step}
              className="relative flex flex-col items-center text-center"
              ref={(el) => { nodeRefs.current[i] = el; }}
            >
              {/* Node dot */}
              <div
                style={{
                  width: "2.5rem",
                  height: "2.5rem",
                  borderRadius: "9999px",
                  background: isActive ? C.gold : C.warmWhite,
                  border: `2px solid ${isActive ? C.gold : "rgba(221,170,42,0.3)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.25rem",
                  zIndex: 2,
                  position: "relative",
                  boxShadow: isActive ? `0 0 0 6px rgba(221,170,42,0.12), 0 4px 16px rgba(221,170,42,0.3)` : "none",
                  transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)",
                  flexShrink: 0,
                }}
              >
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.6875rem", color: isActive ? C.navy : "rgba(13,27,42,0.6)" }}>
                  {s.step}
                </span>
              </div>

              <div
                className="luxury-card p-6 w-full"
                style={{ opacity: isActive ? 1 : 0.92, transition: "opacity 0.5s ease, transform 0.5s ease", transform: isActive ? "translateY(0)" : "translateY(4px)" }}
              >
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1875rem", color: C.navy, marginBottom: "0.625rem", lineHeight: 1.2 }}>{s.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.8125rem", color: C.stoneDark, lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -- Scroll Sticky Bar ----------------------------------------------------- */
function ScrollStickyBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const handle = () => {
      const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      setVisible(scrolled > 0.35);
    };
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div
      className="hidden md:flex"
      style={{
        position: "fixed",
        bottom: "2rem",
        left: "50%",
        transform: `translateX(-50%) translateY(${visible ? "0" : "120px"})`,
        zIndex: 999,
        transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
        pointerEvents: visible ? "auto" : "none",
        alignItems: "center",
        gap: "0.75rem",
        padding: "0.625rem 0.625rem 0.625rem 1.5rem",
        borderRadius: "9999px",
        background: "rgba(13,27,42,0.96)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(221,170,42,0.25)",
        boxShadow: "0 8px 40px rgba(13,27,42,0.35), 0 1px 0 rgba(255,255,255,0.06) inset",
      }}
    >
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem", color: "rgba(245,245,247,0.7)", whiteSpace: "nowrap" }}>
        Jetzt kostenlos beraten lassen
      </span>
      <a
        href={`tel:${COMPANY.phoneTel}`}
        className="btn-gold"
        style={{ padding: "0.625rem 1.5rem", fontSize: "0.6875rem", whiteSpace: "nowrap" }}
        aria-label="VOGT Bestattungen anrufen"
      >
        {COMPANY.phone}
      </a>
      <button
        onClick={() => setDismissed(true)}
        style={{ width: "2rem", height: "2rem", borderRadius: "9999px", background: "rgba(255,255,255,0.06)", border: "none", color: "rgba(245,245,247,0.65)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.875rem", flexShrink: 0, transition: "background 0.2s" }}
        aria-label="Schließen"
      >
        ✕
      </button>
    </div>
  );
}

/* -- Data ------------------------------------------------------------------ */
const bestattungsarten = [
  { slug: "erdbestattung",       title: "Erdbestattung",       desc: "Klassische Beisetzung auf dem Friedhof, würdevoll und persönlich gestaltet.",   img: ASSETS.bestattungErdSm,           img300: ASSETS.bestattungErd300w },
  { slug: "feuerbestattung",     title: "Feuerbestattung",     desc: "Urnenbeisetzung auf dem Friedhof, im FriedWald® oder auf See.",                  img: ASSETS.bestattungFeuerSm,         img300: ASSETS.bestattungFeuer300w },
  { slug: "baumbestattung",      title: "Baumbestattung",      desc: "Naturnahe Baumbestattung im FriedWald®, als offizieller Partner.",              img: ASSETS.bestattungBaumSm,          img300: ASSETS.bestattungBaum300w },
  { slug: "seebestattung",       title: "Seebestattung",       desc: "Ein letzter Abschied auf dem Wasser, Wir koordinieren alles.",                  img: ASSETS.bestattungSeeSm,           img300: ASSETS.bestattungSee300w },
  { slug: "anonyme-bestattung",  title: "Anonyme Bestattung",  desc: "Würdevoll und diskret, ohne namentliche Kennzeichnung.",                        img: ASSETS.bestattungAnonymSm,        img300: ASSETS.bestattungAnonym300w },
  { slug: "einaescherung",       title: "Einäscherung",        desc: "Kremation mit anschließender Urnenbeisetzung nach Ihren Wünschen.",               img: ASSETS.bestattungEinaescherungSm, img300: ASSETS.bestattungEinaescherung300w },
  { slug: "diamantbestattung",   title: "Diamantbestattung",   desc: "Aus der Asche wird ein echter Diamant, ein unvergängliches Andenken.",          img: ASSETS.bestattungDiamantSm,       img300: ASSETS.bestattungDiamant300w },
];

const reviews = [
  {
    name: "Ramona Fleischmann", initials: "RF", date: "vor 2 Monaten",
    text: "Vielen herzlichen Dank für die fürsorgliche und herzliche Unterstützung in unserer Trauerzeit. Ich kann nur empfehlen, sich an Frau Vogt und ihr Team zu wenden. Wir wurden umfassend beraten, und Frau Vogt war stets erreichbar.",
  },
  {
    name: "Salih Külahci", initials: "SK", date: "vor 2 Monaten",
    text: "Leo ist sehr einfühlsam und authentisch. Ich verlor in dieser schweren Zeit meine Söhne. Leo ist sehr verständnisvoll und professionell bei der Bestattungsplanung. Sehr empfehlenswert.",
  },
  {
    name: "Florian Stegmaier", initials: "FS", date: "vor 2 Monaten",
    text: "Leonies Ethos als Bestatterin hat mich beeindruckt. Nicht nur ein Dienst, sondern: einfühlsame Begleitung für den Verstorbenen, menschliche Unterstützung für die Hinterbliebenen und ein respektvoller Umgang mit dem Gedenken.",
  },
  {
    name: "Monika Bauer", initials: "MB", date: "vor 3 Monaten",
    text: "In einer der schwersten Stunden unseres Lebens hat uns Leonie Vogt mit unglaublicher Wärme und Professionalität begleitet. Jedes Detail wurde mit Sorgfalt und Respekt behandelt. Wir sind von Herzen dankbar.",
  },
  {
    name: "Thomas Richter", initials: "TR", date: "vor 4 Monaten",
    text: "Frau Vogt hat uns durch einen sehr schwierigen Prozess geführt, immer ruhig, immer einfühlsam, immer erreichbar. Die Bestattung war genau so, wie meine Mutter es sich gewünscht hätte.",
  },
  {
    name: "Andrea Müller", initials: "AM", date: "vor 5 Monaten",
    text: "Wir haben uns von Anfang an gut aufgehoben gefühlt. Leonie Vogt erklärt alles verständlich und nimmt sich wirklich Zeit. Keine Hektik, keine Kälte, nur echte menschliche Fürsorge.",
  },
];

const regions = [
  { label: "Kirchheim/Teck", slug: "kirchheim-teck" },
  { label: "Dettingen",      slug: "dettingen" },
  { label: "Weilheim",       slug: "weilheim-teck" },
  { label: "Bissingen",      slug: "bissingen" },
  { label: "Lenningen",      slug: "lenningen" },
  { label: "Owen / Teck",    slug: "owen" },
  { label: "Holzmaden",      slug: "holzmaden" },
  { label: "Neidlingen",     slug: "neidlingen" },
];

const processSteps = [
  { step: "01", title: "Erster Anruf",         desc: "Sie rufen uns an, rund um die Uhr, persönlich. Kein Anrufbeantworter, keine Warteschleife. Wir sind sofort für Sie da." },
  { step: "02", title: "Persönliche Beratung", desc: "Ich komme zu Ihnen oder wir sprechen in Ruhe am Telefon. Kostenlos, unverbindlich, ohne Druck." },
  { step: "03", title: "Gemeinsame Planung",   desc: "Wir gestalten den Abschied ganz nach Ihren Wünschen, von der Bestattungsart bis zu jedem Detail der Abschiednahme." },
  { step: "04", title: "Begleitung bis zum Schluss",desc: "Wir kümmern uns um alle Formalitäten und sind für Sie und Ihre Familie da, von der ersten Stunde bis zur letzten." },
];

/* -- Review Card ----------------------------------------------------------- */
function ReviewCard({ r }: { r: typeof reviews[0] }) {
  return (
    <div
      className="flex-shrink-0 luxury-card p-7 flex flex-col gap-4"
      style={{ width: "340px" }}
    >
      <div className="flex items-center gap-3">
        <div style={{ width: "2.25rem", height: "2.25rem", borderRadius: "9999px", background: C.gold, color: C.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", flexShrink: 0 }}>
          {r.initials}
        </div>
        <div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.8125rem", color: C.navy }}>{r.name}</div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", color: C.stone }}>{r.date}</div>
        </div>
        <div className="ml-auto">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
        </div>
      </div>
      <div style={{ color: C.gold, fontSize: "0.875rem", letterSpacing: "0.08em" }}>★★★★★</div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem", lineHeight: 1.7, color: C.anthracite }}>
        &ldquo;{r.text}&rdquo;
      </p>
    </div>
  );
}

/* -- Component ------------------------------------------------------------- */
function HomeConsentMap() {
  const [consented, setConsented] = useState(() => hasExternalMediaConsent());

  useEffect(() => {
    const handler = () => setConsented(hasExternalMediaConsent());
    window.addEventListener("cookieConsentChanged", handler);
    return () => window.removeEventListener("cookieConsentChanged", handler);
  }, []);

  if (consented) {
    return (
      <iframe
        title="VOGT Bestattungen auf Google Maps"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2987.5209481702436!2d9.447776876806776!3d48.624008971301436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e36398368b9a0f1%3A0xc2257cefbf4ef7a7!2sVogt%20Bestattungen%20%E2%80%93%20Ihre%20Bestatterin%20mit%20Herz!5e1!3m2!1sen!2sau!4v1778460762966!5m2!1sen!2sau"
        width="100%"
        height="420"
        style={{ border: 0, display: "block" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div
      style={{
        height: "420px",
        background: C.cream,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={C.stoneDark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.875rem", color: C.stoneDark, maxWidth: "24rem" }}>
        Karte nur nach Einwilligung sichtbar. Bitte Cookie-Einstellungen öffnen und externe Medien erlauben.
      </p>
      <button
        onClick={() => { localStorage.removeItem("vogt_cookie_consent"); window.location.reload(); }}
        style={{
          padding: "0.625rem 1.5rem",
          border: `1px solid ${C.navy}`,
          borderRadius: "0.5rem",
          background: "rgba(221,170,42,0.12)",
          color: C.navy,
          fontSize: "0.8125rem",
          cursor: "pointer",
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 500,
        }}
      >
        Cookie-Einstellungen öffnen
      </button>
    </div>
  );
}

export default function Home() {
  /* CountUp hooks for stats */
  const count15 = useCountUp(15, 1.6);
  const count9  = useCountUp(9, 1.4);

  /* Lightbox + Slideshow state for Einblicke gallery */
  const [einblickeLb, setEinblickeLb] = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const einblickeImages = [
    { src: ASSETS.lebensabschied11,      alt: "Lebensabschiedsfeier zu Hause, persönlicher Abschied im vertrauten Umfeld" },
    { src: ASSETS.abschiedKrematorium24, alt: "Abschied am Krematorium, stille Zeremonie mit Blumenschmuck" },
    { src: ASSETS.vogtOffice,            alt: "VOGT Bestattungen, Büro und Beratungsraum in Dettingen unter Teck" },
    { src: ASSETS.friedhofBegegnung,     alt: "Friedhof als Ort der Begegnung und Stille" },
    { src: ASSETS.abschiedKrematorium1,  alt: "Persönlicher Abschied am Krematorium, Blumen und Kerzen" },
    { src: ASSETS.erinnerungsglas,       alt: "Erinnerungsglas, individuelles Gedenkstück von VOGT Bestattungen" },
    { src: ASSETS.pilzUrne,              alt: "Pilzurne, nachhaltige Bestattung in der Natur" },
    { src: ASSETS.urnenKreativ,          alt: "Kreative Urnen, individuelle Bestattungsmöglichkeiten" },
    { src: ASSETS.dsc03883,              alt: "Trauerfeier, persönliche Gestaltung" },
    { src: ASSETS.dsc03902,              alt: "Abschied, Blumenschmuck und Kerzen" },
    { src: ASSETS.dsc04303,              alt: "Trauerfeier, stille Momente" },
    { src: ASSETS.dsc04308,              alt: "Abschiedsfeier, Würde und Wärme" },
    { src: ASSETS.dsc04314,              alt: "Trauerbegleitung, Leonie Vogt" },
    { src: ASSETS.dsc04367,              alt: "Bestattung, naturverbunden und würdevoll" },
    { src: ASSETS.dsc07361,              alt: "Abschied, persönliche Handschrift" },
    { src: ASSETS.arbeit,                alt: "Leonie Vogt bei der Arbeit, Vorbereitung einer Trauerfeier" },
    { src: ASSETS.abschiedsrituale,      alt: "Persönliche Abschiedsrituale an der Trauerfeier" },
    { src: ASSETS.lebensabschied28,      alt: "Lebensabschied, würdevoller Abschied" },
    { src: ASSETS.erinnerungen,          alt: "Erinnerungen, Gedenkstücke und Andenken" },
  ];
  const SLIDES_PER_VIEW = 3; // number of images visible at once, 3 cols, ~7 pages for 19 images
  const maxSlide = Math.max(0, einblickeImages.length - SLIDES_PER_VIEW);
  const prevSlide = () => setSlideIndex(i => Math.max(0, i - 1));
  const nextSlide = () => setSlideIndex(i => Math.min(maxSlide, i + 1));
  const visibleImages = einblickeImages.slice(slideIndex, slideIndex + SLIDES_PER_VIEW);

  /* Lightbox state for Oase gallery */
  const [oaseLb, setOaseLb] = useState<number | null>(null);
  const oaseImages = [
    { src: ASSETS.oaseBergwiese, alt: "Bergwiese Schweizer Alpen, Oase der Ewigkeit" },
    { src: ASSETS.oaseFrauAlpen, alt: "Frau in den Alpen, Oase der Ewigkeit" },
    { src: ASSETS.oaseSeeAlpen, alt: "Alpensee, Oase der Ewigkeit" },
    { src: ASSETS.oaseBegraebniswald, alt: "Begräbniswald, Oase der Ewigkeit" },
    { src: ASSETS.oaseAscheWind, alt: "Asche im Wind, Oase der Ewigkeit" },
  ];

  return (
    <Layout>
      <SEO
        title="Bestatter Kirchheim Teck & Dettingen | VOGT Bestattungen"
        description="Bestattungsunternehmen in Dettingen & Kirchheim/Teck. Leonie Vogt, persönlich, würdevoll, 24/7 erreichbar. Kostenlose Erstberatung."
        keywords="Bestatter Kirchheim Teck, Bestattungsunternehmen Dettingen, Bestatterin Leonie Vogt, Trauerbegleitung Kinder, Bestattungsvorsorge, Baumbestattung"
        canonical="/"
        jsonLd={[localBusinessSchema, websiteSchema]}
      />

      {/* ═══════════════════════════════════════════════════════════════════
          HERO, Asymmetric split: copy left, portrait right
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        style={{ background: C.navy, minHeight: "94vh" }}
        aria-label="Hero"
      >
        {/* Subtle texture - real img for LCP discoverability */}
          <img
            src={ASSETS.imgFoggyForest}
            srcSet={`${ASSETS.imgFoggyForest800w} 800w, ${ASSETS.imgFoggyForest1440w} 1440w, ${ASSETS.imgFoggyForest} 2048w`}
            sizes="100vw"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            width={1920}
            height={1080}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ opacity: 0.14, pointerEvents: "none" }}
          />
        {/* Left gradient keeps text readable */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(100deg, rgba(13,27,42,0.97) 42%, rgba(13,27,42,0.55) 68%, rgba(13,27,42,0.15) 100%)" }}
          aria-hidden="true"
        />

        {/* Portrait right column */}
        <div
          className="absolute right-0 top-0 bottom-0 hidden md:block"
          style={{ width: "50%", overflow: "hidden" }}
          aria-hidden="true"
        >
          <img
            src={ASSETS.leonieHQ}
            srcSet={`${ASSETS.leonieHQ400w} 400w, ${ASSETS.leonieHQ700w} 700w, ${ASSETS.leonieHQ} 944w`}
            alt="Leonie Vogt, Bestatterin mit Herz, VOGT Bestattungen Dettingen unter Teck"
            className="h-full w-full object-cover object-top"
            fetchPriority="high"
            width={960}
            height={1200}
            sizes="(max-width: 768px) 0px, (max-width: 1280px) 50vw, 700px"
            style={{ WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 28%)", maskImage: "linear-gradient(to right, transparent 0%, black 28%)" }}
          />
        </div>

        {/* Copy */}
        <div className="relative z-10 flex flex-col justify-center min-h-[85vh] sm:min-h-[94vh] px-6 md:px-16 lg:px-24 max-w-2xl py-8 md:py-16 sm:py-28">
          {/* Urgency chip */}
          <div className="mb-6 animate-hero">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.375rem 1rem", borderRadius: "9999px", background: "rgba(221,170,42,0.12)", border: "1px solid rgba(221,170,42,0.35)", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(221,170,42,0.9)" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "9999px", background: C.gold, animation: "pulse 2s ease-in-out infinite", flexShrink: 0 }} />
              Kostenlose Erstberatung, 24/7 erreichbar
            </span>
          </div>

          {/* Overline */}
          <div className="flex items-center gap-3 mb-8 animate-hero-delay-1">
            <div style={{ width: "2.5rem", height: "1px", background: C.gold }} />
            <span className="section-label" style={{ color: "rgba(221,170,42,0.8)" }}>Bestattungsunternehmen · Dettingen unter Teck & Umgebung</span>
          </div>

          {/* Display heading */}
          <h1
            className="animate-hero-delay-1"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: "clamp(3.4rem, 7.5vw, 6rem)",
              letterSpacing: "-0.04em",
              lineHeight: 1.02,
              color: "#F5F5F7",
              marginBottom: "1.75rem",
            }}
          >
            Ihre Bestatterin<br />
            <em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>mit Herz.</em>
          </h1>

          {/* Body */}
          <p className="animate-hero-delay-2" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "1.0625rem", lineHeight: 1.7, color: "rgba(245,245,247,0.65)", maxWidth: "32rem", marginBottom: "2.5rem" }}>
„Bestatter in der Nähe“ sind nicht zwangsläufig Bestatter, die Ihnen auch nahe sind. Lernen Sie uns kennen! Wir sind nicht ortsgebunden und kommen auch zu Ihnen.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 animate-hero-delay-2">
            <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold" aria-label="Jetzt kostenlos beraten lassen">
              Jetzt kostenlos beraten lassen
            </a>
            <Link href="/im-trauerfall">
              <span className="btn-ghost-light cursor-pointer">Im Trauerfall</span>
            </Link>
          </div>
          <div className="animate-hero-delay-3" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(245,245,247,0.65)", marginTop: "0.75rem" }}>
            {COMPANY.phone} · Kostenlos · Persönlich
          </div>

          {/* Trust pills */}
          <div className="flex flex-wrap gap-2 mt-10 animate-hero-delay-3">
            {COMPANY.certifications.map(c => (
              <span key={c} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.375rem 0.875rem", borderRadius: "9999px", background: "rgba(221,170,42,0.1)", border: "1px solid rgba(221,170,42,0.25)", color: "rgba(221,170,42,0.85)" }}>
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll line */}
        <div className="absolute bottom-10 left-16 hidden md:flex flex-col items-center gap-2 z-10" aria-hidden="true">
          <div style={{ width: "1px", height: "3.5rem", background: `linear-gradient(to bottom, ${C.gold}, transparent)`, animation: "pulse 2s ease-in-out infinite" }} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          DIAGONAL DIVIDER, Hero → Trust Badge
      ═══════════════════════════════════════════════════════════════════ */}
      <div style={{ background: C.cream, marginTop: "-2px" }} aria-hidden="true">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", width: "100%" }}>
          <path d="M0 0L1440 0L1440 48L0 0Z" fill="#0D1B2A"/>
        </svg>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          TRUST BADGE STRIP, 4 quick trust signals below hero
      ═══════════════════════════════════════════════════════════════════ */}
      <section style={{ background: C.cream, borderBottom: `1px solid rgba(221,170,42,0.12)` }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-5 flex flex-wrap justify-center md:justify-between gap-4">
          {[
            { label: "24/7 Erreichbar",        sub: "Kein Anrufbeantworter" },
            { label: "15+ Jahre Erfahrung",    sub: "Überregional tätig" },
            { label: "Kostenlose Beratung",    sub: "Unverbindlich & diskret" },
            { label: "Vertrauensvoll & persönlich",   sub: "Kein Konzern" },
          ].map(b => (
            <div key={b.label} className="flex items-center gap-3">
              <div style={{ width: "8px", height: "8px", borderRadius: "9999px", background: C.gold, flexShrink: 0 }} />
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.8125rem", color: C.navy, lineHeight: 1.2 }}>{b.label}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.6875rem", color: "rgba(13,27,42,0.72)" }}>{b.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          PARTNER LOGOS, VuB + FriedWald + Bestattungstreuhand
      ═══════════════════════════════════════════════════════════════════ */}
      <section style={{ background: C.warmWhite, borderBottom: `1px solid rgba(221,170,42,0.10)` }}>
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-6">
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(13,27,42,0.45)", textAlign: "center", marginBottom: "1.25rem" }}>Mitgliedschaften &amp; Partnerschaften</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {/* VuB */}
            <a href="https://www.vub-bestatter.de" target="_blank" rel="noopener noreferrer" aria-label="VuB – Verband unabhängiger Bestatter">
              <img
                src="/manus-storage/logo-vub_a81179d4.png"
                alt="VuB – Verband unabhängiger Bestatter"
                style={{ height: "44px", width: "auto", objectFit: "contain", opacity: 0.85, filter: "none" }}
                loading="lazy"
              />
            </a>
            {/* FriedWald */}
            <a href="https://www.friedwald.de" target="_blank" rel="noopener noreferrer" aria-label="FriedWald® – offizieller Partner">
              <img
                src="/manus-storage/logo-friedwald_87953400.png"
                alt="FriedWald® – offizieller Partner"
                style={{ height: "44px", width: "auto", objectFit: "contain", opacity: 0.85 }}
                loading="lazy"
              />
            </a>
            {/* Bestattungstreuhand */}
            <a href="https://www.bestattungstreuhand.de" target="_blank" rel="noopener noreferrer" aria-label="Bestattungstreuhand – Vorsorgekapital sicher und geschützt">
              <img
                src="/manus-storage/logo-bestattungstreuhand_8325c039.png"
                alt="Bestattungstreuhand"
                style={{ height: "52px", width: "auto", objectFit: "contain", opacity: 0.85 }}
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </section>
      {/* ═══════════════════════════════════════════════════════════════════
          STATS BAR, 4 animated numbers on dark strip
      ═══════════════════════════════════════════════════════════════════ */}
      <section style={{ background: "#0A1520", borderTop: `1px solid rgba(221,170,42,0.15)`, borderBottom: `1px solid rgba(221,170,42,0.15)` }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-px" style={{ borderLeft: "1px solid rgba(221,170,42,0.08)" }}>
          {/* 24/7 static */}
          <div className="px-4 md:px-8 py-6 text-center" style={{ borderRight: "1px solid rgba(221,170,42,0.08)" }}>
            <div className="stat-number">24/7</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(245,245,247,0.78)", marginTop: "0.5rem" }}>Erreichbarkeit</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(245,245,247,0.78)", marginTop: "0.25rem" }}>Persönlich, kein Anrufbeantworter</div>
          </div>
          {/* 15+ animated */}
          <div className="px-4 md:px-8 py-6 text-center" style={{ borderRight: "1px solid rgba(221,170,42,0.08)" }}>
            <div className="stat-number"><span ref={count15.ref}>{count15.display}</span>+</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(245,245,247,0.78)", marginTop: "0.5rem" }}>Jahre Erfahrung</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(245,245,247,0.78)", marginTop: "0.25rem" }}>Überregional tätig</div>
          </div>
          {/* 100% static */}
          <div className="px-4 md:px-8 py-6 text-center" style={{ borderRight: "1px solid rgba(221,170,42,0.08)" }}>
            <div className="stat-number">100%</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(245,245,247,0.78)", marginTop: "0.5rem" }}>Unabhängig</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(245,245,247,0.78)", marginTop: "0.25rem" }}>Kein Konzern, echte Fürsorge</div>
          </div>
          {/* 8 animated */}
          <div className="px-4 md:px-8 py-6 text-center" style={{ borderRight: "1px solid rgba(221,170,42,0.08)" }}>
            <div className="stat-number"><span ref={count9.ref}>{count9.display}</span></div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(245,245,247,0.78)", marginTop: "0.5rem" }}>Bestattungsarten</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(245,245,247,0.78)", marginTop: "0.25rem" }}>weitere auf Anfrage</div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          BESTATTUNGSARTEN, Editorial grid, no emojis
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-12 md:py-24 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">
          {/* Section header left-aligned, not centered */}
          <div ref={useReveal()} className="mb-14 max-w-xl">
            <p className="section-label mb-3">Unsere Leistungen</p>
            <h2 className="display-heading" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)" }}>
              Jeder Abschied ist<br /><em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>einzigartig.</em>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {bestattungsarten.map((art, i) => {
              const ref = useReveal(i * 60);
              return (
                <Link key={art.slug} href={`/bestattungsarten/${art.slug}`}>
                  <div ref={ref} className="luxury-card cursor-pointer group h-full flex flex-col overflow-hidden">
                    {/* Hero image with gold gradient overlay */}
                    {art.img && (
                      <div style={{ height: "160px", overflow: "hidden", position: "relative" }}>
                        <LazyImg
                          src={art.img}
                          srcSet={art.img300 ? `${art.img300} 300w, ${art.img} 600w` : undefined}
                          sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 274px"
                          alt={art.title}
                          width={600}
                          height={400}
                          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)", display: "block" }}
                          className="group-hover:scale-105"
                        />
                        {/* Gold gradient overlay on hover */}
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            background: "linear-gradient(to top, rgba(221,170,42,0.18) 0%, transparent 60%)",
                            opacity: 0,
                            transition: "opacity 0.4s ease",
                          }}
                          className="group-hover:opacity-100"
                        />
                      </div>
                    )}
                    <div className="p-6 flex flex-col flex-1">
                      {/* Ordinal number as design element */}
                      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "1.5rem", lineHeight: 1, color: "rgba(221,170,42,0.25)", marginBottom: "0.625rem" }}>
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1875rem", color: C.navy, marginBottom: "0.625rem", lineHeight: 1.2 }}>
                        {art.title}
                      </h3>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem", color: C.stone, lineHeight: 1.65, flex: 1 }}>{art.desc}</p>
                      <div style={{ marginTop: "1.25rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.625rem", letterSpacing: "0.14em", textTransform: "uppercase", color: C.gold, transition: "letter-spacing 0.3s ease" }} className="group-hover:tracking-widest">
                        Mehr erfahren &#8594;
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
            {/* Overview card 4-image collage */}
            <Link href="/bestattungsarten">
              <div
                className="cursor-pointer flex flex-col justify-between h-full group overflow-hidden"
                style={{ background: C.navy, border: `1px solid rgba(221,170,42,0.3)`, borderRadius: "1.25rem", minHeight: "180px", transition: "border-color 0.3s, box-shadow 0.3s, transform 0.4s cubic-bezier(0.16,1,0.3,1)", boxShadow: "0 2px 16px rgba(13,27,42,0.2)", position: "relative" }}
              >
                {/* 2×2 image grid */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", height: "100%", minHeight: "180px", borderRadius: "1.25rem", overflow: "hidden" }}>
                  {[
                    { src: ASSETS.bestattungErdSm,     src300: ASSETS.bestattungErd300w },
                    { src: ASSETS.bestattungBaumSm,    src300: ASSETS.bestattungBaum300w },
                    { src: ASSETS.bestattungSeeSm,     src300: ASSETS.bestattungSee300w },
                    { src: ASSETS.bestattungDiamantSm, src300: ASSETS.bestattungDiamant300w },
                  ].map(({ src, src300 }, i) => (
                    <div key={i} style={{ overflow: "hidden", position: "relative" }}>
                      <img
                        src={src300}
                        srcSet={`${src300} 150w, ${src} 600w`}
                        sizes="(max-width: 640px) 50vw, 150px"
                        alt="" aria-hidden="true" loading="lazy"
                        style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)", display: "block" }}
                        className="group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
                {/* Overlay */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,27,42,0.88) 0%, rgba(13,27,42,0.3) 55%, transparent 100%)", borderRadius: "1.25rem", pointerEvents: "none" }} />
                {/* Text overlay */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.25rem 1.5rem" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "1.5rem", lineHeight: 1, color: "rgba(221,170,42,0.45)", marginBottom: "0.25rem" }}>09</div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1875rem", color: "#F5F5F7", marginBottom: "0.375rem" }}>
                    Alle Bestattungsarten
                  </h3>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.625rem", letterSpacing: "0.14em", textTransform: "uppercase", color: C.gold }}>
                    Übersicht &#8594;
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          DIAGONAL DIVIDER, Cards → Process
      ═══════════════════════════════════════════════════════════════════ */}
      <div style={{ background: C.cream, marginTop: "-2px" }} aria-hidden="true">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", width: "100%" }}>
          <path d="M0 48L1440 0L1440 48L0 48Z" fill={C.warmWhite}/>
        </svg>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          WIE ES FUNKTIONIERT, Pipeline Spine (desktop) + cards (mobile)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-12 md:py-24 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useReveal()} className="mb-16 max-w-xl">
            <p className="section-label mb-3">Unser Prozess</p>
            <h2 className="display-heading" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)" }}>
              So begleiten wir Sie ,<br /><em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>Schritt für Schritt.</em>
            </h2>
          </div>

          {/* Desktop: Pipeline Spine */}
          <PipelineSpine steps={processSteps} />

          {/* Mobile: simple stacked cards */}
          <div className="lg:hidden flex flex-col gap-6">
            {processSteps.map((s, i) => {
              const ref = useReveal(i * 80);
              return (
                <div key={s.step} ref={ref} className="flex gap-5 items-start">
                  <div style={{ width: "2.5rem", height: "2.5rem", borderRadius: "9999px", background: C.gold, color: C.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", flexShrink: 0, boxShadow: "0 4px 16px rgba(221,170,42,0.3)" }}>
                    {s.step}
                  </div>
                  <div className="luxury-card p-6 flex-1">
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1875rem", color: C.navy, marginBottom: "0.5rem" }}>{s.title}</h3>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.8125rem", color: C.stoneDark, lineHeight: 1.7 }}>{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div ref={useReveal(200)} className="mt-14 text-center">
            <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold" aria-label="Jetzt kostenlos beraten lassen">
              Jetzt kostenlos beraten lassen
            </a>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: C.stone, marginTop: "0.75rem" }}>
              {COMPANY.phone} · Kostenlos · Persönlich
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          LEONIE, Asymmetric: image right, editorial copy left
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-12 md:py-24 px-6 md:px-10 overflow-hidden" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_420px] gap-16 items-center">
          <div ref={useReveal()}>
            <p className="section-label mb-4">Leonie Vogt, Inhaberin</p>
            <h2 className="display-heading mb-6" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)" }}>
              Bestatterin aus<br /><em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>Berufung & Überzeugung</em>
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", lineHeight: 1.75, color: C.anthracite, marginBottom: "1rem" }}>
              Ich bin Bestatterin, weil ich glaube, dass ein Abschied so sein sollte, wie der Mensch war, der gegangen ist. Ich komme aus Dettingen unter Teck, kenne die Region und nehme mir Zeit für Sie, nicht fünf Minuten, sondern so lange wie Sie brauchen.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", lineHeight: 1.75, color: C.stone, marginBottom: "2.5rem" }}>
"Bestatter in der Nähe" sind nicht zwangsläufig Bestatter, die Ihnen auch nahe sind. Ich bin nicht ortsgebunden und komme auch zu Ihnen, weit über die Region hinaus.
            </p>

            {/* Certifications as horizontal rule items */}
            <div className="flex flex-col gap-3 mb-8" style={{ borderLeft: `2px solid rgba(221,170,42,0.3)`, paddingLeft: "1.25rem" }}>
              {COMPANY.certifications.map(cert => (
                <div key={cert} style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem", color: C.anthracite }}>
                  {cert}
                </div>
              ))}
            </div>

            <Link href="/ueber-uns">
              <span className="btn-ghost-dark cursor-pointer">Mehr über uns</span>
            </Link>
          </div>

          <div ref={useReveal(150)}>
            <LazyImg
              src={ASSETS.imgLeoniePortrait}
              srcSet={`${ASSETS.imgLeoniePortrait400w} 400w, ${ASSETS.imgLeoniePortrait640w} 640w, ${ASSETS.imgLeoniePortrait} 2048w`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
              alt="Leonie Vogt, Inhaberin VOGT Bestattungen, Dettingen unter Teck"
              className="w-full object-cover object-top"
              style={{ borderRadius: "1.5rem", maxHeight: "560px", boxShadow: "0 24px 64px rgba(13,27,42,0.16)" }}
              width={600}
              height={560}
              eager
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          TRUST, Dark section, no emojis, editorial grid
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-12 md:py-24 px-6 md:px-10" style={{ background: C.navy }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useReveal()} className="mb-14 max-w-xl">
            <p className="section-label mb-3" style={{ color: "rgba(221,170,42,0.7)" }}>Warum Vogt Bestattungen, Ihre Bestatterin mit Herz</p>
            <h2 className="display-heading" style={{ color: "#F5F5F7", fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)" }}>
              Persönlich.<br /><em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>Nicht anonym.</em>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ border: "1px solid rgba(221,170,42,0.08)", borderRadius: "1rem", overflow: "hidden" }}>
            {[
              { label: "24/7 erreichbar",             desc: "Kein Anrufbeantworter, immer persönlich, immer für Sie da." },
              { label: "Bestatterin mit Herz",         desc: "Leonie Vogt begleitet Sie persönlich, nicht anonym, nicht als Konzern." },
              { label: "FriedWald®-Partner",           desc: "Naturnahe Bestattungen im Wald, offiziell zertifiziert." },
              { label: "Ruheforst-Partner",             desc: "Naturnahe Waldbestattungen im Ruheforst, offiziell zertifiziert." },
              { label: "Oase der Ewigkeit",             desc: "Einzigartiger Bestattungsort in den Schweizer Alpen." },
              { label: "VuB-Mitglied",                 desc: "Verband unabhängiger Bestatter, für Qualität und Transparenz." },
              { label: "Bestattungstreuhand",          desc: "Ihr Vorsorgekapital ist sicher und gesetzlich geschützt." },
              { label: "Trauerbegleitung für Kinder",  desc: "Ich begleite auch Kinder in der Trauer, mit Erfahrung und auf Augenhöhe." },
            ].map((t, i) => {
              const ref = useReveal(i * 60);
              return (
                <div key={t.label} ref={ref} className="p-8 group" style={{ background: "rgba(255,255,255,0.03)", borderRight: "1px solid rgba(221,170,42,0.07)", borderBottom: "1px solid rgba(221,170,42,0.07)", transition: "background 0.3s ease" }}>
                  <div style={{ width: "1.5rem", height: "1px", background: C.gold, marginBottom: "1.25rem", transition: "width 0.4s cubic-bezier(0.16,1,0.3,1)" }} className="group-hover:w-12" />
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1875rem", color: "#F5F5F7", marginBottom: "0.625rem" }}>{t.label}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem", color: "rgba(245,245,247,0.45)", lineHeight: 1.65 }}>{t.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          KUNDENSTIMMEN, Premium editorial testimonials
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-12 md:py-24 overflow-hidden" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">

          {/* -- Section header -- */}
          <div ref={useReveal()} className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <p className="section-label mb-3">Kundenstimmen</p>
              <h2 className="display-heading" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)" }}>
                Was Familien<br /><em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>wirklich sagen.</em>
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", lineHeight: 1.8, color: C.stone, marginTop: "1rem", maxWidth: "38ch" }}>
                Was Familien über uns sagen, die wir begleiten durften.
              </p>
            </div>
            {/* Google Rating Badge */}
            <a
              href="https://maps.app.goo.gl/dukyEBnEEe54GWbi9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 flex flex-col items-center gap-2 luxury-card px-8 py-6 cursor-pointer hover:shadow-lg transition-shadow"
              style={{ textDecoration: "none", minWidth: "160px" }}
              aria-label="VOGT Bestattungen auf Google bewerten"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", lineHeight: 1, color: C.gold, letterSpacing: "-0.04em" }}>5,0</div>
              <div style={{ color: C.gold, fontSize: "0.9rem", letterSpacing: "0.1em" }}>★★★★★</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.6875rem", color: C.stone, textAlign: "center", letterSpacing: "0.05em", textTransform: "uppercase" }}>24 Google-Bewertungen</div>
            </a>
          </div>

          {/* -- Featured quote hero testimonial -- */}
          <div
            className="relative rounded-2xl mb-10 px-8 md:px-14 py-12"
            style={{ background: C.navy, overflow: "hidden" }}
          >
            {/* Decorative quotation mark */}
            <div
              aria-hidden="true"
              style={{ position: "absolute", top: "-0.5rem", left: "2rem", fontFamily: "'Cormorant Garamond', serif", fontSize: "12rem", lineHeight: 1, color: C.gold, opacity: 0.08, pointerEvents: "none", userSelect: "none" }}
            >
              &ldquo;
            </div>
            <div className="relative z-10 flex flex-col md:flex-row gap-8 md:gap-14 items-start">
              <div className="flex-1">
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.25rem, 2.5vw, 1.625rem)", lineHeight: 1.6, color: "#f5f0e8", fontStyle: "italic" }}>
                  &ldquo;In einer der schwersten Stunden unseres Lebens hat uns Leonie Vogt mit unglaublicher Wärme und Professionalität begleitet. Jedes Detail wurde mit Sorgfalt und Respekt behandelt. Wir sind von Herzen dankbar.&rdquo;
                </p>
                <div className="flex items-center gap-4 mt-6">
                  <div style={{ width: "2.75rem", height: "2.75rem", borderRadius: "9999px", background: C.gold, color: C.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.8125rem", flexShrink: 0 }}>MB</div>
                  <div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.875rem", color: "#f5f0e8" }}>Monika Bauer</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: C.gold }}>vor 3 Monaten · Google-Bewertung</div>
                  </div>
                  <div style={{ color: C.gold, fontSize: "0.875rem", letterSpacing: "0.1em", marginLeft: "auto" }}>★★★★★</div>
                </div>
              </div>
              {/* Trust metrics column hidden on mobile to avoid clutter */}
              <div className="hidden md:flex flex-shrink-0 flex-col gap-5 md:border-l md:pl-10" style={{ borderColor: "rgba(221,170,42,0.2)" }}>
                {[
                  { value: "5,0", label: "Durchschnitt" },
                  { value: "24", label: "Bewertungen" },
                  { value: "100%", label: "Empfehlen uns" },
                ].map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "2rem", lineHeight: 1, color: C.gold }}>{value}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", color: "rgba(250,248,245,0.5)", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: "2px" }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* -- 3-column card grid -- */}
          <div ref={useReveal(120)} className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {[reviews[0], reviews[1], reviews[2], reviews[4], reviews[3], reviews[5]].map((r, i) => (
              <div
                key={i}
                className="luxury-card p-7 flex flex-col gap-4 group hover:shadow-xl transition-shadow duration-300"
              >
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div style={{ width: "2.25rem", height: "2.25rem", borderRadius: "9999px", background: C.gold, color: C.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.75rem", flexShrink: 0 }}>
                    {r.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.8125rem", color: C.navy }}>{r.name}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", color: C.stone }}>{r.date}</div>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                </div>
                {/* Stars */}
                <div style={{ color: C.gold, fontSize: "0.8125rem", letterSpacing: "0.08em" }}>★★★★★</div>
                {/* Quote */}
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem", lineHeight: 1.75, color: C.anthracite, flexGrow: 1 }}>
                  &ldquo;{r.text}&rdquo;
                </p>
              </div>
            ))}
          </div>

          {/* -- CTA -- */}
          <div ref={useReveal(160)} className="text-center">
            <a
              href="https://maps.app.goo.gl/dukyEBnEEe54GWbi9"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-dark"
            >
              Alle 24 Bewertungen auf Google lesen
            </a>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          REGION STRIP, Minimal pill tags
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-8 md:py-16 px-6 md:px-10" style={{ background: C.cream, borderTop: `1px solid rgba(221,170,42,0.1)` }}>
        <div className="max-w-4xl mx-auto">
          <div ref={useReveal()} className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-shrink-0">
              <p className="section-label mb-1">Unsere Region</p>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.375rem", color: C.navy, marginBottom: "0.5rem" }}>
                Ihr Bestatter, überregional für Sie da
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.8125rem", color: C.stone, maxWidth: "22rem", lineHeight: 1.6 }}>
                Ich bin nicht an einen Ort gebunden. Ich komme zu Ihnen, egal wo Sie sind, auch weit über die Teck-Region hinaus.
              </p>
            </div>
            <div style={{ width: "1px", height: "3rem", background: "rgba(221,170,42,0.3)", flexShrink: 0 }} className="hidden md:block" />
            <div className="flex flex-wrap gap-2">
              {regions.map(r => (
                <Link key={r.slug} href={`/bestatter/${r.slug}`}>
                  <span
                    className="cursor-pointer transition-all hover:-translate-y-0.5"
                    style={{ display: "inline-block", padding: "0.375rem 1rem", borderRadius: "9999px", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.8125rem", color: C.navy, background: "rgba(255,255,255,0.7)", border: "1px solid rgba(221,170,42,0.2)", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}
                  >
                    {r.label}
                  </span>
                </Link>
              ))}
              <span
                style={{ display: "inline-block", padding: "0.375rem 1rem", borderRadius: "9999px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.8125rem", color: C.gold, background: "rgba(221,170,42,0.1)", border: "1px solid rgba(221,170,42,0.4)", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}
              >
                + überregional tätig
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          STANDORT, Google Maps
      ═══════════════════════════════════════════════════════════════════ */}
      <section style={{ background: C.warmWhite }} aria-label="Unser Standort">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-10">
            {/* Left: address info */}
            <div ref={useReveal()}>
              <p className="section-label mb-3">Unser Standort</p>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 400,
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  color: C.navy,
                  marginBottom: "1.25rem",
                }}
              >
                Wir sind in<br />
                <em style={{ fontStyle: "italic", color: C.gold }}>Dettingen unter Teck</em>
              </h2>
              <address
                style={{
                  fontStyle: "normal",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 300,
                  fontSize: "1rem",
                  color: C.stone,
                  lineHeight: 1.8,
                  marginBottom: "1.5rem",
                }}
              >
                <strong style={{ color: C.anthracite, fontWeight: 600 }}>VOGT Bestattungen</strong><br />
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: 400, fontSize: "0.9375rem", color: C.gold }}>Ihre Bestatterin mit Herz</span><br />
                Kelterstraße 69<br />
                73265 Dettingen unter Teck
              </address>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <a
                  href={`tel:${COMPANY.phoneTel}`}
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "1rem", color: C.navy, textDecoration: "none" }}
                  aria-label={`VOGT Bestattungen anrufen: ${COMPANY.phone}`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  {COMPANY.phone}
                </a>
                <a
                  href="https://maps.app.goo.gl/dukyEBnEEe54GWbi9"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.875rem", color: C.gold, textDecoration: "none", marginTop: "0.25rem" }}
                  aria-label="Route zu VOGT Bestattungen in Google Maps öffnen"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  Route in Google Maps öffnen
                </a>
              </div>
            </div>
            {/* Right: opening hours */}
            <div ref={useReveal(100)}>
              <div style={{ padding: "2rem", borderRadius: "0.75rem", background: C.cream, border: `1px solid rgba(221,170,42,0.15)` }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: C.gold, marginBottom: "1.25rem" }}>
                  Öffnungszeiten
                </p>
                {/* 24/7 highlight */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.875rem", borderRadius: "0.5rem", background: "rgba(221,170,42,0.08)", border: "1px solid rgba(221,170,42,0.2)", marginBottom: "1.25rem" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: "1.75rem", color: C.gold, lineHeight: 1 }}>24/7</span>
                  <div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.8125rem", color: C.navy, margin: 0 }}>Telefonisch erreichbar</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: C.stone, margin: 0 }}>Kein Anrufbeantworter</p>
                  </div>
                </div>
                {[
                  { day: "Telefonisch",           time: "24/7 erreichbar" },
                  { day: "Termine",              time: "nach Absprache" },
                ].map(({ day, time }) => (
                  <div key={day} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.625rem 0", borderBottom: `1px solid rgba(221,170,42,0.1)`, fontFamily: "'DM Sans', sans-serif" }}>
                    <span style={{ fontWeight: 400, fontSize: "0.875rem", color: C.anthracite }}>{day}</span>
                    <span style={{ fontWeight: 300, fontSize: "0.875rem", color: C.stone }}>{time}</span>
                  </div>
                ))}
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: C.stone, marginTop: "1rem", lineHeight: 1.6 }}>
                  Auch überregional tätig, Wir kommen zu Ihnen, wo immer Sie uns brauchen.
                </p>
              </div>
            </div>
          </div>

          {/* Map - only loaded after external media consent (DSGVO) */}
          <div style={{ borderRadius: "0.75rem", overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.1)", border: `1px solid rgba(221,170,42,0.15)` }}>
            <HomeConsentMap />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          EINBLICKE, Real photo gallery
      ═══════════════════════════════════════════════════════════════════ */}
      <section style={{ background: C.cream }} aria-label="Einblicke in unsere Arbeit">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-20">
          <div ref={useReveal()} className="text-center mb-14">
            <p className="section-label mb-3">Einblicke</p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: C.navy,
              }}
            >
              Würdevolle Abschiede 
              <br /><em style={{ fontStyle: "italic", color: C.gold }}>mit Herz gestaltet</em>
            </h2>
          </div>

          {/* -- Slideshow with navigation -- */}
          <div ref={useReveal(0)}>
            {/* Main slideshow grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              {visibleImages.map(({ src, alt }, i) => (
                <div
                  key={slideIndex + i}
                  className="rounded-xl overflow-hidden cursor-zoom-in"
                  style={{ height: "260px" }}
                  onClick={() => setEinblickeLb(slideIndex + i)}
                  title="Vergrößern"
                >
                  <LazyImg
                    src={src}
                    alt={alt}
                    className="w-full h-full object-cover block transition-transform duration-500 hover:scale-105"
                    width={800}
                    height={600}
                  />
                </div>
              ))}
            </div>

            {/* Navigation row */}
            <div className="flex items-center justify-between mt-4">
              {/* Prev / Next arrows */}
              <button
                onClick={prevSlide}
                disabled={slideIndex === 0}
                aria-label="Vorherige Bilder"
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  width: "2.5rem", height: "2.5rem", borderRadius: "50%",
                  border: `1px solid rgba(221,170,42,${slideIndex === 0 ? "0.15" : "0.4"})`,
                  background: "transparent", cursor: slideIndex === 0 ? "not-allowed" : "pointer",
                  color: slideIndex === 0 ? "rgba(13,27,42,0.25)" : C.navy,
                  transition: "all 0.2s",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
              </button>

              {/* Dot indicators */}
              <div className="flex gap-2 items-center">
                {Array.from({ length: maxSlide + 1 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSlideIndex(i)}
                    aria-label={`Seite ${i + 1}`}
                    style={{
                      width: i === slideIndex ? "1.5rem" : "0.5rem",
                      height: "0.5rem",
                      borderRadius: "9999px",
                      background: i === slideIndex ? C.gold : "rgba(221,170,42,0.25)",
                      border: "none", cursor: "pointer",
                      transition: "all 0.3s ease",
                      padding: 0,
                    }}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                disabled={slideIndex === maxSlide}
                aria-label="Nächste Bilder"
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  width: "2.5rem", height: "2.5rem", borderRadius: "50%",
                  border: `1px solid rgba(221,170,42,${slideIndex === maxSlide ? "0.15" : "0.4"})`,
                  background: "transparent", cursor: slideIndex === maxSlide ? "not-allowed" : "pointer",
                  color: slideIndex === maxSlide ? "rgba(13,27,42,0.25)" : C.navy,
                  transition: "all 0.2s",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
              </button>
            </div>

            {/* Counter */}
            <p style={{ textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: C.stone, marginTop: "0.75rem" }}>
              {slideIndex + 1}–{Math.min(slideIndex + SLIDES_PER_VIEW, einblickeImages.length)} von {einblickeImages.length} Bildern
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          OASE DER EWIGKEIT, Naturnahe Bestattungen in der Schweiz
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-12 md:py-24 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto">

          {/* Header row: logo + label + headline */}
          <div ref={useReveal()} className="mb-12 text-center">
            <LazyImg
              src={ASSETS.oaseLogo}
              alt="Oase der Ewigkeit"
              style={{ height: "64px", width: "auto", objectFit: "contain", margin: "0 auto 1rem" }}
              width={320}
              height={64}
            />
            <p className="section-label mb-3">Unser Partner</p>
            <h2
              className="display-heading mb-4"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Oase der Ewigkeit ,{" "}
              <em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>Abschied in den Alpen.</em>
            </h2>
            <p
              style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "1rem", lineHeight: 1.8, color: C.stone, maxWidth: "600px", margin: "0 auto" }}
            >
              Ein besonderer Bestattungsort in den Schweizer Alpen, mitten in der Natur, für Menschen, die etwas anderes wollten.
            </p>
          </div>

          {/* -- Editorial image grid -- */}
          {/* Row 1: hero wide (bergwiese) + portrait (frau-alpen) */}
          <div
            ref={useReveal(100)}
            className="grid grid-cols-3 gap-2 mb-2"
          >
            {/* Wide landscape hero spans 2 of 3 columns, index 0 */}
            <div
              className="col-span-2 rounded-xl overflow-hidden cursor-zoom-in"
              style={{ height: "320px" }}
              onClick={() => setOaseLb(0)}
              title="Vergrößern"
            >
              <LazyImg
                src={ASSETS.oaseBergwiese}
                alt="Bergwiese Schweizer Alpen, Oase der Ewigkeit"
                className="w-full h-full object-cover block transition-transform duration-500 hover:scale-105"
                width={800}
                height={600}
              />
            </div>
            {/* Portrait: frau in den alpen, index 1 */}
            <div
              className="rounded-xl overflow-hidden cursor-zoom-in"
              style={{ height: "320px" }}
              onClick={() => setOaseLb(1)}
              title="Vergrößern"
            >
              <LazyImg
                src={ASSETS.oaseFrauAlpen}
                alt="Frau in den Alpen, Oase der Ewigkeit"
                className="w-full h-full object-cover block transition-transform duration-500 hover:scale-105"
                style={{ objectPosition: "top center" }}
                width={800}
                height={1067}
              />
            </div>
          </div>

          {/* Row 2: three equal columns */}
          <div
            ref={useReveal(150)}
            className="grid grid-cols-3 gap-2 mb-8"
          >
            <div
              className="rounded-xl overflow-hidden cursor-zoom-in"
              style={{ height: "200px" }}
              onClick={() => setOaseLb(2)}
              title="Vergrößern"
            >
              <LazyImg
                src={ASSETS.oaseSeeAlpen}
                alt="Alpensee, Oase der Ewigkeit"
                className="w-full h-full object-cover block transition-transform duration-500 hover:scale-105"
                width={800}
                height={600}
              />
            </div>
            <div
              className="rounded-xl overflow-hidden cursor-zoom-in"
              style={{ height: "200px" }}
              onClick={() => setOaseLb(3)}
              title="Vergrößern"
            >
              <LazyImg
                src={ASSETS.oaseBegraebniswald}
                alt="Begräbniswald, Oase der Ewigkeit"
                className="w-full h-full object-cover block transition-transform duration-500 hover:scale-105"
                width={800}
                height={600}
              />
            </div>
            <div
              className="rounded-xl overflow-hidden cursor-zoom-in"
              style={{ height: "200px" }}
              onClick={() => setOaseLb(4)}
              title="Vergrößern"
            >
              <LazyImg
                src={ASSETS.oaseAscheWind}
                alt="Asche im Wind, Oase der Ewigkeit"
                className="w-full h-full object-cover block transition-transform duration-500 hover:scale-105"
                width={800}
                height={600}
              />
            </div>
          </div>

          {/* CTA row */}
          <div ref={useReveal(200)} className="text-center">
            <p
              style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", lineHeight: 1.8, color: C.stone, marginBottom: "1.5rem" }}
            >
              VOGT Bestattungen begleitet Sie auf diesem besonderen Weg, von der ersten Beratung bis zur Beisetzung in den Alpen.
            </p>
            <Link href="/oase-der-ewigkeit">
              <span className="btn-gold cursor-pointer">Mehr erfahren</span>
            </Link>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          FINAL CTA, Dark, editorial
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative py-28 px-6 overflow-hidden" style={{ background: C.navy }}>
        <div
          className="absolute inset-0"
          style={{ backgroundImage: `url(${ASSETS.imgHeartBalloon})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.08 }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-5xl mx-auto grid md:grid-cols-[1fr_auto] gap-12 items-center">
          <div ref={useReveal()}>
            <p className="section-label mb-4" style={{ color: "rgba(221,170,42,0.7)" }}>Rund um die Uhr für Sie da</p>
            <h2 className="display-heading mb-4" style={{ color: "#F5F5F7", fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
              Wir sind für Sie da.<br />
              <em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>Jetzt und jederzeit.</em>
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "rgba(245,245,247,0.5)", lineHeight: 1.7, maxWidth: "32rem" }}>
              Rufen Sie uns an, rund um die Uhr, persönlich, ohne Wartezeit. Kein Anrufbeantworter, keine Warteschleife.
            </p>
          </div>
          <div ref={useReveal(150)} className="flex flex-col gap-4 items-start md:items-end">
            <a href={`tel:${COMPANY.phoneTel}`} className="btn-gold" aria-label="Jetzt kostenlos beraten lassen">
              Jetzt kostenlos beraten lassen
            </a>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(245,245,247,0.65)", textAlign: "right" }}>
              {COMPANY.phone}
            </div>
            <Link href="/kontakt">
              <span className="btn-ghost-light cursor-pointer">Kontaktformular</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SCROLL STICKY BAR, Desktop pill, appears at 35% scroll depth
      ═══════════════════════════════════════════════════════════════════ */}
      <ScrollStickyBar />

      {/* Lightbox for Einblicke gallery */}
      {einblickeLb !== null && (
        <Lightbox
          images={einblickeImages}
          currentIndex={einblickeLb}
          onClose={() => setEinblickeLb(null)}
          onPrev={() => setEinblickeLb(i => (i! - 1 + einblickeImages.length) % einblickeImages.length)}
          onNext={() => setEinblickeLb(i => (i! + 1) % einblickeImages.length)}
          onGoTo={(idx) => setEinblickeLb(idx)}
        />
      )}

      {/* Lightbox for Oase gallery */}
      {oaseLb !== null && (
        <Lightbox
          images={oaseImages}
          currentIndex={oaseLb}
          onClose={() => setOaseLb(null)}
          onPrev={() => setOaseLb(i => (i! - 1 + oaseImages.length) % oaseImages.length)}
          onNext={() => setOaseLb(i => (i! + 1) % oaseImages.length)}
          onGoTo={(idx) => setOaseLb(idx)}
        />
      )}
    </Layout>
  );
}
