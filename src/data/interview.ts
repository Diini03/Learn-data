/**
 * Su'aalaha interview-ka — jawaabo kooban oo Soomaali ah.
 */

export interface InterviewQA {
  q: string;
  a: string;
  level: "Bilow" | "Dhexdhexaad" | "Sare";
}

export interface InterviewTrack {
  slug: string;
  title: string;
  category: string;
  summary: string;
  questions: InterviewQA[];
}

export const interviewTracks: InterviewTrack[] = [
  {
    slug: "sql",
    title: "Su'aalaha SQL Interview",
    category: "SQL",
    summary: "Su'aalaha ugu badan ee la iska weydiiyo shaqooyinka Data Analyst.",
    questions: [
      {
        level: "Bilow",
        q: "Waa maxay farqiga u dhexeeya WHERE iyo HAVING?",
        a: "WHERE waxa lagu shaandheeyaa safafka ka hor GROUP BY. HAVING waxa lagu shaandheeyaa kooxaha aggregation ka dib.",
      },
      {
        level: "Bilow",
        q: "Sheeg noocyada JOIN?",
        a: "INNER (kaliya safaf isku dhigma), LEFT (dhammaan bidix), RIGHT (dhammaan midig), FULL (labada dhinac), iyo CROSS (kombayn dhammaan).",
      },
      {
        level: "Dhexdhexaad",
        q: "Sida loo helo saf-labaad ee ugu iibsi badan?",
        a: "Isticmaal ROW_NUMBER() OVER (ORDER BY revenue DESC) ka dibna shaandhee row_number = 2. Ama isticmaal LIMIT 1 OFFSET 1.",
      },
      {
        level: "Dhexdhexaad",
        q: "Waa maxay CTE, uma la baahan yahay?",
        a: "CTE (WITH ...) waa query magac loo bixiyay oo ka dhigaya query-yada dhaadheer akhris fudud. Waxay bedelaysaa subquery isku dhafan.",
      },
      {
        level: "Sare",
        q: "Sheeg farqiga u dhexeeya RANK, DENSE_RANK, iyo ROW_NUMBER?",
        a: "ROW_NUMBER: lambar u gaar ah saf walba. RANK: qiimeyaal isku mid ah kaalin isku mid, laakiin uu ka boodo. DENSE_RANK: sida RANK laakiin aan ka boodin.",
      },
      {
        level: "Sare",
        q: "Sida loo helo bilaha uu iibku ka sarreeyay bishii hore?",
        a: "Isticmaal LAG(revenue) OVER (ORDER BY month) — ka dibna shaandhee halka revenue > lag_value.",
      },
    ],
  },
  {
    slug: "python",
    title: "Su'aalaha Python Interview",
    category: "Python",
    summary: "Pandas, NumPy, iyo asaaska Python ee shaqada data analyst.",
    questions: [
      {
        level: "Bilow",
        q: "Waa maxay farqiga u dhexeeya list iyo tuple?",
        a: "List waa mutable (waa la beddeli karaa), tuple waa immutable (lama beddeli karo). Tuple waa xawaare badan yahay marka waxaan la beddelin.",
      },
      {
        level: "Bilow",
        q: "Sida loo akhriyo CSV Pandas?",
        a: "df = pd.read_csv('file.csv'). Waxaad ku dari kartaa parameters sida sep=';', encoding='utf-8', ama parse_dates=['date'].",
      },
      {
        level: "Dhexdhexaad",
        q: "Farqiga u dhexeeya loc iyo iloc?",
        a: ".loc[] wuxuu shaqeeyaa labels (magac ama index name). .iloc[] wuxuu shaqeeyaa positions (0-based).",
      },
      {
        level: "Dhexdhexaad",
        q: "Sida loo dhamaystiro qiimayaal maqan xikmad leh?",
        a: "Tirinta la fahmayo (df.isna().sum()), ka dibna go'aan qaad: numeric — mean/median, categorical — mode ama 'Unknown', ama iska daadi.",
      },
      {
        level: "Sare",
        q: "Sida loo sameeyo SQL-style JOIN Pandas?",
        a: "pd.merge(a, b, on='id', how='inner'). how= 'inner', 'left', 'right', 'outer'.",
      },
      {
        level: "Sare",
        q: "Sida loo yareeyo memory-ga DataFrame weyn?",
        a: "Beddel dtypes (int64 → int32), isticmaal category strings ku celcelin ah, akhrisso chunks (chunksize=), ama Parquet halkii CSV.",
      },
    ],
  },
  {
    slug: "excel",
    title: "Su'aalaha Excel Interview",
    category: "Excel",
    summary: "Formula, Pivot iyo Power Query.",
    questions: [
      {
        level: "Bilow",
        q: "Waa maxay farqiga u dhexeeya VLOOKUP iyo XLOOKUP?",
        a: "XLOOKUP wuu ka fudud yahay, waxa uu shaqeeyaa dhinac kasta, wuxuu leeyahay default-not-found, oo ma u baahna 'column index'.",
      },
      {
        level: "Bilow",
        q: "Sida loo abuuro Pivot Table?",
        a: "Dooro dataset → Insert → PivotTable. Jiid tiirar Rows, Columns, Values, Filters.",
      },
      {
        level: "Dhexdhexaad",
        q: "Sida looga dhigaa formula case-insensitive?",
        a: "Isticmaal UPPER() ama LOWER() labada dhinac: =IF(UPPER(A2)=UPPER(B2),\"match\",\"no\").",
      },
      {
        level: "Dhexdhexaad",
        q: "Goorma ayaad isticmaashaa Power Query?",
        a: "Marka aad rabto inaad nadiifiso xog dib-dib u soo noqonaysa (repeated cleaning) — steps waa la kaydin karaa oo waa la dib-u-shaqeyn karaa.",
      },
      {
        level: "Sare",
        q: "Sida loo yareeyo faylasha Excel oo aad u weyn?",
        a: "Iska saar formatting aan loo baahnayn, isticmaal Tables halkii ranges, xir external links, iyo binary format (.xlsb).",
      },
    ],
  },
  {
    slug: "powerbi",
    title: "Su'aalaha Power BI Interview",
    category: "Power BI",
    summary: "Modeling, DAX iyo dashboards.",
    questions: [
      {
        level: "Bilow",
        q: "Waa maxay star schema?",
        a: "Model xog uu ka kooban yahay hal fact table iyo dhowr dimension tables oo ku xiran. Waa qaabka ugu wanaagsan analytical models.",
      },
      {
        level: "Dhexdhexaad",
        q: "Farqiga u dhexeeya Measure iyo Calculated Column?",
        a: "Column waxa la xisaabiyaa saf walba oo storage ah. Measure waxa la xisaabiyaa waqtiga aggregation, filter context la ilaaliyay.",
      },
      {
        level: "Dhexdhexaad",
        q: "Waa maxay CALCULATE?",
        a: "Function DAX ah oo bedeli karta filter context ee xisaabta. Waa function-ka ugu awoodda badan DAX.",
      },
      {
        level: "Sare",
        q: "Sida looga wanaajiyaa performance-ka Power BI?",
        a: "Yaree columns fact table, isticmaal star schema, ka jooji auto date/time, dhis Measures halkii Calculated Columns, oo aggregate ka hor loading.",
      },
    ],
  },
  {
    slug: "statistics",
    title: "Su'aalaha Statistics Interview",
    category: "Statistics",
    summary: "Central tendency, distributions, iyo hypothesis testing.",
    questions: [
      {
        level: "Bilow",
        q: "Sheeg farqiga u dhexeeya mean, median, iyo mode?",
        a: "Mean: celcelis. Median: qiimaha bartamaha. Mode: qiimaha ugu badan. Median waa mid outlier-yada ka daran.",
      },
      {
        level: "Dhexdhexaad",
        q: "Waa maxay p-value?",
        a: "Suurtogalnimada in aan la arki lahaa natiijadan (ama mid ka daran) haddii null hypothesis run tahay. p < 0.05 sida caadiga ah waxay ka dhigan tahay 'significant'.",
      },
      {
        level: "Dhexdhexaad",
        q: "Waa maxay Central Limit Theorem?",
        a: "Marka aad qaadato samples badan, distribution-ka celcelisyada wuxuu u dhowaanayaa normal distribution — xitaa haddii xogta asalku aanay normal ahayn.",
      },
      {
        level: "Sare",
        q: "Farqiga u dhexeeya Type I iyo Type II error?",
        a: "Type I: false positive — waxaa la sheegay in ay jirto, iyadoo aanay jirin. Type II: false negative — lama helin wax jira.",
      },
    ],
  },
  {
    slug: "machine-learning",
    title: "Su'aalaha Machine Learning Interview",
    category: "Machine Learning",
    summary: "Supervised, unsupervised, iyo evaluation.",
    questions: [
      {
        level: "Bilow",
        q: "Farqiga u dhexeeya supervised iyo unsupervised?",
        a: "Supervised waxa uu leeyahay xog labelled (input + output). Unsupervised waxay raadinaysaa qaabab xog aan la label garayn.",
      },
      {
        level: "Dhexdhexaad",
        q: "Waa maxay overfitting?",
        a: "Marka model uu si xad-dhaaf ah u xafido xogta tababarka oo uu ku fashilmo xog cusub. Astaan: train accuracy sarreeya, test hooseeya.",
      },
      {
        level: "Dhexdhexaad",
        q: "Sheeg 3 metric oo classification ah?",
        a: "Accuracy, Precision, Recall, F1, ROC-AUC. Kala dooro sida ay u kala muhiim yihiin False Positives iyo False Negatives.",
      },
      {
        level: "Sare",
        q: "Goorma ayaad isticmaashaa Random Forest halkii Logistic Regression?",
        a: "Random Forest marka xiriirku aan toosnayn, features-ku badan yihiin, oo interpretability aan ahayn arrin muhiim ah. Logistic marka aad rabto model fudud oo la fahmi karo.",
      },
      {
        level: "Sare",
        q: "Waa maxay cross-validation?",
        a: "Habka lagu qiimeeyo model iyadoo la kala qaybiyo xogta k folds, tababar hal fold ka baxsan, laba dib-u-dib. Waxay bixisaa qiimeyn xasilloon.",
      },
    ],
  },
];

export function getInterviewTrack(slug: string) {
  return interviewTracks.find((t) => t.slug === slug);
}
