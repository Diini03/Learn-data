import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const About = () => {
  return (
    <div>
      <section className="container py-20 md:py-28 max-w-3xl">
        <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4">
          About
        </div>
        <h1 className="font-serif text-5xl md:text-7xl leading-[1.02] tracking-tight mb-8 text-balance">
          A small platform, written by hand.
        </h1>
        <div className="prose-lesson">
          <p>
            XogBaro exists for one reason: to be the resource I wish I'd had when I started learning data analysis.
            Not a course marketplace, not a forum, not a chat window with an AI. A quiet, well-written place to sit
            down and learn.
          </p>
          <h2>What it is</h2>
          <p>
            XogBaro is an open, free platform organized around eight learning paths — Excel, SQL, Python, Power BI,
            Statistics, Git, Portfolio, and Career. Each path contains lessons, exercises, and a project brief.
            Together they take you from a blank spreadsheet to a portfolio that can land your first analyst role.
          </p>
          <h2>What it isn't</h2>
          <p>
            It isn't a video platform. There are no autoplaying trailers or five-hour lectures. It isn't a
            certification factory — nobody gets hired because you finished a badge. And it isn't a place for
            hype. If a tool doesn't help you become a better analyst, it isn't in here.
          </p>
          <h2>How it's built</h2>
          <p>
            The site runs entirely in your browser. There's no account, no tracking, no cookie banner because there
            are no cookies to warn you about. Every lesson is a plain document — you can read it on your phone in
            a subway, or print it out and take notes in the margins.
          </p>
          <h2>Where it's going</h2>
          <p>
            Version 1 is intentionally simple. Future versions will add optional accounts for saving progress,
            bookmarks, notes, and a community layer. All of it will remain opt-in. The core promise — read, practice,
            build — will stay the same.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/paths">Browse learning paths <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/roadmap">See the roadmap</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;
