import { useState, useEffect } from "react";
import { Link } from "wouter";

// DSGVO-konformes Cookie-Consent-Management
// Speichert Einwilligung in localStorage (kein Cookie)
// Kategorien: essenzielle, analyse, marketing, externe_medien

export type ConsentState = {
  essenzielle: true; // immer aktiv
  analyse: boolean;
  marketing: boolean;
  externe_medien: boolean;
};

const CONSENT_KEY = "vogt_cookie_consent";
const CONSENT_VERSION = "1"; // Erhöhen wenn sich Kategorien ändern

export function getConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed.version !== CONSENT_VERSION) return null;
    return parsed.consent as ConsentState;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent(): boolean {
  const c = getConsent();
  return c?.analyse === true;
}

export function hasExternalMediaConsent(): boolean {
  const c = getConsent();
  return c?.externe_medien === true;
}

function saveConsent(consent: ConsentState) {
  localStorage.setItem(CONSENT_KEY, JSON.stringify({ version: CONSENT_VERSION, consent }));
  window.dispatchEvent(new CustomEvent("cookieConsentChanged", { detail: consent }));
}

// VOGT Design-Tokens
const C = {
  navy: "#0D1B2A",
  navyDeep: "#081320",
  gold: "#DDAA2A",
  goldLight: "#E8C45A",
  cream: "#F5F0E8",
  stone: "rgba(245,240,232,0.55)",
  white: "#FFFFFF",
};

