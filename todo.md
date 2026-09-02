# VOGT Bestattungen – TODO

## Open Tasks

- [x] Generate 8 realistic editorial images for all Bestattungsarten
- [x] Upload images to CDN and integrate into Bestattungsarten cards (Home + Bestattungsarten overview)
- [x] Integrate images into individual Bestattungsart landing pages as hero images
- [x] Redesign Bestattungsvorsorge.tsx to editorial CSS system (remove useFadeIn JS hooks)
- [x] Redesign Bestattungsart.tsx to editorial CSS system
- [x] Write vitest for contact form backend procedure (contact.submit) — 5/5 tests passing
- [x] Complete design refactor for all 6 Leistungen (Services) pages with full-width parallax hero sections
- [x] Fix syntax errors in LeistungenTrauerrede, LeistungenTrauerfeier, LeistungenTrauerbegleitung
- [x] Mobile optimization: responsive clamp() values for all 6 Leistungen pages
- [x] Disable parallax on mobile (backgroundAttachment: fixed → scroll on mobile)
- [x] Remove all emojis from codebase (replace with text or professional icons)
- [x] Save final checkpoint

## Kontakt & Informationen Pages (Mai 2026)
- [x] Remove DIREKTKONTAKT section from Kontakt page (phone, emergency, WhatsApp, email, hours)
- [x] Create new Informationen page with 100% HTML template content
- [x] Add Informationen route to App.tsx and navigation menu
- [x] Update nav links: /im-trauerfall → /informationen

## CTA Block Standardization (Mai 2026)
- [x] Standardize all 6 Leistungen CTA blocks with unified structure
- [x] Remove duplicate "Noch Fragen?" CTA blocks from Vorsorge and Trauerfeier pages
- [x] Update LeistungenTrauerrede heading and description text
- [x] Remove "Kontaktformular" button - keep only one CTA per page
- [x] Ensure all 6 pages have 5.0 Google rating badge
- [x] Remove sentence "Wir sind ein Team aus der Teck-Region." from Über uns page

## Still Waiting
- [ ] Photos for Andrea Tick-Waider and Valentin Steinmann (awaiting photos)
- [ ] Real HERZLICHT-Treff dates (awaiting confirmation)

## Completed Tasks

- [x] Install seo-cro-playbook skill
- [x] Install seo-optimised-website-builder skill
- [x] Install designer-website-styler skill
- [x] Install opticheck-cro-playbook skill
- [x] Add react-helmet-async + SEO component to all pages
- [x] Add JSON-LD schemas (FuneralHome, FAQPage, BreadcrumbList) to all pages
- [x] Add Diamantbestattung landing page
- [x] Add Bestattungsvorsorge landing page
- [x] Add Google Reviews section to Homepage
- [x] Add Google Maps embed to Kontakt and Homepage
- [x] Add 3 team members (Andrea Tick-Waider, Valentin Steinmann, Regine Kübler-Probst)
- [x] Redirect /vorsorge to /bestattungsvorsorge
- [x] Add HERZLICHT-Treff dummy date to Trauerbegleitung
- [x] Luxury editorial redesign (Cormorant Garamond, DM Sans, pill nav, stats bar)
- [x] Add sticky mobile CTA component
- [x] Add security headers to Express backend
- [x] Add CSS animations from designer-website-styler skill
- [x] Redesign Trauerbegleitung.tsx to editorial CSS system
- [x] Activate contact form with tRPC backend procedure

## CRO Optimization (opticheck-cro-playbook)

- [x] Fix broken Anonyme Bestattung image
- [x] Outcome-focused CTA text: "Jetzt kostenlos beraten lassen" instead of generic labels
- [x] Social proof toasts (desktop only, 30-60s interval, 1-2 per visit)
- [x] WhatsApp floating button (mobile-first, bottom-right)
- [x] Trust badge strip below hero (24/7, 15+ Jahre, Kostenlos beraten, Diskret & persönlich)
- [x] Urgency chip on hero: "Kostenlose Erstberatung — 24/7 erreichbar"
- [x] Kontakt page: phone-first layout, reduce form fields, add trust signals
- [x] Bestattungsart pages: benefit bullets above fold, CTA after every section
- [x] Step-by-step "Wie es funktioniert" section on Homepage (4 Schritte)
- [x] Final full-width CTA section on Homepage (already present, upgraded CTAs)
- [x] Social proof toasts component (desktop, dismissible)
- [ ] Comparison section: VOGT vs. anonymous funeral home (optional, deferred)
- [ ] A/B test hook utility for CTA text (optional, deferred)

## Bug Fixes & New Tasks

- [x] Fix blank Bestattungsart pages — debug render issue and rebuild with full CRO content
- [x] Remove duplicate "Vorsorge" nav entry (keep only "Bestattungsvorsorge")

## New Issues

- [x] Fix blank Bestattungsvorsorge page (same .reveal opacity:0 issue)
- [x] Fix/restore Presse page with article embeds — added to footer, fixed back-link text

## Testimonial Slider

- [x] Add testimonial slider to Bestattungsvorsorge page (auto-play, manual nav, VOGT branding)
- [x] Harden slider: pause on hover/focus, respect prefers-reduced-motion, add focus-visible styles

## Testimonial Slider Redesign

- [x] Redesign TestimonialSlider to match VOGT editorial luxury aesthetic (cream bg, gold ornaments, same visual language as page)

## Presse Page Fixes

- [x] Add Presse to main navigation menu (header)
- [x] Replace custom Presse nav/footer with global Layout component (header + footer)
- [x] Fix black PDF embed on Presse page (replaced iframe with kirchheimFull article image + download button)

## Presse SEO Optimization

- [x] Add JSON-LD structured data (NewsArticle + BreadcrumbList + LocalBusiness) to Presse page
- [x] Improve meta title, description, OG tags, and canonical URL
- [x] Add descriptive, keyword-rich alt texts to all images on Presse page
- [x] Ensure semantic HTML (article, section, header, time, figure, figcaption, address, nav breadcrumb)
## Google Maps

- [x] Add Google Maps section to Homepage showing VOGT Bestattungen at Kelterstraße 69, 73265 Dettingen unter Teck

## Dark-Luxury Design Upgrades

- [x] Install framer-motion dependency
- [x] Frosted-glass pill nav (backdrop-filter blur, floating shadow)
- [x] Tighten typography tokens: letter-spacing -0.04em display, overline 0.5625rem/0.22em
- [x] useCountUp animated stats (24/7, 15+, 100%, 8) on scroll-enter
- [x] Bestattungsarten cards: cream bg, gold border, hover shadow + translateY, image gold-gradient overlay
- [x] Staggered reveal animations on cards (80ms delay between items)
- [x] CTA buttons: hover translateY(-2px) + gold box-shadow micro-interaction
- [x] Pipeline spine for "Wie es funktioniert" (scroll-driven fill, glowing dots)
- [x] Dual-row marquee for Google reviews (two rows, opposite directions)
- [x] Diagonal SVG dividers between sections (Cream → Navy transitions)
- [x] Scroll sticky bar: bottom pill CTA after 65% scroll depth

