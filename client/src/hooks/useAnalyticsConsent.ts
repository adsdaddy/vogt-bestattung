import { useEffect } from "react";
import { hasAnalyticsConsent } from "@/components/CookieBanner";

const GA4_ID = "G-T91D7BRP4B";

// Lädt Umami Analytics und Google Analytics 4 nur nach Einwilligung (DSGVO-konform)
// Wird in App.tsx eingebunden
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

    const loadGA4 = () => {
      if (!hasAnalyticsConsent()) return;
      // Prüfen ob bereits geladen
      if (document.querySelector('script[data-ga4]')) return;

      // gtag.js Loader-Script
      const loaderScript = document.createElement("script");
      loaderScript.async = true;
      loaderScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
      loaderScript.setAttribute("data-ga4", "true");
      document.head.appendChild(loaderScript);

      // gtag Konfiguration
      const configScript = document.createElement("script");
      configScript.setAttribute("data-ga4", "config");
      configScript.textContent = [
        "window.dataLayer = window.dataLayer || [];",
        "function gtag(){dataLayer.push(arguments);}",
        `gtag('js', new Date());`,
        `gtag('config', '${GA4_ID}', { anonymize_ip: true });`,
      ].join("\n");
      document.head.appendChild(configScript);
    };

    // Initial load
    loadUmami();
    loadGA4();

    // Listen for consent changes (z.B. wenn Nutzer nachträglich zustimmt)
    const handler = () => {
      loadUmami();
      loadGA4();
    };
    window.addEventListener("cookieConsentChanged", handler);
    return () => window.removeEventListener("cookieConsentChanged", handler);
  }, []);
}
