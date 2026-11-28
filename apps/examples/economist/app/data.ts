import type { TableModel } from "@coss/economist/lib/table";

/**
 * Jeu de données factice de démonstration : revue clients + indicateurs
 * macro-opérationnels, conçu pour éprouver chaque primitive du système.
 */

export type ScopeKey = "tous" | "france" | "export";

export const otdMoisLabels = [
  "Janv",
  "Févr",
  "Mars",
  "Avr",
  "Mai",
  "Juin",
  "Juil",
  "Août",
  "Sept",
  "Oct",
  "Nov",
];

export const otdSeriesByScope: Record<
  ScopeKey,
  { demandee: number[]; acceptee: number[]; objectif: number[] }
> = {
  export: {
    acceptee: [
      78.4, 80.1, 81.9, 82.8, 84.5, 83.2, 85.4, 83.8, 86.7, 86.1, 87.9,
    ],
    demandee: [
      80.9, 82.4, 84.8, 84.1, 87.0, 85.2, 88.3, 86.0, 89.2, 88.0, 89.4,
    ],
    objectif: Array(11).fill(90),
  },
  france: {
    acceptee: [
      83.2, 85.6, 86.9, 87.6, 88.9, 88.5, 89.4, 88.6, 91.0, 90.4, 91.5,
    ],
    demandee: [
      86.0, 88.1, 90.2, 89.9, 91.8, 90.4, 92.7, 91.2, 93.4, 92.3, 93.1,
    ],
    objectif: Array(11).fill(92),
  },
  tous: {
    acceptee: [
      81.6, 83.9, 85.2, 86.0, 87.4, 86.8, 88.1, 87.0, 89.6, 88.9, 90.2,
    ],
    demandee: [
      84.2, 86.1, 88.4, 87.9, 90.1, 88.7, 91.2, 89.4, 92.0, 90.8, 91.8,
    ],
    objectif: Array(11).fill(91),
  },
};

export const ecartPromesse = [
  {
    label: "Novembre 2026",
    values: {
      heure: 891,
      j1_7: 42,
      j8_30: 21,
      j30: 9,
      nonExpedie: 16,
    },
  },
  {
    label: "Octobre 2026",
    values: {
      heure: 842,
      j1_7: 51,
      j8_30: 28,
      j30: 12,
      nonExpedie: 19,
    },
  },
  {
    label: "Septembre 2026",
    values: {
      heure: 904,
      j1_7: 38,
      j8_30: 19,
      j30: 7,
      nonExpedie: 11,
    },
  },
];

export const distributionRetards = [
  { from: 1, label: "1 j", to: 1, value: 21 },
  { from: 2, label: "2–3 j", to: 3, value: 18 },
  { from: 4, label: "4–7 j", to: 7, value: 14 },
  { from: 8, label: "8–14 j", to: 14, value: 9 },
  { from: 15, label: "15–21 j", to: 21, value: 5 },
  { from: 22, label: "22–30 j", to: 30, value: 3 },
  { from: 31, label: "31–60 j", to: 60, value: 2 },
  { from: 61, label: "> 60 j", to: 999, value: 1 },
];

export const retardsParClient = [
  {
    highlight: true,
    label: "Groupe Axion",
    secondary: "OTD 78,4 % · 214 l.",
    value: 6.4,
  },
  { label: "Sodimetal", secondary: "OTD 81,0 % · 158 l.", value: 5.8 },
  { label: "Altifrance", secondary: "OTD 84,6 % · 132 l.", value: 4.1 },
  { label: "Vert & Cie", secondary: "OTD 86,2 % · 96 l.", value: 3.6 },
  { label: "Noroit SA", secondary: "OTD 88,1 % · 87 l.", value: 2.9 },
  { label: "Bâtir Ouest", secondary: "OTD 90,4 % · 74 l.", value: 2.2 },
  { label: "Cime Distribution", secondary: "OTD 92,0 % · 61 l.", value: 1.8 },
  { label: "Halles du Sud", secondary: "OTD 93,7 % · 44 l.", value: 1.1 },
];

