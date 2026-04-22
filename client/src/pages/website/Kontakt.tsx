/**
 * VOGT Bestattungen – Kontakt
 * SEO: "Bestatter Kontakt Kirchheim Teck", "Bestattung Dettingen Telefon"
 */
import { useEffect, useRef, useState } from "react";
import Layout, { C } from "../../components/Layout";
import { COMPANY, ASSETS } from "../../../../shared/company";
import SEO, { breadcrumbSchema } from "../../components/SEO";
import { trpc } from "../../lib/trpc";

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

export default function Kontakt() {
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "Allgemeine Anfrage", message: "" });

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      setSent(true);
      setErrorMsg("");
    },
    onError: (err) => {
      setErrorMsg(err.message || "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    submitMutation.mutate({
      name: form.name,
      phone: form.phone || undefined,
      email: form.email,
      subject: form.subject,
      message: form.message,
    });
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
      {/* Hero */}
      <section className="relative py-24 px-6 md:px-10 overflow-hidden" style={{ background: C.navy, minHeight: "40vh" }}>
        <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.imgLightForest})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.12 }} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${C.navy} 0%, rgba(13,27,42,0.9) 100%)` }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>Kontakt</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            Wir sind<br /><span style={{ color: C.gold }}>für Sie da.</span>
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.65)" }}>
            Rufen Sie uns an, schreiben Sie uns — oder kommen Sie einfach vorbei. Kein Anrufbeantworter, kein Callcenter.
          </p>
        </div>
      </section>

      {/* Contact cards + form */}
      <section className="py-20 px-6 md:px-10" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
          {/* Left: contact info */}
          <div ref={useFadeIn()}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: C.gold }}>Direktkontakt</p>

            <div className="space-y-4 mb-10">
              {[
                { icon: "📞", label: "Telefon (24/7)", value: COMPANY.phone, href: `tel:${COMPANY.phoneTel}` },
                { icon: "💬", label: "WhatsApp", value: "Nachricht senden", href: COMPANY.whatsapp },
                { icon: "✉", label: "E-Mail", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
                { icon: "📍", label: "Adresse", value: `${COMPANY.address}, ${COMPANY.postcode} ${COMPANY.city}`, href: `https://maps.google.com/?q=${encodeURIComponent(COMPANY.address + " " + COMPANY.city)}` },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-4 p-4 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-md group"
                  style={{ background: C.white, border: `1px solid ${C.cream}`, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-lg" style={{ background: C.goldFaint }}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-wider uppercase mb-0.5" style={{ color: C.stone }}>{item.label}</div>
                    <div className="text-base font-medium group-hover:text-yellow-700 transition-colors" style={{ color: C.navy }}>{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Opening hours */}
            <div className="p-6 rounded-xl" style={{ background: C.cream, border: `1px solid rgba(221,170,42,0.2)` }}>
              <h3 className="text-base font-bold mb-4" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Öffnungszeiten</h3>
              <div className="space-y-2 text-sm" style={{ color: C.anthracite }}>
                <div className="flex justify-between">
                  <span>Montag</span>
                  <span style={{ color: C.navy, fontWeight: 600 }}>10:00 – 11:30 Uhr</span>
                </div>
                <div className="flex justify-between">
                  <span>Donnerstag</span>
                  <span style={{ color: C.navy, fontWeight: 600 }}>16:00 – 17:30 Uhr</span>
                </div>
                <div className="pt-2 text-xs" style={{ color: C.stone }}>
                  Termine nach Vereinbarung · 24/7 telefonisch erreichbar
                </div>
              </div>
            </div>

            {/* Portrait */}
            <div className="mt-8 flex items-center gap-4">
              <img src={ASSETS.leonieHQ} alt="Leonie Vogt" className="w-16 h-16 rounded-full object-cover object-top" style={{ border: `2px solid ${C.gold}` }} />
              <div>
                <div className="font-bold text-sm" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Leonie Vogt</div>
                <div className="text-xs" style={{ color: C.stone }}>Inhaberin · Bestatterin mit Herz</div>
              </div>
            </div>
          </div>

          {/* Right: contact form */}
          <div ref={useFadeIn(150)}>
            <p className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: C.gold }}>Nachricht senden</p>
            {sent ? (
              <div className="p-8 rounded-xl text-center" style={{ background: C.white, border: `1px solid rgba(221,170,42,0.3)` }}>
                <div className="text-4xl mb-4">💛</div>
                <h3 className="text-xl font-bold mb-2" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>Vielen Dank!</h3>
                <p className="text-sm" style={{ color: C.stone }}>Wir melden uns so schnell wie möglich bei Ihnen. In dringenden Fällen rufen Sie uns bitte direkt an.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { id: "name", label: "Ihr Name *", type: "text", placeholder: "Vor- und Nachname", required: true },
                  { id: "phone", label: "Telefon", type: "tel", placeholder: `z. B. ${COMPANY.phone}`, required: false },
                  { id: "email", label: "E-Mail *", type: "email", placeholder: "ihre@email.de", required: true },
                ].map(f => (
                  <div key={f.id}>
                    <label className="block text-xs font-semibold tracking-wider uppercase mb-1.5" style={{ color: C.stone }}>{f.label}</label>
                    <input
                      type={f.type}
                      required={f.required}
                      placeholder={f.placeholder}
                      value={(form as Record<string, string>)[f.id]}
                      onChange={e => setForm(prev => ({ ...prev, [f.id]: e.target.value }))}
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                      style={{ background: C.white, border: `1px solid ${C.cream}`, color: C.anthracite, fontFamily: "'Source Sans 3', sans-serif" }}
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase mb-1.5" style={{ color: C.stone }}>Betreff</label>
                  <select
                    value={form.subject}
                    onChange={e => setForm(prev => ({ ...prev, subject: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                    style={{ background: C.white, border: `1px solid ${C.cream}`, color: C.anthracite, fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    <option>Allgemeine Anfrage</option>
                    <option>Trauerfall — sofortige Hilfe</option>
                    <option>Vorsorge-Beratung</option>
                    <option>Trauerbegleitung</option>
                    <option>FriedWald® Bestattung</option>
                    <option>Sonstiges</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase mb-1.5" style={{ color: C.stone }}>Ihre Nachricht *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Wie können wir Ihnen helfen?"
                    value={form.message}
                    onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none resize-none"
                    style={{ background: C.white, border: `1px solid ${C.cream}`, color: C.anthracite, fontFamily: "'Source Sans 3', sans-serif" }}
                  />
                </div>
                {errorMsg && (
                  <div className="p-3 rounded-lg text-sm" style={{ background: "#fef2f2", color: "#991b1b", border: "1px solid #fecaca" }}>
                    {errorMsg}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="w-full py-3 rounded-lg font-semibold text-sm transition-all hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ background: C.gold, color: C.navy, fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  {submitMutation.isPending ? "Wird gesendet…" : "Nachricht senden →"}
                </button>
                <p className="text-xs text-center" style={{ color: C.stone }}>
                  In dringenden Fällen bitte direkt anrufen: <a href={`tel:${COMPANY.phoneTel}`} style={{ color: C.gold }}>{COMPANY.phone}</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="py-16 px-6 md:px-10" style={{ background: C.cream }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: C.gold }}>So finden Sie uns</p>
            <h2 className="text-2xl font-bold" style={{ color: C.navy, fontFamily: "'Playfair Display', serif" }}>VOGT Bestattungen · Dettingen unter Teck</h2>
            <p className="text-sm mt-2" style={{ color: C.stone }}>Kelterstraße 69 · 73265 Dettingen unter Teck · Termine nach Vereinbarung</p>
          </div>
          <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.12)", border: `1px solid rgba(221,170,42,0.2)` }}>
            <iframe
              title="VOGT Bestattungen Standort"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2632.5!2d9.4503518!3d48.624009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e36398368b9a0f1%3A0xc2257cefbf4ef7a7!2sVogt+Bestattungen+%E2%80%93+Ihre+Bestatterin+mit+Herz!5e0!3m2!1sde!2sde!4v1713000000000!5m2!1sde!2sde"
              width="100%"
              height="420"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-4 text-center">
            <a
              href="https://maps.app.goo.gl/dukyEBnEEe54GWbi9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all hover:brightness-110"
              style={{ background: C.navy, color: C.white }}
            >
              📍 In Google Maps öffnen
            </a>
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-12 px-6 text-center" style={{ background: C.navy }}>
        <div ref={useFadeIn()} className="max-w-xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.gold }}>24/7 Notfall</p>
          <h2 className="text-2xl font-bold mb-4" style={{ color: C.white, fontFamily: "'Playfair Display', serif" }}>
            Im Trauerfall — sofort erreichbar
          </h2>
          <a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 px-8 py-4 rounded font-bold text-lg transition-all hover:brightness-110" style={{ background: C.gold, color: C.navy }}>
            📞 {COMPANY.phone}
          </a>
        </div>
      </section>
    </Layout>
  );
}
