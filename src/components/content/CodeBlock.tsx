import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Editorial code block: dark chrome, filename + language chip, copy button.
 * Uses code-bg/code-fg tokens so it looks consistent in both themes.
 */
export function CodeBlock({
  code,
  lang,
  caption,
  filename,
}: {
  code: string;
  lang?: string;
  caption?: string;
  filename?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const displayName = filename ?? (lang ? fileForLang(lang) : "snippet");

  return (
    <figure className="my-7 not-prose">
      <div className="group relative rounded-xl overflow-hidden shadow-soft border border-border/50 bg-[hsl(var(--code-bg))]">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex gap-1.5 shrink-0">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
            </div>
            <span className="text-xs font-mono text-white/60 truncate">{displayName}</span>
          </div>
          <div className="flex items-center gap-3">
            {lang && (
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">
                {lang}
              </span>
            )}
            <button
              onClick={copy}
              aria-label="Copy code"
              className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition-colors"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
        <pre className={cn("overflow-x-auto p-5 text-[13.5px] leading-[1.7] font-mono text-[hsl(var(--code-fg))]")}>
          <code>{code}</code>
        </pre>
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs text-muted-foreground pl-1">{caption}</figcaption>
      )}
    </figure>
  );
}

function fileForLang(lang: string) {
  const map: Record<string, string> = {
    python: "analysis.py",
    py: "analysis.py",
    sql: "query.sql",
    excel: "sheet.xlsx",
    dax: "measure.dax",
    r: "analysis.R",
    bash: "terminal",
    js: "index.js",
    ts: "index.ts",
  };
  return map[lang.toLowerCase()] ?? `snippet.${lang}`;
}
