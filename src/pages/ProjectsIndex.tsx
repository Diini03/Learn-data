import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import { Badge } from "@/components/content/Badge";
import { ArrowRight, Database, Target, Wrench } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";

const difficulties = ["All", "Beginner", "Intermediate", "Advanced"] as const;

const ProjectsIndex = () => {
  const [filter, setFilter] = useState<typeof difficulties[number]>("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.difficulty === filter);

  return (
    <div>
      <section className="relative overflow-hidden">
        <BackgroundMesh variant="soft" />
        <Container className="relative py-16 md:py-24">
          <header className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">Project library</div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-6 text-balance">
              Projects worth putting on your résumé.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              Each project comes with a brief, a dataset recommendation, and the outcome you're aiming for.
              Pick one, spend a weekend, and publish it.
            </p>
          </header>
        </Container>
      </section>

      <Container className="pb-24">
        <div className="flex flex-wrap gap-2 mb-10">
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => setFilter(d)}
              className={`px-3.5 py-1.5 text-sm rounded-full border transition-all ${
                filter === d
                  ? "bg-primary text-primary-foreground border-primary shadow-soft"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className="group flex flex-col p-6 rounded-xl card-elevated"
            >
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="outline">{p.difficulty}</Badge>
              </div>
              <h3 className="font-serif text-2xl leading-tight mb-3 tracking-tight">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">{p.summary}</p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {p.skills.slice(0, 3).map((s) => (
                  <Badge key={s} variant="muted">{s}</Badge>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Database className="h-3.5 w-3.5" /> Dataset ready
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Target className="h-3.5 w-3.5" /> Clear outcome
                </div>
              </div>
              <div className="text-sm inline-flex items-center gap-1 text-primary group-hover:gap-2 transition-all">
                Read the brief <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default ProjectsIndex;
