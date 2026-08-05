import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  ArrowRight, Clock, Sparkles, BookOpen, MessageSquare, Database, Code2, Sheet, BarChart3, Sigma,
  Search, Shuffle, FolderKanban, Type, Library, Wrench, Rss,
} from "lucide-react";
import { notes } from "@/data/notes";
import { cheatsheets } from "@/data/cheatsheets";
import { interviewTracks } from "@/data/interview";
import { glossary } from "@/data/glossary";
import { projects } from "@/data/projects";
import { datasets } from "@/data/datasets";
import { updates } from "@/data/updates";
import { tools } from "@/data/tools";
import { resources } from "@/data/resources";

const QUOTES = [
  "Data is a field — if you don't know how to farm it, you won't harvest anything.",
  "You don't learn analysis from long courses. You learn it from small daily practice.",
  "A dashboard never tells the truth by itself. The question you asked does.",
  "SQL is the language of data. Once you can speak it, most doors open.",
];

const TOPICS = [
  { to: "/tracks/sql", label: "SQL", icon: Database, blurb: "Query, join and group data." },
  { to: "/tracks/python", label: "Python", icon: Code2, blurb: "Pandas, NumPy and automation." },
  { to: "/tracks/excel", label: "Excel", icon: Sheet, blurb: "Formulas, pivots, clean sheets." },
  { to: "/tracks/powerbi", label: "Power BI", icon: BarChart3, blurb: "DAX, models, dashboards." },
  { to: "/tracks/stats", label: "Statistics", icon: Sigma, blurb: "Averages, testing, honesty." },
  { to: "/tracks/ml", label: "ML / AI", icon: Sparkles, blurb: "Models and where they fail." },
];

const SUGGESTED = ["JOIN", "Pivot table", "p-value", "Churn", "Overfitting", "DAX"];