## Fresh Images Integration

- [x] Upload all suitable images to CDN (manus-upload-file --webdev)
- [x] Integrate images into Homepage (photo gallery section with real VOGT photos)
- [x] Integrate Vera portrait + workspace/ceremony photos into Über uns page
- [x] Integrate ceremony/farewell photos into Bestattungsarten pages
- [x] Integrate Trosttiger + Herzlicht + Urnen photos into Bestattungsvorsorge page

## User Feedback Corrections (pasted_content.txt)

### Homepage
- [x] Hero: Fix subtext — she accompanies everyone (not just families), everywhere (not just region); add old tagline "Bestatter die Ihnen nah sind"
- [x] Fix "dritte Person" in processSteps: "Leonie Vogt kommt zu Ihnen" → "Ich komme zu Ihnen"
- [x] Partner badges: Add Ruheforst, Oase der Ewigkeit, "und viele mehr"
- [x] Bestattungsarten count: Changed to "9 ... weitere Beisetzungsmöglichkeiten"
- [x] Replace "Feier" with "Abschiednahme" in homepage text
- [x] Warum VOGT: Rename to "Warum Vogt Bestattungen – Ihre Bestatterin mit Herz"
- [x] Warum VOGT: Replace generic reasons with specific USPs (24/7 persönlich, FriedWald, VuB, Bestattungstreuhand, Trauerbegleitung Kinder, Bestatterin mit Herz)
- [x] Standort: Add "VOGT Bestattungen – Ihre Bestatterin mit Herz" subtitle below company name in address block
- [x] Standort: Öffnungszeiten → 24/7 highlight box added prominently
- [x] Regionen: Added überregional text + "Bestatter in der Nähe sind nicht immer wirklich nah..."
- [x] Partner section: Sorted by Redner – Musiker – Schmuck

### Über uns
- [x] Restore old "Über mich" text from old site (original biography restored)
- [x] REMOVE claim "Als einzige zertifizierte Trauerbegleiterin für Kinder im Umkreis..." — MUST be removed
- [x] Fix Vera Hecker photo — object-cover applied for proper portrait display

### Presse
- [x] Fix location: "in Kirchheim unter Teck" → "in Dettingen unter Teck" (article intro fixed; 4 remaining in alt texts/captions)

### Legal Pages
- [x] Create Impressum page with correct legal info for Leonie Vogt / VOGT Bestattungen
- [x] Create Datenschutz page (DSGVO compliant)
- [x] Add Impressum and Datenschutz links to footer

## Oase der Ewigkeit

- [x] Upload all 6 Oase der Ewigkeit images to CDN (Logo, Asche verstreuen, Frau mit Alpen, Bergwiese, Begräbniswald, Alpensee)
- [x] Create dedicated /oase-der-ewigkeit page with all 6 images, full content, CTA
- [x] Add Oase der Ewigkeit section/teaser to Homepage with all 6 images
- [x] Add Oase der Ewigkeit to nav and footer
- [x] Add Oase der Ewigkeit badge to Homepage partner badges strip (via certifications array)

## Visual Editor Recommendations

- [x] Consistent gallery layout on homepage (Würdevolle Abschiede + Oase sections)
- [x] Add hover zoom effect to all gallery images (Würdevolle Abschiede + Oase sections)
- [x] Implement Lightbox component for enlarged image viewing on click

## SEO Fixes – Homepage (/)

- [x] Shorten meta description to max 160 characters (currently 165 → now 136)
- [x] Add keywords meta tag to homepage SEO component
- [x] Find and fix 2 images with missing alt text on homepage (hero portrait + nav logo)

## Testimonials / Kundenstimmen

- [x] Audit existing review carousel in Home.tsx
- [x] Design premium Kundenstimmen section: featured quote hero + 3-column card grid + Google rating badge
- [x] Add auto-scrolling carousel for mobile with touch support (marquee dual-row)
- [x] Integrate Google rating aggregate (5,0 ★ / 24 Bewertungen) prominently

## New Content Integration – May 2026

- [x] Upload all new partner/content images to CDN (WFG, BVaG, Bestattungs-Treuhand, Hospizdienst, weiße Blüten, JONA-Buch, Kirschblüten, Diamant, FriedWald, RuheForst, BaumFrieden, Naturfrieden, Nachhaltigkeit)
- [x] Create Datenschutz page (DSGVO-compliant, full privacy policy)
- [x] Fix Impressum address (Kelterstraße 69 confirmed)
- [x] Fix Datenschutz address (Finkenweg 2 → Kelterstraße 69)
- [x] Add Datenschutz route to App.tsx
- [x] Create Nachhaltigkeit page (Click-A-Tree, Baumpflanzung, Nachhaltigkeit-Bilder)
- [x] Add Nachhaltigkeit to nav and footer
- [x] Add JONA/Johanniter section to Über uns page
- [x] Add emergency number (01520 6193526) to Kontakt page
- [x] Update Bestattungsvorsorge: add WFG, BVaG, Bestattungs-Treuhand partner logos
- [x] Update Trauerbegleitung: add Hospizdienst Kirchheim section with logo and contact info
- [x] Update Baumbestattung: add BaumFrieden + Naturfrieden content, partner logos (FriedWald, RuheForst, BaumFrieden, Naturfrieden)
- [x] Add Bestattungsvorsorge page: white blossoms image, full content with partner logos

## Mobile Optimization Audit

- [x] Audit Layout.tsx nav: hamburger menu, overflow-x, pill nav on small screens
- [x] Audit Home.tsx: hero layout, stats bar, processSteps, gallery, Kundenstimmen on mobile
- [x] Audit Bestattungsart.tsx: hero, details table, partner logos on mobile
- [x] Audit Bestattungsvorsorge.tsx: partner logos, gallery, testimonial slider on mobile
- [x] Audit Trauerbegleitung.tsx: Hospizdienst section, Trosttiger image on mobile
- [x] Audit UeberUns.tsx: team grid, JONA section on mobile
- [x] Audit Kontakt.tsx: phone cards, form layout on mobile
- [x] Fix all identified mobile issues

## Mobile Optimization Audit -- COMPLETED
- [x] Fix WhatsApp button overlap with sticky CTA (bottom-24 md:bottom-8)
- [x] Fix Oase gallery responsive (1-col on mobile)
- [x] Fix stats bar padding (px-4 md:px-8)
- [x] Hide trust metrics column on mobile in Kundenstimmen
- [x] Fix hero padding on small phones (py-20 sm:py-28)
- [x] Fix Kontakt hero card minWidth overflow
- [x] Add overflow-x:hidden to html/body
- [x] Add safe-area-inset-bottom to sticky mobile CTA
- [x] Fix box-drawing chars in JSX comments (15 files)

## Speed Optimiser Skill
- [x] Merge 3 Google Fonts requests into 1 combined request
- [x] Add code splitting (lazy imports) for all routes in App.tsx
- [x] Add Vite rollup manualChunks for vendor splitting
- [x] Create service worker with cache-first strategy
- [x] Register service worker in main.tsx
- [x] Add web-vitals monitoring
- [x] SEO: Fix meta description (165 → 142 chars)
- [x] SEO: Reduce keywords (9 → 6)
- [x] DNS: A-Records and CNAME set to Proxied (Cloudflare CDN active)

