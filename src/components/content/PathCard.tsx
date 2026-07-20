import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { Badge } from "@/components/content/Badge";
import type { LearningPath } from "@/data/types";

export function PathCard({ path }: { path: LearningPath }) {
  return (
    <Link
      to={`/paths/${path.slug}`}
      className="group relative flex flex-col rounded-xl border border-border bg-card hover:border-foreground/40 transition-all duration-300 overflow-hidden"
    >
      <div
        className="h-1 w-full"
        style={{ background: path.color }}
        aria-hidden
      />
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="level">{path.level}</Badge>
          <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
            <Clock className="h-3 w-3" /> {path.hours}h
          </span>
        </div>
        <h3 className="font-serif text-2xl mb-1.5 leading-tight">{path.title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{path.subtitle}</p>
        <p className="text-sm text-foreground/80 leading-relaxed line-clamp-3 mb-6 flex-1">
          {path.description}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{path.lessons.length} lessons · {path.exercises.length} exercises</span>
          <ArrowRight className="h-4 w-4 text-foreground/60 group-hover:translate-x-1 group-hover:text-foreground transition-all" />
        </div>
      </div>
    </Link>
  );
}
