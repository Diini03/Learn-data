/**
 * Qoraallada gaagaaban ee LearnData.
 * Nooc kasta waa akhris 3–7 daqiiqo, oo si Soomaali ah loo qoray.
 */

export type NoteCategory =
  | "SQL"
  | "Python"
  | "Excel"
  | "Power BI"
  | "Statistics"
  | "Machine Learning"
  | "General";

export interface Note {
  slug: string;
  category: NoteCategory;
  title: string;
  summary: string;
  minutes: number;
  definition: string;
  example: { title: string; body: string };
  importantNotes: string[];
  commonMistakes: string[];
  practice: string;
  related: string[];
  diagram?: "join" | "pipeline" | "ml-flow" | "confusion-matrix";
  updated: string;
}

export const notes: Note[] = [
  {
    slug: "sql-join",
    category: "SQL",
    title: "SQL JOIN — sida loo isku dhejiyo laba shaxood",
    summary: "JOIN wuxuu isku dhejiyaa saf ka soo jeeda laba shaxood iyadoo la isticmaalayo tiir wadaag ah.",
    minutes: 5,
    definition:
      "JOIN waa hawlgal SQL ah oo isu geynaya safaf ka yimid laba shaxood ama in ka badan iyadoo la isticmaalayo shuruudo isu-dhigma (join condition). Waxa jira INNER, LEFT, RIGHT, iyo FULL JOIN — mid walbaa wuxuu go'aamiyaa waxa ka dhacaya safafka aan lammaane lahayn.",
    example: {
      title: "Tusaale: Macaamiisha iyo dalabaadkooda",
      body:
        "Haddii aad rabto inaad muujiso magaca macmiilka iyo qiimaha dalabkiisa: SELECT c.name, o.total FROM customers c INNER JOIN orders o ON o.customer_id = c.id;",
    },
    importantNotes: [
      "INNER JOIN wuxuu keenaa oo keliya safafka labada dhinac ka jira.",
      "LEFT JOIN wuxuu hayaa dhammaan safafka shaxda bidix, xitaa haddii aanay jirin lammaane midig.",
      "Had iyo jeer sheeg tiirka ON — haddii kale waxaad heli doontaa CROSS JOIN oo aan la doonayn.",
    ],
    commonMistakes: [
      "Iska illoowid ON, taas oo keenta safaf aad u tiro badan.",
      "Isticmaalka SELECT * marka laba shax leeyihiin tiirar isku magac ah — kala saar meesha ay ka yimaadeen.",
    ],
    practice:
      "Qor query ka soo saara dhammaan macaamiisha aan weligood dalab gelin. Tilmaan: LEFT JOIN + WHERE ... IS NULL.",
    related: ["sql-group-by", "sql-window-functions"],
    diagram: "join",
    updated: "2026-07-20",
  },
  {
    slug: "sql-group-by",
    category: "SQL",
    title: "GROUP BY — sida loo koobo xogta",
    summary: "GROUP BY wuxuu u kala saaraa safafka koox-koox, ka dibna aggregate function baa lagu shaqeeyaa koox walba.",
    minutes: 4,
    definition:
      "GROUP BY wuxuu isku daraa safaf isku qiima ah tiir gaar ah, si aad ugu sameyso xisaab wadareed (SUM, COUNT, AVG, MIN, MAX) koox walba oo gaar ah.",
    example: {
      title: "Wadar dhaqaale koox walba",
      body:
        "SELECT region, SUM(total) AS revenue FROM orders GROUP BY region ORDER BY revenue DESC;",
    },
    importantNotes: [
      "Tiir kasta oo SELECT ku jira waa inuu ku jiraa GROUP BY ama uu ku jiraa aggregate function.",
      "WHERE waxa lagu shaandheeyaa safafka ka hor GROUP BY. HAVING waxa lagu shaandheeyaa kooxaha ka dib.",
    ],
    commonMistakes: [
      "Isticmaalka WHERE SUM(total) > 100 — waa qalad. Isticmaal HAVING.",
      "Illaawidda ORDER BY marka la rabo sida ugu badan ee gaarka ah.",
    ],
    practice:
      "Hel 5-ta alaab ee ugu iibsi badan bishii November 2024, iyagoo la kala saaray kooxaha.",
    related: ["sql-join", "sql-window-functions"],
    updated: "2026-07-18",
  },
  {
    slug: "sql-window-functions",
    category: "SQL",
    title: "Window Functions — kobcinta koox aan la burburin",
    summary: "Window functions waxay xisaabiyaan qiime koox ah, laakiin aanay isku daynin safafka.",
    minutes: 6,
    definition:
      "Window function waa function xisaabiya qiime ka baxaya safaf isku xiran (window), iyadoo la isticmaalayo OVER(). Si ka duwan GROUP BY, safafka ma la isku darin — nooc kasta wuu sii jiraa.",
    example: {
      title: "Kaalinta iibka",
      body:
        "SELECT product, revenue, RANK() OVER (ORDER BY revenue DESC) AS rank FROM sales;",
    },
    importantNotes: [
      "PARTITION BY waxay kala qaybisaa daaqadaha — sida GROUP BY laakiin aan la burburin.",
      "Isticmaal ROW_NUMBER(), RANK(), DENSE_RANK() marka aad rabto tartan.",
      "LAG() iyo LEAD() waxay bixiyaan qiimaha safka hore ama xiga.",
    ],
    commonMistakes: [
      "Isku darka PARTITION BY iyo ORDER BY meel qaldan gudaha OVER().",
      "Isticmaalka RANK() marka aad rabto tirooyin sii socda oo aan is dhaafin — u qaad ROW_NUMBER().",
    ],
    practice:
      "Ka soo saar 3-da alaab ee ugu badan iib bishii kasta, iyadoo la isticmaalayo ROW_NUMBER().",
    related: ["sql-group-by", "sql-cte"],
    updated: "2026-07-15",
  },
  {
    slug: "sql-cte",
    category: "SQL",
    title: "CTE — Common Table Expressions",
    summary: "CTE waxay ku suurtogelisaa inaad qeexdo query ku meel-gaar ah oo aad ku isticmaasho query weyn.",
    minutes: 3,
    definition:
      "CTE (Common Table Expression) waa query magac loo bixiyay oo lagu qorayo WITH. Waxay query-yada dhaadheer ka dhigtaa mid la akhriyi karo, gaar ahaan marka jiraan tallaabooyin badan.",
    example: {
      title: "Kala qaybinta tallaabooyinka",
      body:
        "WITH monthly AS (SELECT month, SUM(total) AS rev FROM orders GROUP BY month) SELECT * FROM monthly WHERE rev > 10000;",
    },
    importantNotes: [
      "CTE waxay ku jirtaa hal query. Uma harto shaxda.",
      "Isticmaal CTE badan si aad u qaybiso hawlaha adag.",
      "Recursive CTE waxay xalinaysaa qaab-dhismeedka geed (hierarchies).",
    ],
    commonMistakes: [
      "Isticmaalka subquery isku dhafan halkii CTE — sii adkeeya akhriska.",
      "Iska hilmaamidda in CTE aan la keydin — mar walba dib ayaa loo xisaabiyaa.",
    ],
    practice:
      "Qor CTE laba tallaabo ah: koox iibka bishii, ka dibna hel bilaha uu iibku ka sarreeyo celceliska.",
    related: ["sql-group-by", "sql-window-functions"],
    updated: "2026-07-14",
  },
  {
    slug: "python-pandas-dataframe",
    category: "Python",
    title: "Pandas DataFrame — asaaska",
    summary: "DataFrame waa shax laba-cabbir ah oo Pandas, sida Excel oo Python ah.",
    minutes: 5,
    definition:
      "DataFrame waa qaab-dhismeed xog laba-cabbir ah, oo leh safaf iyo tiirar magac leh. Waa nooca ugu badan ee lagu isticmaalo shaqada xog-falanqaynta Python.",
    example: {
      title: "Akhrinta iyo shaandhaynta",
      body:
        "import pandas as pd\ndf = pd.read_csv('orders.csv')\nhigh = df[df['total'] > 100]\nprint(high.head())",
    },
    importantNotes: [
      "df.head() iyo df.info() waa tallaabooyinka ugu horreeya ee EDA.",
      "Isticmaal .loc[] marka aad doonayso labels, .iloc[] marka aad rabto positions.",
      "Ka digtoonow chained indexing (df[a][b]) — isticmaal .loc.",
    ],
    commonMistakes: [
      "Illaawidda dtypes — string iyo number waxay u shaqeeyaan si kala duwan.",
      "Wax ka beddelka DataFrame iyadoon la isticmaalin .copy() — waxay keenaysaa SettingWithCopyWarning.",
    ],
    practice:
      "Ka soo dej dataset iibka. Xisaab celceliska iibka bil walba iyadoo la isticmaalayo groupby().",
    related: ["python-cleaning", "python-eda"],
    updated: "2026-07-19",
  },
  {
    slug: "python-cleaning",
    category: "Python",
    title: "Nadiifinta xogta Pandas — talooyin badbaadinaya wakhti",
    summary: "80% shaqada analyst-ka waa nadiifin. Kuwan waa tallaabooyinka ugu muhiimsan.",
    minutes: 6,
    definition:
      "Nadiifinta xogta (data cleaning) waxay ka mid tahay hawlaha ugu wakhti qaadka badan ee falanqeynta. Waxa ay ka kooban tahay saxida nooca, iska saarista safaf isku mid ah, dhamayssiga qiimayaal maqan, iyo isku xirka ilo kala duwan.",
    example: {
      title: "Xisaabinta iyo dhamaystirka",
      body:
        "df['date'] = pd.to_datetime(df['date'])\ndf = df.drop_duplicates()\ndf['total'] = df['total'].fillna(0)",
    },
    importantNotes: [
      "Weligaa ha ku daadin NaN 0 iyadoon la fahmin sababta ay u maqan yihiin.",
      "Isticmaal df.duplicated().sum() ka hor drop_duplicates si aad u ogaato inta ay tahay.",
      "Kaydinta xogta asalka ah (raw) ayaa mar walba ka fiican wax ka beddelka toos ah.",
    ],
    commonMistakes: [
      "Isticmaalka fillna(0) numeric-yada dhammaantooda — waxay wax ka beddesha celceliska.",
      "Iska saarida safaf leh NaN iyadoon la ilaalinaynin waxa aad lumin doonto.",
    ],
    practice:
      "Ka soo dej dataset macaamiisha. Hel tiirarka leh in ka badan 20% qiime maqan, kadibna go'aan qaad — daadi, buuxi, ama iska daa.",
    related: ["python-pandas-dataframe", "python-eda"],
    updated: "2026-07-16",
  },
  {
    slug: "python-eda",
    category: "Python",
    title: "EDA — Exploratory Data Analysis",
    summary: "Sahaminta xogta ka hor inta aan la sameyn wax model ah — waxay ku muujinaysaa waxa jira.",
    minutes: 5,
    definition:
      "EDA waa habka lagu sahamiyo xogta si loo fahmo qaab-dhismeedkeeda, laga helo qaladaad iyo qaabab, iyadoo la isticmaalayo tirakoob iyo sawirro (visualization).",
    example: {
      title: "Marka la bilaabo",
      body:
        "df.describe()\ndf.corr(numeric_only=True)\ndf['revenue'].hist(bins=30)",
    },
    importantNotes: [
      "Bilow tirooyinka la soo koobay: describe(), value_counts().",
      "Sawir mar walba ka hor xisaabaadka adag — indhaha ayaa qaladaadka arka.",
      "Isku day inaad wax kasta hal su'aal ka jawaabtid.",
    ],
    commonMistakes: [
      "Ku boodida modeling ka hor EDA — waxaad si khaldan u fahmi doontaa xogta.",
      "Ku tiirsanaanta correlation kaliya — dhinaca laba-cabbirka ee scatter plot ayaa muhiim.",
    ],
    practice: "Sameey EDA gaaban dataset iibka: distribution, missing, outliers, iyo correlation.",
    related: ["python-cleaning", "stats-correlation"],
    updated: "2026-07-13",
  },
  {
    slug: "excel-xlookup",
    category: "Excel",
    title: "XLOOKUP — bedelka VLOOKUP",
    summary: "XLOOKUP waa function-ka casriga ah ee lookup — wuu ka fudud yahay VLOOKUP oo aad buu uga xoog badan yahay.",
    minutes: 4,
    definition:
      "XLOOKUP wuxuu raadinayaa qiime tiir ka mid ah oo uu ka soo celinayaa qiime tiir kale, si aan ku xirneyn nidaamka tiirarka. Wuxuu bedelaa VLOOKUP, HLOOKUP, iyo INDEX/MATCH oo isku dhafan.",
    example: {
      title: "Raadinta qiimaha alaabta",
      body: "=XLOOKUP(A2, products[id], products[price], \"Ma jiro\")",
    },
    importantNotes: [
      "Argument-ka 4-aad wuxuu bixiyaa qiime la bixiyo marka aan la helin.",
      "Wuxuu shaqeeyaa dhinac kasta — bidix, midig, ama sare.",
      "Wuxuu ku shaqeeyaa dynamic arrays oo aad u xawaare badan.",
    ],
    commonMistakes: [
      "Iska hilmaamidda argument-ka aan la helin — waxaad heli doontaa #N/A.",
      "Isticmaalka approximate match iyadoo aan la wada fahmin — u qaad exact match.",
    ],
    practice: "Isticmaal XLOOKUP si aad ugu darto magaca alaabta shaxda dalabaadka.",
    related: ["excel-pivot", "excel-shortcuts"],
    updated: "2026-07-12",
  },
  {
    slug: "excel-pivot",
    category: "Excel",
    title: "Pivot Table — soo koobitaanka xogta si degdeg ah",
    summary: "Pivot Table waa qalabka ugu quruxda badan ee Excel marka la doonayo in la soo koobo xog.",
    minutes: 4,
    definition:
      "Pivot Table wuxuu kuu ogolaanayaa inaad si degdeg ah u soo koobto xog badan, iyadoo aad u jiidaysid tiirarka aagagga Rows, Columns, Values, iyo Filters.",
    example: {
      title: "Iibka gobol iyo alaab",
      body:
        "Ku dar 'Region' Rows, 'Product' Columns, iyo 'Revenue' Values (SUM). Waxaad heli doontaa shax si dhakhso ah loo akhriyi karo.",
    },
    importantNotes: [
      "Isku beddel data-gaaga Table (Ctrl+T) ka hor sameynta Pivot — refresh wuu fududaan doonaa.",
      "Isticmaal Slicers marka aad rabto shaandheyn muuqata.",
      "Value Field Settings waxay bedeli kartaa SUM, COUNT, AVERAGE, iwm.",
    ],
    commonMistakes: [
      "Isticmaalka merged cells asalka — waxay burburinaysaa Pivot.",
      "Illaawidda Refresh marka ay xogta cusub timaaddo.",
    ],
    practice: "Ka soo saar 5-ta alaab ee ugu iibsi badan sanadka, iyadoo la isticmaalayo Pivot Table.",
    related: ["excel-xlookup", "excel-shortcuts"],
    updated: "2026-07-10",
  },
  {
    slug: "powerbi-dax-basics",
    category: "Power BI",
    title: "DAX asaaska — Measures vs Calculated Columns",
    summary: "DAX waa afka Power BI ee lagu xisaabiyo. Fahamka Measure iyo Column waa muhiim.",
    minutes: 5,
    definition:
      "DAX (Data Analysis Expressions) waa af qoraal ah oo lagu qoro xisaabaadka Power BI. Waxa jira laba nooc oo muhiim ah: Calculated Column (loo xisaabiyo saf walba oo storage ah) iyo Measure (loo xisaabiyo waqtiga aggregation).",
    example: {
      title: "Measure — wadar iib",
      body:
        "Total Revenue = SUMX(Sales, Sales[Quantity] * Sales[Price])",
    },
    importantNotes: [
      "Isticmaal Measure marka aad rabto xisaab dynamic ah (KPI, dashboards).",
      "Isticmaal Column marka aad rabto qiime la kaydiyo (categories, flags).",
      "CALCULATE waa function-ka ugu awoodda badan DAX — wuxuu bedelaa filter context.",
    ],
    commonMistakes: [
      "Sameynta calculated columns badan halkii Measures — waxay hoos u dhigaysaa performance.",
      "Iska hilmaamidda in Measures ay ku xiran yihiin filter context.",
    ],
    practice: "Qor Measure xisaabiya iibka bishan iyo mid xisaabiya iibka bishii hore.",
    related: ["powerbi-star-schema", "powerbi-time-intelligence"],
    updated: "2026-07-09",
  },
  {
    slug: "stats-correlation",
    category: "Statistics",
    title: "Correlation vs Causation",
    summary: "Correlation kuma sheegaysa in x uu keenay y — sheeg kaliya in ay wada dhaqaaqaan.",
    minutes: 4,
    definition:
      "Correlation waa cabbir u dhexeeya -1 iyo 1 kaas oo muujinaya sida ay laba doorsoome (variables) u wada dhaqaaqaan. Causation waxay macnaheedu tahay in mid uu sababay midka kale — arrin aad uga adag in la caddeeyo.",
    example: {
      title: "Tusaale caadi ah",
      body:
        "Iibka jelaatida iyo tirada nas biyaha ka dhacaya ayaa correlate ah — laakiin midna ma sababin midka kale. Kulaylka xagaaga ayaa labadaba keena.",
    },
    importantNotes: [
      "Correlation r = 0.8 ma aha inay tahay 80% sabab.",
      "Weligaa raadi doorsoome saddexaad (confounding variable).",
      "Pearson wuxuu cabbiraa xiriir toosan, Spearman ranks.",
    ],
    commonMistakes: [
      "In la sheego causation iyadoon la sameyn tijaabin (experiment).",
      "Isticmaalka correlation dataset yar oo aan matelin — waxay marin habaabin karto.",
    ],
    practice: "Hel laba doorsoome oo correlate ah dataset-kaaga, ka dibna ka fikir haddii ay causation jirto.",
    related: ["stats-regression", "python-eda"],
    updated: "2026-07-08",
  },
  {
    slug: "ml-train-test-split",
    category: "Machine Learning",
    title: "Train / Test Split — sababta loo kala saarayo xogta",
    summary: "Model wuxuu wax ka baranayaa xogta — laakiin caadadiisa waa in laga tijaabiyo xog uu weligiis arag.",
    minutes: 5,
    definition:
      "Train/test split waa habka lagu kala qaybiyo xogta laba qaybood: qaybta lagu tababaro model-ka (train), iyo qaybta lagu tijaabiyo waxqabadkiisa xog cusub (test). Sida caadiga ah 80/20 ama 70/30.",
    example: {
      title: "scikit-learn",
      body:
        "from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)",
    },
    importantNotes: [
      "Ha isticmaalin test set inta lagu jiro tababarka — waxaad heli doontaa qiimayn khaldan.",
      "Marka xogtu tahay time-series, ha isticmaalin random split — u qaad split waqti-hore/waqti-dambe.",
      "Cross-validation ayaa ka wanaagsan hal split marka xogtu yar tahay.",
    ],
    commonMistakes: [
      "Data leakage — muujinta xog test uu model-ku aragay inta lagu jiro tababarka.",
      "Iska hilmaamidda stratify= marka classes-ku aanay siman ahayn.",
    ],
    practice:
      "Qaado dataset classification ah, kala qaybi 80/20, ka dibna tababar Logistic Regression fudud.",
    related: ["ml-overfitting", "ml-confusion-matrix"],
    diagram: "ml-flow",
    updated: "2026-07-07",
  },
  {
    slug: "ml-overfitting",
    category: "Machine Learning",
    title: "Overfitting — marka model uu si xad dhaaf ah u xafido",
    summary: "Model overfitting-ku wuu ku fiican yahay xogta tababarka, laakiin wuu ku fashilmayaa xog cusub.",
    minutes: 4,
    definition:
      "Overfitting waxay dhacdaa marka model-ku barto qaladaadka iyo sanqadha xogta tababarka halkii uu ka baran lahaa qaababka guud. Astaanteedu waa: train accuracy sarreeya, test accuracy hooseeya.",
    example: {
      title: "Astaanta",
      body:
        "Train accuracy = 99%, Test accuracy = 65%. Model-ku wuu 'xifdiyay' xogta tababarka.",
    },
    importantNotes: [
      "Regularization (L1, L2) waxay yareysaa complexity-ga model-ka.",
      "Cross-validation waxay muujinaysaa haddii model uu overfit-ay.",
      "Xog badan waa daawada ugu wanaagsan overfitting.",
    ],
    commonMistakes: [
      "Ku dara features aad u badan xog yar.",
      "Isticmaalka Decision Tree qoto dheer iyadoon la xaddidin.",
    ],
    practice:
      "Tababar Decision Tree max_depth=None, ka dib mid leh max_depth=5. Barbar-dhig train iyo test accuracy.",
    related: ["ml-train-test-split", "ml-confusion-matrix"],
    updated: "2026-07-06",
  },
  {
    slug: "ml-confusion-matrix",
    category: "Machine Learning",
    title: "Confusion Matrix — akhrinta natiijada classification",
    summary: "Confusion matrix waxay muujinaysaa qaladaadka ay model-ku sameeyay — waa akhris muhiim ah.",
    minutes: 5,
    definition:
      "Confusion matrix waa shax 2x2 (ama ka badan) oo muujinaysa saxda iyo qaladaadka model classification ah: True Positive, True Negative, False Positive, False Negative.",
    example: {
      title: "Fraud detection",
      body:
        "TP: Been oo la ogaaday. FN: Been aan la ogaan (halis!). FP: Sax loo eegay been (dhib bulsho).",
    },
    importantNotes: [
      "Precision = TP / (TP + FP) — inta la sheegay ee sax ah.",
      "Recall = TP / (TP + FN) — inta jirta ee la ogaaday.",
      "F1 = celceliska hoose ee Precision iyo Recall — mid ka mid ah oo hooseeya wuu qariyaa midka kale.",
    ],
    commonMistakes: [
      "Isku tiirsanaanta accuracy kaliya marka classes-ku aanay siman ahayn (imbalanced).",
      "Iska hilmaamidda kharashka farqiga u dhexeeya FN iyo FP domain-kaaga.",
    ],
    practice:
      "Qor confusion matrix classifier fraud detection — go'aan qaado haddii precision ama recall uu muhiimad badan yahay.",
    related: ["ml-train-test-split", "ml-overfitting"],
    diagram: "confusion-matrix",
    updated: "2026-07-05",
  },
];

export const noteCategories: NoteCategory[] = [
  "SQL",
  "Python",
  "Excel",
  "Power BI",
  "Statistics",
  "Machine Learning",
];

export function notesByCategory(cat: NoteCategory) {
  return notes.filter((n) => n.category === cat);
}

export function getNote(slug: string) {
  return notes.find((n) => n.slug === slug);
}
