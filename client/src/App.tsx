import { Analytics, type BeforeSendEvent } from "@vercel/analytics/react";
import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/home";
import Products from "@/pages/products";
import RequestQuote from "@/pages/request-quote";
import ProductDetail from "@/pages/product-detail";
import OrderSuccess from "@/pages/order-success";
import Pay from "@/pages/pay";
import Terms from "@/pages/terms";
import Privacy from "@/pages/privacy";
import NotFound from "@/pages/not-found";

import StarlinkRoofMounts from "@/pages/solutions/starlink-roof-mounts";
import Telecom5gSmallCell from "@/pages/solutions/telecom-5g-small-cell";

import DefenceTactical from "@/pages/solutions/defence-tactical";

import WindLoadingCharts from "@/pages/technical/wind-loading-charts";
import InstallationGuides from "@/pages/technical/installation-guides";

function beforeSendAnalyticsEvent(event: BeforeSendEvent) {
  const url = event.url.split(/[?#]/, 1)[0];
  if (url.includes("/order-success")) return null;

  return { ...event, url };
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products" component={Products} />
      <Route path="/request-quote" component={RequestQuote} />
      <Route path="/product/:slug" component={ProductDetail} />
      <Route path="/order-success" component={OrderSuccess} />
      <Route path="/pay" component={Pay} />
      <Route path="/terms" component={Terms} />
      <Route path="/privacy" component={Privacy} />

      <Route path="/solutions/starlink-roof-mounts" component={StarlinkRoofMounts} />
      <Route path="/solutions/telecom-5g-small-cell" component={Telecom5gSmallCell} />

      <Route path="/solutions/defence-tactical" component={DefenceTactical} />

      <Route path="/technical/wind-loading-charts" component={WindLoadingCharts} />
      <Route path="/technical/installation-guides" component={InstallationGuides} />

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
        <Analytics beforeSend={beforeSendAnalyticsEvent} />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
