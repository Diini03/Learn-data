import { useState } from "react";
import { resources } from "@/data/resources";
import { Badge } from "@/components/content/Badge";
import type { Resource } from "@/data/types";

const kinds: Array<Resource["kind"] | "All"> = [
  "All", "Book", "Dataset", "Cheat Sheet", "Shortcut", "Practice", "Interview", "Career", "Link",
];

const Resources = () => {
  const [filter, setFilter] = useState<(typeof kinds)[number]>("All");
  const filtered = filter === "All" ? resources : resources.filter((r) => r.kind === filter);

  return (
    <div className="container py-16 md:py-24">
      <header className="max-w-3xl mb-12">
        <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4">
          Resources
        </div>
        <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-6 text-balance">
          A small, opinionated library.
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
          Books, datasets, cheat sheets, and links — filtered down to what's actually worth your time.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 mb-10">
        {kinds.map((k) => (
          <button
            key={k}
            onClick={() => setFilter(k)}
            className={`px-3.5 py-1.5 text-sm rounded-full border transition-colors ${
              filter === k
                ? "bg-foreground text-background border-foreground"
                : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((r) => (
          <article key={r.title} className="p-5 rounded-lg border border-border bg-card">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="muted">{r.kind}</Badge>
              {r.author && <span className="text-xs text-muted-foreground">{r.author}</span>}
            </div>
            <h3 className="text-base font-semibold mb-1.5">
              {r.href ? (
                <a href={r.href} target="_blank" rel="noreferrer" className="hover:underline">
                  {r.title}
                </a>
              ) : (
                r.title
              )}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{r.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Resources;
