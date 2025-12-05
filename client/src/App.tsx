import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Pages
import Home from "./pages/Home";
import Collections from "./pages/Collections";
import CollectionDetail from "./pages/CollectionDetail";
import ProductDetail from "./pages/ProductDetail";
import Assistant from "./pages/Assistant";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

// Catalog Pages
import CatalogIntro from "./pages/catalog/CatalogIntro";
import CatalogPortal from "./pages/catalog/CatalogPortal";
import CatalogSet from "./pages/catalog/CatalogSet";
import CustomizationStudio from "./pages/catalog/CustomizationStudio";

// Quantum AI Pages
import QuantumAssistant from "./pages/QuantumAssistant";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminUsers from "./pages/admin/AdminUsers";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/koleksiyonlar" component={Collections} />
      <Route path="/koleksiyon/:slug" component={CollectionDetail} />
      <Route path="/urun/:slug" component={ProductDetail} />
      <Route path="/asistan" component={Assistant} />
      <Route path="/hakkimizda" component={About} />
      
      {/* Digital Catalog Routes */}
      <Route path="/catalog" component={CatalogIntro} />
      <Route path="/catalog/portal" component={CatalogPortal} />
      <Route path="/catalog/set/:slug" component={CatalogSet} />
      <Route path="/catalog/customize" component={CustomizationStudio} />
      
      {/* Quantum AI Routes */}
      <Route path="/quantum-assistant" component={QuantumAssistant} />
      
      {/* Protected Routes */}
      <Route path="/siparis" component={Checkout} />
      <Route path="/siparislerim" component={Orders} />
      <Route path="/siparis/:orderNumber" component={OrderDetail} />
      
      {/* Admin Routes */}
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/siparisler" component={AdminOrders} />
      <Route path="/admin/urunler" component={AdminProducts} />
      <Route path="/admin/kullanicilar" component={AdminUsers} />
      
      {/* Fallback */}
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
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
