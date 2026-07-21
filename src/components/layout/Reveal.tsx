import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface Props extends HTMLAttributes<HTMLDivElement> {
  delay?: number;
  as?: "div" | "section" | "article" | "li";
}

/**
 * Fade + slide-up on entering the viewport. Uses IntersectionObserver so it's
 * cheap and only fires once. Respects prefers-reduced-motion via the utility.
 */
export function Reveal({ className, delay = 0, children, as: As = "div", ...rest }: Props) {
  const { ref, shown } = useScrollReveal<HTMLDivElement>();
  return (
    <As
      ref={ref as any}
      className={cn(
        "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        className
      )}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
      {...rest}
    >
      {children}
    </As>
  );
}
