import type { Resource } from "./types";

export const resources: Resource[] = [
  { title: "Storytelling with Data", kind: "Book", author: "Cole Nussbaumer Knaflic", description: "Buug ku saabsan sida xogta loogu sheekeeyo iyadoo la isticmaalayo jaantusyo cad." },
  { title: "The Truthful Art", kind: "Book", author: "Alberto Cairo", description: "Sida loo fakaro visualization-ka marka hadafku yahay fahamka — ma aha qurxinta." },
  { title: "SQL for Data Analysis", kind: "Book", author: "Cathy Tanimura", description: "Buug SQL ah oo diirada saara su'aalaha analysts-ku dhab ahaan iska weydiiyaan." },
  { title: "Naked Statistics", kind: "Book", author: "Charles Wheelan", description: "Fakerka tirakoobka la'aan xisaab qoto dheer. Bilow wanaagsan." },
  { title: "Retail sample orders (CSV)", kind: "Dataset", description: "5,000 dalab 12 bilood ah oo leh gobol, alaab iyo customer id. Ku fiican pivots iyo joins." },
  { title: "Employee dataset (CSV)", kind: "Dataset", description: "Xog HR synthetic ah — mushahar, jiritaan, waaxo. Waxtar u leh correlation iyo regression." },
  { title: "NYC Taxi trips", kind: "Dataset", description: "Dataset weyn oo caan ah — tijaabinta SQL iyo Pandas heerka weyn." },
  { title: "Excel shortcuts (Windows + Mac)", kind: "Shortcut", description: "PDF hal bog ah oo koobaya 40 shortcut oo xawaareeya shaqada maalinlaha." },
  { title: "50 SQL interview questions", kind: "Interview", description: "Su'aalo dhab ah oo kala heer heer ah, hint leh. Xalka fayl kale." },
  { title: "Case study framework", kind: "Interview", description: "Qaab dib loo isticmaali karo — dhibaato, metric, hab." },
  { title: "Sida loo qoro CV analyst-ka", kind: "Career", description: "Waxa hiring managers-ku eegaan lixda ilbiriqsi ee ugu horreeya." },
  { title: "La-doodista offer-ka koowaad", kind: "Career", description: "Hage kooban oo lagu akhriyo offer shaqo oo aad ku codsato in la kordhiyo iyadoon la burburin xiriirka." },
  { title: "Kaggle", kind: "Link", href: "https://www.kaggle.com/", description: "Datasets iyo notebooks dadweyne. Meel wanaagsan oo lagu helo dhiirigelin iyo tijaabin." },
  { title: "Mode SQL tutorial", kind: "Link", href: "https://mode.com/sql-tutorial", description: "Barnaamij SQL bilaash ah oo si wanaagsan loo qoray, bilaw ilaa sare." },
];
