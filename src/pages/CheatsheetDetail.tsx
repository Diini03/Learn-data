import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { getCheatsheet } from "@/data/cheatsheets";
import { Helmet } from "react-helmet-async";

const CheatsheetDetail = () => {
  const { slug } = useParams();
  const c = slug ? getCheatsheet(slug) : undefined;
  if (!c) return <Navigate to="/cheatsheets" replace />;

  return (
    <>
      <Helmet>
        <title>{c.title} — LearnData</title>
        <meta name="description" content={c.summary} />
        <link rel="canonical" href={`https://learndata.diinikahiye.online/cheatsheets/${c.slug}`} />
      </Helmet>
      <Container size="wide" className="py-12">
        <Link
          to="/cheatsheets"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Dhammaan cheat sheets
        </Link>

        <header className="mb-10 max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            {c.category} · Cheat Sheet
          </div>
          <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight mb-3 text-balance">
            {c.title}
          </h1>
          <p className="text-muted-foreground leading-relaxed">{c.summary}</p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {c.sections.map((sec) => (
            <section key={sec.title} className="rounded-2xl border border-border/70 bg-card overflow-hidden">
              <header className="px-5 py-3 border-b border-border/60 bg-secondary/40">
                <h2 className="text-sm font-semibold tracking-tight">{sec.title}</h2>
              </header>
              <ul className="divide-y divide-border/50">
                {sec.rows.map((r, i) => (
                  <li key={i} className="px-5 py-3 grid grid-cols-[1fr_1.2fr] gap-4 items-start">
                    <code className="font-mono text-[13px] text-primary bg-primary/[0.06] px-2 py-1 rounded break-words">
                      {r.command}
                    </code>
                    <div>
                      <p className="text-sm text-foreground/90 leading-snug">{r.purpose}</p>
                      {r.example && (
                        <p className="mt-1 text-xs text-muted-foreground font-mono">{r.example}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
};

export default CheatsheetDetail;
