import { NavLink, Link } from "react-router-dom";
import { Search, Command, Sun, Moon, Home, BookOpen, FileText, MessageSquare, BookMarked, Info, Database, Code2, Sheet, BarChart3, Sigma, Sparkles } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

const MAIN = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/notes", label: "Notes", icon: FileText },
  { to: "/cheatsheets", label: "Cheat sheets", icon: BookOpen },
  { to: "/interview", label: "Interview", icon: MessageSquare },
  { to: "/glossary", label: "Glossary", icon: BookMarked },
];

const TRACKS = [
  { to: "/tracks/sql", label: "SQL", icon: Database },
  { to: "/tracks/python", label: "Python", icon: Code2 },
  { to: "/tracks/excel", label: "Excel", icon: Sheet },
  { to: "/tracks/powerbi", label: "Power BI", icon: BarChart3 },
  { to: "/tracks/stats", label: "Statistics", icon: Sigma },
  { to: "/tracks/ml", label: "ML / AI", icon: Sparkles },
];

const itemCls = ({ isActive }: { isActive: boolean }) =>
  cn(
    "flex items-center gap-3 h-9 px-3 rounded-lg text-sm transition-colors",
    isActive
      ? "bg-primary/10 text-primary font-medium"
      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
  );

export function SidebarNav({ onOpenSearch, onNavigate }: { onOpenSearch: () => void; onNavigate?: () => void }) {
  const { theme, toggle } = useTheme();

  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <Link to="/" onClick={onNavigate} className="flex items-center gap-2.5 px-1 pt-1">
        <span className="h-8 w-8 rounded-lg bg-primary grid place-items-center">
          <span className="font-serif text-primary-foreground text-base leading-none">L</span>
        </span>
        <span className="font-serif text-xl tracking-tight">LearnData</span>
      </Link>

      <button
        onClick={() => {
          onOpenSearch();
          onNavigate?.();
        }}
        className="flex items-center gap-2 h-9 px-3 rounded-lg border border-border bg-secondary/60 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
      >
        <Search className="h-3.5 w-3.5" />
        <span>Search</span>
        <span className="ml-auto inline-flex items-center gap-0.5 kbd">
          <Command className="h-2.5 w-2.5" />K
        </span>
      </button>

      <nav className="flex-1 overflow-y-auto space-y-6" aria-label="Main">
        <div className="space-y-0.5">
          <div className="px-3 pb-2 text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">Library</div>
          {MAIN.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={itemCls} onClick={onNavigate}>
              <l.icon className="h-4 w-4" strokeWidth={1.75} />
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="space-y-0.5">
          <div className="px-3 pb-2 text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">Tracks</div>
          {TRACKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={itemCls} onClick={onNavigate}>
              <l.icon className="h-4 w-4" strokeWidth={1.75} />
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="space-y-0.5">
          <div className="px-3 pb-2 text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">More</div>
          <NavLink to="/about" className={itemCls} onClick={onNavigate}>
            <Info className="h-4 w-4" strokeWidth={1.75} />
            About
          </NavLink>
        </div>
      </nav>

      <button
        onClick={toggle}
        className="flex items-center gap-3 h-9 px-3 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        {theme === "dark" ? "Light mode" : "Dark mode"}
      </button>
    </div>
  );
}
