import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  ArrowRight, Clock, Sparkles, BookOpen, MessageSquare, Database, Code2, Sheet, BarChart3, Sigma, Shuffle,
} from "lucide-react";
import { notes } from "@/data/notes";
import { cheatsheets } from "@/data/cheatsheets";
import { interviewTracks } from "@/data/interview";
import { glossary } from "@/data/glossary";
import { useNavigate } from "react-router-dom";

const QUOTES = [
  "Data is a field — if you don't know how to farm it, you won't harvest anything.",
  "You don't learn analysis from long courses. You learn it from small daily practice.",
  "A dashboard never tells the truth by itself. The question you asked does.",
  "SQL is the language of data. Once you can speak it, most doors open.",
];


const TRACKS = [
  { to: "/tracks/sql", label: "SQL", icon: Database, blurb: "Query, join, window functions." },
  { to: "/tracks/python", label: "Python", icon: Code2, blurb: "Pandas, NumPy, automation." },
  { to: "/tracks/excel", label: "Excel", icon: Sheet, blurb: "Formulas, pivots, Power Query." },
  { to: "/tracks/powerbi", label: "Power BI", icon: BarChart3, blurb: "DAX, models, dashboards." },
  { to: "/tracks/stats", label: "Statistics", icon: Sigma, blurb: "Distributions, testing, inference." },
  { to: "/tracks/ml", label: "ML / AI", icon: Sparkles, blurb: "Pipelines, evaluation, bias." },
];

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
        <title>LearnData — Practical data analysis, one note at a time</title>
        <meta
          name="description"
          content="Short notes, cheat sheets and interview questions for SQL, Python, Excel, Power BI, Statistics and Machine Learning — written in simple English."
        />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(900px 500px at 20% -10%, hsl(var(--primary) / 0.10), transparent 60%), radial-gradient(700px 400px at 90% 0%, hsl(var(--accent) / 0.07), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-6xl px-5 md:px-8 pt-16 md:pt-24 pb-14">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 h-7 rounded-full border border-border/70 bg-secondary/40 text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> New notes every week
            </span>
            <h1 className="mt-6 font-serif text-5xl md:text-7xl leading-[0.95] text-balance">
              Learn data analysis <span className="text-primary">one note</span> at a time.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl text-pretty">
              Five-minute notes, one-page cheat sheets and real interview questions for SQL, Python, Excel, Power BI,
              Statistics and Machine Learning.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/notes"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Start reading <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                onClick={surprise}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-border/70 bg-secondary/40 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                <Shuffle className="h-4 w-4" /> Surprise me
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {[
                [notes.length, "notes"],
                [cheatsheets.length, "cheat sheets"],
                [interviewTracks.reduce((n, t) => n + t.questions.length, 0), "interview questions"],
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

        {/* Quote strip */}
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

      {/* Today */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-16">
        <SectionHead eyebrow="Today" title="Today's focus." action={{ to: "/notes", label: "All notes" }} />
        <div className="grid grid-cols-12 gap-4">
          <Link to={`/read/note/${featured.slug}`} className="col-span-12 lg:col-span-8 group block lifted p-8 md:p-10 hover-lift">
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-primary/10 text-primary font-mono uppercase tracking-wider text-[10px]">
                <Sparkles className="h-3 w-3" /> {featured.category}
              </span>
              <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {featured.minutes} min</span>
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

      {/* Tracks */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-8">
        <SectionHead eyebrow="Tracks" title="Pick your path." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TRACKS.map((t, i) => {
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
                    <Icon className="h-4.5 w-4.5 text-primary" strokeWidth={1.75} />
                  </div>
                  <div className="font-serif text-2xl group-hover:text-primary transition-colors">{t.label}</div>
                  <p className="text-sm text-muted-foreground mt-1.5">{t.blurb}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Cheat sheets */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 py-16">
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

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 pb-8">
        <div className="lifted p-10 md:p-14 text-center">
          <h2 className="font-serif text-4xl md:text-5xl leading-tight text-balance">Ten minutes a day beats ten hours a month.</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-pretty">
            Read one note, keep one cheat sheet open, answer one interview question. Repeat tomorrow.
          </p>
          <Link
            to="/notes"
            className="mt-8 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Browse notes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Landing;
