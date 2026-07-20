import { cn } from "@/lib/utils";

/**
 * LearnData logomark: ascending bar chart with a data-node
 * dot forming an implicit "L". Uses currentColor so it inherits
 * from parent text color (works in light + dark).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="LearnData"
      className={cn("h-full w-full", className)}
    >
      <defs>
        <linearGradient id="ld-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.72" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="32" height="32" rx="7" fill="url(#ld-g)" />
      <g fill="hsl(var(--primary-foreground))">
        <rect x="7" y="18" width="3.6" height="7" rx="1" />
        <rect x="12.6" y="14" width="3.6" height="11" rx="1" />
        <rect x="18.2" y="10" width="3.6" height="15" rx="1" />
        <circle cx="20" cy="7" r="2.1" />
      </g>
    </svg>
  );
}

export function LogoLockup({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: { box: "h-6 w-6", text: "text-base" },
    md: { box: "h-7 w-7", text: "text-lg" },
    lg: { box: "h-10 w-10", text: "text-2xl" },
  }[size];

  return (
    <span className={cn("inline-flex items-center gap-2 text-primary", className)}>
      <span className={cn("shrink-0", sizes.box)}>
        <LogoMark />
      </span>
      <span
        className={cn(
          "font-semibold tracking-tight text-foreground",
          sizes.text
        )}
      >
        Learn<span className="text-primary">Data</span>
      </span>
    </span>
  );
}
