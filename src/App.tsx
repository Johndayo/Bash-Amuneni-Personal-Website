import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { Layout } from "@/components/layout/Layout";

const Biography = lazy(() => import("./pages/Biography"));
const Works = lazy(() => import("./pages/Works"));
const Awards = lazy(() => import("./pages/Awards"));
const Press = lazy(() => import("./pages/Press"));
const PressKit = lazy(() => import("./pages/PressKit"));
const EmbedCard = lazy(() => import("./pages/EmbedCard"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const LoadingFallback = () => (
  <Layout>
    <div className="h-full flex items-center justify-center py-24">
      <p style={{ color: "#8A8A8A" }}>Loading…</p>
    </div>
  </Layout>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <PortfolioProvider>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Navigate to="/biography" replace />} />
              <Route path="/biography" element={<Biography />} />
              <Route path="/works" element={<Works />} />
              <Route path="/awards" element={<Awards />} />
              <Route path="/press" element={<Press />} />
              <Route path="/press-kit" element={<PressKit />} />
              <Route path="/embed" element={<EmbedCard />} />
              {/* Legacy redirects */}
              <Route path="/about" element={<Navigate to="/biography" replace />} />
              <Route path="/on-stage" element={<Navigate to="/works" replace />} />
              <Route path="/on-page" element={<Navigate to="/works" replace />} />
              <Route path="/workshops" element={<Navigate to="/biography" replace />} />
              <Route path="/commissions" element={<Navigate to="/press" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PortfolioProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
