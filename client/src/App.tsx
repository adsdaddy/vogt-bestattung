import { Toaster } from "@/components/ui/sonner";
import { HelmetProvider } from "react-helmet-async";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Internal tools
import BrandGuide from "./pages/BrandGuide";
import Presse from "./pages/Presse";
import Strategie from "./pages/Strategie";
import NotFound from "./pages/NotFound";

// Main website pages
import Home from "./pages/website/Home";
import UeberUns from "./pages/website/UeberUns";
import ImTrauerfall from "./pages/website/ImTrauerfall";
import Vorsorge from "./pages/website/Vorsorge";
import Trauerbegleitung from "./pages/website/Trauerbegleitung";
import Kontakt from "./pages/website/Kontakt";
import FAQ from "./pages/website/FAQ";
import Ortschaft from "./pages/website/Ortschaft";
import Bestattungsarten from "./pages/website/Bestattungsarten";
import Bestattungsart from "./pages/website/Bestattungsart";
import Bestattungsvorsorge from "./pages/website/Bestattungsvorsorge";
import OaseDerEwigkeit from "./pages/website/OaseDerEwigkeit";
import Nachhaltigkeit from "./pages/website/Nachhaltigkeit";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      {/* ── MAIN WEBSITE ─────────────────────────────────────────── */}
      <Route path="/" component={Home} />
      <Route path="/ueber-uns" component={UeberUns} />
      <Route path="/im-trauerfall" component={ImTrauerfall} />
      <Route path="/vorsorge" component={Vorsorge} />
      <Route path="/bestattungsvorsorge" component={Bestattungsvorsorge} />
      <Route path="/oase-der-ewigkeit" component={OaseDerEwigkeit} />
      <Route path="/nachhaltigkeit" component={Nachhaltigkeit} />
      <Route path="/impressum" component={Impressum} />
      <Route path="/datenschutz" component={Datenschutz} />
      <Route path="/trauerbegleitung" component={Trauerbegleitung} />
      <Route path="/kontakt" component={Kontakt} />
      <Route path="/faq" component={FAQ} />

      {/* ── BESTATTUNGSARTEN ──────────────────────────────────────── */}
      <Route path="/bestattungsarten" component={Bestattungsarten} />
      <Route path="/bestattungsarten/:art" component={Bestattungsart} />
      {/* ── LOCAL LANDING PAGES ──────────────────────────────────── */}
      <Route path="/bestatter/:ort" component={Ortschaft} />

      {/* ── INTERNAL TOOLS ───────────────────────────────────────── */}
      <Route path="/brand-guide" component={BrandGuide} />
      <Route path="/presse" component={Presse} />
      <Route path="/presse/kirchheimerleben" component={Presse} />
      <Route path="/strategie" component={Strategie} />

      {/* ── 404 ──────────────────────────────────────────────────── */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <ThemeProvider defaultTheme="light">
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
