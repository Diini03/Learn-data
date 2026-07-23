## LearnData → Somali knowledge hub (full redesign)

Rebuild LearnData as **the Somali-language knowledge platform** for Data Analysis, SQL, Python, Excel, Power BI, Statistics, ML/AI, Git, and Career. Editorial feel (Apple Developer / Stripe Docs / Linear / Notion). Knowledge-first, not marketing.

Domain: `learndata.diinikahiye.online`.

---

### 1. Brand & identity
- New **LearnData** logomark (custom SVG): minimal geometric "LD" monogram with a subtle data motif. Variants: navbar mark, horizontal lockup, vertical lockup, favicon, app icon (192/512), maskable icon.
- Update `favicon.svg`, `site.webmanifest`, `theme-color`, og tags.
- Refresh design tokens in `index.css` + `tailwind.config.ts`: keep warm paper + emerald accent, tighten scale, add editorial serif display + Inter body + JetBrains Mono. Add subtle gradient-mesh + grid + noise backgrounds (respect `prefers-reduced-motion`).

### 2. Language & voice
- **All UI + content in natural Somali**, professional but simple. Keep English technical terms (JOIN, Regression, Dashboard, Feature Engineering…) and gloss them in Somali.
- Rewrite every user-facing string: nav, buttons, empty states, footer, 404, search hints, meta descriptions.

### 3. Information architecture (new routes)
```
/                         Home (knowledge hub)
/notes                    Notes index (by category)
/notes/:category/:slug    Note detail
/cheatsheets              Cheat sheet index
/cheatsheets/:slug        One-page cheat sheet
/sql, /python, /excel,
/powerbi, /ml, /statistics  Topic hubs (sectioned)
/topics/:hub/:slug        Topic lesson
/projects, /projects/:slug
/interview                Interview hub
/interview/:track         Q&A by track (SQL, Python, …)
/glossary                 A–Z Somali glossary
/resources                Curated community resources
/search                   Full search results page
/roadmap                  Learning roadmap
/about
```
Replace current `/paths` model with **topic hubs + notes + cheat sheets**.

### 4. Navigation
Floating, sticky top nav: Home · Notes · Cheat Sheets · SQL · Python · Excel · Power BI · ML · Statistics · Projects · Interview · Resources · Glossary. Prominent **Search** (⌘K) with grouped results (Notes, Cheat Sheets, Topics, Projects, Glossary, Interview). Mobile: drawer with sectioned nav.

### 5. Home page (knowledge, not marketing)
Sections in order:
1. Hero search bar ("Raadi cilmi…") + quick chips
2. Maanta la baranayo (Today's topic)
3. Qoraallada caanka ah (Popular notes)
4. Qaybaha waxbarasho (Learning categories grid)
5. Cheat sheets degdeg ah
6. Maqaallada cusub
7. Mowduucyada SQL ee caanka ah
8. Mowduucyada Python ee caanka ah
9. Mowduucyada ML ee caanka ah
10. Mashaariicda la doorbiday
11. Su'aalaha interview-ka
12. Erey-bixin (Glossary teaser)
13. Ilaha bulshada
14. Footer

### 6. Content model & seed data
New `src/data/` structure:
- `notes.ts` — { slug, category, title, summary, definition, diagram?, example, importantNotes[], commonMistakes[], practice, related[], minutes }
- `cheatsheets.ts` — one-page reference cards (SQL, Excel, Pandas, NumPy, Matplotlib, DAX, Git, Linux, Markdown, Regex, Shortcuts)
- `topics.ts` — hub → sections → lessons (short) for SQL, Python, Excel, Power BI, Statistics, ML
- `projects.ts` — rewrite in Somali with overview, difficulty, dataset, workflow, skills, output, tech, preview
- `interview.ts` — grouped Q&A per track
- `glossary.ts` — A–Z Somali definitions
- `resources.ts` — curated links

Seed ~8–12 items per category with **original, handwritten Somali** content (short notes, 5-minute reads). No lorem, no clichés.

### 7. Components (design system)
Reusable, one language:
- `NoteCard`, `CheatSheetCard`, `TopicCard`, `ProjectCard`, `InterviewCard`
- `Timeline`, `Roadmap`, `Accordion`, `Tabs`, `ComparisonTable`
- `Diagram` primitives: `Flow`, `Tree`, `Pipeline`, `MindMap` (SVG-based)
- `Callout` variants: Tip (Talo), Warning (Digniin), Example (Tusaale), Note (Xusuusin)
- `CodeBlock` (keep, add language chip + copy in Somali)
- `SearchBar`, `SearchResults` (grouped, keyboard-first)
- `ReadingProgress`, `TOC`, `Breadcrumbs`, `EmptyState`, `Badge`

### 8. Visual learning
Replace text with SVG diagrams wherever it teaches better: SQL JOIN venns, Pandas dataframe anatomy, ML train/test flow, confusion matrix, bias/variance, ETL pipeline, learning roadmap. Charts via existing Recharts wrappers.

### 9. Search
Extend `src/lib/search.ts` to index notes, cheat sheets, topic lessons, projects, glossary, interview, resources. Grouped results in `CommandPalette` and on `/search`. Fuzzy match, Somali + English tokens.

### 10. SEO, metadata, deployment
- `index.html`: title, description, canonical, og:*, twitter, theme-color for `learndata.diinikahiye.online`.
- Per-route `<Seo>` via `react-helmet-async` (already wired) for notes/topics/projects/cheat sheets with Somali titles + descriptions.
- `site.webmanifest`: name, short_name, description, icons (new), theme/background matching design.
- `robots.txt` + `sitemap.xml` generated from routes/data.
- JSON-LD: Organization + Article for notes.

### 11. Accessibility & motion
Keep existing wins: skip link, landmarks, `prefers-reduced-motion`, focus-visible, keyboard nav, ARIA on interactive controls. Extend to new components.

### 12. README
Rewrite fully in English (project meta) with: overview, mission (Somali audience), features, screenshots placeholders, folder structure, stack, install, roadmap, contributing, license, demo link.

### 13. Cleanup
- Remove `paths` data model + routes (`PathsIndex`, `PathDetail`, `LessonPage`) after migrating relevant content into notes/topics.
- Remove any leftover XogBaro/marketing copy.

---

### Technical notes
- Stack unchanged: React 18 + Vite + TS + Tailwind + shadcn + Recharts + React Router + react-helmet-async.
- No backend; pure static. All content lives in `src/data/`.
- Fonts loaded from Google Fonts (already Instrument Serif + Inter + JetBrains Mono).
- Diagrams as hand-authored SVG components (no heavy libs).
- Build stays under current bundle budget; lazy-load topic hubs.

### Out of scope (this pass)
- Auth / user accounts / progress sync
- MDX authoring pipeline
- i18n switcher (site is Somali-only for now)
- Community submissions backend

---

### Delivery order
1. Tokens + brand assets + nav + home shell
2. Content model + seed data (notes, cheat sheets, topics)
3. Topic hubs + note/cheat sheet pages
4. Projects + Interview + Glossary + Resources rewrite
5. Search extension + `/search` page
6. SEO, manifest, sitemap, README
7. QA pass: responsive, a11y, reduced motion, dark mode
