/**
 * Cheat sheets — one-page reference cards.
 */

export interface CheatRow {
  command: string;
  purpose: string;
  example?: string;
}

export interface CheatSection {
  title: string;
  rows: CheatRow[];
}

export interface Cheatsheet {
  slug: string;
  title: string;
  category: string;
  summary: string;
  sections: CheatSection[];
}

export const cheatsheets: Cheatsheet[] = [
  {
    slug: "sql-basics",
    title: "SQL — The Most Common Commands",
    category: "SQL",
    summary: "SELECT, WHERE, JOIN, GROUP BY, and window functions on one page.",
    sections: [
      {
        title: "Basic querying",
        rows: [
          { command: "SELECT * FROM t", purpose: "Get all columns", example: "SELECT * FROM customers" },
          { command: "WHERE", purpose: "Filter rows", example: "WHERE country = 'SO'" },
          { command: "ORDER BY x DESC", purpose: "Sort results", example: "ORDER BY total DESC" },
          { command: "LIMIT n", purpose: "Limit the number of results", example: "LIMIT 10" },
        ],
      },
      {
        title: "Aggregation",
        rows: [
          { command: "COUNT(*)", purpose: "Count rows" },
          { command: "SUM(x)", purpose: "Total" },
          { command: "AVG(x)", purpose: "Average" },
          { command: "GROUP BY x", purpose: "Split into groups" },
          { command: "HAVING", purpose: "Filter groups" },
        ],
      },
      {
        title: "JOIN",
        rows: [
          { command: "INNER JOIN", purpose: "Only rows matching on both sides" },
          { command: "LEFT JOIN", purpose: "All left rows, plus matches from the right" },
          { command: "RIGHT JOIN", purpose: "All right rows, plus matches from the left" },
          { command: "FULL JOIN", purpose: "All rows from both sides" },
        ],
      },
      {
        title: "Window functions",
        rows: [
          { command: "ROW_NUMBER() OVER (...)", purpose: "A unique row number" },
          { command: "RANK() OVER (ORDER BY x)", purpose: "Ranking" },
          { command: "LAG(x) OVER (...)", purpose: "Value from the previous row" },
          { command: "SUM(x) OVER (PARTITION BY g)", purpose: "Group total without collapsing rows" },
        ],
      },
    ],
  },
  {
    slug: "pandas",
    title: "Pandas — 25 Things You'll Use Every Day",
    category: "Python",
    summary: "Reading, filtering, grouping, and combining DataFrames.",
    sections: [
      {
        title: "Reading data",
        rows: [
          { command: "pd.read_csv('f.csv')", purpose: "Read a CSV file" },
          { command: "pd.read_excel('f.xlsx')", purpose: "Read an Excel file" },
          { command: "df.head(10)", purpose: "First 10 rows" },
          { command: "df.info()", purpose: "Column types and counts" },
        ],
      },
      {
        title: "Filtering",
        rows: [
          { command: "df[df['x'] > 10]", purpose: "Filter by condition" },
          { command: "df.loc[:, ['a','b']]", purpose: "Select columns by name" },
          { command: "df.query('x > 10')", purpose: "Filter using a text expression" },
          { command: "df.isna().sum()", purpose: "Count missing values" },
        ],
      },
      {
        title: "Grouping and aggregation",
        rows: [
          { command: "df.groupby('x').sum()", purpose: "Group and total" },
          { command: "df.groupby('x').agg({'y':'mean'})", purpose: "Different calc per group" },
          { command: "df.pivot_table(...)", purpose: "Like a pivot table in Excel" },
        ],
      },
      {
        title: "Combining data",
        rows: [
          { command: "pd.merge(a, b, on='id')", purpose: "Like a SQL JOIN" },
          { command: "pd.concat([a,b])", purpose: "Stack rows together" },
        ],
      },
    ],
  },
  {
    slug: "excel-formulas",
    title: "Excel — Essential Functions",
    category: "Excel",
    summary: "The formulas you'll use every day, on one card.",
    sections: [
      {
        title: "Lookup",
        rows: [
          { command: "XLOOKUP(v, arr, res, \"n/a\")", purpose: "Replacement for VLOOKUP" },
          { command: "INDEX(arr, MATCH(...))", purpose: "The older, flexible option" },
        ],
      },
      {
        title: "Aggregation",
        rows: [
          { command: "SUMIFS(sum, r1, c1)", purpose: "Total with a condition" },
          { command: "COUNTIFS(r1, c1)", purpose: "Count with a condition" },
          { command: "AVERAGEIFS(...)", purpose: "Average with a condition" },
        ],
      },
      {
        title: "Text",
        rows: [
          { command: "TEXTJOIN(\", \", TRUE, arr)", purpose: "Combine text" },
          { command: "LEFT / MID / RIGHT", purpose: "Cut out part of a text" },
          { command: "TRIM(x)", purpose: "Remove extra spaces" },
        ],
      },
      {
        title: "Dates",
        rows: [
          { command: "EOMONTH(d, 0)", purpose: "Last day of the month" },
          { command: "DATEDIF(a, b, \"M\")", purpose: "Months between two dates" },
        ],
      },
    ],
  },
  {
    slug: "dax",
    title: "DAX — Power BI Reference",
    category: "Power BI",
    summary: "CALCULATE, time intelligence, and iterators.",
    sections: [
      {
        title: "Aggregation",
        rows: [
          { command: "SUM(Sales[Amount])", purpose: "A simple total" },
          { command: "SUMX(Sales, Sales[Q]*Sales[P])", purpose: "Row-by-row calculation" },
          { command: "DISTINCTCOUNT(x)", purpose: "Count of unique values" },
        ],
      },
      {
        title: "CALCULATE + filters",
        rows: [
          { command: "CALCULATE(SUM(x), Region=\"AF\")", purpose: "Total with a changed filter" },
          { command: "ALL(Table)", purpose: "Remove all filters" },
          { command: "FILTER(Table, cond)", purpose: "A custom filter" },
        ],
      },
      {
        title: "Time intelligence",
        rows: [
          { command: "SAMEPERIODLASTYEAR(...)", purpose: "Same period last year" },
          { command: "DATEADD(Dates, -1, MONTH)", purpose: "Shift the date" },
          { command: "TOTALYTD(x, Dates)", purpose: "Year-to-date total" },
        ],
      },
    ],
  },
  {
    slug: "git",
    title: "Git — The Commands You'll Need Every Day",
    category: "Git",
    summary: "The 20 commands that trip up new analysts the most.",
    sections: [
      {
        title: "Getting started",
        rows: [
          { command: "git init", purpose: "Start a new repo" },
          { command: "git clone <url>", purpose: "Copy a remote repo" },
          { command: "git status", purpose: "See the state of your files" },
        ],
      },
      {
        title: "Commit",
        rows: [
          { command: "git add .", purpose: "Stage all changes" },
          { command: "git commit -m \"msg\"", purpose: "Save your changes" },
          { command: "git log --oneline", purpose: "A short history" },
        ],
      },
      {
        title: "Branch",
        rows: [
          { command: "git branch", purpose: "List branches" },
          { command: "git switch -c feat/x", purpose: "Create and switch to a new branch" },
          { command: "git merge feat/x", purpose: "Merge a branch" },
        ],
      },
      {
        title: "Remote",
        rows: [
          { command: "git push origin main", purpose: "Send changes to the remote" },
          { command: "git pull", purpose: "Get the latest changes" },
          { command: "git fetch --all", purpose: "Update remote info" },
        ],
      },
    ],
  },
  {
    slug: "numpy",
    title: "NumPy — Array Operations",
    category: "Python",
    summary: "The most common NumPy commands for numerical calculations.",
    sections: [
      {
        title: "Creating arrays",
        rows: [
          { command: "np.array([1,2,3])", purpose: "A new array" },
          { command: "np.zeros((3,3))", purpose: "A 3x3 array of zeros" },
          { command: "np.arange(0, 10, 2)", purpose: "A sequence" },
          { command: "np.linspace(0, 1, 100)", purpose: "100 evenly spaced values" },
        ],
      },
      {
        title: "Math",
        rows: [
          { command: "a.mean() / a.std()", purpose: "Average / standard deviation" },
          { command: "np.dot(a, b)", purpose: "Matrix multiplication" },
          { command: "a.reshape(2, 5)", purpose: "Change the shape" },
        ],
      },
    ],
  },
  {
    slug: "regex",
    title: "Regular Expressions — Reference",
    category: "General",
    summary: "The most common regex patterns for cleaning text.",
    sections: [
      {
        title: "Basic characters",
        rows: [
          { command: ".", purpose: "Any character" },
          { command: "\\d", purpose: "A digit (0–9)" },
          { command: "\\w", purpose: "A letter or digit" },
          { command: "\\s", purpose: "Whitespace (space, tab)" },
        ],
      },
      {
        title: "Anchors and groups",
        rows: [
          { command: "^", purpose: "Start of text" },
          { command: "$", purpose: "End of text" },
          { command: "(abc)", purpose: "A group" },
          { command: "a|b", purpose: "a or b" },
        ],
      },
      {
        title: "Counting",
        rows: [
          { command: "*", purpose: "0 or more" },
          { command: "+", purpose: "1 or more" },
          { command: "{n,m}", purpose: "Between n and m" },
        ],
      },
    ],
  },
  {
    slug: "markdown",
    title: "Markdown — Cheat Sheet",
    category: "General",
    summary: "For writing READMEs, notes, and docs.",
    sections: [
      {
        title: "Text",
        rows: [
          { command: "# Title", purpose: "H1" },
          { command: "## Section", purpose: "H2" },
          { command: "**bold**", purpose: "Bold" },
          { command: "*italic*", purpose: "Italic" },
          { command: "`code`", purpose: "Inline code" },
        ],
      },
      {
        title: "Formatting",
        rows: [
          { command: "- item", purpose: "A list" },
          { command: "1. item", purpose: "A numbered list" },
          { command: "[text](url)", purpose: "A link" },
          { command: "![alt](img.png)", purpose: "An image" },
          { command: "> text", purpose: "A quote" },
        ],
      },
    ],
  },
];

export function getCheatsheet(slug: string) {
  return cheatsheets.find((c) => c.slug === slug);
}
