/**
 * Sticky Mobile CTA — CRO skill (opticheck-cro-playbook)
 * Appears after scrolling past the hero. Dismissible for 24h via localStorage.
 * Desktop: hidden. Mobile only.
 */
import { useEffect, useState } from "react";
import { Link } from "wouter";

const DISMISS_KEY = "vogt_sticky_cta_dismissed";
const DISMISS_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Check if dismissed within 24h
    const dismissedAt = localStorage.getItem(DISMISS_KEY);
    if (dismissedAt && Date.now() - parseInt(dismissedAt) < DISMISS_DURATION_MS) {
      setDismissed(true);
      return;
    }

    const onScroll = () => {
      // Show after scrolling 300px
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDismiss = () => {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setDismissed(true);
  };

  if (dismissed) return null;

  return (
    <div
      className={`sticky-mobile-cta md:hidden ${visible ? "visible" : ""}`}
      role="complementary"
      aria-label="Schnellkontakt"
    >
      <Link href="/kontakt" className="sticky-mobile-cta-btn">
        Jetzt Kontakt aufnehmen
      </Link>
      <button
        className="sticky-mobile-cta-close"
        onClick={handleDismiss}
        aria-label="Schließen"
      >
        ✕
      </button>
    </div>
  );
}
