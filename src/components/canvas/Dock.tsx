import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Shuffle, Flame, Sun, Moon, Command } from "lucide-react";
import { notes } from "@/data/notes";
import { useStreak } from "@/hooks/use-streak";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@/hooks/use-theme";

const QUOTES = [
  "Xogtu waa berriga — haddii aad garan waydo sida loo beerto, midho kama guraysid.",
  "Aqoonta farsamada laguma bartay casharrada dhaadheer; waa ku-dhaqan maalinle.",
  "Koodhka ugu wanaagsan waa kan ugu yar oo mushkilada dhabta ah furfura.",
  "Dashboard-ku ma sheegayo runta — waxaa sheegaya su'aasha aad weyddiisay.",
  "SQL waa afka xogta — haddii aad ku hadli karto, wax kastaa way suurtogal tahay.",
  "Model-ka wanaagsan wuxuu bilaabmaa xog nadiif ah, ma bilaabmo algorithm cusub.",
  "Hal fahmid ayaa ka faa'iido badan boqol qoraal oo aan la fahmin.",
];

export function Dock({ onOpenSearch }: { onOpenSearch: () => void }) {
  const [qi, setQi] = useState(0);
  const streak = useStreak();
  const navigate = useNavigate();
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const id = setInterval(() => setQi((i) => (i + 1) % QUOTES.length), 8000);
    return () => clearInterval(id);
  }, []);

  const surprise = useMemo(
    () => () => {
      const n = notes[Math.floor(Math.random() * notes.length)];
      navigate(`/read/note/${n.slug}`);
    },
    [navigate]
  );

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
      if (e.key.toLowerCase() === "r") { e.preventDefault(); surprise(); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [surprise]);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[min(920px,calc(100vw-2rem))]"
    >
      <div className="lifted flex items-center gap-2 pl-4 pr-2 py-2">
        {/* Quote */}
        <div className="flex-1 min-w-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={qi}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="font-serif italic text-sm text-foreground/80 truncate"
            >
              “{QUOTES[qi]}”
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Streak */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 h-8 rounded-md border border-border/50 bg-secondary/30 text-xs text-muted-foreground">
          <Flame className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
          <span className="font-mono">{streak}</span>
        </div>

        {/* Surprise */}
        <button
          onClick={surprise}
          className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-border/50 bg-secondary/30 text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
          title="Qoraal random (R)"
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span className="kbd !min-w-0 !h-4 !text-[9px]">R</span>
        </button>

        {/* Theme */}
        <button
          onClick={toggle}
          className="h-8 w-8 grid place-items-center rounded-md border border-border/50 bg-secondary/30 text-muted-foreground hover:text-foreground transition-colors"
          title="Beddel muuqaal"
        >
          {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>

        {/* Search */}
        <button
          onClick={onOpenSearch}
          className="inline-flex items-center gap-2 h-8 px-3 rounded-md bg-primary/90 hover:bg-primary text-primary-foreground text-xs font-medium transition-colors"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Raadi</span>
          <span className="inline-flex items-center gap-0.5 opacity-70">
            <Command className="h-3 w-3" />K
          </span>
        </button>
      </div>
    </motion.div>
  );
}
