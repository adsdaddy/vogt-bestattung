import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import BrandGuide from "./pages/BrandGuide";
import Presse from "./pages/Presse";
import Strategie from "./pages/Strategie";

function Router() {
  return (
    <Switch>
      <Route path="/" component={BrandGuide} />
      <Route path="/brand-guide" component={BrandGuide} />
      <Route path="/presse" component={Presse} />
      <Route path="/presse/kirchheimerleben" component={Presse} />
      <Route path="/strategie" component={Strategie} />
      <Route component={BrandGuide} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
