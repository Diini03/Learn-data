import { useMemo, useState } from "react";
import { paths } from "@/data/paths";
import { projects } from "@/data/projects";
import { glossary } from "@/data/glossary";
import { resources } from "@/data/resources";
import { notes } from "@/data/notes";
import { cheatsheets } from "@/data/cheatsheets";
import { interviewTracks } from "@/data/interview";
import { datasets } from "@/data/datasets";

export type SearchKind =
  | "Notes"
  | "Cheat sheets"
  | "Topics"
  | "Projects"
  | "Datasets"
  | "Glossary"
  | "Interview"
  | "Resources";

export interface SearchResult {
  kind: SearchKind;
  title: string;
  subtitle: string;
  href: string;
}

const trackHref = (slug: string) =>
  `/tracks/${slug === "power-bi" ? "powerbi" : slug === "statistics" ? "stats" : slug}`;

export function searchAll(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const r: SearchResult[] = [];
  const hit = (...fields: (string | undefined)[]) =>
    fields.some((f) => f?.toLowerCase().includes(q));

  for (const n of notes) {
    if (hit(n.title, n.summary, n.category, n.definition))
      r.push({ kind: "Notes", title: n.title, subtitle: `${n.category} · ${n.minutes} min read`, href: `/read/note/${n.slug}` });
  }
  for (const c of cheatsheets) {
    if (hit(c.title, c.summary, c.category))
      r.push({ kind: "Cheat sheets", title: c.title, subtitle: c.category, href: `/read/cheat/${c.slug}` });
  }
  for (const p of paths) {
    if (hit(p.title, p.description, p.subtitle))
      r.push({ kind: "Topics", title: p.title, subtitle: p.subtitle, href: trackHref(p.slug) });
  }
  for (const pr of projects) {
    if (hit(pr.title, pr.summary, pr.scenario, ...pr.skills))
      r.push({ kind: "Projects", title: pr.title, subtitle: `${pr.difficulty} · ${pr.skills.slice(0, 2).join(", ")}`, href: `/projects/${pr.slug}` });
  }
  for (const d of datasets) {
    if (hit(d.title, d.description, d.industry, ...d.columns.map((c) => c.name)))
      r.push({ kind: "Datasets", title: d.title, subtitle: `${d.industry} · ${d.rows}`, href: `/datasets/${d.slug}` });
  }
  for (const t of interviewTracks) {
    for (const qa of t.questions) {
      if (hit(qa.q, qa.a))
        r.push({ kind: "Interview", title: qa.q, subtitle: `${t.title} · ${qa.level}`, href: `/interview` });
    }
  }
  for (const t of glossary) {
    if (hit(t.term, t.definition))
      r.push({ kind: "Glossary", title: t.term, subtitle: t.category, href: `/glossary` });
  }
  for (const rs of resources) {
    if (hit(rs.title, rs.description))
      r.push({ kind: "Resources", title: rs.title, subtitle: rs.kind, href: rs.href ?? "/about" });
  }
  return r.slice(0, 30);
}

export function useSearch(query: string): SearchResult[] {
  return useMemo(() => searchAll(query), [query]);
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function useSearchState() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}
