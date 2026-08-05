import { useMemo, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Briefcase, CheckCircle2, Database, Wrench } from "lucide-react";
import { projects, getProject } from "@/data/projects";
import { getDataset } from "@/data/datasets";

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"] as const;

const DIFF_CLS: Record<string, string> = {
  Beginner: "bg-primary/10 text-primary",
  Intermediate: "bg-accent/15 text-accent-foreground",
  Advanced: "bg-secondary text-foreground",
};

export function ProjectsIndex() {
  const [level, setLevel] = useState<string>("All");
  const list = useMemo(
    () => projects.filter((p) => level === "All" || p.difficulty === level),
    [level]
  );

  return (
    <>
      <Helmet>
        <title>Project library — practise data analysis end to end | LearnData</title>
        <meta
          name="description"
          content="Hands-on data analysis projects with a business scenario, dataset, workflow, recommended tools and the result you should aim for."
        />
      </Helmet>

      <section className="border-b border-border/70 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-14 md:py-16">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-3">LearnData</div>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.02] text-balance">Project library</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl text-pretty">
            Each project starts with a real business problem, not a tutorial. Follow the workflow, then keep the result
            for your portfolio.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 md:px-8 py-10">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {LEVELS.map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={`shrink-0 h-8 px-3 rounded-full border text-xs transition-colors ${
                level === l
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border/70 text-muted-foreground hover:text-foreground"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.3, delay: Math.min(i, 6) * 0.03 }}
            >
              <Link to={`/projects/${p.slug}`} className="group block matte p-6 hover-lift h-full">
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${DIFF_CLS[p.difficulty]}`}>{p.difficulty}</span>
                <h2 className="mt-3 font-serif text-2xl leading-snug group-hover:text-primary transition-colors text-balance">
                  {p.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3 text-pretty">{p.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.skills.slice(0, 3).map((s) => (
                    <span key={s} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-secondary/70 text-muted-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

export function ProjectDetail() {
  const { slug } = useParams();
  const p = slug ? getProject(slug) : undefined;
  if (!p) return <Navigate to="/projects" replace />;
  const ds = p.datasetSlug ? getDataset(p.datasetSlug) : undefined;

  return (
    <>
      <Helmet>
        <title>{p.title} — data analysis project | LearnData</title>
        <meta name="description" content={p.summary.slice(0, 155)} />
      </Helmet>

      <div className="mx-auto max-w-4xl px-5 md:px-8 py-12">
        <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>

        <span className={`mt-6 inline-block text-[10px] px-2 py-0.5 rounded-full ${DIFF_CLS[p.difficulty]}`}>
          {p.difficulty}
        </span>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.05] text-balance">{p.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed text-pretty">{p.summary}</p>

        {p.scenario && (
          <section className="mt-10 lifted p-6 md:p-8">
            <h2 className="font-serif text-xl mb-3 flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-primary" /> Business scenario
            </h2>
            <p className="text-muted-foreground text-pretty leading-relaxed">{p.scenario}</p>
          </section>
        )}

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <section className="matte p-6">
            <h2 className="font-serif text-xl mb-3 flex items-center gap-2">
              <Database className="h-4 w-4 text-primary" /> Dataset
            </h2>
            <p className="text-sm text-muted-foreground">{p.dataset}</p>
            {ds && (
              <Link to={`/datasets/${ds.slug}`} className="mt-3 inline-flex items-center gap-1 text-xs text-primary hover:underline">
                Open {ds.title} <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </section>
          <section className="matte p-6">
            <h2 className="font-serif text-xl mb-3 flex items-center gap-2">
              <Wrench className="h-4 w-4 text-primary" /> Recommended tools
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(p.tools ?? p.skills).map((t) => (
                <span key={t} className="text-xs font-mono px-2 py-1 rounded-full bg-secondary/70 text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-10">
          <h2 className="font-serif text-2xl mb-4">Workflow</h2>
          <ol className="space-y-4">
            {p.steps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="shrink-0 h-7 w-7 rounded-full bg-primary/10 text-primary grid place-items-center font-mono text-xs">
                  {i + 1}
                </span>
                <p className="text-muted-foreground text-pretty pt-0.5">{s}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10 matte p-6">
          <h2 className="font-serif text-xl mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" /> Expected result
          </h2>
          <p className="text-muted-foreground text-pretty">{p.outcome}</p>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl mb-4">Skills you will use</h2>
          <div className="flex flex-wrap gap-2">
            {p.skills.map((s) => (
              <span key={s} className="text-xs px-3 py-1.5 rounded-full border border-border/70 text-muted-foreground">
                {s}
              </span>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
