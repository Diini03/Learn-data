import { cn } from "@/lib/utils";

/**
 * Ambient gradient-mesh + subtle grid backdrop.
 * Sits behind hero and section headers to give the flat editorial
 * layout gentle depth without stealing focus from the content.
 */
export function BackgroundMesh({
  className,
  variant = "hero",
}: {
  className?: string;
  variant?: "hero" | "soft";
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {/* base grid */}
      <div className="absolute inset-0 bg-grid opacity-[0.55] dark:opacity-40" />
      {/* radial fade so grid dissolves at edges */}
      <div className="absolute inset-0 bg-radial-fade" />
      {/* gradient blobs */}
      {variant === "hero" && (
        <>
          <div className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-primary/25 blur-[120px] dark:bg-primary/20 animate-float-slow" />
          <div className="absolute top-24 right-[-10%] h-[480px] w-[480px] rounded-full bg-info/20 blur-[130px] dark:bg-info/15 animate-float-slower" />
          <div className="absolute bottom-[-20%] left-1/3 h-[420px] w-[420px] rounded-full bg-warning/15 blur-[140px] dark:bg-warning/10 animate-float-slow [animation-delay:-6s]" />
          {/* subtle conic accent */}
          <div className="absolute top-1/3 right-1/4 h-72 w-72 rounded-full opacity-40 mix-blend-screen dark:opacity-30"
               style={{ background: "conic-gradient(from 120deg, hsl(var(--primary)/0.15), transparent 40%, hsl(var(--info)/0.15) 70%, transparent)" }} />
        </>
      )}
      {variant === "soft" && (
        <>
          <div className="absolute -top-24 right-[-10%] h-[380px] w-[380px] rounded-full bg-primary/15 blur-[110px] animate-float-slower" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.06] via-transparent to-transparent" />
        </>
      )}
      {/* noise */}
      <div className="absolute inset-0 bg-noise opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
