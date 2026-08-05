import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Command, Sun, Moon, Menu, X, ChevronDown } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/learn", label: "Learn" },
  { to: "/notes", label: "Notes" },
  { to: "/cheatsheets", label: "Cheat sheets" },
  { to: "/datasets", label: "Datasets" },
  { to: "/projects", label: "Projects" },
  { to: "/interview", label: "Interview" },
  { to: "/glossary", label: "Glossary" },
];

const TRACKS = [
  { to: "/tracks/sql", label: "SQL" },
  { to: "/tracks/python", label: "Python" },
  { to: "/tracks/excel", label: "Excel" },
  { to: "/tracks/powerbi", label: "Power BI" },
  { to: "/tracks/stats", label: "Statistics" },
  { to: "/tracks/ml", label: "ML / AI" },
];

const linkCls = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative px-3 py-1.5 rounded-full text-sm transition-colors",
    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
  );

export function SiteHeader({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { theme, toggle } = useTheme();
  const [mobile, setMobile] = useState(false);
  const [tracks, setTracks] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobile(false);
    setTracks(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-5 md:px-8 h-16 flex items-center justify-between gap-4 relative">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5">
            <span className="h-8 w-8 rounded-xl bg-primary grid place-items-center shadow-soft">
              <span className="font-display text-primary-foreground text-base leading-none">L</span>
            </span>
            <span className="font-display text-lg tracking-tight hidden sm:block">LearnData</span>
          </Link>

          {/* Centered nav */}
          <nav className="hidden lg:flex items-center justify-center absolute left-1/2 -translate-x-1/2" aria-label="Main">
            <div className="flex items-center gap-0.5 rounded-full border border-border bg-secondary/50 p-1">
              {NAV.slice(0, 1).map((l) => (
                <NavLink key={l.to} to={l.to} className={linkCls}>
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-card shadow-soft"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">{l.label}</span>
                    </>
                  )}
                </NavLink>
              ))}

              {/* Tracks dropdown */}
              <div className="relative" onMouseLeave={() => setTracks(false)}>
                <button
                  onMouseEnter={() => setTracks(true)}
                  onClick={() => setTracks((v) => !v)}
                  className={cn(
                    "flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-colors",
                    pathname.startsWith("/tracks") ? "bg-card shadow-soft text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  Tracks <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", tracks && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {tracks && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-56 glass-strong p-1.5"
                    >
                      {TRACKS.map((t) => (
                        <NavLink
                          key={t.to}
                          to={t.to}
                          className={({ isActive }) =>
                            cn(
                              "block px-3 py-2 rounded-lg text-sm transition-colors",
                              isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                            )
                          }
                        >
                          {t.label}
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {NAV.slice(1).map((l) => (
                <NavLink key={l.to} to={l.to} className={linkCls}>
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-card shadow-soft"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">{l.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 justify-end">
            <button
              onClick={onOpenSearch}
              aria-label="Search"
              className="flex items-center gap-2 h-9 px-3 rounded-full border border-border bg-secondary/50 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Search</span>
              <span className="hidden md:inline-flex items-center gap-0.5 kbd">
                <Command className="h-2.5 w-2.5" />K
              </span>
            </button>
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="h-9 w-9 grid place-items-center rounded-full border border-border text-muted-foreground hover:text-foreground transition-colors"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setMobile((v) => !v)}
              aria-label="Open menu"
              className="lg:hidden h-9 w-9 grid place-items-center rounded-full border border-border text-muted-foreground"
            >
              {mobile ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-b border-border bg-card"
          >
            <div className="px-5 py-4 grid gap-1">
              {NAV.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    cn(
                      "px-3 py-2.5 rounded-xl text-sm",
                      isActive ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground"
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-2 pt-3 border-t border-border grid grid-cols-2 gap-1">
                {TRACKS.map((t) => (
                  <NavLink key={t.to} to={t.to} className="px-3 py-2 rounded-xl text-sm text-muted-foreground">
                    {t.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
