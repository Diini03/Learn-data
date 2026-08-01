import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Command, Sun, Moon, Menu, X, ChevronDown } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

const TRACKS = [
  { to: "/tracks/sql", label: "SQL" },
  { to: "/tracks/python", label: "Python" },
  { to: "/tracks/excel", label: "Excel" },
  { to: "/tracks/powerbi", label: "Power BI" },
  { to: "/tracks/stats", label: "Statistics" },
  { to: "/tracks/ml", label: "ML / AI" },
];

const LINKS = [
  { to: "/notes", label: "Notes" },
  { to: "/cheatsheets", label: "Cheat sheets" },
  { to: "/interview", label: "Interview" },
  { to: "/glossary", label: "Glossary" },
  { to: "/about", label: "About" },
];

export function SiteHeader({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [tracksOpen, setTracksOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMobile(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    cn(
      "relative px-3 h-9 inline-flex items-center rounded-full text-sm transition-colors",
      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-border/60 bg-background/80 backdrop-blur-xl" : "border-b border-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-16 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <span className="h-7 w-7 rounded-lg bg-primary grid place-items-center transition-transform group-hover:-rotate-6">
            <span className="font-serif text-primary-foreground text-sm leading-none">L</span>
          </span>
          <span className="font-serif text-xl tracking-tight">LearnData</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5 ml-4" aria-label="Main">
          <div
            className="relative"
            onMouseEnter={() => setTracksOpen(true)}
            onMouseLeave={() => setTracksOpen(false)}
          >
            <button
              onClick={() => setTracksOpen((v) => !v)}
              className={cn(
                "px-3 h-9 inline-flex items-center gap-1 rounded-full text-sm transition-colors",
                pathname.startsWith("/tracks") ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
              aria-expanded={tracksOpen}
            >
              Tracks <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", tracksOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
              {tracksOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full pt-2 w-56"
                >
                  <div className="glass-strong p-1.5 shadow-lift">
                    {TRACKS.map((t) => (
                      <NavLink
                        key={t.to}
                        to={t.to}
                        className={({ isActive }) =>
                          cn(
                            "block px-3 py-2 rounded-lg text-sm transition-colors",
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                          )
                        }
                      >
                        {t.label}
                      </NavLink>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkCls}>
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-secondary/70 border border-border/60"
                      transition={{ type: "spring", stiffness: 260, damping: 30 }}
                    />
                  )}
                  <span className="relative">{l.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex-1" />

        <button
          onClick={onOpenSearch}
          className="hidden sm:inline-flex items-center gap-2 h-9 pl-3 pr-2 rounded-full border border-border/70 bg-secondary/40 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Search</span>
          <span className="inline-flex items-center gap-0.5 kbd !h-5 !px-1.5">
            <Command className="h-2.5 w-2.5" />K
          </span>
        </button>

        <button
          onClick={toggle}
          aria-label="Toggle theme"
          className="h-9 w-9 grid place-items-center rounded-full border border-border/70 bg-secondary/40 text-muted-foreground hover:text-foreground transition-colors"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          onClick={() => setMobile((v) => !v)}
          aria-label="Menu"
          className="lg:hidden h-9 w-9 grid place-items-center rounded-full border border-border/70 bg-secondary/40 text-muted-foreground"
        >
          {mobile ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-border/60 bg-background/95 backdrop-blur-xl"
          >
            <nav className="px-5 py-4 grid gap-1" aria-label="Mobile">
              {[...LINKS].map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    cn("px-3 py-2 rounded-lg text-sm", isActive ? "bg-primary/10 text-primary" : "text-muted-foreground")
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-2 pt-3 border-t border-border/50 grid grid-cols-2 gap-1">
                {TRACKS.map((t) => (
                  <NavLink
                    key={t.to}
                    to={t.to}
                    className={({ isActive }) =>
                      cn("px-3 py-2 rounded-lg text-sm", isActive ? "bg-primary/10 text-primary" : "text-muted-foreground")
                    }
                  >
                    {t.label}
                  </NavLink>
                ))}
              </div>
              <button
                onClick={onOpenSearch}
                className="mt-3 h-10 rounded-lg bg-primary text-primary-foreground text-sm font-medium inline-flex items-center justify-center gap-2"
              >
                <Search className="h-4 w-4" /> Search
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
