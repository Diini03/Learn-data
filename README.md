# Learn-Data

A modern, open-source platform for learning data analysis — Excel, SQL, Python, Power BI, and Statistics — through structured paths, real projects, and reference material.

**Live demo:** https://learn-data-ten.vercel.app

---

## Overview

LearnData is designed as a quiet, editorial place to learn — closer to a well-written textbook than a course marketplace. Every lesson is a short reading paired with a concrete task, and every path ends with a portfolio worthy projects.

- No sign-up, no paywall, no tracking
- 8 curated learning paths from beginner to career-ready
- Interactive roadmaps, syntax-highlighted code blocks, and educational data visualizations
- Fully responsive, light + dark mode, keyboard-accessible

---

## Features

- **Structured paths** — Excel, SQL, Python, Power BI, Statistics, Git, Portfolio, Career
- **Interactive lesson reader** with progress bar, key concepts, common mistakes, practice, and a mini-challenge
- **Project library** — briefs with dataset, workflow diagram, expected outcome, and step-by-step
- **Glossary** — plain-English definitions filtered by category with sticky search
- **Roadmap** — full sequence from first spreadsheet to first analyst role
- **Command palette** (`⌘K`) for instant navigation
- **Editorial design system** — Instrument Serif + Inter, emerald accents, subtle depth
- **Educational charts** built with Recharts (bar, line, area, donut)

---

## Tech Stack

- **Framework:** React 18 + Vite 5 + TypeScript
- **Styling:** Tailwind CSS v3, semantic HSL tokens, shadcn/ui primitives
- **Charts:** Recharts
- **Routing:** React Router v6
- **Search:** In-memory lightweight index
- **Icons:** Lucide

---

## Screenshots

> Screenshots go in `docs/screenshots/`.

- `docs/screenshots/home.png` — Home page
- `docs/screenshots/path-detail.png` — Interactive path roadmap
- `docs/screenshots/lesson.png` — Lesson reader
- `docs/screenshots/roadmap.png` — Full learning roadmap

---

## Installation

Requires Node.js 18+.

```bash
# 1. Clone
git clone <your-fork-url> learn-data
cd learn-data

# 2. Install
npm install

# 3. Run dev server
npm run dev

# 4. Build for production
npm run build
```

The dev server runs on `http://localhost:8080`.

---

## Project Structure

```text
src/
  assets/               Static images
  components/
    brand/              Logo, BackgroundMesh
    content/            CodeBlock, Callout, Charts, LessonRenderer, PathCard
    layout/             SiteHeader, SiteFooter, SiteLayout, Container
    search/             CommandPalette
    ui/                 shadcn primitives
  data/                 paths / projects / glossary / resources content
  hooks/                use-theme, use-mobile, use-toast
  lib/                  utils, search
  pages/                Home, PathsIndex, PathDetail, LessonPage,
                        ProjectsIndex, ProjectDetail, Roadmap,
                        Resources, Glossary, About, NotFound
  index.css             Design tokens + utilities
```

---

## Roadmap

**Shipped (v1.1)**

- Full editorial redesign with LearnData brand
- Educational data visualizations on the home page
- Interactive path roadmap with progress states
- Enhanced project detail (workflow diagram + fact grid)

**Next**

- Optional accounts and cross-device progress sync
- Bookmarks and inline notes
- Community layer (opt-in) for sharing project write-ups
- Content pipeline for adding lessons via MDX

---

## Contributing

Contributions welcome — corrections, new lessons, better exercises. Please:

1. Open an issue describing the change
2. Fork the repo and create a topic branch
3. Match the existing content voice (professional, concise, real examples)
4. Submit a PR with a short summary and then wait for review.

---

## License

MIT — free for personal and commercial use. See [LICENSE](./LICENSE).
