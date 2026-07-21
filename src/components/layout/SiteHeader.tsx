import { Link, NavLink } from "react-router-dom";
import { Moon, Sun, Search, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "@/hooks/use-theme";
import { Button } from "@/components/ui/button";
import { CommandPalette } from "@/components/search/CommandPalette";
import { LogoLockup } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/paths", label: "Paths" },
  { to: "/projects", label: "Projects" },
  { to: "/roadmap", label: "Roadmap" },
  { to: "/resources", label: "Resources" },
  { to: "/glossary", label: "Glossary" },
  { to: "/about", label: "About" },
];

export function SiteHeader() {
  const { theme, toggle } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-all duration-300",
          scrolled
            ? "border-border/60 bg-background/85 backdrop-blur-xl shadow-soft"
            : "border-transparent bg-background/60 backdrop-blur-md"
        )}
      >
        <div className="mx-auto max-w-6xl px-6 flex h-16 items-center justify-between gap-6">
          <Link to="/" aria-label="LearnData home" className="shrink-0">
            <LogoLockup />
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "relative px-3 py-1.5 text-sm rounded-md transition-colors",
                    "text-muted-foreground hover:text-foreground",
                    isActive && "text-foreground"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-[21px] h-px bg-primary" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 h-9 px-2.5 pl-3 rounded-md border border-border/70 bg-secondary/40 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
              <kbd className="ml-2 hidden md:inline-flex h-5 items-center rounded border border-border bg-background px-1.5 font-mono text-[10px] text-muted-foreground">
                ⌘K
              </kbd>
            </button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(true)}
              className="sm:hidden"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-border/60 bg-background">
            <nav className="mx-auto max-w-6xl px-6 py-3 flex flex-col" aria-label="Mobile">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "py-2.5 text-sm border-b border-border/40 last:border-0",
                      isActive ? "text-foreground" : "text-muted-foreground"
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      <CommandPalette open={searchOpen} setOpen={setSearchOpen} />
    </>
  );
}
