/**
 * VOGT Bestattungen – Kontakt
 * CRO-optimiert: Telefon-first, Trust-Signale, reduzierte Formularfelder
 * SEO: "Bestatter Kontakt Kirchheim Teck", "Bestattung Dettingen Telefon"
 */
import { useEffect, useRef, useState } from "react";
import { hasExternalMediaConsent } from "../../components/CookieBanner";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO, { breadcrumbSchema } from "../../components/SEO";
import { trpc } from "../../lib/trpc";

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.cssText = `opacity:0;transform:translateY(28px);transition:opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}ms,transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}ms`;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = "1"; el.style.transform = "translateY(0)"; obs.disconnect(); }
    }, { threshold: 0.06 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

function ConsentGatedMap() {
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
        height="400"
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
        height: "400px",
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
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={C.stone} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: C.stone, maxWidth: "24rem" }}>
        Um die Karte anzuzeigen, werden Daten an Google übertragen. Bitte stimmen Sie der Nutzung externer Medien zu.
      </p>
      <button
        onClick={() => {
          localStorage.removeItem("vogt_cookie_consent");
          window.location.reload();
        }}
        style={{
          padding: "0.625rem 1.5rem",
          border: `1px solid ${C.gold}`,
          borderRadius: "0.5rem",
          background: "transparent",
          color: C.gold,
          fontSize: "0.8125rem",
          cursor: "pointer",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        Cookie-Einstellungen öffnen
      </button>
    </div>
  );
}

