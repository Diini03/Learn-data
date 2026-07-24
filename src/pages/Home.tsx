import { Link } from "react-router-dom";
import { useState } from "react";
import {
  ArrowRight,
  Search,
  Database,
  Code2,
  Table2,
  BarChart3,
  Brain,
  Sigma,
  FileText,
  BookOpen,
  MessageSquare,
  Library,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";
import { notes } from "@/data/notes";
import { cheatsheets } from "@/data/cheatsheets";
import { interviewTracks } from "@/data/interview";
import { projects } from "@/data/projects";
import { glossary } from "@/data/glossary";
import { Badge } from "@/components/content/Badge";
import { QuoteTicker } from "@/components/brand/QuoteTicker";

const categories = [
  { slug: "sql", label: "SQL", icon: Database, note: "Query, JOIN, window functions" },
  { slug: "python", label: "Python", icon: Code2, note: "Pandas, NumPy, EDA" },
  { slug: "excel", label: "Excel", icon: Table2, note: "Pivot, XLOOKUP, Power Query" },
  { slug: "powerbi", label: "Power BI", icon: BarChart3, note: "DAX, dashboards" },
  { slug: "statistics", label: "Statistics", icon: Sigma, note: "Distributions, testing" },
  { slug: "ml", label: "Machine Learning", icon: Brain, note: "Regression, classification" },
];

const popularNotes = notes.slice(0, 6);
const popularCheats = cheatsheets.slice(0, 4);
const featuredProjects = projects.slice(0, 3);
const topInterview = interviewTracks.slice(0, 3);
const glossaryTeaser = glossary.slice(0, 8);

const Home = () => {
  const [q, setQ] = useState("");

  return (
    <div>
      {/* HERO — knowledge search */}
      <section className="relative overflow-hidden">
        <BackgroundMesh />
        <Container size="wide" className="relative pt-16 md:pt-24 pb-16">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-6 rounded-full border border-border/70 bg-background/70 backdrop-blur px-3 py-1 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              LearnData · Xarunta cilmiga xogta ee Soomaaliyeed
            </div>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.02] tracking-tight text-balance mb-6">
              Baro <em className="not-italic gradient-text">cilmiga xogta</em>
              <br /> shan daqiiqo kaliya.
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty mb-8">
              Qoraallo gaagaaban, cheat sheets iyo su'aalo interview — SQL, Python, Excel,
              Power BI, Statistics, iyo Machine Learning. Dhammaan si Soomaali ah, ilaa iyo
              erey-bixin dhamaystiran.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
              }}
              className="relative max-w-xl mx-auto"
              role="search"
            >
              <label htmlFor="hero-search" className="sr-only">Raadi cilmi</label>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                id="hero-search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Raadi cilmi… tusaale: SQL JOIN, Pandas, DAX"
                className="w-full h-14 pl-12 pr-28 rounded-2xl border border-border/70 bg-card/80 backdrop-blur text-[15px] shadow-soft focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10"
              />
              <kbd className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:inline-flex h-6 items-center rounded border border-border bg-background px-2 font-mono text-[10px] text-muted-foreground">
                ⌘K
              </kbd>
            </form>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
              {["SQL JOIN", "Pandas", "Pivot Table", "DAX", "Regression", "Overfitting"].map((tag) => (
                <Link
                  key={tag}
                  to={`/notes`}
                  className="px-3 py-1.5 rounded-full border border-border/60 bg-background/60 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* AMBIENT QUOTE TICKER */}
      <QuoteTicker />

      {/* TODAY'S TOPIC */}
      <section className="border-y border-border/60 bg-secondary/30">
        <Container size="wide" className="py-14">
          <div className="grid gap-6 lg:grid-cols-[auto_1fr] items-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> Maanta la baranayo
            </div>
            <Link
              to={`/notes/${notes[0].slug}`}
              className="group grid gap-6 md:grid-cols-[1fr_auto] items-center p-6 rounded-2xl bg-card border border-border/70 hover:border-primary/40 hover:shadow-lift transition-all"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">{notes[0].category}</Badge>
                  <span className="text-xs text-muted-foreground font-mono">{notes[0].minutes} daq akhris</span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl leading-tight mb-2 tracking-tight">
                  {notes[0].title}
                </h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  {notes[0].summary}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-sm text-primary group-hover:gap-3 transition-all">
                Akhri qoraalka <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          </div>
        </Container>
      </section>

      {/* LEARNING CATEGORIES */}
      <section>
        <Container size="wide" className="py-20">
          <SectionHead
            eyebrow="Qaybaha waxbarasho"
            title="Dooro qaybta aad rabto inaad ka bilowdo."
            intro="Mowduuc kasta wuxuu leeyahay qoraallo gaagaaban, cheat sheets iyo mashaariic. Bilow meesha kugu habboon."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/topics/${c.slug}`}
                className="group p-6 rounded-2xl card-elevated"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary grid place-items-center">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 group-hover:text-foreground transition-all" />
                </div>
                <h3 className="font-serif text-2xl leading-tight mb-1">{c.label}</h3>
                <p className="text-sm text-muted-foreground">{c.note}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* POPULAR NOTES */}
      <section className="border-y border-border/60 bg-secondary/30">
        <Container size="wide" className="py-20">
          <SectionHead
            eyebrow="Qoraallada caanka ah"
            title="Akhrin shan daqiiqo, faa'iido umurka oo dhan."
            cta={{ label: "Dhammaan qoraallada", to: "/notes" }}
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {popularNotes.map((n) => (
              <Link
                key={n.slug}
                to={`/notes/${n.slug}`}
                className="group p-6 rounded-2xl card-elevated flex flex-col"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline">{n.category}</Badge>
                  <span className="text-xs text-muted-foreground font-mono">{n.minutes} daq</span>
                </div>
                <h3 className="font-serif text-xl leading-snug mb-2 tracking-tight">{n.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">{n.summary}</p>
                <div className="text-sm inline-flex items-center gap-1 text-foreground/80 group-hover:gap-2 group-hover:text-foreground transition-all">
                  Akhri <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* CHEAT SHEETS */}
      <section>
        <Container size="wide" className="py-20">
          <SectionHead
            eyebrow="Cheat sheets degdeg ah"
            title="Reference cards hal bog ah oo aad had iyo jeer ku laabatid."
            cta={{ label: "Dhammaan cheat sheets", to: "/cheatsheets" }}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popularCheats.map((c) => (
              <Link
                key={c.slug}
                to={`/cheatsheets/${c.slug}`}
                className="group p-5 rounded-xl card-elevated"
              >
                <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary grid place-items-center mb-3">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{c.category}</div>
                <h3 className="font-medium leading-tight mb-2">{c.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2">{c.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="border-y border-border/60 bg-secondary/30">
        <Container size="wide" className="py-20">
          <SectionHead
            eyebrow="Mashaariicda la doorbiday"
            title="Wax dhaqameed dhis oo aad ku dari karto CV-gaaga."
            cta={{ label: "Maktabadda mashaariicda", to: "/projects" }}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {featuredProjects.map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="group block p-6 rounded-2xl card-elevated"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="outline">{p.difficulty}</Badge>
                  <span className="text-xs text-muted-foreground">{p.skills[0]}</span>
                </div>
                <h3 className="font-serif text-2xl mb-3 leading-tight">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">{p.summary}</p>
                <div className="text-sm inline-flex items-center gap-1 text-foreground group-hover:gap-2 transition-all">
                  Fur mashruuca <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* INTERVIEW */}
      <section>
        <Container size="wide" className="py-20">
          <SectionHead
            eyebrow="Su'aalaha interview-ka"
            title="U diyaari shaqada xigta kaa filan."
            cta={{ label: "Dhammaan tracks", to: "/interview" }}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {topInterview.map((t) => (
              <Link
                key={t.slug}
                to={`/interview/${t.slug}`}
                className="group p-6 rounded-2xl card-elevated"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary grid place-items-center mb-4">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl leading-tight mb-2">{t.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{t.summary}</p>
                <div className="text-xs text-muted-foreground font-mono">
                  {t.questions.length} su'aalo · {t.category}
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* GLOSSARY TEASER */}
      <section className="border-y border-border/60 bg-secondary/30">
        <Container size="wide" className="py-20">
          <SectionHead
            eyebrow="Erey-bixinta"
            title="Ereyada farsamada oo si Soomaali ah loo sharaxay."
            cta={{ label: "Dhammaan ereyada", to: "/glossary" }}
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {glossaryTeaser.map((t) => (
              <Link
                key={t.term}
                to={`/glossary`}
                className="p-4 rounded-xl border border-border/60 bg-card hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-medium">{t.term}</span>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{t.category}</span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{t.definition}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* COMMUNITY RESOURCES */}
      <section>
        <Container size="wide" className="py-20">
          <SectionHead
            eyebrow="Ilaha bulshada"
            title="Buugag, datasets, iyo qalab la doorbiday."
            cta={{ label: "Ilaha oo dhan", to: "/resources" }}
          />
          <Link
            to="/resources"
            className="group flex items-center justify-between gap-4 p-6 rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 via-info/5 to-transparent hover:border-primary/40 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary text-primary-foreground grid place-items-center shadow-glow">
                <Library className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl leading-tight">Buugag, datasets iyo tutorials la doorbiday</h3>
                <p className="text-sm text-muted-foreground">Ilaha ugu wanaagsan ee ay LearnData ku talisay ardayda.</p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
          </Link>
        </Container>
      </section>
    </div>
  );
};

function SectionHead({
  eyebrow, title, intro, cta,
}: {
  eyebrow: string; title: string; intro?: string; cta?: { label: string; to: string };
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
      <div className="max-w-2xl">
        <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          {eyebrow}
        </div>
        <h2 className="font-serif text-3xl md:text-4xl leading-[1.1] text-balance tracking-tight">{title}</h2>
        {intro && <p className="mt-3 text-muted-foreground leading-relaxed text-pretty">{intro}</p>}
      </div>
      {cta && (
        <Link
          to={cta.to}
          className="text-sm inline-flex items-center gap-1 self-start md:self-end text-foreground hover:gap-2 transition-all"
        >
          {cta.label} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

export default Home;
