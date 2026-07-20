import type { LearningPath } from "./types";

export const paths: LearningPath[] = [
  {
    slug: "excel",
    title: "Excel for Analysts",
    subtitle: "Spreadsheets used well",
    description:
      "Learn Excel the way analysts actually use it. Formulas, pivot tables, lookups, and small dashboards you would build on a Monday morning.",
    hours: 14,
    level: "Beginner",
    color: "hsl(158 55% 28%)",
    icon: "Table2",
    overview: [
      "Navigate Excel confidently, from cells and ranges to named ranges and structured tables.",
      "Write formulas that stay readable when a colleague opens the file six months later.",
      "Build pivot tables and small dashboards from raw sales or operational data.",
      "Handle messy data: trimming, splitting, deduplicating, and joining sources with XLOOKUP.",
    ],
    lessons: [
      {
        slug: "getting-started",
        title: "Getting comfortable in a spreadsheet",
        minutes: 12,
        summary:
          "Cells, rows, columns, ranges, and the mental model that makes everything else easier.",
        body: [
          {
            type: "p",
            text:
              "A spreadsheet is a grid of cells, and every serious formula you will write is really a small program that reads from some cells and writes to another. Before we touch any formulas, it helps to get comfortable with how Excel refers to things.",
          },
          {
            type: "h2",
            text: "Cells and references",
          },
          {
            type: "p",
            text:
              "A single cell has an address like B4. A range is written with a colon, like B4:B120. When you drag a formula down, Excel updates those addresses for each row. That is called a relative reference. If you want part of the address to stay fixed, add a dollar sign: $B$4.",
          },
          {
            type: "callout",
            variant: "tip",
            title: "Absolute vs relative",
            text:
              "Press F4 while your cursor is on a reference to cycle between A1, $A$1, A$1, and $A1. This one shortcut saves hours over a year.",
          },
          {
            type: "h2",
            text: "Tables beat ranges",
          },
          {
            type: "p",
            text:
              "Select your data and press Ctrl+T. Excel turns it into a Table with a name, banded rows, and structured references. Now instead of writing =SUM(B2:B500), you can write =SUM(Sales[Revenue]) — which keeps working when new rows arrive.",
          },
        ],
        keyConcepts: [
          "A1 vs $A$1 references",
          "Named ranges and Tables",
          "Structured references",
        ],
        commonMistakes: [
          "Hardcoding ranges like B2:B500 and forgetting to extend them when new data arrives.",
          "Merging cells for layout — it breaks sorting, filtering, and almost every formula.",
        ],
        practice:
          "Take a sheet with 100 rows of orders. Convert it to a Table, name it Orders, and write a formula that sums Revenue.",
        challenge:
          "Add 20 new rows to the Table and verify your formula updates without any edit.",
        nextSlug: "formulas-that-scale",
      },
      {
        slug: "formulas-that-scale",
        title: "Formulas that scale",
        minutes: 18,
        summary:
          "SUMIFS, IFS, XLOOKUP, and the mindset of writing formulas a teammate can read.",
        body: [
          {
            type: "p",
            text:
              "Most analysts spend their time answering questions like: what was revenue in the north region last quarter, and which customers ordered more than five times. Three formulas cover 80 percent of that work: SUMIFS, COUNTIFS, and XLOOKUP.",
          },
          {
            type: "h2",
            text: "SUMIFS",
          },
          {
            type: "code",
            lang: "excel",
            code: "=SUMIFS(Orders[Revenue], Orders[Region], \"North\", Orders[Quarter], \"Q3\")",
            caption: "Revenue in the North region during Q3.",
          },
          {
            type: "p",
            text:
              "Read it left to right: the number I want to add is Revenue, and I only want the rows where Region equals North and Quarter equals Q3. Order matters — the sum column first, then pairs of criteria columns and values.",
          },
          {
            type: "h2",
            text: "XLOOKUP",
          },
          {
            type: "p",
            text:
              "XLOOKUP replaces VLOOKUP for good reason. You can look left or right, provide a value when nothing matches, and refer to columns by name.",
          },
          {
            type: "code",
            lang: "excel",
            code: "=XLOOKUP([@CustomerID], Customers[ID], Customers[Country], \"Unknown\")",
            caption: "Pull the country for each customer, defaulting to Unknown.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Avoid nested IFs deeper than three levels",
            text:
              "If you find yourself writing =IF(A=1, x, IF(A=2, y, IF(A=3, z, ...))), reach for IFS or a small lookup table instead. Nesting is where formulas go to die.",
          },
        ],
        keyConcepts: ["SUMIFS", "COUNTIFS", "XLOOKUP", "IFS"],
        commonMistakes: [
          "Mixing SUMIFS argument order with SUMIF — they are different.",
          "Using VLOOKUP with a static column index that breaks when a column is inserted.",
        ],
        practice:
          "Build a small summary that shows total revenue per region and average order value per country.",
        challenge:
          "Add a Sparkline next to each region showing the monthly revenue trend.",
        nextSlug: "pivot-tables",
      },
      {
        slug: "pivot-tables",
        title: "Pivot tables from scratch",
        minutes: 20,
        summary: "Rows, columns, values, and the honest limits of pivot tables.",
        body: [
          {
            type: "p",
            text:
              "A pivot table is a way to summarize a table without writing a formula. You drag fields into four buckets — Rows, Columns, Values, Filters — and Excel does the grouping for you.",
          },
          {
            type: "h2",
            text: "A concrete example",
          },
          {
            type: "p",
            text:
              "Imagine a table of 5,000 orders with columns Date, Region, Product, Revenue. Drop Region into Rows, Product into Columns, and Revenue into Values. In two seconds you have a matrix of revenue by region and product.",
          },
          {
            type: "callout",
            variant: "example",
            title: "When not to use a pivot",
            text:
              "If the summary needs conditional logic more complex than sum, count, or average, drop the pivot and write SUMIFS. Pivots are a great first draft — not always the final answer.",
          },
        ],
        keyConcepts: ["Rows, Columns, Values, Filters", "Grouping dates", "Show values as"],
        commonMistakes: [
          "Forgetting to refresh the pivot after data changes.",
          "Using merged cells or blank rows in the source data.",
        ],
        practice:
          "Build a pivot that shows monthly revenue by region for the last 12 months.",
        challenge: "Add a slicer for Region and a timeline for Date.",
      },
    ],
    exercises: [
      {
        slug: "sumifs-drills",
        title: "SUMIFS drills",
        difficulty: "Beginner",
        minutes: 15,
        prompt: "Given a table of orders, compute revenue by region, by month, and by product line.",
        hint: "Start with one criterion, then add the second one.",
      },
      {
        slug: "xlookup-two-tables",
        title: "Joining two tables with XLOOKUP",
        difficulty: "Beginner",
        minutes: 20,
        prompt: "Enrich an Orders table with the customer country and segment from a Customers table.",
        hint: "You can use XLOOKUP once per column, or return an array with a single call.",
      },
      {
        slug: "pivot-monthly",
        title: "Monthly revenue pivot",
        difficulty: "Beginner",
        minutes: 15,
        prompt: "Build a pivot that shows revenue per month per region, then add a percentage of column total.",
      },
      {
        slug: "conditional-formatting",
        title: "Conditional formatting for exceptions",
        difficulty: "Intermediate",
        minutes: 20,
        prompt: "Highlight orders where discount is greater than 20 percent and revenue is below 500.",
      },
    ],
    projectSlugs: ["excel-sales-dashboard", "excel-budget-vs-actual"],
    resources: [
      { title: "Excel keyboard shortcuts", kind: "Cheat Sheet" },
      { title: "Sample sales dataset (CSV)", kind: "Dataset" },
      { title: "Formulas reference card", kind: "Cheat Sheet" },
    ],
  },
  {
    slug: "sql",
    title: "SQL for Analysts",
    subtitle: "Ask questions of data",
    description:
      "SQL is the language you will use every day. Start with SELECT and finish with window functions that answer real business questions.",
    hours: 22,
    level: "Beginner",
    color: "hsl(210 70% 40%)",
    icon: "Database",
    overview: [
      "Read a schema and know what to query before writing a single line.",
      "Write SELECT, WHERE, GROUP BY, and JOIN clauses that return the right answer.",
      "Use window functions for running totals, rankings, and period-over-period analysis.",
      "Think in sets, not loops. This is the shift that separates beginners from analysts.",
    ],
    lessons: [
      {
        slug: "select-and-where",
        title: "SELECT and WHERE",
        minutes: 15,
        summary: "The two clauses you will type more than any other, done properly.",
        body: [
          {
            type: "p",
            text:
              "Every SQL query answers a question about rows. SELECT decides which columns you see, and WHERE decides which rows are included. That's it — the rest of SQL is variations on this theme.",
          },
          {
            type: "code",
            lang: "sql",
            code: "SELECT customer_id, order_date, total_amount\nFROM orders\nWHERE order_date >= '2025-01-01'\n  AND total_amount > 100;",
            caption: "Orders placed this year over 100.",
          },
          {
            type: "callout",
            variant: "tip",
            title: "Filter early, select narrowly",
            text:
              "A query that returns three columns from 10,000 rows is easier on the database — and on your eyes — than SELECT * from a million-row table. Ask for what you need.",
          },
          {
            type: "h2",
            text: "Comparing text",
          },
          {
            type: "p",
            text:
              "Use = for exact matches and LIKE for patterns. LIKE 'A%' matches anything starting with A. LIKE '%data%' matches anything containing the word data. Both are case-sensitive in some databases and not in others — check yours.",
          },
        ],
        keyConcepts: ["SELECT columns", "WHERE with AND / OR", "LIKE for patterns", "IS NULL"],
        commonMistakes: [
          "Using WHERE column = NULL. Correct is WHERE column IS NULL.",
          "Trusting that AND binds tighter than OR without parentheses.",
        ],
        practice: "Return every order from customers in Germany placed in the last 90 days.",
        challenge: "Return orders where the total is above the average order total.",
        nextSlug: "group-by",
      },
      {
        slug: "group-by",
        title: "GROUP BY, thinking in buckets",
        minutes: 18,
        summary: "How to summarize rows without turning your query into a mess.",
        body: [
          {
            type: "p",
            text:
              "GROUP BY takes a table full of rows and collapses them into one row per group. Every column in your SELECT must either be part of the GROUP BY or wrapped in an aggregate like SUM, COUNT, AVG, MIN, or MAX.",
          },
          {
            type: "code",
            lang: "sql",
            code: "SELECT region,\n       COUNT(*)       AS order_count,\n       SUM(total_amount) AS revenue,\n       AVG(total_amount) AS avg_order\nFROM orders\nWHERE order_date >= '2025-01-01'\nGROUP BY region\nORDER BY revenue DESC;",
            caption: "Revenue by region, sorted from largest.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "HAVING vs WHERE",
            text:
              "WHERE filters rows before grouping. HAVING filters after. If you need to keep only regions with revenue over one million, use HAVING SUM(total_amount) > 1000000.",
          },
        ],
        keyConcepts: ["Aggregates", "GROUP BY multiple columns", "HAVING"],
        commonMistakes: [
          "Selecting a column that is neither grouped nor aggregated.",
          "Using WHERE with an aggregate — the parser will refuse.",
        ],
        practice: "Write a query showing total revenue per month for the last year.",
        challenge: "Add a filter that only keeps months where revenue was above 500,000.",
        nextSlug: "joins",
      },
      {
        slug: "joins",
        title: "JOINs without fear",
        minutes: 22,
        summary: "INNER, LEFT, and the three questions that pick the right one.",
        body: [
          {
            type: "p",
            text:
              "A JOIN combines rows from two tables based on a matching column. The two questions you should ask before writing a JOIN are: what am I joining on, and what happens to rows that do not match.",
          },
          {
            type: "code",
            lang: "sql",
            code: "SELECT o.order_id,\n       o.total_amount,\n       c.name AS customer,\n       c.country\nFROM orders o\nLEFT JOIN customers c\n  ON c.id = o.customer_id;",
            caption: "Every order, with customer details if we know them.",
          },
          {
            type: "h3",
            text: "INNER vs LEFT",
          },
          {
            type: "p",
            text:
              "INNER JOIN keeps only rows that match on both sides. LEFT JOIN keeps every row from the left table, and fills NULLs on the right when nothing matches. If you would explain your query in English with the word 'every', you probably want LEFT.",
          },
        ],
        keyConcepts: ["INNER JOIN", "LEFT JOIN", "Join keys", "Table aliases"],
        commonMistakes: [
          "Forgetting the ON clause and producing a cross join with millions of rows.",
          "Joining on a column that is not unique and getting inflated counts.",
        ],
        practice: "For each customer, return their total number of orders and their country.",
        challenge: "Return customers who have placed zero orders in the last year.",
        nextSlug: "window-functions",
      },
      {
        slug: "window-functions",
        title: "Window functions",
        minutes: 25,
        summary: "Running totals, rankings, and period comparisons without subqueries.",
        body: [
          {
            type: "p",
            text:
              "A window function performs a calculation across a set of rows related to the current one, without collapsing them. The keyword is OVER. Everything inside OVER describes the window: PARTITION BY splits the data into groups, ORDER BY defines the order inside each group.",
          },
          {
            type: "code",
            lang: "sql",
            code: "SELECT order_date,\n       customer_id,\n       total_amount,\n       SUM(total_amount) OVER (\n         PARTITION BY customer_id\n         ORDER BY order_date\n       ) AS running_total\nFROM orders;",
            caption: "Running total of spend per customer, in order.",
          },
          {
            type: "callout",
            variant: "info",
            title: "Ranking",
            text:
              "ROW_NUMBER, RANK, and DENSE_RANK all give positions, but they treat ties differently. Use ROW_NUMBER when you need a unique tiebreaker and RANK when you're comfortable skipping numbers.",
          },
        ],
        keyConcepts: ["OVER clause", "PARTITION BY", "ROW_NUMBER", "LAG and LEAD"],
        commonMistakes: [
          "Confusing GROUP BY (collapses rows) with a window function (keeps them).",
          "Forgetting ORDER BY inside OVER for anything that depends on order.",
        ],
        practice: "For each customer, rank their orders by amount from largest to smallest.",
        challenge:
          "Compute month-over-month revenue growth using LAG on a monthly revenue query.",
      },
    ],
    exercises: [
      {
        slug: "top-n-per-group",
        title: "Top 3 products per category",
        difficulty: "Intermediate",
        minutes: 20,
        prompt:
          "Return the three highest-revenue products per category. Use ROW_NUMBER inside a CTE.",
        hint: "PARTITION BY category, ORDER BY revenue DESC, then filter rn <= 3.",
      },
      {
        slug: "cohort-retention",
        title: "Simple cohort retention",
        difficulty: "Advanced",
        minutes: 45,
        prompt:
          "Compute the percentage of customers who came back in month 1 after their first order.",
      },
      {
        slug: "join-drills",
        title: "JOIN drills",
        difficulty: "Beginner",
        minutes: 25,
        prompt: "Practice INNER, LEFT, and RIGHT joins on a small orders and customers dataset.",
      },
      {
        slug: "filter-basics",
        title: "Filtering with WHERE",
        difficulty: "Beginner",
        minutes: 15,
        prompt: "Filter by dates, text patterns, and NULL values.",
      },
    ],
    projectSlugs: ["sql-retail-analysis", "sql-marketing-attribution"],
    resources: [
      { title: "SQL keywords cheat sheet", kind: "Cheat Sheet" },
      { title: "Sample retail database", kind: "Dataset" },
      { title: "Common SQL interview questions", kind: "Interview" },
    ],
  },
  {
    slug: "python",
    title: "Python for Data",
    subtitle: "Pandas and clean code",
    description:
      "Python opens the door to analysis at scale. Focus on Pandas, clean transformations, and readable notebooks.",
    hours: 26,
    level: "Intermediate",
    color: "hsl(45 80% 40%)",
    icon: "Code2",
    overview: [
      "Set up a small Python environment without fighting your machine.",
      "Read, clean, and reshape data with Pandas.",
      "Produce quick charts with Matplotlib and Seaborn.",
      "Write notebooks that a teammate can open and understand in five minutes.",
    ],
    lessons: [
      {
        slug: "pandas-basics",
        title: "Pandas basics",
        minutes: 20,
        summary: "DataFrames, Series, and the twenty methods you'll use most days.",
        body: [
          {
            type: "p",
            text:
              "A DataFrame is a table. It has rows, columns, and an index. Once you internalize that, most of Pandas is a matter of asking: how do I get a subset, how do I add a column, how do I group.",
          },
          {
            type: "code",
            lang: "python",
            code: "import pandas as pd\n\norders = pd.read_csv('orders.csv', parse_dates=['order_date'])\n\nrecent = orders[orders['order_date'] >= '2025-01-01']\nby_region = (\n    recent\n    .groupby('region', as_index=False)\n    .agg(revenue=('total_amount', 'sum'),\n         orders=('order_id', 'nunique'))\n    .sort_values('revenue', ascending=False)\n)",
            caption: "Read a CSV, filter recent rows, summarize by region.",
          },
          {
            type: "callout",
            variant: "tip",
            title: "Chain, don't nest",
            text:
              "Long chains of method calls read top-to-bottom like a recipe. Nested function calls do not. Prefer .pipe(), .assign(), and named aggregations.",
          },
        ],
        keyConcepts: ["DataFrame", "Series", "groupby", "agg", "assign"],
        commonMistakes: [
          "Modifying a slice with df[df.x > 0]['y'] = 1 — use .loc instead.",
          "Forgetting parse_dates and getting strings where you expected timestamps.",
        ],
        practice:
          "Load a CSV of 50k orders, compute monthly revenue, and print the top three months.",
        challenge:
          "Add a 3-month rolling average and compare it to raw monthly revenue in one plot.",
      },
      {
        slug: "cleaning-data",
        title: "Cleaning messy data",
        minutes: 22,
        summary: "Missing values, duplicates, and dates that look like dates but aren't.",
        body: [
          {
            type: "p",
            text:
              "Real data is messy. Before any analysis, spend fifteen minutes checking: what columns have NaNs, are there duplicate keys, and are text fields consistent. Most bugs downstream trace back to skipped cleaning.",
          },
          {
            type: "code",
            lang: "python",
            code: "df = (\n    raw\n    .dropna(subset=['customer_id'])\n    .drop_duplicates(subset=['order_id'])\n    .assign(country=lambda d: d['country'].str.strip().str.title())\n)",
            caption: "Drop rows missing a critical id, dedupe on order id, normalize country.",
          },
        ],
        keyConcepts: ["dropna", "fillna", "drop_duplicates", "str accessor"],
        commonMistakes: [
          "Using inplace=True — it hides what changed and makes chains impossible.",
          "Filling NaN with 0 when the true meaning is unknown.",
        ],
        practice: "Load a CSV where 5% of emails are duplicated with different capitalization. Deduplicate.",
        challenge:
          "Detect rows where the same customer id has more than one country and report them.",
      },
    ],
    exercises: [
      {
        slug: "groupby-drills",
        title: "GroupBy drills",
        difficulty: "Beginner",
        minutes: 25,
        prompt: "Compute revenue and order count per category, per country, and per month.",
      },
      {
        slug: "matplotlib-basics",
        title: "First charts with Matplotlib",
        difficulty: "Beginner",
        minutes: 20,
        prompt: "Plot monthly revenue as a line chart with clean axis labels and a title.",
      },
    ],
    projectSlugs: ["python-hospital-analysis"],
    resources: [
      { title: "Pandas cheat sheet", kind: "Cheat Sheet" },
      { title: "Sample orders dataset (CSV)", kind: "Dataset" },
    ],
  },
  {
    slug: "power-bi",
    title: "Power BI",
    subtitle: "Dashboards people actually read",
    description:
      "Power Query, data modeling, and DAX — with an eye on dashboards executives will use, not just admire.",
    hours: 18,
    level: "Intermediate",
    color: "hsl(35 90% 45%)",
    icon: "BarChart3",
    overview: [
      "Pull, clean, and combine sources in Power Query.",
      "Build a star schema and understand why relationships matter.",
      "Write DAX measures for KPIs, time intelligence, and ratios.",
      "Design dashboards where the answer is visible in three seconds.",
    ],
    lessons: [
      {
        slug: "power-query",
        title: "Power Query, the underrated hero",
        minutes: 18,
        summary: "Shape data before it hits your model.",
        body: [
          {
            type: "p",
            text:
              "Every good Power BI report starts with Power Query. It's the transformation layer where you rename columns, change types, split strings, and merge tables. Do the work here so your model stays clean.",
          },
          {
            type: "callout",
            variant: "tip",
            title: "Rename as you go",
            text: "Every step in the Applied Steps panel can be renamed. 'Filtered Rows' means nothing in a month — 'Kept only 2025 orders' does.",
          },
        ],
        keyConcepts: ["Applied Steps", "Merge", "Append", "Data types"],
        commonMistakes: [
          "Loading raw data straight into the model and doing everything with DAX later.",
        ],
        practice: "Load a CSV and rename all columns to snake_case using Power Query.",
        challenge: "Merge two CSV sources on customer id and keep only matching rows.",
      },
      {
        slug: "dax-basics",
        title: "DAX for measures",
        minutes: 22,
        summary: "CALCULATE, SUMX, and time intelligence.",
        body: [
          {
            type: "p",
            text:
              "DAX is a formula language for measures. The single most important function is CALCULATE — it evaluates an expression in a modified filter context. Once you understand filter context, DAX stops feeling like magic.",
          },
          {
            type: "code",
            lang: "dax",
            code: "Revenue YTD =\nCALCULATE(\n    SUM(Orders[TotalAmount]),\n    DATESYTD(Calendar[Date])\n)",
            caption: "Year-to-date revenue using a proper date table.",
          },
        ],
        keyConcepts: ["CALCULATE", "Filter context", "SUMX", "DATESYTD"],
        commonMistakes: [
          "Using implicit measures (drag a column into Values) instead of writing named measures.",
          "Skipping the date table.",
        ],
        practice: "Write a measure for revenue in the last 30 days.",
        challenge: "Add a year-over-year growth measure and format it as a percentage.",
      },
    ],
    exercises: [
      {
        slug: "star-schema",
        title: "Build a star schema",
        difficulty: "Intermediate",
        minutes: 30,
        prompt: "Given three CSVs (orders, customers, products), build a proper star schema.",
      },
    ],
    projectSlugs: ["powerbi-executive-dashboard"],
    resources: [
      { title: "DAX reference card", kind: "Cheat Sheet" },
      { title: "Sample retail dataset", kind: "Dataset" },
    ],
  },
  {
    slug: "statistics",
    title: "Statistics for Analysts",
    subtitle: "Enough math to be dangerous",
    description:
      "Descriptive statistics, distributions, correlation, and regression — the pieces you need to reason about data honestly.",
    hours: 16,
    level: "Intermediate",
    color: "hsl(280 55% 45%)",
    icon: "Sigma",
    overview: [
      "Read distributions and know when the mean is lying to you.",
      "Understand correlation, its limits, and why it isn't causation.",
      "Fit a simple linear regression and interpret the coefficients.",
      "Recognize the common statistical mistakes analysts make in reports.",
    ],
    lessons: [
      {
        slug: "mean-median-mode",
        title: "Mean, median, and when the mean lies",
        minutes: 12,
        summary: "The three centers of a distribution, and how skew changes which one to trust.",
        body: [
          {
            type: "p",
            text:
              "The mean is the arithmetic average. The median is the middle value when everything is sorted. In a symmetric distribution they roughly agree. In a skewed one — like household income — they can be far apart, and reporting the mean alone paints a misleading picture.",
          },
          {
            type: "callout",
            variant: "example",
            title: "A concrete case",
            text:
              "Ten employees earn 40k, one earns 1M. Mean salary is 127k. Median is 40k. Which number describes 'a typical employee' better?",
          },
        ],
        keyConcepts: ["Mean", "Median", "Mode", "Skewness"],
        commonMistakes: ["Reporting the mean for right-skewed data without noting the median."],
        practice: "For a salary column, report mean, median, and skew.",
        challenge: "Visualize the distribution with a histogram and mark the mean and median.",
      },
      {
        slug: "correlation",
        title: "Correlation without confusion",
        minutes: 15,
        summary: "Pearson r, what it measures, and what it doesn't.",
        body: [
          {
            type: "p",
            text:
              "Pearson correlation measures how well two variables move together linearly, on a scale from -1 to 1. A value near zero means no linear relationship — but there can still be a strong non-linear one.",
          },
          {
            type: "callout",
            variant: "warning",
            title: "Correlation is not causation",
            text:
              "Ice cream sales and drownings both rise in summer. They are correlated. Ice cream does not cause drownings — hot weather causes both.",
          },
        ],
        keyConcepts: ["Pearson r", "Scatter plot", "Confounders"],
        commonMistakes: ["Interpreting a correlation of 0.2 as 'somewhat causal'."],
        practice: "Compute the correlation between marketing spend and revenue by month.",
        challenge: "Plot a scatter and add a linear fit.",
      },
    ],
    exercises: [
      {
        slug: "regression-basics",
        title: "Simple linear regression",
        difficulty: "Intermediate",
        minutes: 25,
        prompt: "Fit y = a + bx on ad spend vs revenue and interpret b in plain English.",
      },
    ],
    projectSlugs: [],
    resources: [{ title: "Statistics quick reference", kind: "Cheat Sheet" }],
  },
  {
    slug: "git-github",
    title: "Git & GitHub",
    subtitle: "Version control for analysts",
    description:
      "You don't need to be a software engineer to use Git well. Learn the eight commands that matter and how to publish work on GitHub.",
    hours: 6,
    level: "Beginner",
    color: "hsl(15 75% 45%)",
    icon: "GitBranch",
    overview: [
      "Understand the mental model: working directory, staging area, commits.",
      "Use branches to try things without breaking your main work.",
      "Publish notebooks and dashboards on GitHub with a clear README.",
    ],
    lessons: [
      {
        slug: "git-fundamentals",
        title: "The eight commands you need",
        minutes: 15,
        summary: "clone, status, add, commit, push, pull, branch, checkout.",
        body: [
          {
            type: "p",
            text:
              "Git can feel intimidating because it has hundreds of subcommands. In daily analyst work you'll use eight of them. Learn those first and add the rest only when you hit a real problem.",
          },
          {
            type: "code",
            lang: "bash",
            code: "git clone https://github.com/you/analysis.git\ngit status\ngit add notebooks/eda.ipynb\ngit commit -m \"Add first pass EDA\"\ngit push",
            caption: "A typical day: clone, edit, stage, commit, push.",
          },
        ],
        keyConcepts: ["Repository", "Commit", "Branch", "Remote"],
        commonMistakes: ["Committing large CSVs. Use .gitignore for data files."],
        practice: "Create a repo, add a notebook, and push it to GitHub.",
        challenge: "Open a pull request from a branch called 'exploratory-analysis'.",
      },
    ],
    exercises: [],
    projectSlugs: [],
    resources: [{ title: "Git cheat sheet", kind: "Cheat Sheet" }],
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    subtitle: "Show, don't tell",
    description:
      "A small portfolio of three or four polished projects will beat a résumé full of course certificates. Learn what to include and how to present it.",
    hours: 8,
    level: "Intermediate",
    color: "hsl(190 60% 40%)",
    icon: "Layers",
    overview: [
      "Choose projects that showcase judgment, not just tool skills.",
      "Structure a case study with problem, approach, and findings.",
      "Publish on GitHub, a static site, or a Notion page — pick one and finish it.",
    ],
    lessons: [
      {
        slug: "portfolio-structure",
        title: "Case study structure",
        minutes: 12,
        summary: "The five parts every project write-up needs.",
        body: [
          {
            type: "p",
            text:
              "A hiring manager will spend three minutes on your project. Make those minutes count with a clear structure: problem, data, approach, findings, and what you'd do next.",
          },
        ],
        keyConcepts: ["Case study", "Storytelling", "Data lineage"],
        commonMistakes: ["Leading with the tool ('I used Pandas') instead of the question."],
        practice: "Rewrite the README of an existing project using the five-part structure.",
        challenge: "Add a one-sentence executive summary at the very top.",
      },
    ],
    exercises: [],
    projectSlugs: ["excel-sales-dashboard", "sql-retail-analysis"],
    resources: [{ title: "Portfolio examples", kind: "Link" }],
  },
  {
    slug: "career",
    title: "Career Preparation",
    subtitle: "From learning to earning",
    description:
      "Interview prep, résumé, and a realistic plan for landing your first analyst role.",
    hours: 6,
    level: "Advanced",
    color: "hsl(340 60% 45%)",
    icon: "Briefcase",
    overview: [
      "Structure a data analyst résumé that passes the six-second test.",
      "Prepare for SQL and case-study interviews with a repeatable framework.",
      "Negotiate your first offer without leaving money on the table.",
    ],
    lessons: [
      {
        slug: "resume-basics",
        title: "The one-page analyst résumé",
        minutes: 12,
        summary: "What to keep, what to cut, and how to phrase results.",
        body: [
          {
            type: "p",
            text:
              "A résumé is not a full history. It's a highlight reel. Every bullet should describe a result, not a responsibility. Numbers help — 'reduced monthly close time from 6 days to 2' beats 'improved monthly close'.",
          },
        ],
        keyConcepts: ["Impact bullets", "STAR", "Keyword matching"],
        commonMistakes: ["Listing every course you've ever taken."],
        practice: "Rewrite three bullets from an old role using verb-plus-number-plus-impact.",
        challenge: "Get one bullet to fit on one line without abbreviations.",
      },
    ],
    exercises: [
      {
        slug: "sql-mock-interview",
        title: "SQL mock interview",
        difficulty: "Advanced",
        minutes: 45,
        prompt: "Answer five progressively harder SQL questions in one sitting, timed.",
      },
    ],
    projectSlugs: [],
    resources: [{ title: "Common data analyst interview questions", kind: "Interview" }],
  },
];

export const getPath = (slug: string) => paths.find((p) => p.slug === slug);
