import { useMemo, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BarChart3, Database, Lightbulb, Table2 } from "lucide-react";
import { datasets, industries, getDataset } from "@/data/datasets";
import { projects } from "@/data/projects";

const DIFF_CLS: Record<string, string> = {
  Beginner: "bg-primary/10 text-primary",
  Intermediate: "bg-accent/15 text-accent-foreground",
  Advanced: "bg-secondary text-foreground",
};

export function DatasetsIndex() {
  const [industry, setIndustry] = useState<string>("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const text = q.trim().toLowerCase();
    return datasets.filter(
      (d) =>
        (industry === "All" || d.industry === industry) &&
        (!text || d.title.toLowerCase().includes(text) || d.description.toLowerCase().includes(text))
    );
  }, [industry, q]);

  return (
    <>
      <Helmet>
        <title>Dataset library — practice data by industry | LearnData</title>
        <meta
          name="description"
          content="Practice datasets for data analysis, grouped by industry. Each one lists its columns, suggested analysis, useful charts and project ideas."
        />
      </Helmet>

      <section className="border-b border-border/70 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-14 md:py-16">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-3">LearnData</div>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.02] text-balance">Dataset library</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl text-pretty">
            Real-looking data to practise on, sorted by industry. Every page tells you what the columns mean and what
            to try first.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 md:px-8 py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search datasets…"
            aria-label="Search datasets"
            className="h-11 w-full md:max-w-xs rounded-full border border-border/70 bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          />
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {["All", ...industries].map((i) => (
              <button
                key={i}
                onClick={() => setIndustry(i)}
                className={`shrink-0 h-8 px-3 rounded-full border text-xs transition-colors ${
                  industry === i
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border/70 text-muted-foreground hover:text-foreground"
                }`}
              >
                {i}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d, i) => (
            <motion.div
              key={d.slug}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.3, delay: Math.min(i, 6) * 0.03 }}
            >
              <Link to={`/datasets/${d.slug}`} className="group block matte p-6 hover-lift h-full">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-primary/80">{d.industry}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${DIFF_CLS[d.difficulty]}`}>{d.difficulty}</span>
                </div>
                <h2 className="font-serif text-2xl leading-snug group-hover:text-primary transition-colors text-balance">
                  {d.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3 text-pretty">{d.description}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                  <Table2 className="h-3 w-3" /> {d.rows}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        {list.length === 0 && (
          <p className="mt-10 text-sm text-muted-foreground">No dataset matches that search yet.</p>
        )}
      </div>
    </>
  );
}

export function DatasetDetail() {
  const { slug } = useParams();
  const d = slug ? getDataset(slug) : undefined;
  if (!d) return <Navigate to="/datasets" replace />;
  const related = projects.filter((p) => p.datasetSlug === d.slug);

  return (
    <>
      <Helmet>
        <title>{d.title} dataset — columns and project ideas | LearnData</title>
        <meta name="description" content={d.description.slice(0, 155)} />
      </Helmet>

      <div className="mx-auto max-w-4xl px-5 md:px-8 py-12">
        <Link to="/datasets" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All datasets
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
          <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono uppercase tracking-wider text-[10px]">
            {d.industry}
          </span>
          <span className={`px-2 py-0.5 rounded-full ${DIFF_CLS[d.difficulty]}`}>{d.difficulty}</span>
          <span className="font-mono text-muted-foreground">{d.rows}</span>
        </div>

        <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.05] text-balance">{d.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed text-pretty">{d.description}</p>

        <section className="mt-12">
          <h2 className="font-serif text-2xl mb-4 flex items-center gap-2">
            <Database className="h-5 w-5 text-primary" /> Columns
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border/70">
            <table className="w-full text-sm min-w-[520px]">
              <thead className="bg-secondary/50 text-left">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Column</th>
                  <th scope="col" className="px-4 py-3 font-medium">Type</th>
                  <th scope="col" className="px-4 py-3 font-medium">What it means</th>
                </tr>
              </thead>
              <tbody>
                {d.columns.map((c) => (
                  <tr key={c.name} className="border-t border-border/60 align-top">
                    <td className="px-4 py-3 font-mono text-[13px] text-primary whitespace-nowrap">{c.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{c.type}</td>
                    <td className="px-4 py-3 text-muted-foreground">{c.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <section className="matte p-6">
            <h2 className="font-serif text-xl mb-3 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-primary" /> Suggested analysis
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {d.analysis.map((a) => (
                <li key={a} className="flex gap-2"><span className="text-primary">·</span>{a}</li>
              ))}
            </ul>
          </section>
          <section className="matte p-6">
            <h2 className="font-serif text-xl mb-3 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" /> Charts that work well
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {d.charts.map((c) => (
                <li key={c} className="flex gap-2"><span className="text-primary">·</span>{c}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-10 lifted p-6 md:p-8">
          <h2 className="font-serif text-2xl mb-4">Project ideas</h2>
          <ol className="space-y-3">
            {d.ideas.map((idea, i) => (
              <li key={idea} className="flex gap-3 text-sm">
                <span className="font-mono text-xs text-primary mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-muted-foreground">{idea}</span>
              </li>
            ))}
          </ol>
        </section>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="font-serif text-2xl mb-4">Projects using this data</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((p) => (
                <Link key={p.slug} to={`/projects/${p.slug}`} className="group matte p-5 hover-lift">
                  <div className="font-serif text-xl group-hover:text-primary transition-colors">{p.title}</div>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.summary}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs text-primary">
                    Open project <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
