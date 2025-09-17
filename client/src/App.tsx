import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import SalesLanding from "@/pages/sales-landing";
import Products from "@/pages/products";
import ProductDetail from "@/pages/product-detail";
import Checkout from "@/pages/checkout";
import StripeCheckout from "@/pages/stripe-checkout";
import OrderSuccess from "@/pages/order-success";
import StaffPanel from "@/pages/staff-panel";
import StaffLogin from "@/pages/staff-login";
import Login from "@/pages/login";
import Register from "@/pages/register";
import Account from "@/pages/account";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={SalesLanding} />
      <Route path="/products" component={Products} />
      <Route path="/products/:category" component={Products} />
      <Route path="/product/:slug" component={ProductDetail} />
      <Route path="/checkout" component={StripeCheckout} />
      <Route path="/order-success" component={OrderSuccess} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/account" component={Account} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/staff-panel" component={StaffPanel} />
      <Route path="/staff/login" component={StaffLogin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
