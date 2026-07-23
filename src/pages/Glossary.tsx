import { useMemo, useState } from "react";
import { glossary } from "@/data/glossary";
import { Badge } from "@/components/content/Badge";
import { Search } from "lucide-react";
import { slugify } from "@/lib/search";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";

const categories = ["All", "General", "SQL", "Excel", "Python", "Power BI", "Statistics"] as const;

const Glossary = () => {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return glossary
      .filter((t) => cat === "All" || t.category === cat)
      .filter((t) => !query || t.term.toLowerCase().includes(query) || t.definition.toLowerCase().includes(query))
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [q, cat]);

  const grouped = filtered.reduce<Record<string, typeof filtered>>((acc, t) => {
    const letter = t.term[0].toUpperCase();
    (acc[letter] ??= []).push(t);
    return acc;
  }, {});

  return (
    <div>
      <section className="relative overflow-hidden">
        <BackgroundMesh variant="soft" />
        <Container className="relative py-16 md:py-20">
          <header className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">Erey-bixin</div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-4 text-balance">
              Ereyada shaqada xogta — si Soomaali ah.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              Sharaxaad kooban oo si toos ah loo qoray. Haddii erey aad u baahantahay maqan yahay,
              malaha waqti kuma qaadan doono in aad hadda barato.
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
              placeholder="Raadi erey…"
              className="w-full pl-9 pr-3 h-10 rounded-lg border border-border bg-card text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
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
          <p className="text-sm text-muted-foreground py-16 text-center">Wax lama helin.</p>
        )}

        <div className="space-y-12 pt-4">
          {Object.entries(grouped).map(([letter, terms]) => (
            <section key={letter}>
              <div className="flex items-center gap-4 mb-4">
                <h2 className="font-serif text-5xl text-primary">{letter}</h2>
                <div className="flex-1 h-px bg-border/70" />
              </div>
              <dl className="grid gap-3">
                {terms.map((t) => (
                  <div key={t.term} id={slugify(t.term)} className="p-5 rounded-xl card-elevated">
                    <div className="flex items-center gap-3 mb-2">
                      <dt className="font-semibold text-lg tracking-tight">{t.term}</dt>
                      <Badge variant="muted">{t.category}</Badge>
                    </div>
                    <dd className="text-[15px] leading-relaxed text-foreground/85">
                      {t.definition}
                      {t.example && (
                        <span className="block mt-2 text-sm text-muted-foreground italic">
                          Tusaale — {t.example}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Glossary;