function SuccessMessage({ phone, phoneTel }: { phone: string; phoneTel: string }) {
  return (
    <div
      style={{
        background: C.white,
        border: `1px solid rgba(221,170,42,0.35)`,
        borderRadius: "1rem",
        padding: "2.5rem 2rem",
        textAlign: "center",
        animation: "success-pop 0.55s cubic-bezier(0.16,1,0.3,1) both",
        boxShadow: "0 8px 40px rgba(13,27,42,0.08)",
      }}
      role="status"
      aria-live="polite"
    >
      {/* Animated checkmark circle */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.5rem" }}>
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "9999px",
            background: "rgba(221,170,42,0.1)",
            border: `2px solid ${C.gold}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="36" height="36" viewBox="0 0 24 24" fill="none"
            stroke={C.gold} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline
              points="20 6 9 17 4 12"
              style={{
                strokeDasharray: 60,
                strokeDashoffset: 0,
                animation: "check-draw 0.45s cubic-bezier(0.16,1,0.3,1) 0.25s both",
              }}
            />
          </svg>
        </div>
      </div>

      {/* Heading */}
      <h3
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 500,
          fontSize: "clamp(1.5rem, 3vw, 2rem)",
          color: C.navy,
          marginBottom: "0.75rem",
          letterSpacing: "-0.02em",
        }}
      >
        Vielen Dank für Ihre Nachricht!
      </h3>

      {/* Body */}
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 300,
          fontSize: "0.9375rem",
          color: C.stone,
          lineHeight: 1.75,
          maxWidth: "22rem",
          margin: "0 auto 1.75rem",
        }}
      >
        Wir haben Ihre Anfrage erhalten und melden uns so schnell wie möglich bei Ihnen.
        In dringenden Fällen erreichen Sie uns jederzeit telefonisch.
      </p>

      {/* Divider */}
      <div style={{ height: "1px", background: "rgba(221,170,42,0.15)", marginBottom: "1.75rem" }} />

      {/* Phone CTA */}
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 300,
          fontSize: "0.75rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: C.stone,
          marginBottom: "0.875rem",
        }}
      >
        Dringende Anfrage?
      </p>
      <a
        href={`tel:${phoneTel}`}
        className="btn-gold"
        style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
        aria-label="VOGT Bestattungen anrufen"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012.06 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
        </svg>
        {phone}
      </a>
    </div>
  );
}

export default function Kontakt() {
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "Allgemeine Anfrage", message: "" });
  // touched: track which fields have been blurred at least once
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Validation rules
  const validate = (f: typeof form) => ({
    name:    f.name.trim().length < 2    ? "Bitte geben Sie Ihren Namen ein (mind. 2 Zeichen)." : "",
    email:   !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()) ? "Bitte geben Sie eine gültige E-Mail-Adresse ein." : "",
    message: f.message.trim().length < 10 ? "Bitte beschreiben Sie Ihr Anliegen (mind. 10 Zeichen)." : "",
  });

  const errors = validate(form);
  const isFormValid = !errors.name && !errors.email && !errors.message && privacyAccepted;

  const handleBlur = (field: string) =>
    setTouched(prev => ({ ...prev, [field]: true }));

  // Helper: CSS class for a field
  const fieldClass = (field: keyof typeof errors) => {
    if (!touched[field]) return "form-field";
    return errors[field] ? "form-field form-field--error" : "form-field form-field--valid";
  };

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => { setSent(true); setErrorMsg(""); },
    onError: (err) => { setErrorMsg(err.message || "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut."); },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    // Mark all fields as touched on submit attempt
    setTouched({ name: true, email: true, message: true });
    if (!isFormValid) return;
    submitMutation.mutate({ name: form.name, phone: form.phone || undefined, email: form.email, subject: form.subject, message: form.message });
  };

  return (
    <Layout>
      <SEO
        title="Kontakt | VOGT Bestattungen Kirchheim Teck"
        description="Nehmen Sie Kontakt auf mit VOGT Bestattungen. Telefon, E-Mail, WhatsApp oder Kontaktformular. 24/7 erreichbar in Kirchheim unter Teck & Dettingen."
        canonical="/kontakt"
        jsonLd={breadcrumbSchema([
          { name: "Startseite", url: "/" },
          { name: "Kontakt", url: "/kontakt" },
        ])}
      />

      {/* -- HERO Phone-first ----------------------------------------------- */}
      <section className="relative overflow-hidden" style={{ background: C.navy, minHeight: "52vh" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.imgLightForest})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.12 }} aria-hidden="true" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, rgba(13,27,42,0.95) 0%, rgba(13,27,42,0.85) 100%)` }} aria-hidden="true" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 py-12 md:py-24 flex flex-col md:flex-row items-center gap-12">
          {/* Copy */}
          <div className="flex-1">
            <p className="section-label mb-4" style={{ color: "rgba(221,170,42,0.8)" }}>Kontakt</p>
            <h1
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.8rem, 6vw, 5rem)", letterSpacing: "-0.03em", lineHeight: 1.05, color: "#F5F5F7", marginBottom: "1.25rem" }}
            >
              Wir sind für Sie da.<br />
              <em style={{ fontStyle: "italic", color: C.gold, fontWeight: 300 }}>Rund um die Uhr.</em>
            </h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "1rem", lineHeight: 1.7, color: "rgba(245,245,247,0.6)", maxWidth: "28rem", marginBottom: "2rem" }}>
              Kein Anrufbeantworter, kein Callcenter, Leonie Vogt persönlich.
            </p>
          </div>

          {/* Phone CTA card */}
          <div className="flex-shrink-0 w-full md:w-auto">
            <div className="p-8 rounded-2xl text-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(221,170,42,0.3)", backdropFilter: "blur(8px)", minWidth: "min(280px, 100%)" }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.7)", marginBottom: "0.75rem" }}>
                24/7 Erreichbar
              </div>
              <a
                href={`tel:${COMPANY.phoneTel}`}
                className="btn-gold"
                style={{ display: "block", textAlign: "center", fontSize: "1.125rem", marginBottom: "1rem" }}
                aria-label="Jetzt VOGT Bestattungen anrufen"
              >
                {COMPANY.phone}
              </a>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(245,245,247,0.4)", marginBottom: "1.25rem" }}>
                Kostenlos · Persönlich · Sofort
              </div>
              <div style={{ height: "1px", background: "rgba(221,170,42,0.15)", marginBottom: "1.25rem" }} />
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.875rem", color: "#25D366", textDecoration: "none" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp schreiben
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* -- TRUST STRIP ----------------------------------------------------- */}
      <section style={{ background: C.cream, borderBottom: `1px solid rgba(221,170,42,0.12)` }}>
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-5 flex flex-wrap justify-center md:justify-between gap-4">
          {[
            { label: "Kostenlose Erstberatung",  sub: "Unverbindlich & diskret" },
            { label: "24/7 Erreichbar",           sub: "Kein Anrufbeantworter" },
            { label: "Persönlich & unabhängig",   sub: "Kein Konzern" },
            { label: "15+ Jahre Erfahrung",       sub: "In der Teck-Region" },
          ].map(b => (
            <div key={b.label} className="flex items-center gap-3">
              <div style={{ width: "8px", height: "8px", borderRadius: "9999px", background: C.gold, flexShrink: 0 }} />
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.8125rem", color: C.navy, lineHeight: 1.2 }}>{b.label}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", color: C.stone }}>{b.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -- CONTACT INFO + FORM --------------------------------------------- */}
      <section className="py-10 md:py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_480px] gap-16">

          {/* Left: contact info */}
          <div ref={useReveal()}>
            <p className="section-label mb-6">Direktkontakt</p>

            {/* Primary: Phone */}
            <a
              href={`tel:${COMPANY.phoneTel}`}
              className="flex items-center gap-5 p-6 rounded-2xl mb-4 transition-all hover:-translate-y-0.5"
              style={{ background: C.navy, border: `1px solid rgba(221,170,42,0.25)`, boxShadow: "0 4px 24px rgba(13,27,42,0.15)", textDecoration: "none" }}
            >
              <div style={{ width: "3rem", height: "3rem", borderRadius: "9999px", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.navy} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>
              </div>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(221,170,42,0.7)", marginBottom: "0.25rem" }}>Telefon · 24/7 erreichbar</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.5rem", color: "#F5F5F7", letterSpacing: "-0.01em" }}>{COMPANY.phone}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(245,245,247,0.4)", marginTop: "0.25rem" }}>Kostenlos · Persönlich · Sofort</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", color: "rgba(245,245,247,0.3)", marginTop: "0.375rem" }}>Falls nicht erreichbar, befinde ich mich gerade in einem Gespräch. Bitte versuchen Sie es später erneut.</div>
              </div>
            </a>

            {/* Emergency number */}
            <a
              href="tel:+4915206193526"
              className="flex items-center gap-5 p-5 rounded-2xl mb-4 transition-all hover:-translate-y-0.5"
              style={{ background: "rgba(221,170,42,0.08)", border: `1px solid rgba(221,170,42,0.2)`, textDecoration: "none" }}
            >
              <div style={{ width: "2.5rem", height: "2.5rem", borderRadius: "9999px", background: "rgba(221,170,42,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>
              </div>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase", color: C.gold, marginBottom: "0.25rem" }}>Notfall · 24/7</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.25rem", color: C.navy, letterSpacing: "-0.01em" }}>01520 619 35 26</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", color: C.stone, marginTop: "0.25rem" }}>Ein Mitarbeiter wird alles mit Ihnen klären</div>
              </div>
            </a>

            {/* Secondary channels */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                { label: "WhatsApp", sub: "Nachricht senden", href: COMPANY.whatsapp, external: true },
                { label: "E-Mail", sub: COMPANY.email, href: `mailto:${COMPANY.email}`, external: false },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="flex flex-col gap-1 p-4 rounded-xl transition-all hover:-translate-y-0.5"
                  style={{ background: C.white, border: `1px solid ${C.cream}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)", textDecoration: "none" }}
                >
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.8125rem", color: C.navy }}>{item.label}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: C.stone }}>{item.sub}</div>
                </a>
              ))}
            </div>

            {/* Opening hours */}
            <div className="p-6 rounded-2xl mb-8" style={{ background: C.cream, border: `1px solid rgba(221,170,42,0.2)` }}>
              <p className="section-label mb-4">Erreichbarkeit</p>
              <div className="flex flex-col gap-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                <div className="flex justify-between text-sm">
                  <span style={{ color: C.anthracite }}>Telefonisch</span>
                  <span style={{ color: C.navy, fontWeight: 600 }}>24/7 erreichbar</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: C.anthracite }}>Termine</span>
                  <span style={{ color: C.navy, fontWeight: 600 }}>nach Absprache</span>
                </div>
                <div className="pt-2 text-xs" style={{ color: C.stone }}>
                  Kein Anrufbeantworter · immer persönlich erreichbar
                </div>
              </div>
            </div>

            {/* Leonie trust signal */}
            <div className="flex items-center gap-4 p-4 rounded-xl" style={{ background: C.white, border: `1px solid ${C.cream}` }}>
              <img src={ASSETS.leonieHQ} alt="Leonie Vogt" className="w-14 h-14 rounded-full object-cover object-top flex-shrink-0" style={{ border: `2px solid ${C.gold}` }} />
              <div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.0625rem", color: C.navy }}>Leonie Vogt</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: C.stone }}>Inhaberin · Bestatterin mit Herz</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", color: C.stone, marginTop: "0.25rem" }}>
                  {COMPANY.address}, {COMPANY.postcode} {COMPANY.city}
                </div>
              </div>
            </div>
          </div>

          {/* Right: contact form */}
          <div ref={useReveal(150)}>
            <p className="section-label mb-6">Nachricht senden</p>
            {sent ? (
              <SuccessMessage phone={COMPANY.phone} phoneTel={COMPANY.phoneTel} />
            ) : (
              <div className="p-8 rounded-2xl" style={{ background: C.white, border: `1px solid ${C.cream}`, boxShadow: "0 4px 24px rgba(13,27,42,0.06)" }}>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {/* Name */}
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: C.stone }}>Ihr Name *</label>
                    <div style={{ position: "relative" }}>
                      <input
                        type="text"
                        required
                        placeholder="Vor- und Nachname"
                        value={form.name}
                        onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                        onBlur={() => handleBlur("name")}
                        className={fieldClass("name")}
                        aria-describedby={touched.name && errors.name ? "error-name" : undefined}
                        aria-invalid={touched.name && !!errors.name}
                      />
                      {touched.name && !errors.name && (
                        <span style={{ position: "absolute", right: "0.875rem", top: "50%", transform: "translateY(-50%)", color: "#4caf7d", lineHeight: 1, animation: "field-valid-in 0.35s cubic-bezier(0.16,1,0.3,1) both" }} aria-hidden="true">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                        </span>
                      )}
                    </div>
                    {touched.name && errors.name && (
                      <p id="error-name" role="alert" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.75rem", color: "#e05252", marginTop: "0.375rem", display: "flex", alignItems: "center", gap: "0.25rem", animation: "field-error-in 0.3s cubic-bezier(0.16,1,0.3,1) both", overflow: "hidden" }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: C.stone }}>Telefon (empfohlen)</label>
                    <input
                      type="tel"
                      placeholder={`z. B. ${COMPANY.phone}`}
                      value={form.phone}
                      onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="form-field"
                    />
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", color: C.stone, marginTop: "0.375rem" }}>
                      Für schnelle Rückmeldung empfehlen wir Ihre Telefonnummer.
                    </p>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: C.stone }}>E-Mail *</label>
                    <div style={{ position: "relative" }}>
                      <input
                        type="email"
                        required
                        placeholder="ihre@email.de"
                        value={form.email}
                        onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                        onBlur={() => handleBlur("email")}
                        className={fieldClass("email")}
                        aria-describedby={touched.email && errors.email ? "error-email" : undefined}
                        aria-invalid={touched.email && !!errors.email}
                      />
                      {touched.email && !errors.email && (
                        <span style={{ position: "absolute", right: "0.875rem", top: "50%", transform: "translateY(-50%)", color: "#4caf7d", lineHeight: 1, animation: "field-valid-in 0.35s cubic-bezier(0.16,1,0.3,1) both" }} aria-hidden="true">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                        </span>
                      )}
                    </div>
                    {touched.email && errors.email && (
                      <p id="error-email" role="alert" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.75rem", color: "#e05252", marginTop: "0.375rem", display: "flex", alignItems: "center", gap: "0.25rem", animation: "field-error-in 0.3s cubic-bezier(0.16,1,0.3,1) both", overflow: "hidden" }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: C.stone }}>Ihre Nachricht *</label>
                    <div style={{ position: "relative" }}>
                      <textarea
                        required
                        rows={4}
                        placeholder="Wie können wir Ihnen helfen?"
                        value={form.message}
                        onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                        onBlur={() => handleBlur("message")}
                        className={fieldClass("message")}
                        aria-describedby={touched.message && errors.message ? "error-message" : undefined}
                        aria-invalid={touched.message && !!errors.message}
                      />
                      {touched.message && !errors.message && (
                        <span style={{ position: "absolute", right: "0.875rem", top: "0.875rem", color: "#4caf7d", lineHeight: 1, animation: "field-valid-in 0.35s cubic-bezier(0.16,1,0.3,1) both" }} aria-hidden="true">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                        </span>
                      )}
                    </div>
                    {touched.message && errors.message && (
                      <p id="error-message" role="alert" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.75rem", color: "#e05252", marginTop: "0.375rem", display: "flex", alignItems: "center", gap: "0.25rem", animation: "field-error-in 0.3s cubic-bezier(0.16,1,0.3,1) both", overflow: "hidden" }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* DSGVO: Pflicht-Datenschutz-Checkbox */}
                  <label className="flex items-start gap-3 cursor-pointer" style={{ marginTop: "0.25rem" }}>
                    <input
                      type="checkbox"
                      required
                      checked={privacyAccepted}
                      onChange={e => setPrivacyAccepted(e.target.checked)}
                      style={{ marginTop: "3px", accentColor: C.gold, width: "16px", height: "16px", flexShrink: 0 }}
                    />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: C.stone, lineHeight: 1.6 }}>
                      Ich habe die{" "}
                      <a href="/datenschutz" target="_blank" rel="noopener noreferrer" style={{ color: C.gold, textDecoration: "underline" }}>Datenschutzerklärung</a>
                      {" "}gelesen und stimme der Verarbeitung meiner Daten zur Bearbeitung meiner Anfrage zu. *
                    </span>
                  </label>

                  {errorMsg && (
                    <div className="p-3 rounded-xl text-sm" style={{ background: "#fef2f2", color: "#991b1b", border: "1px solid #fecaca" }}>
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitMutation.isPending || !isFormValid}
                    className="btn-gold w-full disabled:cursor-not-allowed"
                    style={{
                      position: "relative",
                      overflow: "hidden",
                      opacity: submitMutation.isPending ? 1 : (!isFormValid ? 0.6 : 1),
                      transition: "opacity 0.2s",
                    }}
                  >
                    {submitMutation.isPending ? (
                      <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.625rem" }}>
                        <svg
                          width="18" height="18" viewBox="0 0 24 24" fill="none"
                          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                          style={{ animation: "spin 0.8s linear infinite", flexShrink: 0 }}
                          aria-hidden="true"
                        >
                          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                        </svg>
                        Wird gesendet…
                      </span>
                    ) : (
                      <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                        Nachricht senden
                      </span>
                    )}
                  </button>

                  {/* Trust signals near form */}
                  <div className="flex flex-col gap-2 pt-2">
                    {[
                      "Kostenlos & unverbindlich",
                      "Wir antworten innerhalb von 24 Stunden",
                      "Ihre Daten werden vertraulich behandelt",
                    ].map(t => (
                      <div key={t} className="flex items-center gap-2">
                        <div style={{ width: "5px", height: "5px", borderRadius: "9999px", background: C.gold, flexShrink: 0 }} />
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.75rem", color: C.stone }}>{t}</span>
                      </div>
                    ))}
                  </div>

                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.6875rem", color: C.stone, textAlign: "center", borderTop: `1px solid ${C.cream}`, paddingTop: "0.75rem" }}>
                    Dringend? Rufen Sie uns an: <a href={`tel:${COMPANY.phoneTel}`} style={{ color: C.gold, fontWeight: 500 }}>{COMPANY.phone}</a>
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* -- GOOGLE MAPS ----------------------------------------------------- */}
      <section className="py-8 md:py-16 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto">
          <div ref={useReveal()} className="text-center mb-8">
            <p className="section-label mb-2">So finden Sie uns</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: C.navy }}>
              VOGT Bestattungen · Dettingen unter Teck
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.875rem", color: C.stone, marginTop: "0.5rem" }}>
              {COMPANY.address} · {COMPANY.postcode} {COMPANY.city} · Termine nach Vereinbarung
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "0 8px 32px rgba(13,27,42,0.1)" }}>
            <ConsentGatedMap />
          </div>
        </div>
      </section>
    </Layout>
  );
}
