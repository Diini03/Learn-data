import type { Term } from "./types";

/**
 * Erey-bixin — sharaxaad Soomaali ah oo eeraydo farsamo.
 */
export const glossary: Term[] = [
  { term: "Dataset", category: "General", definition: "Ururin xog oo qaab-dhismeed leh, sida caadiga ah oo ah safaf iyo tiirar. Mashruuc kasta halkaas ayuu ka bilaabmaa." },
  { term: "Primary Key", category: "SQL", definition: "Tiir (ama koox tiirar) si gaar ah u aqoonsada saf kasta oo shaxda ku jira. Kaliya hal shax walba.", example: "customer_id oo ku jira shaxda customers." },
  { term: "Foreign Key", category: "SQL", definition: "Tiir tilmaamaya primary key shax kale. Waa sida shaxyada relational-ka isku xirmaan.", example: "customer_id oo ku jira orders oo tilmaamaya customers." },
  { term: "JOIN", category: "SQL", definition: "Hawlgal SQL ah oo isu geynaya safafka laba shaxood iyadoo la isticmaalayo tiir wadaag ah.", example: "orders JOIN customers ON customers.id = orders.customer_id." },
  { term: "CTE", category: "SQL", definition: "Common Table Expression — query magac loo bixiyay oo lagu qorayo WITH, si loo fududeeyo query-yada dhaadheer." },
  { term: "Window Function", category: "SQL", definition: "Function xisaabiyo qiime koox ah iyadoon la burburin safafka, iyadoo la isticmaalayo OVER()." },
  { term: "Normalization", category: "SQL", definition: "Habka xogta loo kala qaybiyo shaxyo la xiriira, si looga fogaado dib u soo noqoshada. Analysts-ku waxay inta badan la shaqeeyaan views denormalized ah." },
  { term: "Measure", category: "Power BI", definition: "Formula DAX ah oo xisaabiya qiime waqtiga aggregation, filter context la ilaaliyay." },
  { term: "Dimension", category: "Power BI", definition: "Attribute lagu kala saaro ama lagu kooxeeyo, sida Region ama Product Category." },
  { term: "Star Schema", category: "Power BI", definition: "Model xog uu ka kooban yahay hal fact table iyo dhowr dimension tables — dooro caadiga ah models-ka analytical." },
  { term: "Cardinality", category: "Power BI", definition: "Nooca xiriirka u dhexeeya laba shax (one-to-one, one-to-many, many-to-many)." },
  { term: "Correlation", category: "Statistics", definition: "Lambar u dhexeeya -1 iyo 1 oo cabbira sida ay laba doorsoome u wada dhaqaaqaan si toosan. Kuma sheegayo causation." },
  { term: "Regression", category: "Statistics", definition: "Hab lagu modelling xiriirka u dhexeeya hal doorsoome (dependent) iyo hal ama in ka badan (independent)." },
  { term: "Outlier", category: "Statistics", definition: "Qiime aad uga fog xogta kale. Baar ka hor inta aanad daadin — mararka qaar outlier-ku waa sheekada oo dhan." },
  { term: "Skewness", category: "Statistics", definition: "Farqi u dhexeeya labada dhinac ee distribution. Right skew: dabo dheer dhinaca midig — sida dakhliga." },
  { term: "Median", category: "Statistics", definition: "Qiimaha bartamaha marka xogta la kala saaro. Ka wanaagsan mean marka outlier-yo jiraan." },
  { term: "Hypothesis Testing", category: "Statistics", definition: "Hab lagu tijaabiyo haddii xog la muujiyo ay taageerto ama ay diido null hypothesis, iyadoo la isticmaalayo p-value." },
  { term: "Dashboard", category: "General", definition: "Muuqaal keliya oo soo bandhigaya lambarrada ugu muhiimsan dhagayste gaar ah. Kuwa wanaagsan hal shaashad ayay ku dhamaadaan." },
  { term: "KPI", category: "General", definition: "Key Performance Indicator — lambar la raadraaco horumar hadaf gaar ah, sida iibka bishii ama conversion rate." },
  { term: "ETL", category: "General", definition: "Extract, Transform, Load — habka xogta looga soo qaado ilaha, loo nadiifiyo, ka dibna loo geliyo qaab analysis diyaar u ah." },
  { term: "Pivot Table", category: "Excel", definition: "Qalab si degdeg ah u soo koobaya shax, iyadoo laga jiiday tiirarka Rows, Columns iyo Values." },
  { term: "XLOOKUP", category: "Excel", definition: "Function casriga ah ee raadinta. Wuxuu bedelay VLOOKUP inta badan xaaladaha." },
  { term: "Power Query", category: "Excel", definition: "Qalab Excel iyo Power BI oo lagu qoro tallaabooyinka nadiifinta xogta oo dib loo shaqeyn karo." },
  { term: "DataFrame", category: "Python", definition: "Qaab-dhismeed xog laba-cabbir ah oo Pandas. U fiirsii sida Excel oo Python leh." },
  { term: "NumPy", category: "Python", definition: "Library aasaas u ah tirooyinka Python — array n-cabbir ah oo aad u xawaare badan." },
  { term: "EDA", category: "Python", definition: "Exploratory Data Analysis — sahamin xogta ka hor modeling: qaab-dhismeed, missing, distributions." },
  { term: "Overfitting", category: "General", definition: "Marka model uu si xad-dhaaf ah u xafido xogta tababarka oo uu ku fashilmo xog cusub." },
  { term: "Feature Engineering", category: "General", definition: "Abuurista tiirar cusub oo ka soo baxa xogta jirta si loo horumariyo waxqabadka model." },
  { term: "Confusion Matrix", category: "General", definition: "Shax muujinaysa saxda iyo qaladaadka model classification-ka: TP, TN, FP, FN." },
  { term: "Cross Validation", category: "General", definition: "Habka lagu qiimeeyo model iyadoo xogta loo kala qaybiyo dhowr fold oo dib-u-dib loo tijaabiyo." },
  { term: "Data Pipeline", category: "General", definition: "Silsilad hawleed automate ah oo xogta ka soo qaadaya ilaha, nadiifisa, oo geeyo meesha loo isticmaalayo." },
  { term: "Notebook", category: "Python", definition: "Fayl (sida Jupyter) oo isku daraya code, natiijada, iyo qoraal — waa qalabka ugu badan ee EDA." },
];
