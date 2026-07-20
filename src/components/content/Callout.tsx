import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Info, Lightbulb, AlertTriangle, BookOpen } from "lucide-react";

type Variant = "info" | "tip" | "warning" | "example";

const styles: Record<Variant, { border: string; bg: string; icon: React.ComponentType<{ className?: string }>; label: string }> = {
  info: { border: "border-l-info", bg: "bg-info/5", icon: Info, label: "Note" },
  tip: { border: "border-l-success", bg: "bg-success/5", icon: Lightbulb, label: "Tip" },
  warning: { border: "border-l-warning", bg: "bg-warning/5", icon: AlertTriangle, label: "Watch out" },
  example: { border: "border-l-foreground", bg: "bg-secondary/60", icon: BookOpen, label: "Example" },
};

export function Callout({
  variant = "info",
  title,
  children,
}: {
  variant?: Variant;
  title?: string;
  children: ReactNode;
}) {
  const s = styles[variant];
  const Icon = s.icon;
  return (
    <aside className={cn("my-6 border-l-2 pl-5 pr-4 py-4 rounded-r-md", s.border, s.bg)}>
      <div className="flex items-center gap-2 mb-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        {title ?? s.label}
      </div>
      <div className="text-[15px] leading-relaxed text-foreground/90">{children}</div>
    </aside>
  );
}
