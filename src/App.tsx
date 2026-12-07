import { lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/layout/Layout";
import Index from "./pages/Index";

// The home page ships in the main bundle; other routes load on demand.
const Explore = lazy(() => import("./pages/Explore"));
const Timeline = lazy(() => import("./pages/Timeline"));
const KingdomDetail = lazy(() => import("./pages/KingdomDetail"));
const About = lazy(() => import("./pages/About"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <TooltipProvider delayDuration={150}>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/kingdom/:kingdomId" element={<KingdomDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;
