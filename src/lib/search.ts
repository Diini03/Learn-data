import { useMemo, useState } from "react";
import { paths } from "@/data/paths";
import { projects } from "@/data/projects";
import { glossary } from "@/data/glossary";
import { resources } from "@/data/resources";

export interface SearchResult {
  kind: "Path" | "Lesson" | "Project" | "Term" | "Resource";
  title: string;
  subtitle: string;
  href: string;
}

export function useSearch(query: string): SearchResult[] {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results: SearchResult[] = [];

    for (const p of paths) {
      if (p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) {
        results.push({ kind: "Path", title: p.title, subtitle: p.subtitle, href: `/paths/${p.slug}` });
      }
      for (const l of p.lessons) {
        if (l.title.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q)) {
          results.push({
            kind: "Lesson",
            title: l.title,
            subtitle: `${p.title} · ${l.minutes} min`,
            href: `/paths/${p.slug}/lessons/${l.slug}`,
          });
        }
      }
    }
    for (const pr of projects) {
      if (pr.title.toLowerCase().includes(q) || pr.summary.toLowerCase().includes(q)) {
        results.push({ kind: "Project", title: pr.title, subtitle: pr.summary, href: `/projects/${pr.slug}` });
      }
    }
    for (const t of glossary) {
      if (t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q)) {
        results.push({ kind: "Term", title: t.term, subtitle: t.category, href: `/glossary#${slugify(t.term)}` });
      }
    }
    for (const r of resources) {
      if (r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)) {
        results.push({ kind: "Resource", title: r.title, subtitle: r.kind, href: `/resources` });
      }
    }
    return results.slice(0, 20);
  }, [query]);
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function useSearchState() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}
