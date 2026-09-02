import { Toaster } from "@/components/ui/sonner";
import { HelmetProvider } from "react-helmet-async";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, useLocation } from "wouter";
import { useEffect } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { lazy, Suspense } from "react";
import CookieBanner from "./components/CookieBanner";
import { useAnalyticsConsent } from "./hooks/useAnalyticsConsent";
import { initGlobalConversionTracking } from "./hooks/useConversionTracking";
import { captureLeadAttribution } from "./lib/attribution";

// Eagerly loaded: Home is the most critical page (LCP)
import Home from "./pages/website/Home";
import NotFound from "./pages/NotFound";

// Lazy-loaded: all other pages split into separate chunks
const UeberUns = lazy(() => import("./pages/website/UeberUns"));
const ImTrauerfall = lazy(() => import("./pages/website/ImTrauerfall"));
const Vorsorge = lazy(() => import("./pages/website/Vorsorge"));
const Trauerbegleitung = lazy(() => import("./pages/website/Trauerbegleitung"));
const Kontakt = lazy(() => import("./pages/website/Kontakt"));
const FAQ = lazy(() => import("./pages/website/FAQ"));
const Ortschaft = lazy(() => import("./pages/website/Ortschaft"));
const Bestattungsarten = lazy(() => import("./pages/website/Bestattungsarten"));
const Bestattungsart = lazy(() => import("./pages/website/Bestattungsart"));
const Bestattungsvorsorge = lazy(() => import("./pages/website/Bestattungsvorsorge"));
const OaseDerEwigkeit = lazy(() => import("./pages/website/OaseDerEwigkeit"));
const Nachhaltigkeit = lazy(() => import("./pages/website/Nachhaltigkeit"));
const Bewertungen = lazy(() => import("./pages/website/Bewertungen"));
const Leistungen = lazy(() => import("./pages/website/Leistungen"));
const LeistungenBestattung = lazy(() => import("./pages/website/LeistungenBestattung"));
const LeistungenVorsorge = lazy(() => import("./pages/website/LeistungenVorsorge"));
const LeistungenUeberfuehrung = lazy(() => import("./pages/website/LeistungenUeberfuehrung"));
const LeistungenTrauerfeier = lazy(() => import("./pages/website/LeistungenTrauerfeier"));
const LeistungenTrauerrede = lazy(() => import("./pages/website/LeistungenTrauerrede"));
const LeistungenTrauerbegleitung = lazy(() => import("./pages/website/LeistungenTrauerbegleitung"));
const Informationen = lazy(() => import("./pages/website/Informationen"));
const Ueberregional = lazy(() => import("./pages/website/Ueberregional"));
const Blog = lazy(() => import("./pages/website/Blog"));
const BlogArticle = lazy(() => import("./pages/website/BlogArticle"));
const Impressum = lazy(() => import("./pages/Impressum"));
const Datenschutz = lazy(() => import("./pages/Datenschutz"));

// Internal tools — lazy loaded (not public-facing)
const BrandGuide = lazy(() => import("./pages/BrandGuide"));
const Presse = lazy(() => import("./pages/Presse"));
const Strategie = lazy(() => import("./pages/Strategie"));

// Scroll to top on every route change
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);
  return null;
}

// Minimal loading fallback — invisible spinner to avoid layout shift
function PageLoader() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-[#C9A84C] border-t-transparent animate-spin" />
    </div>
  );
}

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        {/* -- MAIN WEBSITE ------------------------------------------- */}
        <Route path="/" component={Home} />
        <Route path="/ueber-mich" component={UeberUns} />
        <Route path="/im-trauerfall" component={ImTrauerfall} />
        <Route path="/vorsorge" component={Vorsorge} />
        <Route path="/bestattungsvorsorge" component={Bestattungsvorsorge} />
        <Route path="/oase-der-ewigkeit" component={OaseDerEwigkeit} />
        <Route path="/leistungen/oase-der-ewigkeit" component={OaseDerEwigkeit} />
        <Route path="/nachhaltigkeit" component={Nachhaltigkeit} />
        <Route path="/impressum" component={Impressum} />
        <Route path="/datenschutz" component={Datenschutz} />
        <Route path="/trauerbegleitung" component={Trauerbegleitung} />
        <Route path="/kontakt" component={Kontakt} />
        <Route path="/faq" component={FAQ} />
        <Route path="/bewertungen" component={Bewertungen} />

        {/* -- BESTATTUNGSARTEN ---------------------------------------- */}
        <Route path="/bestattungsarten" component={Bestattungsarten} />
        <Route path="/bestattungsarten/:art" component={Bestattungsart} />

        {/* -- LEISTUNGEN -------------------------------------------- */}
        <Route path="/leistungen" component={Leistungen} />
        <Route path="/leistungen/bestattung" component={LeistungenBestattung} />
        <Route path="/leistungen/vorsorge" component={LeistungenVorsorge} />
        <Route path="/leistungen/ueberfuehrung" component={LeistungenUeberfuehrung} />
        <Route path="/leistungen/trauerfeier" component={LeistungenTrauerfeier} />
        <Route path="/leistungen/trauerrede" component={LeistungenTrauerrede} />
        <Route path="/leistungen/trauerbegleitung" component={LeistungenTrauerbegleitung} />
        <Route path="/informationen" component={Informationen} />

        {/* -- LOCAL LANDING PAGES ------------------------------------ */}
        <Route path="/bestatter/ueberregional" component={Ueberregional} />
        <Route path="/bestatter/:ort" component={Ortschaft} />

        {/* -- BLOG --------------------------------------------------- */}
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogArticle} />

        {/* -- INTERNAL TOOLS ----------------------------------------- */}
        <Route path="/brand-guide" component={BrandGuide} />
        <Route path="/presse" component={Presse} />
        <Route path="/presse/kirchheimerleben" component={Presse} />
        <Route path="/strategie" component={Strategie} />

        {/* -- 404 ---------------------------------------------------- */}
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  useAnalyticsConsent();
  // Initialize global click listener for tel:/WhatsApp conversion tracking
  useEffect(() => {
    initGlobalConversionTracking();
    captureLeadAttribution();
  }, []);
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <ThemeProvider defaultTheme="light">
          <TooltipProvider>
            <Toaster />
            <CookieBanner />
            <ScrollToTop />
            <Router />
          </TooltipProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
