# LearnData

> Xarunta ugu weyn ee cilmiga xogta ee Soomaaliyeed — SQL, Python, Excel, Power BI, Statistics iyo Machine Learning.

**Demo → [learndata.diinikahiye.online](https://learndata.diinikahiye.online)**

LearnData waa xarun aqooneed loogu talagalay ardayda Soomaaliyeed ee doonaya inay bartaan cilmiga xogta. Halkii aad ku baran lahayd fasal video ah oo dhaadheer, LearnData wuxuu kuu bixiyaa qoraallo gaagaaban, cheat sheets, mashaariic, iyo su'aalo interview — dhammaan si Soomaali ah oo la fahmi karo.

## Muhiimadaha

- **Qoraallo gaagaaban** — 3–7 daqiiqo mowduuc walba
- **Cheat sheets** — reference cards hal bog ah (SQL, Pandas, Excel, DAX, Git, iyo kuwo kale)
- **Mowduucyada waaweyn** — SQL · Python · Excel · Power BI · Statistics · Machine Learning
- **Mashaariic dhab ah** — dataset, workflow iyo natiijo la filayo
- **Su'aalaha interview-ka** — kala heer ah, jawaab kooban
- **Erey-bixin dhamaystiran** — ereyada farsamada oo Soomaali ah loo sharaxay
- **Raadin degdeg ah** — `⌘K` / `Ctrl+K` ku raadi wax kasta
- **Light iyo Dark mode**
- **Aan lahayn backend** — pure static Vite build

## Tech Stack

| Layer      | Tools                                         |
|------------|-----------------------------------------------|
| Framework  | React 18 · Vite 5 · TypeScript 5              |
| Styling    | Tailwind CSS v3 · shadcn/ui · Radix           |
| Routing    | React Router 6                                |
| Head       | react-helmet-async                            |
| Charts     | Recharts                                      |
| Icons      | lucide-react                                  |
| Fonts      | Instrument Serif · Inter · JetBrains Mono     |

## Qaab-dhismeedka Faylasha

```
src/
├── components/
│   ├── brand/          Logo, BackgroundMesh
│   ├── content/        LessonRenderer, CodeBlock, Callout, Charts
│   ├── layout/         SiteLayout, SiteHeader, SiteFooter
│   ├── search/         CommandPalette (⌘K)
│   └── ui/             shadcn primitives
├── data/               notes, cheatsheets, interview, glossary, projects
├── hooks/              useTheme, useScrollReveal
├── lib/                search, utils
├── pages/              Home, NotesIndex, NoteDetail, CheatsheetsIndex,
│                       CheatsheetDetail, TopicHub, InterviewIndex,
│                       Projects, Glossary, Roadmap, About
└── index.css           Design tokens
```

## Installation

```bash
npm install
npm run dev     # port 8080
npm run build
```

## Roadmap

- [ ] MDX authoring workflow ee qoraallada
- [ ] Ku darista mowduucyo cusub: NLP, Deep Learning, Time Series
- [ ] Progress-ka gaarka ah (local storage)
- [ ] Community contributions
- [ ] i18n scaffolding — English mirror

## Contributing

Waan soo dhaweynayaa qoraallo iyo koodh cusub. Qor qoraal cusub oo ku dar `src/data/notes.ts`, ama saxid qorista jirta. Ilaaliso codka: qof khibrad leh oo Soomaali ah oo qof kale wax baraya.

## License

MIT

## Domain

Prod: **learndata.diinikahiye.online**
