import { Link } from "react-router-dom";
import { LogoLockup } from "@/components/brand/Logo";
import { Github } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24 bg-secondary/30">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link to="/" aria-label="LearnData home">
              <LogoLockup />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
              A modern, open platform for learning data analysis — structured paths,
              real projects, and reference material, all in one quiet place.
            </p>
            <a
              href="https://learn-data-ten.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-4 w-4" /> Open source
            </a>
          </div>

          <FooterCol
            title="Learn"
            links={[
              { to: "/paths", label: "Paths" },
              { to: "/projects", label: "Projects" },
              { to: "/roadmap", label: "Roadmap" },
            ]}
          />
          <FooterCol
            title="Reference"
            links={[
              { to: "/glossary", label: "Glossary" },
              { to: "/resources", label: "Resources" },
              { to: "/resources", label: "Cheat sheets" },
            ]}
          />
          <FooterCol
            title="Project"
            links={[
              { to: "/about", label: "About" },
              { to: "/about", label: "Philosophy" },
              { to: "/about", label: "Changelog" },
            ]}
          />
        </div>

        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} LearnData — Open source, free forever.</p>
          <p className="font-mono">v1.1 · handcrafted</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { to: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground/70 mb-4">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.to}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