// Toggle switch component
function Toggle({ checked, onChange, disabled }: { checked: boolean; onChange?: (v: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      style={{
        position: "relative",
        width: "44px",
        height: "24px",
        borderRadius: "12px",
        border: "none",
        cursor: disabled ? "default" : "pointer",
        background: checked ? C.gold : "rgba(255,255,255,0.15)",
        transition: "background 0.25s ease",
        flexShrink: 0,
        padding: 0,
        outline: "none",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "3px",
          left: checked ? "23px" : "3px",
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          background: checked ? C.navy : "rgba(255,255,255,0.7)",
          transition: "left 0.25s cubic-bezier(0.16,1,0.3,1)",
          display: "block",
        }}
      />
    </button>
  );
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<Omit<ConsentState, "essenzielle">>({
    analyse: false,
    marketing: false,
    externe_medien: false,
  });

  useEffect(() => {
    const existing = getConsent();
    if (!existing) {
      const timer = setTimeout(() => {
        setVisible(true);
        requestAnimationFrame(() => setMounted(true));
      }, 900);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!visible) return null;

  const acceptAll = () => {
    const consent: ConsentState = { essenzielle: true, analyse: true, marketing: true, externe_medien: true };
    saveConsent(consent);
    setMounted(false);
    setTimeout(() => setVisible(false), 350);
  };

  const acceptEssential = () => {
    const consent: ConsentState = { essenzielle: true, analyse: false, marketing: false, externe_medien: false };
    saveConsent(consent);
    setMounted(false);
    setTimeout(() => setVisible(false), 350);
  };

  const saveCustomSettings = () => {
    const consent: ConsentState = { essenzielle: true, ...settings };
    saveConsent(consent);
    setMounted(false);
    setTimeout(() => setVisible(false), 350);
  };

  const slideStyle: React.CSSProperties = {
    transform: mounted ? "translateY(0)" : "translateY(100%)",
    opacity: mounted ? 1 : 0,
    transition: "transform 0.45s cubic-bezier(0.16,1,0.3,1), opacity 0.35s ease",
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cookie-Einstellungen"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        ...slideStyle,
      }}
    >
      {/* Gold top border line */}
      <div style={{ height: "1px", background: `linear-gradient(90deg, transparent 0%, ${C.gold} 20%, ${C.goldLight} 50%, ${C.gold} 80%, transparent 100%)` }} />

      {/* Main panel */}
      <div
        style={{
          background: `linear-gradient(180deg, rgba(13,27,42,0.97) 0%, rgba(8,19,32,0.99) 100%)`,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: "0 -8px 48px rgba(0,0,0,0.45), 0 -1px 0 rgba(221,170,42,0.15)",
          padding: showSettings ? "1.75rem 1.5rem" : "1.25rem 1.5rem",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {!showSettings ? (
            /* ── Hauptbanner ── */
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
              {/* Left: icon + text */}
              <div className="flex items-start gap-3 flex-1">
                {/* Gold heart ornament */}
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style={{ flexShrink: 0, marginTop: "1px" }}>
                  <path d="M14 24s-10-6.5-10-13a6 6 0 0 1 10-4.47A6 6 0 0 1 24 11c0 6.5-10 13-10 13z" fill={C.gold} fillOpacity="0.18" stroke={C.gold} strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
                <div>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1rem", color: C.cream, margin: "0 0 0.25rem", letterSpacing: "0.01em" }}>
                    Ihre Privatsphäre liegt uns am Herzen
                  </p>
                  <p style={{ color: C.stone, fontSize: "0.8125rem", lineHeight: 1.65, margin: 0 }}>
                    Wir verwenden Cookies, um Ihnen die bestmögliche Erfahrung zu bieten. Einige sind essenziell, andere helfen uns, die Website zu verbessern.{" "}
                    <Link href="/datenschutz" style={{ color: C.gold, textDecoration: "underline", textUnderlineOffset: "2px" }}>
                      Datenschutzerklärung
                    </Link>
                  </p>
                </div>
              </div>

              {/* Right: buttons */}
              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <button
                  onClick={() => setShowSettings(true)}
                  style={{
                    padding: "0.5625rem 1.125rem",
                    border: `1px solid rgba(221,170,42,0.25)`,
                    borderRadius: "6px",
                    background: "transparent",
                    color: "rgba(245,240,232,0.7)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={e => { (e.target as HTMLButtonElement).style.borderColor = "rgba(221,170,42,0.6)"; (e.target as HTMLButtonElement).style.color = C.cream; }}
                  onMouseLeave={e => { (e.target as HTMLButtonElement).style.borderColor = "rgba(221,170,42,0.25)"; (e.target as HTMLButtonElement).style.color = "rgba(245,240,232,0.7)"; }}
                >
                  Einstellungen
                </button>
                <button
                  onClick={acceptEssential}
                  style={{
                    padding: "0.5625rem 1.125rem",
                    border: `1px solid rgba(221,170,42,0.25)`,
                    borderRadius: "6px",
                    background: "transparent",
                    color: "rgba(245,240,232,0.7)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={e => { (e.target as HTMLButtonElement).style.borderColor = "rgba(221,170,42,0.6)"; (e.target as HTMLButtonElement).style.color = C.cream; }}
                  onMouseLeave={e => { (e.target as HTMLButtonElement).style.borderColor = "rgba(221,170,42,0.25)"; (e.target as HTMLButtonElement).style.color = "rgba(245,240,232,0.7)"; }}
                >
                  Nur essenzielle
                </button>
                <button
                  onClick={acceptAll}
                  style={{
                    padding: "0.5625rem 1.5rem",
                    border: "none",
                    borderRadius: "6px",
                    background: `linear-gradient(135deg, ${C.gold} 0%, ${C.goldLight} 100%)`,
                    color: C.navy,
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    whiteSpace: "nowrap",
                    boxShadow: `0 2px 12px rgba(221,170,42,0.3)`,
                    transition: "box-shadow 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={e => { (e.target as HTMLButtonElement).style.boxShadow = `0 4px 20px rgba(221,170,42,0.5)`; (e.target as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
                  onMouseLeave={e => { (e.target as HTMLButtonElement).style.boxShadow = `0 2px 12px rgba(221,170,42,0.3)`; (e.target as HTMLButtonElement).style.transform = "translateY(0)"; }}
                >
                  Alle akzeptieren
                </button>
              </div>
            </div>
          ) : (
            /* ── Detailansicht ── */
            <div>
              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
                  <path d="M14 24s-10-6.5-10-13a6 6 0 0 1 10-4.47A6 6 0 0 1 24 11c0 6.5-10 13-10 13z" fill={C.gold} fillOpacity="0.18" stroke={C.gold} strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.25rem", color: C.cream, margin: 0, letterSpacing: "0.02em" }}>
                  Cookie-Einstellungen
                </h2>
              </div>

              {/* Gold divider */}
              <div style={{ height: "1px", background: `linear-gradient(90deg, ${C.gold}40, ${C.gold}15, transparent)`, marginBottom: "1.25rem" }} />

              {/* Categories */}
              <div className="flex flex-col gap-3" style={{ marginBottom: "1.5rem" }}>

                {/* Essenzielle (immer aktiv) */}
                <div
                  className="flex items-center gap-4 p-4 rounded-lg"
                  style={{ background: "rgba(221,170,42,0.06)", border: "1px solid rgba(221,170,42,0.12)" }}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "0.9375rem", color: C.cream, letterSpacing: "0.01em" }}>
                        Essenzielle Cookies
                      </span>
                      <span style={{ fontSize: "0.625rem", letterSpacing: "0.1em", textTransform: "uppercase", color: C.gold, fontWeight: 600, padding: "1px 6px", border: `1px solid ${C.gold}40`, borderRadius: "3px" }}>
                        Immer aktiv
                      </span>
                    </div>
                    <p style={{ color: C.stone, fontSize: "0.75rem", margin: 0, lineHeight: 1.6 }}>
                      Sitzungsverwaltung, Sicherheit, Cookie-Einwilligung. Ohne diese Cookies funktioniert die Website nicht.
                    </p>
                  </div>
                  <Toggle checked={true} disabled />
                </div>

                {/* Analyse */}
                <label
                  className="flex items-center gap-4 p-4 rounded-lg cursor-pointer"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", transition: "background 0.2s" }}
                >
                  <div className="flex-1">
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "0.9375rem", color: C.cream, margin: "0 0 0.25rem", letterSpacing: "0.01em" }}>
                      Analyse / Statistik
                    </p>
                    <p style={{ color: C.stone, fontSize: "0.75rem", margin: 0, lineHeight: 1.6 }}>
                      Hilft uns zu verstehen, wie Besucher die Website nutzen (Umami Analytics, selbst gehostet, datenschutzfreundlich).
                    </p>
                  </div>
                  <Toggle checked={settings.analyse} onChange={v => setSettings(s => ({ ...s, analyse: v }))} />
                </label>

                {/* Externe Medien */}
                <label
                  className="flex items-center gap-4 p-4 rounded-lg cursor-pointer"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", transition: "background 0.2s" }}
                >
                  <div className="flex-1">
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "0.9375rem", color: C.cream, margin: "0 0 0.25rem", letterSpacing: "0.01em" }}>
                      Externe Medien
                    </p>
                    <p style={{ color: C.stone, fontSize: "0.75rem", margin: 0, lineHeight: 1.6 }}>
                      Google Maps für die Anfahrtskarte. Dabei werden Daten an Google übertragen.
                    </p>
                  </div>
                  <Toggle checked={settings.externe_medien} onChange={v => setSettings(s => ({ ...s, externe_medien: v }))} />
                </label>
              </div>

              {/* Gold divider */}
              <div style={{ height: "1px", background: `linear-gradient(90deg, ${C.gold}40, ${C.gold}15, transparent)`, marginBottom: "1.25rem" }} />

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={() => setShowSettings(false)}
                  style={{
                    padding: "0.5625rem 1.125rem",
                    border: `1px solid rgba(221,170,42,0.2)`,
                    borderRadius: "6px",
                    background: "transparent",
                    color: "rgba(245,240,232,0.6)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    transition: "color 0.2s, border-color 0.2s",
                  }}
                >
                  ← Zurück
                </button>
                <button
                  onClick={acceptEssential}
                  style={{
                    padding: "0.5625rem 1.125rem",
                    border: `1px solid rgba(221,170,42,0.25)`,
                    borderRadius: "6px",
                    background: "transparent",
                    color: "rgba(245,240,232,0.7)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    transition: "color 0.2s, border-color 0.2s",
                  }}
                >
                  Nur essenzielle
                </button>
                <button
                  onClick={saveCustomSettings}
                  style={{
                    padding: "0.5625rem 1.25rem",
                    border: `1px solid ${C.gold}`,
                    borderRadius: "6px",
                    background: "transparent",
                    color: C.gold,
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                    transition: "background 0.2s, color 0.2s",
                  }}
                  onMouseEnter={e => { (e.target as HTMLButtonElement).style.background = `${C.gold}15`; }}
                  onMouseLeave={e => { (e.target as HTMLButtonElement).style.background = "transparent"; }}
                >
                  Auswahl speichern
                </button>
                <button
                  onClick={acceptAll}
                  style={{
                    padding: "0.5625rem 1.5rem",
                    border: "none",
                    borderRadius: "6px",
                    background: `linear-gradient(135deg, ${C.gold} 0%, ${C.goldLight} 100%)`,
                    color: C.navy,
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    boxShadow: `0 2px 12px rgba(221,170,42,0.3)`,
                    transition: "box-shadow 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={e => { (e.target as HTMLButtonElement).style.boxShadow = `0 4px 20px rgba(221,170,42,0.5)`; (e.target as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
                  onMouseLeave={e => { (e.target as HTMLButtonElement).style.boxShadow = `0 2px 12px rgba(221,170,42,0.3)`; (e.target as HTMLButtonElement).style.transform = "translateY(0)"; }}
                >
                  Alle akzeptieren
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Hook to open cookie settings from anywhere (e.g. footer link)
export function useCookieSettings() {
  const openSettings = () => {
    localStorage.removeItem(CONSENT_KEY);
    window.location.reload();
  };
  return { openSettings };
}
