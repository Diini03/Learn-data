import { Link, useParams } from "react-router-dom";
import { getPath } from "@/data/paths";
import NotFound from "./NotFound";
import { LessonRenderer } from "@/components/content/LessonRenderer";
import { Badge } from "@/components/content/Badge";
import { Callout } from "@/components/content/Callout";
import { ArrowLeft, ArrowRight, ChevronRight, Clock, AlertTriangle, ListChecks, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";

const LessonPage = () => {
  const { slug, lessonSlug } = useParams();
  const path = slug ? getPath(slug) : undefined;
  const lesson = path?.lessons.find((l) => l.slug === lessonSlug);
  if (!path || !lesson) return <NotFound />;

  const idx = path.lessons.findIndex((l) => l.slug === lesson.slug);
  const prev = idx > 0 ? path.lessons[idx - 1] : null;
  const next = path.lessons[idx + 1] ?? (lesson.nextSlug ? path.lessons.find((l) => l.slug === lesson.nextSlug) : null);
  const progress = Math.round(((idx + 1) / path.lessons.length) * 100);

  return (
    <article>
      {/* progress bar */}
      <div className="sticky top-16 z-30 h-0.5 bg-border/50">
        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${progress}%` }}
          aria-label={`Lesson progress ${progress}%`}
        />
      </div>

      <Container size="prose" className="py-12 md:py-16">
        <nav className="text-sm text-muted-foreground mb-8 flex items-center gap-1.5 flex-wrap">
          <Link to="/paths" className="hover:text-foreground">Paths</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to={`/paths/${path.slug}`} className="hover:text-foreground">{path.title}</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground">Lesson {idx + 1}</span>
        </nav>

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

        <nav className="mt-16 flex flex-col sm:flex-row gap-4 items-stretch">
          {prev ? (
            <Link
              to={`/paths/${path.slug}/lessons/${prev.slug}`}
              className="group flex-1 p-5 rounded-xl card-elevated"
            >
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1 flex items-center gap-1">
                <ArrowLeft className="h-3 w-3" /> Previous
              </div>
              <div className="font-medium">{prev.title}</div>
            </Link>
          ) : <div className="flex-1" />}
          {next ? (
            <Link
              to={`/paths/${path.slug}/lessons/${next.slug}`}
              className="group flex-1 p-5 rounded-xl card-elevated text-right"
            >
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
