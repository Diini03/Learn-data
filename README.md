# LearnData

> A modern, open, editorial platform for learning **data analysis** — Excel, SQL, Python, Power BI, Statistics, and the workflow around them.

LearnData is written like a good textbook, not a video course. Structured learning paths, hands-on lessons, small exercises, and portfolio-ready project briefs — all in one calm, quiet place.

**Live demo → [learn-data-ten.vercel.app](https://learn-data-ten.vercel.app)**

---

## Highlights

- 📚 **8 learning paths** — Excel · SQL · Python · Power BI · Statistics · Git · Portfolio · Career
- 🧭 **Interactive roadmap** — one clear sequence from first cell to first job
- 🧪 **Real projects** — dataset recommendation, workflow diagram, deliverable checklist
- 🔎 **Instant search** — `⌘K` / `Ctrl+K` across lessons, projects, glossary and resources
- 📖 **Sticky table of contents** and scroll-based reading progress on every lesson
- 🌗 **Light & dark** with a warm, editorial paper aesthetic
- ⚡ **Zero backend** — pure static Vite build, works offline

---

## Tech stack

| Layer      | Tools                                         |
|------------|-----------------------------------------------|
| Framework  | React 18 · Vite 5 · TypeScript 5              |
| Styling    | Tailwind CSS v3 · shadcn/ui · Radix primitives|
| Routing    | React Router 6                                |
| Charts     | Recharts                                      |
| Icons      | lucide-react                                  |
| Fonts      | Instrument Serif · Inter · JetBrains Mono     |

---

## Folder structure

```
src/
├── components/
│   ├── brand/          Logo, animated BackgroundMesh
│   ├── content/        LessonRenderer, CodeBlock, Callout, Charts, PathCard
│   ├── layout/         SiteLayout, SiteHeader, SiteFooter, Container, Breadcrumbs, Reveal
│   ├── search/         CommandPalette (⌘K)
│   └── ui/             shadcn primitives
├── data/               Content: paths, projects, glossary, resources
├── hooks/              useTheme, useScrollReveal, useToast
├── lib/                Search, utils
├── pages/              Home, PathsIndex, PathDetail, LessonPage, ProjectsIndex,
│                       ProjectDetail, Resources, Glossary, Roadmap, About, NotFound
└── index.css           Design tokens: colors, shadows, gradients, prose
```

---

## Features

**Reading experience**
- Editorial typography with Instrument Serif headings and Inter body
- Prose optimized for ~68ch line length and 1.75 line-height
- Callouts (info · tip · warning · example) and syntax-styled code blocks with copy
- Sticky per-lesson TOC that highlights the active section

**Navigation**
- Sticky header with scroll-triggered shadow
- Breadcrumbs on every interior page
- ⌘K command palette with categorized results and keyboard hints

**Motion**
- Ambient animated gradient orbs and subtle noise
- `IntersectionObserver`-powered scroll reveals (respects `prefers-reduced-motion`)
- Smooth card lifts and hover micro-interactions

**Data visuals**
- Recharts wrappers: bar / line / area / donut with a shared frame + caption

---

## Getting started

```bash
# install
npm install

# run dev server (port 8080)
npm run dev

# type-check + build
npm run build
```

---

## Roadmap

- [ ] Local progress tracking (per-lesson checkmarks)
- [ ] Optional accounts and cross-device sync
- [ ] Community-contributed exercises with review
- [ ] MDX authoring workflow for lessons
- [ ] Full-text search over lesson body content
- [ ] i18n scaffolding

---

## Contributing

Content and code contributions welcome. For a lesson fix, edit the object in `src/data/paths.ts`. For a new project brief, add an entry to `src/data/projects.ts`. Keep the voice: **an experienced instructor writing plainly**.

1. Fork the repo
2. Create a branch: `feat/short-description`
3. Run `npm run build` before pushing
4. Open a PR describing the change and why it improves the learning experience

---

## License

MIT — do what you want, but tell someone useful about it.
