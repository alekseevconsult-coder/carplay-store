import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QuickPurchaseProvider } from "@/components/QuickPurchase";
import Catalog from "@/pages/Catalog";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import BlogModern from "./pages/BlogModern";
import AdminPanel from "./pages/AdminPanel";
import { CartPage, CheckoutPage, FloatingCartButton } from "./components/ShoppingCart";
import HomeVariantA from "./pages/HomeVariantA";
import HomeVariantB from "./pages/HomeVariantB";
import HomeVariantC from "./pages/HomeVariantC";
import Research from "./pages/Research";
import DesignSelector from "./pages/DesignSelector";
import NotFound from "@/pages/NotFound";
import ProductDetail from "@/pages/ProductDetail";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CyberBackground } from "./components/CyberBackground";
import { CompatibilityChecker } from "./components/CompatibilityChecker";
import { SocialProofToast } from "./components/ConversionBoosters";
import { AISalesChat } from "./components/AISalesChat";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/cart" component={CartPage} />
      <Route path="/checkout" component={CheckoutPage} />
      <Route path="/design-selector" component={DesignSelector} />
      <Route path="/research" component={Research} />
      <Route path="/variant-a" component={HomeVariantA} />
      <Route path="/variant-b" component={HomeVariantB} />
      <Route path="/variant-c" component={HomeVariantC} />      <Route path="/catalog" component={Catalog} />
      <Route path="/product/:id" component={ProductPage} />      <Route path="/product/:id" component={ProductDetail} />
      <Route path="/blog" component={BlogModern} />
      <Route path="/blog/:id" component={BlogPost} />
      <Route path="/admin" component={AdminPanel} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
      
      {/* Floating Cart Button */}
      <FloatingCartButton />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <QuickPurchaseProvider>
        <TooltipProvider>
          <CyberBackground />
          <Toaster />
          <Router />
          <CompatibilityChecker />
          <SocialProofToast />
          <AISalesChat />
        </TooltipProvider>
        </QuickPurchaseProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
