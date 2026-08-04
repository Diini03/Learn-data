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

const BLURBS: Partial<Record<PanelId, string>> = {
  notes: "Short reads that explain one idea at a time, in plain English.",
  cheats: "One-page references you can keep open while you work.",
  interview: "Real questions, with answers you can say out loud.",
  glossary: "Every term you will meet, defined without jargon.",
  sql: "Query, join and shape data with SQL.",
  python: "Pandas, NumPy and small automations.",
  excel: "Formulas, pivots and clean spreadsheets.",
  powerbi: "Models, DAX and dashboards people actually read.",
  stats: "Distributions, testing and honest conclusions.",
  ml: "Pipelines, evaluation and where models go wrong.",
};

export function SectionPage({ id }: { id: PanelId }) {
  const Panel = PANELS[id];
  if (!Panel) return <Navigate to="/" replace />;
  const title = TITLES[id] ?? "LearnData";
  return (
    <>
      <Helmet>
        <title>{title} — LearnData</title>
        <meta name="description" content={BLURBS[id] ?? "Learn data analysis in simple English."} />
      </Helmet>
      <section className="border-b border-border/70 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-14 md:py-16">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-3">LearnData</div>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.02] text-balance">{title}</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl text-pretty">{BLURBS[id]}</p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-12">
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
