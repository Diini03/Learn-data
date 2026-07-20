import { cn } from "@/lib/utils";
import { forwardRef, HTMLAttributes } from "react";

/**
 * Consistent content container used across every page.
 * Constrains to a comfortable reading width and keeps horizontal
 * padding responsive.
 */
export const Container = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement> & { size?: "prose" | "default" | "wide" }>(
  ({ className, size = "default", ...props }, ref) => {
    const max = size === "prose" ? "max-w-3xl" : size === "wide" ? "max-w-6xl" : "max-w-5xl";
    return (
      <div ref={ref} className={cn("mx-auto w-full px-6 md:px-8", max, className)} {...props} />
    );
  }
);
Container.displayName = "Container";
