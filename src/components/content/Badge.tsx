import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: ReactNode;
  variant?: "default" | "outline" | "muted" | "level";
  className?: string;
}) {
  const styles = {
    default: "bg-secondary text-secondary-foreground",
    outline: "border border-border text-foreground",
    muted: "bg-muted text-muted-foreground",
    level: "bg-primary/10 text-primary border border-primary/20",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider rounded",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
