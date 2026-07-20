import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, FolderKanban, Route as RouteIcon, Sparkles, GraduationCap, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { paths } from "@/data/paths";
import { projects } from "@/data/projects";
import { resources } from "@/data/resources";
import { PathCard } from "@/components/content/PathCard";
import { Badge } from "@/components/content/Badge";

const featuredProjects = projects.slice(0, 3);
const featuredResources = resources.slice(0, 4);

const allLessons = paths.flatMap((p) => p.lessons.map((l) => ({ ...l, path: p })));
const latestLessons = allLessons.slice(0, 4);

const tools = [
  { name: "Excel", note: "Spreadsheets" },
  { name: "SQL", note: "Databases" },
  { name: "Python", note: "Pandas" },
  { name: "Power BI", note: "Dashboards" },
  { name: "Git", note: "Version control" },
  { name: "Tableau", note: "Visualization" },
];

const Home = () => {
  return (
    <div>
      {/* HERO */}
      <section className="container pt-20 lg:pt-28 pb-24">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted-foreground mb-8">
            <span className="h-px w-8 bg-foreground/30" />
            XogBaro · Learn Data
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[88px] leading-[0.98] tracking-tight text-balance mb-8">
            Learn data analysis <em className="text-primary not-italic">through practice</em>, not videos.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed text-pretty mb-10">
            An open, editorial platform for anyone becoming a data analyst. Structured paths in Excel, SQL, Python,
            Power BI, and Statistics — written like a good textbook, not a course sales page.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link to="/paths">
                Explore learning paths
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/roadmap">See the roadmap</Link>
            </Button>
          </div>

          <dl className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl">
            {[
              { k: "8", v: "Learning paths" },
              { k: `${allLessons.length}+`, v: "Lessons" },
              { k: `${projects.length}`, v: "Projects" },
              { k: "Free", v: "Forever" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-serif text-4xl">{s.k}</dt>
                <dd className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <SectionDivider />

      {/* LEARNING PATHS */}
      <section className="container py-24">
        <SectionHead
          eyebrow="Learning Paths"
          title="A curriculum, not a playlist."
          intro="Each path takes you from first click to a finished project. Read them like chapters — in order or the ones you need."
          cta={{ label: "All paths", to: "/paths" }}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {paths.slice(0, 6).map((p) => (
            <PathCard key={p.slug} path={p} />
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="container py-24">
          <SectionHead
            eyebrow="Why learn data analysis"
            title="Every industry runs on questions about data."
            intro="Analysts translate messy numbers into decisions. It's one of the few skills that transfers cleanly between finance, healthcare, retail, and product."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Grounded in practice",
                body: "Every lesson ends with a small task. No passive reading — you write formulas, queries, and code as you go.",
              },
              {
                icon: Sparkles,
                title: "Written by an instructor",
                body: "Content is written the way a good teacher would explain it in person, with real business examples and honest tradeoffs.",
              },
              {
                icon: GraduationCap,
                title: "Portfolio-first",
                body: "You'll finish with three or four projects worth linking on a résumé. That beats a wall of certificates.",
              },
            ].map((f) => (
              <div key={f.title} className="p-6 rounded-xl bg-background border border-border">
                <f.icon className="h-5 w-5 mb-4 text-primary" />
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="container py-24">
        <SectionHead
          eyebrow="Featured projects"
          title="Build something you'd link on your résumé."
          intro="Every project comes with a dataset recommendation, expected outcome, and step-by-step brief."
          cta={{ label: "Project library", to: "/projects" }}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {featuredProjects.map((p) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className="group block p-6 rounded-xl border border-border hover:border-foreground/40 transition-colors bg-card"
            >
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="outline">{p.difficulty}</Badge>
                <span className="text-xs text-muted-foreground">{p.skills[0]}</span>
              </div>
              <h3 className="font-serif text-2xl mb-3 leading-tight">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">{p.summary}</p>
              <div className="text-sm inline-flex items-center gap-1 text-foreground group-hover:gap-2 transition-all">
                Read the brief <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ROADMAP TEASER */}
      <section className="border-y border-border/60">
        <div className="container py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] items-center">
            <div>
              <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4">
                Learning roadmap
              </div>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-4 text-balance">
                One path from spreadsheet to first analyst job.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 max-w-md">
                Not sure where to begin? The roadmap orders every path into a single sequence. Follow it,
                skip what you know, and finish with a portfolio.
              </p>
              <Button asChild variant="outline">
                <Link to="/roadmap">Open the roadmap <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
            <ol className="relative border-l border-border/70 pl-6 space-y-4">
              {["Excel", "SQL", "Python", "Power BI", "Statistics", "Portfolio", "Career"].map((s, i) => (
                <li key={s} className="relative">
                  <span className="absolute -left-[29px] top-0.5 h-4 w-4 rounded-full border border-border bg-background grid place-items-center text-[10px] font-mono text-muted-foreground">
                    {i + 1}
                  </span>
                  <div className="text-base">{s}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* POPULAR RESOURCES */}
      <section className="container py-24">
        <SectionHead
          eyebrow="Popular resources"
          title="A small, opinionated library."
          intro="Books, datasets, and cheat sheets that actually deserve your evening."
          cta={{ label: "All resources", to: "/resources" }}
        />
        <div className="grid gap-4 md:grid-cols-2">
          {featuredResources.map((r) => (
            <div key={r.title} className="p-5 rounded-lg border border-border bg-card">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="muted">{r.kind}</Badge>
                {r.author && <span className="text-xs text-muted-foreground">{r.author}</span>}
              </div>
              <h3 className="text-base font-semibold mb-1">{r.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LATEST LESSONS */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="container py-24">
          <SectionHead
            eyebrow="Latest lessons"
            title="Pick one and read for ten minutes."
          />
          <div className="grid gap-3">
            {latestLessons.map((l) => (
              <Link
                key={l.slug + l.path.slug}
                to={`/paths/${l.path.slug}/lessons/${l.slug}`}
                className="group flex items-center justify-between gap-4 p-5 rounded-lg border border-border bg-background hover:border-foreground/40 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                    {l.path.title}
                  </div>
                  <div className="font-medium truncate">{l.title}</div>
                  <div className="text-sm text-muted-foreground line-clamp-1">{l.summary}</div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-xs text-muted-foreground">{l.minutes} min</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 group-hover:text-foreground transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="container py-24">
        <SectionHead
          eyebrow="Frequently used tools"
          title="The stack we teach with."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {tools.map((t) => (
            <div key={t.name} className="p-5 rounded-lg border border-border bg-card text-center">
              <div className="font-serif text-2xl">{t.name}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{t.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-24">
        <div className="rounded-2xl border border-border p-10 md:p-16 bg-secondary/40 text-center">
          <Code2 className="h-6 w-6 mx-auto mb-6 text-primary" />
          <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-4 text-balance">
            Start with the first lesson.
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            No sign-up, no paywall. Open Excel or a text editor and follow along.
          </p>
          <Button asChild size="lg">
            <Link to="/paths/excel/lessons/getting-started">
              Begin: Getting comfortable in a spreadsheet <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

function SectionHead({
  eyebrow,
  title,
  intro,
  cta,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  cta?: { label: string; to: string };
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
      <div className="max-w-2xl">
        <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-3">
          {eyebrow}
        </div>
        <h2 className="font-serif text-3xl md:text-5xl leading-tight text-balance">{title}</h2>
        {intro && <p className="mt-4 text-muted-foreground leading-relaxed text-pretty">{intro}</p>}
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

function SectionDivider() {
  return <div className="container"><hr className="border-border/60" /></div>;
}

export default Home;
