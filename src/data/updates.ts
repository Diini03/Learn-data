export interface Update {
  date: string;
  kind: "New" | "Improved" | "Fixed";
  title: string;
  detail: string;
  href?: string;
}

export const updates: Update[] = [
  {
    date: "2026-08-05",
    kind: "New",
    title: "Dataset library",
    detail: "Practice datasets grouped by industry, each with columns, suggested analysis and project ideas.",
    href: "/datasets",
  },
  {
    date: "2026-08-05",
    kind: "New",
    title: "Project library pages",
    detail: "Every project now has a business scenario, workflow and recommended tools.",
    href: "/projects",
  },
  {
    date: "2026-08-02",
    kind: "Improved",
    title: "Search covers everything",
    detail: "One search box now finds notes, cheat sheets, projects, datasets, glossary terms and interview questions.",
  },
  {
    date: "2026-07-28",
    kind: "Improved",
    title: "Simpler English across all notes",
    detail: "Long sentences were split, and hard words are now explained the first time they appear.",
    href: "/notes",
  },
  {
    date: "2026-07-20",
    kind: "New",
    title: "Machine learning notes",
    detail: "Short reads on training data, overfitting and how to read a confusion matrix.",
    href: "/tracks/ml",
  },
];
