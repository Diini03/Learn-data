import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Clock, CheckCircle2, AlertTriangle, Lightbulb } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { CodeBlock } from "@/components/content/CodeBlock";
import { getNote, notes } from "@/data/notes";
import { getCheatsheet } from "@/data/cheatsheets";

function TopBar({ label, to = "/" }: { label: string; to?: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-4xl px-6 h-14 flex items-center justify-between">
        <Link to={to} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> {label}
        </Link>
        <Link to="/" className="inline-flex items-center gap-2">
          <div className="h-5 w-5 rounded-md bg-primary/90 grid place-items-center">
            <span className="font-serif text-background text-xs leading-none">L</span>
          </div>
          <span className="font-serif text-base">LearnData</span>
        </Link>
      </div>
    </header>
  );
}

function NoteView({ slug }: { slug: string }) {
  const note = getNote(slug);
  if (!note) return <Navigate to="/" replace />;
  const related = note.related.map((s) => notes.find((n) => n.slug === s)).filter(Boolean) as typeof notes;

  return (
    <>
      <Helmet>
        <title>{note.title} — LearnData</title>
        <meta name="description" content={note.summary} />
        <link rel="canonical" href={`https://learndata.diinikahiye.online/read/note/${note.slug}`} />
      </Helmet>
      <TopBar label="Ku noqo canvas" to="/#notes" />
      <article className="mx-auto max-w-3xl px-6 py-14">
        <div className="flex items-center gap-3 mb-5 text-xs text-muted-foreground">
          <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono uppercase text-[10px] tracking-wider">{note.category}</span>
          <span className="inline-flex items-center gap-1 font-mono"><Clock className="h-3 w-3" /> {note.minutes} daq</span>
          <span>· {note.updated}</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] mb-4 text-balance">{note.title}</h1>
        <p className="text-lg text-muted-foreground leading-relaxed text-pretty">{note.summary}</p>

        <section className="mt-12">
          <h2 className="font-serif text-2xl mb-3">Qeexid</h2>
          <p className="prose-lesson">{note.definition}</p>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl mb-3">{note.example.title}</h2>
          <CodeBlock code={note.example.body} lang="text" />
        </section>

        <section className="mt-10 lifted p-6">
          <div className="flex items-center gap-2 mb-4 text-sm font-semibold"><Lightbulb className="h-4 w-4 text-primary" /> Xusuusin muhiim ah</div>
          <ul className="space-y-2.5">
            {note.importantNotes.map((it, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-foreground/85">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary mt-1" /><span>{it}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 matte p-6 border-destructive/30 bg-destructive/[0.04]">
          <div className="flex items-center gap-2 mb-4 text-sm font-semibold"><AlertTriangle className="h-4 w-4 text-destructive" /> Qaladaadka caadiga ah</div>
          <ul className="space-y-2.5">
            {note.commonMistakes.map((it, i) => (
              <li key={i} className="text-[15px] leading-relaxed text-foreground/85 flex gap-3">
                <span className="text-destructive font-mono">×</span><span>{it}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 matte p-6 border-primary/30 bg-primary/[0.04]">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Su'aal la ku dhaqmaayo</div>
          <p className="text-[16px] leading-relaxed">{note.practice}</p>
        </section>

        {related.length > 0 && (
          <section className="mt-14 pt-10 border-t border-border/60">
            <h2 className="font-serif text-2xl mb-5">Qoraallo la xiriira</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <Link key={r.slug} to={`/read/note/${r.slug}`} className="matte p-4 hover-lift">
                  <div className="text-xs text-muted-foreground mb-1">{r.category}</div>
                  <div className="font-medium">{r.title}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}

function CheatView({ slug }: { slug: string }) {
  const c = getCheatsheet(slug);
  if (!c) return <Navigate to="/" replace />;
  return (
    <>
      <Helmet>
        <title>{c.title} — LearnData</title>
        <meta name="description" content={c.summary} />
        <link rel="canonical" href={`https://learndata.diinikahiye.online/read/cheat/${c.slug}`} />
      </Helmet>
      <TopBar label="Ku noqo canvas" to="/#cheats" />
      <div className="mx-auto max-w-5xl px-6 py-14">
        <header className="mb-10 max-w-3xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary mb-3">{c.category} · Cheat sheet</div>
          <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] mb-3 text-balance">{c.title}</h1>
          <p className="text-muted-foreground leading-relaxed">{c.summary}</p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {c.sections.map((sec) => (
            <section key={sec.title} className="matte overflow-hidden">
              <header className="px-5 py-3 border-b border-border/60 bg-secondary/40">
                <h2 className="text-sm font-semibold">{sec.title}</h2>
              </header>
              <ul className="divide-y divide-border/40">
                {sec.rows.map((r, i) => (
                  <li key={i} className="px-5 py-3 grid grid-cols-[1fr_1.2fr] gap-4 items-start">
                    <code className="font-mono text-[13px] text-primary bg-primary/[0.06] px-2 py-1 rounded break-words">{r.command}</code>
                    <div>
                      <p className="text-sm text-foreground/90 leading-snug">{r.purpose}</p>
                      {r.example && <p className="mt-1 text-xs text-muted-foreground font-mono">{r.example}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

const Reader = () => {
  const { kind, slug } = useParams<{ kind: string; slug: string }>();
  if (!slug) return <Navigate to="/" replace />;
  if (kind === "note") return <NoteView slug={slug} />;
  if (kind === "cheat") return <CheatView slug={slug} />;
  return <Navigate to="/" replace />;
};

export default Reader;
