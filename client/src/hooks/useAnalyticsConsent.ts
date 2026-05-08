import { useEffect } from "react";
import { hasAnalyticsConsent } from "@/components/CookieBanner";

// Lädt Umami Analytics nur nach Einwilligung
// Wird in main.tsx oder App.tsx eingebunden
export function useAnalyticsConsent() {
  useEffect(() => {
    const loadUmami = () => {
      if (!hasAnalyticsConsent()) return;
      // Prüfen ob bereits geladen
      if (document.querySelector('script[data-umami]')) return;

      const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT;
      const websiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID;
      if (!endpoint || !websiteId) return;

      const script = document.createElement("script");
      script.defer = true;
      script.src = `${endpoint}/umami`;
      script.setAttribute("data-website-id", websiteId);
      script.setAttribute("data-umami", "true");
      document.head.appendChild(script);
    };

    // Initial load
    loadUmami();

    // Listen for consent changes
    const handler = () => loadUmami();
    window.addEventListener("cookieConsentChanged", handler);
    return () => window.removeEventListener("cookieConsentChanged", handler);
  }, []);
}
