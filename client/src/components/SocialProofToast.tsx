import { useEffect, useState } from "react";

const TOASTS = [
  { name: "Familie Müller", city: "Kirchheim/Teck", text: "hat sich gerade kostenlos beraten lassen" },
  { name: "Familie Schneider", city: "Dettingen", text: "hat eine Bestattungsvorsorge abgeschlossen" },
  { name: "Familie Weber", city: "Bissingen", text: "hat sich für eine Feuerbestattung entschieden" },
  { name: "Familie Fischer", city: "Weilheim", text: "hat gerade Kontakt aufgenommen" },
  { name: "Familie Koch", city: "Nürtingen", text: "hat sich über Baumbestattung informiert" },
  { name: "Familie Bauer", city: "Kirchheim/Teck", text: "hat eine Vorsorge-Beratung vereinbart" },
];

export default function SocialProofToast() {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Only show on desktop, max 2 per session
    if (window.innerWidth < 768) return;
    const shown = parseInt(sessionStorage.getItem("sp_toast_count") || "0");
    if (shown >= 2) return;

    const delay = setTimeout(() => {
      const idx = Math.floor(Math.random() * TOASTS.length);
      setCurrent(idx);
      setVisible(true);
      const newCount = shown + 1;
      setCount(newCount);
      sessionStorage.setItem("sp_toast_count", String(newCount));

      setTimeout(() => setVisible(false), 6000);
    }, 35000); // show after 35s

    return () => clearTimeout(delay);
  }, []);

  // Second toast after first dismisses
  useEffect(() => {
    if (count === 1) {
      const delay = setTimeout(() => {
        const shown = parseInt(sessionStorage.getItem("sp_toast_count") || "0");
        if (shown >= 2 || window.innerWidth < 768) return;
        const idx = Math.floor(Math.random() * TOASTS.length);
        setCurrent(idx);
        setVisible(true);
        sessionStorage.setItem("sp_toast_count", "2");
        setTimeout(() => setVisible(false), 6000);
      }, 55000);
      return () => clearTimeout(delay);
    }
  }, [count]);

  if (!visible) return null;

  const toast = TOASTS[current];

  return (
    <div
      className="fixed bottom-24 left-6 z-50 hidden md:flex items-center gap-3 bg-white border border-[var(--color-gold-light)] rounded-xl shadow-lg px-4 py-3 max-w-xs animate-slide-up"
      role="status"
      aria-live="polite"
    >
      <div className="w-9 h-9 rounded-full bg-[var(--color-navy)] flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
        {toast.name.split(" ")[1]?.[0] ?? "F"}
      </div>
      <div>
        <p className="text-xs font-semibold text-[var(--color-navy)]">{toast.name}</p>
        <p className="text-xs text-[var(--color-text-muted)]">
          aus {toast.city} {toast.text}
        </p>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="ml-auto text-[var(--color-text-muted)] hover:text-[var(--color-navy)] text-lg leading-none"
        aria-label="Schließen"
      >
        ×
      </button>
    </div>
  );
}
