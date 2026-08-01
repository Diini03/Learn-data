import { useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { PANELS } from "@/components/canvas/panels";
import type { PanelId } from "@/hooks/use-panel";

const TITLES: Partial<Record<PanelId, string>> = {
  notes: "Notes",
  cheats: "Cheat sheets",
  interview: "Interview questions",
  glossary: "Glossary",
  sql: "SQL",
  python: "Python",
  excel: "Excel",
  powerbi: "Power BI",
  stats: "Statistics",
  ml: "Machine Learning",
};

export function SectionPage({ id }: { id: PanelId }) {
  const Panel = PANELS[id];
  if (!Panel) return <Navigate to="/" replace />;
  return (
    <>
      <Helmet>
        <title>{TITLES[id] ?? "LearnData"} — LearnData</title>
      </Helmet>
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14">
        <Panel />
      </div>
    </>
  );
}

const VALID = ["sql", "python", "excel", "powerbi", "stats", "ml"] as const;

export function TrackPage() {
  const { track } = useParams();
  if (!track || !(VALID as readonly string[]).includes(track)) return <Navigate to="/" replace />;
  return <SectionPage id={track as PanelId} />;
}

export default SectionPage;
