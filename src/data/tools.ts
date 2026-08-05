export interface CompanionTool {
  name: string;
  tagline: string;
  description: string;
  accent: string;
  href?: string;
}

export const tools: CompanionTool[] = [
  {
    name: "ChartWorld",
    tagline: "Learn data visualization through interactive chart examples.",
    description:
      "Open a chart, change the data, and watch it react. It shows when a bar chart is better than a pie chart, and why most dashboards use too many colours.",
    accent: "chart",
  },
  {
    name: "NadiifiData",
    tagline: "Clean and prepare datasets without writing code.",
    description:
      "Upload a messy file, fix column names, remove duplicates, and handle missing values step by step. Every action is explained in plain English.",
    accent: "clean",
  },
  {
    name: "XogArag",
    tagline: "Create dashboards and data stories from your analysis.",
    description:
      "Turn a finished analysis into one page a manager can read. Pick the numbers that matter, add short commentary, and share a link.",
    accent: "story",
  },
];
