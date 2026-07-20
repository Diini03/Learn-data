import { Link, useParams } from "react-router-dom";
import { getProject } from "@/data/projects";
import { getPath } from "@/data/paths";
import NotFound from "./NotFound";
import { Badge } from "@/components/content/Badge";
import { ChevronRight, Database, Target, ListChecks, Route as RouteIcon } from "lucide-react";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;
  if (!project) return <NotFound />;

  return (
    <article>
      <section className="border-b border-border/60">
        <div className="container py-16 md:py-24 max-w-4xl">
          <nav className="text-sm text-muted-foreground mb-6 flex items-center gap-1.5">
            <Link to="/projects" className="hover:text-foreground">Projects</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground">{project.title}</span>
          </nav>
          <div className="flex items-center gap-2 mb-5">
            <Badge variant="level">{project.difficulty}</Badge>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-5 text-balance">
            {project.title}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed text-pretty max-w-3xl">
            {project.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.skills.map((s) => (
              <Badge key={s} variant="muted">{s}</Badge>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16 max-w-4xl">
        <div className="grid gap-6 md:grid-cols-2">
          <Block icon={Database} title="Dataset">{project.dataset}</Block>
          <Block icon={Target} title="Expected outcome">{project.outcome}</Block>
        </div>

        <div className="mt-12">
          <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
            <ListChecks className="h-3.5 w-3.5" /> Step by step
          </div>
          <h2 className="font-serif text-3xl md:text-4xl mb-8">How to approach it</h2>
          <ol className="space-y-4">
            {project.steps.map((s, i) => (
              <li key={i} className="grid grid-cols-[auto_1fr] gap-5 items-start p-5 rounded-lg border border-border bg-card">
                <span className="font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[15px] leading-relaxed text-foreground/90">{s}</span>
              </li>
            ))}
          </ol>
        </div>

        {project.pathSlugs.length > 0 && (
          <div className="mt-16 pt-8 border-t border-border/60">
            <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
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
                    className="px-4 py-2 rounded-lg border border-border hover:border-foreground/40 text-sm transition-colors"
                  >
                    {p.title}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </article>
  );
};

function Block({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="p-6 rounded-xl border border-border bg-card">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted-foreground mb-3">
        <Icon className="h-3.5 w-3.5" />
        {title}
      </div>
      <p className="text-[15px] leading-relaxed text-foreground/90">{children}</p>
    </div>
  );
}

export default ProjectDetail;
