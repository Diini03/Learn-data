import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "excel-sales-dashboard",
    title: "Excel Sales Dashboard",
    summary:
      "Build a one-page sales dashboard from a raw orders extract: revenue by region, top products, and a monthly trend.",
    skills: ["Excel Tables", "PivotTables", "XLOOKUP", "Slicers"],
    difficulty: "Beginner",
    dataset: "Sample retail orders — 5,000 rows across 12 months.",
    outcome:
      "A single sheet that a sales manager can open on Monday and understand in under a minute.",
    steps: [
      "Convert the raw orders sheet into a Table named Orders.",
      "Add derived columns for Month and Revenue Category.",
      "Build three pivot tables: revenue by region, top 10 products, monthly trend.",
      "Add slicers for Region and Product Line, plus a title and short commentary.",
    ],
    pathSlugs: ["excel", "portfolio"],
  },
  {
    slug: "excel-budget-vs-actual",
    title: "Budget vs Actual Tracker",
    summary:
      "A monthly budget-versus-actual view with variance percentages and conditional formatting.",
    skills: ["SUMIFS", "Conditional Formatting", "Named Ranges"],
    difficulty: "Beginner",
    dataset: "Departmental budget and monthly actuals for 8 departments.",
    outcome:
      "A tracker that highlights departments over budget in red and under budget in green, with variance in percent.",
    steps: [
      "Import the budget table and normalize department names.",
      "Compute actual spend per department per month with SUMIFS.",
      "Add variance columns and conditional formatting.",
    ],
    pathSlugs: ["excel"],
  },
  {
    slug: "sql-retail-analysis",
    title: "SQL Retail Analysis",
    summary:
      "Answer ten business questions about a retail company using only SQL. No spreadsheets allowed.",
    skills: ["SELECT", "JOIN", "GROUP BY", "Window functions"],
    difficulty: "Intermediate",
    dataset: "Retail sample: orders, customers, products, categories (Postgres or SQLite).",
    outcome:
      "A repository with ten queries, each answering one question, with a comment on the finding.",
    steps: [
      "Skim the schema and pick ten questions you would ask if you joined the company.",
      "Write one query per question. Comment each with what you found.",
      "Add a README with the schema diagram and how to run the queries.",
    ],
    pathSlugs: ["sql", "portfolio"],
  },
  {
    slug: "sql-marketing-attribution",
    title: "SQL Marketing Attribution",
    summary:
      "Attribute revenue to marketing channels using first-touch and last-touch models.",
    skills: ["Window functions", "CTEs", "Date logic"],
    difficulty: "Advanced",
    dataset: "Sessions, conversions, and channels for a small e-commerce site.",
    outcome:
      "A single SQL file that outputs revenue per channel under two attribution models.",
    steps: [
      "Identify the first and last touch per user with window functions.",
      "Join to conversions and split revenue accordingly.",
      "Compare the two models side by side.",
    ],
    pathSlugs: ["sql"],
  },
  {
    slug: "python-hospital-analysis",
    title: "Python Hospital Analysis",
    summary:
      "Analyze admissions, length of stay, and readmission rates for a small regional hospital.",
    skills: ["Pandas", "GroupBy", "Matplotlib"],
    difficulty: "Intermediate",
    dataset: "Synthetic admissions data — 10,000 rows across 2 years.",
    outcome:
      "A notebook that identifies the top three drivers of long stays and produces four clean charts.",
    steps: [
      "Load and clean the admissions CSV.",
      "Compute length of stay and readmission flags.",
      "Group by department, age band, and admission type.",
      "Produce four charts and write a paragraph of findings.",
    ],
    pathSlugs: ["python", "portfolio"],
  },
  {
    slug: "powerbi-executive-dashboard",
    title: "Power BI Executive Dashboard",
    summary:
      "A single-page executive dashboard with revenue, margin, and top customer analysis.",
    skills: ["Power Query", "Data Model", "DAX"],
    difficulty: "Intermediate",
    dataset: "Retail dataset with orders, products, and customer segments.",
    outcome:
      "One page, five visuals, three KPIs, and a slicer for date range. Loads in under a second.",
    steps: [
      "Clean the sources in Power Query.",
      "Build a star schema with a date table.",
      "Write measures for revenue, margin percent, and YoY growth.",
      "Design the page — no scrollbars, no visual noise.",
    ],
    pathSlugs: ["power-bi", "portfolio"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
