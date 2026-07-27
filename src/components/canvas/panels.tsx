import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Sparkles, BookOpen, MessageSquare, FileText, Database, Code2, Sheet, BarChart3, Sigma, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { PanelId } from "@/hooks/use-panel";
import { usePanel } from "@/hooks/use-panel";
import { notes, noteCategories, type NoteCategory } from "@/data/notes";
import { cheatsheets } from "@/data/cheatsheets";
import { interviewTracks } from "@/data/interview";
import { glossary } from "@/data/glossary";
import { cn } from "@/lib/utils";

/* ============================================================
 * Shared bits
 * ============================================================ */

function PanelHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <header className="mb-8">
      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-3">
        <span className="h-1 w-1 rounded-full bg-primary" /> {eyebrow}
      </div>
      <h1 className="font-serif text-5xl md:text-6xl leading-[0.95] text-balance">{title}</h1>
      {sub && <p className="mt-4 text-base text-muted-foreground max-w-2xl text-pretty">{sub}</p>}
    </header>
  );
}

function StatChip({ n, label }: { n: string | number; label: string }) {
  return (
    <div className="matte px-3 py-2 flex items-baseline gap-2">
      <span className="font-mono text-sm text-primary">{n}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

/* ============================================================
 * Today
 * ============================================================ */

function Today() {
  const seed = new Date().getDate();
  const featured = notes[seed % notes.length];
  const cheat = cheatsheets[seed % cheatsheets.length];
  const qa = interviewTracks[seed % interviewTracks.length].questions[seed % 3];
  const { setPanel } = usePanel();

  return (
    <div>
      <PanelHeader
        eyebrow="Today"
        title="Today's focus."
        sub="One idea, one cheat sheet, one question. Start calm, learn a little, come back tomorrow."
      />

      <div className="grid grid-cols-12 gap-4">
        {/* Featured note */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="col-span-12 lg:col-span-8"
        >
          <Link to={`/read/note/${featured.slug}`} className="group block lifted p-8 md:p-10 hover-lift">
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-primary/10 text-primary font-mono uppercase tracking-wider text-[10px]">
                <Sparkles className="h-3 w-3" /> {featured.category}
              </span>
              <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {featured.minutes} min</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-4 text-balance group-hover:text-primary transition-colors">
              {featured.title}
            </h2>
            <p className="text-muted-foreground text-[15px] leading-relaxed text-pretty">
              {featured.summary}
            </p>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm text-primary">
              Start reading <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </motion.div>

        {/* Side quote card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="col-span-12 lg:col-span-4 lifted p-6 flex flex-col justify-between"
        >
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-3">Quote</div>
            <p className="font-serif italic text-xl leading-snug text-foreground/85">
              “Xogtu ma leh ra'yi — waxay leedahay saf. Su'aashaadu ayaa u saarta erey.”
            </p>
          </div>
          <div className="mt-6 text-xs text-muted-foreground">— LearnData</div>
        </motion.div>

        {/* Cheat */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="col-span-12 md:col-span-6"
        >
          <Link to={`/read/cheat/${cheat.slug}`} className="group block matte p-6 hover-lift h-full">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
              <BookOpen className="h-3.5 w-3.5" /> Cheat sheet · {cheat.category}
            </div>
            <div className="font-serif text-2xl leading-snug group-hover:text-primary transition-colors">{cheat.title}</div>
            <p className="text-sm text-muted-foreground mt-2">{cheat.summary}</p>
          </Link>
        </motion.div>

        {/* Interview Q */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="col-span-12 md:col-span-6"
        >
          <button
            onClick={() => setPanel("interview")}
            className="text-left w-full group block matte p-6 hover-lift h-full"
          >
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
              <MessageSquare className="h-3.5 w-3.5" /> Interview · {qa.level}
            </div>
            <div className="font-serif text-2xl leading-snug group-hover:text-primary transition-colors">{qa.q}</div>
            <p className="text-sm text-muted-foreground mt-3 line-clamp-3">{qa.a}</p>
          </button>
        </motion.div>
      </div>

      {/* Track shortcuts */}
      <div className="mt-10">
        <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-3">Tracks</div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["sql", "SQL", Database],
              ["python", "Python", Code2],
              ["excel", "Excel", Sheet],
              ["powerbi", "Power BI", BarChart3],
              ["stats", "Statistics", Sigma],
              ["ml", "ML / AI", Sparkles],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setPanel(id as PanelId)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/60 bg-secondary/40 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            >
              <Icon className="h-3.5 w-3.5" /> {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
 * Notes
 * ============================================================ */

function Notes() {
  const [cat, setCat] = useState<NoteCategory | "All">("All");
  const [q, setQ] = useState("");
  const filtered = notes.filter((n) => {
    if (cat !== "All" && n.category !== cat) return false;
    if (q && !`${n.title} ${n.summary}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      <PanelHeader
        eyebrow="Notes"
        title="Short notes, long thinking."
        sub="One idea in 5 minutes — definition, example, common mistake, and a practice prompt."
      />

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search notes…"
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-secondary/40 border border-border/60 text-sm focus:outline-none focus:border-primary/50"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["All", ...noteCategories] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCat(c as any)}
              className={cn(
                "px-3 h-8 rounded-full text-xs border transition-colors",
                cat === c
                  ? "border-primary/50 bg-primary/15 text-primary"
                  : "border-border/60 bg-secondary/30 text-muted-foreground hover:text-foreground"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((n) => (
          <Link
            key={n.slug}
            to={`/read/note/${n.slug}`}
            className="group matte p-5 hover-lift"
          >
            <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-2 font-mono">
              <span>{n.category}</span>
              <span>{n.minutes} min</span>
            </div>
            <div className="font-serif text-xl leading-snug mb-2 group-hover:text-primary transition-colors text-balance">
              {n.title}
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2 text-pretty">{n.summary}</p>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 text-muted-foreground text-sm">
            No results. Try another word.
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
 * Cheatsheets
 * ============================================================ */

function Cheats() {
  return (
    <div>
      <PanelHeader
        eyebrow="Cheat sheets"
        title="One page. Everything you need."
        sub="Fast reference cards for SQL, Pandas, Excel, DAX and Git."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {cheatsheets.map((c) => (
          <Link key={c.slug} to={`/read/cheat/${c.slug}`} className="group matte p-6 hover-lift">
            <div className="text-[11px] font-mono uppercase tracking-wider text-primary/80 mb-2">{c.category}</div>
            <div className="font-serif text-2xl leading-snug mb-3 group-hover:text-primary transition-colors text-balance">
              {c.title}
            </div>
            <p className="text-sm text-muted-foreground text-pretty">{c.summary}</p>
            <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
              <BookOpen className="h-3 w-3" /> {c.sections.length} sections
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
 * Track hub
 * ============================================================ */

const TRACK_META: Record<string, { label: string; cat: NoteCategory | string; blurb: string; icon: any }> = {
  sql: { label: "SQL", cat: "SQL", blurb: "The language of data. Start with SELECT, master RANK() OVER (…).", icon: Database },
  python: { label: "Python", cat: "Python", blurb: "Pandas, NumPy, and everyday automation.", icon: Code2 },
  excel: { label: "Excel", cat: "Excel", blurb: "Formulas, PivotTables, and Power Query.", icon: Sheet },
  powerbi: { label: "Power BI", cat: "Power BI", blurb: "DAX, data models, and clean dashboards.", icon: BarChart3 },
  stats: { label: "Statistics", cat: "Statistics", blurb: "Averages, distributions, and hypothesis testing.", icon: Sigma },
  ml: { label: "Machine Learning", cat: "Machine Learning", blurb: "Pipelines, model evaluation, and bias/variance.", icon: Sparkles },
};

function TrackFactory(id: string) {
  return function Track() {
    const meta = TRACK_META[id];
    const trackNotes = notes.filter((n) => n.category === meta.cat);
    const trackCheats = cheatsheets.filter((c) => c.category === meta.label || c.category === meta.cat);
    const trackInterview = interviewTracks.find((t) => t.category === meta.cat || t.slug === id);
    const Icon = meta.icon;

    return (
      <div>
        <div className="mb-8 flex items-start gap-5">
          <div className="h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 grid place-items-center shrink-0">
            <Icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-2">Track</div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[0.95]">{meta.label}</h1>
            <p className="mt-3 text-muted-foreground max-w-2xl">{meta.blurb}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          <StatChip n={trackNotes.length} label="notes" />
          <StatChip n={trackCheats.length} label="cheat sheets" />
          <StatChip n={trackInterview?.questions.length ?? 0} label="interview questions" />
        </div>

        <section className="mb-10">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-3">Notes</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {trackNotes.length ? trackNotes.map((n) => (
              <Link key={n.slug} to={`/read/note/${n.slug}`} className="group matte p-5 hover-lift">
                <div className="font-serif text-lg leading-snug mb-1 group-hover:text-primary transition-colors">{n.title}</div>
                <p className="text-sm text-muted-foreground line-clamp-2">{n.summary}</p>
              </Link>
            )) : <EmptyRow>No notes for this track yet.</EmptyRow>}
          </div>
        </section>

        {trackCheats.length > 0 && (
          <section className="mb-10">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-3">Cheat sheets</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {trackCheats.map((c) => (
                <Link key={c.slug} to={`/read/cheat/${c.slug}`} className="group matte p-5 hover-lift">
                  <div className="font-serif text-lg group-hover:text-primary transition-colors">{c.title}</div>
                  <p className="text-sm text-muted-foreground mt-1">{c.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {trackInterview && (
          <section>
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-3">Interview questions</div>
            <div className="matte divide-y divide-border/50">
              {trackInterview.questions.slice(0, 5).map((qa, i) => (
                <details key={i} className="group p-4">
                  <summary className="flex items-start gap-3 cursor-pointer list-none">
                    <span className="font-mono text-[10px] mt-1 px-1.5 py-0.5 rounded bg-secondary text-muted-foreground shrink-0">{qa.level}</span>
                    <span className="font-medium flex-1 group-open:text-primary transition-colors">{qa.q}</span>
                  </summary>
                  <p className="mt-3 pl-14 text-sm text-muted-foreground leading-relaxed">{qa.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  };
}

function EmptyRow({ children }: { children: React.ReactNode }) {
  return <div className="col-span-full matte p-6 text-sm text-muted-foreground text-center">{children}</div>;
}

/* ============================================================
 * Interview flashcards
 * ============================================================ */

function Interview() {
  const all = useMemo(() => interviewTracks.flatMap((t) => t.questions.map((q) => ({ ...q, track: t.title }))), []);
  const [i, setI] = useState(0);
  const [reveal, setReveal] = useState(false);
  const cur = all[i];

  const next = () => { setI((v) => (v + 1) % all.length); setReveal(false); };
  const prev = () => { setI((v) => (v - 1 + all.length) % all.length); setReveal(false); };

  return (
    <div>
      <PanelHeader
        eyebrow="Interview"
        title="Ask. Think. Reveal."
        sub="Space to reveal the answer · ← → to move between cards."
      />

      <div className="lifted p-8 md:p-14 min-h-[320px] relative">
        <div className="absolute top-4 right-5 font-mono text-xs text-muted-foreground">{i + 1} / {all.length}</div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
          <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono text-[10px]">{cur.level}</span>
          <span>{cur.track}</span>
        </div>
        <h2 className="font-serif text-3xl md:text-4xl leading-tight text-balance">{cur.q}</h2>

        <motion.div
          initial={false}
          animate={{ opacity: reveal ? 1 : 0, height: reveal ? "auto" : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="mt-6 text-muted-foreground text-[15px] leading-relaxed text-pretty">{cur.a}</p>
        </motion.div>

        <div className="mt-8 flex items-center gap-2 flex-wrap">
          <button onClick={() => setReveal((r) => !r)} className="h-9 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium">
            {reveal ? "Hide answer" : "Reveal answer"} <span className="kbd ml-2">Sp</span>
          </button>
          <button onClick={prev} className="h-9 px-3 rounded-md border border-border bg-secondary/40 text-sm text-muted-foreground hover:text-foreground">← Prev</button>
          <button onClick={next} className="h-9 px-3 rounded-md border border-border bg-secondary/40 text-sm text-muted-foreground hover:text-foreground">Next →</button>
        </div>
      </div>

      <KeyboardShortcuts onNext={next} onPrev={prev} onReveal={() => setReveal((r) => !r)} />
    </div>
  );
}

function KeyboardShortcuts({ onNext, onPrev, onReveal }: { onNext: () => void; onPrev: () => void; onReveal: () => void }) {
  useMemo(() => {
    const h = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
      if (e.key === " ") { e.preventDefault(); onReveal(); }
      else if (e.key === "ArrowRight") { onNext(); }
      else if (e.key === "ArrowLeft") { onPrev(); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

/* ============================================================
 * Glossary
 * ============================================================ */

function Glossary() {
  const [q, setQ] = useState("");
  const [letter, setLetter] = useState<string | null>(null);
  const sorted = useMemo(() => [...glossary].sort((a, b) => a.term.localeCompare(b.term)), []);
  const letters = useMemo(() => Array.from(new Set(sorted.map((t) => t.term[0].toUpperCase()))).sort(), [sorted]);
  const filtered = sorted.filter((t) => {
    if (letter && t.term[0].toUpperCase() !== letter) return false;
    if (q && !`${t.term} ${t.definition}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      <PanelHeader
        eyebrow="Glossary"
        title="A–Z of the terms."
        sub="Short definitions with a quick example — English terms, Somali context."
      />

      <div className="grid grid-cols-12 gap-4">
        <aside className="col-span-12 md:col-span-3">
          <div className="matte p-3 sticky top-6">
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search term…"
                className="w-full h-9 pl-9 pr-3 rounded-md bg-secondary/40 border border-border/60 text-sm focus:outline-none focus:border-primary/50"
              />
            </div>
            <div className="flex flex-wrap gap-1">
              <button onClick={() => setLetter(null)} className={cn("h-7 w-7 grid place-items-center rounded-md text-xs font-mono", !letter ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground")}>·</button>
              {letters.map((l) => (
                <button key={l} onClick={() => setLetter(l)} className={cn("h-7 w-7 grid place-items-center rounded-md text-xs font-mono", letter === l ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground")}>{l}</button>
              ))}
            </div>
          </div>
        </aside>

        <div className="col-span-12 md:col-span-9 divide-y divide-border/50">
          {filtered.map((t) => (
            <div key={t.term} className="py-5">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="font-serif text-2xl">{t.term}</span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground px-1.5 py-0.5 rounded bg-secondary/60">{t.category}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground max-w-2xl leading-relaxed">{t.definition}</p>
              {t.example && <p className="mt-2 font-mono text-xs text-primary/80">{t.example}</p>}
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="py-16 text-center text-sm text-muted-foreground">No terms found.</div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
 * Registry
 * ============================================================ */

export const PANELS: Record<PanelId, () => JSX.Element> = {
  today: Today,
  notes: Notes,
  cheats: Cheats,
  sql: TrackFactory("sql"),
  python: TrackFactory("python"),
  excel: TrackFactory("excel"),
  powerbi: TrackFactory("powerbi"),
  stats: TrackFactory("stats"),
  ml: TrackFactory("ml"),
  interview: Interview,
  glossary: Glossary,
};
