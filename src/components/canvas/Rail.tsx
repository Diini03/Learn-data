import { motion } from "framer-motion";
import { Home, FileText, BookOpen, Database, Code2, Sheet, BarChart3, Sigma, Sparkles, MessageSquare, Type } from "lucide-react";
import { usePanel, type PanelId } from "@/hooks/use-panel";
import { cn } from "@/lib/utils";

const ITEMS: { id: PanelId; label: string; icon: any; group?: "hub" | "track" | "ref" }[] = [
  { id: "today", label: "Maanta", icon: Home, group: "hub" },
  { id: "notes", label: "Qoraallo", icon: FileText, group: "hub" },
  { id: "cheats", label: "Cheat sheets", icon: BookOpen, group: "hub" },
  { id: "sql", label: "SQL", icon: Database, group: "track" },
  { id: "python", label: "Python", icon: Code2, group: "track" },
  { id: "excel", label: "Excel", icon: Sheet, group: "track" },
  { id: "powerbi", label: "Power BI", icon: BarChart3, group: "track" },
  { id: "stats", label: "Statistics", icon: Sigma, group: "track" },
  { id: "ml", label: "ML / AI", icon: Sparkles, group: "track" },
  { id: "interview", label: "Interview", icon: MessageSquare, group: "ref" },
  { id: "glossary", label: "Erey-bixin", icon: Type, group: "ref" },
];

export function Rail() {
  const { panel, setPanel } = usePanel();
  return (
    <motion.aside
      initial={{ x: -12, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group/rail fixed left-0 top-0 z-30 h-dvh w-14 hover:w-56 transition-[width] duration-300 ease-out
                 border-r border-border/60 bg-background/70 backdrop-blur-xl flex flex-col"
      aria-label="Canvas rail"
    >
      <div className="flex items-center h-14 px-4 gap-2 border-b border-border/50 overflow-hidden">
        <div className="h-6 w-6 rounded-md bg-primary/90 flex items-center justify-center shrink-0">
          <span className="font-serif text-background text-sm leading-none">L</span>
        </div>
        <span className="font-serif text-lg tracking-tight opacity-0 group-hover/rail:opacity-100 transition-opacity whitespace-nowrap">
          LearnData
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto py-3">
        {(["hub", "track", "ref"] as const).map((g, gi) => (
          <div key={g} className={cn(gi > 0 && "mt-3 pt-3 border-t border-border/40")}>
            {ITEMS.filter((i) => i.group === g).map((it) => {
              const Icon = it.icon;
              const active = panel === it.id;
              return (
                <button
                  key={it.id}
                  onClick={() => setPanel(it.id)}
                  className={cn(
                    "relative w-full h-10 flex items-center gap-3 px-4 text-sm transition-colors",
                    active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="rail-active"
                      className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-r-full bg-primary"
                      transition={{ type: "spring", stiffness: 260, damping: 30 }}
                    />
                  )}
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span className="opacity-0 group-hover/rail:opacity-100 transition-opacity whitespace-nowrap">
                    {it.label}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="px-4 py-3 text-[10px] font-mono text-muted-foreground/60 border-t border-border/40 overflow-hidden whitespace-nowrap">
        <span className="opacity-0 group-hover/rail:opacity-100 transition-opacity">v3.0 · canvas</span>
      </div>
    </motion.aside>
  );
}
