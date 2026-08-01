import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

const About = () => (
  <>
    <Helmet>
      <title>About — LearnData</title>
      <meta name="description" content="LearnData is a practical data analysis library: short notes, cheat sheets and interview questions." />
    </Helmet>
    <article className="mx-auto max-w-3xl px-5 md:px-8 py-20">
      <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-4">About</div>
      <h1 className="font-serif text-5xl md:text-6xl leading-[0.95] text-balance mb-6">
        A practical library for data learners.
      </h1>
      <p className="prose-lesson">
        LearnData ma ahan koorso dhaadheer. Waa maktabad shaqaysa: qoraallo 5-daqiiqo ah, cheat sheets hal-bog ah,
        su'aalo interview iyo erey-bixin. Cinwaannada iyo hagitaanka waa Ingiriisi si ay u fududaato, halka nuxurka
        qaarkiis uu ku qoran yahay Soomaali si fikradda loo dhuuxo.
      </p>
      <p className="prose-lesson mt-4">
        Ujeeddadu waa mid fudud: maalin walba hal fikrad oo dhab ah — SQL, Python, Excel, Power BI, Statistics ama ML —
        oo aad isla maanta ku dhaqmi karto.
      </p>
      <Link to="/notes" className="inline-flex items-center gap-2 mt-10 text-primary">
        Browse notes <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  </>
);

export default About;
