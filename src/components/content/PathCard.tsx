import { Link } from "react-router-dom";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import { Badge } from "@/components/content/Badge";
import type { LearningPath } from "@/data/types";

export function PathCard({ path }: { path: LearningPath }) {
  return (
    <Link
      to={`/paths/${path.slug}`}
      className="group relative flex flex-col rounded-xl card-elevated overflow-hidden"
    >
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, ${path.color}, hsl(var(--primary-glow)))` }}
        aria-hidden
      />
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="level">{path.level}</Badge>
          <span className="text-xs text-muted-foreground inline-flex items-center gap-1 font-mono">
            <Clock className="h-3 w-3" /> {path.hours}h
          </span>
        </div>
        <h3 className="font-serif text-2xl mb-1.5 leading-tight tracking-tight">{path.title}</h3>
        <p className="text-sm text-primary/80 mb-4 font-medium">{path.subtitle}</p>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-6 flex-1">
          {path.description}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border/60">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3 w-3" />
            {path.lessons.length} lessons · {path.exercises.length} exercises
          </span>
          <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </Link>
  );
}
