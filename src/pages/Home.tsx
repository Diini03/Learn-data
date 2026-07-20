import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Sparkles, GraduationCap, LineChart as LineIcon, Route as RouteIcon, Database, Code2, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { paths } from "@/data/paths";
import { projects } from "@/data/projects";
import { PathCard } from "@/components/content/PathCard";
import { Badge } from "@/components/content/Badge";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";
import { BarChartCard, LineChartCard, DonutChartCard } from "@/components/content/Charts";
import { LogoMark } from "@/components/brand/Logo";

const featuredProjects = projects.slice(0, 3);
const allLessons = paths.flatMap((p) => p.lessons.map((l) => ({ ...l, path: p })));
const latestLessons = allLessons.slice(0, 4);

const growthData = [
  { year: "2019", jobs: 42 }, { year: "2020", jobs: 55 }, { year: "2021", jobs: 74 },
  { year: "2022", jobs: 92 }, { year: "2023", jobs: 118 }, { year: "2024", jobs: 141 }, { year: "2025", jobs: 168 },
];
const skillBars = [
  { skill: "Excel", demand: 82 }, { skill: "SQL", demand: 96 }, { skill: "Python", demand: 88 },
  { skill: "Power BI", demand: 71 }, { skill: "Stats", demand: 64 },
];
const timeSplit = [
  { name: "Cleaning", value: 45 }, { name: "Analysis", value: 30 },
  { name: "Reporting", value: 15 }, { name: "Meetings", value: 10 },
];

const tools = [
  { name: "Excel", note: "Spreadsheets" },
  { name: "SQL", note: "Databases" },
  { name: "Python", note: "Pandas · Numpy" },
  { name: "Power BI", note: "Dashboards" },
  { name: "Git", note: "Version control" },
  { name: "Tableau", note: "Visualization" },
];

