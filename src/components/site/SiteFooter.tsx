import { Link } from "react-router-dom";

const COLS = [
  {
    title: "Learn",
    links: [
      { to: "/learn", label: "Learning path" },
      { to: "/notes", label: "Notes" },
      { to: "/cheatsheets", label: "Cheat sheets" },
      { to: "/interview", label: "Interview" },
      { to: "/glossary", label: "Glossary" },
    ],
  },
  {
    title: "Practice",
    links: [
      { to: "/datasets", label: "Datasets" },
      { to: "/projects", label: "Projects" },
      { to: "/tracks/sql", label: "SQL" },
      { to: "/tracks/python", label: "Python" },
      { to: "/tracks/powerbi", label: "Power BI" },
    ],
  },
  {
    title: "More",
    links: [
      { to: "/tracks/stats", label: "Statistics" },
      { to: "/tracks/ml", label: "ML / AI" },
      { to: "/about", label: "About" },
      { to: "https://www.diinikahiye.online/", label: "Portfolio ↗", external: true },

    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-14 grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-primary grid place-items-center">
              <span className="font-serif text-primary-foreground text-sm leading-none">L</span>
            </span>
            <span className="font-serif text-xl">LearnData</span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs text-pretty">
            Short, practical data lessons in simple English — notes, cheat sheets and interview questions.
          </p>
          <blockquote className="mt-5 border-l-2 border-primary/50 pl-3 text-sm italic text-foreground/75 max-w-xs text-pretty">
            “Learn one small thing well today, and tomorrow gets easier.”
            <span className="mt-1 block not-italic text-xs font-mono uppercase tracking-[0.14em] text-muted-foreground">
              — Diinikahiye
            </span>
          </blockquote>
          <a
            href="https://www.diinikahiye.online/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
          >
            Designed &amp; built by Diinikahiye ↗
          </a>
        </div>


        {COLS.map((c) => (
          <div key={c.title}>
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-4">{c.title}</div>
            <ul className="space-y-2.5">
              {c.links.map((l) => (
                <li key={l.to}>
                  {"external" in l && l.external ? (
                    <a
                      href={l.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </a>
                  ) : (
                    <Link to={l.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}

            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border/50">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} LearnData. All rights reserved.</span>
          <span className="font-mono">Built for learners, not lurkers.</span>
        </div>
      </div>
    </footer>
  );
}
