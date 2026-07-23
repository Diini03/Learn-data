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
import { BookOpen, FolderKanban, Route as RouteIcon, Type, Library, FileText, MessageSquare } from "lucide-react";

const iconFor = (kind: string) => {
  switch (kind) {
    case "Qoraal": return FileText;
    case "Cheat Sheet": return BookOpen;
    case "Mowduuc": return RouteIcon;
    case "Cashar": return BookOpen;
    case "Mashruuc": return FolderKanban;
    case "Erey": return Type;
    case "Interview": return MessageSquare;
    case "Ilaha": return Library;
    default: return BookOpen;
  }
};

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

  const grouped = results.reduce<Record<string, typeof results>>((acc, r) => {
    (acc[r.kind] ??= []).push(r);
    return acc;
  }, {});

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput
        placeholder="Raadi qoraallo, cheat sheets, mashaariic, ereyo…"
        value={q}
        onValueChange={setQ}
      />
      <CommandList>
        {!q && (
          <div className="p-6 text-center text-sm text-muted-foreground">
            Bilow qorista si aad u raadiso qoraallo, cheat sheets, mashaariic, su'aalo interview iyo erey-bixin.
          </div>
        )}
        {q && results.length === 0 && <CommandEmpty>Natiijo lama helin.</CommandEmpty>}
        {Object.entries(grouped).map(([kind, items]) => (
          <CommandGroup key={kind} heading={kind}>
            {items.map((r) => {
              const Icon = iconFor(r.kind);
              return (
                <CommandItem
                  key={r.href + r.title}
                  value={`${r.kind}-${r.title}`}
                  onSelect={() => {
                    setOpen(false);
                    setQ("");
                    navigate(r.href);
                  }}
                  className="gap-3"
                >
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm truncate">{r.title}</div>
                    <div className="text-xs text-muted-foreground truncate">{r.subtitle}</div>
                  </div>
                </CommandItem>
              );
            })}
          </CommandGroup>
        ))}
      </CommandList>
      <div className="flex items-center justify-between gap-4 border-t border-border/60 px-3 py-2 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded border border-border bg-background px-1.5 font-mono">↑↓</kbd> dhaqdhaqaaq
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded border border-border bg-background px-1.5 font-mono">↵</kbd> fur
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded border border-border bg-background px-1.5 font-mono">esc</kbd> xir
          </span>
        </div>
        <span className="font-mono">LearnData · raadinta</span>
      </div>
    </CommandDialog>
  );
}
