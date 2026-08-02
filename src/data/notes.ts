/**
 * Short notes for LearnData.
 * Each one is a 3–7 minute read, written in plain English.
 */

export type NoteCategory =
  | "SQL"
  | "Python"
  | "Excel"
  | "Power BI"
  | "Statistics"
  | "Machine Learning"
  | "General";

export interface Note {
  slug: string;
  category: NoteCategory;
  title: string;
  summary: string;
  minutes: number;
  definition: string;
  example: { title: string; body: string };
  importantNotes: string[];
  commonMistakes: string[];
  practice: string;
  related: string[];
  diagram?: "join" | "pipeline" | "ml-flow" | "confusion-matrix";
  updated: string;
}

export const notes: Note[] = [
  {
    slug: "sql-join",
    category: "SQL",
    title: "SQL JOIN — how to combine two tables",
    summary: "A JOIN combines rows from two tables using a shared column.",
    minutes: 5,
    definition:
      "A JOIN is a SQL operation that combines rows from two or more tables using a matching condition (a join condition). There are INNER, LEFT, RIGHT, and FULL JOINs — each one decides what happens to rows that have no match.",
    example: {
      title: "Example: customers and their orders",
      body:
        "If you want to show a customer's name and their order total: SELECT c.name, o.total FROM customers c INNER JOIN orders o ON o.customer_id = c.id;",
    },
    importantNotes: [
      "INNER JOIN only returns rows that exist on both sides.",
      "LEFT JOIN keeps every row from the left table, even if there is no match on the right.",
      "Always state the ON column — otherwise you get an unwanted CROSS JOIN.",
    ],
    commonMistakes: [
      "Forgetting the ON clause, which produces far too many rows.",
      "Using SELECT * when two tables share column names — specify where each column comes from.",
    ],
    practice:
      "Write a query that returns every customer who has never placed an order. Hint: LEFT JOIN + WHERE ... IS NULL.",
    related: ["sql-group-by", "sql-window-functions"],
    diagram: "join",
    updated: "2026-07-20",
  },
  {
    slug: "sql-group-by",
    category: "SQL",
    title: "GROUP BY — how to summarize data",
    summary: "GROUP BY splits rows into groups, then an aggregate function runs on each group.",
    minutes: 4,
    definition:
      "GROUP BY combines rows that share the same value in a column, so you can calculate totals (SUM, COUNT, AVG, MIN, MAX) for each group.",
    example: {
      title: "Total revenue per group",
      body:
        "SELECT region, SUM(total) AS revenue FROM orders GROUP BY region ORDER BY revenue DESC;",
    },
    importantNotes: [
      "Every column in SELECT must either be in GROUP BY or wrapped in an aggregate function.",
      "WHERE filters rows before GROUP BY. HAVING filters groups after.",
    ],
    commonMistakes: [
      "Using WHERE SUM(total) > 100 — that's wrong. Use HAVING instead.",
      "Forgetting ORDER BY when you want the highest values first.",
    ],
    practice:
      "Find the top 5 best-selling products in November 2024, grouped by category.",
    related: ["sql-join", "sql-window-functions"],
    updated: "2026-07-18",
  },
  {
    slug: "sql-window-functions",
    category: "SQL",
    title: "Window functions — calculating within a group without collapsing it",
    summary: "Window functions calculate a group value, but they don't merge the rows together.",
    minutes: 6,
    definition:
      "A window function calculates a value across a set of related rows (a window), using OVER(). Unlike GROUP BY, the rows are not merged — every row still appears.",
    example: {
      title: "Sales ranking",
      body:
        "SELECT product, revenue, RANK() OVER (ORDER BY revenue DESC) AS rank FROM sales;",
    },
    importantNotes: [
      "PARTITION BY splits the data into windows — like GROUP BY, but without merging rows.",
      "Use ROW_NUMBER(), RANK(), or DENSE_RANK() when you want a ranking.",
      "LAG() and LEAD() give you the value from the previous or next row.",
    ],
    commonMistakes: [
      "Putting PARTITION BY and ORDER BY in the wrong place inside OVER().",
      "Using RANK() when you want numbers without gaps — use ROW_NUMBER() instead.",
    ],
    practice:
      "Find the top 3 best-selling products for each month, using ROW_NUMBER().",
    related: ["sql-group-by", "sql-cte"],
    updated: "2026-07-15",
  },
  {
    slug: "sql-cte",
    category: "SQL",
    title: "CTE — Common Table Expressions",
    summary: "A CTE lets you define a temporary named query and use it inside a bigger query.",
    minutes: 3,
    definition:
      "A CTE (Common Table Expression) is a named query written with WITH. It makes long queries easier to read, especially when there are several steps.",
    example: {
      title: "Splitting the work into steps",
      body:
        "WITH monthly AS (SELECT month, SUM(total) AS rev FROM orders GROUP BY month) SELECT * FROM monthly WHERE rev > 10000;",
    },
    importantNotes: [
      "A CTE only exists within a single query. It is not stored as a table.",
      "Use several CTEs to break a hard task into smaller pieces.",
      "A recursive CTE can handle tree-shaped (hierarchical) data.",
    ],
    commonMistakes: [
      "Using nested subqueries instead of a CTE — a CTE is easier to read.",
      "Forgetting that a CTE is not cached — it is recalculated every time.",
    ],
    practice:
      "Write a two-step CTE: group sales by month, then find the months where sales were above average.",
    related: ["sql-group-by", "sql-window-functions"],
    updated: "2026-07-14",
  },
  {
    slug: "python-pandas-dataframe",
    category: "Python",
    title: "Pandas DataFrame — the basics",
    summary: "A DataFrame is a two-dimensional table in Pandas, like Excel but in Python.",
    minutes: 5,
    definition:
      "A DataFrame is a two-dimensional data structure with rows and named columns. It's the most common tool for data analysis work in Python.",
    example: {
      title: "Reading and filtering",
      body:
        "import pandas as pd\ndf = pd.read_csv('orders.csv')\nhigh = df[df['total'] > 100]\nprint(high.head())",
    },
    importantNotes: [
      "df.head() and df.info() are the first steps of any EDA.",
      "Use .loc[] when you want labels, and .iloc[] when you want positions.",
      "Be careful with chained indexing (df[a][b]) — use .loc instead.",
    ],
    commonMistakes: [
      "Forgetting about dtypes — strings and numbers behave differently.",
      "Changing a DataFrame without using .copy() first — this causes a SettingWithCopyWarning.",
    ],
    practice:
      "Download a sales dataset. Calculate the average sales per month using groupby().",
    related: ["python-cleaning", "python-eda"],
    updated: "2026-07-19",
  },
  {
    slug: "python-cleaning",
    category: "Python",
    title: "Cleaning data with Pandas — tips that save time",
    summary: "80% of an analyst's job is cleaning. These are the most important steps.",
    minutes: 6,
    definition:
      "Data cleaning is one of the most time-consuming tasks in analysis. It includes fixing data types, removing duplicate rows, filling in missing values, and combining data from different sources.",
    example: {
      title: "Fixing and filling data",
      body:
        "df['date'] = pd.to_datetime(df['date'])\ndf = df.drop_duplicates()\ndf['total'] = df['total'].fillna(0)",
    },
    importantNotes: [
      "Never fill missing values with 0 without understanding why they are missing.",
      "Use df.duplicated().sum() before drop_duplicates() to see how many duplicates there are.",
      "Keeping the original (raw) data is always safer than changing it directly.",
    ],
    commonMistakes: [
      "Using fillna(0) on every numeric column — this changes the average.",
      "Dropping rows with missing values without checking what you're losing.",
    ],
    practice:
      "Download a customer dataset. Find the columns with more than 20% missing values, then decide: drop, fill, or leave them.",
    related: ["python-pandas-dataframe", "python-eda"],
    updated: "2026-07-16",
  },
  {
    slug: "python-eda",
    category: "Python",
    title: "EDA — Exploratory Data Analysis",
    summary: "Exploring data before building any model — it shows you what's really there.",
    minutes: 5,
    definition:
      "EDA is the process of exploring data to understand its structure and find errors and patterns, using statistics and visualizations.",
    example: {
      title: "Getting started",
      body:
        "df.describe()\ndf.corr(numeric_only=True)\ndf['revenue'].hist(bins=30)",
    },
    importantNotes: [
      "Start with summary statistics: describe(), value_counts().",
      "Always plot data before running complex calculations — your eyes catch errors that numbers hide.",
      "Try to answer one question at a time.",
    ],
    commonMistakes: [
      "Jumping into modeling before doing EDA — you'll misunderstand the data.",
      "Relying only on correlation — a scatter plot shows the real relationship between two variables.",
    ],
    practice: "Do a short EDA on a sales dataset: distribution, missing values, outliers, and correlation.",
    related: ["python-cleaning", "stats-correlation"],
    updated: "2026-07-13",
  },
  {
    slug: "excel-xlookup",
    category: "Excel",
    title: "XLOOKUP — the replacement for VLOOKUP",
    summary: "XLOOKUP is the modern lookup function — it's simpler than VLOOKUP and much more powerful.",
    minutes: 4,
    definition:
      "XLOOKUP searches for a value in one column and returns a value from another column, without depending on column order. It replaces VLOOKUP, HLOOKUP, and INDEX/MATCH combined.",
    example: {
      title: "Looking up a product's price",
      body: "=XLOOKUP(A2, products[id], products[price], \"Not found\")",
    },
    importantNotes: [
      "The 4th argument gives a value to return when nothing is found.",
      "It works in any direction — left, right, or up.",
      "It works with dynamic arrays and is very fast.",
    ],
    commonMistakes: [
      "Forgetting the 'not found' argument — you'll get a #N/A error.",
      "Using approximate match without fully understanding it — use exact match instead.",
    ],
    practice: "Use XLOOKUP to add the product name to an orders table.",
    related: ["excel-pivot", "excel-shortcuts"],
    updated: "2026-07-12",
  },
  {
    slug: "excel-pivot",
    category: "Excel",
    title: "Pivot Table — summarizing data quickly",
    summary: "A Pivot Table is Excel's most useful tool for summarizing data.",
    minutes: 4,
    definition:
      "A Pivot Table lets you quickly summarize a large amount of data by dragging columns into the Rows, Columns, Values, and Filters areas.",
    example: {
      title: "Sales by region and product",
      body:
        "Add 'Region' to Rows, 'Product' to Columns, and 'Revenue' to Values (SUM). You'll get a table that's easy to read at a glance.",
    },
    importantNotes: [
      "Convert your data range to a Table (Ctrl+T) before creating a Pivot Table — refreshing will be easier.",
      "Use Slicers when you want a visual filter.",
      "Value Field Settings can change SUM to COUNT, AVERAGE, and so on.",
    ],
    commonMistakes: [
      "Using merged cells in the source data — this breaks the Pivot Table.",
      "Forgetting to refresh when new data arrives.",
    ],
    practice: "Find the top 5 best-selling products of the year using a Pivot Table.",
    related: ["excel-xlookup", "excel-shortcuts"],
    updated: "2026-07-10",
  },
  {
    slug: "powerbi-dax-basics",
    category: "Power BI",
    title: "DAX basics — measures vs calculated columns",
    summary: "DAX is Power BI's calculation language. Understanding measures vs columns is essential.",
    minutes: 5,
    definition:
      "DAX (Data Analysis Expressions) is the formula language used for calculations in Power BI. There are two important types: a Calculated Column (computed once and stored for every row) and a Measure (computed at the moment of aggregation).",
    example: {
      title: "Measure — total revenue",
      body:
        "Total Revenue = SUMX(Sales, Sales[Quantity] * Sales[Price])",
    },
    importantNotes: [
      "Use a Measure when you want a dynamic calculation (KPIs, dashboards).",
      "Use a Column when you want a stored value (categories, flags).",
      "CALCULATE is the most powerful function in DAX — it changes the filter context.",
    ],
    commonMistakes: [
      "Creating many calculated columns instead of measures — this hurts performance.",
      "Forgetting that measures depend on filter context.",
    ],
    practice: "Write a measure that calculates this month's sales, and another for last month's sales.",
    related: ["powerbi-star-schema", "powerbi-time-intelligence"],
    updated: "2026-07-09",
  },
  {
    slug: "stats-correlation",
    category: "Statistics",
    title: "Correlation vs causation",
    summary: "Correlation doesn't say that x caused y — it only says they move together.",
    minutes: 4,
    definition:
      "Correlation is a measure between -1 and 1 that shows how two variables move together. Causation means one thing actually caused the other — which is much harder to prove.",
    example: {
      title: "A classic example",
      body:
        "Ice cream sales and drowning deaths are correlated — but neither causes the other. Summer heat causes both.",
    },
    importantNotes: [
      "A correlation of r = 0.8 does not mean 80% causation.",
      "Always look for a third variable (a confounding variable).",
      "Pearson measures a straight-line relationship; Spearman measures ranks.",
    ],
    commonMistakes: [
      "Claiming causation without running an experiment.",
      "Using correlation on a small, unrepresentative dataset — it can be misleading.",
    ],
    practice: "Find two correlated variables in your dataset, then think about whether causation is likely.",
    related: ["stats-regression", "python-eda"],
    updated: "2026-07-08",
  },
  {
    slug: "ml-train-test-split",
    category: "Machine Learning",
    title: "Train / test split — why we separate the data",
    summary: "A model learns from data — but it must be tested on data it has never seen.",
    minutes: 5,
    definition:
      "A train/test split divides the data into two parts: the part used to train the model, and the part used to test how it performs on new data. A common split is 80/20 or 70/30.",
    example: {
      title: "scikit-learn",
      body:
        "from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)",
    },
    importantNotes: [
      "Never use the test set during training — you'll get a misleading evaluation.",
      "For time-series data, don't use a random split — split by earlier time and later time instead.",
      "Cross-validation is better than a single split when the dataset is small.",
    ],
    commonMistakes: [
      "Data leakage — letting the model see test data during training.",
      "Forgetting stratify= when the classes are not balanced.",
    ],
    practice:
      "Take a classification dataset, split it 80/20, then train a simple Logistic Regression model.",
    related: ["ml-overfitting", "ml-confusion-matrix"],
    diagram: "ml-flow",
    updated: "2026-07-07",
  },
  {
    slug: "ml-overfitting",
    category: "Machine Learning",
    title: "Overfitting — when a model memorizes too much",
    summary: "An overfit model does well on training data but fails on new data.",
    minutes: 4,
    definition:
      "Overfitting happens when a model learns the noise and errors in the training data instead of learning general patterns. The sign of it: high train accuracy, low test accuracy.",
    example: {
      title: "The sign",
      body:
        "Train accuracy = 99%, Test accuracy = 65%. The model has 'memorized' the training data.",
    },
    importantNotes: [
      "Regularization (L1, L2) reduces the model's complexity.",
      "Cross-validation shows whether a model is overfitting.",
      "More data is the best cure for overfitting.",
    ],
    commonMistakes: [
      "Adding too many features to a small dataset.",
      "Using a Decision Tree with no depth limit.",
    ],
    practice:
      "Train a Decision Tree with max_depth=None, then one with max_depth=5. Compare train and test accuracy.",
    related: ["ml-train-test-split", "ml-confusion-matrix"],
    updated: "2026-07-06",
  },
  {
    slug: "ml-confusion-matrix",
    category: "Machine Learning",
    title: "Confusion matrix — reading classification results",
    summary: "A confusion matrix shows the errors a model made — it's an essential thing to read.",
    minutes: 5,
    definition:
      "A confusion matrix is a 2x2 (or larger) table that shows the correct and incorrect predictions of a classification model: True Positive, True Negative, False Positive, False Negative.",
    example: {
      title: "Fraud detection",
      body:
        "TP: Fraud correctly caught. FN: Fraud missed (dangerous!). FP: A real transaction wrongly flagged as fraud (annoying for customers).",
    },
    importantNotes: [
      "Precision = TP / (TP + FP) — of what you flagged, how much was correct.",
      "Recall = TP / (TP + FN) — of what actually exists, how much you caught.",
      "F1 is the harmonic mean of Precision and Recall — if one is low, it drags the score down.",
    ],
    commonMistakes: [
      "Relying only on accuracy when the classes are imbalanced.",
      "Forgetting the different costs of FN and FP for your specific problem.",
    ],
    practice:
      "Build a confusion matrix for a fraud detection classifier — decide whether precision or recall matters more.",
    related: ["ml-train-test-split", "ml-overfitting"],
    diagram: "confusion-matrix",
    updated: "2026-07-05",
  },
];

export const noteCategories: NoteCategory[] = [
  "SQL",
  "Python",
  "Excel",
  "Power BI",
  "Statistics",
  "Machine Learning",
];

export function notesByCategory(cat: NoteCategory) {
  return notes.filter((n) => n.category === cat);
}

export function getNote(slug: string) {
  return notes.find((n) => n.slug === slug);
}
