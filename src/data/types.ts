export type PathSlug =
  | "excel"
  | "sql"
  | "python"
  | "power-bi"
  | "statistics"
  | "git-github"
  | "portfolio"
  | "career";

export interface Lesson {
  slug: string;
  title: string;
  minutes: number;
  summary: string;
  body: LessonBlock[];
  keyConcepts: string[];
  commonMistakes: string[];
  practice: string;
  challenge: string;
  nextSlug?: string;
}

export type LessonBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; lang: string; code: string; caption?: string }
  | { type: "callout"; variant: "info" | "tip" | "warning" | "example"; title?: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface Exercise {
  slug: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  minutes: number;
  prompt: string;
  hint?: string;
}

export interface LearningPath {
  slug: PathSlug;
  title: string;
  subtitle: string;
  description: string;
  hours: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  color: string;
  icon: string;
  overview: string[];
  lessons: Lesson[];
  exercises: Exercise[];
  projectSlugs: string[];
  resources: { title: string; kind: string; href?: string }[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  skills: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  dataset: string;
  datasetSlug?: string;
  scenario?: string;
  tools?: string[];
  outcome: string;
  steps: string[];
  pathSlugs: PathSlug[];
}

export interface Term {
  term: string;
  category: "SQL" | "Excel" | "Python" | "Power BI" | "Statistics" | "General";
  definition: string;
  example?: string;
}

export interface Resource {
  title: string;
  kind: "Book" | "Dataset" | "Cheat Sheet" | "Shortcut" | "Practice" | "Interview" | "Career" | "Link";
  description: string;
  href?: string;
  author?: string;
}
