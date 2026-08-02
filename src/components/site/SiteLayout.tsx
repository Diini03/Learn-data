import { useEffect, useState } from "react";
import { Outlet, useLocation, Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Search } from "lucide-react";
import { SidebarNav } from "./SidebarNav";
import { SiteFooter } from "./SiteFooter";
import { CommandPalette } from "@/components/search/CommandPalette";

export function SiteLayout() {
  const [open, setOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setDrawer(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-3 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 border-r border-border bg-card z-40">
        <SidebarNav onOpenSearch={() => setOpen(true)} />
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-40 h-14 flex items-center gap-3 px-4 border-b border-border bg-background/90 backdrop-blur-xl">
        <button
          onClick={() => setDrawer(true)}
          aria-label="Open menu"
          className="h-9 w-9 grid place-items-center rounded-lg border border-border text-muted-foreground"
        >
          <Menu className="h-4 w-4" />
        </button>
        <Link to="/" className="font-serif text-lg">LearnData</Link>
        <button
          onClick={() => setOpen(true)}
          aria-label="Search"
          className="ml-auto h-9 w-9 grid place-items-center rounded-lg border border-border text-muted-foreground"
        >
          <Search className="h-4 w-4" />
        </button>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawer(false)}
              className="lg:hidden fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="lg:hidden fixed inset-y-0 left-0 z-50 w-72 border-r border-border bg-card"
            >
              <button
                onClick={() => setDrawer(false)}
                aria-label="Close menu"
                className="absolute top-4 right-4 h-8 w-8 grid place-items-center rounded-lg text-muted-foreground"
              >
                <X className="h-4 w-4" />
              </button>
              <SidebarNav onOpenSearch={() => setOpen(true)} onNavigate={() => setDrawer(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-64 flex min-h-dvh flex-col">
        <main id="main" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        <SiteFooter />
      </div>

      <CommandPalette open={open} setOpen={setOpen} />
    </div>
  );
}
