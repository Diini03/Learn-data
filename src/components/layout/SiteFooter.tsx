import { Link } from "react-router-dom";
import { LogoLockup } from "@/components/brand/Logo";
import { Github, Globe } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link to="/" aria-label="LearnData">
              <LogoLockup />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
              Xarunta Soomaaliyeed ee cilmiga xogta. Qoraallo gaagaaban, cheat sheets, mashaariic
              iyo su'aalo interview — dhammaan si Soomaali ah oo la fahmi karo.
            </p>
            <div className="mt-5 flex items-center gap-4 text-sm text-muted-foreground">
              <a
                href="https://learndata.diinikahiye.online"
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Globe className="h-4 w-4" /> learndata.diinikahiye.online
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Github className="h-4 w-4" /> Open source
              </a>
            </div>
          </div>

          <FooterCol
            title="Baro"
            links={[
              { to: "/notes", label: "Qoraallo" },
              { to: "/cheatsheets", label: "Cheat Sheets" },
              { to: "/topics/sql", label: "SQL" },
              { to: "/topics/python", label: "Python" },
              { to: "/topics/ml", label: "Machine Learning" },
            ]}
          />
          <FooterCol
            title="Ku dhaqan"
            links={[
              { to: "/projects", label: "Mashaariic" },
              { to: "/interview", label: "Interview" },
              { to: "/roadmap", label: "Jidka waxbarasho" },
              { to: "/resources", label: "Ilaha bulshada" },
            ]}
          />
          <FooterCol
            title="LearnData"
            links={[
              { to: "/about", label: "Nagu saabsan" },
              { to: "/glossary", label: "Erey-bixin" },
              { to: "/paths", label: "Manhaj dheer" },
            ]}
          />
        </div>

        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} LearnData — Loo qoray ardayda Soomaaliyeed.</p>
          <p className="font-mono">v2.0 · diinikahiye.online</p>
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
