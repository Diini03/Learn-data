import { useParams, Link } from "react-router-dom";
import { ArrowRight, MessageSquare, ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";
import { interviewTracks, getInterviewTrack } from "@/data/interview";
import { Badge } from "@/components/content/Badge";
import { Helmet } from "react-helmet-async";

const levelColor = {
  "Bilow": "bg-success/15 text-success border-success/30",
  "Dhexdhexaad": "bg-warning/15 text-warning border-warning/30",
  "Sare": "bg-destructive/15 text-destructive border-destructive/30",
} as const;

const InterviewIndex = () => {
  const { track } = useParams();
  const current = track ? getInterviewTrack(track) : undefined;

  if (current) {
    return (
      <>
        <Helmet>
          <title>{current.title} — LearnData</title>
          <meta name="description" content={current.summary} />
        </Helmet>
        <Container size="prose" className="py-12">
          <Link
            to="/interview"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="h-4 w-4" /> Dhammaan tracks
          </Link>
          <header className="mb-10">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              {current.category} Interview
            </div>
            <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight mb-3 text-balance">
              {current.title}
            </h1>
            <p className="text-muted-foreground leading-relaxed">{current.summary}</p>
          </header>

          <div className="space-y-4">
            {current.questions.map((qa, i) => (
              <details
                key={i}
                className="group rounded-xl border border-border/70 bg-card overflow-hidden"
              >
                <summary className="cursor-pointer list-none px-5 py-4 flex items-start gap-4 hover:bg-secondary/30 transition-colors">
                  <span className="text-xs font-mono text-muted-foreground mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-medium leading-snug">{qa.q}</span>
                  <span className={`shrink-0 text-[10px] uppercase tracking-widest px-2 py-1 rounded-full border ${levelColor[qa.level]}`}>
                    {qa.level}
                  </span>
                </summary>
                <div className="px-5 pb-5 pt-1 border-t border-border/60 text-[15px] leading-relaxed text-foreground/85">
                  {qa.a}
                </div>
              </details>
            ))}
          </div>
        </Container>
      </>
    );
  }

  return (
    <div>
      <section className="relative overflow-hidden">
        <BackgroundMesh variant="soft" />
        <Container className="relative py-16 md:py-20">
          <header className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Interview
            </div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-4 text-balance">
              Su'aalaha ay dad shaqo raadinaya iska weydiiyaan.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Track kasta wuxuu kuu qeexayaa su'aalo dhab ah oo kala heer heer ah, jawaab kooban oo Soomaali ah.
            </p>
          </header>
        </Container>
      </section>

      <Container className="pb-24">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {interviewTracks.map((t) => (
            <Link
              key={t.slug}
              to={`/interview/${t.slug}`}
              className="group p-6 rounded-2xl card-elevated flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary grid place-items-center">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <Badge variant="outline">{t.category}</Badge>
              </div>
              <h3 className="font-serif text-xl leading-tight mb-2 tracking-tight">{t.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">{t.summary}</p>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-mono">{t.questions.length} su'aalo</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 group-hover:text-foreground transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default InterviewIndex;
