import type { Term } from "./types";

/**
 * Glossary — plain-English explanations of technical terms.
 */
export const glossary: Term[] = [
  { term: "Dataset", category: "General", definition: "A collection of structured data, usually rows and columns. Every project starts here." },
  { term: "Primary Key", category: "SQL", definition: "A column (or group of columns) that uniquely identifies each row in a table. Only one per table.", example: "customer_id in the customers table." },
  { term: "Foreign Key", category: "SQL", definition: "A column that points to the primary key of another table. This is how relational tables connect.", example: "customer_id in orders, pointing to customers." },
  { term: "JOIN", category: "SQL", definition: "A SQL operation that combines rows from two tables using a shared column.", example: "orders JOIN customers ON customers.id = orders.customer_id." },
  { term: "CTE", category: "SQL", definition: "Common Table Expression — a named query written with WITH, used to make long queries easier to read." },
  { term: "Window Function", category: "SQL", definition: "A function that calculates a value across a group of rows without collapsing them, using OVER()." },
  { term: "Normalization", category: "SQL", definition: "The process of splitting data into related tables to avoid repeating information. Analysts often work with denormalized views instead." },
  { term: "Measure", category: "Power BI", definition: "A DAX formula that calculates a value at query time, respecting the current filter context." },
  { term: "Dimension", category: "Power BI", definition: "An attribute used to slice or group data, such as Region or Product Category." },
  { term: "Star Schema", category: "Power BI", definition: "A data model made of one fact table and several dimension tables — the standard shape for analytical models." },
  { term: "Cardinality", category: "Power BI", definition: "The type of relationship between two tables (one-to-one, one-to-many, many-to-many)." },
  { term: "Correlation", category: "Statistics", definition: "A number between -1 and 1 that measures how closely two variables move together. It does not mean causation." },
  { term: "Regression", category: "Statistics", definition: "A method for modeling the relationship between one dependent variable and one or more independent variables." },
  { term: "Outlier", category: "Statistics", definition: "A value far from the rest of the data. Investigate before removing it — sometimes the outlier is the real story." },
  { term: "Skewness", category: "Statistics", definition: "The imbalance between the two sides of a distribution. Right skew: a long tail on the right side — like income." },
  { term: "Median", category: "Statistics", definition: "The middle value when data is sorted. Better than the mean when outliers are present." },
  { term: "Hypothesis Testing", category: "Statistics", definition: "A method for testing whether data supports or rejects a null hypothesis, using a p-value." },
  { term: "Dashboard", category: "General", definition: "A single view showing the most important numbers for a specific audience. Good ones fit on one screen." },
  { term: "KPI", category: "General", definition: "Key Performance Indicator — a number tracked toward a specific goal, like monthly sales or conversion rate." },
  { term: "ETL", category: "General", definition: "Extract, Transform, Load — the process of pulling data from a source, cleaning it, and loading it into a form ready for analysis." },
  { term: "Pivot Table", category: "Excel", definition: "A tool that quickly summarizes a table by dragging columns into Rows, Columns, and Values." },
  { term: "XLOOKUP", category: "Excel", definition: "A modern lookup function. It has replaced VLOOKUP in most cases." },
  { term: "Power Query", category: "Excel", definition: "A tool in Excel and Power BI for writing repeatable data-cleaning steps." },
  { term: "DataFrame", category: "Python", definition: "A two-dimensional data structure in Pandas. Think of it like Excel, but in Python." },
  { term: "NumPy", category: "Python", definition: "A core library for numbers in Python — n-dimensional arrays that are very fast." },
  { term: "EDA", category: "Python", definition: "Exploratory Data Analysis — exploring data before modeling: structure, missing values, distributions." },
  { term: "Overfitting", category: "General", definition: "When a model memorizes the training data too closely and performs poorly on new data." },
  { term: "Feature Engineering", category: "General", definition: "Creating new columns from existing data to improve model performance." },
  { term: "Confusion Matrix", category: "General", definition: "A table showing a classification model's correct and incorrect predictions: TP, TN, FP, FN." },
  { term: "Cross Validation", category: "General", definition: "A method for evaluating a model by splitting the data into several folds and testing repeatedly." },
  { term: "Data Pipeline", category: "General", definition: "An automated series of steps that pulls data from a source, cleans it, and delivers it where it's used." },
  { term: "Notebook", category: "Python", definition: "A file (like Jupyter) that combines code, output, and text — the most common tool for EDA." },
];
