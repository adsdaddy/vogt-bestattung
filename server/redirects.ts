import { Express } from "express";

/**
 * 301 Redirects for old vogtbestattung.de URLs
 * Preserves Google Search Console traffic and SEO rankings
 */
export function registerRedirects(app: Express) {
  // ── Page redirects ──────────────────────────────────────────────────────

  // Old /ueber-mich → new /ueber-uns
  app.get("/ueber-mich", (_req, res) => res.redirect(301, "/ueber-uns"));

  // Old /kontakt-impressum → new /kontakt
  app.get("/kontakt-impressum", (_req, res) => res.redirect(301, "/kontakt"));

  // Old /nachhaltigkeit → new /nachhaltigkeit (same, but ensure trailing slash handled)
  app.get("/nachhaltigkeit/", (_req, res) => res.redirect(301, "/nachhaltigkeit"));

  // Old /bestattungsarten → same on new site (no redirect needed, but handle trailing slash)
  app.get("/bestattungsarten/", (_req, res) => res.redirect(301, "/bestattungsarten"));

  // ── Ortschaft redirects (old flat URL → new /bestatter/:ort) ────────────

  app.get("/bestatter-kirchheim-teck", (_req, res) =>
    res.redirect(301, "/bestatter/kirchheim-teck")
  );
  app.get("/bestatter-weilheim-teck", (_req, res) =>
    res.redirect(301, "/bestatter/weilheim-teck")
  );
  // Old combined page → redirect to Lenningen (Owen is also available separately)
  app.get("/bestatter-lenningen-und-owen", (_req, res) =>
    res.redirect(301, "/bestatter/lenningen")
  );
  app.get("/bestatter-bissingen-teck", (_req, res) =>
    res.redirect(301, "/bestatter/bissingen")
  );
  app.get("/bestatter-neidlingen", (_req, res) =>
    res.redirect(301, "/bestatter/neidlingen")
  );
  // Also handle without -teck suffix variants
  app.get("/bestatter-kirchheim", (_req, res) =>
    res.redirect(301, "/bestatter/kirchheim-teck")
  );
  app.get("/bestatter-weilheim", (_req, res) =>
    res.redirect(301, "/bestatter/weilheim-teck")
  );
  app.get("/bestatter-bissingen", (_req, res) =>
    res.redirect(301, "/bestatter/bissingen")
  );

  // ── PDF files redirect to relevant pages ────────────────────────────────

  // HERZLICHT PDFs → Trauerbegleitung page
  app.get("/images/Herzlicht*", (_req, res) => res.redirect(301, "/trauerbegleitung"));
  app.get("/images/Herzlicht_*", (_req, res) => res.redirect(301, "/trauerbegleitung"));
  app.get("/images/HerzlichtTreff*", (_req, res) => res.redirect(301, "/trauerbegleitung"));
  app.get("/images/Vogt_Flyer_Herzlicht*", (_req, res) => res.redirect(301, "/trauerbegleitung"));
  app.get("/images/Banner_Bilder/pdf-dateien/Sonntags_Herzlicht*", (_req, res) =>
    res.redirect(301, "/trauerbegleitung")
  );
  app.get("/images/Banner_Bilder/pdf-dateien/Vogt_Eroeffnungs*", (_req, res) =>
    res.redirect(301, "/ueber-uns")
  );
  // Herzlicht August WELCOME.pdf (old URL from screenshot 1)
  app.get("/images/Herzlicht August WELCOME.pdf", (_req, res) =>
    res.redirect(301, "/trauerbegleitung")
  );
  app.get("/images/12.07.pdf", (_req, res) => res.redirect(301, "/trauerbegleitung"));

  // Leonie Vogt Sternenkinder PDF → Über uns
  app.get("/images/Leonie Vogt*", (_req, res) => res.redirect(301, "/ueber-uns"));

  // Kunstausstellung PDF → Presse
  app.get("/images/Kunstausstellung*", (_req, res) => res.redirect(301, "/presse"));

  // Teckbote PDF → Presse
  app.get("/images/Banner_Bilder/Teckbote*", (_req, res) => res.redirect(301, "/presse"));

  // ── Catch-all for any /images/* not matched above → home ────────────────
  app.get("/images/*", (_req, res) => res.redirect(301, "/"));
}
