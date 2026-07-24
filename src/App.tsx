import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { SiteLayout } from "@/components/layout/SiteLayout";
import Home from "./pages/Home";
import NotesIndex from "./pages/NotesIndex";
import NoteDetail from "./pages/NoteDetail";
import CheatsheetsIndex from "./pages/CheatsheetsIndex";
import CheatsheetDetail from "./pages/CheatsheetDetail";
import InterviewIndex from "./pages/InterviewIndex";
import TopicHub from "./pages/TopicHub";
import PathsIndex from "./pages/PathsIndex";
import PathDetail from "./pages/PathDetail";
import LessonPage from "./pages/LessonPage";
import ProjectsIndex from "./pages/ProjectsIndex";
import ProjectDetail from "./pages/ProjectDetail";
import Resources from "./pages/Resources";
import Glossary from "./pages/Glossary";
import Roadmap from "./pages/Roadmap";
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
              <Route path="/" element={<Home />} />
              <Route path="/notes" element={<NotesIndex />} />
              <Route path="/notes/:slug" element={<NoteDetail />} />
              <Route path="/cheatsheets" element={<CheatsheetsIndex />} />
              <Route path="/cheat-sheets" element={<CheatsheetsIndex />} />
              <Route path="/cheatsheets/:slug" element={<CheatsheetDetail />} />
              <Route path="/cheat-sheets/:slug" element={<CheatsheetDetail />} />
              <Route path="/sql" element={<TopicHub />} />
              <Route path="/python" element={<TopicHub />} />
              <Route path="/excel" element={<TopicHub />} />
              <Route path="/power-bi" element={<TopicHub />} />
              <Route path="/machine-learning" element={<TopicHub />} />
              <Route path="/statistics" element={<TopicHub />} />
              <Route path="/topics/:hub" element={<TopicHub />} />
              <Route path="/interview" element={<InterviewIndex />} />
              <Route path="/interview/:track" element={<InterviewIndex />} />
              <Route path="/paths" element={<PathsIndex />} />
              <Route path="/paths/:slug" element={<PathDetail />} />
              <Route path="/paths/:slug/lessons/:lessonSlug" element={<LessonPage />} />
              <Route path="/projects" element={<ProjectsIndex />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/glossary" element={<Glossary />} />
              <Route path="/roadmap" element={<Roadmap />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
