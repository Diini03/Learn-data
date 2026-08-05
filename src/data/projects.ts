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
    datasetSlug: "retail-orders",
    scenario:
      "A shop chain has four branches. Every Monday the manager asks the same three questions: how much did we sell, where, and what sold best. Right now someone answers by scrolling through a spreadsheet.",
    tools: ["Excel or Google Sheets"],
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
    scenario:
      "A finance officer needs to tell eight department heads if they are over or under budget. Today she rebuilds the same file by hand every month.",
    tools: ["Excel"],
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
    datasetSlug: "retail-orders",
    scenario:
      "You just joined a retail company. Your manager gives you database access and says: tell me something I do not know by Friday.",
    tools: ["PostgreSQL or SQLite", "DBeaver", "Git"],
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
    datasetSlug: "ecommerce-sessions",
    scenario:
      "The marketing team wants more budget for ads. Finance wants proof that ads bring sales. Both answers hide in the same session table.",
    tools: ["PostgreSQL", "dbt (optional)"],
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
    datasetSlug: "hospital-admissions",
    scenario:
      "Beds are full every winter. The hospital board wants to know which departments keep patients longest, and whether the same patients keep coming back.",
    tools: ["Python", "Pandas", "Jupyter", "Matplotlib"],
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
    datasetSlug: "retail-orders",
    scenario:
      "The leadership team meets for 30 minutes each month. They need one page that answers: are we growing, is margin healthy, and who are our biggest customers.",
    tools: ["Power BI Desktop", "Power Query", "DAX"],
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
  {
    slug: "churn-early-warning",
    title: "Churn Early Warning List",
    summary:
      "Score paying customers by how likely they are to cancel, then hand the top 50 to the sales team.",
    skills: ["Pandas", "Feature engineering", "Logistic regression", "Evaluation"],
    difficulty: "Advanced",
    dataset: "SaaS subscriptions — 30,000 customers over 3 years.",
    datasetSlug: "saas-subscriptions",
    scenario:
      "A software company loses 3% of customers every month. Sales can call about 50 accounts a week. They need the right 50.",
    tools: ["Python", "Pandas", "scikit-learn"],
    outcome:
      "A ranked list of accounts at risk, plus an honest note on how often the model is wrong.",
    steps: [
      "Build features: tenure, plan changes, support tickets, days since last login.",
      "Split the data by time, not randomly, so you do not learn from the future.",
      "Train a simple model first. Compare it against 'call the newest accounts'.",
      "Report precision and recall in plain words, then export the top 50.",
    ],
    pathSlugs: ["python", "portfolio"],
  },
  {
    slug: "marketing-spend-report",
    title: "Weekly Marketing Spend Report",
    summary:
      "Turn daily campaign data into a short weekly report with three numbers and one recommendation.",
    skills: ["Ratios", "Pivot tables", "Charting", "Writing"],
    difficulty: "Beginner",
    dataset: "Campaign performance — 18,000 daily rows across 24 months.",
    datasetSlug: "campaign-performance",
    scenario:
      "The head of marketing gets five dashboards and reads none of them. She asked for one short email every Monday instead.",
    tools: ["Excel or Python", "Any chart tool"],
    outcome:
      "A repeatable one-page report: spend, revenue, return on ad spend, and one clear action.",
    steps: [
      "Aggregate the daily rows to weeks per campaign.",
      "Calculate cost per click, cost per conversion and return on ad spend.",
      "Pick the two campaigns to grow and the one to stop.",
      "Write four sentences a busy person can read on a phone.",
    ],
    pathSlugs: ["excel", "career"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
