import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Clock, BookOpen, Target } from "lucide-react";
import { paths } from "@/data/paths";

const STAGES = [
  { name: "Start here", slugs: ["excel", "sql"], note: "Get comfortable with data and questions." },
  { name: "Go deeper", slugs: ["python", "power-bi", "statistics"], note: "Add tools and real analysis." },
  { name: "Get hired", slugs: ["git-github", "portfolio", "career"], note: "Show your work and apply." },
];

export default function Learn() {
  return (
    <>
      <Helmet>
        <title>Learning path — LearnData</title>
        <meta name="description" content="A simple step-by-step learning path for data analysis: Excel, SQL, Python, Power BI, Statistics, then portfolio and career." />
      </Helmet>

      <section className="border-b border-border/70 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-16 md:py-20">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-3">Learning path</div>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.02] text-balance max-w-3xl">
            Follow the steps. Nothing skipped, nothing extra.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl text-pretty">
            Three stages, {paths.length} paths, one order. Finish a stage before you move on — that is the whole method.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 md:px-8 py-14 space-y-16">
        {STAGES.map((stage, si) => {
          const items = stage.slugs
            .map((s) => paths.find((p) => p.slug === s))
            .filter(Boolean) as typeof paths;
          if (!items.length) return null;
          return (
            <section key={stage.name}>
              <div className="flex items-baseline gap-4 mb-6">
                <span className="font-mono text-sm text-primary">0{si + 1}</span>
                <div>
                  <h2 className="font-display text-2xl md:text-3xl">{stage.name}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{stage.note}</p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {items.map((p, i) => (
                  <motion.div
                    key={p.slug}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link to={`/learn/${p.slug}`} className="group block lifted p-6 h-full hover-lift">
                      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-4">
                        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary">{p.level}</span>
                        <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {p.hours}h</span>
                      </div>
                      <h3 className="font-display text-xl mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{p.description}</p>
                      <div className="mt-5 flex items-center justify-between text-sm">
                        <span className="text-muted-foreground inline-flex items-center gap-1.5">
                          <BookOpen className="h-3.5 w-3.5" /> {p.lessons.length} {p.lessons.length === 1 ? "lesson" : "lessons"}
                        </span>
                        <span className="text-primary inline-flex items-center gap-1">
                          Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </section>
          );
        })}

        <section className="lifted p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-6 justify-between">
          <div className="flex items-start gap-4">
            <Target className="h-6 w-6 text-primary shrink-0 mt-1" />
            <div>
              <h2 className="font-display text-2xl mb-1">Not sure where to start?</h2>
              <p className="text-muted-foreground text-sm max-w-lg">
                Start with Excel for Analysts. It takes about a week of evenings and makes every later path easier.
              </p>
            </div>
          </div>
          <Link
            to="/learn/excel"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-primary text-primary-foreground text-sm font-medium shrink-0"
          >
            Start Excel <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </>
  );
}
