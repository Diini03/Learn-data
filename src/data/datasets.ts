/**
 * Dataset library — practice data grouped by industry.
 * Every entry is written in simple English so a beginner knows
 * what the data holds and what to do with it.
 */

export type Industry =
  | "Sales"
  | "Healthcare"
  | "Finance"
  | "Marketing"
  | "Education"
  | "Sports"
  | "Agriculture"
  | "Technology"
  | "Government";

export interface DatasetColumn {
  name: string;
  type: "text" | "number" | "date" | "boolean";
  meaning: string;
}

export interface Dataset {
  slug: string;
  title: string;
  industry: Industry;
  rows: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  columns: DatasetColumn[];
  analysis: string[];
  charts: string[];
  ideas: string[];
  source?: { label: string; href: string };
}

export const datasets: Dataset[] = [
  {
    slug: "retail-orders",
    title: "Retail Orders",
    industry: "Sales",
    rows: "5,000 rows · 12 months",
    difficulty: "Beginner",
    description:
      "One row for every order placed in a small shop chain. It is the best first dataset because every column is easy to understand: who bought, what they bought, and how much they paid.",
    columns: [
      { name: "order_id", type: "text", meaning: "A unique code for each order." },
      { name: "order_date", type: "date", meaning: "The day the order was placed." },
      { name: "customer_id", type: "text", meaning: "Links the order to one customer." },
      { name: "region", type: "text", meaning: "The area the customer lives in." },
      { name: "product", type: "text", meaning: "The item that was sold." },
      { name: "quantity", type: "number", meaning: "How many items were bought." },
      { name: "unit_price", type: "number", meaning: "The price of one item." },
      { name: "discount", type: "number", meaning: "The discount given, from 0 to 1." },
    ],
    analysis: [
      "Total revenue per month, so you can see if sales grow or fall.",
      "The ten products that bring the most money.",
      "Revenue per region, to find the strongest market.",
      "How much discounts cost the business each month.",
    ],
    charts: ["Line chart for monthly revenue", "Bar chart for top products", "Map or bar chart per region"],
    ideas: [
      "Build a one-page sales dashboard a manager can read in a minute.",
      "Find the customers who bought once and never came back.",
      "Test if discounts really increase the number of orders.",
    ],
  },
  {
    slug: "ecommerce-sessions",
    title: "E-commerce Web Sessions",
    industry: "Sales",
    rows: "120,000 rows · 6 months",
    difficulty: "Intermediate",
    description:
      "Every visit to an online shop, with the channel that brought the visitor and whether they bought something. Good for funnel work and for learning window functions.",
    columns: [
      { name: "session_id", type: "text", meaning: "One visit to the website." },
      { name: "user_id", type: "text", meaning: "The person, across many visits." },
      { name: "started_at", type: "date", meaning: "When the visit started." },
      { name: "channel", type: "text", meaning: "Where the visitor came from: search, ads, email, direct." },
      { name: "device", type: "text", meaning: "Mobile, desktop or tablet." },
      { name: "pages_viewed", type: "number", meaning: "How many pages were opened." },
      { name: "converted", type: "boolean", meaning: "True if the visit ended in a purchase." },
      { name: "revenue", type: "number", meaning: "Money from that visit, 0 if nothing was bought." },
    ],
    analysis: [
      "Conversion rate per channel: orders divided by visits.",
      "First-touch and last-touch attribution for revenue.",
      "How mobile visitors behave compared to desktop visitors.",
    ],
    charts: ["Funnel chart", "Stacked bar per channel", "Line chart of weekly conversion rate"],
    ideas: [
      "Decide which channel deserves more budget next quarter.",
      "Find the day of week with the best conversion rate.",
    ],
  },
  {
    slug: "hospital-admissions",
    title: "Hospital Admissions",
    industry: "Healthcare",
    rows: "10,000 rows · 2 years",
    difficulty: "Intermediate",
    description:
      "Synthetic patient admissions for a regional hospital. No real people are in this data. It is useful for learning date maths, grouping, and careful reporting on sensitive topics.",
    columns: [
      { name: "admission_id", type: "text", meaning: "One hospital stay." },
      { name: "patient_id", type: "text", meaning: "The patient, across many stays." },
      { name: "admitted_on", type: "date", meaning: "The day the patient came in." },
      { name: "discharged_on", type: "date", meaning: "The day the patient went home." },
      { name: "department", type: "text", meaning: "The unit that treated the patient." },
      { name: "age", type: "number", meaning: "Patient age in years." },
      { name: "admission_type", type: "text", meaning: "Emergency, planned or transfer." },
      { name: "cost", type: "number", meaning: "Total cost of the stay." },
    ],
    analysis: [
      "Average length of stay per department.",
      "Readmission within 30 days, per department and age band.",
      "Cost per day, and which departments are getting more expensive.",
    ],
    charts: ["Box plot of length of stay", "Heatmap by month and department", "Bar chart of readmission rate"],
    ideas: [
      "Find the three biggest drivers of long stays.",
      "Build a monthly report the hospital board can read in five minutes.",
    ],
  },
  {
    slug: "bank-transactions",
    title: "Bank Transactions",
    industry: "Finance",
    rows: "250,000 rows · 18 months",
    difficulty: "Advanced",
    description:
      "Card and transfer activity for 3,000 accounts. Good for practising fraud detection, cohort analysis, and working with data that is too big for Excel.",
    columns: [
      { name: "txn_id", type: "text", meaning: "A unique transaction code." },
      { name: "account_id", type: "text", meaning: "The account that made the payment." },
      { name: "txn_at", type: "date", meaning: "Date and time of the transaction." },
      { name: "amount", type: "number", meaning: "Money moved. Negative means money leaving." },
      { name: "category", type: "text", meaning: "Food, transport, rent, salary, and so on." },
      { name: "channel", type: "text", meaning: "Card, mobile app, ATM or branch." },
      { name: "is_flagged", type: "boolean", meaning: "True if the bank marked it as suspicious." },
    ],
    analysis: [
      "Monthly spend per category, per customer group.",
      "Rules that catch unusual payments: amount far above a customer's normal level.",
      "How balances change after a salary payment lands.",
    ],
    charts: ["Time series with anomaly markers", "Treemap of spend by category", "Histogram of amounts"],
    ideas: [
      "Write a simple fraud rule and measure how many good payments it blocks.",
      "Group customers into spending profiles.",
    ],
  },
  {
    slug: "campaign-performance",
    title: "Marketing Campaign Performance",
    industry: "Marketing",
    rows: "18,000 rows · 24 months",
    difficulty: "Beginner",
    description:
      "Daily results for paid campaigns: money spent, people reached, clicks and sales. A clean dataset for learning ratios such as CTR, CPC and ROAS.",
    columns: [
      { name: "date", type: "date", meaning: "The reporting day." },
      { name: "campaign", type: "text", meaning: "The campaign name." },
      { name: "platform", type: "text", meaning: "Where the ad ran." },
      { name: "spend", type: "number", meaning: "Money spent that day." },
      { name: "impressions", type: "number", meaning: "How many times the ad was shown." },
      { name: "clicks", type: "number", meaning: "How many people clicked." },
      { name: "conversions", type: "number", meaning: "How many people bought." },
      { name: "revenue", type: "number", meaning: "Money earned from those sales." },
    ],
    analysis: [
      "Return on ad spend: revenue divided by spend.",
      "Cost per click and cost per conversion, per platform.",
      "Which campaigns lose money once you include the discount.",
    ],
    charts: ["Dual-axis line for spend and revenue", "Scatter plot of spend against conversions", "Ranked bar of ROAS"],
    ideas: [
      "Build a weekly marketing report with three numbers and one sentence.",
      "Find the point where extra spend stops bringing extra sales.",
    ],
  },
  {
    slug: "student-performance",
    title: "Student Performance",
    industry: "Education",
    rows: "8,400 rows · 3 school years",
    difficulty: "Beginner",
    description:
      "Exam scores, attendance and background details for secondary school students. Useful for correlation, group comparison and honest reporting.",
    columns: [
      { name: "student_id", type: "text", meaning: "One student." },
      { name: "school", type: "text", meaning: "The school the student attends." },
      { name: "year", type: "number", meaning: "The school year." },
      { name: "attendance_rate", type: "number", meaning: "Share of days present, 0 to 1." },
      { name: "study_hours", type: "number", meaning: "Reported study hours per week." },
      { name: "math_score", type: "number", meaning: "Maths exam result out of 100." },
      { name: "reading_score", type: "number", meaning: "Reading exam result out of 100." },
    ],
    analysis: [
      "Correlation between attendance and exam results.",
      "Score gaps between schools, and whether the gap is real or noise.",
      "The effect of study hours after controlling for attendance.",
    ],
    charts: ["Scatter plot with a trend line", "Grouped bar per school", "Distribution curve of scores"],
    ideas: [
      "Write a one-page report for a head teacher with one clear action.",
      "Practise explaining why correlation is not causation.",
    ],
  },
  {
    slug: "football-matches",
    title: "Football Match Results",
    industry: "Sports",
    rows: "12,000 matches · 10 seasons",
    difficulty: "Intermediate",
    description:
      "Ten seasons of league matches with goals, shots and cards. A fun dataset that still teaches serious skills: joins, rolling averages, and ranking.",
    columns: [
      { name: "match_id", type: "text", meaning: "One match." },
      { name: "date", type: "date", meaning: "Match day." },
      { name: "home_team", type: "text", meaning: "The team playing at home." },
      { name: "away_team", type: "text", meaning: "The visiting team." },
      { name: "home_goals", type: "number", meaning: "Goals scored by the home team." },
      { name: "away_goals", type: "number", meaning: "Goals scored by the away team." },
      { name: "shots_home", type: "number", meaning: "Shots taken by the home team." },
      { name: "shots_away", type: "number", meaning: "Shots taken by the away team." },
    ],
    analysis: [
      "Does playing at home really help? Compare win rates.",
      "Rolling form over the last five matches per team.",
      "Shots needed per goal, season by season.",
    ],
    charts: ["League table as a ranked bar", "Line chart of rolling form", "Scatter of shots against goals"],
    ideas: ["Build a season summary dashboard.", "Predict the winner from past form."],
  },
  {
    slug: "crop-yields",
    title: "Crop Yields and Rainfall",
    industry: "Agriculture",
    rows: "40 years · 60 regions",
    difficulty: "Intermediate",
    description:
      "Yearly harvest per region with rainfall and temperature. Good for time series work and for showing how weather affects a business outcome.",
    columns: [
      { name: "year", type: "number", meaning: "The harvest year." },
      { name: "region", type: "text", meaning: "The farming area." },
      { name: "crop", type: "text", meaning: "Maize, sorghum, rice, and so on." },
      { name: "yield_tonnes", type: "number", meaning: "Harvest in tonnes per hectare." },
      { name: "rainfall_mm", type: "number", meaning: "Total rainfall for the season." },
      { name: "avg_temp_c", type: "number", meaning: "Average temperature in Celsius." },
    ],
    analysis: [
      "How yield changes when rainfall goes up or down.",
      "Which regions became less productive over 40 years.",
      "A simple forecast of next season's yield.",
    ],
    charts: ["Line chart per region", "Scatter of rainfall against yield", "Small multiples by crop"],
    ideas: ["Warn a co-operative about regions at risk.", "Practise a first time-series forecast."],
  },
  {
    slug: "saas-subscriptions",
    title: "SaaS Subscriptions",
    industry: "Technology",
    rows: "30,000 customers · 3 years",
    difficulty: "Advanced",
    description:
      "Sign-ups, plan changes and cancellations for a software company. The standard dataset for learning churn, retention and monthly recurring revenue.",
    columns: [
      { name: "customer_id", type: "text", meaning: "One paying customer." },
      { name: "signup_date", type: "date", meaning: "When they joined." },
      { name: "cancel_date", type: "date", meaning: "When they left. Empty if still active." },
      { name: "plan", type: "text", meaning: "Free, starter, pro or enterprise." },
      { name: "mrr", type: "number", meaning: "Monthly recurring revenue for that customer." },
      { name: "seats", type: "number", meaning: "How many users are on the account." },
      { name: "support_tickets", type: "number", meaning: "Tickets opened in the last 90 days." },
    ],
    analysis: [
      "Monthly churn rate, and which plan loses the most customers.",
      "Cohort retention: how many sign-ups from January are still paying in June.",
      "Whether many support tickets predict cancellation.",
    ],
    charts: ["Cohort retention heatmap", "Waterfall of MRR movement", "Survival curve"],
    ideas: [
      "Build a churn early-warning list for the sales team.",
      "Show the revenue effect of keeping 1% more customers.",
    ],
  },
  {
    slug: "public-spending",
    title: "Public Spending Records",
    industry: "Government",
    rows: "80,000 rows · 5 years",
    difficulty: "Intermediate",
    description:
      "Payments made by a local authority, with supplier, department and purpose. Real open data is often messy, so this is good practice for cleaning.",
    columns: [
      { name: "payment_id", type: "text", meaning: "One payment." },
      { name: "paid_on", type: "date", meaning: "Payment date." },
      { name: "department", type: "text", meaning: "The department that spent the money." },
      { name: "supplier", type: "text", meaning: "Who was paid. Names are often spelled differently." },
      { name: "category", type: "text", meaning: "What the money was for." },
      { name: "amount", type: "number", meaning: "Amount paid." },
    ],
    analysis: [
      "Clean supplier names so the same company is counted once.",
      "The twenty suppliers that receive the most money.",
      "Spending spikes at the end of the budget year.",
    ],
    charts: ["Pareto chart of suppliers", "Monthly column chart", "Table with sparklines"],
    ideas: [
      "Write a short transparency report for citizens.",
      "Practise fuzzy matching on messy text.",
    ],
  },
];

export const industries: Industry[] = [
  "Sales",
  "Healthcare",
  "Finance",
  "Marketing",
  "Education",
  "Sports",
  "Agriculture",
  "Technology",
  "Government",
];

export const getDataset = (slug: string) => datasets.find((d) => d.slug === slug);
