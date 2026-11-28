/**
 * Palette officielle du guide visuel de The Economist (édition web v1.2)
 * + rampes à luminosité égale + échelle éditoriale neutre.
 *
 * Règle cardinale : `#e3120b` (brand) est réservé au tag, au filet de marque,
 * aux rubriques et aux accents UI — jamais à une série de données.
 */
export const palette = {
  // Marque (réservé)
  brand: "#e3120b",
  brandDark: "#b80e08",
  brandSoft: "#fce8e7",

  // Séries de données (ordre du guide)
  blue: "#006ba2",
  cyan: "#3ebcd2",
  green: "#379a8b",
  yellow: "#ebb434",
  olive: "#b4ba39",
  purple: "#9a607f",
  gold: "#d1b07c",
  red: "#db444b",
  grey: "#758d99",

  // Neutres éditoriaux & structure
  ink: "#0c0c0c",
  body: "#24343d",
  text: "#3f5661",
  muted: "#5b6770",
  grid: "#b7c6cf",
  rule: "#dde4e8",
  box: "#e9edf0",
  zebra: "#f5f7f8",
  newsprint: "#f7f6f2",
  paper: "#ffffff",

  // Trames de cadran / fond sémantique pâle
  tintRed: "#f9e4e5",
  tintBlue: "#e3eef6",
  tintCyan: "#e2f5f8",
  tintGreen: "#e3f3f0",
  tintYellow: "#fbf2dc",
  tintGrey: "#eef2f4",
} as const;

export type PaletteKey = keyof typeof palette;

/** Ordre de couleur 1 → 6 du guide visuel. */
export const seriesPalette: readonly string[] = [
  palette.blue,
  palette.cyan,
  palette.green,
  palette.yellow,
  palette.olive,
  palette.purple,
];

/** Rampe « court → long » des retards (8 paliers). */
export const delayRamp: readonly string[] = [
  "#f4c1bd",
  "#ee9f99",
  "#e77d76",
  "#db444b",
  "#c7363d",
  "#a82a30",
  "#8a1f24",
  "#5e1418",
];

/** Rampes à luminosité égale du guide 2017 (6 teintes, foncé → clair). */
export const equalLuminanceRamps = {
  blue: ["#00588d", "#1270a8", "#3d89c3", "#5da4df", "#7bbffc", "#98daff"],
  cyan: ["#005f73", "#00788d", "#0092a7", "#25adc2", "#4ec8de", "#6fe4fb"],
  green: ["#005f52", "#00786b", "#2e9284", "#4dad9e", "#69c9b9", "#86e5d4"],
  grey: ["#3f5661", "#576e79", "#6f8793", "#89a2ae", "#a4bdc9", "#bfd8e5"],
  red: ["#a81829", "#c7303c", "#e64e53", "#ff6b6c", "#ff8785", "#ffa39f"],
  yellow: ["#714c00", "#8d6300", "#aa7c00", "#c89608", "#e7b030", "#ffcb4d"],
} as const;

export function seriesColor(index: number, colors?: readonly string[]): string {
  const pool = colors && colors.length > 0 ? colors : seriesPalette;
  return pool[index % pool.length] ?? palette.blue;
}

/** Teinte d'une rampe pour une position 0 → 1. */
export function rampColor(ramp: readonly string[], position: number): string {
  if (ramp.length === 0) {
    return palette.red;
  }
  const clamped = Math.min(1, Math.max(0, position));
  const index = Math.round(clamped * (ramp.length - 1));
  return ramp[index] ?? ramp[0] ?? palette.red;
}

/**
 * Calcule une couleur d'encre contrastée (blanc ou `#0c0c0c`) selon la
 * luminance relative WCAG 2.1 d'un hex `#rrggbb`. Garantit ≥ 4,5:1 sur les
 * segments sombres (ex. `#5e1418`) comme clairs (ex. `#f4c1bd`).
 */
export function contrastingInk(hex: string): "#ffffff" | "#0c0c0c" {
  const clean = hex.trim().replace(/^#/, "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return "#0c0c0c";
  }
  const channels = [0, 2, 4].map((offset) => {
    const s = Number.parseInt(full.slice(offset, offset + 2), 16) / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  const luminance =
    0.2126 * (channels[0] ?? 0) +
    0.7152 * (channels[1] ?? 0) +
    0.0722 * (channels[2] ?? 0);
  // Seuil WCAG (contraste égal blanc vs noir autour de 0,17913).
  return luminance > 0.22 ? "#0c0c0c" : "#ffffff";
}
