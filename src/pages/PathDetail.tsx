import { Link, useParams } from "react-router-dom";
import { getPath } from "@/data/paths";
import { getProject } from "@/data/projects";
import NotFound from "./NotFound";
import { Badge } from "@/components/content/Badge";
import { ArrowRight, BookOpen, Clock, ChevronRight, Target, Library, FolderKanban, CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";

const PathDetail = () => {
  const { slug } = useParams();
  const path = slug ? getPath(slug) : undefined;
  if (!path) return <NotFound />;

  const relatedProjects = path.projectSlugs.map(getProject).filter(Boolean);
  // Demo progress: first lesson "completed", second "in-progress"
  const currentIdx = 1;

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border/60">
        <BackgroundMesh variant="soft" />
        <Container size="wide" className="relative py-16 md:py-20">
          <nav className="text-sm text-muted-foreground mb-6 flex items-center gap-1.5">
            <Link to="/paths" className="hover:text-foreground">Learning paths</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground">{path.title}</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] items-start">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Badge variant="level">{path.level}</Badge>
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1 font-mono">
                  <Clock className="h-3 w-3" /> ~{path.hours} hours
                </span>
                <span className="text-xs text-muted-foreground font-mono">·</span>
                <span className="text-xs text-muted-foreground font-mono">{path.lessons.length} lessons</span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-4 text-balance">
                {path.title}
              </h1>
              <p className="text-xl text-primary/90 mb-6 font-medium">{path.subtitle}</p>
              <p className="text-lg text-foreground/80 leading-relaxed max-w-2xl text-pretty">
                {path.description}
              </p>
              {path.lessons[0] && (
                <div className="mt-8 flex gap-3">
                  <Button asChild size="lg" className="shadow-glow">
                    <Link to={`/paths/${path.slug}/lessons/${path.lessons[0].slug}`}>
                      Start first lesson <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              )}
            </div>
            <aside className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
                What you'll learn
              </h3>
              <ul className="space-y-3">
                {path.overview.map((o, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 mt-1 shrink-0 text-primary" />
                    <span className="text-foreground/85">{o}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Container>
      </section>

      {/* Interactive roadmap */}
      <Container size="wide" className="py-16 md:py-20">
        <SectionTitle icon={BookOpen} eyebrow="Curriculum" title="Interactive roadmap" />
        <p className="mt-3 text-sm text-muted-foreground max-w-2xl">
          Each stop is a lesson. The dots show your progress in this browser — save state comes in a future release.
        </p>
        <div className="mt-10 relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" aria-hidden />
          <ol className="space-y-3">
            {path.lessons.map((l, i) => {
              const state = i < currentIdx ? "done" : i === currentIdx ? "current" : "todo";
              return (
                <li key={l.slug} className="relative pl-16">
                  <span className="absolute left-0 top-3 h-12 w-12 rounded-full bg-background border-2 border-border grid place-items-center">
                    {state === "done" && <CheckCircle2 className="h-5 w-5 text-primary" />}
                    {state === "current" && <PlayCircle className="h-5 w-5 text-primary animate-pulse" />}
                    {state === "todo" && <Circle className="h-5 w-5 text-muted-foreground" />}
                  </span>
                  <Link
                    to={`/paths/${path.slug}/lessons/${l.slug}`}
                    className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 p-5 rounded-xl card-elevated"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-muted-foreground">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {state === "current" && (
                          <span className="text-[10px] uppercase tracking-widest font-semibold text-primary">
                            Next
                          </span>
                        )}
                      </div>
                      <div className="font-semibold text-lg tracking-tight">{l.title}</div>
                      <div className="text-sm text-muted-foreground line-clamp-1">{l.summary}</div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-xs font-mono text-muted-foreground">{l.minutes} min</span>
                      <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>

      {/* Exercises */}
      {path.exercises.length > 0 && (
        <section className="border-y border-border/60 bg-secondary/30">
          <Container size="wide" className="py-16 md:py-20">
            <SectionTitle icon={Target} eyebrow="Practice" title="Exercises" />
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              {path.exercises.map((ex) => (
                <div key={ex.slug} className="rounded-xl border border-border bg-background p-6 shadow-soft">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline">{ex.difficulty}</Badge>
                    <span className="text-xs font-mono text-muted-foreground">{ex.minutes} min</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 tracking-tight">{ex.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{ex.prompt}</p>
                  {ex.hint && (
                    <p className="mt-3 text-xs text-muted-foreground italic border-l-2 border-primary/50 pl-3">
                      Hint — {ex.hint}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Projects */}
      {relatedProjects.length > 0 && (
        <Container size="wide" className="py-16 md:py-20">
          <SectionTitle icon={FolderKanban} eyebrow="Apply it" title="Projects for this path" />
          <div className="grid md:grid-cols-2 gap-5 mt-8">
            {relatedProjects.map((p) => p && (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="group block p-6 rounded-xl card-elevated"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline">{p.difficulty}</Badge>
                </div>
                <h3 className="font-serif text-2xl mb-2 tracking-tight">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.summary}</p>
                <div className="mt-4 text-sm inline-flex items-center gap-1 text-primary group-hover:gap-2 transition-all">
                  See brief <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      )}

      {/* Resources */}
      {path.resources.length > 0 && (
        <section className="border-t border-border/60 bg-secondary/30">
          <Container size="wide" className="py-16 md:py-20">
            <SectionTitle icon={Library} eyebrow="Reference" title="Resources" />
            <ul className="mt-8 divide-y divide-border/70 border-y border-border/70">
              {path.resources.map((r) => (
                <li key={r.title} className="flex items-center justify-between py-4">
                  <div className="text-base">{r.title}</div>
                  <Badge variant="muted">{r.kind}</Badge>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </div>
  );
};

function SectionTitle({
  icon: Icon, eyebrow, title,
}: {
  icon: React.ComponentType<{ className?: string }>; eyebrow: string; title: string;
}) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
        <Icon className="h-3.5 w-3.5" />
        {eyebrow}
      </div>
      <h2 className="font-serif text-3xl md:text-4xl leading-tight tracking-tight">{title}</h2>
    </div>
  );
}

export default PathDetail;
