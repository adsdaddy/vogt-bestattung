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
  // Dispatch event so other components can react
  window.dispatchEvent(new CustomEvent("cookieConsentChanged", { detail: consent }));
}

// Design-Tokens (passend zum VOGT-Branding)
const C = {
  navy: "#0D1B2A",
  gold: "#DDAA2A",
  cream: "#F5F0E8",
  stone: "#8A8A8A",
  white: "#FFFFFF",
  anthracite: "#2C2C2C",
};

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<Omit<ConsentState, "essenzielle">>({
    analyse: false,
    marketing: false,
    externe_medien: false,
  });

  useEffect(() => {
    const existing = getConsent();
    if (!existing) {
      // Kurze Verzögerung damit die Seite erst lädt
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!visible) return null;

  const acceptAll = () => {
    const consent: ConsentState = {
      essenzielle: true,
      analyse: true,
      marketing: true,
      externe_medien: true,
    };
    saveConsent(consent);
    setVisible(false);
  };

  const acceptEssential = () => {
    const consent: ConsentState = {
      essenzielle: true,
      analyse: false,
      marketing: false,
      externe_medien: false,
    };
    saveConsent(consent);
    setVisible(false);
  };

  const saveCustomSettings = () => {
    const consent: ConsentState = {
      essenzielle: true,
      ...settings,
    };
    saveConsent(consent);
    setVisible(false);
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
        background: C.navy,
        borderTop: `2px solid ${C.gold}`,
        padding: "1.5rem",
        boxShadow: "0 -4px 32px rgba(0,0,0,0.3)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {!showSettings ? (
          /* Hauptbanner */
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <p style={{ color: C.white, fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>
                <strong style={{ color: C.gold }}>Wir verwenden Cookies</strong> und ähnliche Technologien,
                um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten. Einige sind essenziell,
                andere helfen uns, die Website zu verbessern. Sie können Ihre Einwilligung jederzeit
                widerrufen.{" "}
                <Link href="/datenschutz" style={{ color: C.gold, textDecoration: "underline" }}>
                  Datenschutzerklärung
                </Link>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 shrink-0">
              <button
                onClick={() => setShowSettings(true)}
                style={{
                  padding: "0.625rem 1.25rem",
                  border: `1px solid rgba(255,255,255,0.3)`,
                  borderRadius: "0.5rem",
                  background: "transparent",
                  color: C.white,
                  fontSize: "0.8125rem",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  whiteSpace: "nowrap",
                }}
              >
                Einstellungen
              </button>
              <button
                onClick={acceptEssential}
                style={{
                  padding: "0.625rem 1.25rem",
                  border: `1px solid rgba(255,255,255,0.3)`,
                  borderRadius: "0.5rem",
                  background: "transparent",
                  color: C.white,
                  fontSize: "0.8125rem",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  whiteSpace: "nowrap",
                }}
              >
                Nur essenzielle
              </button>
              <button
                onClick={acceptAll}
                style={{
                  padding: "0.625rem 1.5rem",
                  border: "none",
                  borderRadius: "0.5rem",
                  background: C.gold,
                  color: C.navy,
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  whiteSpace: "nowrap",
                }}
              >
                Alle akzeptieren
              </button>
            </div>
          </div>
        ) : (
          /* Detailansicht */
          <div>
            <h2 style={{ color: C.white, fontSize: "1rem", fontWeight: 600, marginBottom: "1rem" }}>
              Cookie-Einstellungen
            </h2>
            <div className="flex flex-col gap-3" style={{ marginBottom: "1.25rem" }}>
              {/* Essenzielle */}
              <div className="flex items-start gap-3 p-3 rounded-lg" style={{ background: "rgba(255,255,255,0.05)" }}>
                <div style={{ marginTop: "2px" }}>
                  <div style={{
                    width: "18px", height: "18px", borderRadius: "4px",
                    background: C.gold, display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke={C.navy} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span style={{ color: C.white, fontSize: "0.875rem", fontWeight: 600 }}>Essenzielle Cookies</span>
                    <span style={{ color: C.stone, fontSize: "0.75rem" }}>Immer aktiv</span>
                  </div>
                  <p style={{ color: C.stone, fontSize: "0.75rem", margin: "0.25rem 0 0", lineHeight: 1.5 }}>
                    Sitzungsverwaltung, Sicherheit, Cookie-Einwilligung. Ohne diese Cookies funktioniert die Website nicht.
                  </p>
                </div>
              </div>

              {/* Analyse */}
              <label className="flex items-start gap-3 p-3 rounded-lg cursor-pointer" style={{ background: "rgba(255,255,255,0.05)" }}>
                <input
                  type="checkbox"
                  checked={settings.analyse}
                  onChange={e => setSettings(s => ({ ...s, analyse: e.target.checked }))}
                  style={{ marginTop: "2px", accentColor: C.gold, width: "18px", height: "18px", flexShrink: 0 }}
                />
                <div className="flex-1">
                  <span style={{ color: C.white, fontSize: "0.875rem", fontWeight: 600 }}>Analyse / Statistik</span>
                  <p style={{ color: C.stone, fontSize: "0.75rem", margin: "0.25rem 0 0", lineHeight: 1.5 }}>
                    Hilft uns zu verstehen, wie Besucher die Website nutzen (Umami Analytics, selbst gehostet, datenschutzfreundlich, keine Weitergabe an Dritte).
                  </p>
                </div>
              </label>

              {/* Externe Medien */}
              <label className="flex items-start gap-3 p-3 rounded-lg cursor-pointer" style={{ background: "rgba(255,255,255,0.05)" }}>
                <input
                  type="checkbox"
                  checked={settings.externe_medien}
                  onChange={e => setSettings(s => ({ ...s, externe_medien: e.target.checked }))}
                  style={{ marginTop: "2px", accentColor: C.gold, width: "18px", height: "18px", flexShrink: 0 }}
                />
                <div className="flex-1">
                  <span style={{ color: C.white, fontSize: "0.875rem", fontWeight: 600 }}>Externe Medien</span>
                  <p style={{ color: C.stone, fontSize: "0.75rem", margin: "0.25rem 0 0", lineHeight: 1.5 }}>
                    Google Maps für die Anfahrtskarte auf der Kontaktseite. Dabei werden Daten an Google übertragen.
                  </p>
                </div>
              </label>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => setShowSettings(false)}
                style={{
                  padding: "0.625rem 1.25rem",
                  border: `1px solid rgba(255,255,255,0.3)`,
                  borderRadius: "0.5rem",
                  background: "transparent",
                  color: C.white,
                  fontSize: "0.8125rem",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Zurück
              </button>
              <button
                onClick={acceptEssential}
                style={{
                  padding: "0.625rem 1.25rem",
                  border: `1px solid rgba(255,255,255,0.3)`,
                  borderRadius: "0.5rem",
                  background: "transparent",
                  color: C.white,
                  fontSize: "0.8125rem",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Nur essenzielle
              </button>
              <button
                onClick={saveCustomSettings}
                style={{
                  padding: "0.625rem 1.25rem",
                  border: `1px solid ${C.gold}`,
                  borderRadius: "0.5rem",
                  background: "transparent",
                  color: C.gold,
                  fontSize: "0.8125rem",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Auswahl speichern
              </button>
              <button
                onClick={acceptAll}
                style={{
                  padding: "0.625rem 1.5rem",
                  border: "none",
                  borderRadius: "0.5rem",
                  background: C.gold,
                  color: C.navy,
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Alle akzeptieren
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Hook to open cookie settings from anywhere (e.g. footer link)
export function useCookieSettings() {
  const openSettings = () => {
    // Remove existing consent to show banner again
    localStorage.removeItem(CONSENT_KEY);
    window.location.reload();
  };
  return { openSettings };
}
