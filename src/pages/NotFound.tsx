import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Home, Compass, BookOpen } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";

const suggestions = [
  { to: "/paths", label: "Learning paths", icon: BookOpen, note: "Eight structured paths." },
  { to: "/roadmap", label: "Roadmap", icon: Compass, note: "One route, first cell to first job." },
  { to: "/", label: "Home", icon: Home, note: "Start over from the top." },
];

const NotFound = () => {
  return (
    <section className="relative overflow-hidden">
      <BackgroundMesh />
      <Container className="relative py-24 md:py-32 text-center">
        <div className="mx-auto max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-6">
            Error · 404
          </div>
          <h1 className="font-serif text-6xl md:text-8xl leading-[0.95] tracking-tight mb-6 text-balance">
            This page took a detour.
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-lg mx-auto">
            The link may be stale, or the page never existed. Pick a good next step below.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            <Button asChild size="lg" className="shadow-glow">
              <Link to="/">Back home <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/paths">Browse paths</Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3 max-w-3xl mx-auto text-left">
          {suggestions.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="group p-5 rounded-xl card-elevated"
            >
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary grid place-items-center mb-3">
                <s.icon className="h-4 w-4" />
              </div>
              <div className="font-semibold tracking-tight">{s.label}</div>
              <div className="text-sm text-muted-foreground mt-0.5">{s.note}</div>
              <div className="mt-3 text-xs text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Go <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default NotFound;
