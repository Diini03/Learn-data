import type { Resource } from "./types";

export const resources: Resource[] = [
  { title: "Storytelling with Data", kind: "Book", author: "Cole Nussbaumer Knaflic", description: "A practical guide to communicating with charts that respect your audience's time." },
  { title: "The Truthful Art", kind: "Book", author: "Alberto Cairo", description: "How to think about visualization when the goal is understanding, not decoration." },
  { title: "SQL for Data Analysis", kind: "Book", author: "Cathy Tanimura", description: "A modern take on SQL focused on the questions analysts actually ask." },
  { title: "Naked Statistics", kind: "Book", author: "Charles Wheelan", description: "Statistical thinking without the equations. A great first read." },

  { title: "Retail sample orders (CSV)", kind: "Dataset", description: "5,000 orders across 12 months with region, product, and customer id. Good for pivots and joins." },
  { title: "Employee dataset (CSV)", kind: "Dataset", description: "Synthetic HR data — salaries, tenure, departments. Useful for correlation and regression practice." },
  { title: "Public NYC Taxi trips", kind: "Dataset", description: "A classic large dataset for testing your SQL and Pandas at scale." },

  { title: "Excel shortcuts (Windows + Mac)", kind: "Shortcut", description: "A one-page PDF covering the 40 shortcuts that speed up daily work." },
  { title: "SQL keywords quick reference", kind: "Cheat Sheet", description: "SELECT, JOIN, WINDOW, and CTE syntax in one place." },
  { title: "Pandas cheat sheet", kind: "Cheat Sheet", description: "The 30 Pandas methods you use most often, with tiny examples." },
  { title: "DAX quick reference", kind: "Cheat Sheet", description: "CALCULATE, time intelligence, and iterators — with when to use each." },

  { title: "50 SQL interview questions", kind: "Interview", description: "Real questions grouped by difficulty, with hints. Solutions in a separate file." },
  { title: "Case study framework", kind: "Interview", description: "A repeatable structure for analytical case interviews — problem, metric, approach." },

  { title: "How to write a data analyst résumé", kind: "Career", description: "What hiring managers look for in the first six seconds." },
  { title: "Negotiating your first offer", kind: "Career", description: "A short guide to reading a job offer and asking for more without burning bridges." },

  { title: "Kaggle", kind: "Link", href: "https://www.kaggle.com/", description: "Datasets and public notebooks. A good place to find inspiration and practice." },
  { title: "Mode SQL tutorial", kind: "Link", href: "https://mode.com/sql-tutorial", description: "Free, well-written SQL tutorial from basic to advanced." },

  { title: "Small orders practice file (XLSX)", kind: "Practice", description: "500 rows perfect for practicing SUMIFS and pivot tables." },
];
