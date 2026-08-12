import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import AdminBanner from "./components/AdminBanner";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import ForSale from "./pages/ForSale";
import Admin from "./pages/Admin";
import TermsAndConditions from "./pages/TermsAndConditions";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Index} />
      <Route path="/services" component={Services} />
      <Route path="/for-sale" component={ForSale} />
      <Route path="/contact" component={Contact} />
      <Route path="/admin" component={Admin} />
      <Route path="/terms-and-conditions" component={TermsAndConditions} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <ScrollToTop />
          <AdminBanner />
          <Navbar />
          <Router />
          <Footer />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