function SectionHead({ eyebrow, title, action }: { eyebrow: string; title: string; action?: { to: string; label: string } }) {
  return (
    <div className="flex items-end justify-between gap-6 mb-6">
      <div>
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-2">
          <span className="h-1 w-1 rounded-full bg-primary" /> {eyebrow}
        </div>
        <h2 className="font-serif text-3xl md:text-4xl leading-tight text-balance">{title}</h2>
      </div>
      {action && (
        <Link to={action.to} className="hidden sm:inline-flex items-center gap-1.5 text-sm text-primary shrink-0 group">
          {action.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

const openSearch = () => window.dispatchEvent(new CustomEvent("learndata:search"));

const Landing = () => {
  const seed = new Date().getDate();
  const featured = notes[seed % notes.length];
  const qa = interviewTracks[seed % interviewTracks.length].questions[seed % 3];
  const navigate = useNavigate();
  const [qi, setQi] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setQi((i) => (i + 1) % QUOTES.length), 7000);
    return () => clearInterval(id);
  }, []);

  const surprise = () => navigate(`/read/note/${notes[Math.floor(Math.random() * notes.length)].slug}`);

  return (
    <>
      <Helmet>
        <title>LearnData — Data analysis explained in simple English</title>
        <meta
          name="description"
          content="Search a topic and understand it in minutes. Short notes, cheat sheets, datasets, projects and interview questions for SQL, Python, Excel, Power BI, statistics and machine learning."
        />
      </Helmet>

      {/* Search-first hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(900px 500px at 20% -10%, hsl(var(--primary) / 0.10), transparent 60%), radial-gradient(700px 400px at 90% 0%, hsl(var(--accent) / 0.07), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-6xl px-5 md:px-8 pt-14 md:pt-20 pb-12">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 h-7 rounded-full border border-border/70 bg-secondary/40 text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> A knowledge hub, not a course
            </span>
            <h1 className="mt-6 font-serif text-5xl md:text-7xl leading-[0.95] text-balance">
              Understand any data topic <span className="text-primary">in minutes</span>.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl text-pretty">
              Search a word. Read a short, plain-English explanation with a real business example and working code.
              Then move on with your day.
            </p>

            <button
              onClick={openSearch}
              className="mt-8 w-full max-w-xl flex items-center gap-3 h-14 px-5 rounded-2xl border border-border/70 bg-background/70 backdrop-blur text-left hover:border-primary/40 transition-colors"
            >
              <Search className="h-5 w-5 text-muted-foreground shrink-0" />
              <span className="text-muted-foreground text-[15px] truncate">Search topics, notes, datasets, projects…</span>
              <kbd className="ml-auto hidden sm:inline-flex items-center gap-1 rounded-md border border-border bg-secondary/60 px-2 py-1 font-mono text-[11px] text-muted-foreground">
                ⌘K
              </kbd>
            </button>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground">Try:</span>
              {SUGGESTED.map((s) => (
                <button
                  key={s}
                  onClick={openSearch}
                  className="h-7 px-3 rounded-full border border-border/70 text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  {s}
                </button>
              ))}
              <button
                onClick={surprise}
                className="h-7 px-3 rounded-full border border-border/70 text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors inline-flex items-center gap-1.5"
              >
                <Shuffle className="h-3 w-3" /> Random note
              </button>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
              {[
                [notes.length, "notes"],
                [cheatsheets.length, "cheat sheets"],
                [datasets.length, "datasets"],
                [projects.length, "projects"],
                [glossary.length, "glossary terms"],
              ].map(([n, l]) => (
                <div key={l as string} className="flex items-baseline gap-2">
                  <span className="font-serif text-2xl text-primary">{n as number}</span>
                  <span className="text-xs text-muted-foreground">{l as string}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="border-y border-border/60 bg-secondary/20">
          <div className="mx-auto max-w-6xl px-5 md:px-8 py-4 flex items-center gap-3 overflow-hidden">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground shrink-0">Quote</span>
            <AnimatePresence mode="wait">
              <motion.p
                key={qi}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="font-serif italic text-sm md:text-base text-foreground/80 truncate"
              >
                “{QUOTES[qi]}”
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Today's topic */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-14">
        <SectionHead eyebrow="Today" title="Today's topic." action={{ to: "/notes", label: "All notes" }} />
        <div className="grid grid-cols-12 gap-4">
          <Link to={`/read/note/${featured.slug}`} className="col-span-12 lg:col-span-8 group block lifted p-8 md:p-10 hover-lift">
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-primary/10 text-primary font-mono uppercase tracking-wider text-[10px]">
                <Sparkles className="h-3 w-3" /> {featured.category}
              </span>
              <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {featured.minutes} min read</span>
            </div>
            <h3 className="font-serif text-3xl md:text-4xl leading-tight mb-4 text-balance group-hover:text-primary transition-colors">
              {featured.title}
            </h3>
            <p className="text-muted-foreground text-[15px] leading-relaxed text-pretty">{featured.summary}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-primary">
              Start reading <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          <Link to="/interview" className="col-span-12 lg:col-span-4 group block matte p-6 hover-lift">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
              <MessageSquare className="h-3.5 w-3.5" /> Interview · {qa.level}
            </div>
            <div className="font-serif text-2xl leading-snug group-hover:text-primary transition-colors">{qa.q}</div>
            <p className="text-sm text-muted-foreground mt-3 line-clamp-4 break-words">{qa.a}</p>
          </Link>
        </div>
      </section>

      {/* Popular topics */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-8">
        <SectionHead eyebrow="Popular topics" title="Where most people start." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TOPICS.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.to}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <Link to={t.to} className="group block matte p-6 hover-lift h-full">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 grid place-items-center mb-4">
                    <Icon className="h-4 w-4 text-primary" strokeWidth={1.75} />
                  </div>
                  <div className="font-serif text-2xl group-hover:text-primary transition-colors">{t.label}</div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{t.blurb}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Quick notes */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-14">
        <SectionHead eyebrow="Quick notes" title="Read one, close the tab." action={{ to: "/notes", label: "All notes" }} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {notes.slice(0, 6).map((n) => (
            <Link key={n.slug} to={`/read/note/${n.slug}`} className="group matte p-5 hover-lift">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider mb-2">
                <span className="text-primary/80">{n.category}</span>
                <span className="text-muted-foreground">{n.minutes} min</span>
              </div>
              <div className="font-serif text-xl leading-snug group-hover:text-primary transition-colors text-balance">{n.title}</div>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2 text-pretty">{n.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Cheat sheets */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-8">
        <SectionHead eyebrow="Cheat sheets" title="One page. Everything you need." action={{ to: "/cheatsheets", label: "All cheat sheets" }} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {cheatsheets.slice(0, 3).map((c) => (
            <Link key={c.slug} to={`/read/cheat/${c.slug}`} className="group matte p-6 hover-lift">
              <div className="text-[11px] font-mono uppercase tracking-wider text-primary/80 mb-2">{c.category}</div>
              <div className="font-serif text-2xl leading-snug mb-3 group-hover:text-primary transition-colors text-balance">{c.title}</div>
              <p className="text-sm text-muted-foreground text-pretty">{c.summary}</p>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                <BookOpen className="h-3 w-3" /> {c.sections.length} sections
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Roadmap + featured projects */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-14">
        <SectionHead eyebrow="Roadmaps" title="A path when you feel lost." action={{ to: "/learn", label: "Open the roadmap" }} />
        <div className="grid gap-4 lg:grid-cols-3">
          <Link to="/learn" className="group lifted p-8 hover-lift lg:col-span-1">
            <div className="font-serif text-3xl leading-tight group-hover:text-primary transition-colors">
              Beginner to job-ready
            </div>
            <p className="mt-3 text-sm text-muted-foreground text-pretty">
              Three stages: learn the tools, practise on real data, then build a portfolio. Each stage lists exactly
              what to study next.
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-primary">
              Start stage one <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
          <div className="lg:col-span-2 grid gap-3 sm:grid-cols-2">
            {projects.slice(0, 4).map((p) => (
              <Link key={p.slug} to={`/projects/${p.slug}`} className="group matte p-5 hover-lift">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-2">
                  <FolderKanban className="h-3 w-3" /> {p.difficulty}
                </div>
                <div className="font-serif text-xl leading-snug group-hover:text-primary transition-colors">{p.title}</div>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2 text-pretty">{p.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dataset library */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-8">
        <SectionHead eyebrow="Datasets" title="Practice data, by industry." action={{ to: "/datasets", label: "All datasets" }} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {datasets.slice(0, 6).map((d) => (
            <Link key={d.slug} to={`/datasets/${d.slug}`} className="group matte p-5 hover-lift">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider mb-2">
                <span className="text-primary/80">{d.industry}</span>
                <span className="text-muted-foreground">{d.difficulty}</span>
              </div>
              <div className="font-serif text-xl leading-snug group-hover:text-primary transition-colors">{d.title}</div>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2 text-pretty">{d.description}</p>
              <div className="mt-3 text-xs font-mono text-muted-foreground">{d.rows}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Interview + glossary */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-14 grid gap-4 lg:grid-cols-2">
        <Link to="/interview" className="group matte p-8 hover-lift">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-3">
            <MessageSquare className="h-3.5 w-3.5" /> Interview questions
          </div>
          <div className="font-serif text-3xl leading-tight group-hover:text-primary transition-colors">
            {interviewTracks.reduce((n, t) => n + t.questions.length, 0)} questions, short answers.
          </div>
          <p className="mt-3 text-sm text-muted-foreground text-pretty">
            SQL, Python, Excel, Power BI, statistics, machine learning and behavioural questions — answers you can say
            out loud in under a minute.
          </p>
        </Link>
        <Link to="/glossary" className="group matte p-8 hover-lift">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-3">
            <Type className="h-3.5 w-3.5" /> Glossary
          </div>
          <div className="font-serif text-3xl leading-tight group-hover:text-primary transition-colors">
            {glossary.length} terms, no jargon.
          </div>
          <p className="mt-3 text-sm text-muted-foreground text-pretty">
            Every word you will meet in a job description, explained with a short example.
          </p>
        </Link>
      </section>

      {/* Latest updates + resources */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-8 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHead eyebrow="Latest updates" title="What changed recently." />
          <ul className="space-y-3">
            {updates.slice(0, 4).map((u) => (
              <li key={u.title} className="matte p-5 flex gap-4">
                <span className="shrink-0 text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-full bg-primary/10 text-primary h-fit">
                  {u.kind}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    {u.href ? (
                      <Link to={u.href} className="font-serif text-lg hover:text-primary transition-colors">{u.title}</Link>
                    ) : (
                      <span className="font-serif text-lg">{u.title}</span>
                    )}
                    <span className="text-[11px] font-mono text-muted-foreground">{u.date}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground text-pretty">{u.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHead eyebrow="Resources" title="Worth your time." />
          <ul className="space-y-2">
            {resources.slice(0, 6).map((r) =>
              r.href ? (
                <li key={r.title}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 matte p-4 hover-lift"
                  >
                    <Library className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span className="min-w-0">
                      <span className="block text-sm group-hover:text-primary transition-colors">{r.title}</span>
                      <span className="block text-xs text-muted-foreground line-clamp-1">{r.description}</span>
                    </span>
                  </a>
                </li>
              ) : (
                <li key={r.title} className="flex items-start gap-3 matte p-4">
                  <Library className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-sm">{r.title}</span>
                    <span className="block text-xs text-muted-foreground line-clamp-1">{r.description}</span>
                  </span>
                </li>
              )
            )}
          </ul>
        </div>
      </section>

      {/* Explore more tools */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-14">
        <SectionHead eyebrow="Related tools" title="Explore more tools." />
        <div className="grid gap-3 md:grid-cols-3">
          {tools.map((t) => (
            <div key={t.name} className="matte p-6">
              <div className="h-10 w-10 rounded-xl bg-accent/15 border border-accent/25 grid place-items-center mb-4">
                <Wrench className="h-4 w-4 text-primary" strokeWidth={1.75} />
              </div>
              <div className="font-serif text-2xl">{t.name}</div>
              <p className="mt-1.5 text-sm text-foreground/80">{t.tagline}</p>
              <p className="mt-3 text-sm text-muted-foreground text-pretty">{t.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                <Rss className="h-3 w-3" /> Companion tool
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 pb-8">
        <div className="lifted p-10 md:p-14 text-center">
          <h2 className="font-serif text-4xl md:text-5xl leading-tight text-balance">Ten minutes a day beats ten hours a month.</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-pretty">
            Read one note, keep one cheat sheet open, answer one interview question. Repeat tomorrow.
          </p>
          <button
            onClick={openSearch}
            className="mt-8 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Search className="h-4 w-4" /> Search a topic
          </button>
        </div>
      </section>
    </>
  );
};

export default Landing;
