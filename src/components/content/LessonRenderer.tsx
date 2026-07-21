import type { LessonBlock } from "@/data/types";
import { CodeBlock } from "./CodeBlock";
import { Callout } from "./Callout";
import { slugify } from "@/lib/search";

export function LessonRenderer({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="prose-lesson">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i} id={slugify(b.text)} className="scroll-mt-28">{b.text}</h2>;
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "p":
            return <p key={i}>{b.text}</p>;
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((it, j) => <li key={j}>{it}</li>)}
              </ul>
            );
          case "code":
            return <CodeBlock key={i} code={b.code} lang={b.lang} caption={b.caption} />;
          case "callout":
            return (
              <Callout key={i} variant={b.variant} title={b.title}>
                {b.text}
              </Callout>
            );
          case "table":
            return (
              <div key={i} className="my-6 overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-sm">
                  <thead className="bg-secondary/60">
                    <tr>
                      {b.headers.map((h, j) => (
                        <th key={j} className="text-left font-medium px-4 py-2.5">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-t border-border/70">
                        {r.map((c, k) => <td key={k} className="px-4 py-2.5">{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
