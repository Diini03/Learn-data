import { Link } from "react-router-dom";
import { paths, getPath } from "@/data/paths";
import { Badge } from "@/components/content/Badge";
import { useState } from "react";
import { ChevronRight, Clock, CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";

const ordered: Array<{ slug: string; note: string }> = [
  { slug: "excel", note: "Where every analyst starts. Master the spreadsheet before you leave it." },
  { slug: "sql", note: "The language of databases. Non-negotiable for a job in data." },
  { slug: "python", note: "For analysis that outgrows spreadsheets and SQL." },
  { slug: "power-bi", note: "Dashboards executives will actually read." },
  { slug: "statistics", note: "Enough math to reason honestly about your findings." },
  { slug: "git-github", note: "Version control. Six hours now saves months later." },
  { slug: "portfolio", note: "Three projects, published, with clear write-ups." },
  { slug: "career", note: "Résumé, interview prep, and the first job." },
];

const Roadmap = () => {
  const [active, setActive] = useState<string | null>(null);
  const totalHours = ordered.reduce((s, o) => s + (getPath(o.slug)?.hours ?? 0), 0);

  return (
    <div>
      <section className="relative overflow-hidden">
        <BackgroundMesh variant="soft" />
        <Container className="relative py-16 md:py-24">
          <header className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">Roadmap</div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-6 text-balance">
              From your first cell to your first job.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              This is the order we recommend. Skip what you know, but don't skip ahead of your comfort —
              every step builds on the one before it.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <dt className="font-serif text-3xl gradient-text">{ordered.length}</dt>
                <dd className="text-xs uppercase tracking-widest text-muted-foreground mt-1">Stages</dd>
              </div>
              <div>
                <dt className="font-serif text-3xl gradient-text">~{totalHours}h</dt>
                <dd className="text-xs uppercase tracking-widest text-muted-foreground mt-1">Study time</dd>
              </div>
              <div>
                <dt className="font-serif text-3xl gradient-text">4mo</dt>
                <dd className="text-xs uppercase tracking-widest text-muted-foreground mt-1">Part-time</dd>
              </div>
            </dl>
          </header>
        </Container>
      </section>

      <Container className="pb-24">
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-border to-transparent" aria-hidden />
          <ol className="space-y-6">
            {ordered.map((step, i) => {
              const path = getPath(step.slug);
              if (!path) return null;
              const isActive = active === step.slug;
              const side = i % 2 === 0;
              return (
                <li
                  key={step.slug}
                  className={cn(
                    "relative grid md:grid-cols-2 gap-4 md:gap-8 items-center animate-slide-up",
                    side ? "md:[&>*:first-child]:col-start-1" : "md:[&>*:first-child]:col-start-2"
                  )}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <span
                    className="absolute left-6 md:left-1/2 -translate-x-1/2 h-8 w-8 rounded-full bg-background border-2 border-primary grid place-items-center text-xs font-mono z-10 shadow-glow text-primary font-semibold"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <button
                    onClick={() => setActive(isActive ? null : step.slug)}
                    className={cn(
                      "text-left ml-14 md:ml-0 p-5 rounded-xl border transition-all shadow-soft",
                      side ? "md:mr-8 md:text-right" : "md:ml-8",
                      isActive
                        ? "border-primary bg-card shadow-glow"
                        : "border-border bg-card hover:border-primary/40 hover:-translate-y-0.5"
                    )}
                  >
                    <div className="flex items-center gap-2 mb-2" style={{ justifyContent: side ? "flex-end" : "flex-start" }}>
                      <Badge variant="level">{path.level}</Badge>
                      <span className="text-xs text-muted-foreground inline-flex items-center gap-1 font-mono">
                        <Clock className="h-3 w-3" /> {path.hours}h
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl mb-1.5 leading-tight tracking-tight">{path.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.note}</p>
                    {isActive && (
                      <div className="mt-4 pt-4 border-t border-border/70 animate-fade-in">
                        <p className="text-sm text-foreground/85 leading-relaxed mb-3">{path.description}</p>
                        <Link
                          to={`/paths/${path.slug}`}
                          className="text-sm inline-flex items-center gap-1 text-primary hover:gap-2 transition-all"
                        >
                          Open path <ChevronRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-20 max-w-2xl mx-auto text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Rough timeline</div>
          <p className="text-muted-foreground leading-relaxed">
            Full-time, this roadmap takes about six weeks. Part-time — an hour a day — about four months.
            Neither is faster than actually finishing.
          </p>
        </div>
      </Container>
    </div>
  );
};

export default Roadmap;