const Home = () => {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <BackgroundMesh />
        <Container size="wide" className="relative pt-20 lg:pt-28 pb-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-8 rounded-full border border-border/70 bg-background/70 backdrop-blur px-3 py-1 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              LearnData · Open source · Free forever
            </div>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-[84px] leading-[0.98] tracking-tight text-balance mb-8">
              A modern way to
              <br />
              learn <em className="not-italic gradient-text">data analysis</em>.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed text-pretty mb-10">
              Structured paths, real projects, and a reference library — all in one calm,
              editorial place. Written like a good textbook, not a course sales page.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="shadow-glow">
                <Link to="/paths">
                  Start learning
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
                { k: "$0", v: "Forever" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-serif text-4xl md:text-5xl gradient-text">{s.k}</dt>
                  <dd className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Floating brand emblem */}
          <div className="absolute right-8 top-24 hidden xl:block">
            <div className="relative h-56 w-56">
              <div className="absolute inset-0 rounded-3xl bg-primary/20 blur-3xl animate-blob" />
              <div className="relative h-full w-full rounded-3xl border border-border/60 bg-card/70 backdrop-blur-xl p-8 shadow-lift">
                <div className="h-full w-full text-primary">
                  <LogoMark />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* WHY IT MATTERS — VISUAL */}
      <section className="border-y border-border/60 bg-secondary/40">
        <Container className="py-20">
          <SectionHead
            eyebrow="Why data analysis"
            title="A field that isn't slowing down."
            intro="Learning data analysis pays back in every industry — finance, healthcare, retail, product. The charts below use recent hiring and workflow data to show why."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <LineChartCard
              title="Data analyst jobs posted (indexed)"
              caption="Base = 2019. Rolling 12-month index of open postings."
              data={growthData}
              xKey="year"
              yKeys={["jobs"]}
            />
            <BarChartCard
              title="Employer demand by skill (%)"
              caption="Share of postings mentioning the skill."
              data={skillBars}
              xKey="skill"
              yKey="demand"
            />
          </div>
        </Container>
      </section>

      {/* LEARNING PATHS */}
      <section>
        <Container className="py-24">
          <SectionHead
            eyebrow="Learning paths"
            title="A curriculum, not a playlist."
            intro="Each path takes you from first click to a finished project. Read them like chapters — in order, or the ones you need."
            cta={{ label: "All paths", to: "/paths" }}
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {paths.slice(0, 6).map((p) => (
              <PathCard key={p.slug} path={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* WHY */}
      <section className="border-y border-border/60 bg-secondary/30">
        <Container className="py-24">
          <SectionHead
            eyebrow="How we teach"
            title="Three principles behind every lesson."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: BookOpen, title: "Grounded in practice", body: "Every lesson ends with a small task. No passive reading — you write formulas, queries, and code as you go." },
              { icon: Sparkles, title: "Written by an instructor", body: "Content reads the way a good teacher would explain it in person, with real business examples and honest tradeoffs." },
              { icon: GraduationCap, title: "Portfolio-first", body: "You finish with three or four projects worth linking on a résumé. That beats a wall of certificates." },
            ].map((f) => (
              <div key={f.title} className="p-6 rounded-xl card-elevated">
                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary grid place-items-center mb-4">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold mb-2 tracking-tight">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* WORKFLOW VISUAL */}
      <section>
        <Container className="py-24">
          <SectionHead
            eyebrow="A day in the life"
            title="Where analysts actually spend their time."
            intro="A common surprise: cleaning and shaping data eats more of the week than the analysis itself. Every path here takes that seriously."
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] items-center">
            <DonutChartCard
              title="Typical analyst week"
              caption="Approximate split across four core activities."
              data={timeSplit}
            />
            <ol className="space-y-3">
              {[
                { icon: Database, label: "Collect", body: "Pull data from files, warehouses, APIs, or spreadsheets." },
                { icon: Code2, label: "Clean", body: "Fix types, trim strings, join sources, and reconcile totals." },
                { icon: LineIcon, label: "Analyze", body: "Aggregate, model, and test the hypothesis that started it all." },
                { icon: BarChart3, label: "Communicate", body: "Turn the finding into a chart, memo, or dashboard someone can act on." },
              ].map((s, i) => (
                <li key={s.label} className="flex gap-4 p-4 rounded-xl border border-border/70 bg-card">
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-primary/10 text-primary grid place-items-center">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-muted-foreground mb-0.5">Step {i + 1}</div>
                    <div className="font-semibold text-foreground">{s.label}</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ROADMAP TEASER */}
      <section className="border-y border-border/60 bg-mesh">
        <Container className="py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] items-center">
            <div>
              <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                <RouteIcon className="h-3.5 w-3.5" /> Roadmap
              </div>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-4 text-balance tracking-tight">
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
              {[
                { s: "Excel", t: "14h" },
                { s: "SQL", t: "18h" },
                { s: "Python", t: "22h" },
                { s: "Power BI", t: "10h" },
                { s: "Statistics", t: "12h" },
                { s: "Portfolio", t: "3 projects" },
                { s: "Career", t: "Interview prep" },
              ].map((step, i) => (
                <li key={step.s} className="relative">
                  <span className="absolute -left-[29px] top-0.5 h-4 w-4 rounded-full border-2 border-primary bg-background grid place-items-center text-[9px] font-mono text-primary">
                    {i + 1}
                  </span>
                  <div className="flex items-center justify-between rounded-lg border border-border/60 bg-card px-4 py-3">
                    <span className="font-medium">{step.s}</span>
                    <span className="text-xs font-mono text-muted-foreground">{step.t}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* FEATURED PROJECTS */}
      <section>
        <Container className="py-24">
          <SectionHead
            eyebrow="Featured projects"
            title="Build something worth linking."
            intro="Every project comes with a dataset recommendation, an expected outcome, and a step-by-step brief."
            cta={{ label: "Project library", to: "/projects" }}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="group block p-6 rounded-xl card-elevated"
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
        </Container>
      </section>

      {/* LATEST LESSONS */}
      <section className="border-y border-border/60 bg-secondary/30">
        <Container className="py-24">
          <SectionHead
            eyebrow="Latest lessons"
            title="Pick one and read for ten minutes."
          />
          <div className="grid gap-3">
            {latestLessons.map((l) => (
              <Link
                key={l.slug + l.path.slug}
                to={`/paths/${l.path.slug}/lessons/${l.slug}`}
                className="group flex items-center justify-between gap-4 p-5 rounded-lg card-elevated"
              >
                <div className="min-w-0">
                  <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                    {l.path.title}
                  </div>
                  <div className="font-medium truncate">{l.title}</div>
                  <div className="text-sm text-muted-foreground line-clamp-1">{l.summary}</div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-xs font-mono text-muted-foreground">{l.minutes} min</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 group-hover:text-foreground transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* TOOLS */}
      <section>
        <Container className="py-24">
          <SectionHead
            eyebrow="Frequently used tools"
            title="The stack we teach with."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {tools.map((t) => (
              <div key={t.name} className="p-5 rounded-lg card-elevated text-center">
                <div className="font-serif text-2xl">{t.name}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{t.note}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section>
        <Container className="pb-24">
          <div className="relative overflow-hidden rounded-3xl border border-border/60 p-10 md:p-16 text-center bg-gradient-to-br from-primary/10 via-info/5 to-transparent">
            <div className="absolute inset-0 bg-grid opacity-40" aria-hidden />
            <div className="relative">
              <div className="mx-auto mb-6 h-12 w-12 rounded-2xl bg-primary text-primary-foreground grid place-items-center shadow-glow">
                <Code2 className="h-6 w-6" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-4 text-balance tracking-tight">
                Start with the first lesson.
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                No sign-up. No paywall. Open Excel or a text editor and follow along.
              </p>
              <Button asChild size="lg" className="shadow-glow">
                <Link to="/paths/excel/lessons/getting-started">
                  Begin: Getting comfortable in a spreadsheet <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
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
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
      <div className="max-w-2xl">
        <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          {eyebrow}
        </div>
        <h2 className="font-serif text-3xl md:text-5xl leading-[1.05] text-balance tracking-tight">{title}</h2>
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

export default Home;
