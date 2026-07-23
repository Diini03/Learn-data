/**
 * Cheat sheets — hal-bog reference cards oo Soomaali ah.
 */

export interface CheatRow {
  command: string;
  purpose: string;
  example?: string;
}

export interface CheatSection {
  title: string;
  rows: CheatRow[];
}

export interface Cheatsheet {
  slug: string;
  title: string;
  category: string;
  summary: string;
  sections: CheatSection[];
}

export const cheatsheets: Cheatsheet[] = [
  {
    slug: "sql-basics",
    title: "SQL — Amarrada ugu badan ee la isticmaalo",
    category: "SQL",
    summary: "SELECT, WHERE, JOIN, GROUP BY iyo window functions hal bog.",
    sections: [
      {
        title: "Querying asaaska",
        rows: [
          { command: "SELECT * FROM t", purpose: "Ka soo qaad dhammaan tiirarka", example: "SELECT * FROM customers" },
          { command: "WHERE", purpose: "Shaandhee safafka", example: "WHERE country = 'SO'" },
          { command: "ORDER BY x DESC", purpose: "Kala saar", example: "ORDER BY total DESC" },
          { command: "LIMIT n", purpose: "Ku xaddid tirada natiijada", example: "LIMIT 10" },
        ],
      },
      {
        title: "Aggregation",
        rows: [
          { command: "COUNT(*)", purpose: "Tirada safafka" },
          { command: "SUM(x)", purpose: "Wadarta" },
          { command: "AVG(x)", purpose: "Celceliska" },
          { command: "GROUP BY x", purpose: "Koox koox u kala qaybi" },
          { command: "HAVING", purpose: "Shaandhee kooxaha" },
        ],
      },
      {
        title: "JOIN",
        rows: [
          { command: "INNER JOIN", purpose: "Kaliya safafka labada dhinac" },
          { command: "LEFT JOIN", purpose: "Dhammaan bidix + midig marka la helo" },
          { command: "RIGHT JOIN", purpose: "Dhammaan midig + bidix marka la helo" },
          { command: "FULL JOIN", purpose: "Labada dhinac oo dhan" },
        ],
      },
      {
        title: "Window functions",
        rows: [
          { command: "ROW_NUMBER() OVER (...)", purpose: "Lambar saf gaar ah" },
          { command: "RANK() OVER (ORDER BY x)", purpose: "Kaalinta" },
          { command: "LAG(x) OVER (...)", purpose: "Qiimaha safka hore" },
          { command: "SUM(x) OVER (PARTITION BY g)", purpose: "Wadar koox iyadoon la burburin" },
        ],
      },
    ],
  },
  {
    slug: "pandas",
    title: "Pandas — 25 hab oo aad u isticmaasho maalinle",
    category: "Python",
    summary: "Akhrin, shaandheyn, koox, iyo isku darka DataFrame.",
    sections: [
      {
        title: "Akhrinta",
        rows: [
          { command: "pd.read_csv('f.csv')", purpose: "Ka akhri CSV" },
          { command: "pd.read_excel('f.xlsx')", purpose: "Ka akhri Excel" },
          { command: "df.head(10)", purpose: "10-ka safka ugu horreeya" },
          { command: "df.info()", purpose: "Nooca iyo tirada tiirarka" },
        ],
      },
      {
        title: "Shaandheyn",
        rows: [
          { command: "df[df['x'] > 10]", purpose: "Shaandhee shuruud" },
          { command: "df.loc[:, ['a','b']]", purpose: "Dooro tiirar magac ah" },
          { command: "df.query('x > 10')", purpose: "Shaandheyn qoraal ah" },
          { command: "df.isna().sum()", purpose: "Tir qiimayaal maqan" },
        ],
      },
      {
        title: "Koox iyo aggregation",
        rows: [
          { command: "df.groupby('x').sum()", purpose: "Koox + wadar" },
          { command: "df.groupby('x').agg({'y':'mean'})", purpose: "Kala duwan koox walba" },
          { command: "df.pivot_table(...)", purpose: "Sida pivot Excel" },
        ],
      },
      {
        title: "Isku dar",
        rows: [
          { command: "pd.merge(a, b, on='id')", purpose: "SQL JOIN" },
          { command: "pd.concat([a,b])", purpose: "Ku dar safaf hoos" },
        ],
      },
    ],
  },
  {
    slug: "excel-formulas",
    title: "Excel — Function-nada asaaska",
    category: "Excel",
    summary: "Formula-yada aad maalintii aad u isticmaasho, hal jaantus.",
    sections: [
      {
        title: "Lookup",
        rows: [
          { command: "XLOOKUP(v, arr, res, \"n/a\")", purpose: "Bedelka VLOOKUP" },
          { command: "INDEX(arr, MATCH(...))", purpose: "Xogta hore ee flexible" },
        ],
      },
      {
        title: "Aggregation",
        rows: [
          { command: "SUMIFS(sum, r1, c1)", purpose: "Wadar shuruud leh" },
          { command: "COUNTIFS(r1, c1)", purpose: "Tir shuruud leh" },
          { command: "AVERAGEIFS(...)", purpose: "Celcelis shuruud leh" },
        ],
      },
      {
        title: "Qoraal",
        rows: [
          { command: "TEXTJOIN(\", \", TRUE, arr)", purpose: "Isku dar qoraal" },
          { command: "LEFT / MID / RIGHT", purpose: "Jarid qoraal" },
          { command: "TRIM(x)", purpose: "Ka saar meelaha faaruqa ah" },
        ],
      },
      {
        title: "Waqti",
        rows: [
          { command: "EOMONTH(d, 0)", purpose: "Maalinta ugu dambeysa bisha" },
          { command: "DATEDIF(a, b, \"M\")", purpose: "Bilaha u dhexeeya" },
        ],
      },
    ],
  },
  {
    slug: "dax",
    title: "DAX — Power BI reference",
    category: "Power BI",
    summary: "CALCULATE, time intelligence, iyo iterators.",
    sections: [
      {
        title: "Aggregation",
        rows: [
          { command: "SUM(Sales[Amount])", purpose: "Wadarta simple" },
          { command: "SUMX(Sales, Sales[Q]*Sales[P])", purpose: "Xisaab saf-saf ah" },
          { command: "DISTINCTCOUNT(x)", purpose: "Tirinta gaarka ah" },
        ],
      },
      {
        title: "CALCULATE + filters",
        rows: [
          { command: "CALCULATE(SUM(x), Region=\"AF\")", purpose: "Wadar filter la beddelay" },
          { command: "ALL(Table)", purpose: "Ka saar filter dhammaan" },
          { command: "FILTER(Table, cond)", purpose: "Filter dabiici ah" },
        ],
      },
      {
        title: "Time intelligence",
        rows: [
          { command: "SAMEPERIODLASTYEAR(...)", purpose: "Sannadkii hore" },
          { command: "DATEADD(Dates, -1, MONTH)", purpose: "Beddel taariikh" },
          { command: "TOTALYTD(x, Dates)", purpose: "Wadarta sanadka ilaa maanta" },
        ],
      },
    ],
  },
  {
    slug: "git",
    title: "Git — Amarrada aad maalintii u baahato",
    category: "Git",
    summary: "20-ka amar ee ay wax aad ah ku fashilan yihiin analysts-ka cusub.",
    sections: [
      {
        title: "Bilowga",
        rows: [
          { command: "git init", purpose: "Bilow repo cusub" },
          { command: "git clone <url>", purpose: "Ka soo qaad remote" },
          { command: "git status", purpose: "Xaalada faylasha" },
        ],
      },
      {
        title: "Commit",
        rows: [
          { command: "git add .", purpose: "Diyaari dhammaan isbeddellada" },
          { command: "git commit -m \"msg\"", purpose: "Xaqiiji isbeddellada" },
          { command: "git log --oneline", purpose: "Taariikhda kooban" },
        ],
      },
      {
        title: "Branch",
        rows: [
          { command: "git branch", purpose: "Muuji branches" },
          { command: "git switch -c feat/x", purpose: "Samee & u gudub cusub" },
          { command: "git merge feat/x", purpose: "Isku dar branch" },
        ],
      },
      {
        title: "Remote",
        rows: [
          { command: "git push origin main", purpose: "U dir remote" },
          { command: "git pull", purpose: "Ka soo qaad wax cusub" },
          { command: "git fetch --all", purpose: "Cusboonaysii remotes" },
        ],
      },
    ],
  },
  {
    slug: "numpy",
    title: "NumPy — Array operations",
    category: "Python",
    summary: "Amarrada ugu badan ee NumPy ee lagu isticmaalo xisaabta xogta.",
    sections: [
      {
        title: "Abuurista",
        rows: [
          { command: "np.array([1,2,3])", purpose: "Array cusub" },
          { command: "np.zeros((3,3))", purpose: "3x3 eber" },
          { command: "np.arange(0, 10, 2)", purpose: "Taxane" },
          { command: "np.linspace(0, 1, 100)", purpose: "100 qiime siman" },
        ],
      },
      {
        title: "Xisaab",
        rows: [
          { command: "a.mean() / a.std()", purpose: "Celcelis / kala duwanaan" },
          { command: "np.dot(a, b)", purpose: "Isku dhufasho matrix" },
          { command: "a.reshape(2, 5)", purpose: "Beddel qaab" },
        ],
      },
    ],
  },
  {
    slug: "regex",
    title: "Regular Expressions — reference",
    category: "General",
    summary: "Pattern-yada regex ee ugu badan ee lagu isticmaalo nadiifinta qoraalka.",
    sections: [
      {
        title: "Xarfaha aasaasi",
        rows: [
          { command: ".", purpose: "Xaraf kasta" },
          { command: "\\d", purpose: "Lambar (0–9)" },
          { command: "\\w", purpose: "Xaraf ama lambar" },
          { command: "\\s", purpose: "Bannaan (space, tab)" },
        ],
      },
      {
        title: "Anchors iyo groups",
        rows: [
          { command: "^", purpose: "Bilowga qoraalka" },
          { command: "$", purpose: "Dhamaadka qoraalka" },
          { command: "(abc)", purpose: "Koox" },
          { command: "a|b", purpose: "a ama b" },
        ],
      },
      {
        title: "Tirinta",
        rows: [
          { command: "*", purpose: "0 ama in ka badan" },
          { command: "+", purpose: "1 ama in ka badan" },
          { command: "{n,m}", purpose: "Inta u dhexeysa n iyo m" },
        ],
      },
    ],
  },
  {
    slug: "markdown",
    title: "Markdown — cheat sheet",
    category: "General",
    summary: "Qorista qoraallada README, notes iyo docs.",
    sections: [
      {
        title: "Qoraalka",
        rows: [
          { command: "# Ciwaanka", purpose: "H1" },
          { command: "## Qeyb", purpose: "H2" },
          { command: "**xoog**", purpose: "Bold" },
          { command: "*jilicsan*", purpose: "Italic" },
          { command: "`code`", purpose: "Inline code" },
        ],
      },
      {
        title: "Qaababka",
        rows: [
          { command: "- item", purpose: "Liis" },
          { command: "1. item", purpose: "Liis lambar leh" },
          { command: "[text](url)", purpose: "Link" },
          { command: "![alt](img.png)", purpose: "Sawir" },
          { command: "> qoraal", purpose: "Xigasho" },
        ],
      },
    ],
  },
];

export function getCheatsheet(slug: string) {
  return cheatsheets.find((c) => c.slug === slug);
}
