import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Fragment } from "react";

export interface Crumb {
  label: string;
  to?: string;
}

/**
 * Consistent breadcrumb trail for interior pages. The last crumb is
 * rendered as the current page (no link).
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-6 flex items-center gap-1.5 flex-wrap">
      {items.map((c, i) => {
        const last = i === items.length - 1;
        return (
          <Fragment key={`${c.label}-${i}`}>
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />}
            {last || !c.to ? (
              <span aria-current={last ? "page" : undefined} className="text-foreground truncate max-w-[40ch]">
                {c.label}
              </span>
            ) : (
              <Link to={c.to} className="hover:text-foreground transition-colors truncate max-w-[24ch]">
                {c.label}
              </Link>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
