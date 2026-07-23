import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, AlertTriangle, Lightbulb } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/content/Badge";
import { CodeBlock } from "@/components/content/CodeBlock";
import { getNote, notes } from "@/data/notes";
import { Helmet } from "react-helmet-async";

const NoteDetail = () => {
  const { slug } = useParams();
  const note = slug ? getNote(slug) : undefined;
  if (!note) return <Navigate to="/notes" replace />;

  const related = note.related
    .map((s) => notes.find((n) => n.slug === s))
    .filter(Boolean);

  return (
    <>
      <Helmet>
        <title>{note.title} — LearnData</title>
        <meta name="description" content={note.summary} />
        <link rel="canonical" href={`https://learndata.diinikahiye.online/notes/${note.slug}`} />
        <meta property="og:title" content={`${note.title} — LearnData`} />
        <meta property="og:description" content={note.summary} />
      </Helmet>

      <Container size="prose" className="py-12">
        <Link
          to="/notes"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Dhammaan qoraallada
        </Link>

        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="outline">{note.category}</Badge>
            <span className="text-xs text-muted-foreground font-mono inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {note.minutes} daqiiqo akhris
            </span>
            <span className="text-xs text-muted-foreground">· Cusboonaysiin: {note.updated}</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight text-balance mb-4">
            {note.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            {note.summary}
          </p>
        </header>

        <section className="mb-10">
          <h2 className="font-serif text-2xl mb-3 tracking-tight">Qeexid</h2>
          <p className="text-[17px] leading-[1.75] text-foreground/85">{note.definition}</p>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-2xl mb-3 tracking-tight">{note.example.title}</h2>
          <CodeBlock code={note.example.body} lang="text" />
        </section>

        <section className="mb-10 p-6 rounded-2xl border border-border/60 bg-secondary/30">
          <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-foreground">
            <Lightbulb className="h-4 w-4 text-primary" /> Xusuusin muhiim ah
          </div>
          <ul className="space-y-2.5">
            {note.importantNotes.map((it, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-foreground/85">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary mt-1" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10 p-6 rounded-2xl border border-destructive/30 bg-destructive/[0.04]">
          <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-foreground">
            <AlertTriangle className="h-4 w-4 text-destructive" /> Qaladaadka caadiga ah
          </div>
          <ul className="space-y-2.5">
            {note.commonMistakes.map((it, i) => (
              <li key={i} className="text-[15px] leading-relaxed text-foreground/85 flex gap-3">
                <span className="text-destructive font-mono">×</span>
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10 p-6 rounded-2xl border border-primary/30 bg-primary/[0.04]">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            Su'aal la ku dhaqmaayo
          </div>
          <p className="text-[16px] leading-relaxed text-foreground">{note.practice}</p>
        </section>

        {related.length > 0 && (
          <section className="mt-14 pt-10 border-t border-border/60">
            <h2 className="font-serif text-2xl mb-5 tracking-tight">Qoraallo la xiriira</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((r) => r && (
                <Link
                  key={r.slug}
                  to={`/notes/${r.slug}`}
                  className="group p-4 rounded-xl card-elevated"
                >
                  <div className="text-xs text-muted-foreground mb-1">{r.category}</div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium">{r.title}</span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 group-hover:text-foreground transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  );
};

export default NoteDetail;