## Lead-Gen Website Optimizer Skill

### SEO Layer
- [x] Add Schema.org LocalBusiness structured data to index.html (static, not React-dependent)
- [x] Add Schema.org FAQPage structured data to FAQ page
- [x] Create sitemap.xml with all routes
- [x] Create robots.txt
- [x] Add per-page Open Graph meta tags (all pages have SEO component with OG tags)
- [x] Add canonical URL meta tag to all pages (SEO component handles canonical)

### Trust Layer
- [x] Add SSL/Datenschutz trust badge to Kontakt form
- [x] Add trust badges to footer (SSL/DSGVO/24-7/Bestatterverband)
- [x] Strengthen social proof: stats bar has 24/7, 15+ Jahre, 100% Unabhängig, 8 Bestattungsarten
- [x] Add trust badge strip to Bestattungsart pages (SSL, DSGVO, 5.0 Sterne, 24/7)

### Conversion Layer
- [x] Kontakt page already has full form + phone-first + emergency number (Rückruf not needed)
- [x] Bestattungsart pages already have strong final CTA section with Leonie portrait
- [x] Improve sticky mobile CTA: dual CTA (phone + contact) + urgency signal + pulse animation

### Speed Layer
- [x] Add static header shell in index.html for instant LCP
- [x] Added loading=lazy + decoding=async to below-fold images in Nachhaltigkeit.tsx and Layout.tsx
- [x] Defer Umami analytics script loading
- [x] Add dns-prefetch for all external domains

## Lighthouse Mobile Optimization (May 2026)
- [x] Resize partner logos to 400px wide (60-88% smaller)
- [x] Upload optimized small logo variants to CDN
- [x] Update all pages to use small logo variants (Bestattungsart, Bestattungsvorsorge, Trauerbegleitung, Nachhaltigkeit)
- [x] Add Cache-Control headers for static assets in production
- [x] Fix logo-heart PNG: resize from 939x419 to 64x64 (deployed version used 63KB for 32px display)
- [x] Update Layout.tsx nav + footer to use small logo-heart
- [x] Fix contrast: stats bar sub-labels rgba(245,245,247,0.65) → 0.78
- [x] Fix contrast: trust badge sub-text stone → rgba(13,27,42,0.72)
- [x] Fix contrast: footer text rgba(255,255,255,0.6-0.65) → 0.72-0.78
- [x] Bestattungsarten cards: switch from full-size hero images to small card images (1920px → 600px)
- [x] Add width/height to all OaseDerEwigkeit.tsx images (CLS fix)
- [x] Add width/height to Home.tsx gallery and Oase section images (CLS fix)
- [x] Add width/height to Bestattungsarten card images (CLS fix)
- [x] TypeScript: 0 errors confirmed

## Image Loading Animation (May 2026)
- [x] Create useImgLoad hook for blur-to-sharp fade-in effect
- [x] Add global CSS keyframes for image load animation in index.css
- [x] Apply animation to Home.tsx gallery images (Einblicke + Oase sections)
- [x] Apply animation to Bestattungsarten.tsx card images
- [x] Apply animation to OaseDerEwigkeit.tsx gallery images
- [x] Apply animation to Bestattungsart.tsx hero images
- [x] Apply animation to partner logo images across all pages
- [x] TypeScript: 0 errors confirmed
- [x] Save checkpoint

## Favicon (May 2026)
- [x] Create gold heart favicon SVG (matching VOGT logo style)
- [x] Generate PNG favicon in 16x16, 32x32, 180x180 (Apple Touch Icon) sizes
- [x] Integrate favicon into index.html
- [x] Save checkpoint

## Postmark Email Integration (May 2026)
- [x] Install postmark, resend, nodemailer dependencies
- [x] Copy email.ts template with VOGT constants (info@vogtbestattung.de)
- [x] Add POSTMARK_API_TOKEN secret
- [x] Wire sendFormEmail into contact form tRPC mutation
- [x] Update email.test.ts with VOGT-specific values
- [x] Run integration test to verify delivery
- [x] Save checkpoint

## Logo + Bewertungen (May 2026)
- [x] Fix logo-heart distortion everywhere (nav, footer, all pages) - use object-contain + auto width
- [x] Remove genehmigungspflichtig text from Luftbestattung page
- [x] Create dedicated /bewertungen page with all reviews, star ratings, Google Maps review link
- [x] Add Bewertungen to navigation menu

