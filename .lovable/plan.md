
## LearnData 3.0 — The Knowledge Canvas

Stop building LearnData like a "website" (navbar → hero → sections → footer). Rebuild it as a single, live, keyboard-driven **knowledge canvas** with modular panels, ambient motion, and near-zero page navigation. Fewer routes, more surfaces.

---

### 1. New mental model

Instead of pages, the app is a **workspace with panels**:

```text
┌─────────────────────────────────────────────────────────┐
│  ▸ rail (icons only)   │      focus surface             │
│    ─ today             │                                │
│    ─ notes             │   [ active module renders ]    │
│    ─ sql / py / etc    │                                │
│    ─ cheatsheets       │                                │
│    ─ interview         │                                │
│    ─ glossary          │                                │
│                        │                                │
│  ─── ambient dock ───────────────────────────────────── │
│  quote  ·  streak  ·  ⌘K search  ·  random note  ·  ☾   │
└─────────────────────────────────────────────────────────┘
```

- **Left rail**: icon-only vertical nav, expands on hover. Replaces the top navbar.
- **Focus surface**: the main area swaps content with Framer Motion (crossfade + subtle scale), no full route transitions.
- **Ambient dock**: sticky bottom bar with rotating Somani quote, search trigger, "surprise me" note, theme toggle.
- **Command palette (⌘K)** becomes the primary navigator, not a nice-to-have.

### 2. Routes collapse

From ~15 routes down to 5:

- `/` — the canvas (rail + focus + dock). Panels swap in-place via URL hash or state (`/#sql`, `/#note/joins`).
- `/read/:slug` — distraction-free reader for a note/cheatsheet/lesson (only route that leaves the canvas).
- `/roadmap` — the interactive learning map (kept, redesigned).
- `/about` — kept, minimal.
- `*` — 404.

Notes / cheatsheets / interview / topics / glossary all render as **panels inside `/`**, not separate pages. Deep links via hash.

### 3. New surfaces (replacing "sections")

Each panel is a self-contained module the user can pop into instantly:

1. **Today panel** — one featured concept, one quote, one cheat, one interview Q. Auto-rotates daily.
2. **Focus reader** — editorial single-column reader with TOC gutter, reading progress ring, keyboard nav (`j/k`).
3. **Cheat grid** — masonry of dense cards; click flips card in place (no route change).
4. **Track hubs** (SQL/Python/etc.) — one-screen dashboard: intro block, mini-map of lessons, top cheats, top interview Qs. All inline.
5. **Interview shuffle** — flashcard-style Q&A, spacebar to reveal, arrow keys to navigate.
6. **Glossary spotlight** — A–Z sidebar + definition card; type-ahead filter.
7. **Ambient quote ticker** — becomes a first-class dock element, not a strip.

### 4. Design system rebuild

- **Typography**: keep Inter body, swap display serif to **Fraunces** (variable, more expressive than Instrument Serif) with optical sizing. Add **Geist Mono** for code. Larger type scale, tighter tracking on display.
- **Palette**: dark-native, `#08090b` base, one accent (emerald `#4ade80`) + one secondary (amber). No gradient rainbows. Every surface uses opacity layers, not new hues.
- **Materials**: three tiers — `matte` (flat card), `glass` (blur+border), `lifted` (glass + inner glow). Codified as utility classes.
- **Radii**: consistent 14px cards, 8px controls, 999px pills. Kill mixed radii.
- **Motion**: one spring config globally (`{ stiffness: 260, damping: 30 }`). Panel swap = crossfade + 8px rise. Hover = 1px lift + border brighten. Respect `prefers-reduced-motion`.
- **Grid**: 12-col canvas with 24px gutter; panels snap to it.
- **Iconography**: Lucide, 1.5px stroke, muted default → accent on active.

### 5. Interactive extras (the "cool" layer)

- **Auto-rotating quote** every 8s in the dock, with fade+slide.
- **Streak indicator** (localStorage): "3 maalmood oo isku xigta." Small, in dock.
- **Random note** button (`R` shortcut) — jumps focus surface to a random note.
- **Kbd hints** — subtle key badges next to every actionable UI element.
- **Live search** in dock — inline results dropdown, no modal needed for short queries; `⌘K` opens full palette.
- **Theme**: dark default, light as an easter-egg toggle in dock.
- **Cursor spotlight** — very subtle radial gradient follows cursor on the canvas (disabled on touch + reduced-motion).

### 6. What gets removed

- Top `SiteHeader` navbar (replaced by rail + dock).
- `SiteFooter` (replaced by dock).
- Standalone `/notes`, `/cheatsheets`, `/interview`, `/glossary`, `/topics/*`, `/projects*`, `/resources` routes — content still lives, but rendered as panels.
- `BackgroundMesh` orbs (too generic) — replaced by cursor spotlight + single static grain.
- Existing marquee `QuoteTicker` (replaced by dock quote).

### 7. Delivery order

1. Design tokens + fonts + material tiers in `index.css` / `tailwind.config.ts`.
2. New shell: `CanvasLayout` with `Rail`, `FocusSurface`, `Dock`. Route reduction in `App.tsx`.
3. Panel system: `<Panel id="sql">` registry + hash-based router + Framer Motion crossfade.
4. Port existing content into panels: Today, Notes, Cheatsheets, Track hubs, Interview, Glossary.
5. Focus reader route `/read/:slug` with TOC + progress + keyboard nav.
6. Dock features: quote rotator, streak, random-note, live search, theme.
7. Motion polish, keyboard shortcuts overlay (`?`), reduced-motion audit, a11y pass.

### Technical notes

- Stack unchanged (React 18 + Vite + Tailwind + shadcn + Framer Motion + Recharts).
- Panel router: lightweight, hash-based (`useSyncExternalStore` on `hashchange`) — no new dep.
- All content stays in `src/data/`; no schema changes.
- Reader route uses existing `LessonRenderer` / note detail markup, restyled.
- Bundle: rail + dock + panels are all in the root chunk (single canvas); reader is lazy.

### Out of scope

- Auth, backend, progress sync.
- New content authoring.
- i18n switcher (stays Somali).
