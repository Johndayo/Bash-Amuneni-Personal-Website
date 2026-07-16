import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { Layout } from "@/components/layout/Layout";
import { GallerySkeleton } from "@/components/gallery/GallerySkeleton";

const Home = lazy(() => import("./pages/Home"));
const SeriesPage = lazy(() => import("./pages/SeriesPage"));
const About = lazy(() => import("./pages/About"));
const OnStage = lazy(() => import("./pages/OnStage"));
const OnPage = lazy(() => import("./pages/OnPage"));
const Workshops = lazy(() => import("./pages/Workshops"));
const Commissions = lazy(() => import("./pages/Commissions"));
const EmbedCard = lazy(() => import("./pages/EmbedCard"));
const PressKit = lazy(() => import("./pages/PressKit"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const LoadingFallback = () => (
  <Layout>
    <div className="h-full flex items-center justify-center px-4 sm:px-8 lg:px-12">
      <GallerySkeleton />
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
              <Route path="/" element={<Home />} />
              <Route path="/on-stage" element={<OnStage />} />
              <Route path="/on-page" element={<OnPage />} />
              <Route path="/workshops" element={<Workshops />} />
              <Route path="/commissions" element={<Commissions />} />
              <Route path="/about" element={<About />} />
              <Route path="/embed" element={<EmbedCard />} />
              <Route path="/press-kit" element={<PressKit />} />
              <Route path="/series/:slug" element={<SeriesPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PortfolioProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