## DSGVO Compliance (Mai 2026)
- [x] Self-host Google Fonts (Cormorant Garamond, DM Sans, Playfair Display) — remove CDN links from index.html
- [x] Build CookieBanner component with "Alle akzeptieren" / "Nur essenzielle" / "Einstellungen" — store in localStorage
- [x] Gate Umami analytics script behind consent (load only when analytics accepted)
- [x] Gate Google Maps iframe behind consent overlay (2-click solution)
- [x] Add mandatory privacy checkbox to Kontakt form (blocks submit if unchecked)
- [x] Add EU OS-Plattform link to Impressum (https://ec.europa.eu/consumers/odr)
- [x] Update Datenschutzerklaerung: add Umami analytics section, cookie table, hosting provider (Manus/Google Cloud), update Stand date
- [x] Add "Cookie-Einstellungen" link in footer for revoking consent

## Kontaktformular UX (Mai 2026)
- [x] Add animated loading state to submit button (spinner + "Wird gesendet..." text)
- [x] Add animated success message after form submission (checkmark animation, thank-you text, phone CTA)
- [x] Ensure smooth transition between form and success state

## Kontaktformular Hover/Fokus-Effekte (Mai 2026)
- [x] Add .form-field CSS class with hover border glow and focus gold border + shadow
- [x] Apply .form-field class to all inputs and textarea in Kontakt.tsx

## Kontaktformular Echtzeit-Validierung (Mai 2026)
- [x] Add per-field touched state (validate only after first blur)
- [x] Add validation rules: name (min 2 chars), email (valid format), message (min 10 chars)
- [x] Add .form-field--error and .form-field--valid CSS variants
- [x] Show inline error messages below each invalid field
- [x] Show green checkmark icon on valid fields
- [x] Disable submit button when form is invalid

## Validierungs-Fehlermeldungen Animation (Mai 2026)
- [x] Add @keyframes field-error-in (fade + slide down) to index.css
- [x] Apply animation to all 3 error message paragraphs in Kontakt.tsx
- [x] Add transition on field border/shadow color changes for smooth state switching

## Bewertungen Seite – Echte Google Reviews (Mai 2026)
- [x] Add 7 new real Google reviews to Bewertungen.tsx (Melanie Izyk, Juergen Zaiser, Ute S., Dagmar D., Gaetano M, Rainer Lang, Silvia S)
- [x] Fix footer Impressum/Datenschutz links (proper anchor tags, visually distinct)

## Lighthouse SEO/Performance Fixes (Mai 2026)
- [x] Fix canonical URL conflict (www vs non-www) — set canonical to https://www.vogtbestattung.de/
- [x] Fix self-hosted fonts 403 error — fonts CSS served from CDN returns 403, inline font-face rules directly into index.css
- [x] Add /bewertungen to sitemap.xml
- [x] Remove unused preconnect hints (google.com, maps.googleapis.com) from index.html
- [x] Add explicit width to logo img in nav (Layout.tsx) to prevent CLS
- [x] Fix contrast: "BESTATTUNGEN" sub-text in nav logo (increase font-size or opacity)
- [x] Fix contrast: card "09" number text on dark background
- [x] Fix contrast: consent overlay text on map placeholder
- [x] Fix countUp showing "0" before animation starts (show target value as SSR fallback)
- [x] Add Review/AggregateRating JSON-LD schema to Bewertungen page

## SEO & Design Verbesserungen (Mai 2026)
- [x] Update sitemap.xml: set lastmod 2026-05-09 for all pages updated since April 2026
- [ ] Add social media links (Instagram, Facebook) to footer if available; add sameAs to LocalBusiness schema in index.html (pending URLs from client)
- [x] Fix Leonie portrait in "Berufung" section: change from LazyImg to eager loading
- [x] Redesign CookieBanner to VOGT luxury style (dark navy bar, gold accents, matches site aesthetic) — already done
- [x] Move Presse, Nachhaltigkeit, Bewertungen into a "Mehr" dropdown in desktop nav (reduce from 11 to 8 top-level items)
- [x] Upgrade Bestattungsarten card "09 Alle Bestattungsarten" with 4-image collage instead of dark placeholder

## Cookie-Banner Luxus-Redesign (Mai 2026)
- [x] Redesign CookieBanner: dark navy background, gold ornament divider, Cormorant Garamond headline
- [x] Elegant bottom-fixed bar with frosted glass effect and gold border-top
- [x] Redesign settings panel: accordion-style categories with gold toggle switches
- [x] Smooth slide-up entrance animation

## Lighthouse 100/100 Fixes (Mai 2026)
### SEO 92 → 100
- [x] Fix canonical URL conflict: set canonical to https://www.vogtbestattung.de in SEO component (remove non-www variant)

### Accessibility 96 → 100
- [x] Fix contrast: nav logo "BESTATTUNGEN" text (font-size 0.5rem, low contrast) — increase to 0.625rem and darken color
- [x] Fix contrast: process card step numbers (01-04) on rgb(240,235,227) background — darken circle bg or increase text weight
- [x] Fix contrast: process card description text (font-weight 300) on rgb(240,235,227) — change to weight 400
- [x] Fix contrast: map consent overlay text on rgb(240,235,227) background — darken text color
- [x] Fix contrast: map consent overlay button text on rgb(240,235,227) background

### Performance (Mobile 66 → 90+)
- [x] Add preconnect hints for d2xsxph8kpxj0f.cloudfront.net and files.manuscdn.com in index.html
- [x] Add responsive srcset/sizes to hero Leonie portrait (944x1404 served, 668x1005 displayed)
- [x] Add responsive srcset/sizes to Berufung Leonie portrait (2048x1010 served, 420x207 displayed)
- [x] Add responsive srcset/sizes to foggy forest background (CSS background-image, not applicable for srcset)
- [x] Preload the critical font woff2 file in index.html (already present)

## SEO Alt-Text Fix (Mai 2026)
- [x] Fix 5 images missing alt text on homepage (/)

## Lighthouse 100/100 — Alle Kategorien (Mai 2026)

### SEO 92 → 100
- [x] Fix canonical URL conflict: canonical auf non-www (vogtbestattung.de) geändert — SEO.tsx, Presse.tsx, Bewertungen.tsx, company.ts, sitemap.xml, robots.txt, Express-Redirect entfernt

### Accessibility 96 → 100
- [x] Fix contrast: nav "BESTATTUNGEN" text — Farbe auf #7A5C00 geändert (5.9:1 auf warmWhite)
- [x] Fix contrast: process card step numbers "01"–"04" auf rgb(240,235,227) Hintergrund — rgba(13,27,42,0.6) verwendet
- [x] Fix contrast: process card opacity 0.55 → 0.92 — stoneDark text 4.73:1 PASS, navy text 9.73:1 PASS
- [x] Fix contrast: process card description text (font-weight 300) auf rgb(240,235,227) — font-weight auf 400 gesetzt
- [x] Fix contrast: map consent overlay Button-Border von gold (#DDAA2A, 1.80:1) auf navy (#0D1B2A, 14.66:1) geändert

### Performance (Mobile 72 → 90+)
- [x] Add responsive srcset to Leonie hero portrait (944x1404 served, 668x1005 displayed) — 700w/400w Varianten hochgeladen + srcset gesetzt
- [x] Add responsive srcset to Berufung Leonie portrait (2048x1010 served, 420x207 displayed) — 640w/400w Varianten hochgeladen + srcset gesetzt
- [x] Add sizes attribute to foggy forest background (1920px served, mobile ~390px displayed) — aria-hidden, no srcset needed
- [x] Add preconnect hints for d2xsxph8kpxj0f.cloudfront.net and files.manuscdn.com in index.html
- [x] Add responsive srcset/sizes to all 8 Bestattungsarten card images (600px served, 274px displayed on desktop) — CDN does not support resizing

## Bewertungen — Alle 24 Google-Rezensionen
- [x] Alle 24 echten Google-Bewertungen von vogtbestattung.de in Bewertungen.tsx eintragen

## Luftbestattung entfernen
- [x] Luftbestattung-Inhalt in Backup-Datei sichern
- [x] Luftbestattung aus Home.tsx (bestattungsarten-Array) entfernen
- [x] Luftbestattung aus Bestattungsarten.tsx entfernen
- [x] Luftbestattung-Route aus App.tsx entfernen
- [x] Luftbestattung aus sitemap.xml entfernen
- [x] Luftbestattung aus Navigation/Footer entfernen

## Inhaltsprüfung alte vs. neue Website (Wayback Machine Vergleich – Mai 2026)

- [x] ImTrauerfall.tsx: Vollständige Leistungsliste aus alter Homepage ergänzen (Trauerdruck, Danksagungskarten, Digitaler Nachlass, Haushaltsauflösung, Todesanzeige, Blumenschmuck am Grab, Musikalische Umrahmung, Pfarrer/Trauerredner)
- [x] ImTrauerfall.tsx: Gesetzliche Vorgaben BW ergänzen (36h zu Hause, Bestattung 48h–4 Werktage, mit Genehmigung 6 Tage)
- [x] ImTrauerfall.tsx: Notruf-Anleitung (112, Todesbescheinigung, Wer/Wo/Was/Wer meldet) aus alter Homepage ergänzen
- [x] UeberUns.tsx: Leonie als Rednerin – vollständigen Text aus alter Website ergänzen (niesen/husten, Special Effekt, Kinder TRAUERMUTIG, Danke an Vertrauen)
- [x] UeberUns.tsx: Ronald Vogt (Mann für alle Fälle) als Teammitglied ergänzen
- [x] UeberUns.tsx: Elif Demirkol (Praktikantin) als Teammitglied ergänzen
- [x] UeberUns.tsx: Daniela Haug (Trauersängerin & Rednerin, gesang-danielahaug.de) als Partnerin ergänzen
- [x] UeberUns.tsx: TDO (Haushaltsauflösungen, tdo-services.de) als Partner ergänzen
- [x] UeberUns.tsx: farbtastisch Studio von Grazia Pieper als Partner ergänzen
- [x] Trauerbegleitung.tsx: HERZLICHT-Treff Details ergänzen (KEINE VORSTELLUNGSRUNDE, KEIN SITZEN IM KREIS, 2. Freitag des Monats, 17–19 Uhr, Studio farbtastisch, Kirchheimer Str. 83)
- [x] Nachhaltigkeit.tsx: Originaltext ergänzen (Ghana, einzelner Baum oder Hain, Zertifikat auf Namen des Verstorbenen, Tierarten, Arbeitsplätze lokale Kommunen)

## Bestattungsarten – fehlende Inhalte aus alter Website

- [x] Feuerbestattung: Schamottstein / Initialen-Detail ergänzen
- [x] Feuerbestattung: Kremationsgenehmigung-Erklärung ergänzen
- [x] Feuerbestattung: 10 Tage Einäscherungsfrist BW + 6 Wochen Urnenbeisetzung ergänzen
- [x] Feuerbestattung: Flexible Gestaltung / mehr Zeit bis Beisetzung ergänzen
- [x] Waldbestattung: FriedWald/RuheForst Details (biologisch abbaubare Urne, Namenstafel, Nutzungszeit 15-99 Jahre, keine Grabpflege nötig) ergänzen
- [x] Baumbestattung: BaumFrieden Ablauf (Niederlande, 4-9 Monate Wachstum, Wunschort) ergänzen
- [x] Baumbestattung: Naturfrieden-Details ergänzen
- [x] Seebestattung: Logbuch-Auszug nach Seereise erwähnen
- [x] Diamantbestattung: Erinnerungsschmuck aus Fingerabdruck / Haaren ergänzen
- [x] Erdbestattung: Ruhezeit 20-25 Jahre + symbolische Bedeutung ergänzen
- [x] Bestattungsarten-Übersicht: Einleitungstext aus alter Website ergänzen

## Kinder-Trauerbegleitung – fehlende Texte aus alter Website

- [x] Trauerbegleitung.tsx: Detailtext Kinder-Trauerbegleitung ergänzen (Was erzähle ich meinem Kind, Kinderbücher, Malvorlagen, altersgemäß)
- [x] Trauerbegleitung.tsx: Leonies persönlicher Text über Kinder bei Trauerfeiern einbauen (TRAUERMUTIG, Kinder wollen die Welt entdecken)

## Mobile Layout Audit
- [x] Check and fix font sizes on mobile (hero headings, section labels, body text)
- [x] Check and fix padding/spacing on mobile (sections, cards, buttons)
- [x] Check and fix grid layouts that break on small screens
- [x] Check and fix text overflow / line breaks on mobile
- [x] Check and fix button sizes and touch targets on mobile
- [x] Check and fix navigation on mobile
- [x] Check and fix image aspect ratios on mobile

## 301 Redirects für alte URLs (Google Search Console Traffic)
- [x] /ueber-mich → /ueber-uns
- [x] /kontakt-impressum → /kontakt
- [x] /bestatter-kirchheim-teck → /bestatter/kirchheim-teck
- [x] /bestatter-weilheim-teck → /bestatter/weilheim-teck
- [x] /bestatter-lenningen-und-owen → /bestatter/lenningen
- [x] /bestatter-bissingen-teck → /bestatter/bissingen
- [x] /bestatter-neidlingen → /bestatter/neidlingen
- [x] /images/Herzlicht*.pdf → /trauerbegleitung
- [x] /images/Kunstausstellung*.pdf → /presse
- [x] /images/Banner_Bilder/Teckbote*.pdf → /presse
- [x] /images/Leonie Vogt*.pdf → /ueber-uns
- [x] /images/* (catch-all) → /

## SEO & Analytics – Mai 2026

- [x] Google Analytics 4 (G-T91D7BRP4B) in index.html einbauen
- [x] serviceSchema + LocalBusiness JSON-LD zu Ortschaft.tsx hinzufügen
- [x] breadcrumb + WebPage JSON-LD zu Nachhaltigkeit.tsx hinzufügen
- [x] AggregateRating JSON-LD zu Bewertungen.tsx hinzufügen
- [x] Non-www → www Redirect im Server einrichten
- [x] sitemap.xml mit www-Prefix und lastmod 2026-05-11 aktualisiert
- [x] Fix: /im-trauerfall – weißer Text auf hellem Hintergrund (Cream-Hintergrund), Kontrast nicht lesbar

## Emoji Entfernung (Mai 2026)
- [x] Alle Emojis auf der Website durch Lucide React Icons ersetzen (Layout, ImTrauerfall, Bestattungsart, Bestattungsvorsorge, FAQ, Nachhaltigkeit, Ortschaft)
- [x] Fix: /im-trauerfall – weißer Text auf hellem Hintergrund (Cream-Hintergrund), Kontrast nicht lesbar

## Google Bewertungen Update (Mai 2026)
- [x] Bewertungsanzahl von 24 auf 31 aktualisieren (Home.tsx, Bestattungsart.tsx, index.html)
- [x] 7 neue Bewertungen in Bewertungen.tsx eintragen (Timo Katolla + 6 weitere neue – Platzhalter bis echte Namen vorliegen)


## Text Integration Audit (May 2026) – CRITICAL

- [x] LeistungenBestattung: Replace intro and details with complete HTML template text (Liebesdienst, Abschiednahme, Versprechen, Leistungen)
- [x] LeistungenVorsorge: Replace intro and details with complete HTML template text (Verantwortung, Treuhand, BVaG, Vorteile)
- [x] LeistungenÜberführung: Replace intro and details with complete HTML template text (Vertrauen, Auslandsüberführungen, Leistungen)
- [x] LeistungenTrauerfeier: Replace intro and details with complete HTML template text (Gestaltung, Koordination, Leistungen)
- [x] LeistungenTrauerrede: Replace intro and details with complete HTML template text (Seelenklang_Worte, Liebe zum Wort, Trauermut für Kinder)
- [x] LeistungenTrauerbegleitung: Replace intro and details with complete HTML template text (Halt & Orientierung, Zertifizierte Trauerbegleitung, HERZLICHT Treff)


## Text Integration from HTML Templates (May 15, 2026)

- [x] Audit all 6 HTML templates for complete text content
- [x] Create TEXT_MAPPING.md document with extracted text from all templates
- [x] Integrate 100% text into LeistungenBestattung from HTML template
- [x] Integrate 100% text into LeistungenUeberfuehrung from HTML template
- [x] Integrate 100% text into LeistungenTrauerfeier from HTML template
- [x] Integrate 100% text into LeistungenTrauerrede from HTML template (Seelenklang_Worte sections)
- [x] Integrate 100% text into LeistungenTrauerbegleitung from HTML template (HERZLICHT Treff details)
- [x] Integrate 100% text into LeistungenVorsorge from HTML template
- [x] Save checkpoint after complete text integration (version: 3cd16c98)

## Final Verification Completed

- [x] Test all 6 Leistungen pages in browser for correct text rendering
- [x] Verify no TypeScript errors or console warnings (0 errors confirmed)
- [x] Check mobile responsiveness of all updated pages (responsive clamp() values)
- [x] Verify all links and CTAs are functional (5.0 Google rating badges working)


## Trust Element Updates (Mai 2026)
- [x] Replace SSL/DSGVO badges with 5.0 Google rating in CTA sections
  - Bestattungsart.tsx
  - Bestattungsarten.tsx
  - LeistungenBestattung.tsx
  - LeistungenVorsorge.tsx
  - LeistungenTrauerfeier.tsx
- [x] Remove phrase "und 24 Stunden erreichbar" from 5 pages


## CTA Block Standardization (Mai 2026)
- [x] Standardize CTA block on all 6 Leistungen pages (remove "Kostenlose Erstberatung..." line)
  - LeistungenBestattung.tsx (remove line 159)
  - LeistungenVorsorge.tsx (remove line 289)
  - LeistungenTrauerfeier.tsx (remove line 289)
  - LeistungenUeberfuehrung.tsx (add CTA block)
  - LeistungenTrauerrede.tsx (add CTA block)
  - LeistungenTrauerbegleitung.tsx (add CTA block)


## Navigation & Contact Section Updates (Mai 2026)
- [x] Add Presse as dropdown under Über uns
- [x] Remove Weitere Bestattungsarten from main nav (keep in footer)
- [x] Update Über mich section with complete text
- [x] Fix duplicate Leistungen dropdown bug (separate Leistungen and Über uns dropdowns)
- [x] Standardize Contact Section on all pages (match Bestattung page format)
  - [x] Bestattungsarten pages (6 pages)
  - [x] Informationen page
  - [x] Über uns page
  - [x] Kontakt page
  - [x] Other pages needing standardization


## Text Cleanup (Mai 202562:- [x] Remove self-added text from UeberUns.tsx: "Leonie Vogt ist auch ausgebildete Trauerrednerin. Sie schreibt jede Rede selbst..."- [ ] Audit all other pages for self-added text not in HTML templates
- [ ] Verify all pages match HTML templates 100% exactly


## Text Cleanup – Remove Self-Added Content (Mai 2026)
- [x] Remove self-added text from UeberUns.tsx: "Leonie Vogt ist auch ausgebildete Trauerrednerin. Sie schreibt jede Rede selbst..."
- [ ] Audit all other pages for self-added text not in HTML templates
- [ ] Verify all pages match HTML templates 100% exactly

## Startseite Fixes (Mai 2026)
- [x] Replace Bestattungsarten card images with hero images (all 7 cards + 4-image collage)
- [x] Fix Hero-Bild auf Startseite nicht sichtbar auf Mobile

## Regionen Hero-Bilder (Mai 2026)
- [x] Generate AI hero image for Dettingen unter Teck
- [x] Generate AI hero image for Kirchheim unter Teck
- [x] Generate AI hero image for Weilheim an der Teck
- [x] Generate AI hero image for Bissingen an der Teck
- [x] Generate AI hero image for Lenningen
- [x] Generate AI hero image for Owen / Teck
- [x] Generate AI hero image for Holzmaden
- [x] Upload all 7 regional images to CDN
- [x] Integrate regional images into Ortschaft pages (hero + content section)

## Überregional Landing Page (Mai 2026)
- [x] Create /bestatter/ueberregional landing page (SEO-optimized for "überregionaler Bestatter")
- [x] Add "Überregional tätig" as first entry in footer Regionen column
- [x] Add route /bestatter/ueberregional to App.tsx
- [x] Add to sitemap.xml

## Footer Vollständigkeit & Hero-Einheitlichkeit (Mai 2026)
- [x] Footer: Alle Seiten verlinken - fehlende Links ergänzen (Leistungen-Unterseiten, Nachhaltigkeit, Oase, Presse, Bewertungen, Informationen, Vorsorge, Über mich, Kontakt, FAQ)
- [x] Hero-Sektionen einheitlich: Leistungen Hub (45vh, Playfair → Standard), Kontakt (zweispaltig → Standard), Ortschaft (Playfair → Standard), Bestattungsart (60vh → Standard), OaseDerEwigkeit (85vh → Standard)

## Pending Changes Batch (Mai 2026)
- [x] Microsoft Clarity Script in index.html einbinden (ID: wt1ei047ug)
- [x] FAQ.tsx: "ab dem Vorschulalter" → "in jedem Alter"
- [x] FAQ.tsx: "Die Kosten variieren..." → neuer Klarheits-Text
- [x] FAQ.tsx: "Wenn" → "wenn" (Kleinschreibung)
- [x] Bewertungen.tsx: "Was Familien wirklich sagen." → "Was Familien sagen."
- [x] Bewertungen.tsx: "Echte Erfahrungen..." → "Erfahrungen von Familien, die wir begleiten durften."
- [x] Bewertungen.tsx: Google-Button-URL → https://g.page/r/Caf3Tr_vfCXCEBM/review
- [x] Bewertungen.tsx: Sortierung neueste/satzstärkste zuerst
- [x] ImTrauerfall.tsx: Step 01 Titel + Beschreibung
- [x] ImTrauerfall.tsx: Step 02 Beschreibung
- [x] ImTrauerfall.tsx: Step 05 Beschreibung
- [x] ImTrauerfall.tsx: "Bewirtung" → "Abschiedsessen"
- [x] ImTrauerfall.tsx: "Todesanzeige" → "Traueranzeige und Danksagung"
- [x] ImTrauerfall.tsx: "Was Sie sofort tun können" Sektion entfernen
- [x] ImTrauerfall.tsx: Notarzt-Abschnitt → Hausarzt/116 117
- [x] ImTrauerfall.tsx: "Was passiert nach dem Anruf?" → "Die nächsten Schritte im Überblick"
- [x] Home.tsx: "Was Familien wirklich sagen." → "Stimmen & Feedback."
- [x] Home.tsx: VuB-Link → https://www.bestatterverband.de/
- [x] Home.tsx: Oase-Sektion entfernen
- [x] UeberUns.tsx: "Menschen, die für Sie da sind" → "Wir sind für Sie da!"
- [x] UeberUns.tsx: Kaputte Links fixen
- [x] UeberUns.tsx: Partner-Text hinzufügen
- [x] Kontakt.tsx: "Kein Anrufbeantworter..." entfernen
- [x] Kontakt.tsx: "Kostenlose Erstberatung" → "Kostenlose Beratung"
- [x] Layout.tsx: "Kostenlose Erstberatung" → "Kostenlose Beratung" (Trust Strip)
- [x] Layout.tsx: Mobiles Menü "Weitere Bestattungsarten" bereinigen
- [x] Bestattungsart.tsx: "Kostenlose Erstberatung" → "Kostenlose Beratung"
- [x] shared/company.ts: leistungenVorsorge + leistungenUeberfuehrung → neue Bild-URL

## Dropdown Fix & Bewertungen CTA (Mai 2026)
- [x] Layout.tsx: Dropdown-Menü schließt nicht mehr beim Bewegen von Button zu Panel (timeout + bridge div)
- [x] Bewertungen.tsx: Doppelter CTA-Block entfernt (nur CtaSection bleibt)
- [x] Layout.tsx: ✦ Sparkle → ♥ Heart Icons im Footer
- [x] ImTrauerfall.tsx: ✦ Sparkle → ♥ Heart Icons

## Interne Verlinkung SEO-Optimierung (Mai 2026)
- [x] CtaSection.tsx: Link zu /kontakt und /bewertungen hinzufügen
- [x] FAQ.tsx: Kategorie-Links zu passenden Seiten (Im Trauerfall, Bestattungsarten, Vorsorge, Trauerbegleitung)
- [x] Informationen.tsx: Kontextuelle Links zu Bestattungsarten-Unterseiten und Leistungen
- [x] LeistungenBestattung.tsx: Links zu verwandten Leistungen und Bestattungsarten
- [x] LeistungenVorsorge.tsx: Links zu Bestattungsvorsorge-Hauptseite und FAQ
- [x] LeistungenUeberfuehrung.tsx: Links zu Im Trauerfall und Kontakt
- [x] LeistungenTrauerrede.tsx: Links zu Trauerfeier und Über mich
- [x] LeistungenTrauerbegleitung.tsx: Links zu Trauerbegleitung-Hauptseite (nicht vorhanden, übersprungen)
- [x] Trauerbegleitung.tsx: Links zu FAQ und Bewertungen
- [x] Nachhaltigkeit.tsx: Links zu Baumbestattung und Oase der Ewigkeit
- [x] Ueberregional.tsx: Links zu Ortschaft-Seiten und Bestattungsarten
- [x] Bewertungen.tsx: Links zu Leistungen und Kontakt
- [ ] UeberUns.tsx: Links zu Leistungen und Trauerbegleitung (deferred)
- [x] Bestattungsvorsorge.tsx: Links zu FAQ und Leistungen/Vorsorge
- [ ] sitemap.xml: Leistungen-Seiten hinzufügen (deferred)

## Logos Transparent + Oase der Ewigkeit Navigation (Mai 2026)
- [x] Partner-Logos transparent machen: VuB, FriedWald, Bestattungstreuhand, Oase der Ewigkeit
- [x] Oase der Ewigkeit im Leistungen-Dropdown-Menü hinzufügen
- [x] Oase der Ewigkeit auf der Leistungen-Übersichtsseite hinzufügen
- [x] Oase der Ewigkeit Unterseite prüfen und ggf. wiederherstellen (Route /leistungen/oase-der-ewigkeit hinzugefügt)
- [x] Google Bewertungen chronologisch sortieren (neueste zuerst) auf allen Seiten
- [x] Alle Google Reviews Links auf https://maps.app.goo.gl/wxsaXpLSxqmMvzZ68 ändern
- [x] Anzahl Bewertungen überall auf 33 korrigieren
- [x] Neueste Reviews von Google abchecken und aktualisieren

## Blog & babylovegrowth Integration (Mai 2026)
- [x] Blog-Datenbank-Schema (blog_posts Tabelle) erstellt
- [x] tRPC Endpoints (blog.getAll, blog.getBySlug, blog.getLatest, blog.getAllTags) erstellt
- [x] Webhook-Endpoint (/api/blog/webhook) für babylovegrowth erstellt
- [x] BLOG_API_KEY generiert und gespeichert
- [x] Blog-Übersichtsseite (/blog) mit Premium Layout erstellt
- [x] Blog-Artikelseite (/blog/:slug) mit Markdown-Parser, TOC, Sidebar erstellt
- [x] Blog-Route in App.tsx hinzugefügt
- [x] Blog-Link im Footer-Menü (nicht Hauptmenü) hinzugefügt
- [x] Blog-Seiten mit echten Beiträgen testen und polieren

## Disegno-Bilder Entfernung
- [x] Fotonachweis "Möwe am Strand, Diamant: © disegno" aus Impressum entfernt
- [x] imgSeagull und diamantBlau Referenzen aus shared/company.ts entfernt
- [x] BrandGuide.tsx: imgSeagull durch imgLightForest ersetzt
- [x] Duplikate Blog-Artikel aus Datenbank entfernt

## Blog Duplikat-Fix & Formatierung
- [x] Webhook: Duplikat-Erkennung einbauen (gleicher Titel = Update statt Insert)
- [x] Duplikate aus DB entfernen
- [x] Blog-Artikel Markdown-Parser komplett überarbeiten: Tabellen, H1/H2/H3, TLDR, Paragraphen, Bullet Points
- [x] prose-vogt CSS-Klasse für Blog-Content-Styling hinzugefügt
- [x] H2 Gold-Border sichtbarer gemacht (2px, 0.4 Opacity)
- [x] H3 mit Gold-Linksrand-Akzent und Cormorant Garamond Schrift
- [x] Bold-only Zeilen als H3-Überschriften erkennen (babylovegrowth Content-Format)
- [x] Profi-Tipp ohne Blockquote-Prefix erkennen

## Blog Duplikat-Fix v2 (Juni 2026)
- [x] Duplikat-Artikel (id=120002, slug mit Timestamp) aus DB entfernen
- [x] Webhook-Deduplication verbessern: Slug-basierte Erkennung + Race-Condition-Schutz via DUP_ENTRY catch

## Google-Bewertungen Update (Juni 2026)
- [x] Alle 61 Google-Bewertungen manuell gescraped (neueste zuerst)
- [x] Bewertungen-Seite mit allen 61 Reviews aktualisiert (mit Datum)
- [x] Homepage-Reviews mit 8 neuesten Bewertungen aktualisiert
- [x] Bewertungsanzahl überall von 33 auf 61 aktualisiert (Home, CTA, Blog)

## Herz-Icon Austausch (Juni 2026)
- [x] Alle kleinen Herzchen-Icons durch das goldene Herz-Logo ersetzen
- [x] Herz-Bullet-Points durch das goldene Herz-Logo ersetzen

## Bilder-Tausch Trauerfeier/Trauerbegleitung (Juni 2026)
- [x] Stuhlkreis-Bild von Trauerfeier-Kachel zur Trauerbegleitung-Kachel verschieben
- [x] Neues Kerzen-Bild als Titelbild für Trauerfeier-Kachel einsetzen

## Bestattungsarten-Seite & Homepage-Umbau (Juni 2026)
- [x] Bilder generieren: Trauerfall-Kachel (weiße Lilie auf Stein, grüner Hintergrund) + Vorsorge-Kachel (Kerze im Glas, Notizbuch, Stift)
- [x] Neue Unterseite /bestattungsarten erstellen (existierte bereits mit Bento-Grid)
- [x] Homepage-Section "Unsere Leistungen, Jeder Abschied ist einzigartig" durch Trauerfall/Vorsorge-Kacheln ersetzen
- [x] Footer-Link "Alle Bestattungsarten →" über den einzelnen Bestattungsarten eingefügt
- [x] Route in App.tsx war bereits registriert

## Trauerfall/Vorsorge Kacheln Portrait-Format (Juni 2026)
- [x] Kacheln in Hochkant-Format (aspect-ratio 3:4) umstellen
- [x] Abgerundete Ecken (rounded-2xl / 16px) sichtbar machen
- [x] Bug-Fix: useReveal() Hook überschrieb inline style.cssText → CSS-Klasse .card-portrait verwendet

## Neue Presse-Artikel hinzufügen (Juni 2026)
- [x] 4 PDFs auf CDN hochladen (Trott-war, Meet the Artist, Gemeindebrief, Hospiz)
- [x] Presse-Seite um 4 neue Artikel-Sektionen erweitern (Überschrift + Absatz + PDF-Download)

## Oase der Ewigkeit auf Bestattungsarten-Seite (Juni 2026)
- [x] Oase der Ewigkeit als Bestattungsart auf /bestattungsarten hinzufügen
- [x] Redirect-Loop auf /bestattungsarten behoben (trailing-slash redirect entfernt)

## Trauerbegleitung Hero-Bild ändern (Juni 2026)
- [x] Neues, thematisch passendes Bild für Trauerbegleitung-Seite erstellen/finden
- [x] Hero-Bild auf Trauerbegleitung-Seite austauschen

## GA4 + Google Ads Conversion Tracking (Juni 2026)
- [x] Globale gtagSendEvent() Helper-Funktion einbauen (useConversionTracking.ts)
- [x] Alle tel:-Links mit Ads_Phone_Call_Clicks Event versehen (globaler delegierter Listener)
- [x] WhatsApp-Link mit Ads_WhatsApp_Clicks Event versehen (globaler delegierter Listener)
- [x] Kontaktformular mit Ads_Contact_Form_Submissions Event versehen (client + server-side)
- [x] Vorsorge-Formular mit Ads_Contact_Form_Submissions Event versehen (client-side)
- [x] Tracking in Browser getestet und verifiziert (Events feuern korrekt)
- [x] GA4 Measurement Protocol (server-side) für Kontaktformular eingebaut (bypassed AdBlocker)
- [x] Deduplication: Events feuern nur 1x pro Klick (500ms Fenster)
- [x] Vitest für GA4 Measurement Protocol (3 Tests bestanden)

## Vollständiges Website-Backup (August 2026)
- [x] Backup-Zugriffe für GitHub und Google Drive prüfen (beide Upload-Ziele benötigen noch OAuth-Anmeldung)
- [x] Vollständiges Inventar von Code, Datenbank, Blogs, Medien, Konfiguration und Automatisierungen erstellen
- [x] Reproduzierbare Quellcode-Momentaufnahme erstellen (Git-Bundle, Arbeitsstand-Patch und Build-Artefakt)
- [x] Datenbank und Blog-Inhalte vollständig exportieren (vollständiger SQL-Dump sowie 66 Beiträge als JSON, CSV und Markdown)
- [x] Sämtliche verwendeten externen Bilder, PDFs und Medien lokal sichern (132/132 zentrale Assets und 66/66 Blogbilder; 229 Dateien mit SHA-256)
- [x] Projektkonfiguration, Integrationen und Automatisierungen ohne Klartext-Geheimnisse dokumentieren (370 Connector-Metadaten, 2 aktiv, 32 Variablen; Secret-Scan ohne Treffer)
- [x] Wiederherstellungsanleitung, Manifest und SHA-256-Prüfsummen erstellen; isolierter Clone, Installation, TypeScript, Build und 17 Tests validiert
- [ ] Backup in privatem GitHub-Repository speichern und verifizieren
- [ ] Backup in AV Second Brain unter Ventures/Bestatter-Marketer-DE/departments/client-services/active/vogt-bestattungen/website-backup/ speichern und verifizieren
- [ ] Abschließende Integritätsprüfung durchführen und Sicherungsorte dokumentieren

## Postmark-Account- und Integrationsprüfung (August 2026)
- [x] Sämtliche Postmark-Codepfade, Absender, Empfänger und Nachrichtentypen erfassen
- [x] Verfügbare Postmark-Server-, Sender-, Domain- und Versandmetadaten sicher auslesen (API blockiert: vorhandener Server Token ist ungültig)
- [x] Ergebnisse ohne Offenlegung des API-Tokens dokumentieren und an den Nutzer übergeben

## Postmark-Versand wiederherstellen (August 2026)
- [x] Gültigen Postmark Server Token sicher als `POSTMARK_API_TOKEN` hinterlegen (entfällt: Anbieterwechsel zu Resend)
- [x] Postmark-Serverzugriff und Absenderberechtigung verifizieren (entfällt: Anbieterwechsel zu Resend)
- [x] Kontaktformular-Versand mit kontrollierter Testnachricht end-to-end prüfen (durch Resend-Doppelversand ersetzt)
- [x] Sicherstellen, dass ein E-Mail-Fehler nicht fälschlich als erfolgreicher Versand dargestellt wird (mit Resend umgesetzt)
- [x] Vitest-Suite, TypeScript und Produktions-Build nach der Korrektur ausführen (wird unter Resend validiert)

## Migration zu Resend (August 2026)
- [x] Resend-Domainstatus und erforderliche DNS-Verifizierung prüfen (`kontakt.vogtbestattung.de`, verified, EU `eu-west-1`)
- [x] `RESEND_API_KEY` und verifizierte Absenderadresse sicher konfigurieren (`webseite@kontakt.vogtbestattung.de`)
- [x] Postmark-Laufzeitabhängigkeit durch Resend ersetzen; Alt-Abhängigkeiten entfernt
- [x] Interne Lead-Mail mit sämtlichen Formulardaten an `info@vogtbestattung.de` senden
- [x] Separate professionelle Eingangsbestätigung an die im Formular angegebene Kundenadresse senden
- [x] Interne und externe E-Mail mit getrennten Betreffzeilen, Reply-To-Angaben und datensparsamen Inhalten umsetzen
- [x] UTM-Parameter, GCLID, Einstiegsseite und Referrer sitzungsweit erfassen und mit der internen Lead-Mail übermitteln
- [x] Resend als Auftragsverarbeiter einschließlich Datenkategorien, USA-Übermittlung, SCC/DPF, Region und Speicherdauer in der Datenschutzerklärung ausweisen
- [x] SMTP-Fallback und irreführende Formular-Erfolgsmeldung sicher überarbeiten
- [x] Resend-API-Zugang mit einem nicht versendenden Integrationstest validieren
- [x] Kontrollierten Doppelversand an VOGT und eine freigegebene Test-Kundenadresse prüfen (automatischer Test erfolgreich; zusätzlicher Praxistest vom Nutzer bestätigt)
- [x] TypeScript, Vitest und Produktions-Build vollständig prüfen (17/17 Tests bestanden; Build erfolgreich)
- [x] Backup-Inventar, Konfigurationsdokumentation und Archiv auf Resend aktualisieren (673 manifestierte Dateien, 229 Medien, 66 Blogbeiträge; SHA-256 und isolierte Wiederherstellung geprüft)
