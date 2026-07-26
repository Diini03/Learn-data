import { useMemo, useState } from "react";
import { paths } from "@/data/paths";
import { projects } from "@/data/projects";
import { glossary } from "@/data/glossary";
import { resources } from "@/data/resources";
import { notes } from "@/data/notes";
import { cheatsheets } from "@/data/cheatsheets";
import { interviewTracks } from "@/data/interview";

export interface SearchResult {
  kind: "Qoraal" | "Cheat Sheet" | "Mowduuc" | "Cashar" | "Mashruuc" | "Erey" | "Ilaha" | "Interview";
  title: string;
  subtitle: string;
  href: string;
}

export function useSearch(query: string): SearchResult[] {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const r: SearchResult[] = [];

    for (const n of notes) {
      if (n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q) || n.category.toLowerCase().includes(q))
        r.push({ kind: "Qoraal", title: n.title, subtitle: `${n.category} · ${n.minutes} daq`, href: `/read/note/${n.slug}` });
    }
    for (const c of cheatsheets) {
      if (c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q))
        r.push({ kind: "Cheat Sheet", title: c.title, subtitle: c.category, href: `/read/cheat/${c.slug}` });
    }
    for (const p of paths) {
      if (p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
        r.push({ kind: "Mowduuc", title: p.title, subtitle: p.subtitle, href: `/#${p.slug === "power-bi" ? "powerbi" : p.slug === "statistics" ? "stats" : p.slug}` });
    }
    for (const pr of projects) {
      if (pr.title.toLowerCase().includes(q) || pr.summary.toLowerCase().includes(q))
        r.push({ kind: "Mashruuc", title: pr.title, subtitle: pr.summary, href: `/#today` });
    }
    for (const t of interviewTracks) {
      for (const qa of t.questions) {
        if (qa.q.toLowerCase().includes(q))
          r.push({ kind: "Interview", title: qa.q, subtitle: `${t.title} · ${qa.level}`, href: `/#interview` });
      }
    }
    for (const t of glossary) {
      if (t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q))
        r.push({ kind: "Erey", title: t.term, subtitle: t.category, href: `/#glossary` });
    }
    for (const rs of resources) {
      if (rs.title.toLowerCase().includes(q) || rs.description.toLowerCase().includes(q))
        r.push({ kind: "Ilaha", title: rs.title, subtitle: rs.kind, href: `/#today` });
    }
    return r.slice(0, 24);
  }, [query]);
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function useSearchState() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}
