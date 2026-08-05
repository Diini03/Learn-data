import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { SiteLayout } from "@/components/site/SiteLayout";
import Landing from "./pages/Landing";
import { SectionPage, TrackPage } from "./pages/SectionPage";
import Reader from "./pages/Reader";
import Learn from "./pages/Learn";
import PathDetail from "./pages/PathDetail";
import { DatasetsIndex, DatasetDetail } from "./pages/Datasets";
import { ProjectsIndex, ProjectDetail } from "./pages/Projects";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<SiteLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/learn/:slug" element={<PathDetail />} />
              <Route path="/learn/:slug/:lesson" element={<PathDetail />} />
              <Route path="/notes" element={<SectionPage id="notes" />} />
              <Route path="/projects" element={<ProjectsIndex />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/datasets" element={<DatasetsIndex />} />
              <Route path="/datasets/:slug" element={<DatasetDetail />} />
              <Route path="/cheatsheets" element={<SectionPage id="cheats" />} />
              <Route path="/interview" element={<SectionPage id="interview" />} />
              <Route path="/glossary" element={<SectionPage id="glossary" />} />
              <Route path="/tracks/:track" element={<TrackPage />} />
              <Route path="/about" element={<About />} />
            </Route>
            <Route path="/read/:kind/:slug" element={<Reader />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
