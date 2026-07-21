import { Link, useParams } from "react-router-dom";
import { getProject } from "@/data/projects";
import { getPath } from "@/data/paths";
import NotFound from "./NotFound";
import { Badge } from "@/components/content/Badge";
import { ChevronRight, Database, Target, ListChecks, Route as RouteIcon, Wrench, Eye, Clock, CheckSquare } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;
  if (!project) return <NotFound />;

  const estHours = project.difficulty === "Beginner" ? "4–6" : project.difficulty === "Intermediate" ? "8–12" : "16+";

  return (
    <article>
      <section className="relative overflow-hidden border-b border-border/60">
        <BackgroundMesh variant="soft" />
        <Container className="relative py-16 md:py-20">
          <Breadcrumbs items={[{ label: "Projects", to: "/projects" }, { label: project.title }]} />
          <div className="flex items-center gap-2 mb-5 flex-wrap">
            <Badge variant="level">{project.difficulty}</Badge>
            <span className="text-xs text-muted-foreground inline-flex items-center gap-1 font-mono">
              <Clock className="h-3 w-3" /> ~{estHours}h
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-5 text-balance">
            {project.title}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed text-pretty max-w-3xl">
            {project.summary}
          </p>
        </Container>
      </section>

      <Container className="py-16">
        {/* Quick facts grid */}
        <div className="grid gap-4 md:grid-cols-4 mb-12">
          <FactCard icon={Database} label="Dataset" value={project.dataset} />
          <FactCard icon={Target} label="Outcome" value={project.outcome} />
          <FactCard icon={Wrench} label="Skills" value={project.skills.slice(0, 3).join(" · ")} />
          <FactCard icon={Eye} label="Est. time" value={`${estHours} hours`} />
        </div>

        {/* Workflow diagram */}
        <div className="mb-16">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
            <RouteIcon className="h-3.5 w-3.5" /> Workflow
          </div>
          <h2 className="font-serif text-3xl md:text-4xl mb-8 tracking-tight">The path through this project</h2>
          <div className="hidden md:flex items-stretch gap-2 overflow-x-auto pb-2">
            {["Load", "Explore", "Clean", "Analyze", "Visualize", "Publish"].map((stage, i, arr) => (
              <div key={stage} className="flex items-center gap-2">
                <div className="rounded-xl border border-border bg-card px-5 py-4 min-w-[140px] text-center shadow-soft">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Stage {i + 1}</div>
                  <div className="font-semibold text-sm mt-1">{stage}</div>
                </div>
                {i < arr.length - 1 && <ChevronRight className="h-4 w-4 text-primary shrink-0" />}
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="mb-16">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
            <ListChecks className="h-3.5 w-3.5" /> Step by step
          </div>
          <h2 className="font-serif text-3xl md:text-4xl mb-8 tracking-tight">How to approach it</h2>
          <ol className="space-y-4">
            {project.steps.map((s, i) => (
              <li key={i} className="grid grid-cols-[auto_1fr] gap-5 items-start p-5 rounded-xl card-elevated">
                <span className="h-8 w-8 rounded-full bg-primary/10 text-primary grid place-items-center font-mono text-sm shrink-0">
                  {i + 1}
                </span>
                <span className="text-[15px] leading-relaxed text-foreground/90">{s}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Deliverable checklist */}
        <div className="mb-16">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
            <CheckSquare className="h-3.5 w-3.5" /> Project checklist
          </div>
          <h2 className="font-serif text-3xl md:text-4xl mb-6 tracking-tight">Deliverables to tick off</h2>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {[
              "Dataset loaded and documented",
              "Cleaning notes captured",
              "Core analysis complete",
              "At least one clean chart",
              "Written summary of findings",
              "Repository / file published",
            ].map((d) => (
              <li key={d} className="flex items-center gap-3 rounded-lg border border-border/70 bg-card px-4 py-3 shadow-soft">
                <span className="h-4 w-4 rounded border-2 border-primary/60 grid place-items-center shrink-0">
                  <span className="h-1.5 w-1.5 rounded-sm bg-primary/60" />
                </span>
                <span className="text-sm text-foreground/85">{d}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Skills list */}
        <div className="mb-16">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Skills you'll practice</div>
          <div className="flex flex-wrap gap-2">
            {project.skills.map((s) => (
              <Badge key={s} variant="muted">{s}</Badge>
            ))}
          </div>
        </div>

        {project.pathSlugs.length > 0 && (
          <div className="pt-8 border-t border-border/60">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
              <RouteIcon className="h-3.5 w-3.5" /> Related paths
            </div>
            <div className="flex flex-wrap gap-3">
              {project.pathSlugs.map((ps) => {
                const p = getPath(ps);
                if (!p) return null;
                return (
                  <Link
                    key={ps}
                    to={`/paths/${ps}`}
                    className="px-4 py-2 rounded-lg border border-border bg-card hover:border-primary/40 text-sm transition-all shadow-soft"
                  >
                    {p.title}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </Container>
    </article>
  );
};

function FactCard({
  icon: Icon, label, value,
}: {
  icon: React.ComponentType<{ className?: string }>; label: string; value: string;
}) {
  return (
    <div className="p-5 rounded-xl border border-border/70 bg-card shadow-soft">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary mb-2">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <p className="text-sm leading-relaxed text-foreground/90 line-clamp-3">{value}</p>
    </div>
  );
}

export default ProjectDetail;
