import { useEffect, useState } from "react";
import { Rail } from "./Rail";
import { Dock } from "./Dock";
import { FocusSurface } from "./FocusSurface";
import { CommandPalette } from "@/components/search/CommandPalette";

export function CanvasLayout() {
  const [open, setOpen] = useState(false);

  // Cursor spotlight (skip on touch + reduced-motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="relative min-h-dvh bg-background text-foreground overflow-x-hidden">
      {/* Cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx, 50%) var(--my, 30%), hsl(var(--primary) / 0.06), transparent 45%)",
        }}
      />
      {/* Static grain */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 opacity-[0.035] grain mix-blend-overlay" />

      <a href="#focus" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-16 focus:z-[60] focus:px-3 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground">
        U bood nuxurka
      </a>

      <Rail />
      <div id="focus"><FocusSurface /></div>
      <Dock onOpenSearch={() => setOpen(true)} />
      <CommandPalette open={open} setOpen={setOpen} />
    </div>
  );
}
