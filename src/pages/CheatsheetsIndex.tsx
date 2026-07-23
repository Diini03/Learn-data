import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";
import { cheatsheets } from "@/data/cheatsheets";

const CheatsheetsIndex = () => {
  return (
    <div>
      <section className="relative overflow-hidden">
        <BackgroundMesh variant="soft" />
        <Container className="relative py-16 md:py-20">
          <header className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Cheat Sheets
            </div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-4 text-balance">
              Reference cards hal bog ah.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Amarrada, function-nada iyo shortcut-yada aad ku laabatid marka aad hilmaanto.
            </p>
          </header>
        </Container>
      </section>

      <Container className="pb-24">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cheatsheets.map((c) => (
            <Link
              key={c.slug}
              to={`/cheatsheets/${c.slug}`}
              className="group p-6 rounded-2xl card-elevated flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary grid place-items-center">
                  <BookOpen className="h-5 w-5" />
                </div>
                <span className="text-xs text-muted-foreground uppercase tracking-widest">{c.category}</span>
              </div>
              <h3 className="font-serif text-xl leading-tight mb-2 tracking-tight">{c.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">{c.summary}</p>
              <div className="text-xs text-muted-foreground font-mono mb-3">
                {c.sections.reduce((s, sec) => s + sec.rows.length, 0)} amar
              </div>
              <div className="text-sm inline-flex items-center gap-1 text-foreground/80 group-hover:gap-2 group-hover:text-foreground transition-all">
                Fur cheat sheet <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default CheatsheetsIndex;
