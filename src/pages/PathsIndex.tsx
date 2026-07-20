import { paths } from "@/data/paths";
import { PathCard } from "@/components/content/PathCard";
import { Container } from "@/components/layout/Container";
import { BackgroundMesh } from "@/components/brand/BackgroundMesh";

const PathsIndex = () => {
  return (
    <div>
      <section className="relative overflow-hidden">
        <BackgroundMesh variant="soft" />
        <Container className="relative py-16 md:py-24">
          <header className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Learning paths
            </div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.02] tracking-tight mb-6 text-balance">
              Eight paths, one goal — become a data analyst who ships.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              Read them in order if you're starting fresh, or pick the one you need. Every path is
              self-contained, with lessons, exercises, and a project brief at the end.
            </p>
          </header>
        </Container>
      </section>

      <Container className="pb-24">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {paths.map((p) => (
            <PathCard key={p.slug} path={p} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default PathsIndex;
