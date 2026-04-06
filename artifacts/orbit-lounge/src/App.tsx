import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/lib/CartContext";
import { ThemeProvider } from "@/lib/ThemeContext";

import Layout from "@/components/layout/Layout";
import WelcomeModal from "@/components/ui/WelcomeModal";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

import Home from "@/pages/home";
import About from "@/pages/about";
import Menu from "@/pages/menu";
import Order from "@/pages/order";
import TrackOrder from "@/pages/track";
import Reserve from "@/pages/reserve";
import Reviews from "@/pages/reviews";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/menu" component={Menu} />
        <Route path="/order" component={Order} />
        <Route path="/track/:id" component={TrackOrder} />
        <Route path="/reserve" component={Reserve} />
        <Route path="/reviews" component={Reviews} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <CartProvider>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
              <WelcomeModal />
              <WhatsAppButton />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </CartProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
