import { Link, useParams } from "react-router-dom";
import { getPath } from "@/data/paths";
import { getProject } from "@/data/projects";
import NotFound from "./NotFound";
import { Badge } from "@/components/content/Badge";
import { ArrowRight, BookOpen, Clock, ChevronRight, Target, Library, FolderKanban } from "lucide-react";
import { Button } from "@/components/ui/button";

const PathDetail = () => {
  const { slug } = useParams();
  const path = slug ? getPath(slug) : undefined;
  if (!path) return <NotFound />;

  const relatedProjects = path.projectSlugs.map(getProject).filter(Boolean);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-border/60">
        <div className="container py-16 md:py-24">
          <nav className="text-sm text-muted-foreground mb-6 flex items-center gap-1.5">
            <Link to="/paths" className="hover:text-foreground">Learning Paths</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground">{path.title}</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] items-start">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Badge variant="level">{path.level}</Badge>
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> ~{path.hours} hours
                </span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-4 text-balance">
                {path.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-6">{path.subtitle}</p>
              <p className="text-lg text-foreground/85 leading-relaxed max-w-2xl text-pretty">
                {path.description}
              </p>
              {path.lessons[0] && (
                <div className="mt-8">
                  <Button asChild size="lg">
                    <Link to={`/paths/${path.slug}/lessons/${path.lessons[0].slug}`}>
                      Start first lesson <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              )}
            </div>
            <aside className="rounded-xl border border-border p-6 bg-card">
              <h3 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4">
                What you'll learn
              </h3>
              <ul className="space-y-3">
                {path.overview.map((o, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                    <Target className="h-4 w-4 mt-1 shrink-0 text-primary" />
                    <span className="text-foreground/85">{o}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Lessons */}
      <section className="container py-16 md:py-20">
        <SectionTitle icon={BookOpen} eyebrow="Lessons" title="The curriculum" />
        <div className="grid gap-3 mt-8">
          {path.lessons.map((l, i) => (
            <Link
              key={l.slug}
              to={`/paths/${path.slug}/lessons/${l.slug}`}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 p-5 rounded-lg border border-border bg-card hover:border-foreground/40 transition-colors"
            >
              <span className="font-mono text-sm text-muted-foreground w-8">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <div className="font-medium text-lg">{l.title}</div>
                <div className="text-sm text-muted-foreground line-clamp-1">{l.summary}</div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-muted-foreground hidden sm:inline">{l.minutes} min</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 group-hover:text-foreground transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Exercises */}
      {path.exercises.length > 0 && (
        <section className="border-y border-border/60 bg-secondary/30">
          <div className="container py-16 md:py-20">
            <SectionTitle icon={Target} eyebrow="Practice" title="Exercises" />
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              {path.exercises.map((ex) => (
                <div key={ex.slug} className="rounded-lg border border-border bg-background p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline">{ex.difficulty}</Badge>
                    <span className="text-xs text-muted-foreground">{ex.minutes} min</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{ex.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{ex.prompt}</p>
                  {ex.hint && (
                    <p className="mt-3 text-xs text-muted-foreground italic border-l-2 border-border pl-3">
                      Hint — {ex.hint}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects */}
      {relatedProjects.length > 0 && (
        <section className="container py-16 md:py-20">
          <SectionTitle icon={FolderKanban} eyebrow="Apply it" title="Projects for this path" />
          <div className="grid md:grid-cols-2 gap-5 mt-8">
            {relatedProjects.map((p) => p && (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="group block p-6 rounded-xl border border-border bg-card hover:border-foreground/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline">{p.difficulty}</Badge>
                </div>
                <h3 className="font-serif text-2xl mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.summary}</p>
                <div className="mt-4 text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  See brief <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Resources */}
      {path.resources.length > 0 && (
        <section className="border-t border-border/60">
          <div className="container py-16 md:py-20">
            <SectionTitle icon={Library} eyebrow="Reference" title="Resources" />
            <ul className="mt-8 divide-y divide-border/70 border-y border-border/70">
              {path.resources.map((r) => (
                <li key={r.title} className="flex items-center justify-between py-4">
                  <div>
                    <div className="text-base">{r.title}</div>
                  </div>
                  <Badge variant="muted">{r.kind}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
};

function SectionTitle({
  icon: Icon,
  eyebrow,
  title,
}: {
  icon: React.ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
}) {
  return (
    <div>
      <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
        <Icon className="h-3.5 w-3.5" />
        {eyebrow}
      </div>
      <h2 className="font-serif text-3xl md:text-4xl leading-tight">{title}</h2>
    </div>
  );
}

export default PathDetail;
