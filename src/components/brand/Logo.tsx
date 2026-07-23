import { cn } from "@/lib/utils";

/**
 * LearnData logomark — an "L" stroke that terminates in a
 * constellation of data points. Uses currentColor for the frame
 * and the primary-foreground token for the inner marks so it
 * reads clean in light and dark.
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
        <linearGradient id="ld-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.78" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="32" height="32" rx="8" fill="url(#ld-g)" />
      <g stroke="hsl(var(--primary-foreground))" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M9 8 L9 23 L15 23" />
      </g>
      <g fill="hsl(var(--primary-foreground))">
        <circle cx="22" cy="10" r="2.1" />
        <circle cx="17.5" cy="16" r="1.5" opacity="0.75" />
        <circle cx="23.5" cy="19.5" r="1.4" opacity="0.55" />
      </g>
      <g stroke="hsl(var(--primary-foreground))" strokeWidth="1" opacity="0.5" fill="none">
        <path d="M22 10 L17.5 16 L23.5 19.5" />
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
