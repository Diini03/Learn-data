import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-md bg-foreground grid place-items-center">
                <span className="font-serif text-background text-lg leading-none translate-y-[1px]">X</span>
              </div>
              <span className="font-serif text-xl">XogBaro</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
              An open, editorial learning platform for anyone becoming a data analyst.
            </p>
          </div>

          <FooterCol
            title="Learn"
            links={[
              { to: "/paths", label: "Learning Paths" },
              { to: "/projects", label: "Projects" },
              { to: "/roadmap", label: "Roadmap" },
            ]}
          />
          <FooterCol
            title="Reference"
            links={[
              { to: "/glossary", label: "Glossary" },
              { to: "/resources", label: "Resources" },
              { to: "/resources", label: "Cheat Sheets" },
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
          <p>© {new Date().getFullYear()} XogBaro — Learn Data. Open source, free forever.</p>
          <p className="font-mono">v1.0 · handcrafted</p>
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
      <h4 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.to}
              className="text-sm text-foreground/80 hover:text-foreground transition-colors"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
