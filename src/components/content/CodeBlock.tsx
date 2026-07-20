import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CodeBlock({
  code,
  lang,
  caption,
}: {
  code: string;
  lang?: string;
  caption?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <figure className="my-6">
      <div className="group relative rounded-lg border border-border bg-[hsl(var(--code-bg))] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-border/70 bg-background/40">
          <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
            {lang ?? "text"}
          </span>
          <button
            onClick={copy}
            aria-label="Copy code"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className={cn("overflow-x-auto p-4 text-[13.5px] leading-relaxed font-mono text-[hsl(var(--code-fg))]")}>
          <code>{code}</code>
        </pre>
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs text-muted-foreground pl-1">{caption}</figcaption>
      )}
    </figure>
  );
}
