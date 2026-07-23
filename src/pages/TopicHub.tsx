import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, Database, Code2, Table2, BarChart3, Brain, Sigma } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";
import { notes, type NoteCategory } from "@/data/notes";
import { cheatsheets } from "@/data/cheatsheets";
import { interviewTracks } from "@/data/interview";
import { Badge } from "@/components/content/Badge";
import { Helmet } from "react-helmet-async";

const HUBS: Record<string, {
  category: NoteCategory;
  title: string;
  intro: string;
  icon: typeof Database;
  interviewSlug?: string;
  cheatsheetSlugs: string[];
}> = {
  sql: {
    category: "SQL",
    title: "SQL",
    intro:
      "SQL waa afka ugu badan ee laga isticmaalo shaqada xogta. Ka bilow query-ga ugu fudud ilaa window functions.",
    icon: Database,
    interviewSlug: "sql",
    cheatsheetSlugs: ["sql-basics"],
  },
  python: {
    category: "Python",
    title: "Python",
    intro:
      "Python waa afka isticmaalka guud ee data science: Pandas, NumPy, iyo modeling.",
    icon: Code2,
    interviewSlug: "python",
    cheatsheetSlugs: ["pandas", "numpy"],
  },
  excel: {
    category: "Excel",
    title: "Excel",
    intro:
      "Excel weli waa qalabka ugu badan ee lagu isticmaalo shirkadaha. Baro formulas iyo pivots si xirfad leh.",
    icon: Table2,
    interviewSlug: "excel",
    cheatsheetSlugs: ["excel-formulas"],
  },
  powerbi: {
    category: "Power BI",
    title: "Power BI",
    intro:
      "Power BI wuxuu kuu ogolaanayaa inaad ka abuurto dashboards nolol leh xog nadiif ah.",
    icon: BarChart3,
    interviewSlug: "powerbi",
    cheatsheetSlugs: ["dax"],
  },
  statistics: {
    category: "Statistics",
    title: "Statistics",
    intro:
      "Tirakoobka waa asaaska cilmiga xogta — celcelis, distributions, iyo tijaabinta hypothesis.",
    icon: Sigma,
    interviewSlug: "statistics",
    cheatsheetSlugs: [],
  },
  ml: {
    category: "Machine Learning",
    title: "Machine Learning",
    intro:
      "Machine Learning wuxuu kaa caawiyaa inaad ka baratid xogta qaabab, aad ka dibna saadaaliso mustaqbalka.",
    icon: Brain,
    interviewSlug: "machine-learning",
    cheatsheetSlugs: [],
  },
};

const TopicHub = () => {
  const { hub } = useParams();
  const conf = hub ? HUBS[hub] : undefined;
  if (!conf) return <Navigate to="/" replace />;

  const relatedNotes = notes.filter((n) => n.category === conf.category);
  const relatedCheats = cheatsheets.filter((c) => conf.cheatsheetSlugs.includes(c.slug));
  const relatedInterview = conf.interviewSlug
    ? interviewTracks.find((t) => t.slug === conf.interviewSlug)
    : undefined;

  const Icon = conf.icon;

  return (
    <>
      <Helmet>
        <title>{conf.title} — LearnData</title>
        <meta name="description" content={conf.intro} />
        <link rel="canonical" href={`https://learndata.diinikahiye.online/topics/${hub}`} />
      </Helmet>

      <section className="relative overflow-hidden">
        <BackgroundMesh variant="soft" />
        <Container className="relative py-16 md:py-20">
          <header className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary grid place-items-center">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Mowduuc
              </span>
            </div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-4 text-balance">
              {conf.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{conf.intro}</p>
          </header>
        </Container>
      </section>

      <Container className="pb-24 space-y-16">
        {relatedNotes.length > 0 && (
          <section>
            <div className="flex items-end justify-between mb-6">
              <h2 className="font-serif text-3xl tracking-tight">Qoraallo</h2>
              <Link to="/notes" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
                Dhammaan qoraallada <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {relatedNotes.map((n) => (
                <Link
                  key={n.slug}
                  to={`/notes/${n.slug}`}
                  className="group p-6 rounded-2xl card-elevated flex flex-col"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline">{n.category}</Badge>
                    <span className="text-xs text-muted-foreground font-mono">{n.minutes} daq</span>
                  </div>
                  <h3 className="font-serif text-xl leading-snug mb-2">{n.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 flex-1">{n.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {relatedCheats.length > 0 && (
          <section>
            <h2 className="font-serif text-3xl tracking-tight mb-6">Cheat Sheets</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {relatedCheats.map((c) => (
                <Link
                  key={c.slug}
                  to={`/cheatsheets/${c.slug}`}
                  className="group p-6 rounded-2xl card-elevated"
                >
                  <div className="text-xs text-muted-foreground uppercase tracking-widest mb-2">{c.category}</div>
                  <h3 className="font-serif text-xl mb-2">{c.title}</h3>
                  <p className="text-sm text-muted-foreground">{c.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {relatedInterview && (
          <section>
            <h2 className="font-serif text-3xl tracking-tight mb-6">Interview</h2>
            <Link
              to={`/interview/${relatedInterview.slug}`}
              className="group block p-6 rounded-2xl card-elevated"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl mb-1">{relatedInterview.title}</h3>
                  <p className="text-sm text-muted-foreground">{relatedInterview.summary}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </section>
        )}
      </Container>
    </>
  );
};

export default TopicHub;
