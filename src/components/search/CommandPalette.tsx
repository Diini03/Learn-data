import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useSearch } from "@/lib/search";
import type { SearchKind } from "@/lib/search";
import { BookOpen, FolderKanban, Route as RouteIcon, Type, Library, FileText, MessageSquare, Database } from "lucide-react";

const ICONS: Record<SearchKind, typeof BookOpen> = {
  Notes: FileText,
  "Cheat sheets": BookOpen,
  Topics: RouteIcon,
  Projects: FolderKanban,
  Datasets: Database,
  Glossary: Type,
  Interview: MessageSquare,
  Resources: Library,
};

const ORDER: SearchKind[] = [
  "Notes",
  "Topics",
  "Cheat sheets",
  "Projects",
  "Datasets",
  "Interview",
  "Glossary",
  "Resources",
];

export function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const results = useSearch(q);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, setOpen]);

  const grouped = results.reduce<Partial<Record<SearchKind, typeof results>>>((acc, r) => {
    (acc[r.kind] ??= []).push(r);
    return acc;
  }, {});

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput
        placeholder="Search topics, notes, cheat sheets, projects, datasets…"
        value={q}
        onValueChange={setQ}
      />
      <CommandList>
        {!q && (
          <div className="p-6 text-center text-sm text-muted-foreground">
            Try “join”, “pivot table”, “churn”, “p-value” or “retail”.
          </div>
        )}
        {q && results.length === 0 && <CommandEmpty>Nothing found. Try a shorter word.</CommandEmpty>}
        {ORDER.filter((k) => grouped[k]?.length).map((kind) => {
          const Icon = ICONS[kind];
          return (
            <CommandGroup key={kind} heading={kind}>
              {grouped[kind]!.map((r) => (
                <CommandItem
                  key={r.href + r.title}
                  value={`${r.kind}-${r.title}`}
                  onSelect={() => {
                    setOpen(false);
                    setQ("");
                    if (r.href.startsWith("http")) window.open(r.href, "_blank", "noopener");
                    else navigate(r.href);
                  }}
                  className="gap-3"
                >
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm truncate">{r.title}</div>
                    <div className="text-xs text-muted-foreground truncate">{r.subtitle}</div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          );
        })}
      </CommandList>
      <div className="flex items-center justify-between gap-4 border-t border-border/60 px-3 py-2 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded border border-border bg-background px-1.5 font-mono">↑↓</kbd> move
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded border border-border bg-background px-1.5 font-mono">↵</kbd> open
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded border border-border bg-background px-1.5 font-mono">esc</kbd> close
          </span>
        </div>
        <span className="font-mono">LearnData search</span>
      </div>
    </CommandDialog>
  );
}
