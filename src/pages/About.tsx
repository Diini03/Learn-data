import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, BookOpen, Shield, Rocket } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";

const About = () => {
  return (
    <div>
      <section className="relative overflow-hidden">
        <BackgroundMesh variant="soft" />
        <Container size="prose" className="relative py-20 md:py-28">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
            About LearnData
          </div>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.02] tracking-tight mb-8 text-balance">
            A small platform, written by hand.
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
            LearnData exists for one reason — to be the resource we wish we'd had when we started
            learning data analysis. Not a course marketplace. Not a forum. A quiet, well-written
            place to sit down and learn.
          </p>
        </Container>
      </section>

      <Container size="prose" className="pb-24">
        <div className="grid gap-4 md:grid-cols-2 mb-16">
          {[
            { icon: BookOpen, title: "What it is", body: "An open, free platform with eight learning paths — Excel, SQL, Python, Power BI, Statistics, Git, Portfolio, and Career. Lessons, exercises, and project briefs, together." },
            { icon: Shield, title: "What it isn't", body: "Not a video platform. Not a certification factory. Not a place for hype. If a tool doesn't help you become a better analyst, it isn't here." },
            { icon: Sparkles, title: "How it's built", body: "Runs entirely in your browser. No account, no tracking, no cookie banner — because there are no cookies to warn you about." },
            { icon: Rocket, title: "Where it's going", body: "Version 1 is deliberately simple. Future versions will add optional accounts, progress saving, and a community layer — always opt-in." },
          ].map((b) => (
            <div key={b.title} className="p-6 rounded-xl card-elevated">
              <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary grid place-items-center mb-4">
                <b.icon className="h-5 w-5" />
              </div>
              <h2 className="font-semibold text-lg tracking-tight mb-2">{b.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.body}</p>
            </div>
          ))}
        </div>

        <div className="prose-lesson">
          <h2>Our philosophy</h2>
          <p>
            The best way to learn a technical craft is to read carefully, try something small, and
            repeat. LearnData is built on that loop. Every lesson pairs a short reading with a
            concrete task you can do inside a spreadsheet, a query editor, or a Python file.
          </p>
          <h2>Why open</h2>
          <p>
            Good analysis education shouldn't sit behind a paywall. Every lesson, project, and
            reference is freely available and versioned in the open. If you find a mistake, submit
            a change — the roadmap is public.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Button asChild size="lg" className="shadow-glow">
            <Link to="/paths">Browse learning paths <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/roadmap">See the roadmap</Link>
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default About;
