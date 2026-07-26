import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

const About = () => (
  <>
    <Helmet><title>Ku saabsan — LearnData</title></Helmet>
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-4xl px-6 h-14 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Ku noqo canvas
          </Link>
          <Link to="/" className="font-serif text-base">LearnData</Link>
        </div>
      </header>

      <article className="mx-auto max-w-2xl px-6 py-20">
        <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-4">Ku saabsan</div>
        <h1 className="font-serif text-5xl md:text-6xl leading-[0.95] text-balance mb-6">
          Canvas cilmiyeed oo Soomaali ah.
        </h1>
        <p className="prose-lesson">
          LearnData ma ahan website caadi ah oo casharro dhaadheer leh. Waa canvas — hal shaashad, panels badan.
          Waxaad heli kartaa qoraallo 5-daqiiqo ah, cheat sheets hal-bog ah, su'aalo interview iyo erey-bixin —
          dhamaantood iyagoo isku meel ah, isla furmaya, isla xirmaya. Ujeedadu waa in aad wax barato si degdeg
          ah, aadan aadin bogag badan si aad u hesho hal fikrad.
        </p>
        <p className="prose-lesson mt-4">
          Waa xaqiiqad: aqoontu maaha in aad maqasho — waa in aad ku dhaqmato. Kaas ayaa canvas-ku u yahay
          xarun mid ah oo aad ku noqonaysid maalin walba.
        </p>
        <Link to="/" className="inline-flex items-center gap-2 mt-10 text-primary">
          Bilow canvas <ArrowRight className="h-4 w-4" />
        </Link>
      </article>
    </div>
  </>
);

export default About;
