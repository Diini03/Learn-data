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
    const results: SearchResult[] = [];

    for (const n of notes) {
      if (
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q)
      ) {
        results.push({
          kind: "Qoraal",
          title: n.title,
          subtitle: `${n.category} · ${n.minutes} daq`,
          href: `/notes/${n.slug}`,
        });
      }
    }

    for (const c of cheatsheets) {
      if (c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q)) {
        results.push({
          kind: "Cheat Sheet",
          title: c.title,
          subtitle: c.category,
          href: `/cheatsheets/${c.slug}`,
        });
      }
    }

    for (const p of paths) {
      if (p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) {
        results.push({ kind: "Mowduuc", title: p.title, subtitle: p.subtitle, href: `/paths/${p.slug}` });
      }
      for (const l of p.lessons) {
        if (l.title.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q)) {
          results.push({
            kind: "Cashar",
            title: l.title,
            subtitle: `${p.title} · ${l.minutes} daq`,
            href: `/paths/${p.slug}/lessons/${l.slug}`,
          });
        }
      }
    }

    for (const pr of projects) {
      if (pr.title.toLowerCase().includes(q) || pr.summary.toLowerCase().includes(q)) {
        results.push({ kind: "Mashruuc", title: pr.title, subtitle: pr.summary, href: `/projects/${pr.slug}` });
      }
    }

    for (const t of interviewTracks) {
      if (t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)) {
        results.push({
          kind: "Interview",
          title: t.title,
          subtitle: `${t.questions.length} su'aalo`,
          href: `/interview/${t.slug}`,
        });
      }
      for (const q2 of t.questions) {
        if (q2.q.toLowerCase().includes(q)) {
          results.push({
            kind: "Interview",
            title: q2.q,
            subtitle: `${t.title} · ${q2.level}`,
            href: `/interview/${t.slug}`,
          });
        }
      }
    }

    for (const t of glossary) {
      if (t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q)) {
        results.push({ kind: "Erey", title: t.term, subtitle: t.category, href: `/glossary#${slugify(t.term)}` });
      }
    }
    for (const r of resources) {
      if (r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)) {
        results.push({ kind: "Ilaha", title: r.title, subtitle: r.kind, href: `/resources` });
      }
    }
    return results.slice(0, 24);
  }, [query]);
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function useSearchState() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}
