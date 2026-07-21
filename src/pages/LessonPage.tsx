import { Link, useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { getPath } from "@/data/paths";
import NotFound from "./NotFound";
import { LessonRenderer } from "@/components/content/LessonRenderer";
import { Badge } from "@/components/content/Badge";
import { Callout } from "@/components/content/Callout";
import { ArrowLeft, ArrowRight, Clock, AlertTriangle, ListChecks, Flame, Hash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { slugify } from "@/lib/search";
import { cn } from "@/lib/utils";

const LessonPage = () => {
  const { slug, lessonSlug } = useParams();
  const path = slug ? getPath(slug) : undefined;
  const lesson = path?.lessons.find((l) => l.slug === lessonSlug);

  // Scroll-based reading progress across the article body.
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);

  const toc = useMemo(
    () =>
      (lesson?.body ?? [])
        .filter((b): b is { type: "h2"; text: string } => b.type === "h2")
        .map((b) => ({ id: slugify(b.text), text: b.text })),
    [lesson]
  );

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      setProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lesson]);

  useEffect(() => {
    if (toc.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    toc.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [toc]);

  if (!path || !lesson) return <NotFound />;

  const idx = path.lessons.findIndex((l) => l.slug === lesson.slug);
  const prev = idx > 0 ? path.lessons[idx - 1] : null;
  const next = path.lessons[idx + 1] ?? (lesson.nextSlug ? path.lessons.find((l) => l.slug === lesson.nextSlug) : null);
  const lessonPosition = Math.round(((idx + 1) / path.lessons.length) * 100);

  return (
    <article>
      {/* Reading progress bar */}
      <div className="sticky top-16 z-30 h-[3px] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-primary via-primary/80 to-info transition-[width] duration-150"
          style={{ width: `${progress}%` }}
          aria-hidden
        />
      </div>

      <Container size="wide" className="py-10 md:py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_220px]">
          {/* MAIN */}
          <div className="min-w-0 max-w-[70ch] mx-auto lg:mx-0">
            <Breadcrumbs
              items={[
                { label: "Paths", to: "/paths" },
                { label: path.title, to: `/paths/${path.slug}` },
                { label: `Lesson ${idx + 1}` },
              ]}
            />

            <header className="mb-10">
              <div className="flex items-center gap-2 mb-5 flex-wrap">
                <Badge variant="outline">{path.title}</Badge>
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1 font-mono">
                  <Clock className="h-3 w-3" /> {lesson.minutes} min read
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  Lesson {idx + 1} of {path.lessons.length}
                </span>
              </div>
              <h1 className="font-serif text-4xl md:text-6xl leading-[1.02] tracking-tight mb-5 text-balance">
                {lesson.title}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">{lesson.summary}</p>

              {/* Path position bar */}
              <div className="mt-6 rounded-lg border border-border/60 bg-secondary/40 p-3 flex items-center gap-3">
                <div className="flex-1">
                  <div className="text-[11px] uppercase tracking-widest text-muted-foreground mb-1.5">
                    Path position
                  </div>
                  <div className="h-1.5 rounded-full bg-border overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${lessonPosition}%` }} />
                  </div>
                </div>
                <span className="text-xs font-mono text-muted-foreground shrink-0">{lessonPosition}%</span>
              </div>
            </header>

            <LessonRenderer blocks={lesson.body} />

            <div className="mt-14 grid gap-4 md:grid-cols-2">
              <BlockList icon={ListChecks} title="Key concepts" items={lesson.keyConcepts} />
              <BlockList icon={AlertTriangle} title="Common mistakes" items={lesson.commonMistakes} tone="warning" />
            </div>

            <Callout variant="example" title="Practice">
              {lesson.practice}
            </Callout>

            <Callout variant="tip" title="Mini challenge">
              <div className="flex items-start gap-2">
                <Flame className="h-4 w-4 mt-1 shrink-0" />
                <span>{lesson.challenge}</span>
              </div>
            </Callout>

            <nav className="mt-16 flex flex-col sm:flex-row gap-4 items-stretch" aria-label="Lesson pagination">
              {prev ? (
                <Link to={`/paths/${path.slug}/lessons/${prev.slug}`} className="group flex-1 p-5 rounded-xl card-elevated">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1 flex items-center gap-1">
                    <ArrowLeft className="h-3 w-3" /> Previous
                  </div>
                  <div className="font-medium">{prev.title}</div>
                </Link>
              ) : <div className="flex-1" />}
              {next ? (
                <Link to={`/paths/${path.slug}/lessons/${next.slug}`} className="group flex-1 p-5 rounded-xl card-elevated text-right">
                  <div className="text-xs uppercase tracking-widest text-primary mb-1 flex items-center justify-end gap-1">
                    Next <ArrowRight className="h-3 w-3" />
                  </div>
                  <div className="font-medium">{next.title}</div>
                </Link>
              ) : (
                <div className="flex-1 p-5 rounded-xl border border-dashed border-border text-right">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Finished</div>
                  <Button asChild variant="link" className="p-0 h-auto">
                    <Link to={`/paths/${path.slug}`}>Back to path overview <ArrowRight className="h-3.5 w-3.5" /></Link>
                  </Button>
                </div>
              )}
            </nav>
          </div>

          {/* TOC */}
          {toc.length > 0 && (
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-1.5">
                  <Hash className="h-3 w-3" /> On this page
                </div>
                <ul className="space-y-1.5 text-sm border-l border-border/70">
                  {toc.map((t) => {
                    const isActive = activeId === t.id;
                    return (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          className={cn(
                            "block -ml-px pl-3 py-1 border-l-2 transition-colors line-clamp-2",
                            isActive
                              ? "border-primary text-foreground font-medium"
                              : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                          )}
                        >
                          {t.text}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </Container>
    </article>
  );
};

function BlockList({
  icon: Icon, title, items, tone = "default",
}: {
  icon: React.ComponentType<{ className?: string }>; title: string; items: string[]; tone?: "default" | "warning";
}) {
  return (
    <div className="rounded-xl border border-border p-5 bg-card shadow-soft">
      <div className="flex items-center gap-2 mb-3">
        <Icon className={tone === "warning" ? "h-4 w-4 text-warning" : "h-4 w-4 text-primary"} />
        <h3 className="font-semibold tracking-tight">{title}</h3>
      </div>
      <ul className="space-y-2 text-sm text-foreground/85 leading-relaxed">
        {items.map((it, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-primary mt-1">·</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LessonPage;
