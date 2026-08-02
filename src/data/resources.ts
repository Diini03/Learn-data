import type { Resource } from "./types";

export const resources: Resource[] = [
  { title: "Storytelling with Data", kind: "Book", author: "Cole Nussbaumer Knaflic", description: "A book about telling stories with data using clear charts." },
  { title: "The Truthful Art", kind: "Book", author: "Alberto Cairo", description: "How to think about visualization when the goal is understanding — not decoration." },
  { title: "SQL for Data Analysis", kind: "Book", author: "Cathy Tanimura", description: "A SQL book focused on the questions analysts actually ask." },
  { title: "Naked Statistics", kind: "Book", author: "Charles Wheelan", description: "Statistical thinking without deep math. A great starting point." },
  { title: "Retail sample orders (CSV)", kind: "Dataset", description: "5,000 orders across 12 months, with region, product, and customer id. Good for pivots and joins." },
  { title: "Employee dataset (CSV)", kind: "Dataset", description: "Synthetic HR data — salary, tenure, department. Useful for correlation and regression." },
  { title: "NYC Taxi trips", kind: "Dataset", description: "A large, well-known dataset — good for testing SQL and Pandas at scale." },
  { title: "Excel shortcuts (Windows + Mac)", kind: "Shortcut", description: "A one-page PDF listing 40 shortcuts to speed up daily work." },
  { title: "50 SQL interview questions", kind: "Interview", description: "Real questions at different difficulty levels, with hints. Answers in a separate file." },
  { title: "Case study framework", kind: "Interview", description: "A reusable structure — problem, metric, approach." },
  { title: "How to write an analyst CV", kind: "Career", description: "What hiring managers look at in the first six seconds." },
  { title: "Negotiating your first offer", kind: "Career", description: "A short guide to reading a job offer and asking for more without damaging the relationship." },
  { title: "Kaggle", kind: "Link", href: "https://www.kaggle.com/", description: "Public datasets and notebooks. A great place to find inspiration and practice." },
  { title: "Mode SQL tutorial", kind: "Link", href: "https://mode.com/sql-tutorial", description: "A free, well-written SQL course, from beginner to advanced." },
];
