import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

const About = () => (
  <>
    <Helmet>
      <title>About — LearnData</title>
      <meta name="description" content="LearnData is a practical data analysis library: short notes, cheat sheets and interview questions in simple English." />
    </Helmet>
    <article className="mx-auto max-w-3xl px-5 md:px-8 py-20">
      <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-4">About</div>
      <h1 className="font-serif text-5xl md:text-6xl leading-[0.95] text-balance mb-6">
        A practical library for data learners.
      </h1>
      <p className="prose-lesson">
        LearnData is not a long video course. It is a working library: five-minute notes, one-page cheat sheets,
        interview questions and a glossary. Everything is written in simple English so the idea is easy to follow,
        even if English is not your first language.
      </p>
      <p className="prose-lesson mt-4">
        The goal is simple: one real idea a day — SQL, Python, Excel, Power BI, Statistics or Machine Learning —
        that you can use in your work the same day.
      </p>
      <Link to="/notes" className="inline-flex items-center gap-2 mt-10 text-primary">
        Browse notes <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  </>
);

export default About;
