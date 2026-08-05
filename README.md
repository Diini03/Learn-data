# LearnData

> A modern knowledge platform for Data Analysis, Data Science, Machine Learning, AI, SQL, Python, Excel, Power BI and Statistics — written in simple English.

**Live demo → [learndata.diinikahiye.online](https://learndata.diinikahiye.online)**

## Overview

LearnData is not a course, a blog, or documentation. It is a place you open when you need to understand one thing quickly. Search a topic, read a short explanation with a real business example and working code, then get back to work.

Every page is written for someone who is learning English and data analysis at the same time: short sentences, no jargon, and hard words explained the first time they appear.

## Features

- **Global search (⌘K / Ctrl+K)** — finds notes, topics, cheat sheets, projects, datasets, glossary terms, interview questions and resources, grouped by category.
- **Knowledge notes** — 3–7 minute reads with a summary, definition, business example, code, common mistakes and a practice question.
- **Cheat sheets** — one-page references for SQL, Pandas, NumPy, Excel, DAX, Git, Markdown and regular expressions.
- **Dataset library** — practice data grouped by industry, each with column meanings, suggested analysis, useful charts and project ideas.
- **Project library** — every project has a business scenario, dataset, workflow, recommended tools and an expected result.
- **Interview preparation** — short, practical answers for SQL, Python, Excel, Power BI, statistics, machine learning and behavioural questions.
- **Glossary** — technical terms explained plainly, with examples.
- **Learning roadmap** — three stages from beginner to job-ready.
- **Light and dark themes**, responsive layouts, and accessible colours.

## Technology stack

| Layer     | Tools                                    |
| --------- | ---------------------------------------- |
| Framework | React 18 · Vite 5 · TypeScript 5         |
| Styling   | Tailwind CSS v3 · shadcn/ui · Radix      |
| Routing   | React Router 6                           |
| Motion    | Framer Motion                            |
| Head      | react-helmet-async                       |
| Charts    | Recharts                                 |
| Icons     | lucide-react                             |
| Fonts     | Space Grotesk · DM Sans · JetBrains Mono |

## Folder structure

```
src/
├── components/
│   ├── brand/     Logo
│   ├── canvas/    Section panels (notes, cheats, interview, glossary, tracks)
│   ├── content/   CodeBlock, Callout, Badge
│   ├── layout/    Container
│   ├── search/    CommandPalette (⌘K)
│   ├── site/      SiteHeader, SiteFooter, SiteLayout
│   └── ui/        shadcn primitives
├── data/          notes, cheatsheets, interview, glossary, paths,
│                  projects, datasets, resources, tools, updates
├── hooks/         use-theme, use-panel, use-streak, use-scroll-reveal
├── lib/           search, utils
├── pages/         Landing, Learn, PathDetail, Datasets, Projects,
│                  SectionPage, Reader, About, NotFound
└── index.css      Design tokens
```

## Installation

```bash
npm install
npm run dev     # http://localhost:8080
npm run build
```

## Roadmap

- [ ] Downloadable CSV files for every dataset page
- [ ] More visual explainers: flowcharts, decision trees, comparison tables
- [ ] Saved progress and bookmarks in local storage
- [ ] Companion tools: ChartWorld, NadiifiData, XogArag
- [ ] Community contributions for notes and cheat sheets

## Contributing

New notes and corrections are welcome. Add a note to `src/data/notes.ts`, a dataset to `src/data/datasets.ts`, or a project to `src/data/projects.ts`. Keep the voice consistent: an experienced analyst explaining one idea to a beginner, in short sentences.

## License

MIT

## Author

Built by [Diinikahiye](https://www.diinikahiye.online/).
