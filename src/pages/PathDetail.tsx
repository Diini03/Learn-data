import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, AlertTriangle } from "lucide-react";
import { paths } from "@/data/paths";
import { CodeBlock } from "@/components/content/CodeBlock";
import type { LessonBlock } from "@/data/types";

function Blocks({ body }: { body: LessonBlock[] }) {
  return (
    <div className="prose-lesson">
      {body.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i}>{b.text}</h2>;
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "p":
            return <p key={i}>{b.text}</p>;
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((it, j) => <li key={j}>{it}</li>)}
              </ul>
            );
          case "code":
            return (
              <div key={i} className="my-6 not-prose">
                <CodeBlock code={b.code} lang={b.lang} />
                {b.caption && <p className="mt-2 text-xs text-muted-foreground">{b.caption}</p>}
              </div>
            );
          case "callout":
            return (
              <div key={i} className="my-6 matte p-5 border-primary/30 bg-primary/[0.04]">
                {b.title && <div className="text-sm font-semibold mb-1">{b.title}</div>}
                <p className="text-[15px] leading-relaxed m-0">{b.text}</p>
              </div>
            );
          case "table":
            return (
              <div key={i} className="my-6 matte overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-secondary/50">
                    <tr>{b.headers.map((h) => <th key={h} className="text-left px-4 py-2.5 font-semibold">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-t border-border/50">
                        {r.map((c, k) => <td key={k} className="px-4 py-2.5 align-top">{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

export default function PathDetail() {
  const { slug, lesson } = useParams();
  const path = paths.find((p) => p.slug === slug);
  if (!path) return <Navigate to="/learn" replace />;

  const current = lesson ? path.lessons.find((l) => l.slug === lesson) : undefined;
  if (lesson && !current) return <Navigate to={`/learn/${path.slug}`} replace />;

  if (current) {
    const idx = path.lessons.indexOf(current);
    const next = path.lessons[idx + 1];
    const prev = path.lessons[idx - 1];
    return (
      <>
        <Helmet>
          <title>{current.title} — {path.title} — LearnData</title>
          <meta name="description" content={current.summary} />
        </Helmet>
        <article className="mx-auto max-w-3xl px-5 md:px-8 py-12">
          <Link to={`/learn/${path.slug}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> {path.title}
          </Link>
          <div className="mt-6 flex items-center gap-3 text-xs text-muted-foreground font-mono">
            <span>Lesson {idx + 1} of {path.lessons.length}</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {current.minutes} min</span>
          </div>
          <h1 className="mt-3 font-display text-3xl md:text-5xl leading-[1.05] text-balance">{current.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">{current.summary}</p>

          <div className="mt-10"><Blocks body={current.body} /></div>

          <section className="mt-10 matte p-6">
            <div className="flex items-center gap-2 mb-4 text-sm font-semibold"><CheckCircle2 className="h-4 w-4 text-primary" /> Key concepts</div>
            <ul className="space-y-2 text-[15px] text-foreground/85">
              {current.keyConcepts.map((k, i) => <li key={i}>· {k}</li>)}
            </ul>
          </section>

          <section className="mt-4 matte p-6 border-destructive/30 bg-destructive/[0.04]">
            <div className="flex items-center gap-2 mb-4 text-sm font-semibold"><AlertTriangle className="h-4 w-4 text-destructive" /> Common mistakes</div>
            <ul className="space-y-2 text-[15px] text-foreground/85">
              {current.commonMistakes.map((k, i) => <li key={i}>× {k}</li>)}
            </ul>
          </section>

          <section className="mt-4 matte p-6 border-primary/30 bg-primary/[0.04]">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Practice</div>
            <p className="text-[16px] leading-relaxed">{current.practice}</p>
          </section>

          <nav className="mt-12 pt-8 border-t border-border/60 flex items-center justify-between gap-4">
            {prev ? (
              <Link to={`/learn/${path.slug}/${prev.slug}`} className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" /> {prev.title}
              </Link>
            ) : <span />}
            {next && (
              <Link to={`/learn/${path.slug}/${next.slug}`} className="text-sm text-primary inline-flex items-center gap-2 text-right">
                {next.title} <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </nav>
        </article>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{path.title} — LearnData</title>
        <meta name="description" content={path.description} />
      </Helmet>

      <section className="border-b border-border/70 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-14 md:py-16">
          <Link to="/learn" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Learning path
          </Link>
          <div className="mt-6 flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider">
            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary">{path.level}</span>
            <span className="text-muted-foreground">{path.hours} hours · {path.lessons.length} lessons</span>
          </div>
          <h1 className="mt-4 font-display text-4xl md:text-6xl leading-[1.02] text-balance max-w-3xl">{path.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl text-pretty">{path.description}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 md:px-8 py-12 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h2 className="font-display text-2xl mb-5">Lessons</h2>
          <ol className="space-y-3">
            {path.lessons.map((l, i) => (
              <li key={l.slug}>
                <Link to={`/learn/${path.slug}/${l.slug}`} className="group flex items-start gap-4 matte p-5 hover-lift">
                  <span className="font-mono text-sm text-primary mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <div className="font-medium group-hover:text-primary transition-colors">{l.title}</div>
                    <p className="text-sm text-muted-foreground mt-1 text-pretty">{l.summary}</p>
                  </div>
                  <span className="ml-auto shrink-0 text-xs text-muted-foreground font-mono">{l.minutes}m</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>

        <aside className="space-y-6">
          <div className="matte p-6">
            <h2 className="font-display text-lg mb-3">What you will be able to do</h2>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {path.overview.map((o, i) => (
                <li key={i} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" /><span>{o}</span></li>
              ))}
            </ul>
          </div>
          {path.exercises?.length > 0 && (
            <div className="matte p-6">
              <h2 className="font-display text-lg mb-3">Practice</h2>
              <ul className="space-y-3 text-sm">
                {path.exercises.slice(0, 5).map((e) => (
                  <li key={e.slug}>
                    <div className="font-medium">{e.title}</div>
                    <p className="text-muted-foreground text-xs mt-0.5">{e.prompt}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
