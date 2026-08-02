/**
 * Interview questions — short answers in plain English.
 */

export interface InterviewQA {
  q: string;
  a: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

export interface InterviewTrack {
  slug: string;
  title: string;
  category: string;
  summary: string;
  questions: InterviewQA[];
}

export const interviewTracks: InterviewTrack[] = [
  {
    slug: "sql",
    title: "SQL Interview Questions",
    category: "SQL",
    summary: "The questions most often asked for Data Analyst jobs.",
    questions: [
      {
        level: "Beginner",
        q: "What is the difference between WHERE and HAVING?",
        a: "WHERE filters rows before GROUP BY. HAVING filters groups after aggregation.",
      },
      {
        level: "Beginner",
        q: "Name the types of JOIN.",
        a: "INNER (only matching rows), LEFT (all left rows), RIGHT (all right rows), FULL (both sides), and CROSS (combines everything).",
      },
      {
        level: "Intermediate",
        q: "How do you find the second-highest seller?",
        a: "Use ROW_NUMBER() OVER (ORDER BY revenue DESC) and then filter where row_number = 2. Or use LIMIT 1 OFFSET 1.",
      },
      {
        level: "Intermediate",
        q: "What is a CTE, and when do you need one?",
        a: "A CTE (WITH ...) is a named query that makes long queries easier to read. It replaces nested subqueries.",
      },
      {
        level: "Advanced",
        q: "What is the difference between RANK, DENSE_RANK, and ROW_NUMBER?",
        a: "ROW_NUMBER: a unique number for every row. RANK: equal values get the same rank, but the next rank skips numbers. DENSE_RANK: like RANK, but without skipping.",
      },
      {
        level: "Advanced",
        q: "How do you find months where sales beat the previous month?",
        a: "Use LAG(revenue) OVER (ORDER BY month), then filter where revenue is greater than the lag value.",
      },
    ],
  },
  {
    slug: "python",
    title: "Python Interview Questions",
    category: "Python",
    summary: "Pandas, NumPy, and Python basics for data analyst work.",
    questions: [
      {
        level: "Beginner",
        q: "What is the difference between a list and a tuple?",
        a: "A list is mutable (it can be changed); a tuple is immutable (it cannot be changed). Tuples are faster when nothing needs to change.",
      },
      {
        level: "Beginner",
        q: "How do you read a CSV file in Pandas?",
        a: "df = pd.read_csv('file.csv'). You can add parameters like sep=';', encoding='utf-8', or parse_dates=['date'].",
      },
      {
        level: "Intermediate",
        q: "What is the difference between loc and iloc?",
        a: ".loc[] works with labels (a name or index label). .iloc[] works with positions (0-based).",
      },
      {
        level: "Intermediate",
        q: "How do you handle missing values sensibly?",
        a: "First understand how many are missing (df.isna().sum()), then decide: numeric — mean/median, categorical — mode or 'Unknown', or drop them.",
      },
      {
        level: "Advanced",
        q: "How do you do a SQL-style JOIN in Pandas?",
        a: "pd.merge(a, b, on='id', how='inner'). how= can be 'inner', 'left', 'right', or 'outer'.",
      },
      {
        level: "Advanced",
        q: "How do you reduce the memory usage of a large DataFrame?",
        a: "Change dtypes (int64 → int32), use category type for repeated strings, read in chunks (chunksize=), or use Parquet instead of CSV.",
      },
    ],
  },
  {
    slug: "excel",
    title: "Excel Interview Questions",
    category: "Excel",
    summary: "Formulas, Pivot Tables, and Power Query.",
    questions: [
      {
        level: "Beginner",
        q: "What is the difference between VLOOKUP and XLOOKUP?",
        a: "XLOOKUP is simpler: it works in any direction, has a built-in not-found default, and doesn't need a 'column index'.",
      },
      {
        level: "Beginner",
        q: "How do you create a Pivot Table?",
        a: "Select your dataset → Insert → PivotTable. Drag columns into Rows, Columns, Values, Filters.",
      },
      {
        level: "Intermediate",
        q: "How do you make a formula case-insensitive?",
        a: "Use UPPER() or LOWER() on both sides: =IF(UPPER(A2)=UPPER(B2),\"match\",\"no\").",
      },
      {
        level: "Intermediate",
        q: "When do you use Power Query?",
        a: "When you need to clean data that arrives repeatedly — the steps are saved and can be run again automatically.",
      },
      {
        level: "Advanced",
        q: "How do you shrink very large Excel files?",
        a: "Remove unnecessary formatting, use Tables instead of ranges, remove external links, and try the binary format (.xlsb).",
      },
    ],
  },
  {
    slug: "powerbi",
    title: "Power BI Interview Questions",
    category: "Power BI",
    summary: "Modeling, DAX, and dashboards.",
    questions: [
      {
        level: "Beginner",
        q: "What is a star schema?",
        a: "A data model made of one fact table connected to several dimension tables. It's the standard shape for analytical models.",
      },
      {
        level: "Intermediate",
        q: "What is the difference between a Measure and a Calculated Column?",
        a: "A column is computed for every row and stored. A measure is computed at query time, respecting the current filter context.",
      },
      {
        level: "Intermediate",
        q: "What is CALCULATE?",
        a: "A DAX function that can change the filter context of a calculation. It's the most powerful function in DAX.",
      },
      {
        level: "Advanced",
        q: "How do you improve Power BI performance?",
        a: "Reduce fact table columns, use a star schema, turn off auto date/time, build Measures instead of Calculated Columns, and aggregate data before loading.",
      },
    ],
  },
  {
    slug: "statistics",
    title: "Statistics Interview Questions",
    category: "Statistics",
    summary: "Central tendency, distributions, and hypothesis testing.",
    questions: [
      {
        level: "Beginner",
        q: "What is the difference between mean, median, and mode?",
        a: "Mean: the average. Median: the middle value. Mode: the most common value. The median holds up better against outliers.",
      },
      {
        level: "Intermediate",
        q: "What is a p-value?",
        a: "The probability of seeing a result this extreme (or more extreme) if the null hypothesis were true. p < 0.05 is usually called 'significant'.",
      },
      {
        level: "Intermediate",
        q: "What is the Central Limit Theorem?",
        a: "When you take many samples, the distribution of their averages gets close to a normal distribution — even if the original data isn't normal.",
      },
      {
        level: "Advanced",
        q: "What is the difference between Type I and Type II error?",
        a: "Type I: a false positive — you claim something exists when it doesn't. Type II: a false negative — you miss something that does exist.",
      },
    ],
  },
  {
    slug: "machine-learning",
    title: "Machine Learning Interview Questions",
    category: "Machine Learning",
    summary: "Supervised, unsupervised, and evaluation.",
    questions: [
      {
        level: "Beginner",
        q: "What is the difference between supervised and unsupervised learning?",
        a: "Supervised learning uses labeled data (input plus output). Unsupervised learning looks for patterns in data without labels.",
      },
      {
        level: "Intermediate",
        q: "What is overfitting?",
        a: "When a model memorizes the training data too closely and performs poorly on new data. A sign: high training accuracy, low test accuracy.",
      },
      {
        level: "Intermediate",
        q: "Name three classification metrics.",
        a: "Accuracy, Precision, Recall, F1, ROC-AUC. Pick based on how much False Positives and False Negatives matter.",
      },
      {
        level: "Advanced",
        q: "When do you use Random Forest instead of Logistic Regression?",
        a: "Use Random Forest when the relationship isn't linear, there are many features, and interpretability isn't critical. Use Logistic Regression when you want a simple, explainable model.",
      },
      {
        level: "Advanced",
        q: "What is cross-validation?",
        a: "A way to evaluate a model by splitting the data into k folds, training on all but one fold, and repeating. It gives a more stable estimate of performance.",
      },
    ],
  },
];

export function getInterviewTrack(slug: string) {
  return interviewTracks.find((t) => t.slug === slug);
}
