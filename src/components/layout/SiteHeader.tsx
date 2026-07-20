import { Link, NavLink } from "react-router-dom";
import { Moon, Sun, Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/hooks/use-theme";
import { Button } from "@/components/ui/button";
import { CommandPalette } from "@/components/search/CommandPalette";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/paths", label: "Learning Paths" },
  { to: "/projects", label: "Projects" },
  { to: "/resources", label: "Resources" },
  { to: "/glossary", label: "Glossary" },
  { to: "/roadmap", label: "Roadmap" },
  { to: "/about", label: "About" },
];

export function SiteHeader() {
  const { theme, toggle } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2 group" aria-label="XogBaro home">
            <div className="h-7 w-7 rounded-md bg-foreground grid place-items-center">
              <span className="font-serif text-background text-lg leading-none translate-y-[1px]">X</span>
            </div>
            <span className="font-serif text-xl tracking-tight">XogBaro</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "px-3 py-1.5 text-sm rounded-md transition-colors",
                    "text-muted-foreground hover:text-foreground hover:bg-secondary/70",
                    isActive && "text-foreground bg-secondary/70"
                  )
                }
              >
                {item.label}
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
            <nav className="container py-3 flex flex-col" aria-label="Mobile">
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