export const delaisParFamille = [
  { from: 12, label: "VAM 3/4", to: 69 },
  { from: 9, label: "Clapets", to: 24 },
  { from: 15, label: "Régulation", to: 19 },
  { from: 21, label: "Gaines", to: 23 },
  { from: 7, label: "Accessoires", to: 11 },
];

export const croissanceAnnuelle = [
  { label: "2018", values: [4.2] },
  { label: "19", values: [5.1] },
  { label: "20", values: [-2.4] },
  { label: "21", values: [6.0] },
  { label: "22", values: [4.8] },
  { label: "23", values: [3.1] },
  { label: "24", values: [2.7] },
  { highlight: true, label: "25*", values: [3.9] },
  { highlight: true, label: "26*", values: [4.4] },
];

export const kpisByScope: Record<
  ScopeKey,
  Array<{
    label: string;
    value: string;
    delta: string;
    trend: "up" | "down" | "neutral";
    note: string;
    accent?: "ink" | "brand" | "blue" | "red";
    tooltip: string;
  }>
> = {
  export: [
    {
      accent: "brand",
      delta: "+1,4 pt",
      label: "OTD demandée",
      note: "342 lignes closes · export",
      tooltip:
        "Part des lignes export expédiées au plus tard à la date demandée par le client (tolérance 0 jour). Cible export : 90,0 %.",
      trend: "up",
      value: "89,4 %",
    },
    {
      accent: "blue",
      delta: "+1,8 pt",
      label: "OTD acceptée",
      note: "vs 86,1 % en oct.",
      tooltip:
        "Part des lignes export expédiées au plus tard à la date confirmée sur l’accusé de réception.",
      trend: "up",
      value: "87,9 %",
    },
    {
      delta: "−4 l.",
      label: "Lignes en retard",
      note: "10,5 % des lignes",
      tooltip:
        "Nombre de lignes export livrées après la date demandée sur le mois clos (36 sur 342 lignes).",
      trend: "up",
      value: "36",
    },
    {
      delta: "+0,5 j",
      label: "Retard médian",
      note: "9 sur 10 ≤ 24 j",
      tooltip:
        "Médiane calculée uniquement sur les 36 lignes export en retard ; 90 % d’entre elles ne dépassent pas 24 jours.",
      trend: "down",
      value: "5 j",
    },
    {
      accent: "red",
      delta: "212 j",
      label: "Jours cumulés",
      note: "49,5 % du total",
      tooltip:
        "Somme des jours de retard sur le périmètre export : près de la moitié du retard total pour 35 % des lignes.",
      trend: "neutral",
      value: "212",
    },
  ],
  france: [
    {
      accent: "brand",
      delta: "+0,8 pt",
      label: "OTD demandée",
      note: "639 lignes closes · France",
      tooltip:
        "Part des lignes France expédiées à la date demandée (tolérance 0 jour). Au-dessus de la cible 92,0 %.",
      trend: "up",
      value: "93,1 %",
    },
    {
      accent: "blue",
      delta: "+1,1 pt",
      label: "OTD acceptée",
      note: "vs 90,4 % en oct.",
      tooltip:
        "Part des lignes France expédiées à la date confirmée commercialement (+1,1 pt sur un mois).",
      trend: "up",
      value: "91,5 %",
    },
    {
      delta: "−7 l.",
      label: "Lignes en retard",
      note: "5,8 % des lignes",
      tooltip:
        "37 lignes livrées en retard sur 639 lignes closes en France, en baisse de 7 lignes par rapport à octobre.",
      trend: "up",
      value: "37",
    },
    {
      delta: "−1 j",
      label: "Retard médian",
      note: "9 sur 10 ≤ 14 j",
      tooltip:
        "La moitié des retards France durent 3 jours ou moins ; 9 sur 10 sont résorbés sous 14 jours.",
      trend: "up",
      value: "3 j",
    },
    {
      delta: "216 j",
      label: "Jours cumulés",
      note: "50,5 % du total",
      tooltip: "Somme des jours de retard sur les 37 lignes France concernées.",
      trend: "neutral",
      value: "216",
    },
  ],
  tous: [
    {
      accent: "brand",
      delta: "+1,0 pt",
      label: "OTD demandée",
      note: "mois clos · 981 lignes",
      tooltip:
        "Part des 981 lignes closes expédiées au plus tard à la date demandée client (tolérance 0 jour). Objectif : 91,0 %.",
      trend: "up",
      value: "91,8 %",
    },
    {
      accent: "blue",
      delta: "+1,3 pt",
      label: "OTD acceptée",
      note: "vs 88,9 % en oct.",
      tooltip:
        "Part des lignes expédiées au plus tard à la date acceptée sur l’AR client (+1,3 pt vs octobre).",
      trend: "up",
      value: "90,2 %",
    },
    {
      delta: "−11 l.",
      label: "Lignes en retard",
      note: "7,4 % des lignes jugées",
      tooltip:
        "73 lignes livrées après la date demandée sur 981 lignes jugées (−11 lignes vs octobre).",
      trend: "up",
      value: "73",
    },
    {
      delta: "stable",
      label: "Retard médian",
      note: "9 sur 10 ≤ 21 j",
      tooltip:
        "Retard médian sur les 73 lignes en retard : la moitié ne dépasse pas 4 jours, 9 sur 10 restent sous 21 jours.",
      trend: "neutral",
      value: "4 j",
    },
    {
      accent: "red",
      delta: "−64 j",
      label: "Jours de retard",
      note: "cumul lignes × jours",
      tooltip:
        "Somme des jours de retard cumulés sur l’ensemble des 73 lignes en retard (en baisse de 64 jours vs octobre).",
      trend: "up",
      value: "428",
    },
  ],
};

