import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";
import { Badge } from "@/components/content/Badge";
import { notes, noteCategories, type NoteCategory } from "@/data/notes";

const NotesIndex = () => {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<NoteCategory | "All">("All");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return notes
      .filter((n) => cat === "All" || n.category === cat)
      .filter(
        (n) =>
          !query ||
          n.title.toLowerCase().includes(query) ||
          n.summary.toLowerCase().includes(query)
      );
  }, [q, cat]);

  return (
    <div>
      <section className="relative overflow-hidden">
        <BackgroundMesh variant="soft" />
        <Container className="relative py-16 md:py-20">
          <header className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Qoraallada
            </div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-4 text-balance">
              Baro shan daqiiqo — ka dibna dabaqi.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Qoraallo gaagaaban oo qof kasta baran karo. Mowduuc kasta wuxuu leeyahay
              sharaxaad, tusaale, iyo su'aal la ku dhaqmaayo.
            </p>
          </header>
        </Container>
      </section>

      <Container className="pb-24">
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] sticky top-16 z-20 py-4 bg-background/80 backdrop-blur-md -mx-6 px-6 border-b border-border/60">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Raadi qoraallo…"
              className="w-full pl-9 pr-3 h-10 rounded-lg border border-border bg-card text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", ...noteCategories] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c as NoteCategory | "All")}
                className={`px-3 py-1.5 text-sm rounded-full border transition-all ${
                  cat === c
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {c === "All" ? "Dhammaan" : c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground py-16 text-center">Wax qoraal ah lama helin.</p>
        )}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((n) => (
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
    </div>
  );
};

export default NotesIndex;
