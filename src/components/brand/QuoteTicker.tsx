import { Sparkles } from "lucide-react";

const quotes = [
  "Xogtu waa sida berriga — haddii aad garan waydo sida loo beerto, midho kama guraysid.",
  "Aqoonta farsamada laguma bartay ku-saddexaynta casharrada dhaadheer; waxaa lagu hantaa ku-dhaqanka maalinlaha.",
  "Koodhka ugu wanaagsan waa kan ugu yar, ugu cad, ee mushkilada dhabta ah furfura.",
  "Dashboard-ku ma sheegayo runta — waxaa sheegaya suaasha aad weyddiisay.",
  "SQL waa afka xogta — haddii aad ku hadli karto, wax kastaa way suurtogal tahay.",
  "Model-ka wanaagsan wuxuu bilaabmaa xog nadiif ah, ma bilaabmo algorithm cusub.",
  "Fahmid mid ah ayaa ka faa'iido badan boqol qoraal oo aan la fahmin.",
];

export function QuoteTicker() {
  const doubled = [...quotes, ...quotes];
  return (
    <div
      className="relative overflow-hidden border-y border-border/60 bg-secondary/20 py-3"
      aria-label="Odhaahyada LearnData"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      <div className="flex w-max animate-marquee gap-12 motion-reduce:animate-none">
        {doubled.map((q, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 text-sm text-muted-foreground whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary/70 shrink-0" />
            <span className="font-serif italic text-foreground/80">{q}</span>
            <span className="text-primary/40">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