export const tableauFamilles: TableModel = {
  caption: "Classement par jours de retard cumulés — novembre 2026",
  columns: [
    { key: "famille", label: "Famille" },
    { align: "right", key: "lignes", label: "Lignes" },
    { align: "right", key: "retards", label: "En retard" },
    { align: "right", key: "mediane", label: "Médiane" },
    { align: "right", key: "p90", label: "9 sur 10" },
    {
      align: "right",
      bar: { color: "#db444b", max: 160, valueKey: "cumulNum" },
      key: "cumul",
      label: "Jours cumulés",
    },
  ],
  rows: [
    {
      cumul: "148 j",
      cumulNum: 148,
      famille: "VAM 3/4",
      lignes: 42,
      mediane: "29 j",
      p90: "69 j",
      retards: 5,
    },
    {
      cumul: "112 j",
      cumulNum: 112,
      famille: "Clapets coupe-feu",
      lignes: 184,
      mediane: "6 j",
      p90: "19 j",
      retards: 18,
    },
    {
      cumul: "78 j",
      cumulNum: 78,
      famille: "Régulation",
      lignes: 210,
      mediane: "4 j",
      p90: "11 j",
      retards: 19,
    },
    {
      cumul: "54 j",
      cumulNum: 54,
      famille: "Gaines acoustiques",
      lignes: 312,
      mediane: "3 j",
      p90: "9 j",
      retards: 17,
    },
    {
      cumul: "36 j",
      cumulNum: 36,
      famille: "Accessoires",
      lignes: 233,
      mediane: "2 j",
      p90: "6 j",
      retards: 14,
    },
  ],
};

export const jalonsRevue = [
  {
    description:
      "Gel du périmètre novembre (981 lignes closes) et réconciliation des dates demandées / acceptées.",
    status: "complete" as const,
    time: "1er déc. · 08:30",
    title: "Extraction & contrôle d’intégrité",
  },
  {
    description:
      "Isolement des cinq lignes VAM 3/4 qui portent 35 % des jours de retard cumulés.",
    status: "complete" as const,
    time: "2 déc. · 11:15",
    title: "Analyse de la queue de distribution",
  },
  {
    description:
      "Validation des planches en comité Supply Chain et arbitrage des priorités clients.",
    status: "current" as const,
    time: "Aujourd’hui · 14:00",
    title: "Comité de revue clients",
  },
  {
    description:
      "Révision des délais promis sur les familles sous-estimées et suivi du reliquat.",
    status: "upcoming" as const,
    time: "8 déc. · 09:00",
    title: "Plan d’action commercial & production",
  },
];
